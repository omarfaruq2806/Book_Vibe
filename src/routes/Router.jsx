import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import ListedBooks from "../pages/listedbooks/ListedBooks";
import Homepage from "../pages/homepage/Homepage";
import BookDetails from "../pages/homepage/BookDetails";
export const Router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: Homepage,
      },
      {
        path: "/listedbooks",
        Component: ListedBooks,
      },
      {
        path: "/bookDetails/:id",
        Component: BookDetails,
        loader:() => fetch("/public/booksData.json"),
      },
    ],
  },
]);
