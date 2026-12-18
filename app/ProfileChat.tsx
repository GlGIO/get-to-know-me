"use client";

import { ChatWidget } from "@glgio/know-me/widget";

export default function ProfileChat() {
  return (
    <ChatWidget
      title="Ask my profile"
      placeholder="Ask about projects, stack, availability…"
      greeting="Hi — I'm an AI trained on Giovanni's portfolio. Ask anything."
      suggestions={[
        "What is Giovanni working on now?",
        "Is he open to new roles?",
        "What is his strongest stack?",
      ]}
      theme={{
        accent: "#7cf5c8",
        onAccent: "#141327",
        background: "#1b1a2e",
        foreground: "#fff4dc",
        border: "#39364f",
      }}
    />
  );
}
