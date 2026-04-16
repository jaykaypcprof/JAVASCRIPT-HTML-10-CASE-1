"use strict";

/*
   New Perspectives on HTML5 and CSS3, 7th Edition
   Tutorial 10
   Case Problem 1

   Author: JAAFAR
   Date: 04/07/2026
   
   Filename: tc_cart.js
	
*/

// tc_cart.js
// This script builds the shopping cart table and displays it

// 10. Variable to keep a running total of the order
let orderTotal = 0;

// 11. Variable to build the HTML table for the shopping cart
let cartHTML = `<table>
<tr>
  <th>Item</th><th>Description</th><th>Price</th><th>Qty</th><th>Total</th>
</tr>`;

// 12. Loop through each item in the order
for (let i = 0; i < item.length; i++) {

  // a. Add a table row with an image of the current item
  cartHTML += `<tr>
    <td><img src='tc_item.png' alt='item ${item[i]}' /></td>`;

  // b. Add description, price, and quantity cells
  cartHTML += `<td>${itemDescription[i]}</td>
               <td>$${itemPrice[i].toFixed(2)}</td>
               <td>${itemQty[i]}</td>`;

  // c. Calculate the cost for the current item
  let itemCost = itemPrice[i] * itemQty[i];

  // d. Add a cell showing the item cost and close the table row
  cartHTML += `<td>$${itemCost.toFixed(2)}</td></tr>`;

  // e. Add the item cost to the running order total
  orderTotal += itemCost;
}

// 13. Add a subtotal row and close the table
cartHTML += `<tr>
  <td colspan='4'>Subtotal</td>
  <td>$${orderTotal.toFixed(2)}</td>
</tr>
</table>`;

// Display the shopping cart table in the div with ID 'cart'
document.getElementById("cart").innerHTML = cartHTML;