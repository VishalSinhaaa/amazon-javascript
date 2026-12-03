 import { renderOrderSummary } from "./checkout/orderSummary.js";
 import { renderPaymentSummary } from "./checkout/paymentSummary.js";
 import {  loadProductsFetch } from "../data/products.js";
 import {loadCartFetch } from "../data/cart.js";
 import { renderCheckoutHeader } from "./checkout/checkoutHeader.js";
// import '../data/cart-class.js';
//import '../data/backend-practice.js'

/*first the asyncronus code will be run and wait for it to be finished. then we run resolve(); and resolve make it goes to the next step 
  new Promise((resolve)=>{  
    loadProducts(()=>{   
    resolve();
  });
}).then(()=>{


  loadProducts(()=>{
  
    renderOrderSummary();
    renderPaymentSummary();

  
  })
});
 
  */
/*
Promise.all([
  
  loadProductsFetch(), // this will return a promise and we can use it with promise.all

    new Promise((resolve) => {
      loadCart (()=>{
      resolve();    
      });
})

]).then((values) => {
    console.log(values);
    renderOrderSummary();
    renderPaymentSummary();

});

*/
/* Async await
 _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ 

async function loadPage(){
  console.log('load page')

  await loadProductsFetch();

  await new Promise((resolve) => {
    loadCart (()=>{
      resolve();    
      });
})

   renderOrderSummary();
   renderPaymentSummary();

  return 'value 2';
}
loadPage().then((value)=>{
 console.log('next step');
 console.log(value);
});

*/

async function loadPage(){

  //Using promise.all()
  try{

    await Promise.all([

      loadProductsFetch(),
      loadCartFetch()
    ])
    
  
  
  /*await new Promise((resolve,reject) => {
    loadCart (()=>{
      //reject('error1')
      resolve();    
      });
  })*/

      
  }catch(error){

   console.log('unxecptec error. Please try again later');
  };
  renderCheckoutHeader();
   renderOrderSummary();
   renderPaymentSummary();


}

  loadPage();

  