const fs = require('fs');
const path = require('path');

const mobilesPath = path.join(__dirname, 'src', 'data', 'mobiles.json');
const data = JSON.parse(fs.readFileSync(mobilesPath, 'utf8'));

const updatedData = data.map(phone => {
    return {
        ...phone,
        price: Math.round(phone.price * 95),
        launched_in_india: true,
        image: ""
    };
});

fs.writeFileSync(mobilesPath, JSON.stringify(updatedData, null, 2));
console.log('Successfully updated mobiles.json');
