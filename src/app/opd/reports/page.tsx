
'use client';

import { useState, useMemo } from 'react';
import { useAppContext } from '@/context/app-context';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DatePicker } from '@/components/ui/date-picker';
import { Printer, FileText } from 'lucide-react';
import { format, isWithinInterval, startOfDay, endOfDay } from 'date-fns';
import type { Patient, Doctor, Token } from '@/lib/types';

type FilterState = {
  [key: string]: string;
};

export default function ReportsPage() {
  const { tokens, patients, doctors } = useAppContext();
  const [startDate, setStartDate] = useState<Date | undefined>(new Date());
  const [endDate, setEndDate] = useState<Date | undefined>(new Date());
  const [filters, setFilters] = useState<FilterState>({});

  const handleFilterChange = (column: string, value: string) => {
    setFilters(prev => ({ ...prev, [column]: value }));
  };

  const getPatient = (patientId: string): Patient | undefined => patients.find(p => p.id === patientId);
  const getDoctor = (doctorId: string): Doctor | undefined => doctors.find(d => d.id === doctorId);

  const filteredTokens = useMemo(() => {
    let filtered = tokens;

    if (startDate && endDate) {
      const interval = { start: startOfDay(startDate), end: endOfDay(endDate) };
      filtered = filtered.filter(token => isWithinInterval(new Date(token.date), interval));
    }

    return filtered.filter(token => {
      const patient = getPatient(token.patientId);
      const doctor = getDoctor(token.doctorId);

      if (!patient || !doctor) return false;
      
      const rowData = {
        tokenNo: String(token.tokenNo),
        date: format(new Date(token.date), 'dd/MM/yyyy'),
        mrn: patient.mrn,
        patient: patient.name,
        doctor: doctor.name,
        bp: token.bp,
        pulse: token.pulse,
        temp: String(token.temp),
        spo2: String(token.spo2),
        heightWeight: token.heightWeight,
        rbs: String(token.rbs),
        hb: String(token.hb),
        uricAcid: String(token.uricAcid),
        address: patient.address,
      };

      return Object.entries(filters).every(([key, value]) => {
        const rowValue = rowData[key as keyof typeof rowData];
        return rowValue?.toLowerCase().includes(value.toLowerCase());
      });
    }).sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [tokens, patients, doctors, startDate, endDate, filters]);
  
  const handlePrint = () => {
    window.print();
  }

  const columns: { key: keyof FilterState; label: string }[] = [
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
            <div className="flex items-center gap-4 pt-4">
              <div className="flex items-center gap-2">
                <label htmlFor="start-date" className="text-sm font-medium">Start Date:</label>
                <DatePicker date={startDate} setDate={setStartDate} />
              </div>
              <div className="flex items-center gap-2">
                <label htmlFor="end-date" className="text-sm font-medium">End Date:</label>
                <DatePicker date={endDate} setDate={setEndDate} />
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
                <TableRow className="non-printable">
                  {columns.map(col => (
                    <TableHead key={`${col.key}-filter`} className="p-1">
                      <Input
                        placeholder={`Filter ${col.label}...`}
                        value={filters[col.key] || ''}
                        onChange={(e) => handleFilterChange(col.key, e.target.value)}
                        className="h-8"
                      />
                    </TableHead>
                  ))}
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
