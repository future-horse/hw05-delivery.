// delivery.js - ...
// Rules: ...

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = true;


const deliveryFee = distanceKm * 2;

// calculation
let totalPrice;

 if (orderTotal >=50 || isMember){
    totalPrice = orderTotal;
 } else {
    totalPrice = orderTotal + deliveryFee;

 }
 console.log (`საბოლოო თანხა: ${totalPrice}`);

// decision

// result