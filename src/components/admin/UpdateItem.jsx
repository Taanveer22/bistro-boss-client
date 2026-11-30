import { useEffect, useState } from "react";
import { useParams } from "react-router";
import useAxiosPublic from "../../hooks/useAxiosPublic";
import { useForm } from "react-hook-form";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import Swal from "sweetalert2";

// Static constants outside the component
const imgbbHostingKey = import.meta.env.VITE_IMGBB_HOSTING_KEY;
const imageHostingApi = `https://api.imgbb.com/1/upload?key=${imgbbHostingKey}`;

const UpdateItem = () => {
  // State & Hooks at the top
  const [menuItem, setMenuItem] = useState({});
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const axiosPublic = useAxiosPublic();
  const axiosSecure = useAxiosSecure();
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm({});

  // Side Effects
  // load the menu item, then fill the form with its values
  useEffect(() => {
    const getMenuItem = async () => {
      try {
        setLoading(true);
        const res = await axiosPublic.get(`/menus/${id}`);
        setMenuItem(res.data);
        reset({
          name: res.data.name,
          category: res.data.category,
          price: res.data.price,
          recipe: res.data.recipe,
        });
      } catch (error) {
        console.log("Failed to load menu item:", error);
        Swal.fire("Could not load the item");
      } finally {
        setLoading(false);
      }
    };

    getMenuItem();
  }, [id, axiosPublic, reset]);

  console.log(menuItem);

  // Event Handlers
  const onSubmit = async (data) => {
    try {
      // keep the old image unless the user picks a new one
      let imageUrl = menuItem.image;

      if (data.image?.[0]) {
        const imageFile = { image: data.image[0] };
        const res = await axiosPublic.post(imageHostingApi, imageFile, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });

        if (!res?.data?.success) {
          Swal.fire("Image upload failed");
          return;
        }
        imageUrl = res.data.data.display_url;
      }

      // this is outside the if, so it runs with or without a new image
      const updatedItem = {
        name: data.name,
        category: data.category,
        recipe: data.recipe,
        price: parseFloat(data.price),
        image: imageUrl,
      };

      const res2 = await axiosSecure.patch(
        `/menus/${menuItem._id}`,
        updatedItem,
      );

      if (res2?.data?.modifiedCount > 0) {
        // update state so the "Current Image" preview shows the new image
        setMenuItem({ ...menuItem, ...updatedItem });
        // image: null clears the file input
        reset({
          name: updatedItem.name,
          category: updatedItem.category,
          price: updatedItem.price,
          recipe: updatedItem.recipe,
          image: null,
        });
        Swal.fire("Item updated successfully");
      } else if (res2?.data?.matchedCount > 0) {
        Swal.fire("No changes were made");
      } else {
        Swal.fire("Item not found");
      }
    } catch (error) {
      console.log("Update failed:", error);
      Swal.fire("Something went wrong. Please try again.");
    }
  };

  // spinner until the data arrives
  if (loading) {
    return (
      <div className="flex justify-center my-20">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  // loading finished but no item came back
  if (!menuItem._id) {
    return <p className="text-center my-20">Item not found.</p>;
  }

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box max-w-full border p-4">
          {/* recipe name row */}
          <label className="label">Recipe Name</label>
          <input
            {...register("name")}
            type="text"
            className="input w-full"
            placeholder="Recipe Name"
          />

          <div className="flex gap-6 my-4 w-full">
            {/* Category Column */}
            <div className="flex flex-col flex-1 gap-2">
              <label className="label">Category</label>
              <select className="select w-full" {...register("category")}>
                <option disabled={true}>Select a category</option>
                <option>salad</option>
                <option>soup</option>
                <option>pizza</option>
                <option>dessert</option>
                <option>drink</option>
              </select>
            </div>

            {/* Price Column */}
            <div className="flex flex-col flex-1 gap-2">
              <label className="label">Price</label>
              <input
                {...register("price")}
                type="number"
                step="0.01"
                className="input w-full"
                placeholder="Price"
              />
            </div>
          </div>

          {/* recipe details row */}
          <label className="label">Recipe Details</label>
          <textarea
            {...register("recipe")}
            className="textarea h-24 w-full"
            placeholder="Recipe Details"
          ></textarea>

          {/* current image preview */}
          {menuItem.image && (
            <div className="my-4">
              <label className="label">Current Image</label>
              <img
                src={menuItem.image}
                className="w-40 h-40 object-cover rounded-lg"
                alt="Current menu item"
              />
            </div>
          )}

          {/* file input upload row (not required, empty keeps the old image) */}
          <input
            {...register("image")}
            type="file"
            accept="image/*"
            className="file-input file-input-ghost my-4"
          />

          {/* submit btn */}
          <button disabled={isSubmitting} className="btn btn-info w-xs">
            {isSubmitting ? "Updating..." : "Update Item"}
          </button>
        </fieldset>
      </form>
    </div>
  );
};

export default UpdateItem;
