const fibonacci = function(count) {

    if (typeof count !== 'number' || count <=0 || Number.isNaN(count)) return 'OOPS'
    if (count === 1 || count === 2) return 1;
    let prev1 = 1;
    let prev2 = 1;
    for (let i= 3; i <= count; i++) {
        let current = prev1 + prev2;
        prev2 = prev1;
        prev1 = current;
    }
return prev1;
};

// Do not edit below this line
module.exports = fibonacci;
