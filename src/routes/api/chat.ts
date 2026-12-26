import { createFileRoute } from "@tanstack/react-router";
import { handleChatPost, handleChatStatus } from "@/lib/chat-api";

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      GET: () => handleChatStatus(),
      POST: ({ request }) => handleChatPost(request),
      PUT: ({ request }) => handleChatPost(request),
      PATCH: ({ request }) => handleChatPost(request),
      DELETE: ({ request }) => handleChatPost(request),
    },
  },
});
