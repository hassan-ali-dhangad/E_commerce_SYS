const ADDRESS_FIELDS = [
  'Full name',
  'Phone number',
  'Street address',
  'City / district',
];

/**
 * Step 1 checkout delivery address form fields.
 */
export default function AddressForm() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {ADDRESS_FIELDS.map((label) => (
        <label key={label} className="text-sm font-medium">
          {label}
          <input
            required
            name={label}
            type={label === 'Phone number' ? 'tel' : 'text'}
            className="mt-2 min-h-11 w-full rounded-lg border border-gray-300 px-3"
          />
        </label>
      ))}
    </div>
  );
}
