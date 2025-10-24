'use client';

import { useAppContext } from '@/context/app-context';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';
import { Upload, Trash2, KeyRound, AlertTriangle } from 'lucide-react';
import ImportDialog from './import-dialog';
import { useState } from 'react';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import ShortExpiryDialog from './short-expiry-dialog';

export default function Settings() {
  const { 
    showZeroStock, setShowZeroStock, 
    deleteDatabase, 
    settingsPassword, setSettingsPassword,
    adminPassword, setAdminPassword
  } = useAppContext();
  const { toast } = useToast();
  const [isImportDialogOpen, setIsImportDialogOpen] = useState(false);
  const [isShortExpiryDialogOpen, setIsShortExpiryDialogOpen] = useState(false);
  const [oldSettingsPassword, setOldSettingsPassword] = useState('');
  const [newSettingsPassword, setNewSettingsPassword] = useState('');
  const [confirmSettingsPassword, setConfirmSettingsPassword] = useState('');

  const [oldAdminPassword, setOldAdminPassword] = useState('');
  const [newAdminPassword, setNewAdminPassword] = useState('');
  const [confirmAdminPassword, setConfirmAdminPassword] = useState('');


  const handleDelete = () => {
    deleteDatabase();
    toast({
      title: 'Database Deleted',
      description: 'All product data has been removed.',
      variant: 'destructive',
    });
  };

  const handleChangeSettingsPassword = () => {
    if (oldSettingsPassword !== settingsPassword) {
      toast({ title: 'Error', description: 'Old settings password is not correct.', variant: 'destructive' });
      return;
    }
    if (newSettingsPassword.length < 4) {
      toast({ title: 'Error', description: 'New settings password must be at least 4 characters long.', variant: 'destructive' });
      return;
    }
    if (newSettingsPassword !== confirmSettingsPassword) {
      toast({ title: 'Error', description: 'New settings passwords do not match.', variant: 'destructive' });
      return;
    }
    setSettingsPassword(newSettingsPassword);
    toast({ title: 'Success', description: 'Settings password changed successfully.', className: 'bg-secondary text-secondary-foreground' });
    setOldSettingsPassword('');
    setNewSettingsPassword('');
    setConfirmSettingsPassword('');
  }
  
  const handleChangeAdminPassword = () => {
    if (oldAdminPassword !== adminPassword) {
      toast({ title: 'Error', description: 'Old admin password is not correct.', variant: 'destructive' });
      return;
    }
    if (newAdminPassword.length < 4) {
      toast({ title: 'Error', description: 'New admin password must be at least 4 characters long.', variant: 'destructive' });
      return;
    }
    if (newAdminPassword !== confirmAdminPassword) {
      toast({ title: 'Error', description: 'New admin passwords do not match.', variant: 'destructive' });
      return;
    }
    setAdminPassword(newAdminPassword);
    toast({ title: 'Success', description: 'Admin password changed successfully.', className: 'bg-secondary text-secondary-foreground' });
    setOldAdminPassword('');
    setNewAdminPassword('');
    setConfirmAdminPassword('');
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Display Settings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <Label htmlFor="show-zero-stock" className="text-base">
                Show items with zero stock
              </Label>
              <Switch
                id="show-zero-stock"
                checked={showZeroStock}
                onCheckedChange={setShowZeroStock}
              />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
              <CardTitle>Database Management</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-muted-foreground">Import data from a file.</p>
              <Button onClick={() => setIsImportDialogOpen(true)}>
                <Upload className="mr-2 h-4 w-4" />
                Import Data
              </Button>
              <ImportDialog isOpen={isImportDialogOpen} onOpenChange={setIsImportDialogOpen} />
            </div>
            <div className="flex items-center justify-between">
              <p className="text-muted-foreground">Permanently delete the database.</p>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive">
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete Database
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This action cannot be undone. This will permanently delete all
                      product data from your browser's storage.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90">
                      Yes, delete it
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
              <CardTitle>Product Status</CardTitle>
          </CardHeader>
          <CardContent>
              <div className="flex items-center justify-between">
                  <p className="text-muted-foreground">Mark products with short expiry.</p>
                  <Button onClick={() => setIsShortExpiryDialogOpen(true)} variant="outline">
                      <AlertTriangle className="mr-2 h-4 w-4 text-amber-500" />
                      Manage Short Expiry
                  </Button>
                  <ShortExpiryDialog isOpen={isShortExpiryDialogOpen} onOpenChange={setIsShortExpiryDialogOpen} />
              </div>
          </CardContent>
        </Card>
      </div>

      <div className='space-y-8'>
        <Card>
            <CardHeader>
                <CardTitle>Security - Admin Password</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <h4 className="font-semibold">Change Admin Password</h4>
              <div className='space-y-2'>
                  <Label htmlFor="old-admin-password">Old Password</Label>
                  <Input id="old-admin-password" type="password" value={oldAdminPassword} onChange={e => setOldAdminPassword(e.target.value)} />
              </div>
              <div className='space-y-2'>
                  <Label htmlFor="new-admin-password">New Password</Label>
                  <Input id="new-admin-password" type="password" value={newAdminPassword} onChange={e => setNewAdminPassword(e.target.value)} />
              </div>
              <div className='space-y-2'>
                  <Label htmlFor="confirm-admin-password">Confirm New Password</Label>
                  <Input id="confirm-admin-password" type="password" value={confirmAdminPassword} onChange={e => setConfirmAdminPassword(e.target.value)} />
              </div>
              <Button onClick={handleChangeAdminPassword}>
                  <KeyRound className="mr-2 h-4 w-4" />
                  Change Admin Password
              </Button>
            </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle>Security - Settings Password</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <h4 className="font-semibold">Change Settings Access Password</h4>
              <div className='space-y-2'>
                  <Label htmlFor="old-password">Old Password</Label>
                  <Input id="old-password" type="password" value={oldSettingsPassword} onChange={e => setOldSettingsPassword(e.target.value)} />
              </div>
              <div className='space-y-2'>
                  <Label htmlFor="new-password">New Password</Label>
                  <Input id="new-password" type="password" value={newSettingsPassword} onChange={e => setNewSettingsPassword(e.target.value)} />
              </div>
              <div className='space-y-2'>
                  <Label htmlFor="confirm-password">Confirm New Password</Label>
                  <Input id="confirm-password" type="password" value={confirmSettingsPassword} onChange={e => setConfirmSettingsPassword(e.target.value)} />
              </div>
              <Button onClick={handleChangeSettingsPassword}>
                  <KeyRound className="mr-2 h-4 w-4" />
                  Change Settings Password
              </Button>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
