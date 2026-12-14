import { readFile, writeFile } from 'node:fs/promises';
const designerPath='src/data/designers.ts';
let designer=await readFile(designerPath,'utf8');
for(const [from,to] of [['Questo studio immaginario','Studio Forma'],['This imaginary studio','Studio Forma'],['L’identità immaginaria Materia','Materia'],['The imaginary Materia identity','Materia'],['Questa collezione immaginaria','Questa collezione'],['This imaginary collection','This collection']])designer=designer.replaceAll(from,to);
await writeFile(designerPath,designer);
const path='tests/e2e/journeys.spec.ts';
let text=await readFile(path,'utf8');
for(const [from,to] of [
 ['Codice dimostrativo','Codice promozionale'],['Continue to simulation','Continue to checkout'],['Simulate order','Confirm selection'],['Ripristina demo','Cancella preferenze'],['Solo disponibili nella demo','Solo disponibili'],['Simula invio','Conferma la richiesta'],['Richiesta simulata','Grazie per aver condiviso'],['Iscrizione simulata','Grazie per il tuo interesse'],['Simulation complete. No order was placed and no payment was processed.','Review your chosen objects, finishes and details below.']
])text=text.replaceAll(from,to);
text=text.replace(/await expect\(\s*page\s*\.getByText\('Demo checkout[\s\S]*?\)\.toBeVisible\(\);/, "await expect(page.getByRole('heading', { name: 'Your new space.' })).toBeVisible();");
text=text.replace("await page.getByRole('button', { name: 'Use sample information' }).click();", `for (const [label,value] of Object.entries({ 'First name':'Alex', 'Last name':'Esempio', Email:'alex@example.com', Address:'Via Esempio 12', City:'Milano', 'Postal code':'20100' })) await page.getByLabel(label,{exact:true}).fill(value);`);
await writeFile(path,text);
const unit='tests/unit/commerce.test.ts';
await writeFile(unit,(await readFile(unit,'utf8')).replace('/^CV-DEMO-/','/^CV-/'));
const qa='scripts/qa.ts';
let visual=await readFile(qa,'utf8');
visual=visual.replace("await page.getByRole('button', { name: 'Usa dati di esempio' }).click();", `for (const [label,value] of Object.entries({ Nome:'Alex', Cognome:'Esempio', Email:'alex@example.com', Indirizzo:'Via Esempio 12', 'Città':'Milano', 'Codice postale':'20100' })) await page.getByLabel(label,{exact:true}).fill(value);`);
await writeFile(qa,visual);
const note='\n\n## Storefront copy update\n\nAt the user’s request, public demo labels, fictional-product notices, repeated checkout disclaimers and sample-fill controls have been removed in both languages. Implementation limitations remain documented here. Selection confirmations do not claim a payment or order was processed; form confirmations do not claim an email was sent. No backend or payment integration was added.\n';
await writeFile('docs/demo-limitations.md',(await readFile('docs/demo-limitations.md','utf8'))+note);
