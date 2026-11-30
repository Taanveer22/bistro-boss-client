import { Link } from "react-router";
import Container from "./Container";
import MenuItemCard from "./MenuItemCard";

const MenuPageCategory = ({ menuCategoryData, menuCategory }) => {
  return (
    <div>
      <Container>
        <section className="grid gap-8 grid-cols-1 sm:grid-cols-2">
          {menuCategoryData.map((element) => (
            <MenuItemCard key={element._id} element={element}></MenuItemCard>
          ))}
        </section>
        <div className="flex justify-center items-center mt-4 ">
          <Link
            to={`/shop/${menuCategory}`}
            className="btn btn-outline border-0 border-b-2"
          >
            Order Now
          </Link>
        </div>
      </Container>
    </div>
  );
};

export default MenuPageCategory;
