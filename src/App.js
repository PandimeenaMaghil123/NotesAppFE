
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom';
import HomePage from './HomePage'; 
import NotesPage from './NotesPage';
import { Provider } from 'react-redux';
import store from './store';
function App() {
  return (
    <div>
      <Provider store={store}>
      <Router>
        <Routes>
          <Route path='/' element={<HomePage/>}/>
          <Route path='/:projectName' element={<NotesPage/>}/>
          <Route path='/:projectName/notes/edit/:id' element={<NotesPage/>}/>
        </Routes>
      </Router>
      </Provider>

    </div>
  );
}

export default App;
