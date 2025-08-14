import Products from "./Products";
import SideNav from "./SideNav";

const MainComponent = () => {
  return (
    <div>
      <div className="w-full px-4">
        <div className="flex flex-wrap -mx-4">
          <div className="w-1/ sm:w-1/4 md:w-1/6">
            <SideNav />
          </div>
          <div className="w-8/12 md:9/12 lg:w-10/12">
            <Products />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainComponent;
