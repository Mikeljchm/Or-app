import * as fs from 'fs';
const files = ['src/pages/Detail.tsx', 'src/pages/Shop.tsx', 'src/components/CartSheet.tsx'];
for (const f of files) {
  let content = fs.readFileSync(f, 'utf8');
  content = content.replace(/Object\.values\(cart\) as any\[\]/g, "(Object.values(cart) as any[])");
  content = content.replace(/Object\.entries\(cart\) as \[string, any\]\[\]/g, "(Object.entries(cart) as [string, any][])");
  fs.writeFileSync(f, content);
}
