import React from 'react';
import BookForm from '../component/BookForm';

function EditBooks() {
    return (
        <div>
            <h2>Edit Books</h2>
            <BookForm isEdit={true} />
        </div>
    );
}

export default EditBooks;