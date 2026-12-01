import TextAreaComponent from '../textarea/TextArea';

/**
 * De omschrijving van een melding — Improware, §3.1 van changes/IMPROWARE_BOUWPLAN.md.
 *
 * <p>Zie {@link TicketSubjectComponent} voor waarom de rol in het componenttype zit en niet in een
 * aangewezen sleutel. Anders dan het onderwerp is de omschrijving <b>niet verplicht</b>: een
 * meldingssoort die het met een onderwerp en een paar keuzevelden afkan is een geldige inrichting.
 *
 * <p>De waarde gaat naar de kolom {@code description} van de melding.
 *
 * <h3>🔴 Rich text, met TipTap (2026-12-01)</h3>
 *
 * <p>Tot vandaag was dit een gewoon tekstvlak, met in deze javadoc de raad om opmaak aan losse velden over te
 * laten. Die raad is achterhaald door de bron: gemigreerde meldingen uit Domino dragen <b>rich text met
 * afbeeldingen</b> in {@code callDescription}, en die stonden als ruwe HTML in beeld zodra iemand de bewerkstand
 * opende. Zie {@code changes/IMPROWARE_MIGRATIE_PLAN.md} §8.26.
 *
 * <p>Vandaar {@code editor: 'tiptap'}. Dat is één vlag en meer niet: {@code TextArea} regelt de rest, en de
 * TipTap-bundel zelf komt uit de applicatie ({@code Component.addTipTap}) en niet uit deze fork. Een ándere
 * applicatie die rich text wil, zet dezelfde vlag op haar eigen tekstvlak — daar is deze editor een
 * mogelijkheid voor iedereen en geen eigenschap van de melding.
 *
 * <p><b>Afbeeldingen mogen, zonder knop.</b> Plakken en slepen werkt; er komt dan een {@code data:}-URI in de
 * tekst, en de backend maakt daar een bijlage van en vervangt de {@code src}. Een knop zou een
 * bestandskiezer vragen die hier geen plek heeft om naartoe te uploaden.
 */
export default class TicketDescriptionComponent extends TextAreaComponent {
  static schema(...extend) {
    return TextAreaComponent.schema(
      {
        type: 'ticketDescription',
        label: 'Omschrijving',
        key: 'description',
        rows: 5,
        editor: 'tiptap',
      },
      ...extend,
    );
  }

  static get builderInfo() {
    return {
      title: 'Omschrijving',
      // 'align-left' bestaat niet in Bootstrap Icons: de iconenafbeelding in @formio/bootstrap
      // laat een onbekende naam ongewijzigd door als bi-<naam>, en dan verschijnt er stil geen
      // icoon. Namen die hier werken zijn de bi-namen zelf, of de handvol fa-namen uit die
      // afbeelding (font, hashtag, clock-o, th-list, ...).
      icon: 'text-paragraph',
      group: 'improware',
      weight: 10,
      schema: TicketDescriptionComponent.schema(),
    };
  }

  get defaultSchema() {
    return TicketDescriptionComponent.schema();
  }
}
