const MenuItemCard = ({ element }) => {
  const { name, image, recipe, price } = element;

  return (
    <div className="flex gap-3 justify-between">
      <div className="flex gap-3">
        <img
          src={image}
          className="w-30 object-cover rounded-b-full rounded-tr-full"
        />
        <div>
          <h2 className="mb-1 text-left">{name}------------</h2>
          <p className="text-left">{recipe}</p>
        </div>
      </div>
      <p className="text-yellow-600">${price}</p>
    </div>
  );
};

export default MenuItemCard;
