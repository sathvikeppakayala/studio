import { Sidebar, SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { WellnessSidebar } from '@/components/wellness-sidebar';
import { ChatHeader } from '@/components/chat-header';

export default function ChatLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="h-screen w-screen overflow-hidden">
        <Sidebar variant="sidebar" collapsible="icon" side="left">
          <WellnessSidebar />
        </Sidebar>
        <SidebarInset>
            <div className="flex h-full flex-col">
              <ChatHeader />
              <main className="flex-1 overflow-hidden">
                {children}
              </main>
            </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
