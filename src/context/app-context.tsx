'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { Product, Doctor, Address, Patient, Token } from '@/lib/types';
import { sampleProducts } from '@/lib/sample-data';
import { format } from 'date-fns';

interface AppContextType {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  showZeroStock: boolean;
  setShowZeroStock: React.Dispatch<React.SetStateAction<boolean>>;
  importSampleData: () => void;
  importProducts: (newProducts: Product[]) => void;
  deleteDatabase: () => void;
  updateStock: (productId: string, quantity: number) => void;
  updateProductStatus: (productIds: string[], status: 'short-expiry' | undefined) => void;
  settingsPassword: string;
  setSettingsPassword: React.Dispatch<React.SetStateAction<string>>;
  isSettingsAuthenticated: boolean;
  setSettingsAuthenticated: React.Dispatch<React.SetStateAction<boolean>>;
  opdSettingsPassword: string;
  setOpdSettingsPassword: React.Dispatch<React.SetStateAction<string>>;
  isOpdSettingsAuthenticated: boolean;
  setOpdSettingsAuthenticated: React.Dispatch<React.SetStateAction<boolean>>;
  doctors: Doctor[];
  addDoctor: (doctor: Omit<Doctor, 'id'>) => void;
  addresses: Address[];
  addAddress: (address: Omit<Address, 'id'>) => void;
  patients: Patient[];
  addPatient: (patient: Omit<Patient, 'id' | 'mrn'>) => void;
  updatePatient: (id: string, patient: Omit<Patient, 'id'>) => void;
  getNextMrn: () => string;
  tokens: Token[];
  addToken: (token: Omit<Token, 'id' | 'tokenNo' | 'date'>) => void;
  updateToken: (id: string, token: Omit<Token, 'id'>) => void;
  getNextTokenNo: (doctorId: string) => number;
  deleteOpdData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppContextProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [showZeroStock, setShowZeroStock] = useState<boolean>(true);
  const [settingsPassword, setSettingsPassword] = useState<string>('0000');
  const [isSettingsAuthenticated, setSettingsAuthenticated] = useState<boolean>(false);
  const [opdSettingsPassword, setOpdSettingsPassword] = useState<string>('0000');
  const [isOpdSettingsAuthenticated, setOpdSettingsAuthenticated] = useState<boolean>(false);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [tokens, setTokens] = useState<Token[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  const getNextMrn = (currentPatients: Patient[] = patients): string => {
    const patientsWithMrn = currentPatients.filter(p => p.mrn && p.mrn.startsWith('RMC-'));
    
    let lastMrnNumber = 0;
    if (patientsWithMrn.length > 0) {
        lastMrnNumber = patientsWithMrn.reduce((maxMrn, p) => {
            const currentMrn = parseInt(p.mrn.split('-')[1], 10);
            return currentMrn > maxMrn ? currentMrn : maxMrn;
        }, 0);
    }
    
    const nextMrnNumber = lastMrnNumber + 1;
    return `RMC-${String(nextMrnNumber).padStart(3, '0')}`;
  };

  const getNextTokenNo = (doctorId: string, currentTokens: Token[] = tokens): number => {
    if (!doctorId) return 0;
    const today = format(new Date(), 'yyyy-MM-dd');
    const todayDoctorTokens = currentTokens.filter(t => 
      format(new Date(t.date), 'yyyy-MM-dd') === today && t.doctorId === doctorId
    );
    return todayDoctorTokens.length + 1;
  };

  useEffect(() => {
    try {
      const storedProducts = localStorage.getItem('products');
      if (storedProducts) {
        setProducts(JSON.parse(storedProducts));
      } else {
        setProducts(sampleProducts);
        localStorage.setItem('products', JSON.stringify(sampleProducts));
      }

      const storedShowZeroStock = localStorage.getItem('showZeroStock');
      if (storedShowZeroStock) {
        setShowZeroStock(JSON.parse(storedShowZeroStock));
      }
      
      const storedPassword = localStorage.getItem('settingsPassword');
      if (storedPassword) {
        setSettingsPassword(JSON.parse(storedPassword));
      } else {
        localStorage.setItem('settingsPassword', JSON.stringify('0000'));
      }
      
      const storedOpdPassword = localStorage.getItem('opdSettingsPassword');
      if (storedOpdPassword) {
        setOpdSettingsPassword(JSON.parse(storedOpdPassword));
      } else {
        localStorage.setItem('opdSettingsPassword', JSON.stringify('0000'));
      }
      
      const storedDoctors = localStorage.getItem('doctors');
      if (storedDoctors) {
        setDoctors(JSON.parse(storedDoctors));
      }
      
      const storedAddresses = localStorage.getItem('addresses');
      if (storedAddresses) {
        setAddresses(JSON.parse(storedAddresses));
      }

      const storedPatients = localStorage.getItem('patients');
      if (storedPatients) {
        let parsedPatients: Patient[] = JSON.parse(storedPatients);
        let nextMrnNumber = 1;
        
        const updatedPatients = parsedPatients.map(p => {
          if (!p.mrn) {
            const mrn = `RMC-${String(nextMrnNumber).padStart(3, '0')}`;
            nextMrnNumber++;
            return { ...p, mrn };
          }
          const currentMrnNum = parseInt(p.mrn.split('-')[1], 10);
          if (currentMrnNum >= nextMrnNumber) {
            nextMrnNumber = currentMrnNum + 1;
          }
          return p;
        });
        setPatients(updatedPatients);
      }
      
      const storedTokens = localStorage.getItem('tokens');
      if (storedTokens) {
        setTokens(JSON.parse(storedTokens));
      }

    } catch (error) {
      console.error("Failed to access localStorage", error);
      setProducts(sampleProducts);
    }
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (isInitialized) {
      try {
        localStorage.setItem('products', JSON.stringify(products));
        localStorage.setItem('showZeroStock', JSON.stringify(showZeroStock));
        localStorage.setItem('settingsPassword', JSON.stringify(settingsPassword));
        localStorage.setItem('opdSettingsPassword', JSON.stringify(opdSettingsPassword));
        localStorage.setItem('doctors', JSON.stringify(doctors));
        localStorage.setItem('addresses', JSON.stringify(addresses));
        localStorage.setItem('patients', JSON.stringify(patients));
        localStorage.setItem('tokens', JSON.stringify(tokens));
      } catch (error) {
        console.error("Failed to save to localStorage", error);
      }
    }
  }, [products, showZeroStock, settingsPassword, opdSettingsPassword, doctors, addresses, patients, tokens, isInitialized]);


  const importSampleData = () => {
    setProducts(sampleProducts);
  };
  
  const importProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
  };

