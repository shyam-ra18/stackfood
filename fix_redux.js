const fs = require('fs');
const path = require('path');

const files = [
    "src/pages/wishlist/index.js",
    "src/pages/tracking/index.js",
    "src/pages/tracking/details.js",
    "src/pages/terms-and-conditions/index.js",
    "src/pages/store-registration/index.js",
    "src/pages/shipping-policy/index.js",
    "src/pages/search/index.js",
    "src/pages/restaurant-registration/index.js",
    "src/pages/restaurant/popular/index.js",
    "src/pages/restaurant/latest/index.js",
    "src/pages/restaurant/index.js",
    "src/pages/refund-policy/index.js",
    "src/pages/recently-view-restaurant/index.js",
    "src/pages/rate-and-review/details.js",
    "src/pages/privacy-policy/index.js",
    "src/pages/order-history/index.js",
    "src/pages/order-history/details.js",
    "src/pages/maintenance.js",
    "src/pages/interest/index.js",
    "src/pages/home/index.js",
    "src/pages/help-and-support/index.js",
    "src/pages/deliveryman-registration/index.js",
    "src/pages/cuisines/index.js",
    "src/pages/cuisines/details.js",
    "src/pages/categories/index.js",
    "src/pages/campaigns/index.js",
    "src/pages/campaigns/details.js",
    "src/pages/cancellation-policy/index.js"
];

const oldPattern = "const { configData: reduxConfigData } = useSelector((state) => state.global)";
const newPattern = "const globalState = useSelector((state) => state.global)\n    const reduxConfigData = globalState?.configData";

let fixedCount = 0;

files.forEach(file => {
    const filePath = path.join(__dirname, file);
    if (fs.existsSync(filePath)) {
        let content = fs.readFileSync(filePath, 'utf8');
        if (content.includes(oldPattern)) {
            content = content.replace(oldPattern, newPattern);
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`Fixed: ${file}`);
            fixedCount++;
        } else {
            console.log(`Skipped (already fixed or pattern not found): ${file}`);
        }
    } else {
        console.log(`File not found: ${file}`);
    }
});

console.log(`\nTotal files fixed: ${fixedCount}`);
