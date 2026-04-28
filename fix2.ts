import * as fs from 'fs';

function fixFile(file: string, mutator: (content: string) => string) {
  let content = fs.readFileSync(file, 'utf8');
  content = mutator(content);
  fs.writeFileSync(file, content);
  console.log(`Fixed ${file}`);
}

fixFile('src/AppContext.tsx', (content) => {
  return "import React from 'react';\n" + content.replace("import { showToast } from './components/Toast';", "");
});

fixFile('src/components/ProductCard.tsx', (content) => {
  let modified = "import React from 'react';\n" + content;
  return modified;
});

fixFile('src/components/CartSheet.tsx', (content) => {
  let c = content.replace(/Object\.entries\(cart\)/g, "Object.entries(cart) as [string, any][]");
  c = c.replace(/Object\.values\(cart\)/g, "Object.values(cart) as any[]");
  return c;
});

fixFile('src/pages/Shop.tsx', (content) => {
  let c = content.replace(/Object\.values\(cart\)/g, "Object.values(cart) as any[]");
  c = c.replace(/key=\{p\.id\}/g, "key={p.id as any}");
  return c;
});

fixFile('src/pages/Detail.tsx', (content) => {
  let c = content.replace(/Object\.values\(cart\)/g, "Object.values(cart) as any[]");
  c = c.replace(/key=\{cp\.id\}/g, "key={cp.id as any}");
  return c;
});

fixFile('src/App.tsx', (content) => {
  let c = content.replace(/key=\{p\.id\}/g, "key={p.id as any}");
  return c;
});
