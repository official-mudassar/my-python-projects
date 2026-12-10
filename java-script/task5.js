// Storing consumer details and units consumed in variables
const consumerName = "Ahmed Raza";
const meterNumber = "MTR-98452";
const unitsConsumed = 250;
const ratePerUnit = 10;

// Calculating the electricity bill
const totalBill = unitsConsumed * ratePerUnit;

// Displaying the consumer details and total bill
console.log("Consumer Name:", consumerName);
console.log("Meter Number:", meterNumber);
console.log("Units Consumed:", unitsConsumed);
console.log("Rate per Unit: Rs.", ratePerUnit);
console.log("Total Electricity Bill: Rs.", totalBill);