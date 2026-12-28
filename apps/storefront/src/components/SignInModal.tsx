"use client";

import { useState, type FormEvent } from "react";
import { X } from "lucide-react";
import { useCommunityStore } from "@/src/store/community-store";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export function SignInModal({ isOpen, onClose }: Props) {
  const { user, signIn, signOut } = useCommunityStore();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  if (!isOpen) return null;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    signIn(name.trim() || email.split("@")[0], email.trim());
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
      <div className="w-full max-w-md bg-[var(--ta-ui-surface)] p-6 text-[var(--ta-ui-fg)] shadow-2xl">
        <div className="flex items-center justify-between pb-4">
          <span className="font-display text-lg font-semibold">ThreadAxe Account</span>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-[var(--ta-ui-muted)] hover:text-[var(--ta-ui-fg)]"
            aria-label="Close sign in"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {user ? (
          <div className="space-y-4">
            <p className="text-sm font-medium">Signed in as {user.name}</p>
            <p className="text-xs text-[var(--ta-ui-muted)]">{user.email}</p>
            <button
              type="button"
              onClick={() => {
                signOut();
                onClose();
              }}
              className="w-full border border-[var(--ta-ui-border)] py-3 text-xs font-semibold uppercase tracking-wider transition hover:bg-[var(--ta-ui-invert-bg)] hover:text-[var(--ta-ui-invert-fg)]"
            >
              Sign out
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[var(--ta-ui-muted)]">
                Name
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Fija Khan"
                className="mt-1.5 w-full border border-[var(--ta-ui-border)] bg-[var(--ta-ui-bg)] px-3 py-2.5 text-sm outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--ta-ui-muted)]">
                Email address
              </label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@threadaxe.com"
                className="mt-1.5 w-full border border-[var(--ta-ui-border)] bg-[var(--ta-ui-bg)] px-3 py-2.5 text-sm outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[var(--ta-ui-invert-bg)] py-3 text-xs font-semibold uppercase tracking-wider text-[var(--ta-ui-invert-fg)]"
            >
              Sign in
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
