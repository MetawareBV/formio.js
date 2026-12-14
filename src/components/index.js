import AddressComponent from './address/Address';
import ButtonComponent from './button/Button';
import CheckBoxComponent from './checkbox/Checkbox';
import ColumnsComponent from './columns/Columns';
import Component from './_classes/component/Component';
import ComponentModal from './_classes/componentModal/ComponentModal';
import ContainerComponent from './container/Container';
import ContentComponent from './content/Content';
import CurrencyComponent from './currency/Currency';
import DataGridComponent from './datagrid/DataGrid';
import DataMapComponent from './datamap/DataMap';
import DateTimeComponent from './datetime/DateTime';
import DayComponent from './day/Day';
import EditGridComponent from './editgrid/EditGrid';
import EmailComponent from './email/Email';
import FieldsetComponent from './fieldset/Fieldset';
import FileComponent from './file/File';
import FormComponent from './form/Form';
import HiddenComponent from './hidden/Hidden';
import Input from './_classes/input/Input';
import Multivalue from './_classes/multivalue/Multivalue';
import Field from './_classes/field/Field';
import ListComponent from './_classes/list/ListComponent';
import HTMLComponent from './html/HTML';
import NestedComponent from './_classes/nested/NestedComponent';
import NestedDataComponent from './_classes/nesteddata/NestedDataComponent';
import NestedArrayComponent from './_classes/nestedarray/NestedArrayComponent';
import NumberComponent from './number/Number';
import PanelComponent from './panel/Panel';
import PasswordComponent from './password/Password';
import PhoneNumberComponent from './phonenumber/PhoneNumber';
import RadioComponent from './radio/Radio';
import ReCaptchaComponent from './recaptcha/ReCaptcha';
import SelectBoxesComponent from './selectboxes/SelectBoxes';
import SelectComponent from './select/Select';
import SignatureComponent from './signature/Signature';
import SurveyComponent from './survey/Survey';
import TableComponent from './table/Table';
import TabsComponent from './tabs/Tabs';
import TagsComponent from './tags/Tags';
import TextAreaComponent from './textarea/TextArea';
import TextFieldComponent from './textfield/TextField';
import TimeComponent from './time/Time';
import UnknownComponent from './unknown/Unknown';
import UrlComponent from './url/Url';
import WellComponent from './well/Well';
// Metaware Components
import ColorPickerComponent from './colorpicker/ColorPicker';
import ImageComponent from './image/Image';
import TitleComponent from './title/Title';
import LocationComponent from './location/Location';
import CalendarComponent from './calendar/Calendar';
import WorkflowComponent from './workflow/Workflow';
import WorkflowHistoryComponent from './workflowHistory/WorkflowHistory';
import WorkflowStatesComponent from './workflowStates/WorkflowStates';
// Improware Components -- de verplichte velden van een melding, zie IMPROWARE_BOUWPLAN.md 3.1.
// Alleen zichtbaar in de bouwer als de aanroeper de groep 'improware' meegeeft in options.builder;
// zonder die groep slaat WebformBuilder.addBuilderComponentInfo ze over.
import TicketSubjectComponent from './ticketSubject/TicketSubject';
import TicketDescriptionComponent from './ticketDescription/TicketDescription';
import TicketUrgencyComponent from './ticketUrgency/TicketUrgency';
import TicketSeverityComponent from './ticketSeverity/TicketSeverity';
import TicketThroughputTimeComponent from './ticketThroughputTime/TicketThroughputTime';
import TicketAttachmentComponent from './ticketAttachment/TicketAttachment';
import RelationPickerComponent from './relationPicker/RelationPicker';
import ContactPickerComponent from './contactPicker/ContactPicker';

export default {
  address: AddressComponent,
  base: Component,
  component: Component,
  componentmodal: ComponentModal,
  button: ButtonComponent,
  checkbox: CheckBoxComponent,
  columns: ColumnsComponent,
  container: ContainerComponent,
  content: ContentComponent,
  currency: CurrencyComponent,
  datagrid: DataGridComponent,
  datamap: DataMapComponent,
  datetime: DateTimeComponent,
  day: DayComponent,
  editgrid: EditGridComponent,
  email: EmailComponent,
  input: Input,
  field: Field,
  multivalue: Multivalue,
  list: ListComponent,
  fieldset: FieldsetComponent,
  file: FileComponent,
  form: FormComponent,
  hidden: HiddenComponent,
  htmlelement: HTMLComponent,
  nested: NestedComponent,
  nesteddata: NestedDataComponent,
  nestedarray: NestedArrayComponent,
  number: NumberComponent,
  panel: PanelComponent,
  password: PasswordComponent,
  phoneNumber: PhoneNumberComponent,
  radio: RadioComponent,
  recaptcha: ReCaptchaComponent,
  select: SelectComponent,
  selectboxes: SelectBoxesComponent,
  signature: SignatureComponent,
  survey: SurveyComponent,
  table: TableComponent,
  tabs: TabsComponent,
  tags: TagsComponent,
  textarea: TextAreaComponent,
  textfield: TextFieldComponent,
  time: TimeComponent,
  unknown: UnknownComponent,
  url: UrlComponent,
  well: WellComponent,
  // Metaware Components
  colorpicker: ColorPickerComponent,
  image: ImageComponent,
  title: TitleComponent,
  location: LocationComponent,
  calendar: CalendarComponent,
  workflow: WorkflowComponent,
  workflowHistory: WorkflowHistoryComponent,
  workflowStates: WorkflowStatesComponent,
  // Improware Components
  ticketSubject: TicketSubjectComponent,
  ticketDescription: TicketDescriptionComponent,
  ticketUrgency: TicketUrgencyComponent,
  ticketSeverity: TicketSeverityComponent,
  ticketThroughputTime: TicketThroughputTimeComponent,
  ticketAttachment: TicketAttachmentComponent,
  relationPicker: RelationPickerComponent,
  contactPicker: ContactPickerComponent,
};
