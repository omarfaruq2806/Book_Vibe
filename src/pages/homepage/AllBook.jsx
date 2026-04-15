import React, { use } from "react";
import { Link } from "react-router";

const booksPromise = fetch("/public/booksData.json").then((res) => res.json());

const AllBook = () => {
  const bookData = use(booksPromise);
  console.log(bookData);
  return (
    <div>
      <h1>All Books</h1>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {bookData.map((book) => (
          <Link to={`/bookDetails/${book.bookId}`} className="border rounded-lg p-4 mb-4 space-y-2">
            <div className="flex">
              {book.tags.map((tag) => (
                <span key={tag} className="badge mr-2">
                  {tag}
                </span>
              ))}
            </div>
            <div>
                <img src={book.image} alt={book.bookName} className="w-40"/>
            </div>
            <h2 className="text-xl font-bold">{book.bookName}</h2>
            <p>by : {book.author}</p>
            <div className="flex justify-between"> 
                <p>{book.category}</p>
                <p>{book.rating}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default AllBook;
