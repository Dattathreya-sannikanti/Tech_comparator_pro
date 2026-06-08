const fs = require('fs');
const path = require('path');

const mobilesPath = path.join(__dirname, 'src', 'data', 'mobiles.json');
const data = JSON.parse(fs.readFileSync(mobilesPath, 'utf8'));

const updatedData = data.map(phone => {
    let category = 'Budget';
    const price = phone.price;

    if (price > 80000) {
        category = 'Flagship';
    } else if (price >= 45000) {
        category = 'Premium';
    } else if (price >= 28000) {
        category = 'Mid';
    } else {
        category = 'Budget';
    }

    return {
        ...phone,
        category: category
    };
});

fs.writeFileSync(mobilesPath, JSON.stringify(updatedData, null, 2));
console.log('Successfully categorized mobiles.json');
