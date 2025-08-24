import express from "express";

import { Book }  from "../models/bookModel.js";

const router = express.Router();


//Route for saving a new book //POST - is used to create a new resource

router.post('/',async(request,response)=>{ // async - keyboard
try{
 if(
    !request.body.title ||
    !request.body.author ||
    !request.body.publishYear
 ){
    return response.status(400).send({message: 'Send all the required fields : title, author,publishYear'});
}
const newBook = {
    title: request.body.title,
    author: request.body.author,
    publishYear: request.body.publishYear,
};
 
const book = await Book.create(newBook);
response.status(201).send(book); // sending the book to the client
// for testing post methods we cannot use browsers

} 
catch(error){
    console.log(error.message);
    response.status(500).send({message: error.message});
}
});

// Route for getting all books in database 
router.get('/',async(request,response)=>{
    try{
     const books = await Book.find({});
    //using an empty object to get in list of all books from database and save it in books variable

     return response.status(200).json({
      count : books.length,
      data : books,
     });
    }
    catch(error){
    console.log(error.message);
    response.status(500).send({message: error.message}); 
    }
});

// Route for getting one book from the database by id
router.get('/:id', async(request,response)=>{
    try{

    const { id } = request.params;

     const book = await Book.findById(id);
    //using an empty object to get in list of all books from database and save it in books variable

     return response.status(200).json(book);
    }
    catch(error){
    console.log(error.message);
    response.status(500).send({message: error.message}); 
    }
});

//Route for update a book  PUT - to update a resource
router.put('/:id', async(request,response)=>{
    try{
   if(
    !request.body.title ||
    !request.body.author ||
    !request.body.publishYear
 ){
    return response.status(400).send({message: 'Send all the required fields : title, author,publishYear'});
}
   const { id } = request.params;

   const result = await Book.findByIdAndUpdate(id, request.body);
   if(!result){
    return response.status(404).json({message: 'Book was not found'});
   }
    return response.status(200).json({message: 'Book was updated successfully'});
 }
    catch(error){
    console.log(error.message);
    response.status(500).send({message: error.message}); 
    }
});
//Route for delete a book

router.delete('/:id', async(request,response)=>{
    try{

   const { id } = request.params;

   const result = await Book.findByIdAndDelete(id);
   if(!result){
    return response.status(404).json({message: 'Book was not found'});
   }
    return response.status(200).json({message: 'Book deleted successfully'});
 }
    catch(error){
    console.log(error.message);
    response.status(500).send({message: error.message}); 
    }
});

export default router;
