
'use client';

import { useState, useMemo } from 'react';
import { useAppContext } from '@/context/app-context';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DatePicker } from '@/components/ui/date-picker';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Printer, FileText, X } from 'lucide-react';
import { format, isWithinInterval, startOfDay, endOfDay } from 'date-fns';
import type { Patient, Doctor, Token } from '@/lib/types';


export default function ReportsPage() {
  const { tokens, patients, doctors, addresses } = useAppContext();
  const [startDate, setStartDate] = useState<Date | undefined>(new Date());
  const [endDate, setEndDate] = useState<Date | undefined>(new Date());
  
  const [selectedDoctor, setSelectedDoctor] = useState<string>('all');
  const [selectedPatient, setSelectedPatient] = useState<string>('all');
  const [selectedAddress, setSelectedAddress] = useState<string>('all');

  const getPatient = (patientId: string): Patient | undefined => patients.find(p => p.id === patientId);
  const getDoctor = (doctorId: string): Doctor | undefined => doctors.find(d => d.id === doctorId);

  const filteredTokens = useMemo(() => {
    let filtered = tokens;

    if (startDate && endDate) {
      const interval = { start: startOfDay(startDate), end: endOfDay(endDate) };
      filtered = filtered.filter(token => isWithinInterval(new Date(token.date), interval));
    }
    
    if (selectedDoctor && selectedDoctor !== 'all') {
        filtered = filtered.filter(token => token.doctorId === selectedDoctor);
    }
    
    if (selectedPatient && selectedPatient !== 'all') {
        filtered = filtered.filter(token => token.patientId === selectedPatient);
    }

    if (selectedAddress && selectedAddress !== 'all') {
        const patientsInAddress = patients.filter(p => p.address === selectedAddress).map(p => p.id);
        filtered = filtered.filter(token => patientsInAddress.includes(token.patientId));
    }

    return filtered.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [tokens, patients, startDate, endDate, selectedDoctor, selectedPatient, selectedAddress]);
  
  const handlePrint = () => {
    window.print();
  }

  const clearFilters = () => {
      setSelectedDoctor('all');
      setSelectedPatient('all');
      setSelectedAddress('all');
      setStartDate(new Date());
      setEndDate(new Date());
  }

  const columns: { key: string; label: string }[] = [
    { key: 'tokenNo', label: 'Token #' },
    { key: 'date', label: 'Date' },
    { key: 'mrn', label: 'MR #' },
    { key: 'patient', label: 'Patient' },
    { key: 'doctor', label: 'Doctor' },
    { key: 'bp', label: 'BP' },
    { key: 'pulse', label: 'Pulse' },
    { key: 'temp', label: 'Temp' },
    { key: 'spo2', label: 'SPO2' },
    { key: 'heightWeight', label: 'Height/Weight' },
    { key: 'rbs', label: 'RBS' },
    { key: 'hb', label: 'Hb' },
    { key: 'uricAcid', label: 'Uric Acid' },
    { key: 'address', label: 'Address' },
  ];

  return (
    <div id="reports-page">
      <header className="mb-8 non-printable">
        <h1 className="text-3xl font-bold text-foreground mt-4">OPD Reports</h1>
        <p className="text-muted-foreground">View and generate reports for the OPD.</p>
      </header>
      
      <Card>
        <CardHeader className='non-printable'>
            <div className='flex justify-between items-center'>
              <CardTitle className="flex items-center">
                <FileText className="mr-2 h-5 w-5" />
                Filtered Report
              </CardTitle>
              <Button onClick={handlePrint}>
                <Printer className="mr-2 h-4 w-4" />
                Print Report
              </Button>
            </div>
            <div className="flex flex-wrap items-end gap-4 pt-4">
              <div className="flex items-center gap-2">
                <div>
                    <label htmlFor="start-date" className="text-sm font-medium">Start Date:</label>
                    <DatePicker date={startDate} setDate={setStartDate} />
                </div>
                <div>
                    <label htmlFor="end-date" className="text-sm font-medium">End Date:</label>
                    <DatePicker date={endDate} setDate={setEndDate} />
                </div>
              </div>
              <div className="flex items-end gap-2">
                <div>
                    <label className="text-sm font-medium">Doctor</label>
                    <Select value={selectedDoctor} onValueChange={setSelectedDoctor}>
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Filter by Doctor" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Doctors</SelectItem>
                            {doctors.map(doc => <SelectItem key={doc.id} value={doc.id}>{doc.name}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>
                 <div>
                    <label className="text-sm font-medium">Patient</label>
                    <Select value={selectedPatient} onValueChange={setSelectedPatient}>
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Filter by Patient" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Patients</SelectItem>
                            {patients.map(p => <SelectItem key={p.id} value={p.id}>{p.mrn} - {p.name}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>
                 <div>
                    <label className="text-sm font-medium">Address</label>
                    <Select value={selectedAddress} onValueChange={setSelectedAddress}>
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Filter by Address" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Addresses</SelectItem>
                            {addresses.map(addr => <SelectItem key={addr.id} value={addr.location}>{addr.location}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>
                <Button variant="outline" onClick={clearFilters} className="h-10">
                    <X className="mr-2 h-4 w-4" />
                    Clear Filters
                </Button>
              </div>
            </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto print-container">
            <Table>
              <TableHeader>
                <TableRow>
                  {columns.map(col => <TableHead key={col.key}>{col.label}</TableHead>)}
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTokens.length > 0 ? (
                  filteredTokens.map(token => {
                    const patient = getPatient(token.patientId);
                    const doctor = getDoctor(token.doctorId);
                    if (!patient || !doctor) return null;
                    
                    return (
                      <TableRow key={token.id}>
                        <TableCell>{token.tokenNo}</TableCell>
                        <TableCell>{format(new Date(token.date), 'dd/MM/yy hh:mm a')}</TableCell>
                        <TableCell>{patient.mrn}</TableCell>
                        <TableCell className="whitespace-nowrap">{patient.name}</TableCell>
                        <TableCell className="whitespace-nowrap">{doctor.name}</TableCell>
                        <TableCell>{token.bp}</TableCell>
                        <TableCell>{token.pulse}</TableCell>
                        <TableCell>{token.temp}</TableCell>
                        <TableCell>{token.spo2}</TableCell>
                        <TableCell className="whitespace-nowrap">{token.heightWeight}</TableCell>
                        <TableCell>{token.rbs}</TableCell>
                        <TableCell>{token.hb}</TableCell>
                        <TableCell>{token.uricAcid}</TableCell>
                        <TableCell className="whitespace-nowrap">{patient.address}</TableCell>
                      </TableRow>
                    );
                  })
                ) : (
                  <TableRow>
                    <TableCell colSpan={columns.length} className="h-24 text-center">
                      No tokens found for the selected criteria.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
