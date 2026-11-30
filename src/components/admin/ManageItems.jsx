import { FaEdit, FaTrash } from "react-icons/fa";
import useMenuData from "../../hooks/useMenuData";
import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { Link } from "react-router";

const ManageItems = () => {
  const axiosSecure = useAxiosSecure();
  const [menuData, refetch] = useMenuData();
  // console.log(menuData);

  const handleDeleteFromMenu = (menuItem) => {
    // console.log(menuItem);
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        const res = await axiosSecure.delete(`/menus/${menuItem._id}`);
        console.log(res.data);
        if (res?.data?.deletedCount > 0) {
          // refetch place here to update the UI with the latest menuData
          refetch();
          Swal.fire({
            title: "Deleted!",
            text: "Menu item has been deleted.",
            icon: "success",
          });
        }
      }
    });
  };

  return (
    <section>
      <div className="flex items-center justify-evenly">
        <h1 className="text-2xl font-medium">
          Total Menu Items : {menuData.length}
        </h1>
      </div>
      <div className="overflow-x-auto">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th>Serial</th>
              <th>Image</th>
              <th>Name</th>
              <th>Price</th>
              <th>Update</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {/* loop through all the cart items */}
            {menuData.map((menuItem, index) => (
              <tr key={menuItem?._id}>
                <td>{index + 1}</td>
                <td>
                  <div className="avatar">
                    <div className="mask mask-squircle h-12 w-12">
                      <img
                        src={menuItem?.image}
                        alt="Avatar Tailwind CSS Component"
                      />
                    </div>
                  </div>
                </td>
                <td>{menuItem?.name}</td>
                <td>{menuItem?.price}</td>
                <td>
                  <Link to={`/dashboard/admin/UpdateItem/${menuItem?._id}`}>
                    <button className="btn btn-xs btn-warning">
                      <FaEdit></FaEdit>
                    </button>
                  </Link>
                </td>
                <td>
                  <button
                    onClick={() => handleDeleteFromMenu(menuItem)}
                    className="btn btn-xs btn-error"
                  >
                    <FaTrash></FaTrash>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default ManageItems;
