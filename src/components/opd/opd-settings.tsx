'use client';

import { useState } from 'react';
import { useAppContext } from '@/context/app-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { KeyRound, Plus, UserPlus } from 'lucide-react';
import {
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from '@/components/ui/dialog';

export default function OpdSettings() {
  const { opdSettingsPassword, setOpdSettingsPassword } = useAppContext();
  const { toast } = useToast();
  
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [doctorName, setDoctorName] = useState('');
  const [doctorSpecialty, setDoctorSpecialty] = useState('');

  const [address, setAddress] = useState('');

  const handleChangePassword = () => {
    if (oldPassword !== opdSettingsPassword) {
      toast({ title: 'Error', description: 'Old password is not correct.', variant: 'destructive' });
      return;
    }
    if (newPassword.length < 4) {
      toast({ title: 'Error', description: 'New password must be at least 4 characters long.', variant: 'destructive' });
      return;
    }
    if (newPassword !== confirmPassword) {
      toast({ title: 'Error', description: 'New passwords do not match.', variant: 'destructive' });
      return;
    }
    setOpdSettingsPassword(newPassword);
    toast({ title: 'Success', description: 'Password changed successfully.', className: 'bg-secondary text-secondary-foreground' });
    setOldPassword('');
    setNewPassword('');
    setConfirmPassword('');
  }

  const handleAddDoctor = () => {
    if (!doctorName || !doctorSpecialty) {
        toast({ title: 'Error', description: 'Please fill out all doctor fields.', variant: 'destructive' });
        return;
    }
    // Logic to save the doctor will be added later
    toast({ title: 'Success', description: `Dr. ${doctorName} has been added.`, className: 'bg-secondary text-secondary-foreground' });
    setDoctorName('');
    setDoctorSpecialty('');
  }
  
  const handleAddAddress = () => {
    if (!address) {
        toast({ title: 'Error', description: 'Address cannot be empty.', variant: 'destructive' });
        return;
    }
    // Logic to save the address will be added later
    toast({ title: 'Success', description: `Address has been added.`, className: 'bg-secondary text-secondary-foreground' });
    setAddress('');
  }


  return (
    <div className='space-y-6'>
        <DialogHeader>
            <DialogTitle>OPD System Settings</DialogTitle>
            <DialogDescription>
                Manage settings for the OPD System.
            </DialogDescription>
        </DialogHeader>

        <Card>
            <CardHeader>
                <CardTitle className="text-lg">Add Doctor</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className='space-y-2'>
                    <Label htmlFor="doctor-name">Doctor Name</Label>
                    <Input id="doctor-name" type="text" value={doctorName} onChange={e => setDoctorName(e.target.value)} placeholder="e.g., Dr. John Doe" />
                </div>
                <div className='space-y-2'>
                    <Label htmlFor="doctor-specialty">Specialty</Label>
                    <Input id="doctor-specialty" type="text" value={doctorSpecialty} onChange={e => setDoctorSpecialty(e.target.value)} placeholder="e.g., Cardiologist" />
                </div>
                <Button onClick={handleAddDoctor}>
                    <UserPlus className="mr-2 h-4 w-4" />
                    Add Doctor
                </Button>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle className="text-lg">Add Address</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className='space-y-2'>
                    <Label htmlFor="address">Address</Label>
                    <Input id="address" type="text" value={address} onChange={e => setAddress(e.target.value)} placeholder="e.g., 123 Main St, City" />
                </div>
                <Button onClick={handleAddAddress}>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Address
                </Button>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle className="text-lg">Security</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <h4 className="font-semibold text-base">Change Password</h4>
              <div className='space-y-2'>
                  <Label htmlFor="opd-old-password">Old Password</Label>
                  <Input id="opd-old-password" type="password" value={oldPassword} onChange={e => setOldPassword(e.target.value)} />
              </div>
              <div className='space-y-2'>
                  <Label htmlFor="opd-new-password">New Password</Label>
                  <Input id="opd-new-password" type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} />
              </div>
              <div className='space-y-2'>
                  <Label htmlFor="opd-confirm-password">Confirm New Password</Label>
                  <Input id="opd-confirm-password" type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
              </div>
              <Button onClick={handleChangePassword}>
                  <KeyRound className="mr-2 h-4 w-4" />
                  Change Password
              </Button>
            </CardContent>
        </Card>
    </div>
  );
}
