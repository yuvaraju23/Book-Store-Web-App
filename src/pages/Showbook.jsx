// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import { useParams } from 'react-router-dom';
// import BackButton from '../components/BackButton';
// import Spinner from '../components/Spinner';

// const ShowBook = () => {
//   const [book, setBook] = useState({});
//   const [loading, setLoading] = useState(false);
//   const { id } = useParams();

//   useEffect(() => {
//     setLoading(true);
//     axios
//       .get(`http://localhost:5555/books/${id}`)
//       .then((response) => {
//         setBook(response.data);
//         setLoading(false);
//       })
//       .catch((error) => {
//         console.log(error);
//         setLoading(false);
//       });
//   }, [id]);

//   return (
//     <div className='p-4'>
//       <BackButton />
//       <h1 className='text-3xl my-4'>Show Book</h1>
//       {loading ? (
//         <Spinner />
//       ) : (
//         <div className='flex flex-col border-2 border-sky-400 rounded-xl w-fit p-4'>
//           <div className='my-4'>
//             <span className='text-xl mr-4 text-gray-500'>Id</span>
//             <span>{book._id}</span>
//           </div>
//           <div className='my-4'>
//             <span className='text-xl mr-4 text-gray-500'>Title</span>
//             <span>{book.title}</span>
//           </div>
//           <div className='my-4'>
//             <span className='text-xl mr-4 text-gray-500'>Author</span>
//             <span>{book.author}</span>
//           </div>
//           <div className='my-4'>
//             <span className='text-xl mr-4 text-gray-500'>Publish Year</span>
//             <span>{book.publishYear}</span>
//           </div>
//           <div className='my-4'>
//             <span className='text-xl mr-4 text-gray-500'>Create Time</span>
//             <span>{new Date(book.createdAt).toString()}</span>
//           </div>
//           <div className='my-4'>
//             <span className='text-xl mr-4 text-gray-500'>Last Update Time</span>
//             <span>{new Date(book.updatedAt).toString()}</span>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ShowBook;





import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import BackButton from '../components/BackButton';
import Spinner from '../components/Spinner';

const ShowBook = () => {
  const [book, setBook] = useState({});
  const [loading, setLoading] = useState(false);
  const { id } = useParams();

  useEffect(() => {
    setLoading(true);
    axios
      .get(`http://localhost:5555/books/${id}`)
      .then((response) => {
        setBook(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, [id]);

  const containerStyle = {
    padding: '16px',
    fontFamily: 'Arial, sans-serif',
  };

  const headingStyle = {
    fontSize: '24px',
    margin: '16px 0',
  };

  const cardStyle = {
    display: 'flex',
    flexDirection: 'column',
    border: '2px solid #38bdf8',
    borderRadius: '12px',
    width: 'fit-content',
    padding: '16px',
  };

  const rowStyle = {
    margin: '12px 0',
  };

  const labelStyle = {
    fontSize: '18px',
    marginRight: '12px',
    color: '#6b7280',
    fontWeight: 'bold',
  };

  const valueStyle = {
    fontSize: '16px',
  };

  return (
    <div style={containerStyle}>
      <BackButton />
      <h1 style={headingStyle}>Show Book</h1>
      {loading ? (
        <Spinner />
      ) : (
        <div style={cardStyle}>
          <div style={rowStyle}>
            <span style={labelStyle}>Id:</span>
            <span style={valueStyle}>{book._id}</span>
          </div>
          <div style={rowStyle}>
            <span style={labelStyle}>Title:</span>
            <span style={valueStyle}>{book.title}</span>
          </div>
          <div style={rowStyle}>
            <span style={labelStyle}>Author:</span>
            <span style={valueStyle}>{book.author}</span>
          </div>
          <div style={rowStyle}>
            <span style={labelStyle}>Publish Year:</span>
            <span style={valueStyle}>{book.publishYear}</span>
          </div>
          <div style={rowStyle}>
            <span style={labelStyle}>Create Time:</span>
            <span style={valueStyle}>{new Date(book.createdAt).toString()}</span>
          </div>
          <div style={rowStyle}>
            <span style={labelStyle}>Last Update Time:</span>
            <span style={valueStyle}>{new Date(book.updatedAt).toString()}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShowBook
