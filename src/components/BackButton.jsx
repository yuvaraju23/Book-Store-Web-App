// import { Link } from 'react-router-dom';
// import { BsArrowLeft } from 'react-icons/bs';

// const BackButton = ({ destination = '/' }) => {
//   return (
//     <div className='flex'>
//       <Link
//         to={destination}
//         className='bg-sky-800 text-white px-4 py-1 rounded-lg w-fit'
//       >
//         <BsArrowLeft className='text-2xl' />
//       </Link>
//     </div>
//   );
// };

// export default BackButton

import { Link } from 'react-router-dom';
import { BsArrowLeft } from 'react-icons/bs';

const BackButton = ({ destination = '/' }) => {
  const buttonStyle = {
    backgroundColor: '#0369a1', // Tailwind's sky-800
    color: 'white',
    padding: '6px 16px',
    borderRadius: '8px',
    display: 'inline-flex',
    alignItems: 'center',
    textDecoration: 'none',
    width: 'fit-content'
  };

  const iconStyle = {
    fontSize: '24px'
  };

  return (
    <div style={{ display: 'flex' }}>
      <Link to={destination} style={buttonStyle}>
        <BsArrowLeft style={iconStyle} />
      </Link>
    </div>
  );
};

export default BackButton