const fs = require('fs');
let file = 'components/ScrollingPicker.tsx';
if (fs.existsSync(file)) {
    let c = fs.readFileSync(file, 'utf8');
    c = c.replace(/rounded-none-full/g, 'rounded-none');
    c = c.replace(/rounded-none-none/g, 'rounded-none');
    fs.writeFileSync(file, c);
}
