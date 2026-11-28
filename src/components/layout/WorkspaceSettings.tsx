
"use client";

import { useState } from "react";
import { Settings2, Database, RotateCcw, HardDrive } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import { useAppDispatch, useAppStore } from "@/store/hooks";
import { resetSupportData } from "@/store/slices/supportSlice";
import { resetUiState } from "@/store/slices/uiSlice";

import {
  clearSupportStorage,
  saveSupportState,
} from "@/store/persistence/supportPersistence";

export default function WorkspaceSettings() {
  const dispatch = useAppDispatch();
  const store = useAppStore();

  const [resetOpen, setResetOpen] = useState(false);

  const handleSave = () => {
    const saved = saveSupportState(store.getState().support);

    if (saved) {
      toast.success("Workspace data saved successfully.");
    } else {
      toast.error("Unable to save workspace data.");
    }
  };

  const handleReset = () => {
    const cleared = clearSupportStorage();

    dispatch(resetSupportData());
    dispatch(resetUiState());

    const saved = saveSupportState(store.getState().support);

    setResetOpen(false);

    if (saved || cleared) {
      toast.success("Original demo data restored successfully.");
    } else {
      toast.warning(
        "Workspace reset in memory, but browser storage could not be updated."
      );
    }
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Workspace settings"
              className="h-9 w-9 text-muted-foreground"
            >
              <Settings2 className="h-[18px] w-[18px]" />
            </Button>
          }
        />

        <DropdownMenuContent align="end" className="w-60">
          <DropdownMenuGroup>
            <DropdownMenuLabel>
              <div className="flex items-center gap-2">
                <Database className="h-4 w-4 text-primary" />
                Workspace Data
              </div>
            </DropdownMenuLabel>
          </DropdownMenuGroup>

          <DropdownMenuSeparator />

          <DropdownMenuItem
            onSelect={handleSave}
            className="gap-2 text-xs"
          >
            <HardDrive className="h-4 w-4 text-muted-foreground" />
            Save Workspace Data
          </DropdownMenuItem>

          <DropdownMenuItem
            onSelect={() => setResetOpen(true)}
            className="gap-2 text-xs text-destructive focus:text-destructive"
          >
            <RotateCcw className="h-4 w-4" />
            Reset Demo Data
          </DropdownMenuItem>

          <DropdownMenuSeparator />

          <p className="px-2 py-1.5 text-[10px] leading-4 text-muted-foreground">
            Workspace changes are saved locally in this browser.
          </p>
        </DropdownMenuContent>
      </DropdownMenu>

      <AlertDialog open={resetOpen} onOpenChange={setResetOpen}>
        <AlertDialogContent className="sm:max-w-[440px]">
          <AlertDialogHeader>
            <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-destructive/10">
              <RotateCcw className="h-6 w-6 text-destructive" />
            </div>

            <AlertDialogTitle>
              Reset demo data?
            </AlertDialogTitle>

            <AlertDialogDescription className="leading-6">
              This will remove your ticket changes, new replies, internal notes,
              assignments and activity records, and restore the original demo dataset.
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel>
              Cancel
            </AlertDialogCancel>

            <AlertDialogAction
              onClick={handleReset}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Reset Demo Data
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
