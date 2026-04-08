import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./utils/AuthContext";
import MasterLayout from "./layouts/masterLayout";
import MessagePage from "./pages/message";
import LoginPage from "./pages/login/login";
import ProtectedRoute from "./utils/ProtectedRoute";
import SettingsPage from "./pages/setting";
import { ThemeProvider } from "./utils/ThemeContext";
import WidgetBuilder from "./widgetUI/WidgetBuilder";
import WidgetUI from "./pages/chatbotUI/WidgetUI";
import UserManagement from "./Management/user";
import VisitorModule from "./components/liveVisitor/VisitorModule";
import OfficeModule from "./components/liveVisitor/OfficeModule";
import AnalyticsDashboard from "./pages/Dashboard/AnalyticsDashboard";
import AIVoiceModule from "./pages/aiagent/AIVoiceModule";
import CustomVoiceUX from "./pages/aiagent/CustomVoiceUX";
import AIKnowledgeModule from "./pages/aiagent/AIKnowledgeModule";
import VoiceCloningModule from "./pages/aiagent/VoiceCloningModule";
import AIDashboard from "./pages/aiagent/AIDashboard";
import TelephonyConfig from "./pages/aiagent/TelephonyConfig";
import VapiAgentCreator from "./pages/aiagent/apiAgentCreator";
import CustomAgentCreator from "./pages/aiagent/CustomAgentCreator";

const App = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/widget-ui" element={<WidgetUI />} />

            {/* Authenticated Routes */}
            <Route element={<ProtectedRoute />}>
              <Route path="/" element={<MasterLayout />}>
                {/* Default Redirect to Visitors */}
                <Route index element={<Navigate to="monitor/website" replace />} />
                <Route path="dashboard" element={<AnalyticsDashboard />} />


                {/* --- MONITOR SECTION --- */}
                {/* In modules ke andar list (Col 2) aur chat (Col 3) dono handle honge */}
                <Route path="monitor/website" element={<VisitorModule />} />
                
                {/* Agar aap chat ko alag page par rakhna chahte hain to aisa setup hoga */}
                <Route path="monitor/office" element={<OfficeModule />}>
                   {/* Ye tab use karein agar OfficeModule ke andar <Outlet /> hai */}
                   <Route path="messages/:id" element={<MessagePage />} />
                </Route>
             
                {/* --- OTHER SECTIONS --- */}
                <Route path="settings" element={<SettingsPage />} />
                <Route path="widget-builder" element={<WidgetBuilder />} />
                <Route path="user" element={<UserManagement />} />
                <Route path="monitor/ai-voice" element={<AIVoiceModule />} />
                <Route path="monitor/ai-lab" element={<CustomVoiceUX />} />
                <Route path="monitor/ai-knowledge" element={<AIKnowledgeModule />} />
                <Route path="monitor/voice-cloning" element={<VoiceCloningModule />} />
                <Route path="monitor/ai-dashboard" element={<AIDashboard />} />
                <Route path="monitor/telephony" element={<TelephonyConfig />} />
                <Route path="monitor/vapi-agents" element={<VapiAgentCreator />} />
                <Route path="monitor/custom-agent" element={<CustomAgentCreator />} />
              </Route>
            </Route>

            {/* Fallback for 404 */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
};
 
export default App;