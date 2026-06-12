import { useState, useEffect } from 'react';
import MobilePage from './pages/mobile/MobilePage';
import DesktopPage from './pages/desktop/DesktopPage';

export default function App() {
  // 컴포넌트 마운트 즉시 판별하여 초기값 설정 (깜빡임 방지)
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < 1024; 
  });

  useEffect(() => {
    const checkDevice = () => {
      const userAgent = navigator.userAgent.toLowerCase();
      const isMobileOS = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent);
      const isSmallScreen = window.innerWidth < 1024;
      const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      
      setIsMobile(isMobileOS || (hasTouch && isSmallScreen));
    };

    checkDevice(); // 초기 실행
    window.addEventListener('resize', checkDevice);
    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  return isMobile ? <MobilePage /> : <DesktopPage />;
}