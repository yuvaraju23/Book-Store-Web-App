// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import Spinner from '../components/Spinner';
// import { Link } from 'react-router-dom';
// import { AiOutlineEdit } from 'react-icons/ai';
// import { BsInfoCircle } from 'react-icons/bs';
// import { MdOutlineAddBox, MdOutlineDelete } from 'react-icons/md';
// import '../index.css';


// const Home = () => {
//   const [books, setBooks] = useState([]);
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     setLoading(true);
//     axios
//       .get('http://localhost:5555/books')
//       .then((response) => {
//         setBooks(response.data.data);
//          console.log("API Response:", response);
//         setLoading(false);
//       })
//       .catch((error) => {
//         console.log(error); 
//         setLoading(false);
//       });
//   }, []);

//   return (
//     <div className='p-4'>
//       <div className='flex justify-between items-center'>
//         <h1 className='text-3xl my-8'>Books List</h1>
//         <Link to='/books/create'>
//           <MdOutlineAddBox className='text-sky-800 text-4xl' />
//         </Link>
//       </div>

//       {loading ? (
//         <Spinner />
//       ) : (
//         <table className='full border-separate border-spacing-2'>
//           <thead>
//             <tr>
//               <th className='border border-slate-600 rounded-md'>No</th>
//               <th className='border border-slate-600 rounded-md'>Title</th>
//               <th className='border border-slate-600 rounded-md max-md:hidden'>Author</th>
//               <th className='border border-slate-600 rounded-md max-md:hidden'>Publish Year</th>
//               <th className='border border-slate-600 rounded-md'>Operations</th>
//             </tr>
//           </thead>
//           <tbody>
//             {books.map((book, index) => (
//               <tr key={book._id} className='h-8'>
//                 <td className='border border-slate-700 rounded-md text-center'>{index + 1}</td>
//                 <td className='border border-slate-700 rounded-md text-center'>{book.title}</td>
//                 <td className='border border-slate-700 rounded-md text-center max-md:hidden'>{book.author}</td>
//                 <td className='border border-slate-700 rounded-md text-center max-md:hidden'>{book.publishYear}</td>
//                 <td className='border border-slate-700 rounded-md text-center'>
//                   <div className='flex justify-center gap-x-4'>
//                     <Link to={`/books/details/${book._id}`}>
//                       <BsInfoCircle className='text-2xl text-green-800' />
//                     </Link> 
//                     <Link to={`/books/edit/${book._id}`}>
//                       <AiOutlineEdit className='text-2xl text-yellow-600' />
//                     </Link>
//                     <Link to={`/books/delete/${book._id}`}>
//                       <MdOutlineDelete className='text-2xl text-red-600' />
//                     </Link>
//                   </div>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// };

// export default Home;

//-----INLINE STYLE VERSION



// import React, { useEffect, useState } from 'react';
// import { Link } from 'react-router-dom';
// import { AiOutlineEdit } from 'react-icons/ai';
// import { BsInfoCircle } from 'react-icons/bs';
// import { MdOutlineAddBox, MdOutlineDelete } from 'react-icons/md';
// import axios from 'axios';


// const Home = () => {
// const [books, setBooks] = useState([]);
// const [loading, setLoading] = useState(false);


//   //  useEffect(() => {
//   //    setLoading(true);
//   //    setTimeout(() => {
//   //      setBooks([
//   //        {
//   //          _id: '1',
//   //          title: 'The Alchemist',
//   //          author: 'Paulo Coelho',
//   //          publishYear: 1988
//   //       },
//   //        {
//   //          _id: '2',
//   //          title: '1984',
//   //          author: 'George Orwell',
//   //          publishYear: 1949
//   //        },
//   //        {
//   //          _id: '3',
//   //          title: 'To Kill a Mockingbird',
//   //          author: 'Harper Lee',
//   //          publishYear: 1960
//   //        }
//   //      ]);
//   //      setLoading(false);
//   //    }, 500);
//   //  }, []);

//     useEffect(() => {
//     setLoading(true);
//     axios
//       .get('http://localhost:5555/books')
//       .then((response) => {
//         setBooks(response.data.data);
//          console.log("API Response:", response);
//         setLoading(false);
//       })
//       .catch((error) => {
//         console.log(error); 
//         setLoading(false);
//       });
//   }, []);

//   // Inline styles
//   const containerStyle = {
//     padding: '10px',
//     fontFamily: 'Arial, sans-serif'
//   };

//   const headerStyle = {
//     display: 'flex',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: '12px' 
//   };

//   const titleStyle = {
//     fontSize: '18px',
//     fontWeight: 'bold'
//   };

//   const tableStyle = {
//     width: '100%',
//     borderCollapse: 'collapse',
//     border: '2px solid #000'
//   };

//   const thStyle = {
//     border: '1px solid #000',
//     padding: '6px',
//     backgroundColor: '#f0f0f0',
//     textAlign: 'left'
//   };

//   const tdStyle = {
//     border: '1px solid #000',
//     padding: '2px',
//     textAlign: 'left'
//   };

