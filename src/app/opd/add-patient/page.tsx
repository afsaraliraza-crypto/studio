'use client';

import { useState, useMemo, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useAppContext } from '@/context/app-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { UserPlus, List, Search, Pencil, UserRoundPlus } from 'lucide-react';
import type { Patient } from '@/lib/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const emptyPatient: Omit<Patient, 'id' | 'mrn'> = {
  name: '',
  gender: 'Male',
  age: 0,
  address: '',
  mobile: '',
  cnic: '',
};

export default function AddPatientPage() {
  const { addPatient, addresses, patients, updatePatient, getNextMrn } = useAppContext();
  const { toast } = useToast();

  const [formData, setFormData] = useState<Omit<Patient, 'id' | 'mrn'>>(emptyPatient);
  const [editingPatient, setEditingPatient] = useState<Patient | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [nextMrn, setNextMrn] = useState('');

  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!editingPatient) {
      setNextMrn(getNextMrn());
    }
  }, [patients, editingPatient, getNextMrn]);

  useEffect(() => {
    nameInputRef.current?.focus();
  }, []);


  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSelectChange = (id: 'gender' | 'address', value: string) => {
    setFormData(prev => ({ ...prev, [id]: value }));
  };
  
  const resetForm = () => {
    setFormData(emptyPatient);
    setEditingPatient(null);
    nameInputRef.current?.focus();
  }

  const handleSubmit = () => {
    const { name, gender, age, address, mobile, cnic } = formData;
    if (!name || !gender || !age || !address || !mobile || !cnic) {
      toast({
        title: 'Missing Information',
        description: 'Please fill out all fields.',
        variant: 'destructive',
      });
      return;
    }

    if (editingPatient) {
        updatePatient(editingPatient.id, { ...formData, age: Number(age), mrn: editingPatient.mrn });
        toast({
            title: 'Patient Updated',
            description: `${name} has been successfully updated.`,
            className: 'bg-secondary text-secondary-foreground'
        });
    } else {
        addPatient({ ...formData, age: Number(age) });
        toast({
            title: 'Patient Added',
            description: `${name} has been successfully added.`,
            className: 'bg-secondary text-secondary-foreground'
        });
    }
    resetForm();
  };

  const handleEditClick = (patient: Patient) => {
    setEditingPatient(patient);
    setFormData({
        name: patient.name,
        gender: patient.gender,
        age: patient.age,
        address: patient.address,
        mobile: patient.mobile,
        cnic: patient.cnic,
    });
    nameInputRef.current?.focus();
  }

  const filteredAndSortedPatients = useMemo(() => {
    return patients
        .filter(patient =>
            patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (patient.cnic || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (patient.mobile || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (patient.mrn || '').toLowerCase().includes(searchTerm.toLowerCase())
        )
        .sort((a, b) => {
            const mrnB = b.mrn ? parseInt(b.mrn.split('-')[1]) : 0;
            const mrnA = a.mrn ? parseInt(a.mrn.split('-')[1]) : 0;
            return mrnB - mrnA;
        });
  }, [patients, searchTerm]);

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
                <CardTitle>{editingPatient ? 'Edit Patient' : 'Patient Information'}</CardTitle>
                <CardDescription>All fields are required.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="mrn">Patient MR #</Label>
                    <Input id="mrn" value={editingPatient ? editingPatient.mrn : nextMrn} readOnly className="bg-muted" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="name">Patient Name</Label>
                    <Input id="name" ref={nameInputRef} value={formData.name} onChange={handleInputChange} placeholder="e.g., John Doe" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="gender">Gender</Label>
                    <Select onValueChange={(value) => handleSelectChange('gender', value as 'Male' | 'Female' | 'Other')} value={formData.gender}>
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
                    <Input id="age" type="number" value={formData.age || ''} onChange={handleInputChange} placeholder="e.g., 42" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Address</Label>
                    <Select onValueChange={(value) => handleSelectChange('address', value)} value={formData.address}>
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
                    <Label htmlFor="mobile">Mobile No.</Label>
                    <Input id="mobile" value={formData.mobile} onChange={handleInputChange} placeholder="e.g., 03001234567" />
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="cnic">Patient CNIC</Label>
                    <Input id="cnic" value={formData.cnic} onChange={handleInputChange} placeholder="e.g., 35202-1234567-8" />
                  </div>
                </div>

                <div className="flex justify-end pt-2 gap-2">
                  {editingPatient && (
                    <Button variant="outline" onClick={resetForm}>Cancel</Button>
                  )}
                  <Button onClick={handleSubmit}>
                    {editingPatient ? <><Pencil className="mr-2 h-4 w-4" />Update Patient</> : <><UserRoundPlus className="mr-2 h-4 w-4" />Add Patient</>}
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
                    <div className="relative mb-4">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input
                            type="text"
                            placeholder="Search by MR#, Name, CNIC, or Mobile..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 bg-accent border-0 focus-visible:ring-primary"
                        />
                    </div>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className='py-2'>MR #</TableHead>
                                <TableHead className='py-2'>Name</TableHead>
                                <TableHead className='py-2'>Age</TableHead>
                                <TableHead className='py-2'>Mobile</TableHead>
                                <TableHead className='py-2'>CNIC</TableHead>
                                <TableHead className='py-2'>Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredAndSortedPatients.length > 0 ? filteredAndSortedPatients.map(patient => (
                                <TableRow key={patient.id}>
                                    <TableCell className='py-1.5'>{patient.mrn}</TableCell>
                                    <TableCell className='py-1.5'>{patient.name}</TableCell>
                                    <TableCell className='py-1.5'>{patient.age}</TableCell>
                                    <TableCell className='py-1.5'>{patient.mobile}</TableCell>
                                    <TableCell className='py-1.5'>{patient.cnic}</TableCell>
                                    <TableCell className='py-1.5'>
                                        <Button variant="ghost" size="icon" onClick={() => handleEditClick(patient)}>
                                            <Pencil className="h-4 w-4"/>
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            )) : (
                                <TableRow>
                                    <TableCell colSpan={6} className="text-center">No patients found.</TableCell>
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
