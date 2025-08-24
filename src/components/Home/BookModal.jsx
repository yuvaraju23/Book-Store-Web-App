import React from 'react'
import { AiOutlineClose } from 'react-icons/ai'
import { PiBookOpenTextLight } from 'react-icons/pi'
import { BiUserCircle } from 'react-icons/bi'

const overlayStyle = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.6)',
  zIndex: 50,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
}

const modalStyle = {
  width: '600px',
  maxWidth: '100%',
  height: 'auto',
  backgroundColor: 'white',
  borderRadius: '1rem',
  padding: '1rem',
  display: 'flex',
  flexDirection: 'column',
  position: 'relative',
}

const closeIconStyle = {
  position: 'absolute',
  top: '1.5rem',
  right: '1.5rem',
  fontSize: '1.875rem',
  color: '#dc2626',
  cursor: 'pointer',
}

const yearBadgeStyle = {
  width: 'fit-content',
  padding: '0.25rem 1rem',
  backgroundColor: '#fca5a5',
  borderRadius: '0.5rem',
}

const idTextStyle = {
  margin: '0.5rem 0',
  color: '#6b7280',
}

const rowStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  margin: '0.25rem 0',
  justifyContent: 'flex-start',
}

const iconStyle = {
  fontSize: '1.5rem',
  color: '#fca5a5',
}

const paragraphStyle = {
  marginTop: '1rem',
}

const BookModal = ({ book, onClose }) => {
  return (
    <div style={overlayStyle} onClick={onClose}>
      <div style={modalStyle} onClick={(event) => event.stopPropagation()}>
        <AiOutlineClose style={closeIconStyle} onClick={onClose} />
        <h2 style={yearBadgeStyle}>{book.publishYear}</h2>
        <h4 style={idTextStyle}>{book._id}</h4>
        <div style={rowStyle}>
          <PiBookOpenTextLight style={iconStyle} />
          <h2 style={{ margin: '0.25rem 0' }}>{book.title}</h2>
        </div>
        <div style={rowStyle}>
          <BiUserCircle style={iconStyle} />
          <h2 style={{ margin: '0.25rem 0' }}>{book.author}</h2>
        </div>
        <p style={paragraphStyle}>Anything You want to show</p>
        <p style={{ margin: '0.5rem 0' }}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni quia
          voluptatem sint. Nisi impedit libero eveniet cum vitae qui expedita
          necessitatibus assumenda laboriosam, facilis iste cumque a pariatur
          nesciunt cupiditate voluptas? Quis atque earum voluptate dolor nisi
          vitae quo dicta architecto, dolore repellat!
        </p>
      </div>
    </div>
  )
}

export default BookModal
