import { FaEdit, FaTrash } from "react-icons/fa";
import useMenuData from "../../hooks/useMenuData";

const ManageItems = () => {
  const menuData = useMenuData() || [];

  const handleDeleteFromMenu = (id) => {
    console.log(id);
  };

  console.log(menuData);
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
                  <button className="btn btn-xs btn-warning">
                    <FaEdit></FaEdit>
                  </button>
                </td>
                <td>
                  <button
                    onClick={() => handleDeleteFromMenu(menuItem?._id)}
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
