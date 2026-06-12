const fs = require('fs');
const files = ['components/PickerInterface.tsx', 'components/ScrollingPicker.tsx'];

files.forEach(file => {
    if (fs.existsSync(file)) {
        let content = fs.readFileSync(file, 'utf8');
        
        // Remove 'rounded-sm', 'rounded', 'rounded-t-2xl', 'rounded-t-3xl', 'rounded-xl', 'rounded-lg', 'rounded-2xl', 'rounded-md', 'rounded-[a-z0-9]*' EXCEPT 'rounded-full' 
        // Actually, some 'rounded-full' are used for buttons. Let's look for button... 
        
        content = content.replace(/rounded-sm\b/g, 'rounded-none');
        content = content.replace(/rounded-md\b/g, 'rounded-none');
        content = content.replace(/rounded-lg\b/g, 'rounded-none');
        content = content.replace(/rounded-xl\b/g, 'rounded-none');
        content = content.replace(/rounded-2xl\b/g, 'rounded-none');
        content = content.replace(/rounded-3xl\b/g, 'rounded-none');
        content = content.replace(/rounded-t-2xl\b/g, 'rounded-none');
        content = content.replace(/rounded-t-3xl\b/g, 'rounded-none');
        content = content.replace(/rounded-t-xl\b/g, 'rounded-none');
        content = content.replace(/rounded\b/g, 'rounded-none');
        
        // Let's restore the status indicator dots to rounded-full
        content = content.replace(/w-2 h-2 rounded-none/g, 'w-2 h-2 rounded-full');
        content = content.replace(/w-3 h-3 rounded-none/g, 'w-3 h-3 rounded-full');
        content = content.replace(/w-4 h-4 rounded-none/g, 'w-4 h-4 rounded-full');
        
        // The user also mentioned "picking screen to make it more intuitive and less noisy". 
        // Shadows are already minimal. Let's make borders flatter maybe?
        content = content.replace(/border-2/g, 'border');
        
        fs.writeFileSync(file, content);
    }
});
console.log('UI updated');
