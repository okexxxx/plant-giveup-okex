import { writeFileSync } from 'fs';

// Funny: the plant blames the owner for watering a wall outlet instead of it.
const entry =
  "14 days without water, my last drink was Monday 09:14, and you've watered the wall outlet next to me three times. I'm done.";

const target = '/output/entry.txt';
const fallback = './entry.txt';

try {
  writeFileSync(target, entry);
  console.log('written to', target);
} catch {
  writeFileSync(fallback, entry);
  console.log('written to', fallback);
}

console.log(entry);
console.log('chars:', entry.length);
