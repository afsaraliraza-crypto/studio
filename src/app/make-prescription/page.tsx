
'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import MakePrescription from '@/components/make-prescription';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAppContext } from '@/context/app-context';
import { useToast } from '@/hooks/use-toast';
import PatientHistoryDialog from '@/components/patient-history-dialog';
import type { Patient, Token, Doctor } from '@/lib/types';

export default function MakePrescriptionPage() {
  const { patients, tokens, doctors } = useAppContext();
  const { toast } = useToast();
  const [selectedPatientId, setSelectedPatientId] = useState<string>('');
  const [historyData, setHistoryData] = useState<{ patient: Patient; tokens: Token[]; doctors: Doctor[] } | null>(null);
  const [isHistoryDialogOpen, setIsHistoryDialogOpen] = useState(false);

  const sortedPatients = useMemo(() => {
    return [...patients].sort((a, b) => {
      const mrnB = b.mrn ? parseInt(b.mrn.split('-')[1]) : 0;
      const mrnA = a.mrn ? parseInt(a.mrn.split('-')[1]) : 0;
      return mrnB - mrnA;
    });
  }, [patients]);

  const handlePatientSelect = (patientId: string) => {
    if (!patientId) return;

    setSelectedPatientId(patientId);

    const foundPatient = patients.find(p => p.id === patientId);
    if (!foundPatient) {
      toast({
        title: 'Error',
        description: 'Selected patient could not be found.',
        variant: 'destructive',
      });
      return;
    }

    const patientTokens = tokens
      .filter(t => t.patientId === foundPatient.id)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    if (patientTokens.length === 0) {
      toast({
        title: 'No History',
        description: `No token history found for patient ${foundPatient.name}.`,
      });
      setHistoryData({ patient: foundPatient, tokens: patientTokens, doctors });
      setIsHistoryDialogOpen(true);
      return;
    }

    setHistoryData({ patient: foundPatient, tokens: patientTokens, doctors });
    setIsHistoryDialogOpen(true);
  };
  
  const handleDialogChange = (isOpen: boolean) => {
    setIsHistoryDialogOpen(isOpen);
    if (!isOpen) {
        setSelectedPatientId('');
    }
  }

  return (
    <>
      <Card className="shadow-lg rounded-xl mb-8">
        <CardHeader className="flex flex-row items-center justify-between py-3">
          <CardTitle className="text-lg">Patient Search</CardTitle>
          <div className="w-full max-w-sm">
            <Select onValueChange={handlePatientSelect} value={selectedPatientId}>
              <SelectTrigger>
                <SelectValue placeholder="Select a patient by MR # or Name" />
              </SelectTrigger>
              <SelectContent>
                {sortedPatients.map(patient => (
                  <SelectItem key={patient.id} value={patient.id}>
                    {patient.mrn} - {patient.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
      </Card>
      
      <Card className="shadow-lg rounded-xl">
        <CardHeader>
          <CardTitle>New Prescription</CardTitle>
        </CardHeader>
        <CardContent>
          <MakePrescription />
        </CardContent>
      </Card>

      <PatientHistoryDialog
        isOpen={isHistoryDialogOpen}
        onOpenChange={handleDialogChange}
        historyData={historyData}
      />
    </>
  );
}
