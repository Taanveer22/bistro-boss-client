import useAxiosPublic from "./useAxiosPublic";
import { useQuery } from "@tanstack/react-query";

const useMenuData = () => {
  const axiosPublic = useAxiosPublic();

  const { data: menuData = [], refetch } = useQuery({
    queryKey: ["menuData"],
    queryFn: async () => {
      const res = await axiosPublic.get("/menus");
      return res.data;
    },
  });

  return [menuData, refetch];
};

export default useMenuData;
