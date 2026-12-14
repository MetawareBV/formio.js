import NestedDataComponent from '../_classes/nesteddata/NestedDataComponent';

/**
 * Een afspraak in een formulier — het `calendar`-component uit de legacy, zie
 * changes/INFOWARE_ONTBREKENDE_FUNCTIES.md §3.10.
 *
 * <h4>Waarom dit een eigen componenttype is en geen twee datumvelden</h4>
 *
 * Een start en een einde zijn samen één ding: het einde mag niet vóór de start liggen, het einde
 * volgt de start zolang niemand het losknipt, en de schakelaar *Hele dag* bepaalt van allebei het
 * waardetype tegelijk. Twee losse `datetime`-velden kunnen dat geen van drieën weten. Bovendien is
 * dit de enige plek waar een registratie aan de agenda gekoppeld wordt; dat die koppeling aan het
 * componenttype hangt en niet aan een instelling, is hetzelfde principe als bij
 * {@link TicketSubjectComponent}.
 *
 * <h4>De vorm van de waarde</h4>
 *
 * Eén genest object onder de eigen sleutel, zoals de legacy het ook in de inzending zet (gemeten
 * 2026-12-14):
 *
 * <pre>
 * {"calendar":{"allDay":true,"startDateTime":"2026-12-10","endDateTime":"2026-12-10",
 *              "showInCalendar":true,"informCurrentActor":false}}
 * </pre>
 *
 * 🔴 **Hele dag verandert het type van de waarde en niet alleen de weergave.** Met `allDay` aan
 * staat er een datum (`2026-12-10`), niet een tijdstempel op middernacht. Dat is precies hoe de
 * legacy het wegschrijft, en het voorkomt dat een afspraak bij zomertijd of bij een lezer in een
 * andere tijdzone een dag verschuift. {@link #normalizeValue} dwingt dat af, los van wat het
 * scherm toont — ook als de regel in {@link #dateFieldLogic} door een toekomstige formio-versie
 * niet meer zou aanslaan.
 *
 * <h4>Waar de afspraak uiteindelijk heen gaat</h4>
 *
 * Niet hierheen. Dit blijft het antwoord van de invuller; de agenda krijgt een eigen rij die de
 * backend hieruit bijwerkt. Zie het voorstel in IDEAS.md I2 — en bouw dus niets dat aanneemt dat
 * de inzending *is* de afspraak.
 */
export default class CalendarComponent extends NestedDataComponent {
  static schema(...extend) {
    return NestedDataComponent.schema(
      {
        type: 'calendar',
        label: 'Afspraak',
        key: 'calendar',
        input: true,
        tree: true,
        hideLabel: true,
        clearOnHide: false,
        /** Verbergt het vinkje *In agenda weergeven*; de standaard hieronder telt dan nog steeds. */
        hideShowInCalendar: false,
        /** Verbergt het vinkje *Hele dag*. */
        hideAllDay: false,
        /** Verbergt het agenda-icoon links van de velden. */
        hideCalendarIcon: false,
        /** De stand waarmee *In agenda weergeven* begint. */
        showInCalendar: true,
        /** Staat hele-dag-afspraken toe. Uit betekent: altijd een begin- en eindtijdstip. */
        enableAllDayEvents: true,
        /** Toont het vinkje *Huidige actor op de hoogte brengen*; de waarde reist altijd mee. */
        showInformCurrentActor: false,
        components: [],
      },
      ...extend,
    );
  }

  static get builderInfo() {
    return {
      title: 'Afspraak',
      icon: 'calendar',
      group: 'advanced',
      weight: 155,
      schema: CalendarComponent.schema(),
    };
  }

  constructor(...args) {
    super(...args);
    this.type = 'calendar';
    /** De laatst geziene start, om te herkennen of het einde nog meeloopt — zie {@link #followStart}. */
    this.lastSeenStart = undefined;
    /** De laatst toegepaste stand van *Hele dag* — zie {@link #applyAllDay}. */
    this.lastSeenAllDay = undefined;
  }

  get defaultSchema() {
    return CalendarComponent.schema();
  }

  get emptyValue() {
    return {};
  }

  get templateName() {
    return 'container';
  }

  componentContext() {
    return this.dataValue;
  }

  /**
   * De kinderen horen in de eigen waarde te schrijven en niet in die van het formulier.
   *
   * 🔴 Zonder deze override bouwt `NestedDataComponent` zijn kinderen op de gegevens van de ouder,
   * en dan staan `startDateTime`, `allDay` en de rest **twee keer** in de inzending: één keer onder
   * `calendar` en één keer los aan de wortel. Gemeten 2026-12-14. `ContainerComponent` doet dit om
   * precies dezelfde reden.
   * @param {object} data - de gegevens die de ouder aanbiedt, hier genegeerd
   * @param {object} options - de opties voor de kinderen
   * @returns {Array} de opgebouwde kindcomponenten
   */
  addComponents(data, options) {
    return super.addComponents(this.dataValue, options);
  }

