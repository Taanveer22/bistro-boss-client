import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import useCartData from "../../hooks/useCartData";
import { useEffect, useState } from "react";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";
import Swal from "sweetalert2";
import { useNavigate } from "react-router";

const CheckoutForm = () => {
  // Initialize the Stripe instance to handle payment actions
  const stripe = useStripe();
  // Initialize Elements to securely access form input data
  const elements = useElements();

  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();
  const [transactionId, setTransactionId] = useState("");
  const [paymentMethodError, setPaymentMethodError] = useState("");
  const [clientSecrectInfo, setClientSecretInfo] = useState("");
  const [cartData, refetch] = useCartData();
  const totalCartPrice = cartData.reduce((accumulator, currentValue) => {
    return accumulator + currentValue.price;
  }, 0);

  useEffect(() => {
    if (totalCartPrice > 0) {
      axiosSecure
        .post("/create-payment-intent", { price: totalCartPrice })
        .then((res) => {
          console.log(res.data);
          console.log(res.data.clientSecret);
          setClientSecretInfo(res.data.clientSecret);
        })
        .catch((error) => {
          console.log(error);
        });
    }
  }, [axiosSecure, totalCartPrice]);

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
      setPaymentMethodError(error);
    } else {
      console.log("payment method", paymentMethod);
    }

    // 6. Confirm payment
    const { paymentIntent, error: confirmPaymentError } =
      await stripe.confirmCardPayment(clientSecrectInfo, {
        payment_method: {
          card: card,
          billing_details: {
            email: user?.email || "anonymous",
            name: user?.name || "anonymous",
          },
        },
      });
    if (confirmPaymentError) {
      console.log("confirm payment error", confirmPaymentError);
    } else {
      console.log("payment intent", paymentIntent);
      if (paymentIntent.status === "succeeded") {
        console.log("transaction id", paymentIntent.id);
        setTransactionId(paymentIntent.id);

        // save the payment process into the database
        const paymentInfo = {
          email: user?.email,
          price: totalCartPrice,
          transactionId: paymentIntent.id,
          date: new Date(),
          cartIds: cartData.map((item) => item._id),
          menuItemIds: cartData.map((item) => item.menuId),
          status: "pending",
        };

        const res = await axiosSecure.post("/payments", paymentInfo);
        console.log("res data", res.data);

        if (res.data?.paymentResult?.insertedId) {
          refetch();
          Swal.fire("Payment done");
          navigate("/dashboard/user/paymentHistory");
        }
      }
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <CardElement
        options={{
          disableLink: true,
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
        disabled={!stripe || !clientSecrectInfo}
        className="btn btn-sm my-3 btn-success"
      >
        Pay
      </button>
      {paymentMethodError && <p>Payment Method Error: {paymentMethodError}</p>}
      {transactionId && <p>Transaction Id : {transactionId}</p>}
    </form>
  );
};

export default CheckoutForm;
