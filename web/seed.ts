import { addUsers, day, put } from './shared/seedutil.ts';
export async function seed(db: any, ctx0: any) {
  const ctx = { ...ctx0, db };
  await addUsers(ctx, [['Nour Admin', 'admin@demo.test', 'admin'], ['Mariam Manager', 'manager@demo.test', 'manager'], ['Karim Sales', 'sales@demo.test', 'sales'], ['Vera Viewer', 'viewer@demo.test', 'viewer']]);
  const L: [string, string, string, string, string, string, number, string][] = [
    ['Omar Khaled', 'Delta Trading', '201000000001', 'whatsapp', 'new', 'Karim Sales', 45000, 'Asked about monthly plan'],
    ['Salma Adel', 'Nile Clinics', '201000000002', 'referral', 'contacted', 'Karim Sales', 120000, 'Wants a demo next week'],
    ['Youssef Hany', 'Alex Foods', '201000000003', 'facebook', 'qualified', 'Mariam Manager', 80000, 'Budget approved'],
    ['Laila Samir', 'Cairo Print', '201000000004', 'website', 'proposal', 'Karim Sales', 65000, 'Quote sent, waiting reply'],
    ['Hassan Fathy', 'Giza Logistics', '201000000005', 'walkin', 'proposal', 'Mariam Manager', 210000, 'Comparing two vendors'],
    ['Dina Mostafa', 'Sun Travel', '201000000006', 'whatsapp', 'won', 'Karim Sales', 95000, 'Signed'],
    ['Tamer Zaki', 'Pharos Tech', '201000000007', 'referral', 'lost', 'Karim Sales', 30000, 'Went with in-house tool'],
    ['Heba Nabil', 'Rosetta Cafe', '201000000008', 'facebook', 'new', 'Karim Sales', 18000, ''],
    ['Mina Gamal', 'Delta Steel', '201000000009', 'website', 'qualified', 'Mariam Manager', 150000, 'Needs Arabic invoices'],
    ['Rana Emad', 'Luxor Hotels', '201000000010', 'whatsapp', 'contacted', 'Karim Sales', 72000, ''],
  ];
  const ids: number[] = [];
  for (const [name, company, phone, source, status, owner, value, notes] of L)
    ids.push((await put(ctx, 'leads', { name, company, phone: '+' + phone, email: name.split(' ')[0].toLowerCase() + '@example.test', source, status, owner, value, notes }))!);
  const F: [number, number, string, string, boolean][] = [
    [0, 0, 'whatsapp', 'Send price list', false], [1, 1, 'call', 'Confirm demo time', false], [3, 2, 'whatsapp', 'Ask if quote was received', false],
    [4, -1, 'meeting', 'Visit warehouse', false], [2, -3, 'call', 'Intro call', true], [8, 3, 'whatsapp', 'Share Arabic invoice sample', false],
  ];
  for (const [i, d, channel, note, done] of F) await put(ctx, 'followups', { lead_id: ids[i], due: day(d), channel, note, done });
  await put(ctx, 'quotes', { number: 'Q-0001', lead_id: ids[3], date: day(-5), status: 'sent', tax_rate: 14, items: [{ desc: 'Setup and training', qty: 1, price: 15000 }, { desc: 'Monthly license', qty: 12, price: 4000 }] });
  await put(ctx, 'quotes', { number: 'Q-0002', lead_id: ids[5], date: day(-40), status: 'accepted', tax_rate: 14, items: [{ desc: 'Annual plan', qty: 1, price: 95000 }] });
  await put(ctx, 'quotes', { number: 'Q-0003', lead_id: ids[4], date: day(-2), status: 'draft', tax_rate: 14, items: [{ desc: 'Fleet module', qty: 3, price: 50000 }, { desc: 'Onboarding', qty: 1, price: 20000 }] });
  await put(ctx, 'quotes', { number: 'Q-0004', lead_id: ids[6], date: day(-70), status: 'rejected', tax_rate: 14, items: [{ desc: 'Starter plan', qty: 1, price: 30000 }] });
}
