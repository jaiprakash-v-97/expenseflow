import { AuthProvider } from './contexts/AuthContext';
import { ExpenseProvider } from './contexts/ExpenseContext';
import { SettingsProvider } from './contexts/SettingsContext';
import { UserProvider } from './contexts/UserContext';
import { NotificationProvider } from './contexts/NotificationContext';
import { SearchProvider } from './contexts/SearchContext';
import { AppRouter } from './routes/AppRouter';
import { ToastProvider } from './contexts/ToastContext';

function App() {
  return (
    <SettingsProvider>
      <ToastProvider>
        <AuthProvider>
          <UserProvider>
            <ExpenseProvider>
              <SearchProvider>
                <NotificationProvider>
                  <AppRouter />
                </NotificationProvider>
              </SearchProvider>
            </ExpenseProvider>
          </UserProvider>
        </AuthProvider>
      </ToastProvider>
    </SettingsProvider>
  );
}

export default App;
