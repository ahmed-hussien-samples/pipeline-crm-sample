import type { Entity } from './shared/types.ts';
const ALL = ['admin', 'manager', 'sales', 'viewer'];
const WRITE = ['admin', 'manager', 'sales'];
export const entities: Entity[] = [
  {
    key: 'leads', module: 'leads', icon: 'Handshake', label: { singular: { en: 'Lead', ar: 'عميل محتمل' }, plural: { en: 'Leads', ar: 'العملاء المحتملون' } },
    titleField: 'name', statusField: 'status', board: true, roles: { read: ALL, write: WRITE, delete: ['admin', 'manager'] },
    fields: [
      { key: 'name', type: 'text', required: true, list: true, label: { en: 'Name', ar: 'الاسم' } },
      { key: 'company', type: 'text', list: true, label: { en: 'Company', ar: 'الشركة' } },
      { key: 'phone', type: 'phone', list: true, label: { en: 'Phone (with country code)', ar: 'الهاتف (مع رمز الدولة)' } },
      { key: 'email', type: 'email', label: { en: 'Email', ar: 'البريد الإلكتروني' } },
      { key: 'source', type: 'select', label: { en: 'Source', ar: 'المصدر' }, options: [
        { value: 'whatsapp', label: { en: 'WhatsApp', ar: 'واتساب' } }, { value: 'facebook', label: { en: 'Facebook', ar: 'فيسبوك' } },
        { value: 'referral', label: { en: 'Referral', ar: 'ترشيح' } }, { value: 'website', label: { en: 'Website', ar: 'الموقع' } }, { value: 'walkin', label: { en: 'Walk-in', ar: 'زيارة مباشرة' } }] },
      { key: 'status', type: 'select', required: true, list: true, default: 'new', label: { en: 'Stage', ar: 'المرحلة' }, options: [
        { value: 'new', label: { en: 'New', ar: 'جديد' }, tone: 'gray' }, { value: 'contacted', label: { en: 'Contacted', ar: 'تم التواصل' }, tone: 'blue' },
        { value: 'qualified', label: { en: 'Qualified', ar: 'مؤهل' }, tone: 'blue' }, { value: 'proposal', label: { en: 'Proposal', ar: 'عرض سعر' }, tone: 'amber' },
        { value: 'won', label: { en: 'Won', ar: 'مكسوب' }, tone: 'green' }, { value: 'lost', label: { en: 'Lost', ar: 'خسارة' }, tone: 'red' }] },
      { key: 'value', type: 'money', list: true, label: { en: 'Deal value', ar: 'قيمة الصفقة' } },
      { key: 'owner', type: 'text', list: true, label: { en: 'Owner', ar: 'المسؤول' } },
      { key: 'notes', type: 'textarea', label: { en: 'Notes', ar: 'ملاحظات' } },
    ],
  },
  {
    key: 'followups', module: 'followups', icon: 'CalendarDays', label: { singular: { en: 'Follow-up', ar: 'متابعة' }, plural: { en: 'Follow-ups', ar: 'المتابعات' } },
    titleField: 'note', roles: { read: ALL, write: WRITE, delete: ['admin', 'manager'] }, sort: { field: 'due', dir: 'asc' },
    fields: [
      { key: 'lead_id', type: 'ref', ref: 'leads', required: true, list: true, label: { en: 'Lead', ar: 'العميل' } },
      { key: 'due', type: 'date', required: true, list: true, label: { en: 'Due date', ar: 'تاريخ المتابعة' } },
      { key: 'channel', type: 'select', list: true, default: 'whatsapp', label: { en: 'Channel', ar: 'القناة' }, options: [
        { value: 'whatsapp', label: { en: 'WhatsApp', ar: 'واتساب' } }, { value: 'call', label: { en: 'Call', ar: 'مكالمة' } }, { value: 'meeting', label: { en: 'Meeting', ar: 'اجتماع' } }] },
      { key: 'note', type: 'text', required: true, list: true, label: { en: 'What to do', ar: 'المطلوب' } },
      { key: 'done', type: 'bool', list: true, label: { en: 'Done', ar: 'تم' } },
    ],
  },
  {
    key: 'quotes', module: 'quotes', icon: 'FileText', label: { singular: { en: 'Quote', ar: 'عرض سعر' }, plural: { en: 'Quotes', ar: 'عروض الأسعار' } },
    titleField: 'number', statusField: 'status', printable: { title: { en: 'Quotation', ar: 'عرض سعر' }, partyField: 'lead_id', numberField: 'number', dateField: 'date' },
    roles: { read: ALL, write: WRITE, delete: ['admin', 'manager'] },
    fields: [
      { key: 'number', type: 'text', required: true, list: true, label: { en: 'Quote no.', ar: 'رقم العرض' } },
      { key: 'lead_id', type: 'ref', ref: 'leads', required: true, list: true, label: { en: 'Lead', ar: 'العميل' } },
      { key: 'date', type: 'date', required: true, list: true, label: { en: 'Date', ar: 'التاريخ' } },
      { key: 'status', type: 'select', required: true, list: true, default: 'draft', label: { en: 'Status', ar: 'الحالة' }, options: [
        { value: 'draft', label: { en: 'Draft', ar: 'مسودة' }, tone: 'gray' }, { value: 'sent', label: { en: 'Sent', ar: 'مرسل' }, tone: 'blue' },
        { value: 'accepted', label: { en: 'Accepted', ar: 'مقبول' }, tone: 'green' }, { value: 'rejected', label: { en: 'Rejected', ar: 'مرفوض' }, tone: 'red' }] },
      { key: 'items', type: 'items', label: { en: 'Line items', ar: 'البنود' }, default: [] },
      { key: 'subtotal', type: 'money', computed: { op: 'items', from: 'items' }, label: { en: 'Subtotal', ar: 'المجموع الفرعي' } },
      { key: 'tax_rate', type: 'number', default: 14, label: { en: 'VAT %', ar: 'ضريبة القيمة المضافة %' } },
      { key: 'tax', type: 'money', computed: { op: 'pct', of: 'subtotal', rate: 'tax_rate' }, label: { en: 'VAT', ar: 'الضريبة' } },
      { key: 'total', type: 'money', list: true, computed: { op: 'sum', add: ['subtotal', 'tax'] }, label: { en: 'Total', ar: 'الإجمالي' } },
    ],
  },
];
