import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import BackButton from '../components/BackButton';
import {useSnackbar} from 'notistack';

const EditBook = () => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [publishYear, setPublishYear] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const {id} = useParams();
  useEffect(()=>{
   setLoading(true);
   axios.get(`http://localhost:5555/books/${id}`)
   .then((response)=>{
     setAuthor(response.data.author);
     setPublishYear(response.data.publishYear);
     setTitle(response.data.title);
     setLoading(false);
   }).catch((error)=>{
    setLoading(false);
    alert('An Error has been occured, please check on the console');
    console.log(error);
   })
  }, [])
 const { enqueueSnackbar } = useSnackbar();
  const handleEditBook = () => {
    const data = { title, author, publishYear };
    setLoading(true);
    axios
      .put(`http://localhost:5555/books/${id}`, data)
      .then(() => {
        setLoading(false);
         enqueueSnackbar('Book edited successfully', {variant : 'success'});
        navigate('/');
      })
      .catch((error) => {
        console.log(error);
        enqueueSnackbar('Error', {variant : 'Error'});
        setLoading(false);
      });
  };

  const containerStyle = {
    padding: '16px',
    fontFamily: 'Arial, sans-serif',
  };

  const headingStyle = {
    fontSize: '24px',
    margin: '16px 0',
  };

  const formStyle = {
    display: 'flex',
    flexDirection: 'column',
    border: '2px solid #38bdf8',
    borderRadius: '12px',
    width: '600px',
    padding: '16px',
    margin: '0 auto',
  };

  const fieldStyle = {
    margin: '16px 0',
  };

  const labelStyle = {
    fontSize: '18px',
    marginBottom: '8px',
    color: '#6b7280',
    display: 'block',
  };

  const inputStyle = {
    border: '2px solid #6b7280',
    padding: '8px 12px',
    width: '100%',
    fontSize: '16px',
    borderRadius: '4px',
  };

  const buttonStyle = {
    padding: '10px 20px',
    backgroundColor: '#7dd3fc',
    border: 'none',
    borderRadius: '6px',
    margin: '32px auto 0',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: 'bold',
  };

  return (
    <div style={containerStyle}>
      <BackButton />
      <h1 style={headingStyle}>Edit Book</h1>
      <div style={formStyle}>
        <div style={fieldStyle}>
          <label style={labelStyle}>Title</label>
          <input
            type='text'
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={inputStyle}
          />
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Author</label>
          <input
            type='text'
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            style={inputStyle}
          />
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Publish Year</label>
          <input
            type='text'
            value={publishYear}
            onChange={(e) => setPublishYear(e.target.value)}
            style={inputStyle}
          />
        </div>
        <button
          style={buttonStyle}
          onClick={handleEditBook}
          disabled={loading}
        >
          {loading ? 'Saving...' : 'Save'}
        </button>
      </div>
    </div>
  );
};

export default EditBook;
