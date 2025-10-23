'use client';

import { useState } from 'react';
import {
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

interface OpdSettingsPasswordDialogProps {
  onSuccess: () => void;
}

export default function OpdSettingsPasswordDialog({ onSuccess }: OpdSettingsPasswordDialogProps) {
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const { opdSettingsPassword } = useAppContext();

  const handleLogin = () => {
    setLoading(true);
    // Simulate network delay
    setTimeout(() => {
      if (password === opdSettingsPassword) {
        toast({
          title: 'Access Granted',
          description: 'Welcome to OPD settings.',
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

  return (
    <>
      <DialogHeader>
        <DialogTitle>OPD Settings Access</DialogTitle>
        <DialogDescription>
          Please enter the password to access the OPD settings panel.
        </DialogDescription>
      </DialogHeader>
      <div className="grid gap-4 py-4">
        <div className="grid w-full max-w-sm items-center gap-1.5">
          <Label htmlFor="opd-password">Password</Label>
          <Input 
            id="opd-password" 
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
    </>
  );
}
