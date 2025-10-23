'use client';

import { useState, useMemo } from 'react';
import { useAppContext } from '@/context/app-context';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { ChevronsUpDown, PlusCircle } from 'lucide-react';
import type { Product } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

interface PrescriptionItem {
  product: Product;
  quantity: number;
}

export default function MakePrescription() {
  const { products: allProducts, updateStock } = useAppContext();
  const [prescriptionItems, setPrescriptionItems] = useState<PrescriptionItem[]>([]);
  const [open, setOpen] = useState(false);
  const { toast } = useToast();

  const availableProducts = useMemo(() => 
    allProducts.filter(p => p.stock > 0 && !prescriptionItems.some(item => item.product.id === p.id)),
    [allProducts, prescriptionItems]
  );
  
  const handleSelectProduct = (product: Product) => {
    if (product.stock > 0) {
      setPrescriptionItems([...prescriptionItems, { product, quantity: 1 }]);
    }
    setOpen(false);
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
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4">
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button variant="outline" role="combobox" aria-expanded={open} className="w-full sm:w-[300px] justify-between">
              { 'Select a product...' }
              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-[300px] p-0">
            <Command>
              <CommandInput placeholder="Search product..." />
              <CommandList>
                <CommandEmpty>No product found.</CommandEmpty>
                <CommandGroup>
                  {availableProducts.map(product => (
                    <CommandItem
                      key={product.id}
                      onSelect={() => handleSelectProduct(product)}
                      value={product.productName}
                    >
                      {product.productName} ({product.stock} available)
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      </div>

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
                  No products added to the prescription yet.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      
      <div className="flex flex-col sm:flex-row justify-end items-center gap-4 pt-4 border-t">
        <Button size="lg" onClick={handleFinalizePrescription} disabled={prescriptionItems.length === 0}>
          <PlusCircle className="mr-2 h-5 w-5" />
          Finalize Prescription
        </Button>
      </div>
    </div>
  );
}
