import { useLanguage } from '../contexts/LanguageContext';
import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

export default function AuthSuccess() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { t } = useLanguage();

  useEffect(() => {
    const token = searchParams.get('token');
    if (token) {
      localStorage.setItem('emerginav_token', token);
      navigate('/');
    } else {
      navigate('/login');
    }
  }, [searchParams, navigate]);

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center font-sans">
      <p className="text-slate-300 text-lg animate-pulse">{t('success')}...</p>
    </div>
  );
}