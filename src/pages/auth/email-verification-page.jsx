import { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { verifyEmailToken } from '@/features/auth/api/auth-requests';
import { Card, CardHeader, CardContent, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
const EmailVerificationPage = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [message, setMessage] = useState('Verifying...');
  const verification = useRef(null);

  useEffect(() => {
    let active = true;
    // Strict Mode reruns effects. A one-time verification token must only be sent once.
    if (verification.current?.token !== token) {
      verification.current = { token, request: verifyEmailToken(token) };
    }
    let redirect;
    setMessage('Verifying...');
    const verifyEmail = async () => {
      try {
        await verification.current.request;
        if (!active) return;
        setMessage('Email verified! Redirecting to login...');
        redirect = setTimeout(() => navigate('/login'), 3000);
      } catch {
        if (active) setMessage('Invalid or expired verification.');
      }
    };
    verifyEmail();
    return () => {
      active = false;
      clearTimeout(redirect);
    };
  }, [token, navigate]);

  return (
    <div className="flex flex-1 items-center justify-center bg-gray-50">
      <Card className="p-6 max-w-md text-center">
        <CardHeader>
          <CardTitle>Email Verification</CardTitle>
        </CardHeader>
        <CardContent>
          <p>{message}</p>
          <Button onClick={() => navigate('/login')} className="mt-4">
            Go to Login
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default EmailVerificationPage;
