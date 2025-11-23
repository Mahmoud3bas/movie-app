import { Routes, Route, useParams } from 'react-router-dom';
import HomePage from './pages/HomePage';
import PreviewPage from './pages/PreviewPage';

const PreviewPageWrapper = () => {
  const { mediaType, id } = useParams();
  return <PreviewPage key={`${mediaType}-${id}`} />;
};

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/preview/:mediaType/:id" element={<PreviewPageWrapper />} />
    </Routes>
  );
}

export default App;
