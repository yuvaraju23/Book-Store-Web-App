 import './index.css'; 

import React from 'react';

import {Routes, Route} from 'react-router-dom';
import Home from './pages/Home';
import Createbook from './pages/Createbook';
import Editbook from './pages/Editbook';
import Deletebook from './pages/Deletebook';
import Showbook from './pages/Showbook';

const App = () => {
return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/books/create' element={<Createbook />} />
      <Route path='/books/details/:id' element={<Showbook />} />
      <Route path='/books/edit/:id' element={<Editbook />} />
      <Route path='/books/delete/:id' element={<Deletebook />} />
    </Routes>
  )
}

export default App;

// import React from 'react';

// const App = () => {
//   return (
//     <div className="tw:bg-black tw:text-yellow-300 tw:p-10 border-8 tw:border-red-600 tw:text-3xl">
//       Tailwind is actually working! 🎉
//     </div>
//   );
// };

// export default App;