  init() {
    this.component.components = this.buildChildren();
    super.init();
  }

  /**
   * De kinderen staan niet in het opgeslagen ontwerp.
   *
   * Ze worden bij elke instantie uit de instellingen gebouwd, dus een ontwerp dat ze wél zou dragen
   * raakt achter zodra dit component verandert — en een beheerder die ze in de bouwer te zien krijgt,
   * kan een veld weghalen dat de backend verwacht.
   * @returns {object} het schema zonder de opgebouwde kinderen
   */
  get schema() {
    const schema = super.schema;
    delete schema.components;
    return schema;
  }

  /**
   * Een datumveld voor Start of Einde.
   * @param {string} key - `startDateTime` of `endDateTime`
   * @param {string} label - het opschrift boven het veld
   * @returns {object} een `datetime`-componentschema
   */
  dateField(key, label) {
    return {
      type: 'datetime',
      key,
      label,
      input: true,
      tableView: false,
      enableDate: true,
      enableTime: true,
      format: 'dd-MM-yyyy HH:mm',
      allowInput: true,
      useLocaleSettings: false,
      displayInTimezone: 'viewer',
      // 🔴 Een meegegeven `widget`-blok heeft hier geen zin: `DateTimeComponent` bouwt dat in zijn
      // constructor zelf op uit de velden hieronder en overschrijft wat er stond. De 24-uursklok
      // komt dus uit `timePicker.showMeridian` en niet uit `widget.time_24hr` — zonder dit staat er
      // "12:00 PM" in een Nederlands formulier, want `showMeridian` is standaard aan.
      timePicker: { showMeridian: false, hourStep: 1, minuteStep: 5 },
      datePicker: { disableWeekends: false, disableWeekdays: false },
    };
  }

  /**
   * Een vinkje binnen dit component.
   * @param {string} key - de sleutel in de waarde
   * @param {string} label - het opschrift
   * @param {boolean} defaultValue - de beginstand
   * @param {boolean} hidden - of de invuller hem te zien krijgt
   * @returns {object} een `checkbox`-componentschema
   */
  flagField(key, label, defaultValue, hidden) {
    return {
      type: 'checkbox',
      key,
      label,
      input: true,
      tableView: false,
      defaultValue,
      hidden,
      // Een verborgen vinkje moet zijn waarde houden: de legacy-inzending draagt `informCurrentActor`
      // ook als de invuller hem nooit ziet. Met de standaard `clearOnHide` verdwijnt de sleutel.
      clearOnHide: false,
    };
  }

  /**
   * De kinderen van dit component, afgeleid uit de instellingen.
   * @returns {Array} één `columns`-component met de velden erin
   */
  buildChildren() {
    const withIcon = !this.component.hideCalendarIcon;
    const columns = [];

    if (withIcon) {
      columns.push({
        width: 1,
        size: 'md',
        components: [
          {
            type: 'htmlelement',
            key: 'calendarIcon',
            tag: 'i',
            className: 'bi bi-calendar3 formio-calendar-icon',
            input: false,
            tableView: false,
          },
        ],
      });
    }

    columns.push({
      width: withIcon ? 4 : 5,
      size: 'md',
      components: [this.dateField('startDateTime', 'Start')],
    });

    const end = this.dateField('endDateTime', 'Einde');
    // Het enige wat een start en een einde tot één item maakt. `row` is binnen dit component de
    // eigen waarde, dus de vergelijking kijkt niet per ongeluk naar een veld elders op het formulier.
    end.validate = {
      custom:
        'valid = (!row.endDateTime || !row.startDateTime || row.endDateTime >= row.startDateTime) ' +
        "? true : 'Het einde ligt vóór de start.';",
    };
    columns.push({ width: 4, size: 'md', components: [end] });

    const flags = [];
    if (this.component.enableAllDayEvents) {
      flags.push(this.flagField('allDay', 'Hele dag', false, !!this.component.hideAllDay));
    }
    flags.push(
      this.flagField(
        'showInCalendar',
        'In agenda weergeven',
        this.component.showInCalendar !== false,
        !!this.component.hideShowInCalendar,
      ),
    );
    // De waarde reist altijd mee — de legacy-inzending draagt hem ook als de invuller hem nooit ziet.
    flags.push(
      this.flagField(
        'informCurrentActor',
        'Huidige actor op de hoogte brengen',
        false,
        !this.component.showInformCurrentActor,
      ),
    );
    columns.push({ width: 3, size: 'md', components: flags });

    return [{ type: 'columns', key: 'calendarRow', input: false, tableView: false, columns }];
  }

