'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { Product } from '@/lib/types';
import { sampleProducts } from '@/lib/sample-data';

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
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppContextProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [showZeroStock, setShowZeroStock] = useState<boolean>(true);
  const [settingsPassword, setSettingsPassword] = useState<string>('0000');
  const [isSettingsAuthenticated, setSettingsAuthenticated] = useState<boolean>(false);
  const [opdSettingsPassword, setOpdSettingsPassword] = useState<string>('0000');
  const [isOpdSettingsAuthenticated, setOpdSettingsAuthenticated] = useState<boolean>(false);
  const [isInitialized, setIsInitialized] = useState(false);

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
      } catch (error) {
        console.error("Failed to save products to localStorage", error);
      }
    }
  }, [products, isInitialized]);

  useEffect(() => {
    if (isInitialized) {
      try {
        localStorage.setItem('showZeroStock', JSON.stringify(showZeroStock));
      } catch (error) {
        console.error("Failed to save showZeroStock to localStorage", error);
      }
    }
  }, [showZeroStock, isInitialized]);

  useEffect(() => {
    if (isInitialized) {
        try {
            localStorage.setItem('settingsPassword', JSON.stringify(settingsPassword));
        } catch (error) {
            console.error("Failed to save settingsPassword to localStorage", error);
        }
    }
  }, [settingsPassword, isInitialized]);

  useEffect(() => {
    if (isInitialized) {
        try {
            localStorage.setItem('opdSettingsPassword', JSON.stringify(opdSettingsPassword));
        } catch (error) {
            console.error("Failed to save opdSettingsPassword to localStorage", error);
        }
    }
    }, [opdSettingsPassword, isInitialized]);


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
        // If a product was previously 'short-expiry' but is not in the current selection, clear its status
        if (p.status === 'short-expiry' && !productIds.includes(p.id)) {
            const newProd = {...p};
            delete newProd.status;
            return newProd;
        }
        return p;
      })
    );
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
    setOpdSettingsAuthenticated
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
