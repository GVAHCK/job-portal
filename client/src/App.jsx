import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { JobProvider } from './context/JobContext.jsx';
import AppRoutes from './routes/AppRoutes.jsx';

export default function App() {
  return (
    <ThemeProvider>
      <JobProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </JobProvider>
    </ThemeProvider>
  );
}
