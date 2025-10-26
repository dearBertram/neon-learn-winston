import { Routes, Route } from 'react-router-dom';
import AppContainer from './layout/AppContainer.tsx';

function App() {

  return (
      <Routes>
          <Route path="/" element={<AppContainer />} />
      </Routes>
  )
}

export default App