  /**
   * Het einde loopt met de start mee zolang niemand er zelf iets anders heeft neergezet.
   *
   * De meeste afspraken beginnen en eindigen op hetzelfde moment of dezelfde dag; die twee keer
   * invullen is werk zonder opbrengst. Daarom: een leeg einde, of een einde dat gelijk is aan de
   * vórige start, schuift mee. Zodra de invuller het einde zelf verzet, is die gelijkheid weg en
   * blijft het staan — zonder knop en zonder uitleg.
   *
   * 🔴 Alleen naar beneden, nooit terug: dit vult een leeg veld en verplaatst een gekoppeld veld,
   * maar overschrijft nooit een einde dat iemand bewust heeft gekozen.
   */
  followStart() {
    const value = this.dataValue;
    if (!value || typeof value !== 'object') {
      return;
    }
    const start = value.startDateTime;
    if (start === this.lastSeenStart) {
      return;
    }
    const previousStart = this.lastSeenStart;
    this.lastSeenStart = start;
    const end = value.endDateTime;
    const stillLinked = !end || end === previousStart;
    if (!start || !stillLinked || end === start) {
      return;
    }
    const endField = this.findChild('endDateTime');
    if (endField) {
      endField.setValue(start, { modified: false });
    }
    else {
      value.endDateTime = start;
    }
  }

  /**
   * Een kindcomponent op sleutel, hoe diep het ook in de kolommen hangt.
   * @param {string} key - de sleutel van het gezochte veld
   * @returns {object|undefined} de component-instantie
   */
  findChild(key) {
    let found;
    const walk = (component) => {
      if (found) {
        return;
      }
      if (component.component && component.component.key === key) {
        found = component;
        return;
      }
      if (component.getComponents) {
        component.getComponents().forEach(walk);
      }
    };
    this.getComponents().forEach(walk);
    return found;
  }

  /**
   * *Hele dag* zet de tijd uit bij Start en Einde, en weer aan als het vinkje uitgaat.
   *
   * 🔴 Dit stond eerst als formio-`logic` op de twee datumvelden — met een `simple`- én met een
   * `javascript`-trigger — en sloeg in geen van beide vormen aan (gemeten 2026-12-14, twee
   * bouwrondes). Binnen een genest datacomponent is de rijcontext van een regel blijkbaar niet wat
   * je verwacht. Hier doen is bovendien eerlijker: het is gedrag van dít component en niet iets dat
   * een beheerder in het ontwerp terugvindt.
   */
  applyAllDay() {
    const allDay = !!(this.dataValue && this.dataValue.allDay);
    if (allDay === this.lastSeenAllDay) {
      return;
    }
    this.lastSeenAllDay = allDay;
    const format = allDay ? 'dd-MM-yyyy' : 'dd-MM-yyyy HH:mm';
    ['startDateTime', 'endDateTime'].forEach((key) => {
      const field = this.findChild(key);
      if (!field) {
        return;
      }
      field.component.enableTime = !allDay;
      field.component.format = format;
      if (field.component.widget) {
        field.component.widget.enableTime = !allDay;
        field.component.widget.noCalendar = false;
        field.component.widget.format = format;
      }
      field.redraw();
    });
  }

  checkData(data, flags, row) {
    this.followStart();
    this.applyAllDay();
    const result = super.checkData(data, flags, row);
    // Ná het doorrekenen: de datumvelden hebben hun waarde dan net weggeschreven.
    this.trimAllDayValues(this.dataValue);
    return result;
  }

  /**
   * Hele dag betekent: een datum, geen tijdstempel op middernacht.
   *
   * 🔴 Het `datetime`-component schrijft altijd een volledige ISO-tijdstempel weg, ook met de tijd
   * uitgeschakeld (`"2026-12-19T12:00:00+01:00"`). De legacy bewaart daar `"2026-12-19"`, en dat is
   * ook het juiste: een hele dag is geen moment, dus een tijdzone hoort er niet bij — anders
   * verschuift de afspraak een dag voor een lezer in een andere zone of na de zomertijdwissel.
   * Daarom knipt dit de tijd eraf, en wel in de waarde zelf en niet in de weergave.
   *
   * Hier en niet in `normalizeValue`: die wordt voor een samengestelde waarde als deze niet
   * aangeroepen — de kinderen schrijven elk hun eigen sleutel (gemeten 2026-12-14).
   * @param {object} value - de waarde van dit component, wordt ter plekke aangepast
   */
  trimAllDayValues(value) {
    if (!value || typeof value !== 'object' || !value.allDay) {
      return;
    }
    ['startDateTime', 'endDateTime'].forEach((key) => {
      const moment = value[key];
      if (typeof moment === 'string' && moment.length > 10) {
        value[key] = moment.slice(0, 10);
      }
    });
  }

  normalizeValue(value) {
    this.trimAllDayValues(value);
    return super.normalizeValue(value);
  }
}
