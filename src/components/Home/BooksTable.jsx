import { Link } from 'react-router-dom';
import { AiOutlineEdit } from 'react-icons/ai';
import { BsInfoCircle } from 'react-icons/bs';
import { MdOutlineAddBox, MdOutlineDelete } from 'react-icons/md';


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

  const tableWrapperStyle = {
    borderRadius: '10px',
    overflowX: 'auto',
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
  };

  const tableStyle = {
    width: '100%',
    minWidth: '1000px',
    borderCollapse: 'separate',
    borderSpacing: 0,
    fontSize: '14px',
    backgroundColor: '#fff',
    border: `2px solid ${borderColor}`,
    borderRadius: '10px',
  };

  const thStyle = {
    backgroundColor: '#f3f4f6',
    padding: '10px 12px',
    textAlign: 'left',
    fontWeight: '600',
    fontSize: '13px',
    color: '#111827',
    border: `2px solid ${borderColor}`,
  };

  const tdStyle = {
    padding: '8px 12px',
    fontSize: '13px',
    fontWeight: '400',
    color: '#1f2937',
    border: `2px solid ${borderColor}`,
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


const BooksTable = ({books}) => {
  return (
   
   
            <div style={tableWrapperStyle}>
            <table style={tableStyle}>
              <thead>
                <tr>
                  <th style={{ ...thStyle, borderTopLeftRadius: '10px' }}>No</th>
                  <th style={thStyle}>Title</th>
                  <th style={thStyle}>Author</th>
                  <th style={thStyle}>Publish Year</th>
                  <th style={{ ...thStyle, textAlign: 'center', borderTopRightRadius: '10px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {books.map((book, index) => (
                  <tr key={book._id}>
                    <td
                      style={{
                        ...tdStyle,
                        borderBottomLeftRadius: index === books.length - 1 ? '10px' : '0',
                      }}
                    >
                      {index + 1}
                    </td>
                    <td style={tdStyle}>{book.title}</td>
                    <td style={tdStyle}>{book.author}</td>
                    <td style={tdStyle}>{book.publishYear}</td>
                    <td
                      style={{
                        ...tdStyle,
                        textAlign: 'center',
                        borderBottomRightRadius: index === books.length - 1 ? '10px' : '0',
                      }}
                    >
                      <div style={actionContainerStyle}>
                        <Link to={`/books/details/${book._id}`}>
                          <BsInfoCircle style={{ ...actionIconStyle, color: 'green' }} />
                        </Link>
                        <Link to={`/books/edit/${book._id}`}>
                          <AiOutlineEdit style={{ ...actionIconStyle, color: 'orange' }} />
                        </Link>
                        <Link to={`/books/delete/${book._id}`}>
                          <MdOutlineDelete style={{ ...actionIconStyle, color: 'red' }} />
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
    }
export default BooksTable