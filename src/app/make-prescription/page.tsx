
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import MakePrescription from '@/components/make-prescription';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { useAppContext } from '@/context/app-context';
import { useToast } from '@/hooks/use-toast';
import PatientHistoryDialog from '@/components/patient-history-dialog';
import type { Patient, Token, Doctor } from '@/lib/types';

export default function MakePrescriptionPage() {
  const { patients, tokens, doctors } = useAppContext();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [historyData, setHistoryData] = useState<{ patient: Patient; token: Token; doctor: Doctor; } | null>(null);
  const [isHistoryDialogOpen, setIsHistoryDialogOpen] = useState(false);

  const handleSearch = () => {
    if (!searchTerm.trim()) {
      toast({
        title: 'Search Error',
        description: 'Please enter an MR # to search.',
        variant: 'destructive',
      });
      return;
    }

    const foundPatient = patients.find(p => p.mrn.toLowerCase() === searchTerm.toLowerCase().trim());
    if (!foundPatient) {
      toast({
        title: 'Not Found',
        description: `No patient found with MR #: ${searchTerm}`,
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
      return;
    }

    const latestToken = patientTokens[0];
    const associatedDoctor = doctors.find(d => d.id === latestToken.doctorId);

    if (associatedDoctor) {
      setHistoryData({ patient: foundPatient, token: latestToken, doctor: associatedDoctor });
      setIsHistoryDialogOpen(true);
    } else {
      toast({
        title: 'Data Error',
        description: 'Could not find the doctor associated with the latest token.',
        variant: 'destructive',
      });
    }
  };

  return (
    <>
      <Card className="shadow-lg rounded-xl mb-8">
        <CardHeader className="flex flex-row items-center justify-between py-3">
          <CardTitle className="text-lg">Patient Search</CardTitle>
          <div className="flex w-full max-w-sm items-center space-x-2">
            <Input
              type="text"
              placeholder="Enter Patient MR #"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            />
            <Button type="submit" onClick={handleSearch}>
              <Search className="mr-2 h-4 w-4" /> Search
            </Button>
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
        onOpenChange={setIsHistoryDialogOpen}
        historyData={historyData}
      />
    </>
  );
}
