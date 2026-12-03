import{cart,resetCart} from '../../data/cart.js'
import { getProduct } from '../../data/products.js';
import { getDeliveryOption, calculateDeliveryDate } from '../../data/deliveryOptions.js';
import { formatCurrency } from '../utils/money.js';
import { addOrder } from '../../data/orders.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';

export function renderPaymentSummary(){

  let productPriceCents = 0 ; 
  let shippingPriceCents = 0 ;
  //To calculate the cost of item steps -> 1. loop through the cart 2. for each product price * quntity 3. Add everything together.

  let cartQuantity = 0 ;

  cart.forEach((cartItem) => {
   
    cartQuantity = cartQuantity + cartItem.quantity; // to update the Item quantity
    
    const product = getProduct(cartItem.productId);
    productPriceCents +=  product.priceCents * cartItem.quantity;  // to calculate total cost of product .

   // To calculate the shipping costs -> 1. Loop though the cart 2. add all the shipping costs together .
    
    const deliveryOption = getDeliveryOption(cartItem.deliveryOptionId);
    shippingPriceCents+= deliveryOption.priceCents;
  });

  const totalBeforeTaxCents = productPriceCents + shippingPriceCents;

  const taxCents = totalBeforeTaxCents * 0.1 ;  //This is to calculate the 10% tax 

  const totalCents = totalBeforeTaxCents + taxCents;

  // After calculating all the costs now we will generate the HTML below .
  
  const paymentSummaryHTML = `

            <div class="payment-summary-title">
              Order Summary
            </div>

            <div class="payment-summary-row">
              <div>Items (${cartQuantity}):</div>
              <div class="payment-summary-money">
                $${formatCurrency(productPriceCents)}
              </div>
            </div>

            <div class="payment-summary-row">
              <div>Shipping &amp; handling:</div>
              <div class="payment-summary-money">
                $${formatCurrency(shippingPriceCents)}
              </div>
            </div>

            <div class="payment-summary-row subtotal-row">
              <div>Total before tax:</div>
              <div class="payment-summary-money">
                $${formatCurrency(totalBeforeTaxCents)}
              </div>
            </div>

            <div class="payment-summary-row">
              <div>Estimated tax (10%):</div>
              <div class="payment-summary-money">
                $${formatCurrency(taxCents)}
              </div>
            </div>

            <div class="payment-summary-row total-row">
              <div>Order total:</div>
              <div class="payment-summary-money">
                $${formatCurrency(totalCents)}
              </div>
            </div>

            <button class="place-order-button button-primary 
              js-place-order">
              Place your order
            </button>
        
  `;

  document.querySelector('.js-payment-summary')
    .innerHTML = paymentSummaryHTML;


  //When we click this button .Then we will request to the backend to create the order(Using fetch to request)
  // Headers gives the backend more information about our request
  document.querySelector('.js-place-order')
    .addEventListener ('click', async () =>{

      
      // cart.length gives the actual number of items in the array.
      if(cart.length === 0){
        return;
      }
      
      try{

          const response =  await fetch('https://supersimplebackend.dev/orders',{
              method: 'POST',
              headers:{
                  'Content-type': 'application/json'  // This tells the backend what type of data we are sending to the backend.
                  },
              body: JSON.stringify({
                  cart: cart    // we cant directly send an object directly. We need to convert it into a JSON string.
              })    
            });

          //Protection 2 : if server said no , then dont save anything and we wont redirect to the next page .
          if(!response.ok){
            throw new Error ('Order failed');
          }

          const order = await response.json()  //to get the data which is attached to the response we use response ()
          
          // Override estimatedDeliveryTime on each product using the delivery option the user selected,
          // because the backend calculates its own date which ignores the user's choice.
          order.products.forEach((productDetails) => {
            const cartItem = cart.find((item) => item.productId === productDetails.productId);
            if (cartItem) {
              const deliveryOption = getDeliveryOption(cartItem.deliveryOptionId);
              // Calculate how many days from today and store as an ISO date string
              let remainingDays = deliveryOption.deliveryDays;
              let deliveryDate = dayjs();
              while (remainingDays > 0) {
                deliveryDate = deliveryDate.add(1, 'day');
                const dayOfWeek = deliveryDate.format('dddd');
                if (dayOfWeek !== 'Saturday' && dayOfWeek !== 'Sunday') {
                  remainingDays--;
                }
              }
              productDetails.estimatedDeliveryTime = deliveryDate.toISOString();
            }
          });

          addOrder(order);

          // Bug fix 2: resetCart() was outside the try block, so if the order failed
          // the cart would still get wiped. Moved it here so it only runs on success.
          resetCart();

          //window.location is special object provided by the JS. It lets us control the URL at the top of the browser
          window.location.href = 'orders.html';    // orders.html is the file path. Current file is checkout.html

      }catch(error){
        console.log('Unexpected error.Try again later.');
      }

    });  
}
