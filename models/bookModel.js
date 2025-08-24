// import mongoose from "mongoose";

// const bookSchema = mongoose.Schema({
//     title :{
//         type:String,
//         required:true,
//     },
//      author :{
//         type:String,
//         required:true,
//     },
//      publishYear :{
//         type:Number,
//         required:true,
//     }
// },
//     {
//         timestamps: true
//     }
// );

// export const Book = mongoose.model('Book', { name: bookSchema });

// VlQV13Ss89HFwNnw
// yBzNZDrXYkdut777
// yuvaraju20001


import mongoose from "mongoose";

const bookSchema = mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  author: {
    type: String,
    required: true,
  },
  publishYear: {
    type: Number,
    required: true,
  },
}, {
  timestamps: true, 
});

//  Export Book model using the schema
export const Book = mongoose.model('Book', bookSchema);