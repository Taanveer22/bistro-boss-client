import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import CheckoutForm from "./CheckoutForm";

// Load Stripe securely using public API key from environment variables
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

const MyPayment = () => {
  return (
    // Wrap the form in Elements so CheckoutForm can access Stripe tools
    <Elements stripe={stripePromise}>
      {/* Render custom payment form inside the Stripe provider */}
      <CheckoutForm></CheckoutForm>
    </Elements>
  );
};

export default MyPayment;
