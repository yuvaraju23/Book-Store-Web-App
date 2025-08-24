import React from 'react'

const spinnerStyle = {
  width: '4rem',           
  height: '4rem',         
  margin: '2rem',          
  borderRadius: '9999px', 
  backgroundColor: '#0ea5e9', 
  animation: 'ping 1s cubic-bezier(0, 0, 0.2, 1) infinite'
}

// Keyframes for the ping animation
const styleSheet = `
@keyframes ping {
  75%, 100% {
    transform: scale(2);
    opacity: 0;
  }
}
`

const Spinner = () => {
  return (
    <>
      <style>{styleSheet}</style>
      <div style={spinnerStyle}></div>
    </>
  )
}

export default Spinner