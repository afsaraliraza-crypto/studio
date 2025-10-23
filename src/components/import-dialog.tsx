
'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { useToast } from '@/hooks/use-toast';
import { useAppContext } from '@/context/app-context';
import * as XLSX from 'xlsx';
import type { Product } from '@/lib/types';
import { FileUp, Loader2 } from 'lucide-react';

interface ImportDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export default function ImportDialog({ isOpen, onOpenChange }: ImportDialogProps) {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const { importProducts } = useAppContext();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFile(e.target.files[0]);
      setError(null);
    }
  };

  const handleImport = async () => {
    if (!file) {
      setError('Please select a file to import.');
      return;
    }
    setLoading(true);
    setError(null);

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const json = XLSX.utils.sheet_to_json(worksheet, {
            header: ["id", "productName", "genericName", "category", "packSize", "stock", "price"],
            range: 1, // Skip header row
        }) as any[];
        
        const newProducts: Product[] = json.map((row: any, index: number) => ({
            id: String(row.id || index + 1),
            productName: String(row.productName || ''),
            genericName: String(row.genericName || ''),
            category: String(row.category || ''),
            packSize: String(row.packSize || ''),
            stock: Number(row.stock || 0),
            price: Number(row.price || 0)
        }));

        importProducts(newProducts);

        toast({
          title: 'Import Successful',
          description: `${newProducts.length} products have been imported.`,
          className: 'bg-secondary text-secondary-foreground'
        });
        onOpenChange(false);
      } catch (err) {
        console.error(err);
        setError('Failed to parse the file. Please ensure it is a valid Excel file with the correct format.');
      } finally {
        setLoading(false);
      }
    };
    reader.onerror = () => {
        setError('Failed to read the file.');
        setLoading(false);
    }
    reader.readAsArrayBuffer(file);
  };
  
  const resetState = (isOpen: boolean) => {
    if(!isOpen) {
        setFile(null);
        setError(null);
        setLoading(false);
    }
    onOpenChange(isOpen);
  }

  return (
    <Dialog open={isOpen} onOpenChange={resetState}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Import Products from File</DialogTitle>
          <DialogDescription>
            Select an Excel (.xlsx, .xls) or CSV (.csv) file to import. The file should have columns: Sr #, Product Name, Generic Name, Category, Pack Size, Stock, Price.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label htmlFor="file">Excel or CSV File</Label>
            <Input id="file" type="file" onChange={handleFileChange} accept=".xlsx, .xls, .csv" />
          </div>
          <Button onClick={handleImport} disabled={loading}>
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <FileUp className="mr-2 h-4 w-4" />}
            Import Products
          </Button>
        </div>
        {error && (
            <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}
      </DialogContent>
    </Dialog>
  );
}