//   const iconStyle = {
//     fontSize: '16px',
//     cursor: 'pointer',
//     margin: '0 6px'
//   };

//   return (
//     <div style={containerStyle}>
//       <div style={headerStyle}>
//         <h1 style={titleStyle}>Books List</h1>
//         <Link to='/books/create'>
//           <MdOutlineAddBox style={{ ...iconStyle, color: '#0369a1' }} />
//         </Link>
//       </div>

//       {loading ? (
//         <p>Loading...</p>
//       ) : (
//         <table style={tableStyle}>
//           <thead>
//             <tr>
//               <th style={thStyle}>No</th>
//               <th style={thStyle}>Title</th>
//               <th style={thStyle}>Author</th>
//               <th style={thStyle}>Publish Year</th>
//               <th style={{ ...thStyle, textAlign: 'center' }}>Operations</th>
//             </tr>
//           </thead>
//           <tbody>
//             {books.map((book, index) => (
//               <tr key={book._id}>
//                 <td style={tdStyle}>{index + 1}</td>
//                 <td style={tdStyle}>{book.title}</td>
//                 <td style={tdStyle}>{book.author}</td>
//                 <td style={tdStyle}>{book.publishYear}</td>
//                 <td style={{ ...tdStyle, textAlign: 'center' }}>
//                   <Link to={`/books/details/${book._id}`}>
//                     <BsInfoCircle style={{ ...iconStyle, color: 'green' }} />
//                   </Link>
//                   <Link to={`/books/edit/${book._id}`}>
//                     <AiOutlineEdit style={{ ...iconStyle, color: 'orange' }} />
//                   </Link>
//                   <Link to={`/books/delete/${book._id}`}>
//                     <MdOutlineDelete style={{ ...iconStyle, color: 'red' }} />
//                   </Link>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// };

// export default Home;


// import React, { useEffect, useState } from 'react';
// import { Link } from 'react-router-dom';
// import { AiOutlineEdit } from 'react-icons/ai';
// import { BsInfoCircle } from 'react-icons/bs';
// import { MdOutlineAddBox, MdOutlineDelete } from 'react-icons/md';
// import axios from 'axios';

// const Home = () => {
//   const [books, setBooks] = useState([]);
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     setLoading(true);
//     axios
//       .get('http://localhost:5555/books')
//       .then((response) => {
//         setBooks(response.data.data);
//         setLoading(false);
//       })
//       .catch((error) => {
//         console.error('Error fetching books:', error);
//         setLoading(false);
//       });
//   }, []);

//   // Inline styles
//   const containerStyle = {
//     padding: '24px',
//     fontFamily: `'Segoe UI', sans-serif`,
//     display: 'flex',
//     justifyContent: 'center',
//     backgroundColor: '#f9fafb',
//   };

//   const contentWrapperStyle = {
//     width: '100%',
//     maxWidth: '1200px',
//   };

//   const headerStyle = {
//     display: 'flex',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: '20px',
//   };

//   const titleStyle = {
//     fontSize: '24px',
//     fontWeight: '600',
//     color: '#1f2937',
//   };

//   const tableWrapperStyle = {
//     borderRadius: '10px',
//     overflowX: 'auto',
//     boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
//   };

//   const tableStyle = {
//     width: '100%',
//     minWidth: '1000px',
//     borderCollapse: 'collapse',
//     fontSize: '14px',
//     backgroundColor: '#fff',
//   };

//   // const thStyle = {
//   //   backgroundColor: '#f3f4f6',
//   //   padding: '8px 10px',
//   //   textAlign: 'left',
//   //   fontWeight: '600',
//   //   fontSize: '13px',
//   //   color: '#374151',
//   //   borderBottom: '1px solid #e5e7eb',
//   // };

//   const thStyle = {
//   backgroundColor: '#f3f4f6',
//   padding: '8px 10px',
//   textAlign: 'left',
//   fontWeight: '600',
//   fontSize: '13px',
//   color: '#374151',
//   borderBottom: '2px solid #d1d5db', // thicker border
// };


// const tdStyle = {
//   padding: '6px 10px',
//   fontSize: '13px',
//   fontWeight: '400',
//   color: '#4b5563',
//   borderBottom: '2px solid #e5e7eb', // thicker border
// };


//   const buttonStyle = {
//     display: 'flex',
//     alignItems: 'center',
//     backgroundColor: '#2563eb',
//     color: '#fff',
//     padding: '8px 14px',
//     borderRadius: '6px',
//     textDecoration: 'none',
//     fontSize: '14px',
//     fontWeight: '500',
//     border: 'none',
//     cursor: 'pointer',
//     boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
//     transition: 'background-color 0.2s ease',
//   };

//   const iconStyle = {
//     fontSize: '18px',
//     marginRight: '6px',
//     verticalAlign: 'middle',
//   };

//   const actionIconStyle = {
//     fontSize: '16px',
//     cursor: 'pointer',
//     verticalAlign: 'middle',
//   };

//   const actionContainerStyle = {
//     display: 'flex',
//     justifyContent: 'center',
//     gap: '12px',
//   };

