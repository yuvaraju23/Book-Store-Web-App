import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PiBookOpenTextLight } from 'react-icons/pi';
import { BiUserCircle, BiShow } from 'react-icons/bi';
import { AiOutlineEdit } from 'react-icons/ai';
import { BsInfoCircle } from 'react-icons/bs';
import { MdOutlineDelete } from 'react-icons/md';
import BookModal from './BookModal';

const cardStyle = {
  border: '2px solid #6b7280',
  borderRadius: '0.5rem',
  padding: '0.5rem 1rem',
  margin: '1rem',
  position: 'relative',
};

const badgeStyle = {
  position: 'absolute',
  top: '0.25rem',
  right: '0.5rem',
  padding: '0.25rem 1rem',
  backgroundColor: '#fca5a5',
  borderRadius: '0.375rem',
};

const idTextStyle = {
  margin: '0.5rem 0',
  color: '#6b7280',
};

const rowStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
};

const titleStyle = {
  margin: '0.25rem 0',
};

const actionRowStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: '0.5rem',
  marginTop: '1rem',
  padding: '1rem',
};

const iconStyle = {
  fontSize: '1.5rem',
  cursor: 'pointer',
  transition: 'color 0.2s ease',
};

const linkIconStyle = {
  fontSize: '1.875rem',
  color: '#2c5282',
  cursor: 'pointer',
};

const BookSingleCard = ({ book }) => {
  const [showModal, setShowModal] = useState(false);

  const handleMouseOver = (e) => {
    e.currentTarget.style.color = '#000000';
  };

  const handleMouseOut = (e) => {
    e.currentTarget.style.color = '#2c5282';
  };

  return (
    <div key={book._id} style={cardStyle}>
      <h2 style={badgeStyle}>{book.publishYear}</h2>
      <h4 style={idTextStyle}>{book._id}</h4>

      <div style={rowStyle}>
        <PiBookOpenTextLight style={{ color: '#fca5a5', fontSize: '1.5rem' }} />
        <h2 style={titleStyle}>{book.title}</h2>
      </div>

      <div style={rowStyle}>
        <BiUserCircle style={{ color: '#fca5a5', fontSize: '1.5rem' }} />
        <h2 style={titleStyle}>{book.author}</h2>
      </div>

      <div style={actionRowStyle}>
        <BiShow
          style={linkIconStyle}
          onClick={() => setShowModal(true)}
          onMouseOver={handleMouseOver}
          onMouseOut={handleMouseOut}
        />
        <Link to={`/books/details/${book._id}`}>
          <BsInfoCircle style={{ ...iconStyle, color: '#065f46' }} />
        </Link>
        <Link to={`/books/edit/${book._id}`}>
          <AiOutlineEdit style={{ ...iconStyle, color: '#ca8a04' }} />
        </Link>
        <Link to={`/books/delete/${book._id}`}>
          <MdOutlineDelete style={{ ...iconStyle, color: '#dc2626' }} />
        </Link>
      </div>

      {showModal && (
        <BookModal book={book} onClose={() => setShowModal(false)} />
      )}
    </div>
  );
};

export default BookSingleCard;
