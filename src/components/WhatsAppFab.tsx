"use client";

import { contactData } from "@/data/contact.data";

export default function WhatsAppFab() {
  return (
    <a
      href={contactData.whatsapp}
      target="_blank"
      rel="noopener"
      aria-label="WhatsApp ile yazın"
      className="fixed bottom-6 left-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-foreground text-background hover:scale-105 transition-transform duration-300 group"
    >
      <svg
        viewBox="0 0 32 32"
        className="w-6 h-6 fill-current"
        aria-hidden="true"
      >
        <path d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-2.09-.832-2.335-.144-.372-.302-.402-.66-.402-.157 0-.315-.015-.472-.015-.27 0-.56.058-.755.244-.27.27-.927.97-.927 2.336 0 1.408 1.013 2.766 1.156 2.952 1.385 2.018 2.985 3.464 5.272 4.385.717.272 1.39.46 2.077.46.717 0 1.59-.34 2.05-.7.355-.293.602-.66.602-1.085 0-.143-.014-.286-.057-.43-.04-.143-1.5-.872-1.815-1.085zM16.79 27.5c-2.1 0-4.13-.6-5.85-1.7l-4.1 1.1 1.1-4c-1.2-1.85-1.85-4-1.85-6.25 0-6.45 5.25-11.7 11.7-11.7s11.7 5.25 11.7 11.7-5.25 11.85-11.7 11.85zm0-21.6c-5.4 0-9.75 4.35-9.75 9.75 0 2.1.7 4.1 1.95 5.75l-1.3 4.7 4.85-1.25c1.6 1.05 3.5 1.6 5.4 1.6 5.4 0 9.75-4.35 9.75-9.75 0-5.4-4.5-9.8-9.9-9.8z" />
      </svg>
    </a>
  );
}
