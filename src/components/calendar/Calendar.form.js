import Components from '../Components';
import CalendarEditDisplay from './editForm/Calendar.edit.display';

/**
 * Het instellingenvenster van een afspraak-component.
 *
 * Nadrukkelijk zonder de kinderen-editor die een `container` wél heeft: de velden Start, Einde en
 * de vinkjes worden door {@link CalendarComponent#buildChildren} gebouwd en zijn geen ontwerpkeuze.
 * Een beheerder die er één weg kan halen, levert een afspraak op die de backend niet kan lezen.
 * @param {...any} extend - The components that extend the edit form.
 * @returns {import('@formio/core').Component[]} - The edit form components.
 */
export default function(...extend) {
  return Components.baseEditForm(
    [
      {
        key: 'display',
        components: CalendarEditDisplay,
      },
    ],
    ...extend,
  );
}
