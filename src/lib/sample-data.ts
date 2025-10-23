import type { Product } from './types';

export const sampleProducts: Product[] = [
  { id: '1', productName: 'Paracetamol 500mg', genericName: 'Paracetamol', category: 'Analgesic', packSize: '100 tabs', stock: 150, price: 5.50 },
  { id: '2', productName: 'Amoxicillin 250mg', genericName: 'Amoxicillin', category: 'Antibiotic', packSize: '100 caps', stock: 80, price: 12.75 },
  { id: '3', productName: 'Ibuprofen 200mg', genericName: 'Ibuprofen', category: 'NSAID', packSize: '100 tabs', stock: 200, price: 8.00 },
  { id: '4', productName: 'Loratadine 10mg', genericName: 'Loratadine', category: 'Antihistamine', packSize: '50 tabs', stock: 0, price: 15.20 },
  { id: '5', productName: 'Cetirizine 10mg', genericName: 'Cetirizine', category: 'Antihistamine', packSize: '50 tabs', stock: 120, price: 10.00 },
  { id: '6', productName: 'Metformin 500mg', genericName: 'Metformin', category: 'Antidiabetic', packSize: '100 tabs', stock: 60, price: 7.80 },
  { id: '7', productName: 'Amlodipine 5mg', genericName: 'Amlodipine', category: 'Antihypertensive', packSize: '100 tabs', stock: 95, price: 9.50 },
  { id: '8', productName: 'Simvastatin 20mg', genericName: 'Simvastatin', category: 'Statins', packSize: '30 tabs', stock: 0, price: 18.00 },
  { id: '9', productName: 'Omeprazole 20mg', genericName: 'Omeprazole', category: 'PPI', packSize: '30 caps', stock: 110, price: 22.30 },
  { id: '10', productName: 'Salbutamol Inhaler', genericName: 'Salbutamol', category: 'Bronchodilator', packSize: '1 inhaler', stock: 45, price: 25.00 },
  { id: '11', productName: 'Aspirin 75mg', genericName: 'Aspirin', category: 'NSAID', packSize: '100 tabs', stock: 300, price: 4.25, status: 'short-expiry' },
  { id: '12', productName: 'Warfarin 3mg', genericName: 'Warfarin', category: 'Anticoagulant', packSize: '50 tabs', stock: 25, price: 30.10 },
];
