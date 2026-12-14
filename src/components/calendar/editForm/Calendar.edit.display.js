/**
 * De instellingen van een afspraak-component, nagebouwd naar het legacy-venster *Kalender element*
 * (screenshot 2026-12-14, changes/INFOWARE_ONTBREKENDE_FUNCTIES.md §3.10).
 *
 * De legacy-namen stonden op de schermen maar niet in de opgeslagen ontwerpen; alleen
 * `hideShowInCalendar` was gemeten. De overige vier dragen hier dus een eigen naam in dezelfde
 * geest. Dat mag, want een gemigreerd ontwerp krijgt zijn instellingen uit de conversie en niet
 * uit een letterlijke sleutelvergelijking.
 */
export default [
  {
    key: 'placeholder',
    ignore: true,
  },
  {
    key: 'autofocus',
    ignore: true,
  },
  {
    key: 'tabindex',
    ignore: true,
  },
  {
    type: 'checkbox',
    key: 'enableAllDayEvents',
    label: 'Hele-dag-afspraken toestaan',
    tooltip:
      'Uit betekent dat een afspraak altijd een begin- en eindtijdstip heeft. Het vinkje "Hele dag" verdwijnt dan uit het formulier.',
    weight: 410,
    input: true,
  },
  {
    type: 'checkbox',
    key: 'hideAllDay',
    label: 'Het vinkje "Hele dag" verbergen',
    tooltip: 'De invuller ziet het vinkje niet; de stand blijft staan zoals hij is.',
    weight: 420,
    input: true,
    conditional: { json: { var: 'data.enableAllDayEvents' } },
  },
  {
    type: 'checkbox',
    key: 'showInCalendar',
    label: 'Standaard in de agenda weergeven',
    tooltip: 'De beginstand van het vinkje "In agenda weergeven".',
    weight: 430,
    input: true,
  },
  {
    type: 'checkbox',
    key: 'hideShowInCalendar',
    label: 'Het vinkje "In agenda weergeven" verbergen',
    tooltip:
      'De invuller kiest dan niet zelf of de afspraak in de agenda komt; de stand hierboven geldt.',
    weight: 440,
    input: true,
  },
  {
    type: 'checkbox',
    key: 'showInformCurrentActor',
    label: 'Het vinkje "Huidige actor op de hoogte brengen" tonen',
    tooltip:
      'De waarde reist altijd mee in de inzending; dit bepaalt alleen of de invuller hem zelf kan zetten.',
    weight: 450,
    input: true,
  },
  {
    type: 'checkbox',
    key: 'hideCalendarIcon',
    label: 'Het agenda-icoon verbergen',
    weight: 460,
    input: true,
  },
];
