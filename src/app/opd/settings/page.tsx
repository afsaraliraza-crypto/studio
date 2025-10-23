'use client';

import { useState, useEffect } from 'react';
import { useAppContext } from '@/context/app-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { KeyRound, Plus, UserPlus, Home, List, Trash2 } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import Link from 'next/link';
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


function OpdSettingsPasswordDialog({ onSuccess }: { onSuccess: () => void }) {
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const { opdSettingsPassword } = useAppContext();

  const handleLogin = () => {
    setLoading(true);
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
    <div className="w-full max-w-md mx-auto mt-12">
        <Card>
            <CardHeader>
                <CardTitle>OPD Settings Access</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <p className="text-muted-foreground">Please enter the password to access the OPD settings panel.</p>
                <div className="space-y-2">
                    <Label htmlFor="opd-password">Password</Label>
                    <Input 
                        id="opd-password" 
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                    />
                </div>
                <Button onClick={handleLogin} disabled={loading} className="w-full">
                    <KeyRound className="mr-2 h-4 w-4" />
                    Unlock
                </Button>
            </CardContent>
        </Card>
    </div>
  );
}


function OpdSettings() {
  const { 
      opdSettingsPassword, setOpdSettingsPassword,
      doctors, addDoctor,
      addresses, addAddress,
      deleteOpdData
  } = useAppContext();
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
    addDoctor({ name: doctorName, specialty: doctorSpecialty });
    toast({ title: 'Success', description: `Dr. ${doctorName} has been added.`, className: 'bg-secondary text-secondary-foreground' });
    setDoctorName('');
    setDoctorSpecialty('');
  }
  
  const handleAddAddress = () => {
    if (!address) {
        toast({ title: 'Error', description: 'Address cannot be empty.', variant: 'destructive' });
        return;
    }
    addAddress({ location: address });
    toast({ title: 'Success', description: `Address has been added.`, className: 'bg-secondary text-secondary-foreground' });
    setAddress('');
  }

  const handleDeleteData = () => {
    deleteOpdData();
    toast({
      title: 'Database Deleted',
      description: 'All OPD data has been removed.',
      variant: 'destructive',
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className='space-y-6'>
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg flex items-center"><UserPlus className="mr-2 h-5 w-5" />Add Doctor</CardTitle>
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
                    <CardTitle className="text-lg flex items-center"><Home className="mr-2 h-5 w-5" />Add Address</CardTitle>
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
                    <CardTitle className="text-lg flex items-center"><KeyRound className="mr-2 h-5 w-5" />Security</CardTitle>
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
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg flex items-center"><List className="mr-2 h-5 w-5" />Saved Doctors</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Specialty</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {doctors.length > 0 ? doctors.map(doc => (
                                <TableRow key={doc.id}>
                                    <TableCell>{doc.name}</TableCell>
                                    <TableCell>{doc.specialty}</TableCell>
                                </TableRow>
                            )) : (
                                <TableRow>
                                    <TableCell colSpan={2} className="text-center">No doctors added yet.</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg flex items-center"><List className="mr-2 h-5 w-5" />Saved Addresses</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Address</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {addresses.length > 0 ? addresses.map(addr => (
                                <TableRow key={addr.id}>
                                    <TableCell>{addr.location}</TableCell>
                                </TableRow>
                            )) : (
                                <TableRow>
                                    <TableCell className="text-center">No addresses added yet.</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Database Management</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center justify-between">
                        <p className="text-muted-foreground">Permanently delete all OPD data.</p>
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button variant="destructive">
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    Delete OPD Database
                                </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                This action cannot be undone. This will permanently delete all
                                OPD data (doctors, addresses, patients, and tokens) from your browser's storage.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={handleDeleteData} className="bg-destructive hover:bg-destructive/90">
                                Yes, delete it
                                </AlertDialogAction>
                            </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </div>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}


export default function OpdSettingsPage() {
  const { isOpdSettingsAuthenticated, setOpdSettingsAuthenticated } = useAppContext();
  
  // Reset auth state when component unmounts
  useEffect(() => {
    return () => {
      setOpdSettingsAuthenticated(false);
    };
  }, [setOpdSettingsAuthenticated]);

  const handlePasswordSuccess = () => {
    setOpdSettingsAuthenticated(true);
  };

  return (
    <main className="min-h-screen bg-background p-4 sm:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
            <Button asChild variant="outline"><Link href="/"> &larr; Back to Home</Link></Button>
            <h1 className="text-3xl font-bold text-foreground mt-4">OPD System Settings</h1>
            <p className="text-muted-foreground">Manage doctors, addresses, and security settings for the OPD system.</p>
        </header>

        {!isOpdSettingsAuthenticated ? (
          <OpdSettingsPasswordDialog onSuccess={handlePasswordSuccess} />
        ) : (
          <OpdSettings />
        )}
      </div>
    </main>
  );
}
