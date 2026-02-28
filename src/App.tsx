// ==========================================
// App - Root Router Configuration (Production)
// ==========================================

import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { AppShell } from "./components/layout/AppShell";
import { PageWrapper } from "./components/PageWrapper";
import { CPRTimerPage } from "./pages/CPRTimerPage";
import { EmergencyDetailPage } from "./pages/EmergencyDetailPage";
import { EmergencyGuidePage } from "./pages/EmergencyGuidePage";
import { HomePage } from "./pages/HomePage";
import { IncidentReportPage } from "./pages/IncidentReportPage";
import { LoginPage } from "./pages/LoginPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ProfilePage } from "./pages/ProfilePage";
import { SettingsPage } from "./pages/SettingsPage";
import { SOSPage } from "./pages/SOSPage";
import { TriagePage } from "./pages/TriagePage";

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          <Route element={<AppShell />}>
            <Route
              path="/"
              element={
                <PageWrapper
                  title="Dashboard"
                  description="JeevanRakshak Pro — AI-powered offline-first emergency guidance platform"
                >
                  <HomePage />
                </PageWrapper>
              }
            />
            <Route
              path="/emergencies"
              element={
                <PageWrapper
                  title="Emergency Guide"
                  description="100+ expert-verified emergency procedures available offline"
                >
                  <EmergencyGuidePage />
                </PageWrapper>
              }
            />
            <Route
              path="/emergencies/:id"
              element={
                <PageWrapper
                  title="Emergency Details"
                  description="Step-by-step emergency procedure guide"
                >
                  <EmergencyDetailPage />
                </PageWrapper>
              }
            />
            <Route
              path="/triage"
              element={
                <PageWrapper
                  title="Triage Assessment"
                  description="AI-powered severity assessment for emergency situations"
                >
                  <TriagePage />
                </PageWrapper>
              }
            />
            <Route
              path="/cpr"
              element={
                <PageWrapper
                  title="CPR Timer"
                  description="Audio metronome for CPR at 110 BPM with visual feedback"
                >
                  <CPRTimerPage />
                </PageWrapper>
              }
            />
            <Route
              path="/sos"
              element={
                <PageWrapper
                  title="SOS Emergency"
                  description="One-tap emergency SOS activation"
                >
                  <SOSPage />
                </PageWrapper>
              }
            />
            <Route
              path="/incidents"
              element={
                <PageWrapper
                  title="Incident Reports"
                  description="Log and manage emergency incident reports with GPS"
                >
                  <IncidentReportPage />
                </PageWrapper>
              }
            />
            <Route
              path="/profile"
              element={
                <PageWrapper
                  title="Profile"
                  description="Manage your JeevanRakshak profile"
                >
                  <ProfilePage />
                </PageWrapper>
              }
            />
            <Route
              path="/settings"
              element={
                <PageWrapper
                  title="Settings"
                  description="Configure JeevanRakshak preferences"
                >
                  <SettingsPage />
                </PageWrapper>
              }
            />
            {/* 404 Catch-All */}
            <Route
              path="*"
              element={
                <PageWrapper title="Page Not Found">
                  <NotFoundPage />
                </PageWrapper>
              }
            />
          </Route>
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
