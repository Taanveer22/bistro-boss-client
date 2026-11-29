import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "./useAxiosSecure";
import useAuth from "./useAuth";

const useCartData = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();

  const { data: cartData = [], refetch } = useQuery({
    queryKey: ["cartData", user?.email],
    queryFn: async () => {
      // "?email=" have to match req.query.email
      const res = await axiosSecure.get(`/carts?email=${user?.email}`);
      return res.data;
    },
  });

  return [cartData, refetch];
};

export default useCartData;
