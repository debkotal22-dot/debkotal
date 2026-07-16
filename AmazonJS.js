import { cartData } from "../data/dataStored.js";
import {productsInfo, loadProducts} from '../data/products.js';
import { moneyFormat } from "./utils/money.js";

// import { cartData as cartStoredData} from "../data/dataStored.js";
// above line will help to create no conflict between 
// cartData and newly declared cartData variable
// const cartData = [];
loadProducts(renderProductsGrid);

function renderProductsGrid() {

let container = document.querySelector('.product-grid');

function amazonMain(product) {
    return `
    <div class="product-container">

        <div class="img-container">
            <img class="product-img" src="${product.image}">
        </div>

        <p class="discription">${product.name}</p>

        <div class="rating-container">
            <img class="ratings-img" src="${product.getStarsURL()}">
            <p class="ratings-num">${product.rating.count}</p>
        </div>

        <span class="price">
            ${product.getPrice()}
        </span>

        <select class="dropdown">
            <option value="1">1</option>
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

        ${product.sizeChart()}

        <div class="result-display product-spacer"></div>

        <div class="add-to-cart-button"
        data-product-image='${product.image}'
        data-product-id="${product.id}"
        data-product-name="${product.name}"
        data-product-price="${moneyFormat(product.priceCents)}">
            Add to Cart
        </div>
    </div>`;
}

function renderAllProducts() {
    let html='';

    productsInfo.forEach((product) => {
        html += amazonMain(product);
    });
    container.innerHTML = html;
}

renderAllProducts();
function cartbutton() {
const cartButton = document.querySelectorAll('.add-to-cart-button');

cartButton.forEach((button) => {

    button.addEventListener('click', () => {
    const displayResult = button.parentElement.querySelector('.product-spacer');

    displayResult.innerHTML = `<img class="added-text" src="images/icons/checkmark.png">Added`;
    
    setTimeout(() => {
        displayResult.innerHTML = '';
    }, 2000);

    const productDataId = button.dataset.productId;
    const productImg = button.dataset.productImage;
    const productDataName = button.dataset.productName;
    // const productDataQuantity = Number(document.querySelector('.dropdown').value);
    //this will work for only 1st product only so we comment out this
    const productDataQuantity = Number(button.parentElement.querySelector('.dropdown').value);
    const productDataPrice = Number(button.dataset.productPrice);

    let matchingItem = false;

    cartData.forEach((item) => {
        if(item.productID === productDataId) {
            item.quantity += productDataQuantity;
            // item.price += productDataPrice;
            matchingItem = true;
        }        
    });

    if(!matchingItem) {

        cartData.push({
            productID : productDataId,
            quantity : productDataQuantity, 
            deliveryid : '1'           
        });
        // matchingItem = false;
    }

    localStorage.setItem("cartData", JSON.stringify(cartData));

    cartQuantityCount();
});
});
}

cartbutton();

//cart quantity
function cartQuantityCount() {

    const cartQuantity = document.querySelector('.cart-quantity');
    let quantityCount = 0;

    cartData.forEach((item) => {

        if(item.quantity > 0) {
            quantityCount += item.quantity;    
        }
        else{
            quantityCount = 0;
        }
    });

    cartQuantity.innerHTML = quantityCount;
}

// cartQuantityCount();

//header section search code

const searchBar = document.querySelector('.search-text');
const searchIcon = document.querySelector('.search-icon-button');

function amazonHTMLdisplay() {
    let addHTML = '';
    const searchValue = searchBar.value.trim().toLowerCase();
    let found = false;

    productsInfo.forEach((product) => {
        if(product.keywords.includes(searchValue)) {
            addHTML += amazonMain(product);
            found= true;
        }
    });

    if(!found){
        addHTML = `<p class="no-product-found-text">No products matched your search.</p>`;
    }

    container.innerHTML = addHTML ;
}

searchIcon.addEventListener('click', () => {
    amazonHTMLdisplay();
});

searchBar.addEventListener('keydown', (event) => {
    if(event.key === 'Enter') {
        amazonHTMLdisplay();
        cartbutton();
    }
});
}