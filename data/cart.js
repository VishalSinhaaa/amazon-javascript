// this file will contain all the code related to cart
// reason we seperated is to keep the project organised.

export let cart;

loadFromStorage();

export function updateCartQuantity(){

    let cartQuantity = 0;

            cart.forEach((cartItem) => {
              cartQuantity += cartItem.quantity;
            });
            
            document.querySelector('.js-cart-quantity')
              .innerHTML = cartQuantity;

}

export function loadFromStorage (){

      cart= JSON.parse(localStorage.getItem('cart'));

   if (!cart){
     
      cart = [{
        productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity : 2,
        deliveryOptionId : '1'
      },{
        productId : '15b6fc6f-327a-4ec4-896f-486349e85a3d',
        quantity : 1,
        deliveryOptionId : '2'
      }];

   }
   }


function saveToStorage(){
  localStorage.setItem ('cart', JSON.stringify(cart));
}


// this helps us add things to the cart. Item is an object with two properties product id and quantity. 
export function addToCart(productId,quantity = 1){

   let matchingItem;

          cart.forEach((cartItem) =>{

            if (productId === cartItem.productId){
                matchingItem = cartItem;
            }
          });
             
           if (matchingItem){
               matchingItem.quantity += quantity;
           }else {
            cart.push({
              productId, //productId : productId,
              quantity,  //quantity: quantity,
              deliveryOptionId: '1'
            });
          }

        

          saveToStorage();
}

/* Steps to remove the product from the cart
  1. Create a new array
  2. Loop throguh the cart
  3. Add each product to the new array ,except for this productID.

*/
export function removeFromCart(productId){
   const newCart = [];

   cart.forEach((cartItem) => {
      if (cartItem.productId !== productId){
        newCart.push(cartItem);
      }
   });
    cart = newCart;
    saveToStorage();
}

/*when we update delivery option we need to know product we want to upggrade and the delivery option we choose
   Steps to do this - 1. Loop through the cart and find the product.
                      2. update the delivery Option Id of the product */

export function updateDeliveryOption(productId,deliveryOptionId){

     let matchingItem;

      cart.forEach((cartItem ) =>{

        if (productId === cartItem.productId){
            matchingItem = cartItem;
        }
      });


      matchingItem.deliveryOptionId = deliveryOptionId;

      saveToStorage(); 
}


/*function to load cart from the backend
  ______________________________________

export function loadCart(fun){
  
  const xhr = new XMLHttpRequest();

  xhr.addEventListener('load',()=>{

    console.log(xhr.response);
    fun();
  })
 
  
  xhr.open('GET', 'https://supersimplebackend.dev/cart');
  xhr.send();
}
*/

export async function loadCartFetch(){
  const response = await fetch ('https://supersimplebackend.dev/cart');

  // returns the function itself instead of the actual text content.
  const text = await response.text();
  console.log(text);
  return text ;
}

//Extra feauture:Make the cart empty after creating an order.

export function resetCart(){

  cart = [];
  saveToStorage();
}

export function updateQuantity(productId, newQuantity){
  let matchingItem;

  cart.forEach((cartItem)=>{
    if(productId=== cartItem.productId){
      matchingItem = cartItem;
    }
  });

  
  // instead of leaving a 0-quantity item in the cart.
  if(newQuantity === 0){
    removeFromCart(productId);
    return;
  }

  matchingItem.quantity = newQuantity;

  saveToStorage();

}
