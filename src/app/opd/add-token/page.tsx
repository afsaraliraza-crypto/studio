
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
import { Ticket, List, Printer, Pencil } from 'lucide-react';
import type { Patient, Token, Doctor } from '@/lib/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { format } from 'date-fns';
import TokenReceipt from '@/components/token-receipt';

const emptyToken: Omit<Token, 'id' | 'tokenNo' | 'date'> = {
  doctorId: '',
  patientId: '',
  bp: '',
  pulse: '',
  temp: 0,
  heightWeight: '',
  spo2: 0,
  rbs: 0,
  hb: 0,
  uricAcid: 0,
};

export default function AddTokenPage() {
  const { doctors, patients, tokens, addToken, getNextTokenNo, updateToken } = useAppContext();
  const { toast } = useToast();

  const [formData, setFormData] = useState<Omit<Token, 'id' | 'tokenNo' | 'date'>>(emptyToken);
  const [nextTokenNo, setNextTokenNo] = useState(0);
  const [editingToken, setEditingToken] = useState<Token | null>(null);
  const [tokenToPrint, setTokenToPrint] = useState<Token | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  
  const doctorRef = useRef<HTMLButtonElement>(null);
  const patientRef = useRef<HTMLButtonElement>(null);
  const submitRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  
  useEffect(() => {
    if (!editingToken) {
      setNextTokenNo(getNextTokenNo(formData.doctorId));
    }
  }, [formData.doctorId, tokens, editingToken, getNextTokenNo]);

  useEffect(() => {
    if (tokenToPrint) {
      const timer = setTimeout(() => {
        window.print();
        setTokenToPrint(null);
      }, 100); 
      return () => clearTimeout(timer);
    }
  }, [tokenToPrint]);
  
  useEffect(() => {
    doctorRef.current?.focus();
  }, []);

  useEffect(() => {
    if (formData.doctorId && !formData.patientId) {
      patientRef.current?.focus();
    }
  }, [formData.doctorId, formData.patientId]);

  useEffect(() => {
    if (formData.doctorId && formData.patientId) {
      submitRef.current?.focus();
    }
  }, [formData.doctorId, formData.patientId]);


  const handlePrintClick = (token: Token) => {
    setTokenToPrint(token);
  };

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
    setEditingToken(null);
    doctorRef.current?.focus();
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
    
    const tokenNumberForToast = editingToken ? editingToken.tokenNo : getNextTokenNo(formData.doctorId);

    if (editingToken) {
      updateToken(editingToken.id, {
        ...formData,
        date: editingToken.date,
        tokenNo: editingToken.tokenNo,
      });
      toast({
        title: 'Token Updated',
        description: `Token #${editingToken.tokenNo} has been successfully updated.`,
        className: 'bg-secondary text-secondary-foreground'
      });
    } else {
      addToken(formData);
      toast({
        title: 'Token Added',
        description: `Token #${tokenNumberForToast} has been successfully generated.`,
        className: 'bg-secondary text-secondary-foreground'
      });
    }
    resetForm();
  };
  
  const handleEditClick = (token: Token) => {
    setEditingToken(token);
    setFormData({
      doctorId: token.doctorId,
      patientId: token.patientId,
      bp: token.bp,
      pulse: token.pulse,
      temp: token.temp,
      heightWeight: token.heightWeight,
      spo2: token.spo2,
      rbs: token.rbs,
      hb: token.hb,
      uricAcid: token.uricAcid,
    });
  };

  const sortedPatients = useMemo(() => {
    return [...patients].sort((a, b) => {
        const mrnB = b.mrn ? parseInt(b.mrn.split('-')[1]) : 0;
        const mrnA = a.mrn ? parseInt(a.mrn.split('-')[1]) : 0;
        return mrnB - mrnA;
    });
  }, [patients]);

  const sortedTokens = useMemo(() => {
    const today = format(new Date(), 'yyyy-MM-dd');
    return [...tokens]
      .filter(t => format(new Date(t.date), 'yyyy-MM-dd') === today)
      .sort((a, b) => b.tokenNo - a.tokenNo);
  }, [tokens]);
  
  const getPatient = (patientId: string): Patient | undefined => patients.find(p => p.id === patientId);
  const getDoctor = (doctorId: string): Doctor | undefined => doctors.find(d => d.id === doctorId);


  return (
    <main className="min-h-screen bg-background p-4 sm:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <Button asChild variant="outline">
            <Link href="/"> &larr; Back to Home</Link>
          </Button>
          <h1 className="text-3xl font-bold text-foreground mt-4">{editingToken ? 'Edit Token' : 'Add New Token'}</h1>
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
                    <Label htmlFor="date">Date & Time</Label>
                    <Input id="date" value={editingToken ? format(new Date(editingToken.date), 'PPP p') : format(currentTime, 'PPP p')} readOnly className="bg-muted" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tokenNo">Token No.</Label>
                    <Input id="tokenNo" value={editingToken ? editingToken.tokenNo : (nextTokenNo || '')} readOnly className="bg-muted" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="doctorId">Doctor</Label>
                    <Select onValueChange={(value) => handleSelectChange('doctorId', value)} value={formData.doctorId} disabled={!!editingToken}>
                        <SelectTrigger id="doctorId" ref={doctorRef}>
                            <SelectValue placeholder="Select doctor" />
                        </SelectTrigger>
                        <SelectContent>
                            {doctors.map((doc) => (
                                <SelectItem key={doc.id} value={doc.id}>{doc.name} - {doc.specialty}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="patientId">Patient</Label>
                    <Select onValueChange={(value) => handleSelectChange('patientId', value)} value={formData.patientId}>
                        <SelectTrigger id="patientId" ref={patientRef}>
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
                    <Label htmlFor="pulse">Pulse (/min)</Label>
                    <Input id="pulse" value={formData.pulse} onChange={handleInputChange} placeholder="e.g., 72" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="temp">Temp (°F)</Label>
                    <Input id="temp" type="number" value={formData.temp || ''} onChange={handleInputChange} placeholder="e.g., 98.6" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="heightWeight">Height/Weight</Label>
                    <Input id="heightWeight" value={formData.heightWeight} onChange={handleInputChange} placeholder="e.g., 5'8'' / 70kg" />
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
                  {editingToken && (
                    <Button variant="outline" onClick={resetForm}>Cancel</Button>
                  )}
                  <Button onClick={handleSubmit} ref={submitRef}>
                    {editingToken ? <><Pencil className="mr-2 h-4 w-4" />Update Token</> : <><Ticket className="mr-2 h-4 w-4" />Generate Token</>}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
              <Card>
                <CardHeader>
                    <CardTitle className="text-lg flex items-center"><List className="mr-2 h-5 w-5" />Generated Tokens (Today)</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className='py-1'>Token #</TableHead>
                                <TableHead className='py-1'>MR #</TableHead>
                                <TableHead className='py-1'>Patient</TableHead>
                                <TableHead className='py-1'>Doctor</TableHead>
                                <TableHead className='py-1 text-right'>Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {sortedTokens.length > 0 ? sortedTokens.map(token => {
                                const patient = getPatient(token.patientId);
                                const doctor = doctors.find(d => d.id === token.doctorId);
                                return (
                                <TableRow key={token.id}>
                                    <TableCell className='py-0.5 font-bold'>{token.tokenNo}</TableCell>
                                    <TableCell className='py-0.5 whitespace-nowrap'>{patient?.mrn}</TableCell>
                                    <TableCell className='py-0.5 whitespace-nowrap'>{patient?.name}</TableCell>
                                    <TableCell className='py-0.5 whitespace-nowrap'>{doctor?.name}</TableCell>
                                    <TableCell className='py-0.5 text-right'>
                                      <div className='flex justify-end items-center'>
                                        <Button variant="ghost" size="icon" className="h-7" onClick={() => handlePrintClick(token)}>
                                            <Printer className="h-4 w-4"/>
                                        </Button>
                                        <Button variant="ghost" size="icon" className="h-7" onClick={() => handleEditClick(token)}>
                                            <Pencil className="h-4 w-4"/>
                                        </Button>
                                      </div>
                                    </TableCell>
                                </TableRow>
                            )}) : (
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
      {tokenToPrint && (
        <div className="print-container">
          <TokenReceipt 
            token={tokenToPrint}
            patient={getPatient(tokenToPrint.patientId)}
            doctor={getDoctor(tokenToPrint.doctorId)}
          />
        </div>
      )}
    </main>
  );
}

    

    