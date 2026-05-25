"use client";

/**
 * loadRazorpayScript
 * Dynamically injects the Razorpay checkout.js script into the document.
 * Returns a Promise that resolves to `true` when loaded, `false` on error.
 */
export function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (typeof window === "undefined") return resolve(false);

    // Already loaded
    if (window.Razorpay) return resolve(true);

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.head.appendChild(script);
  });
}

/**
 * openRazorpayCheckout
 *
 * Opens the Razorpay payment modal and returns a Promise that:
 *  - resolves with { razorpay_order_id, razorpay_payment_id, razorpay_signature }
 *    on success.
 *  - rejects with an Error on payment failure or user dismiss.
 *
 * @param {Object} options
 * @param {string} options.key            - Razorpay public key (rzp_test_xxx)
 * @param {number} options.amount         - Amount in paise
 * @param {string} options.currency       - "INR"
 * @param {string} options.orderId        - Razorpay order ID
 * @param {string} options.name           - Business name shown in modal
 * @param {string} options.description    - Booking description
 * @param {string} options.image          - Logo URL (optional)
 * @param {Object} options.prefill        - { name, email, contact }
 * @param {string} options.themeColor     - Hex color for modal
 */
export function openRazorpayCheckout({
  key,
  amount,
  currency = "INR",
  orderId,
  name = "D'Naina's Dreamland",
  description = "Cottage Booking",
  image = "/img/img1.jpeg",
  prefill = {},
  themeColor = "#E67E22",
}) {
  return new Promise((resolve, reject) => {
    const options = {
      key,
      amount,
      currency,
      name,
      description,
      image,
      order_id: orderId,
      prefill,
      theme: { color: themeColor },

      handler: function (response) {
        resolve({
          razorpay_order_id: response.razorpay_order_id,
          razorpay_payment_id: response.razorpay_payment_id,
          razorpay_signature: response.razorpay_signature,
        });
      },

      modal: {
        ondismiss: function () {
          reject(new Error("Payment cancelled by user"));
        },
      },
    };

    const rzp = new window.Razorpay(options);

    rzp.on("payment.failed", function (response) {
      reject(
        new Error(
          response.error?.description || "Payment failed. Please try again."
        )
      );
    });

    rzp.open();
  });
}
