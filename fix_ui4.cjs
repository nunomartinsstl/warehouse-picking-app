const fs = require('fs');
let file = 'components/PickerInterface.tsx';
let c = fs.readFileSync(file, 'utf8');
c = c.replace(/rounded-none-full/g, 'rounded-none'); // Replace what was supposed to be rounded-full buttons with rounded-none (users said minimalistic rectangles)
c = c.replace(/rounded-none-none/g, 'rounded-none');
fs.writeFileSync(file, c);