  const deleteDatabase = () => {
    setProducts([]);
  };

  const updateStock = (productId: string, quantity: number) => {
    setProducts(prevProducts => 
      prevProducts.map(p => 
        p.id === productId ? { ...p, stock: Math.max(0, p.stock - quantity) } : p
      )
    );
  };

  const updateProductStatus = (productIds: string[], status: 'short-expiry' | undefined) => {
    setProducts(prevProducts =>
      prevProducts.map(p => {
        if (productIds.includes(p.id)) {
            return { ...p, status: status };
        }
        if (p.status === 'short-expiry' && !productIds.includes(p.id)) {
            const newProd = {...p};
            delete newProd.status;
            return newProd;
        }
        return p;
      })
    );
  };

  const addDoctor = (doctor: Omit<Doctor, 'id'>) => {
    setDoctors(prev => [...prev, { ...doctor, id: String(Date.now()) }]);
  };
  
  const addAddress = (address: Omit<Address, 'id'>) => {
    setAddresses(prev => [...prev, { ...address, id: String(Date.now()) }]);
  };

  const addPatient = (patient: Omit<Patient, 'id' | 'mrn'>) => {
    setPatients(prev => {
        const newMrn = getNextMrn(prev);
        const newPatient = { ...patient, id: String(Date.now()), mrn: newMrn };
        return [...prev, newPatient];
    });
  };

  const updatePatient = (id: string, updatedPatient: Omit<Patient, 'id'>) => {
    setPatients(prev => prev.map(p => p.id === id ? { ...updatedPatient, id } : p));
  };
  
  const addToken = (token: Omit<Token, 'id' | 'tokenNo' | 'date'>) => {
    setTokens(prev => {
        const tokenNo = getNextTokenNo(token.doctorId, prev);
        const newToken = { ...token, id: String(Date.now()), tokenNo, date: new Date().toISOString() };
        return [...prev, newToken];
    });
  };
  
  const updateToken = (id: string, updatedToken: Omit<Token, 'id'>) => {
    setTokens(prev => prev.map(t => t.id === id ? { ...updatedToken, id } : t));
  };

  const deleteOpdData = () => {
    setDoctors([]);
    setAddresses([]);
    setPatients([]);
    setTokens([]);
  };


  const value = {
    products,
    setProducts,
    showZeroStock,
    setShowZeroStock,
    importSampleData,
    importProducts,
    deleteDatabase,
    updateStock,
    updateProductStatus,
    settingsPassword,
    setSettingsPassword,
    isSettingsAuthenticated,
    setSettingsAuthenticated,
    opdSettingsPassword,
    setOpdSettingsPassword,
    isOpdSettingsAuthenticated,
    setOpdSettingsAuthenticated,
    doctors,
    addDoctor,
    addresses,
    addAddress,
    patients,
    addPatient,
    updatePatient,
    getNextMrn: () => getNextMrn(),
    tokens,
    addToken,
    updateToken,
    getNextTokenNo: (doctorId: string) => getNextTokenNo(doctorId),
    deleteOpdData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppContextProvider');
  }
  return context;
}
