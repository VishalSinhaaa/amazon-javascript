import { cart, removeFromCart,updateDeliveryOption,updateQuantity } from "../../data/cart.js";
import { getProduct} from "../../data/products.js";
import { formatCurrency } from "../utils/money.js"; 
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import { deliveryOptions,getDeliveryOption } from "../../data/deliveryOptions.js";
import { renderPaymentSummary } from "./paymentSummary.js";
import { renderCheckoutHeader } from "./checkoutHeader.js";
import { calculateDeliveryDate } from "../../data/deliveryOptions.js";






// problem - normally we change code for each part one by one . now we make a function called renderOrderSummary so that we can avoid mistakes
export function renderOrderSummary (){  

    let cartSummaryHTML = '';

    cart.forEach((cartItem) => {


      const productId = cartItem.productId;

     const matchingProduct = getProduct(productId);

      //getting delivery option id out of the cart 
      const deliveryOptionId = cartItem.deliveryOptionId ;

      // just like products we will loop throguh the deliveryOptions and the matching id will be saved to deliveryOption.

      const deliveryOption = getDeliveryOption(deliveryOptionId);

      /*const today = dayjs();
      //Each delivery option take certain amount of days to delivery we will add that to the today dayjs()

      const deliveryDate = today.add(

        deliveryOption.deliveryDays , 'days'
        );

        //to display dayjs() to display in an easy format . we use format ()*/

        const dateString = calculateDeliveryDate(deliveryOption);

      cartSummaryHTML = cartSummaryHTML +`
      <div class="cart-item-container js-cart-item-container
        js-cart-item-container-${matchingProduct.id}">

          <div class="delivery-date">
            Delivery Date : ${dateString}
          </div>

          <div class="cart-item-details-grid">
            <img class="product-image"
              src="${matchingProduct.image}">

            <div class="cart-item-details">
              <div class="product-name">
                ${matchingProduct.name}
              </div>
              <div class="product-price">
                ${matchingProduct.getPrice()}
              </div>
              <div class="product-quantity
              js-product-quantity-${matchingProduct.id}">
                <span>
                  Quantity: <span class="quantity-label js-quantity-label-${matchingProduct.id}">${cartItem.quantity}</span>
                </span>
                <span class="update-quantity-link link-primary js-update-link"
                  data-product-id ="${matchingProduct.id}">
                  Update
                </span>

                <input type = "number" min="0" max ="999"
                  class = "quantity-input js-quantity-input-${matchingProduct.id}">

                <span class = "save-quantity-link link-primary js-save-link"
                  data-product-id = "${matchingProduct.id}"
                 >Save
                </span>
                
                <span class="delete-quantity-link link-primary js-delete-link-${matchingProduct.id}
                
                  js-delete-link" data-product-id ="${matchingProduct.id}">
                  Delete
                </span>
              </div>
            </div>

            <div class="delivery-options">
              <div class="delivery-options-title">
                Choose a delivery option:
              </div>
              ${deliveryOptionHTML(matchingProduct,cartItem)}
            </div>
          </div>
        </div>


      `;
    });

    function deliveryOptionHTML (matchingProduct,cartItem){
      let html  = '';
      deliveryOptions.forEach((deliveryOption)=>{         /* for each delivery option we generate some HTML .*/
        
          const dateString = calculateDeliveryDate(deliveryOption);

          // above part is for the days in how many days the product will come now below we will work with the price . 

          const priceString = deliveryOption.priceCents === 0  // Iternery Operator . if value removes true the value is after the question mark . if false then after the :
          ? 'Free'
          : `${formatCurrency(deliveryOption.priceCents)} -`;


          const isChecked = deliveryOption.id  === cartItem.deliveryOptionId;
          
          //to figure out which option should be checked we use the code below 
          html +=
          `<div class="delivery-option js-delivery-option" 
              data-product-id = "${matchingProduct.id}"
              data-delivery-option-id = "${deliveryOption.id}"
              >
            <input type="radio"
              ${isChecked ? 'checked' : '' }
              class="delivery-option-input"
              name="delivery-option-${matchingProduct.id}">
            <div>
              <div class="delivery-option-date">
                ${dateString}
              </div>
              <div class="delivery-option-price">
                $${priceString}  Shipping
            </div>
          </div>
        </div>
        `;

      });
    return html ; 
    }

    if(cart.length ===0){
      cartSummaryHTML =`
        <p>Your Cart is empty.</p>
        <a class= "button-primary view-products-link" href ="amazon.html">
        View products </a>
      `

    }

    document.querySelector('.js-order-summary')  // So basically we are generating  the HTML with JS  and put it on the page
      .innerHTML = cartSummaryHTML; 

    //when we click delete we are gonna do two steps.1 remove the product from the cart 2.update the HTMl
      document.querySelectorAll('.js-delete-link')
        .forEach((link) =>{
          link.addEventListener('click', ()=>{
              
          const productId = link.dataset.productId;
              removeFromCart(productId);

            
              renderCheckoutHeader();
              //this is to remove the whole item from the page 
              renderOrderSummary();

              renderPaymentSummary();  // to re generate the data after clicking delete 
              
          });
        });

    document.querySelectorAll('.js-delivery-option')
    .forEach((element)=>{
        element.addEventListener('click', ()=>{
            const {productId,deliveryOptionId} = element.dataset; 

            /*above is the shorthand property -> const productId = element.dataset.productId ;
                                                const deliveryOption id = element.dataset.deliveryOptionId ;*/

            updateDeliveryOption(productId, deliveryOptionId);
            renderOrderSummary(); // to re- run all the code and re generate all the HTML.  
            renderPaymentSummary(); 
        });
    });

    document.querySelectorAll('.js-update-link')
      .forEach((link)=>{
          link.addEventListener ('click',()=>{
            const productId = link.dataset.productId;

            // finds the one container that belong to that productID            
            const container = document.querySelector(`.js-cart-item-container-${productId}`);

            //classList.add -> adds class name to the element without removing the others.
              container.classList.add('is-editing-quantity') 
             // is-editing-quantity shows the input ,we will hide the label
          });
      });


      document.querySelectorAll('.js-save-link')
       .forEach((link)=>{
         link.addEventListener('click',()=>{
          const {productId} = link.dataset;

          

          
       const quantityInput = document.querySelector(`.js-quantity-input-${productId}`);

       const newQuantity = Number(quantityInput.value);// to always convert every value to number
       
       
       /*if the new quantity is not valid, we should
         return early and NOT run the rest of the code. This
         technique is called an "early return"*/

       if(newQuantity<0 || newQuantity >= 1000){
        alert('Quantity must be at least 0 and less than 1000');
        return;
       }
          updateQuantity(productId,newQuantity);

       const container = document.querySelector(`.js-cart-item-container-${productId}`);

          container.classList.remove('is-editing-quantity')

       


        renderCheckoutHeader();
        renderOrderSummary();
        renderPaymentSummary();

      });
       });
      
    
    

}

