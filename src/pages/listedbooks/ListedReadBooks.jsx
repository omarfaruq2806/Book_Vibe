import React, { use, useContext, useEffect, useState } from "react";
import { BookContext } from "../../context/BookContext";

const ListedReadBooks = ({ sortingType }) => {
  const { readBooks } = useContext(BookContext);
  const [filterdReadLists, setFilterdReadLists] = useState([]);

  useEffect(() => {
    if (sortingType === "pages") {
      const sortedByPages = [...readBooks].sort((a, b) => b.pages - a.pages);
      setFilterdReadLists(sortedByPages);
    } else if (sortingType === "rating") {
      const sortedByRating = [...readBooks].sort((a, b) => b.rating - a.rating);
      setFilterdReadLists(sortedByRating);
    }
  }, [sortingType, readBooks]);


  return (
    <div className="grid p-4">
      {filterdReadLists.map((book) => (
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

export default ListedReadBooks;
