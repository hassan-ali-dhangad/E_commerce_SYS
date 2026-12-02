import Modal from '@/components/ui/Modal';
import { useUI } from '@/hooks/useUI';

export default function SupportDrawer() {
  const { closeDrawer } = useUI();

  return (
    <Modal title="How can we help?" titleId="drawer-title" onClose={closeDrawer}>
      <div className="space-y-5 text-sm leading-7">
        <p>We’re here to make your everyday shopping easier.</p>
        <div className="rounded-lg bg-green-50 p-5">
          <strong>Madino customer care</strong>
          <p>support@madino.example</p>
          <p>Live support: 24 hours a day</p>
        </div>
        <h3 className="font-semibold">Our freshness promise</h3>
        <p>
          If something isn’t right, we’ll help make it right. Contact our team with your order
          number.
        </p>
        <p className="text-gray-600">
          This is an interactive storefront preview. Customer support and real transactions are
          not connected.
        </p>
      </div>
    </Modal>
  );
}
