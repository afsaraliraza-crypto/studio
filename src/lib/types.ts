export interface Product {
  id: string;
  productName: string;
  genericName: string;
  category: string;
  packSize: string;
  stock: number;
  price: number;
  status?: 'short-expiry';
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
}

export interface Address {
  id: string;
  location: string;
}

export interface Patient {
  id: string;
  mrn: string;
  name: string;
  gender: 'Male' | 'Female' | 'Other';
  age: number;
  address: string;
  mobile: string;
  cnic: string;
}

export interface Token {
  id: string;
  date: string; // Should be an ISO string
  tokenNo: number;
  doctorId: string;
  patientId: string;
  bp: string;
  pulse: string;
  temp: number;
  heightWeight: string;
  spo2: number;
  rbs: number;
  hb: number;
  uricAcid: number;
}
