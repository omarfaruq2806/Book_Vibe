import React, { useContext } from "react";
import { useLoaderData, useParams } from "react-router";
import { BookContext } from "../../context/BookContext";

const BookDetails = () => {
  const { id } = useParams();

  const bookDetailsData = useLoaderData();

  const expectedBook = bookDetailsData.find((book) => book.bookId == id);

  const { bookId, bookName, author, category, rating, review, image } =
    expectedBook;

  const { handleMarkAsRead,  handleAddToWishlist } =
    useContext(BookContext);

  return (
    <div key={bookId}>
      <h1>book details</h1>
      <div>
        <img src={image} alt={bookName} />
        <h2>{bookName}</h2>
        <p>{review}</p>
        <p>by : {author}</p>
        <p>{category}</p>
        <p>{rating}</p>
        <div>
          <button
            className="btn btn-primary"
            onClick={() => handleMarkAsRead(expectedBook)}
          >
            Mark as Read
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => handleAddToWishlist(expectedBook)}
          >
            Add to Wishlist
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
