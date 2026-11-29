
import { Lock, Trash2, Loader2 } from "lucide-react";
import { useState } from "react";

const Settings = () => {
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  // ========================================
  // DELETE ACCOUNT
  // ========================================

  const handleDeleteAccount = async () => {
    try {
      setDeleting(true);

      // TODO: Connect your delete account API here.

      console.log("Delete account requested");

      setDeleteModalOpen(false);
    } catch (error) {
      console.error("Delete account error:", error);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">
          Settings
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Manage your store and admin preferences.
        </p>
      </div>

      {/* Content */}
      <main>
        <SecuritySettings
          onDelete={() => setDeleteModalOpen(true)}
        />
      </main>

      {/* ========================================
          DELETE ACCOUNT CONFIRMATION MODAL
      ======================================== */}

      {deleteModalOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (
              e.target === e.currentTarget &&
              !deleting
            ) {
              setDeleteModalOpen(false);
            }
          }}
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">

            {/* Icon */}
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50">
              <Trash2
                size={22}
                className="text-red-500"
              />
            </div>

            {/* Title */}
            <h2 className="mt-5 text-lg font-semibold text-slate-900">
              Delete account?
            </h2>

            {/* Description */}
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Are you sure you want to delete your admin account?
              This action cannot be undone.
            </p>

            {/* Actions */}
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteModalOpen(false)}
                disabled={deleting}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDeleteAccount}
                disabled={deleting}
                className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {deleting && (
                  <Loader2
                    size={16}
                    className="animate-spin"
                  />
                )}

                {deleting
                  ? "Deleting..."
                  : "Delete Account"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* -------------------------------- */
/* Security Settings               */
/* -------------------------------- */

const SecuritySettings = ({ onDelete }) => {
  return (
    <div className="space-y-6">

      {/* Admin Security */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <SectionHeader
          icon={<Lock size={18} />}
          title="Admin Security"
          description="Manage your administrator account security."
        />

        <div className="mt-6 space-y-5">
          <Input
            label="Current Password"
            type="password"
            placeholder="Enter current password"
          />

          <Input
            label="New Password"
            type="password"
            placeholder="Enter new password"
          />

          <Input
            label="Confirm New Password"
            type="password"
            placeholder="Confirm new password"
          />
        </div>

        <button
          type="button"
          className="mt-5 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          Update Password
        </button>
      </section>

      {/* Danger Zone */}
      <section className="rounded-xl border border-red-200 bg-white p-6">

        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-500">
            <Trash2 size={18} />
          </div>

          <div>
            <h2 className="text-base font-semibold text-red-600">
              Danger Zone
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              These actions can permanently affect your admin account.
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-col justify-between gap-4 rounded-lg border border-red-100 p-4 sm:flex-row sm:items-center">

          <div>
            <p className="text-sm font-semibold text-slate-800">
              Delete admin account
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Permanently remove this administrator account.
            </p>
          </div>

          <button
            type="button"
            onClick={onDelete}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-xs font-semibold text-red-500 transition hover:bg-red-50"
          >
            <Trash2 size={14} />
            Delete Account
          </button>
        </div>
      </section>
    </div>
  );
};

/* -------------------------------- */
/* Section Header                  */
/* -------------------------------- */

const SectionHeader = ({ icon, title, description }) => {
  return (
    <div className="flex items-start gap-3 border-b border-slate-100 pb-4">

      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
        {icon}
      </div>

      <div>
        <h2 className="text-base font-semibold text-slate-900">
          {title}
        </h2>

        <p className="mt-1 text-xs text-slate-400">
          {description}
        </p>
      </div>
    </div>
  );
};

/* -------------------------------- */
/* Input                           */
/* -------------------------------- */

const Input = ({
  label,
  type = "text",
  defaultValue,
  placeholder,
}) => {
  return (
    <div>
      <label className="text-sm font-medium text-slate-700">
        {label}
      </label>

      <input
        type={type}
        defaultValue={defaultValue}
        placeholder={placeholder}
        className="mt-2 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
      />
    </div>
  );
};

export default Settings;
