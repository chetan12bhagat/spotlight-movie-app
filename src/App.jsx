import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SplashScreen from './components/SplashScreen';
import Home from './pages/Home';
import Watchlist from './pages/Watchlist';
import SearchResults from './pages/SearchResults';
import MovieDetails from './pages/MovieDetails';
import Profiles from './pages/Profiles';
import AddProfile from './pages/AddProfile';
import ManageProfiles from './pages/ManageProfiles';
import EditProfile from './pages/EditProfile';
import { useProfiles } from './hooks/useProfiles';
import { Navigate } from 'react-router-dom';
import BannerAd from './components/BannerAd';

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const { activeProfile } = useProfiles();

  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  const ProtectedRoute = ({ children }) => {
    if (!activeProfile) {
      return <Navigate to="/profiles" replace />;
    }
    return children;
  };

  return (
    <Router>
      <BannerAd />
      <Routes>
        <Route path="/profiles" element={<Profiles />} />
        <Route path="/add-profile" element={<AddProfile />} />
        <Route path="/manage-profiles" element={<ManageProfiles />} />
        <Route path="/edit-profile/:id" element={<EditProfile />} />

        <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/watchlist" element={<ProtectedRoute><Watchlist /></ProtectedRoute>} />
        <Route path="/search" element={<ProtectedRoute><SearchResults /></ProtectedRoute>} />
        <Route path="/movie/:id" element={<ProtectedRoute><MovieDetails /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
