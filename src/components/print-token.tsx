'use client';
import React, { useRef } from 'react';
import ReactToPrint from 'react-to-print';
import TokenReceipt from '@/components/token-receipt';
import { Button } from '@/components/ui/button';
import { Printer } from 'lucide-react';
import type { Doctor, Patient, Token } from '@/lib/types';

interface PrintTokenProps {
  token: Token;
  patient: Patient | undefined;
  doctor: Doctor | undefined;
}

export default function PrintToken({ token, patient, doctor }: PrintTokenProps) {
  const componentRef = useRef(null);

  return (
    <>
      <ReactToPrint
        trigger={() => (
          <Button variant="ghost" size="icon">
            <Printer className="h-4 w-4" />
          </Button>
        )}
        content={() => componentRef.current}
      />
      <div style={{ display: 'none' }}>
        <TokenReceipt ref={componentRef} token={token} patient={patient} doctor={doctor} />
      </div>
    </>
  );
}
