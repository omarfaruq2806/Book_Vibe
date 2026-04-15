import React, { createContext, useState } from "react";

export const BookContext = createContext();

const BookProvider = ({ children }) => {
  const [readBooks, setReadBooks] = useState([]);
  const [wishlistBooks, setWishlistBooks] = useState([]);

  const handleMarkAsRead = (currentBook) => {
    const isAxisted = readBooks.find(
      (book) => book.bookId === currentBook.bookId,
    );
    if (isAxisted) {
      alert("you have already marked this book as read");
      console.log("btn clicked");
      return;
    } else {
      setReadBooks([...readBooks, currentBook]);
    }
  };

  const handleAddToWishlist = (currentBook) => {
    const inAcistedInReadList = readBooks.find(
      (book) => book.bookId === currentBook.bookId,
    );
    if (inAcistedInReadList) {
      alert(
        "you have already marked this book as read, you can not add it to wishlist",
      );
      return;
    }
    const isAxisted = wishlistBooks.find(
      (book) => book.bookId === currentBook.bookId,
    );
    if (isAxisted) {
      alert("you have already added this book to wishlist");
      console.log("btn clicked");
      return;
    }
    setWishlistBooks([...wishlistBooks, currentBook]);
  };

  const data = {
    handleMarkAsRead,
    readBooks,
    handleAddToWishlist,
    wishlistBooks,
  };
  return <BookContext.Provider value={data}>{children}</BookContext.Provider>;
};

export default BookProvider;
