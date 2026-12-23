import { Navigate, Route, Routes } from "react-router-dom";

import AppLayout from "./components/layout/AppLayout";
import Dashboard from "./pages/dashboard/Dashboard";
import SectionPage from "./pages/SectionPage";

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/passbook" element={<SectionPage title="My Passbook" />} />
        <Route
          path="/upload"
          element={<SectionPage title="Upload Records" />}
        />
        <Route
          path="/analytics"
          element={<SectionPage title="Earnings Analytics" />}
        />
        <Route
          path="/finances"
          element={<SectionPage title="Income & Expenses" />}
        />
        <Route
          path="/benefits"
          element={<SectionPage title="Benefits & Schemes" />}
        />
        <Route path="/coach" element={<SectionPage title="Earnings Coach" />} />
        <Route path="/reports" element={<SectionPage title="Reports" />} />
        <Route path="/profile" element={<SectionPage title="My Profile" />} />

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  );
}

export default App;
