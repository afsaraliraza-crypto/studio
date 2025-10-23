'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { KeyRound, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useAppContext } from '@/context/app-context';

interface SettingsPasswordDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSuccess: () => void;
}

export default function SettingsPasswordDialog({ isOpen, onOpenChange, onSuccess }: SettingsPasswordDialogProps) {
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const { settingsPassword } = useAppContext();

  const handleLogin = () => {
    setLoading(true);
    // Simulate network delay
    setTimeout(() => {
      if (password === settingsPassword) {
        toast({
          title: 'Access Granted',
          description: 'Welcome to settings.',
          className: 'bg-secondary text-secondary-foreground'
        });
        onSuccess();
      } else {
        toast({
          title: 'Access Denied',
          description: 'Incorrect password.',
          variant: 'destructive',
        });
      }
      setLoading(false);
      setPassword('');
    }, 500);
  };
  
  const resetState = (open: boolean) => {
    if(!open) {
        setPassword('');
        setLoading(false);
    }
    onOpenChange(open);
  }

  return (
    <Dialog open={isOpen} onOpenChange={resetState}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Settings Access</DialogTitle>
          <DialogDescription>
            Please enter the password to access the settings panel.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label htmlFor="password">Password</Label>
            <Input 
              id="password" 
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
             />
          </div>
          <Button onClick={handleLogin} disabled={loading}>
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <KeyRound className="mr-2 h-4 w-4" />}
            Unlock
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
