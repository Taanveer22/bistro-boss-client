import { useForm } from "react-hook-form";

const AddItems = () => {
  const { register, handleSubmit } = useForm({});

  const onSubmit = (data) => {
    console.log(data);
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
