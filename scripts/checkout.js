import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
// import '../data/cart-class.js';
//import '../data/backend-practice.js';
import { loadProducts,  loadProductsFtech } from "../data/products.js";

/*
async function loadPage() {
  await loadProductsFtech();
  renderOrderSummary();
  renderPaymentSummary();
}
loadPage();
*/

new Promise((resolve) => {
  loadProductsFtech().then(() => {
  renderOrderSummary();
  renderPaymentSummary();
  });
});

/*
new Promise((resolve) => {
  loadProducts(() => {
    resolve();
  });
}).then(() => {
  renderOrderSummary();
  renderPaymentSummary();
});
*?

/*
loadProducts(() => {
  renderOrderSummary();
  renderPaymentSummary();
});
*/