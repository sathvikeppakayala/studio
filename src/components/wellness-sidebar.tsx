"use client";

import {
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { MindEaseLogo } from "@/components/icons";
import { Bot, Zap } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { BreathingActivity } from "./breathing-activity";

export function WellnessSidebar() {
  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <MindEaseLogo className="h-7 w-7 text-primary" />
          <div className="flex flex-col">
            <h2 className="font-semibold font-headline text-lg">MindEase AI</h2>
            <p className="text-xs text-muted-foreground">Your space to feel better</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <Dialog>
              <DialogTrigger asChild>
                <SidebarMenuButton tooltip="Take a moment to relax and focus on your breath.">
                  <Zap />
                  <span>Breathing Exercise</span>
                </SidebarMenuButton>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Breathing Exercise</DialogTitle>
                </DialogHeader>
                <BreathingActivity />
              </DialogContent>
            </Dialog>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="p-2">
        <div className="flex items-center gap-2 rounded-lg bg-accent/50 p-3 text-sm">
          <Bot className="h-5 w-5 shrink-0 text-accent-foreground" />
          <div className="flex flex-col">
            <p className="font-medium text-accent-foreground">Empathetic AI</p>
            <p className="text-xs text-muted-foreground">Powered by Generative AI</p>
          </div>
        </div>
      </SidebarFooter>
    </>
  );
}
