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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
      <div className="w-full max-w-md border border-[#F3F0E9] bg-[#060708] p-6 text-[#F3F0E9]">
        <div className="flex items-center justify-between border-b border-[#27272A] pb-3">
          <span className="font-mono text-xs uppercase tracking-[0.2em]">
            THREADAXE // MEMBER ACCESS
          </span>
          <button
            type="button"
            onClick={onClose}
            className="border border-[#3F3F46] p-1 hover:border-[#F3F0E9]"
            aria-label="Close sign in"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {user ? (
          <div className="mt-5 space-y-4">
            <p className="font-mono text-xs uppercase text-[#70C99C]">
              SIGNED IN AS {user.name}
            </p>
            <p className="font-mono text-xs text-[#A1A1AA]">{user.email}</p>
            <button
              type="button"
              onClick={() => {
                signOut();
                onClose();
              }}
              className="w-full border border-[#F3F0E9] py-3 font-mono text-xs uppercase tracking-[0.18em] hover:bg-[#F3F0E9] hover:text-[#060708]"
            >
              SIGN OUT
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                YOUR NAME
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="FIJA KHAN"
                className="mt-1.5 w-full border border-[#3F3F46] bg-[#101010] px-3 py-2.5 font-mono text-xs text-[#F3F0E9] outline-none focus:border-[#F3F0E9]"
              />
            </div>
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                EMAIL ADDRESS
              </label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@threadaxe.com"
                className="mt-1.5 w-full border border-[#3F3F46] bg-[#101010] px-3 py-2.5 font-mono text-xs text-[#F3F0E9] outline-none focus:border-[#F3F0E9]"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#F3F0E9] py-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#060708] hover:bg-white"
            >
              ENTER THREADAXE CLUB
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
