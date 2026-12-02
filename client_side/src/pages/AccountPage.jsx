import OrderHistory from '@/components/account/OrderHistory';
import ProfileSettings from '@/components/account/ProfileSettings';
import Button from '@/components/ui/Button';
import { useUI } from '@/hooks/useUI';
import { cn } from '@/utils/cn';

const ACCOUNT_TABS = ['Profile', 'Orders', 'Addresses'];

export default function AccountPage() {
  const { accountTab, setAccountTab } = useUI();

  return (
    <>
      <h1 className="mb-6 font-heading text-3xl font-semibold">Your Madino account</h1>
      <div className="mb-6 flex gap-2 overflow-x-auto">
        {ACCOUNT_TABS.map((tab) => (
          <Button
            key={tab}
            role="tab"
            aria-selected={accountTab === tab}
            onClick={() => setAccountTab(tab)}
            className={cn(
              'whitespace-nowrap',
              accountTab === tab ? 'bg-green-900 text-white' : 'bg-white',
            )}
          >
            {tab}
          </Button>
        ))}
      </div>
      {accountTab === 'Orders' ? (
        <OrderHistory />
      ) : (
        <ProfileSettings mode={accountTab} />
      )}
    </>
  );
}
