const fs = require('fs');

const data = fs.readFileSync('user_data.tsv', 'utf-8').trim().split('\n');
const lines = data.slice(1);

const parsed = lines.map(line => {
    const parts = line.split('\t');
    if (parts.length >= 11) {
        // Armazém	ID Unidade	Piso	Tipo	Nível	Coluna	Bin	Ref Completa	X	Y	Z
        const type = parts[3].trim();
        const bin = parts[7].trim();
        const x = parseFloat(parts[8].replace(',', '.'));
        const y = parseFloat(parts[9].replace(',', '.'));
        const z = parseFloat(parts[10].replace(',', '.'));
        return `{ bin: '${bin}', x: ${x}, y: ${y}, z: ${z}, type: '${type}' }`;
    }
}).filter(Boolean);

const replacement = `export const DEFAULT_LAYOUT_COORDS: LayoutNode[] = [\n${parsed.join(',\n')}\n];\n`;

const tsFile = fs.readFileSync('utils/defaults.ts', 'utf-8');
const beforeCoords = tsFile.slice(0, tsFile.indexOf('export const DEFAULT_LAYOUT_COORDS:'));

const newTsFile = beforeCoords + replacement;

fs.writeFileSync('utils/defaults.ts', newTsFile);
console.log('Done!');
