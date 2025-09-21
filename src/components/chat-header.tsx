"use client";

import { MindEaseLogo } from "@/components/icons";
import { SidebarTrigger } from "@/components/ui/sidebar";

export function ChatHeader() {
  return (
    <header className="flex h-16 shrink-0 items-center gap-4 border-b bg-background px-4 md:px-6">
      <SidebarTrigger className="md:hidden" />
      <div className="flex items-center gap-2">
        <MindEaseLogo className="h-6 w-6 text-primary" />
        <h1 className="text-lg font-semibold font-headline">MindEase AI</h1>
      </div>
    </header>
  );
}
