import AIAssistantPanel from '@/components/assistant/AIAssistantPanel';
import CartDrawer from '@/components/cart/CartDrawer';
import LocationDrawer from '@/components/drawers/LocationDrawer';
import SupportDrawer from '@/components/drawers/SupportDrawer';
import Icon from '@/components/ui/Icon';
import Toast from '@/components/ui/Toast';
import { useUI } from '@/hooks/useUI';
import { cn } from '@/utils/cn';
import DepartmentsSidebar from './DepartmentsSidebar';
import Footer from './Footer';
import Header from './Header';
import MobileBottomNav from './MobileBottomNav';

export default function Layout({ children }) {
  const {
    sidebarCollapsed,
    assistantOpen,
    assistantPinned,
    assistantSeen,
    toggleAssistant,
    drawer,
  } = useUI();

  return (
    <div className="min-h-screen overflow-x-clip bg-[#EAEDED] font-body text-[#111827] [&_h1]:font-heading [&_h2]:font-heading [&_h3]:font-heading [&_h4]:font-heading [&_button]:cursor-pointer [&_button]:font-heading [&_button]:transition-[filter,box-shadow] [&_button]:duration-150 [&_button:hover]:brightness-95 [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-offset-2 [&_button:focus-visible]:outline-green-600 [&_button:disabled]:cursor-not-allowed [&_a]:cursor-pointer [&_a:hover]:underline [&_a:focus-visible]:outline-2 [&_select]:cursor-pointer [&_select:focus-visible]:outline-2 [&_select:focus-visible]:outline-green-600 [&_input:focus-visible]:outline-2 [&_input:focus-visible]:outline-green-600 [&_input[type=checkbox]]:cursor-pointer [&_input[type=radio]]:cursor-pointer [&_input[type=range]]:cursor-pointer [&_nav_button]:font-body! [&_header_button]:font-body! [&_header_button_strong]:font-heading [&_select:hover]:brightness-95 [&_input[type=checkbox]:hover]:brightness-90 [&_input[type=radio]:hover]:brightness-90 [&_label:has(input[type=checkbox])]:cursor-pointer [&_label:has(input[type=radio])]:cursor-pointer [&_input]:font-body [&_select]:font-body [&_article_button]:min-h-11">
      <Header />

      <div
        className={cn(
          'min-w-0 transition-[margin-left,margin-right] duration-250',
          sidebarCollapsed ? 'lg:ml-[72px]' : 'lg:ml-[260px]',
          assistantOpen && assistantPinned && 'min-[1440px]:mr-[400px]',
        )}
      >
        <main className="mx-auto max-w-[1536px] px-4 pb-10 pt-5 lg:px-8">
          {children}
        </main>
        <Footer />
      </div>

      <MobileBottomNav />
      <Toast />

      <button
        type="button"
        aria-label={assistantOpen ? 'Close Madino AI assistant' : 'Ask Madino AI'}
        aria-expanded={assistantOpen}
        aria-controls="madino-assistant"
        onClick={toggleAssistant}
        className={cn(
          'fixed bottom-20 right-4 z-[65] flex min-h-14 items-center justify-center gap-2 rounded-full bg-[#14532D] px-4 text-white shadow-[0_6px_24px_rgba(20,83,45,0.3)] hover:bg-green-900 md:bottom-6 md:right-6',
          assistantOpen && 'md:right-[416px]',
        )}
      >
        <Icon name={assistantOpen ? 'close' : 'sparkles'} className="h-6 w-6" />
        <span className="hidden text-sm font-bold md:inline">Ask Madino AI</span>
        {!assistantSeen && (
          <span className="absolute right-1 top-0 h-3 w-3 rounded-full border-2 border-white bg-[#FFD814]" />
        )}
      </button>

      <AIAssistantPanel />
      <DepartmentsSidebar />

      {drawer === 'cart' && <CartDrawer />}
      {drawer === 'location' && <LocationDrawer />}
      {drawer === 'support' && <SupportDrawer />}
    </div>
  );
}
