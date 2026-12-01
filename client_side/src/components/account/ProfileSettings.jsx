import Button from '@/components/ui/Button';
import { useUI } from '@/hooks/useUI';

/**
 * Account profile and saved delivery address preview form.
 * @param {{ tab: 'Profile'|'Addresses' }} props
 */
export default function ProfileSettings({ tab }) {
  const { showToast } = useUI();
  const isAddresses = tab === 'Addresses';
  const fields = isAddresses
    ? ['Full name', 'Street address', 'City', 'Phone number']
    : ['Full name', 'Email address'];

  const handleSubmit = (e) => {
    e.preventDefault();
    showToast('Details saved for this preview session. No account was created.');
  };

  return (
    <form className="max-w-xl rounded-xl bg-white p-7" onSubmit={handleSubmit}>
      <h2 className="mb-3 text-xl font-semibold">
        {isAddresses ? 'Saved delivery address' : 'Welcome to Madino'}
      </h2>
      <p className="mb-5 text-sm text-gray-600">
        Local preview only. Secure account registration is not connected.
      </p>
      {fields.map((label) => (
        <label key={label} className="mb-4 block text-sm">
          {label}
          <input
            required
            type={label === 'Email address' ? 'email' : 'text'}
            className="mt-2 min-h-11 w-full rounded-lg border border-gray-300 px-3"
          />
        </label>
      ))}
      <Button type="submit" variant="softYellow">
        Save details
      </Button>
    </form>
  );
}
