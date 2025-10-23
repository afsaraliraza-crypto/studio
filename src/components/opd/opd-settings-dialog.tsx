'use client';

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
} from '@/components/ui/dialog';
import { useAppContext } from '@/context/app-context';
import OpdSettingsPasswordDialog from './opd-settings-password-dialog';
import OpdSettings from './opd-settings';

interface OpdSettingsDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export default function OpdSettingsDialog({ isOpen, onOpenChange }: OpdSettingsDialogProps) {
  const { isOpdSettingsAuthenticated, setOpdSettingsAuthenticated } = useAppContext();
  
  useEffect(() => {
    // Reset auth state when dialog is closed
    if (!isOpen) {
      setOpdSettingsAuthenticated(false);
    }
  }, [isOpen, setOpdSettingsAuthenticated]);

  const handlePasswordSuccess = () => {
    setOpdSettingsAuthenticated(true);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md max-h-[80vh] overflow-y-auto">
        {!isOpdSettingsAuthenticated ? (
          <OpdSettingsPasswordDialog onSuccess={handlePasswordSuccess} />
        ) : (
          <OpdSettings />
        )}
      </DialogContent>
    </Dialog>
  );
}
