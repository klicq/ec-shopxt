import fs from 'node:fs';
// Raise tiny secondary labels to the brief's readable minimum.
const path='src/styles/globals.css';
let css=fs.readFileSync(path,'utf8');
css=css.replace(/font-size:(\d+)px/g,(match,n)=>Number(n)<12?'font-size:12px':match);
fs.writeFileSync(path,css);
