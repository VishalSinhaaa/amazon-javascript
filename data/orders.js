export const orders = JSON.parse(localStorage.getItem('orders')) || [];


export function addOrder (order){

  orders.unshift(order);    // to add the recent order to the front of the array instead of back
  saveToStorage(); 
}

function saveToStorage(){
  localStorage.setItem('orders',JSON.stringify(orders))
}


export function getOrder(orderId){

  let matchingOrder ;

   orders.forEach((order)=>{
      if (order.id === orderId){
          matchingOrder = order;
      }

   });

   return matchingOrder;
}