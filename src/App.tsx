import { useState, useEffect } from 'react';
import MobilePage from './pages/mobile/MobilePage';
import DesktopPage from './pages/desktop/DesktopPage';

export default function App() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkDevice = () => {
      const userAgent = navigator.userAgent.toLowerCase();
      
      // 1. 확실한 모바일/태블릿 기기 키워드 검사
      const isMobileOS = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent);
      
      // 2. 터치 노트북(윈도우/맥) 우회 판단을 위한 화면 너비 체크
      // 아무리 큰 태블릿(iPad Pro 등)도 보통 세로 너비는 1024px 이하입니다.
      // 1024px 이상이면서 데스크톱 브라우저 환경이라면 터치가 되더라도 PC로 인식시킵니다.
      const isSmallScreen = window.innerWidth < 1024;

      // 모바일 OS 기기이거나, 터치가 지원되면서 화면이 작은 기기(스마트폰/태블릿)일 때만 모바일로 판정
      const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      
      if (isMobileOS || (hasTouch && isSmallScreen)) {
        setIsMobile(true);
      } else {
        setIsMobile(false);
      }
    };

    // 초기 실행
    checkDevice();

    // 터치 노트북 사용자가 화면을 돌리거나 창 크기를 조절할 때를 대비해 리사이즈 이벤트 등록
    window.addEventListener('resize', checkDevice);
    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  return isMobile ? <MobilePage /> : <MobilePage />;
}