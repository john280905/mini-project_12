import React from 'react'
import BookForm from '../component/BookForm'

function AddBook() {
  return (
    <div>AddBooks
    <BookForm isEdit={false}/>
  </div>
  )
}

export default AddBook