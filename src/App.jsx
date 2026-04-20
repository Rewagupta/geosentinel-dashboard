import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppLayout from './components/AppLayout';
import Overview from './pages/Overview';
import MapView from './pages/MapView';
import ChangeDetection from './pages/ChangeDetection';
import DisasterIntel from './pages/DisasterIntel';
import Analytics from './pages/Analytics';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Overview />} />
          <Route path="map" element={<MapView />} />
          <Route path="changes" element={<ChangeDetection />} />
          <Route path="disasters" element={<DisasterIntel />} />
          <Route path="analytics" element={<Analytics />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
