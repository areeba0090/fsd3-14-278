import React from 'react'
import { books } from '../data'
import Book from './Book'
function BookList() {


  return (
    <>
    <h1>Book List are: total {books.length} found</h1>
    {books.map((item)=>(
        <Book{...item}/>
    ))}
    </>
  );
}

export default BookList;