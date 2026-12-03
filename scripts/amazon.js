// first we will create the object and their properities and we try always to have them the same properties .we want them identical

// Now we are getting all the products data from the data/products.js file (it was already there  ) from this file we will generate the HTML 

import{cart,addToCart,updateCartQuantity} from '../data/cart.js';
import {products,loadProductsFetch} from '../data/products.js';


loadProductsFetch().then (()=>{
  renderProductsGrid();
});

//Creating function to load the products . it will be easier to use this function in other files
function renderProductsGrid(){



  // to combine all the html together we will create a varaible  
  let productsHTML = '';


  const url = new URL(window.location.href)
  const search = url.searchParams.get('search');

  let filteredProducts = products;

  // if search exits in the URL parameters . Then it filters the products that match the search.

  if(search){
    filteredProducts = products.filter((product) => {

      let matchingKeyword = false ;

      product.keywords.forEach((keyword)=>{
          
        if(keyword.toLowerCase().includes(search.toLowerCase())){
          matchingKeyword = true;
        }

      });

        return matchingKeyword || product.name.toLowerCase().includes(search.toLowerCase());
    
    });
  }



  /*So in this forEach loop,it takes the each product from the products and save  the product.
  first it takes the product and then runs the function then take the product again and then run the function*/

  filteredProducts.forEach((product)=>{ 

    //for each of these products we want to create some html.  
    // this productsHTML is called accumulator pattern - we loop through the array and each time we are adding to the result            
    productsHTML = productsHTML + ` 
        <div class="product-container">             
                <div class="product-image-container">
                  <img class="product-image"
                  
                    src="${product.image}">  
                </div>

                <div class="product-name limit-text-to-2-lines"> 
                  ${product.name}
                </div>

                <div class="product-rating-container">
                  <img class="product-rating-stars"
                    src="${product.getStarsUrl()}">
                  <div class="product-rating-count link-primary">
                    ${product.rating.count}
                  </div>
                </div>

                <div class="product-price">
                  ${product.getPrice()}
                </div>

                <div class="product-quantity-container">
                  <select class="js-quantity-selector-${product.id}">
                    <option selected value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                    <option value="6">6</option>
                    <option value="7">7</option>
                    <option value="8">8</option>
                    <option value="9">9</option>
                    <option value="10">10</option>
                  </select>
                </div>

                ${product.extraInfoHTML()}
                

                <div class="product-spacer"></div>

                <div class="added-to-cart js-added-to-cart-${product.id}">
                  <img src="images/icons/checkmark.png">
                  Added
                </div>

                <button class="add-to-cart-button button-primary js-add-to-cart-button"
                data-product-id= "${product.id}">
                  Add to Cart
                </button>
              </div>`;

  });

  document.querySelector('.js-products-grid')
    .innerHTML = productsHTML;



   updateCartQuantity();


    let addedMessageTimeouts = {};


    // adding click feature to add to cart button with the help of event listner.
  document.querySelectorAll('.js-add-to-cart-button')
    .forEach((button)=> {
        button.addEventListener('click', ()=>{     // get data attribute from the button 
            const{productId} = button.dataset;  // const productId = button.dataset.productId;  
              
    
      const quantitySelector = document.querySelector(`.js-quantity-selector-${productId}`);
      const quantity = Number(quantitySelector.value); //to get the value out of a <select> element 
              addToCart(productId,quantity);

             

              const addMessage = document.querySelector(`.js-added-to-cart-${productId}`)

               addMessage.classList.add('added-to-cart-visible');

              

                const previousTimeoutId = addedMessageTimeouts[productId];
                if(previousTimeoutId){
                  clearTimeout(previousTimeoutId);
                }
                  const timeoutId = setTimeout(() => {
                    addMessage.classList.remove('added-to-cart-visible');
                  }, 2000);

                  addedMessageTimeouts[productId] =timeoutId;
              

              updateCartQuantity();


            // Now on main page we will change the add to cart qunatity
    });

    }); 


  document.querySelector('.js-search-button')
    .addEventListener('click',()=>{
      const search = document.querySelector('.js-search-bar').value;
      window.location.href = `amazon.html?search=${search}`;

    });
            
}   


//Extra feature: searching by pressing 'Enter' on the keyboard

document.querySelector('.js-search-bar')
  .addEventListener('keydown',(event)=>{
    if(event.key === 'Enter'){
      const search = document.querySelector('.js-search-bar').value;
      window.location.href = `amazon.html?search=${search}`;
    }
  });


  
          
    



