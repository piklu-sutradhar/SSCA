import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { FluentProvider } from '@fluentui/react-components';
import { customTheme } from './theme/customTheme';
import Layout from './components/layout/Layout';
import { AuthProvider } from './contexts/AuthContext';
import { AdminRoute } from './components/auth/ProtectedRoutes';
import ErrorBoundary from './components/common/ErrorBoundary';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Events from './pages/Events';
import Gallery from './pages/Gallery';
import Login from './pages/Login';
import Dashboard from './pages/admin/Dashboard';
import EventManagement from './pages/admin/EventManagement';
import NotFound from './pages/NotFound';

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <FluentProvider theme={customTheme}>
          <AuthProvider>
            <Layout>
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/events" element={<Events />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/admin/login" element={<Login />} />

                {/* Admin Routes - Protected */}
                <Route element={<AdminRoute />}>
                  <Route path="/admin" element={<Dashboard />} />
                  <Route path="/admin/events" element={<EventManagement />} />
                </Route>

                {/* 404 Route */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Layout>
          </AuthProvider>
        </FluentProvider>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
