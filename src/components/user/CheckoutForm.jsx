import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";

const CheckoutForm = () => {
  // Initialize the Stripe instance to handle payment actions
  const stripe = useStripe();
  // Initialize Elements to securely access form input data
  const elements = useElements();

  // Function that runs when the user clicks the Pay button
  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1. Stop the function if Stripe or Elements hasn't finished loading yet
    if (!stripe || !elements) {
      return;
    }

    //2. Grab the card details the user typed into the CardElement input
    const card = elements.getElement(CardElement);

    //3.  Stop the function if the card input field isn't found
    if (card === null) {
      return;
    }

    //4. Send the card details to Stripe to generate a secure payment method
    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card,
    });

    //5. Check if Stripe returned an error or successfully created the payment method
    if (error) {
      console.log("payment error", error);
    } else {
      console.log("payment method", paymentMethod);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <CardElement
        options={{
          style: {
            base: {
              fontSize: "16px",
              color: "#424770",
              "::placeholder": {
                color: "#aab7c4",
              },
            },
            invalid: {
              color: "#9e2146",
            },
          },
        }}
      ></CardElement>
      <button
        type="submit"
        disabled={!stripe}
        className="btn btn-sm my-3 btn-success"
      >
        Pay
      </button>
    </form>
  );
};

export default CheckoutForm;
