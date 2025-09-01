var maxProfit = function (Prices) {
  let minPrice = Infinity;
  let maxProfit = 0;

  for (let Price of Prices) {
    if (Price < minPrice) {
      minPrice = Price;
    }
    if (Price - minPrice > maxProfit) {
      maxProfit = Price - minPrice;
    }
  }
  return maxProfit;
};
console.log(maxProfit([7, 1, 5, 3, 6, 4])); // 5
console.log(maxProfit([7, 6, 4, 3, 1])); // 0
// Output: 5
// Explanation: Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.
// Note that buying on day 2 and selling on day 1 is not allowed because you must buy before you sell.
console.log(maxProfit([2, 4, 1])); // 2
// Output: 2
// Explanation: Buy on day 1 (price = 2) and sell on day 2 (price = 4), profit = 4-2 = 2.
console.log(maxProfit([2, 1, 2, 1, 0, 1, 2])); // 2
// Output: 2
// Explanation: Buy on day 5 (price = 0) and sell on day 6 (price = 2), profit = 2-0 = 2.
// Then buy on day 7 (price = 1) and sell on day 8 (price = 2), profit = 2-1 = 1.
