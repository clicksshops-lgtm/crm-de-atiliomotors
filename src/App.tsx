import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header, Footer } from './components/Layout';
import Home from './pages/Home';
import VehicleDetail from './pages/VehicleDetail';
import MotosanLanding from './pages/MotosanLanding';
import Dashboard from './pages/Dashboard';
import RaffleSelection from './pages/RaffleSelection';
import Checkout from './pages/Checkout';
import MotosanStatus from './pages/MotosanStatus';
import AdminPanel from './pages/AdminPanel';
import FinancingCalculator from './pages/FinancingCalculator';
import { GeminiChat } from './components/GeminiChat';

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/vehiculos/:id" element={<VehicleDetail />} />
            <Route path="/motosan" element={<MotosanLanding />} />
            <Route path="/motosan/status" element={<MotosanStatus />} />
            <Route path="/financiamiento" element={<FinancingCalculator />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/sorteos" element={<RaffleSelection />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/admin" element={<AdminPanel />} />
          </Routes>
        </main>
        <Footer />
        <GeminiChat />
      </div>
    </Router>
  );
}
