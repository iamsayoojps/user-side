import React, { useState } from "react";
import { useSelector } from "react-redux";

const SideNav = () => {
  const accordionData = useSelector((state: any) => state.accordion);
  const [openCategory, setOpenCategory] = useState<string | null>(null);

  return (
    <div className="h-full w-full p-4 bg-gradient-to-b from-white to gray-100 shadow-lg rounded-xl">
      <h3 className="text-center text-lg font-semibold mb-4">Category</h3>

      {accordionData.map((cat: any, idx: number) => (
        <div key={idx}>
          <button
            className="w-full text-left px-4 py-2 font-medium text-black hover:text-orange-600 transition"
            onClick={() =>
              setOpenCategory(
                openCategory === cat.category ? null : cat.category
              )
            }
          >
            {cat.category}
          </button>

          {openCategory === cat.category && (
            <ul className="ml-6 mt-1">
              {cat.items.map((item: string, i: number) => (
                <li key={i} className="py-1">
                  <a
                    href="#"
                    className="text-sm text-gray-700 hover:text-orange-500"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
};

export default SideNav;
