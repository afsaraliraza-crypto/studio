
'use client';

import React from 'react';
import type { Token, Patient, Doctor } from '@/lib/types';
import { format } from 'date-fns';

interface TokenReceiptProps {
  token: Token | null;
  patient: Patient | undefined;
  doctor: Doctor | undefined;
}

const TokenReceipt = React.forwardRef<HTMLDivElement, TokenReceiptProps>(({ token, patient, doctor }, ref) => {
  if (!token || !patient || !doctor) {
    return null;
  }

  const receiptStyle: React.CSSProperties = {
    width: '302px', // 80mm
    fontFamily: '"Courier New", Courier, monospace',
    fontSize: '12px',
    color: '#000',
    padding: '10px',
    background: '#fff'
  };

  const headerStyle: React.CSSProperties = {
    textAlign: 'center',
    marginBottom: '10px',
  };

  const hrStyle: React.CSSProperties = {
    border: 0,
    borderTop: '1px dashed #000',
    margin: '10px 0',
  };

  const tableStyle: React.CSSProperties = {
    width: '100%',
    borderCollapse: 'collapse',
  };
  
  const vitalsTableStyle: React.CSSProperties = {
    width: '100%',
    borderCollapse: 'collapse',
    border: '1px solid #000',
    marginTop: '15px'
  }
  
  const vitalsTdStyle: React.CSSProperties = {
    border: '1px solid #000',
    padding: '4px',
    height: '24px'
  }

  const tdStyle: React.CSSProperties = {
    padding: '2px 0',
  };

  const tdRight: React.CSSProperties = {
    ...tdStyle,
    textAlign: 'right',
  };

  return (
    <div style={receiptStyle} ref={ref}>
      <div style={headerStyle}>
        <h2 style={{ margin: 0, fontSize: '16px', fontWeight: 'bold' }}>REHMAT MEDICAL CENTER</h2>
        <p style={{ margin: '2px 0' }}>383 JB TOBA TEK SINGH</p>
        <p style={{ margin: '2px 0' }}>rmc383tts@gmail.com</p>
        <p style={{ margin: 0 }}>+92 300 0462383</p>
      </div>

      <hr style={hrStyle} />
      
      <div style={{ textAlign: 'center', marginBottom: '10px' }}>
        <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 'bold' }}>TOKEN NO {token.tokenNo}</h3>
      </div>
      
      <hr style={hrStyle} />
      
      <table style={tableStyle}>
        <tbody>
          <tr>
            <td style={tdStyle}>Date & Time</td>
            <td style={tdRight}>{format(new Date(token.date), 'dd/MM/yy hh:mm a')}</td>
          </tr>
          <tr>
            <td style={{...tdStyle, fontSize: '14px', fontWeight: 'bold'}}>MR #</td>
            <td style={{ ...tdRight, fontSize: '14px', fontWeight: 'bold' }}>{patient.mrn}</td>
          </tr>
          <tr>
            <td style={tdStyle}>Patient Name</td>
            <td style={tdRight}>{patient.name}</td>
          </tr>
          <tr>
            <td style={tdStyle}>Age/Gender</td>
            <td style={tdRight}>{patient.age}/{patient.gender.charAt(0)}</td>
          </tr>
        </tbody>
      </table>

      <hr style={hrStyle} />

      <table style={tableStyle}>
        <tbody>
          <tr>
            <td style={tdStyle}><strong>Doctor</strong></td>
            <td style={tdRight}><strong>{doctor.name}</strong></td>
          </tr>
          <tr>
            <td style={tdStyle}></td>
            <td style={tdRight}>{doctor.specialty}</td>
          </tr>
        </tbody>
      </table>
      
      <hr style={hrStyle} />

      <table style={vitalsTableStyle}>
        <tbody>
            <tr>
                <td style={{...vitalsTdStyle, width: '40%'}}>BLOOD PRESSURE</td>
                <td style={vitalsTdStyle}>{token.bp || ''}</td>
            </tr>
            <tr>
                <td style={vitalsTdStyle}>PULSE</td>
                <td style={vitalsTdStyle}>{token.pulse || ''}</td>
            </tr>
            <tr>
                <td style={vitalsTdStyle}>TEMPERATURE</td>
                <td style={vitalsTdStyle}>{token.temp || ''}</td>
            </tr>
            <tr>
                <td style={vitalsTdStyle}>HEIGHT/WEIGHT</td>
                <td style={vitalsTdStyle}>{token.heightWeight || ''}</td>
            </tr>
            <tr>
                <td style={vitalsTdStyle}>SPO2</td>
                <td style={vitalsTdStyle}>{token.spo2 || ''}</td>
            </tr>
            <tr>
                <td style={vitalsTdStyle}>RBS</td>
                <td style={vitalsTdStyle}>{token.rbs || ''}</td>
            </tr>
            <tr>
                <td style={vitalsTdStyle}>Hb</td>
                <td style={vitalsTdStyle}>{token.hb || ''}</td>
            </tr>
            <tr>
                <td style={vitalsTdStyle}>URIC ACID</td>
                <td style={vitalsTdStyle}>{token.uricAcid || ''}</td>
            </tr>
        </tbody>
      </table>

      <div style={{ marginTop: '20px', textAlign: 'center', fontSize: '10px' }}>
        <p style={{ margin: 0 }}>*** This is a computer generated slip ***</p>
        <p style={{ margin: 0 }}>Thank you for visiting Rehmat Medical Center</p>
      </div>
    </div>
  );
});

TokenReceipt.displayName = 'TokenReceipt';
export default TokenReceipt;
