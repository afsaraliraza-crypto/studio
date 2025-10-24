
'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { ScrollArea } from "@/components/ui/scroll-area"
import type { Patient, Token, Doctor } from '@/lib/types';
import { format } from 'date-fns';

interface PatientHistoryDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  historyData: {
    patient: Patient;
    tokens: Token[];
    doctors: Doctor[];
  } | null;
}

const InfoRow = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <div className="grid grid-cols-2 gap-2 text-sm">
    <span className="font-semibold text-muted-foreground">{label}:</span>
    <span className="text-foreground">{value || 'N/A'}</span>
  </div>
);

export default function PatientHistoryDialog({ isOpen, onOpenChange, historyData }: PatientHistoryDialogProps) {
  if (!historyData) {
    return null;
  }

  const { patient, tokens, doctors } = historyData;

  const getDoctorName = (doctorId: string) => {
    return doctors.find(d => d.id === doctorId)?.name || 'Unknown Doctor';
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>Patient Visit History</DialogTitle>
          <DialogDescription>
            Showing all token history for MR # {patient.mrn} - {patient.name}.
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-4">
            <div className="md:col-span-1 space-y-4">
                <div className="p-4 border rounded-lg bg-background space-y-2">
                    <h4 className="font-bold text-lg mb-2 border-b pb-1">Patient Details</h4>
                    <InfoRow label="Name" value={patient.name} />
                    <InfoRow label="Age / Gender" value={`${patient.age} / ${patient.gender}`} />
                    <InfoRow label="Address" value={patient.address} />
                    <InfoRow label="Mobile" value={patient.mobile} />
                    <InfoRow label="CNIC" value={patient.cnic} />
                </div>
            </div>

            <div className="md:col-span-2">
                <h4 className="font-bold text-lg mb-2">Visit History</h4>
                <ScrollArea className="h-96">
                    <Accordion type="single" collapsible className="w-full">
                        {tokens.map(token => (
                            <AccordionItem value={token.id} key={token.id}>
                                <AccordionTrigger>
                                    <div className="flex justify-between w-full pr-4">
                                        <span>Token #{token.tokenNo} - {format(new Date(token.date), 'PPP')}</span>
                                        <span className="text-muted-foreground text-sm">{getDoctorName(token.doctorId)}</span>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent>
                                    <div className="p-4 border rounded-lg bg-accent space-y-2">
                                        <InfoRow label="Date & Time" value={format(new Date(token.date), 'PPP p')} />
                                        <h5 className="font-semibold text-base mt-3 pt-2 border-t">Vitals</h5>
                                        <InfoRow label="Blood Pressure" value={token.bp} />
                                        <InfoRow label="Pulse" value={`${token.pulse} /min`} />
                                        <InfoRow label="Temperature" value={`${token.temp} °F`} />
                                        <InfoRow label="Height/Weight" value={token.heightWeight} />
                                        <InfoRow label="SPO2" value={`${token.spo2} %`} />
                                        <InfoRow label="RBS" value={`${token.rbs} mg/dL`} />
                                        <InfoRow label="Hb" value={`${token.hb} g/dL`} />
                                        <InfoRow label="Uric Acid" value={`${token.uricAcid} mg/dL`} />
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </ScrollArea>
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
