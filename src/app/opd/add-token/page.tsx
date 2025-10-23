'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { useAppContext } from '@/context/app-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Ticket, List } from 'lucide-react';
import type { Token } from '@/lib/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { format } from 'date-fns';

const emptyToken: Omit<Token, 'id' | 'tokenNo' | 'date'> = {
  doctorId: '',
  patientId: '',
  bp: '',
  temp: 0,
  spo2: 0,
  rbs: 0,
  hb: 0,
  uricAcid: 0,
};

export default function AddTokenPage() {
  const { doctors, patients, tokens, addToken, getNextTokenNo } = useAppContext();
  const { toast } = useToast();

  const [formData, setFormData] = useState<Omit<Token, 'id' | 'tokenNo' | 'date'>>(emptyToken);
  const [nextTokenNo, setNextTokenNo] = useState(0);

  useEffect(() => {
    setNextTokenNo(getNextTokenNo());
  }, [tokens, getNextTokenNo]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    const isNumeric = ['temp', 'spo2', 'rbs', 'hb', 'uricAcid'].includes(id);
    setFormData(prev => ({ ...prev, [id]: isNumeric ? Number(value) : value }));
  };

  const handleSelectChange = (id: 'doctorId' | 'patientId', value: string) => {
    setFormData(prev => ({ ...prev, [id]: value }));
  };
  
  const resetForm = () => {
    setFormData(emptyToken);
  }

  const handleSubmit = () => {
    if (!formData.doctorId || !formData.patientId) {
      toast({
        title: 'Missing Information',
        description: 'Please select a doctor and a patient.',
        variant: 'destructive',
      });
      return;
    }

    addToken(formData);
    toast({
      title: 'Token Added',
      description: `Token #${nextTokenNo} has been successfully generated.`,
      className: 'bg-secondary text-secondary-foreground'
    });
    
    resetForm();
  };
  
  const sortedPatients = useMemo(() => {
    return [...patients].sort((a, b) => {
        const mrnB = b.mrn ? parseInt(b.mrn.split('-')[1]) : 0;
        const mrnA = a.mrn ? parseInt(a.mrn.split('-')[1]) : 0;
        return mrnB - mrnA;
    });
  }, [patients]);

  const sortedTokens = useMemo(() => {
    return [...tokens].sort((a, b) => b.tokenNo - a.tokenNo);
  }, [tokens]);
  
  const getPatientName = (patientId: string) => patients.find(p => p.id === patientId)?.name || 'N/A';
  const getDoctorName = (doctorId: string) => doctors.find(d => d.id === doctorId)?.name || 'N/A';


  return (
    <main className="min-h-screen bg-background p-4 sm:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <Button asChild variant="outline">
            <Link href="/"> &larr; Back to Home</Link>
          </Button>
          <h1 className="text-3xl font-bold text-foreground mt-4">Add New Token</h1>
          <p className="text-muted-foreground">Generate a new OPD token and record patient vitals.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Token Information</CardTitle>
                <CardDescription>Fill in the patient's vitals.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="date">Date</Label>
                    <Input id="date" value={format(new Date(), 'PPP')} readOnly className="bg-muted" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tokenNo">Token No.</Label>
                    <Input id="tokenNo" value={nextTokenNo} readOnly className="bg-muted" />
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="doctorId">Doctor</Label>
                    <Select onValueChange={(value) => handleSelectChange('doctorId', value)} value={formData.doctorId}>
                        <SelectTrigger id="doctorId">
                            <SelectValue placeholder="Select doctor" />
                        </SelectTrigger>
                        <SelectContent>
                            {doctors.map((doc) => (
                                <SelectItem key={doc.id} value={doc.id}>{doc.name} - {doc.specialty}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="patientId">Patient</Label>
                    <Select onValueChange={(value) => handleSelectChange('patientId', value)} value={formData.patientId}>
                        <SelectTrigger id="patientId">
                            <SelectValue placeholder="Select patient" />
                        </SelectTrigger>
                        <SelectContent>
                            {sortedPatients.map((p) => (
                                <SelectItem key={p.id} value={p.id}>{p.mrn} - {p.name}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="bp">BP</Label>
                    <Input id="bp" value={formData.bp} onChange={handleInputChange} placeholder="e.g., 120/80" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="temp">Temp (°F)</Label>
                    <Input id="temp" type="number" value={formData.temp || ''} onChange={handleInputChange} placeholder="e.g., 98.6" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="spo2">SP02 (%)</Label>
                    <Input id="spo2" type="number" value={formData.spo2 || ''} onChange={handleInputChange} placeholder="e.g., 98" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="rbs">RBS (mg/dL)</Label>
                    <Input id="rbs" type="number" value={formData.rbs || ''} onChange={handleInputChange} placeholder="e.g., 100" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="hb">Hb (g/dL)</Label>
                    <Input id="hb" type="number" value={formData.hb || ''} onChange={handleInputChange} placeholder="e.g., 14" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="uricAcid">Uric Acid (mg/dL)</Label>
                    <Input id="uricAcid" type="number" value={formData.uricAcid || ''} onChange={handleInputChange} placeholder="e.g., 5.5" />
                  </div>
                </div>

                <div className="flex justify-end pt-2 gap-2">
                  <Button onClick={handleSubmit}>
                    <Ticket className="mr-2 h-4 w-4" />Generate Token
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
              <Card>
                <CardHeader>
                    <CardTitle className="text-lg flex items-center"><List className="mr-2 h-5 w-5" />Generated Tokens</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className='py-2'>Token #</TableHead>
                                <TableHead className='py-2'>Date</TableHead>
                                <TableHead className='py-2'>Patient</TableHead>
                                <TableHead className='py-2'>Doctor</TableHead>
                                <TableHead className='py-2'>BP</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {sortedTokens.length > 0 ? sortedTokens.map(token => (
                                <TableRow key={token.id}>
                                    <TableCell className='py-1.5'>{token.tokenNo}</TableCell>
                                    <TableCell className='py-1.5'>{format(new Date(token.date), 'dd/MM/yy')}</TableCell>
                                    <TableCell className='py-1.5'>{getPatientName(token.patientId)}</TableCell>
                                    <TableCell className='py-1.5'>{getDoctorName(token.doctorId)}</TableCell>
                                    <TableCell className='py-1.5'>{token.bp}</TableCell>
                                </TableRow>
                            )) : (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center">No tokens generated today.</TableCell>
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
