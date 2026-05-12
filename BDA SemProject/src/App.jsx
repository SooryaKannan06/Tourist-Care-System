import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import AuthLayout from './layouts/AuthLayout'
import DashboardLayout from './layouts/DashboardLayout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import CreateEFIR from './pages/CreateEFIR'
import ViewFIR from './pages/ViewFIR'
import Policies from './pages/Policies'
import AlertsView from './pages/AlertsView'
import InsightsView from './pages/InsightsView'
import SafetyReport from './pages/SafetyReport'
import IssueID from './pages/QuickActions/IssueID'
import SendAlert from './pages/QuickActions/SendAlert'
import HeatMap from './pages/QuickActions/HeatMap'
import TouristSearch from './pages/QuickActions/TouristSearch'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
        </Route>
        
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/e-fir/create" element={<CreateEFIR />} />
          <Route path="/view-fir" element={<ViewFIR />} />
          <Route path="/policies" element={<Policies />} />
          <Route path="/alerts" element={<AlertsView />} />
          <Route path="/insights" element={<InsightsView />} />
          <Route path="/safety-report" element={<SafetyReport />} />
          <Route path="/quick-actions/issue-id" element={<IssueID />} />
          <Route path="/quick-actions/send-alert" element={<SendAlert />} />
          <Route path="/quick-actions/heat-map" element={<HeatMap />} />
          <Route path="/quick-actions/tourist-search" element={<TouristSearch />} />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
