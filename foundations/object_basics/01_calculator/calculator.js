const add = function(a, b) {
  return a + b;
};

const subtract = function(a, b) {
  return a - b;
	
};

const sum = function(array) {
  let total = 0;

  for (let i = 0; i < array.length; i++) {  
    total += array[i];
  } 

  return total;	
};

const multiply = function(array) {
 let product = 1;

 for (let i = 0; i < array.length; i++) {
  product *= array[i]
 }
 return product;

};

const power = function(a, b) {
  return a ** b;
	
};

const factorial = function(n) {
  let product = 1;
  
  for (let i = 1; i <= n; i++) {
      product *=i;
    }
  return product;
};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial
};
