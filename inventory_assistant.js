const itemName = "ATV Tires"
const unitCost = 85.00;
const currentStock = 22;
const reorderLevel = 15;
const targetStock = 50
const weeklyDemand = 12; 
const supplierLeadTimeWeeks = 3;

const weeksOfCover = (weeklyDemand > 0) ? currentStock / weeklyDemand : Infinity;
const stockDeficit = Math.max(0, targetStock - currentStock);
const reorderQuanity = (currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks) ? Math.ceil(stockDeficit) : 0; 
const estimatedReorderCost = reorderQuanity * unitCost; 
const reorderNow = (currentStock <= reorderLevel) || (weeksOfCover < supplierLeadTimeWeeks);

console.log ("Item:", itemName); 
console.log ("Weeks of cover:", weeksOfCover.toFixed(2)); 
console.log ("Reorder now?", reorderNow); 
console.log ("Recommended reorder quanity:", reorderQuanity); 
console.log ("Estimated reorder cost: $"+ estimatedReorderCost.toFixed(2)); 
console.log ("Inputs -> stock:", currentStock, " | target:", targetStock, "| lead time (wks):", supplierLeadTimeWeeks); 
