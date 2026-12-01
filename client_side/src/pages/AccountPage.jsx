import OrderHistory from '@/components/account/OrderHistory';
import ProfileSettings from '@/components/account/ProfileSettings';
import Button from '@/components/ui/Button';
import { ACCOUNT_TABS } from '@/constants/config';
import { useUI } from '@/hooks/useUI';

/**
 * Customer account page with Profile, Orders, and Addresses tabs.
 */
export default function AccountPage() {
  const { accountTab, setAccountTab } = useUI();

  return (
    <>
      <h1 className="mb-6 font-heading text-3xl font-semibold">
        Your Madino account
      </h1>

      <div className="mb-6 flex gap-2 overflow-x-auto">
        {ACCOUNT_TABS.map((tab) => (
          <Button
            key={tab}
            role="tab"
            aria-selected={accountTab === tab}
            variant={accountTab === tab ? 'secondary' : 'plain'}
            className={`whitespace-nowrap ${accountTab === tab ? '' : 'bg-white'}`}
            onClick={() => setAccountTab(tab)}
          >
            {tab}
          </Button>
        ))}
      </div>

      {accountTab === 'Orders' ? (
        <OrderHistory />
      ) : (
        <ProfileSettings tab={accountTab} />
      )}
    </>
  );
}
