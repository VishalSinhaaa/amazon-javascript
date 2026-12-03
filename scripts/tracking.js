 
import { getProduct } from "../data/products.js";
import { getOrder } from "../data/orders.js"; 
import { loadProductsFetch } from "../data/products.js";
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';



async function loadPage(){

  await loadProductsFetch();
 
  const url =new URL(window.location.href);
  const orderId= url.searchParams.get('orderId')
  const productId =url.searchParams.get('productId')

  const order = getOrder(orderId);
  const product = getProduct(productId);

 
  let productDetails;
  order.products.forEach((details)=>{
      if(details.productId === product.id){
        productDetails = details;
      }
  });


  const today = dayjs();  // current date and time as a dayjs object

  const orderTime = dayjs(order.orderTime);  // converts the order's timestamp string into a dayjs object so we can do date math on it

  const deliveryTime = dayjs(productDetails.estimatedDeliveryTime);  // converts the product's estimated delivery timestamp into a dayjs object

  // .valueOf() converts each dayjs object into milliseconds (a plain number) so the subtraction gives correct results.
  // Without it, JS tries to subtract objects which produces NaN.
  // Formula: how far we are between orderTime and deliveryTime, expressed as a percentage.
  const rawProgress = ((today.valueOf() - orderTime.valueOf()) / (deliveryTime.valueOf() - orderTime.valueOf())) * 100;

  
  // overflows its container when today is past the delivery date.
  const percentProgress = Math.min(100, Math.max(0, rawProgress));

  // .isBefore() is dayjs's built-in comparison method.
  // Using < directly on dayjs objects always returns false because JS compares them as objects, not dates.
  const deliveredMessage = today.isBefore(deliveryTime) ? 'Arriving on' : 'Delivered on';

  

  const trackingHTML = `
  
            <a class="back-to-orders-link link-primary" href="orders.html">
              View all orders
            </a>

            <div class="delivery-date">
              ${deliveredMessage} ${
                dayjs(productDetails.estimatedDeliveryTime).format('dddd, MMMM D')
              }
            </div>

            <div class="product-info">
              ${product.name}
            </div>

            <div class="product-info">
              Quantity :${productDetails.quantity}
            </div>

            <img class="product-image" src="${product.image}">

            <div class="progress-labels-container">
              <div class="progress-label ${
                percentProgress <50 ? 'current-status' : ''
              }">Preparing
              </div>
              <div class="progress-label ${
                  percentProgress >=50 && percentProgress <100? 'current-status':''
                }">
                Shipped </div>
              <div class="progress-label ${
                percentProgress >=100 ? 'current-status' : ''
              }"> Delivered
              </div>
            </div>

              <div class="progress-bar-container">
              
               <div class="progress-bar"style ="width:${percentProgress}%"></div>
              </div>
            
 `
 

 document.querySelector('.js-order-tracking').innerHTML = trackingHTML;

 }




 loadPage();
