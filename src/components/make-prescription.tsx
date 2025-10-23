'use client';

import { useState, useMemo } from 'react';
import { useAppContext } from '@/context/app-context';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { PlusCircle, Search } from 'lucide-react';
import type { Product } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface PrescriptionItem {
  product: Product;
  quantity: number;
}

export default function MakePrescription() {
  const { products: allProducts, updateStock } = useAppContext();
  const [prescriptionItems, setPrescriptionItems] = useState<PrescriptionItem[]>([]);
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');

  const availableProducts = useMemo(() => 
    allProducts.filter(p => 
        p.stock > 0 && 
        !prescriptionItems.some(item => item.product.id === p.id) &&
        (p.productName.toLowerCase().includes(searchTerm.toLowerCase()) || p.genericName.toLowerCase().includes(searchTerm.toLowerCase()))
    ),
    [allProducts, prescriptionItems, searchTerm]
  );
  
  const handleSelectProduct = (product: Product) => {
    if (product.stock > 0) {
      setPrescriptionItems([...prescriptionItems, { product, quantity: 1 }]);
    }
    setSearchTerm('');
  };

  const handleFinalizePrescription = () => {
    if (prescriptionItems.length === 0) {
      toast({ title: 'Prescription is empty', variant: 'destructive' });
      return;
    }
    
    prescriptionItems.forEach(item => {
      updateStock(item.product.id, item.quantity);
    });
    
    toast({
      title: 'Prescription Finalized',
      description: `Stock has been updated.`,
      variant: 'default',
      className: 'bg-secondary text-secondary-foreground'
    });
    setPrescriptionItems([]);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Search Products</h3>
        <Command className="rounded-lg border shadow-sm">
          <div className="flex items-center border-b px-3">
            <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
            <CommandInput 
              placeholder="Search by Product or Generic Name..."
              value={searchTerm}
              onValueChange={setSearchTerm}
              className="h-11"
            />
          </div>
          <CommandList>
            <CommandEmpty>
              {searchTerm ? 'No product found.' : 'Start typing to search for products.'}
            </CommandEmpty>
            <CommandGroup>
              {availableProducts.map(product => (
                <CommandItem
                  key={product.id}
                  onSelect={() => handleSelectProduct(product)}
                  value={`${product.productName} ${product.genericName}`}
                >
                  <div>
                    <div className="font-medium">{product.productName}</div>
                    <div className="text-sm text-muted-foreground">{product.genericName}</div>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </div>

      <div className="space-y-4">
        <Card>
            <CardHeader>
                <CardTitle>Prescription</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="border rounded-lg">
                    <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead>Product</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {prescriptionItems.length > 0 ? (
                        prescriptionItems.map(item => (
                            <TableRow key={item.product.id}>
                            <TableCell className="font-medium">{item.product.productName}</TableCell>
                            </TableRow>
                        ))
                        ) : (
                        <TableRow>
                            <TableCell colSpan={1} className="h-24 text-center">
                            No products added yet.
                            </TableCell>
                        </TableRow>
                        )}
                    </TableBody>
                    </Table>
                </div>
                
                <div className="flex justify-end items-center gap-4 pt-4 mt-4 border-t">
                    <Button size="lg" onClick={handleFinalizePrescription} disabled={prescriptionItems.length === 0}>
                    <PlusCircle className="mr-2 h-5 w-5" />
                    Finalize Prescription
                    </Button>
                </div>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
