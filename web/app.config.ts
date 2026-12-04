// ===== RE-SKIN HERE: brand, colours, languages, modules, roles, dashboard, reports =====
import type { AppConfig } from './shared/types.ts';
import { makeTheme } from './shared/theme.ts';

export const config: AppConfig = {
  brand: {
    name: { en: 'PipeLine CRM', ar: 'بايب لاين CRM' },
    tagline: { en: 'Leads, follow-ups, quotes', ar: 'العملاء المحتملون والمتابعة وعروض الأسعار' },
    logo: import.meta.env.BASE_URL + 'logo.svg',          // light-background logo; /logo-dark.svg is used on dark surfaces
    logoDark: import.meta.env.BASE_URL + 'logo-dark.svg',
    currency: 'EGP',
  },
  theme: (() => { const t = makeTheme({ primary: '#0f6e63', primaryDark: '#3cc3b0', sidebar: '#ffffff', sidebarDark: '#10161c' }); t.light.background = '#f1f5f4'; t.light['sidebar-foreground'] = '#1f2d2b'; t.light.border = '#dbe4e2'; return t; })(),
  languages: { enabled: ['en', 'ar'], default: 'en' },                  // ['en'] or ['ar'] to lock a language
  modules: { leads: true, followups: true, quotes: true, reports: true }, // switch modules on/off
  roles: [
    { key: 'admin', label: { en: 'Admin', ar: 'مدير النظام' } },
    { key: 'manager', label: { en: 'Sales manager', ar: 'مدير المبيعات' } },
    { key: 'sales', label: { en: 'Sales rep', ar: 'مندوب مبيعات' } },
    { key: 'viewer', label: { en: 'Viewer', ar: 'مشاهد' } },
  ],
  sampleBanner: true,                                                    // honest "sample data" banner
  whatsappTemplate: {
    en: 'Hi {name}, following up on our conversation. Is now a good time to talk?',
    ar: 'مرحباً {name}، أتابع معك بخصوص حديثنا السابق. هل الوقت مناسب للتحدث؟',
  },
  dashboard: {
    cards: [
      { label: { en: 'Open leads', ar: 'العملاء المفتوحون' }, entity: 'leads', agg: 'count', where: { field: 'status', notIn: ['won', 'lost'] } },
      { label: { en: 'Pipeline value', ar: 'قيمة الصفقات المفتوحة' }, entity: 'leads', agg: 'sum', field: 'value', format: 'money', where: { field: 'status', notIn: ['won', 'lost'] } },
      { label: { en: 'Won value', ar: 'قيمة الصفقات المكسوبة' }, entity: 'leads', agg: 'sum', field: 'value', format: 'money', where: { field: 'status', in: ['won'] } },
      { label: { en: 'Follow-ups to do', ar: 'متابعات مطلوبة' }, entity: 'followups', agg: 'count', where: { field: 'done', in: ['0', 'false', ''] } },
    ],
    charts: [
      { label: { en: 'Leads by stage', ar: 'العملاء حسب المرحلة' }, entity: 'leads', groupBy: 'status', agg: 'count' },
      { label: { en: 'Value by stage', ar: 'القيمة حسب المرحلة' }, entity: 'leads', groupBy: 'status', agg: 'sum', field: 'value' },
    ],
  },
  reports: [
    { key: 'pipeline', label: { en: 'Pipeline by stage', ar: 'الصفقات حسب المرحلة' }, entity: 'leads', dateField: 'created_at', period: 'none', groupField: 'status', sumFields: ['value'] },
    { key: 'quotes', label: { en: 'Quotes by month', ar: 'عروض الأسعار شهرياً' }, entity: 'quotes', dateField: 'date', period: 'month', groupField: 'status', sumFields: ['subtotal', 'total'] },
  ],
  nav: [{ page: 'dashboard' }, { entity: 'leads' }, { entity: 'followups' }, { entity: 'quotes' }, { page: 'reports' }, { page: 'users' }],
};
