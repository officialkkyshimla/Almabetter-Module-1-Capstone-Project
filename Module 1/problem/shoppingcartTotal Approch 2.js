function shoppingCartTotal(arr){
    return arr.reduce((prev,obj)=>prev+obj.price*obj.quantity,0);
}
const cart2 = [
  { name: "Fruits", price: 10, quantity: 5 },
  { name: "Vegetables", price: 8, quantity: 3 },
  { name: "Dairy", price: 5, quantity: 2 },
  { name: "Snacks", price: 3, quantity: 10 },
];

console.log(shoppingCartTotal(cart2));