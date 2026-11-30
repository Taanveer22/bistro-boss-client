import { useEffect, useState } from "react";
import { useParams } from "react-router";
import useAxiosPublic from "../../hooks/useAxiosPublic";

const UpdateItem = () => {
  const [menuItem, setMenuItem] = useState({});
  const { id } = useParams();
  const axiosPublic = useAxiosPublic();

  useEffect(() => {
    const getMenuItem = async () => {
      const res = await axiosPublic.get(`/menus/${id}`);
      //   console.log(res.data);
      setMenuItem(res.data);
    };

    getMenuItem();
  }, [id, axiosPublic]);

  console.log(menuItem);

  return <div>mi : {menuItem.name}</div>;
};

export default UpdateItem;
