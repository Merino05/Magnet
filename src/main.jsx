import {createRoot} from 'react-dom/client'
import {BrowserRouter} from 'react-router-dom'
import {AuthProvider} from './context/AuthContext'
import {CartProvider} from './context/CartContext'
import {SiteSettingsProvider} from './context/SiteSettingsContext'
import ErrorBoundary from './components/common/ErrorBoundary'
import AppRoutes from './routes/AppRoutes'
import './index.css'
import {ThemeProvider} from './context/ThemeContext'
createRoot(document.getElementById('root')).render(
  <ErrorBoundary><ThemeProvider><BrowserRouter><AuthProvider><SiteSettingsProvider><CartProvider>
    <AppRoutes/>
  </CartProvider></SiteSettingsProvider></AuthProvider></BrowserRouter></ThemeProvider></ErrorBoundary>)
