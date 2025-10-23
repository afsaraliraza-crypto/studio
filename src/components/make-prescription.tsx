'use client';

import { useState, useMemo } from 'react';
import { useAppContext } from '@/context/app-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { ChevronsUpDown, PlusCircle, Trash2, BrainCircuit } from 'lucide-react';
import type { Product } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import DosageSuggestionDialog from './dosage-suggestion-dialog';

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

  const handleQuantityChange = (productId: string, quantity: number) => {
    const product = allProducts.find(p => p.id === productId);
    if (product && quantity > product.stock) {
      toast({
        title: 'Stock limit exceeded',
        description: `Only ${product.stock} units of ${product.productName} are available.`,
        variant: 'destructive',
      });
      quantity = product.stock;
    }
    if (quantity < 1) {
      quantity = 1;
    }
    setPrescriptionItems(
      prescriptionItems.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setPrescriptionItems(prescriptionItems.filter(item => item.product.id !== productId));
  };

  const total = useMemo(() =>
    prescriptionItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [prescriptionItems]
  );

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
      description: `Total: $${total.toFixed(2)}. Stock has been updated.`,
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
              <TableHead className="w-[100px]">Quantity</TableHead>
              <TableHead className="text-right">Price</TableHead>
              <TableHead className="text-right">Subtotal</TableHead>
              <TableHead className="text-right w-[160px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {prescriptionItems.length > 0 ? (
              prescriptionItems.map(item => (
                <TableRow key={item.product.id}>
                  <TableCell className="font-medium">{item.product.productName}</TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      value={item.quantity}
                      onChange={e => handleQuantityChange(item.product.id, parseInt(e.target.value))}
                      min="1"
                      max={item.product.stock}
                      className="w-20 h-9"
                    />
                  </TableCell>
                  <TableCell className="text-right">${item.product.price.toFixed(2)}</TableCell>
                  <TableCell className="text-right">${(item.product.price * item.quantity).toFixed(2)}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <DosageSuggestionDialog productName={item.product.productName} />
                      <Button variant="ghost" size="icon" onClick={() => handleRemoveItem(item.product.id)} className="text-destructive hover:text-destructive">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center">
                  No products added to the prescription yet.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-4 border-t">
        <div className="text-2xl font-bold">
          Total: <span className="text-primary">${total.toFixed(2)}</span>
        </div>
        <Button size="lg" onClick={handleFinalizePrescription} disabled={prescriptionItems.length === 0}>
          <PlusCircle className="mr-2 h-5 w-5" />
          Finalize Prescription
        </Button>
      </div>
    </div>
  );
}
