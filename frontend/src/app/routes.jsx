import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Analytics from '../features/analytics/Analytics';
import Alerts from '../features/alerts/Alerts';
import MapView from '../features/map/MapView';
import Settings from '../features/settings/Settings';
import Reports from '../features/reports/Reports';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/analytics" replace />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="alerts" element={<Alerts />} />
        <Route path="map" element={<MapView />} />
        <Route path="reports" element={<Reports />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}
