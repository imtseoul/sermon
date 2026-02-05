import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { SermonList } from './pages/SermonList';
import { ScriptureIndex } from './pages/ScriptureIndex';
import { SeriesIndex } from './pages/SeriesIndex';
import { SermonDetail } from './pages/SermonDetail';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sermons" element={<SermonList />} />
          <Route path="/scripture" element={<ScriptureIndex />} />
          <Route path="/series" element={<SeriesIndex />} />
          <Route path="/sermon/:id" element={<SermonDetail />} />
        </Routes>
      </Layout>
    </Router>
  );
}