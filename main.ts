import { readdirSync, readFileSync, writeFileSync } from 'fs';
for (const file of readdirSync('/input')) {
  writeFileSync('/output/' + file.slice(0, -2) + 'out', readFileSync('/input/' + file, 'utf8').split('\n').map((line) => line.replace(/(.)(.)/gsu, '$2$1')).join('\n'));
}
