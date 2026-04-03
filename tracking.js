/**
 * ============================================================
 * tracking.js — Centralized dataLayer Event Library
 * ============================================================
 *
 * PURPOSE:
 *   This file manages ALL dataLayer push events for the site.
 *   GTM reads these events and triggers the appropriate tags
 *   (GA4, Meta Pixel, etc.) inside the GTM interface.
 *
 * HOW IT WORKS:
 *   window.dataLayer is an array that Google Tag Manager listens to.
 *   Every time we push an object into it, GTM processes the event
 *   and fires any matching triggers in your GTM container.
 *
 * HOW TO MODIFY:
 *   - To add a new event: create a new function below following the
 *     same pattern (push an object with { event, ...data } ).
 *   - To change event data: update the properties inside each function.
 *   - NEVER call Meta Pixel (fbq) or GA4 (gtag) directly here.
 *     All external tags are managed inside GTM.
 *
 * GTM CONTAINER: GTM-TTKBQCVD
 * ============================================================
 */


// ─── Initialise dataLayer ────────────────────────────────────────────────────
// GTM creates this array automatically, but we initialise it here as a safety
// net in case a page loads before GTM has finished parsing.
window.dataLayer = window.dataLayer || [];


// ─── Helper: push to dataLayer ───────────────────────────────────────────────
// All event functions call this helper so you only need to change
// the push mechanism in one place.
function pushEvent(eventData) {
  window.dataLayer.push(eventData);
  // Optional: log events to console during development
  console.log('[DataLayer Event]', eventData);
}


// ============================================================
// PAGE VIEW EVENT
// Trigger: Home page load
// GTM Event Name: page_view
// ============================================================
function trackPageView(data) {
  pushEvent({
    event: 'page_view',
    page_type: data.page_type || 'home',
    page_title: data.page_title || document.title,
    currency: 'USD'
  });
}


// ============================================================
// VIEW ITEM EVENT
// Trigger: Product page load
// GTM Event Name: view_item
// ============================================================
function trackViewItem(product) {
  pushEvent({
    event: 'view_item',
    page_type: 'product',
    product_id: product.id,
    product_name: product.name,
    price: product.price,
    currency: 'USD',
    category: product.category || 'General'
  });
}


// ============================================================
// ADD TO CART EVENT
// Trigger: "Add to Cart" button click
// GTM Event Name: add_to_cart
// ============================================================
function trackAddToCart(product) {
  pushEvent({
    event: 'add_to_cart',
    page_type: 'product',
    product_id: product.id,
    product_name: product.name,
    price: product.price,
    quantity: product.quantity || 1,
    currency: 'USD',
    category: product.category || 'General'
  });
}


// ============================================================
// BEGIN CHECKOUT EVENT
// Trigger: Checkout page load
// GTM Event Name: begin_checkout
// ============================================================
function trackBeginCheckout(cart) {
  pushEvent({
    event: 'begin_checkout',
    page_type: 'checkout',
    value: cart.total,
    currency: 'USD',
    items: cart.items || []
  });
}


// ============================================================
// PURCHASE EVENT
// Trigger: Thank You page load (after successful order)
// GTM Event Name: purchase
// ============================================================
function trackPurchase(order) {
  pushEvent({
    event: 'purchase',
    page_type: 'thank_you',
    transaction_id: order.id,
    value: order.total,
    currency: 'USD',
    items: order.items || []
  });
}


// ============================================================
// GENERATE LEAD EVENT
// Trigger: Contact form submit
// GTM Event Name: generate_lead
// ============================================================
function trackGenerateLead(formData) {
  pushEvent({
    event: 'generate_lead',
    page_type: 'contact',
    form_name: formData.form_name || 'contact_form',
    currency: 'USD',
    value: 0
  });
}
