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
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppContextProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [showZeroStock, setShowZeroStock] = useState<boolean>(true);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    try {
      const storedProducts = localStorage.getItem('products');
      if (storedProducts) {
        setProducts(JSON.parse(storedProducts));
      } else {
        // First time load, populate with sample data
        setProducts(sampleProducts);
        localStorage.setItem('products', JSON.stringify(sampleProducts));
      }

      const storedShowZeroStock = localStorage.getItem('showZeroStock');
      if (storedShowZeroStock) {
        setShowZeroStock(JSON.parse(storedShowZeroStock));
      }
    } catch (error) {
      console.error("Failed to access localStorage", error);
      // Fallback to sample data if localStorage is unavailable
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
        p.id === productId ? { ...p, stock: p.stock - quantity } : p
      )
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
    updateStock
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
