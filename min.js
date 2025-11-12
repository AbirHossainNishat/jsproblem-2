const lowest = Math.min(...heights2);
console.log(lowest);


const heights2 = ['rahim', 'robin', 'rafi', 'ron', 'rashed'];

let smallestName = heights2[0];

for (const name of heights2) {
  if (name.length < smallestName.length) {
    smallestName = name;
  }
}

console.log(smallestName);

function calculateElectronicsBudget(laptopCount, tabletCount, mobileCount) {
  const laptopPrice = 35000;
  const tabletPrice = 15000;
  const mobilePrice = 20000;

  const total =
    laptopCount * laptopPrice +
    tabletCount * tabletPrice +
    mobileCount * mobilePrice;

  return total;
}

// Example usage:
const budget = calculateElectronicsBudget(2, 1, 3);
console.log("Total budget required:", budget, "tk");

