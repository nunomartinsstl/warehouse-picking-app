const fs = require('fs');
let file = 'App.tsx';
if (fs.existsSync(file)) {
    let c = fs.readFileSync(file, 'utf8');
    c = c.replace(/rounded-xl|rounded-lg|rounded-2xl|rounded-md|rounded-sm/g, 'rounded-none');
    fs.writeFileSync(file, c);
}
