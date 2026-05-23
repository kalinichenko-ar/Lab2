Array.prototype.reverse = function() {
    let copy = this.slice();
    return copy.concat(copy);
};

let arr = [1, 2, 3, 4, 5];
let result = arr.reverse();
console.log(result);