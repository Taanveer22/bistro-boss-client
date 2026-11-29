import { useForm } from "react-hook-form";
import useAxiosPublic from "../../hooks/useAxiosPublic";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import Swal from "sweetalert2";

const AddItems = () => {
  const { register, handleSubmit, reset } = useForm({});
  const axiosPublic = useAxiosPublic();
  const axiosSecure = useAxiosSecure();

  const imgbbHostingKey = import.meta.env.VITE_IMGBB_HOSTING_KEY;
  const imageHostingApi = `https://api.imgbb.com/1/upload?key=${imgbbHostingKey}`;

  const onSubmit = async (data) => {
    // console.log(data);
    const imageFile = { image: data.image[0] };
    // console.log(imageFile);
    const res = await axiosPublic.post(imageHostingApi, imageFile, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    // console.log(res.data);
    if (res?.data?.success) {
      const menuItem = {
        name: data.name,
        category: data.category,
        recipe: data.recipe,
        price: parseFloat(data.price),
        image: res.data.data.display_url,
      };
      // console.log(menuItem);
      const res2 = await axiosSecure.post("/menus", menuItem);
      // console.log(res2.data);
      if (res2?.data?.insertedId) {
        // reset place here to complete the form data
        reset();
        Swal.fire("Item added to menus");
      }
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box max-w-full border p-4">
          {/* recipe name row */}
          <label className="label">Recipe Name</label>
          <input
            {...register("name", { required: "Name is required" })}
            type="text"
            className="input w-full"
            placeholder="Recipe Name"
          />

          <div className="flex gap-6 my-4 w-full">
            {/* Category Column */}
            <div className="flex flex-col flex-1 gap-2">
              <label className="label">Category</label>
              <select
                defaultValue="Category"
                className="select w-full"
                {...register("category", { required: "category is required" })}
              >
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
                {...register("price", { required: "price is required" })}
                type="number"
                className="input w-full"
                placeholder="Price"
              />
            </div>
          </div>

          {/* recipe details row */}
          <label className="label">Recipe Details</label>
          <textarea
            {...register("recipe", { required: "recipe is required" })}
            className="textarea h-24 w-full"
            placeholder="Recipe Details"
          ></textarea>

          {/* file input upload row */}
          <input
            {...register("image", { required: "image is required" })}
            type="file"
            className="file-input file-input-ghost my-4"
          />

          {/* submit btn */}
          <button className="btn btn-warning w-xs">Add Items</button>
        </fieldset>
      </form>
    </div>
  );
};

export default AddItems;
