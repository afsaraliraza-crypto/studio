'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAppContext } from '@/context/app-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { UserPlus, List } from 'lucide-react';
import type { Patient } from '@/lib/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export default function AddPatientPage() {
  const { addPatient, addresses, patients } = useAppContext();
  const { toast } = useToast();

  const [patientName, setPatientName] = useState('');
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>();
  const [age, setAge] = useState('');
  const [address, setAddress] = useState('');
  const [mobileNo, setMobileNo] = useState('');
  const [patientCnic, setPatientCnic] = useState('');

  const handleAddPatient = () => {
    if (!patientName || !gender || !age || !address || !mobileNo || !patientCnic) {
      toast({
        title: 'Missing Information',
        description: 'Please fill out all fields to add a new patient.',
        variant: 'destructive',
      });
      return;
    }

    const newPatient: Omit<Patient, 'id'> = {
      name: patientName,
      gender,
      age: parseInt(age, 10),
      address,
      mobile: mobileNo,
      cnic: patientCnic,
    };
    
    addPatient(newPatient);

    toast({
      title: 'Patient Added',
      description: `${patientName} has been successfully added to the system.`,
      className: 'bg-secondary text-secondary-foreground'
    });

    // Reset form
    setPatientName('');
    setGender(undefined);
    setAge('');
    setAddress('');
    setMobileNo('');
    setPatientCnic('');
  };

  return (
    <main className="min-h-screen bg-background p-4 sm:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <Button asChild variant="outline">
            <Link href="/"> &larr; Back to Home</Link>
          </Button>
          <h1 className="text-3xl font-bold text-foreground mt-4">Add New Patient</h1>
          <p className="text-muted-foreground">Enter the patient's details below and view the list of registered patients.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Patient Information</CardTitle>
                <CardDescription>All fields are required.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="patient-name">Patient Name</Label>
                    <Input id="patient-name" value={patientName} onChange={(e) => setPatientName(e.target.value)} placeholder="e.g., John Doe" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="gender">Gender</Label>
                    <Select onValueChange={(value) => setGender(value as 'Male' | 'Female' | 'Other')} value={gender}>
                        <SelectTrigger id="gender">
                            <SelectValue placeholder="Select gender" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Male">Male</SelectItem>
                            <SelectItem value="Female">Female</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="age">Age</Label>
                    <Input id="age" type="number" value={age} onChange={(e) => setAge(e.target.value)} placeholder="e.g., 42" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Address</Label>
                    <Select onValueChange={setAddress} value={address}>
                        <SelectTrigger id="address">
                            <SelectValue placeholder="Select address" />
                        </SelectTrigger>
                        <SelectContent>
                            {addresses.map((addr) => (
                                <SelectItem key={addr.id} value={addr.location}>{addr.location}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="mobile-no">Mobile No.</Label>
                    <Input id="mobile-no" value={mobileNo} onChange={(e) => setMobileNo(e.target.value)} placeholder="e.g., 03001234567" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="patient-cnic">Patient CNIC</Label>
                    <Input id="patient-cnic" value={patientCnic} onChange={(e) => setPatientCnic(e.target.value)} placeholder="e.g., 35202-1234567-8" />
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <Button onClick={handleAddPatient}>
                    <UserPlus className="mr-2 h-4 w-4" />
                    Add Patient
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
              <Card>
                <CardHeader>
                    <CardTitle className="text-lg flex items-center"><List className="mr-2 h-5 w-5" />Registered Patients</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Gender</TableHead>
                                <TableHead>Age</TableHead>
                                <TableHead>Address</TableHead>
                                <TableHead>Mobile</TableHead>
                                <TableHead>CNIC</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {patients.length > 0 ? patients.map(patient => (
                                <TableRow key={patient.id}>
                                    <TableCell>{patient.name}</TableCell>
                                    <TableCell>{patient.gender}</TableCell>
                                    <TableCell>{patient.age}</TableCell>
                                    <TableCell>{patient.address}</TableCell>
                                    <TableCell>{patient.mobile}</TableCell>
                                    <TableCell>{patient.cnic}</TableCell>
                                </TableRow>
                            )) : (
                                <TableRow>
                                    <TableCell colSpan={6} className="text-center">No patients added yet.</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </main>
  );
}
