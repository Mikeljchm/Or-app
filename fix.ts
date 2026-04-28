import * as fs from 'fs';

const files = [
  'src/AppContext.tsx',
  'src/components/CartSheet.tsx',
  'src/components/Cursor.tsx',
  'src/lib/utils.ts'
];

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/\\\$/g, '$');
  content = content.replace(/\\`/g, '`');
  content = content.replace(/\\n/g, '\n');
  fs.writeFileSync(file, content);
  console.log(`Fixed ${file}`);
}
