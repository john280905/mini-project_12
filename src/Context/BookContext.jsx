import React,{Children, CreateContext,useReducer} from 'react'
import { bookReducer } from './BookReducer'

const initialstate={
    books:[]
}

export const BookContext=CreateContext(initialstate)

export const BookProvider=({Children})=>{
    const [state,dispatch]=useReducer(bookReducer,initialstate);

    return (
        <BookContext.Provider value={{book:state.books,dispatch}}>
            {Children}
        </BookContext.Provider>
    )
}



