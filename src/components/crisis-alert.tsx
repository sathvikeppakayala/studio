"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Phone, Globe } from "lucide-react";

interface CrisisAlertProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  content: string;
  resources: string;
}

const parseResources = (resourcesText: string) => {
  return resourcesText
    .split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0 && line.startsWith('- '))
    .map(line => {
      const nameMatch = line.match(/- (.*?):/);
      const phoneMatch = line.match(/Phone: ([\d-]+)/);
      const urlMatch = line.match(/URL: (https?:\/\/[^\s]+)/);

      return {
        name: nameMatch ? nameMatch[1] : 'Resource',
        phone: phoneMatch ? phoneMatch[1] : null,
        url: urlMatch ? urlMatch[1] : null,
      };
    });
};

export function CrisisAlert({
  open,
  onOpenChange,
  content,
  resources,
}: CrisisAlertProps) {
  const parsedResources = parseResources(resources);

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Support is Available</AlertDialogTitle>
          <AlertDialogDescription>
            {content}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="my-4 space-y-4">
          <h3 className="font-semibold">Helplines & Resources:</h3>
          <div className="space-y-3">
            {parsedResources.map((res, index) => (
                <div key={index} className="rounded-md border p-3">
                    <p className="font-semibold">{res.name}</p>
                    {res.phone && (
                        <a href={`tel:${res.phone}`} className="mt-1 flex items-center gap-2 text-sm text-blue-600 hover:underline">
                            <Phone className="h-4 w-4" />
                            <span>{res.phone}</span>
                        </a>
                    )}
                    {res.url && (
                        <a href={res.url} target="_blank" rel="noopener noreferrer" className="mt-1 flex items-center gap-2 text-sm text-blue-600 hover:underline">
                            <Globe className="h-4 w-4" />
                            <span>Visit website</span>
                        </a>
                    )}
                </div>
            ))}
          </div>
        </div>
        <AlertDialogFooter>
          <AlertDialogAction onClick={() => onOpenChange(false)}>
            I Understand
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
