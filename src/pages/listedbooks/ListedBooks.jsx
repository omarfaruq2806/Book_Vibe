import React, { useContext, useState } from "react";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import ListedReadBooks from "./ListedReadBooks";
import ListedWishListBooks from "./ListedWishListBooks";
const ListedBooks = () => {
  const [sortingType, setSortingType] = useState("pages");
//   console.log(sortingType);
  return (
    <div>
      <div className="dropdown dropdown-start">
        <div tabIndex={0} role="button" className="btn m-1">
          sort by : ⬇️
        </div>
        <ul
          tabIndex="-1"
          className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
        >
          <li onClick={() => setSortingType("pages")}>
            <a>Pages</a>
          </li>
          <li onClick={() => setSortingType("rating")}>
            <a>Rating</a>
          </li>
        </ul>
      </div>

      <Tabs>
        <TabList>
          <Tab>Read List</Tab>
          <Tab>Wish List</Tab>
        </TabList>

        <TabPanel>
          <ListedReadBooks sortingType={sortingType} />
        </TabPanel>
        <TabPanel>
          <ListedWishListBooks sortingType={sortingType} />
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default ListedBooks;
