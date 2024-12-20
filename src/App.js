import { BrowserRouter, Route,Routes } from 'react-router-dom';

import 'bootstrap/dist/css/bootstrap.min.css' ;
import Home from './Component.jsx/Home';
import Create from './Component.jsx/Create';
import Update from './Component.jsx/Update';

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/add' element={<Create/>}/>
      <Route path='/edit/:id' element={<Update/>}/>


    </Routes>
    </BrowserRouter>
  );
}

export default App;
