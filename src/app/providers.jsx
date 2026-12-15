import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { AuthProvider } from '@/features/auth/providers/auth-provider';

export default function AppProviders({ children }) {
  return (
    <BrowserRouter>
      <TooltipProvider>
        <AuthProvider>
          {children}
          <Toaster visibleToasts={3} expand duration={5000} richColors closeButton />
        </AuthProvider>
      </TooltipProvider>
    </BrowserRouter>
  );
}
