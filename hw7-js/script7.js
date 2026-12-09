// Array.prototype.myForEach = function (callback) {
//     const myArray = this;
//     for(const item of myArray) {
//         callback(item);
//     }
// };
// const numbers = [123, 234, 345, 456, 567, 678];
// numbers.myForEach((num) => console.log(num));
Array.prototype.myFilter = function (value) {
    const array = [];
    for(const item of this){
        if (value(item)){
            array.push(item);
        }
    }
    return array;
}
let drinks = [
    {name: 'milk', price: 54, volume: '900ml'},
    {name: 'kefir', price: 47, volume: '500ml'},
    {name: 'cola', price: 45, volume: '250ml'},
    {name: 'juice', price: 50, volume: '450ml'},
    {name: 'water', price: 22, volume: '300ml'},
];
const result = drinks.myFilter((drink) => drink.price < 49);
console.log(result);
