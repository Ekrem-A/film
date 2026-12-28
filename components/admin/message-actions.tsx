"use client";

import { useTransition } from "react";
import { deleteMessage, setMessageStatus } from "@/lib/actions/admin";

export function MessageActions({ id, responded }: { id: string; responded: boolean }) {
  const [pending, startTransition] = useTransition();

  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        disabled={pending}
        onClick={() => startTransition(() => setMessageStatus(id, responded ? "new" : "responded"))}
        className="btn btn-outline min-h-10 px-4 text-sm"
      >
        {responded ? "Yeni olarak işaretle" : "Yanıtlandı"}
      </button>
      <button
        type="button"
        disabled={pending}
        onClick={() => {
          if (window.confirm("Mesaj silinsin mi?")) startTransition(() => deleteMessage(id));
        }}
        className="btn min-h-10 px-4 text-sm text-red-600 hover:bg-red-50"
      >
        Sil
      </button>
    </div>
  );
}
