
'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import type { Patient, Token, Doctor } from '@/lib/types';
import { format } from 'date-fns';

interface PatientHistoryDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  historyData: {
    patient: Patient;
    token: Token;
    doctor: Doctor;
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

  const { patient, token, doctor } = historyData;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Patient Token History</DialogTitle>
          <DialogDescription>
            Showing latest token information for MR # {patient.mrn}.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
            <div className="p-4 border rounded-lg bg-background space-y-2">
                <h4 className="font-bold text-lg mb-2 border-b pb-1">Patient Details</h4>
                <InfoRow label="Name" value={patient.name} />
                <InfoRow label="Age / Gender" value={`${patient.age} / ${patient.gender}`} />
                <InfoRow label="Address" value={patient.address} />
                <InfoRow label="Mobile" value={patient.mobile} />
                <InfoRow label="CNIC" value={patient.cnic} />
            </div>

            <div className="p-4 border rounded-lg bg-background space-y-2">
                <h4 className="font-bold text-lg mb-2 border-b pb-1">Last Visit Details</h4>
                <InfoRow label="Token #" value={token.tokenNo} />
                <InfoRow label="Date & Time" value={format(new Date(token.date), 'PPP p')} />
                <InfoRow label="Doctor" value={`${doctor.name} (${doctor.specialty})`} />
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
        </div>
      </DialogContent>
    </Dialog>
  );
}

