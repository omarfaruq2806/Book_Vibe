import React, { useContext, useEffect, useState } from "react";
import { BookContext } from "../../context/BookContext";

const ListedWishListBooks = ({ sortingType }) => {
  const { wishlistBooks } = useContext(BookContext);
  const [filterdWLists, setFilterdWLists] = useState([]);

  useEffect(() => {
    if (sortingType === "pages") {
      const sortedByPages = [...wishlistBooks].sort((a, b) => b.pages - a.pages);
      setFilterdWLists(sortedByPages);
    } else if (sortingType === "rating") {
      const sortedByRating = [...wishlistBooks].sort((a, b) => b.rating - a.rating);
      setFilterdWLists(sortedByRating);
    }
  }, [sortingType, wishlistBooks]);
  return (
    <div className="grid p-4">
      {filterdWLists.map((book) => (
        <div key={book.bookId} className="card w-96 bg-base-100 shadow-xl">
          <figure>
            <img src={book.image} alt={book.bookName} />
          </figure>
          <div className="card-body">
            <h2 className="card-title">{book.bookName}</h2>
            <p>{book.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ListedWishListBooks;
