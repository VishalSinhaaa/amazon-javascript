import { orders } from "../data/orders.js";
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import { formatCurrency } from "./utils/money.js";
import { getProduct ,loadProductsFetch} from "../data/products.js";
import {cart, addToCart,updateCartQuantity } from "../data/cart.js";



async function loadPage(){

  await loadProductsFetch();

    let ordersHTML = '';

    orders.forEach((order) =>{

      const ordersTimeString = dayjs(order.orderTime).format('MMMM D')


      ordersHTML = ordersHTML + `
        
            <div class="order-container">
              
              <div class="order-header">
                <div class="order-header-left-section">
                  <div class="order-date">
                    <div class="order-header-label">Order Placed:</div>
                    <div>${ordersTimeString}</div>
                  </div>
                  <div class="order-total">
                    <div class="order-header-label">Total:</div>
                    <div>$${formatCurrency(order.totalCostCents)}</div>
                  </div>
                </div>

                <div class="order-header-right-section">
                  <div class="order-header-label">Order ID:</div>
                  <div>${order.id}</div>
                </div>
              </div>

              <div class="order-details-grid">
                ${productsListHTML(order)}
              </div>
            </div>

           `;
       
    });


    function productsListHTML(order){

      let productsListHTML = '';

      order.products.forEach((productDetails)=>{

        const product = getProduct(productDetails.productId);

        
        // Now it checks whether the delivery date has passed, same as the tracking page does.
        const deliveryLabel = dayjs().isBefore(dayjs(productDetails.estimatedDeliveryTime))
          ? 'Arriving on:'
          : 'Delivered on:';

        productsListHTML +=`
        
            <div class="product-image-container">
              <img src="${product.image}">
            </div>

            <div class="product-details">
              <div class="product-name">
                ${product.name}
              </div>
              <div class="product-delivery-date">
                ${deliveryLabel} ${
                    dayjs(productDetails.estimatedDeliveryTime).format('MMMM D')
                }
              </div>
              <div class="product-quantity">
              Quantity: ${productDetails.quantity}
              </div>
              
              <button class="buy-again-button button-primary js-buy-again"
                data-product-id="${product.id}">
                <img class="buy-again-icon" src="images/icons/buy-again.png">
                <span class="buy-again-message">Buy it again</span>
              </button>
            </div>

            <div class="product-actions">
              <a href="tracking.html?orderId=${order.id}&productId=${product.id}">
                <button class="track-package-button button-secondary">
                  Track package
                </button>
              </a>
            </div> 
            
        `;

      });

      return productsListHTML;

    }

    document.querySelector('.js-orders-grid').innerHTML = ordersHTML;
    updateCartQuantity()


    // So when someone clicks on buy again then we run the function add to cart and the quantity is supposed to increase by one. 

      document.querySelectorAll('.js-buy-again')
        .forEach((button) => {
          button.addEventListener('click', ()=>{  //get data attribute from the button
              const productId = button.dataset.productId;
                addToCart(productId);
                updateCartQuantity();
                
      // when some one clicks buy it again then the text changes to added then again after 1 seconds it changes back to buy it again
      // for this feature we will use setTimeout() -> two parameters (a function and time to wait before running function)


      button.innerHTML ='Added'
      setTimeout(()=>{
          button.innerHTML = `
            
          <img class="buy-again-icon" src="images/icons/buy-again.png">
          <span class="buy-again-message">Buy it again</span>
          `;
      },1000);

        });
     });

}
loadPage();
