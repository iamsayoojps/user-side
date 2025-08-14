import { useSelector } from "react-redux";
import categorySlice from "../store/slices/categorySlice";

const CatNav = () => {
  const categories = useSelector(categorySlice.getInitialState);

  return (
    <>
      <div className="bg-[#1e1e1e] border-t border-[#444] w-full">
        <ul className="flex flex-wrap justify-start px-4">
          {categories.map((category) => {
            return (
              <li className="mx-4 my-1 py-2 px-2 h-10 inline-block">
                <a
                  href="#"
                  className="text-white no-underline text-sm font-bold relative after:content-[''] after:block after:h-1 after:bg-[#ff6600] after:scale-x-0 hover:after:scale-110 after:transition-transform after:duration-200"
                >
                  {category}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
};

export default CatNav;