//   return (
//     <div style={containerStyle}>
//       <div style={contentWrapperStyle}>
//         <div style={headerStyle}>
//           <h1 style={titleStyle}>Books List</h1>
//           <Link to='/books/create' style={buttonStyle}>
//             <MdOutlineAddBox style={iconStyle} />
//           </Link>
//         </div>

//         {loading ? (
//           <p>Loading...</p>
//         ) : (
//           <div style={tableWrapperStyle}>
//             <table style={tableStyle}>
//               <thead>
//                 <tr>
//                   <th style={thStyle}>No</th>
//                   <th style={thStyle}>Title</th>
//                   <th style={thStyle}>Author</th>
//                   <th style={thStyle}>Publish Year</th>
//                   <th style={{ ...thStyle, textAlign: 'center' }}>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {books.map((book, index) => (
//                   <tr key={book._id}>
//                     <td style={tdStyle}>{index + 1}</td>
//                     <td style={tdStyle}>{book.title}</td>
//                     <td style={tdStyle}>{book.author}</td>
//                     <td style={tdStyle}>{book.publishYear}</td>
//                     <td style={{ ...tdStyle, textAlign: 'center' }}>
//                       <div style={actionContainerStyle}>
//                         <Link to={`/books/details/${book._id}`}>
//                           <BsInfoCircle style={{ ...actionIconStyle, color: 'green' }} />
//                         </Link>
//                         <Link to={`/books/edit/${book._id}`}>
//                           <AiOutlineEdit style={{ ...actionIconStyle, color: 'orange' }} />
//                         </Link>
//                         <Link to={`/books/delete/${book._id}`}>
//                           <MdOutlineDelete style={{ ...actionIconStyle, color: 'red' }} />
//                         </Link>
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Home;


import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AiOutlineEdit } from 'react-icons/ai';
import { BsInfoCircle } from 'react-icons/bs';
import { MdOutlineAddBox, MdOutlineDelete } from 'react-icons/md';
import axios from 'axios';
import Spinner from '../components/Spinner';
import BooksCard from '../components/Home/BooksCard';
import BooksTable from '../components/Home/BooksTable';

const Home = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showType, setShowType] = useState('Table');

  useEffect(() => {
    setLoading(true);
    axios
      .get('http://localhost:5555/books')
      .then((response) => {
        setBooks(response.data.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching books:', error);
        setLoading(false);
      });
  }, []);

  const borderColor = '#000'; // solid black for maximum visibility

  const containerStyle = {
    padding: '24px',
    fontFamily: `'Segoe UI', sans-serif`,
    display: 'flex',
    justifyContent: 'center',
    backgroundColor: '#f9fafb',
  };

  const contentWrapperStyle = {
    width: '100%',
    maxWidth: '1200px',
  };

  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
  };

  const titleStyle = {
    fontSize: '24px',
    fontWeight: '600',
    color: '#1f2937',
  };


  const buttonStyle = {
    display: 'flex',
    alignItems: 'center',
    backgroundColor: '#2563eb',
    color: '#fff',
    padding: '8px 14px',
    borderRadius: '6px',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: '500',
    border: 'none',
    cursor: 'pointer',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    transition: 'background-color 0.2s ease',
  };

  const iconStyle = {
    fontSize: '18px',
    marginRight: '6px',
    verticalAlign: 'middle',
  };

  const actionIconStyle = {
    fontSize: '16px',
    cursor: 'pointer',
    verticalAlign: 'middle',
  };

  const actionContainerStyle = {
    display: 'flex',
    justifyContent: 'center',
    gap: '12px',
  };

const layoutWrapper = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  gap: '1rem', // horizontal spacing
};

const toggleButtonBase = {
  backgroundColor: '#7dd3fc', // sky-300
  padding: '0.25rem 1rem', // py-1 px-4
  borderRadius: '0.5rem', // rounded-lg
  border: 'none',
  cursor: 'pointer',
  transition: 'background-color 0.3s ease',
};


  const hoverStyle = {
  backgroundColor: '#0284c7', // sky-600
};

function handleMouseEnter(e) {
  Object.assign(e.target.style, hoverStyle);
}

function handleMouseLeave(e) {
  Object.assign(e.target.style, { backgroundColor: '#7dd3fc' });
}

  return (
    <div style={containerStyle}>
      <div style={contentWrapperStyle}>
  <div style={layoutWrapper}>
    <button
      style={toggleButtonBase}
      onClick={() => setShowType('Table')}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      Table
    </button>

    <button
      style={toggleButtonBase}
      onClick={() => setShowType('Card')}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      Card
    </button>
  </div>
        <div style={headerStyle}>
          <h1 style={titleStyle}>Books List</h1>
          <Link to='/books/create' style={buttonStyle}>
            <MdOutlineAddBox style={iconStyle} />
          </Link>
        </div>

        {loading ? <Spinner /> : showType === 'Table' ?(<BooksTable books={books}/>):(<BooksCard books={books}/>)}
      </div>
    </div>
  );
};

export default Home;
