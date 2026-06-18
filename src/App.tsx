import MobilePage from './pages/mobile/MobilePage';
import DesktopPage from './pages/desktop/DesktopPage';

const IS_MOBILE_DEVICE = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
  navigator.userAgent
);

export default function App() {
  return IS_MOBILE_DEVICE ? <MobilePage /> : <DesktopPage />;
}
