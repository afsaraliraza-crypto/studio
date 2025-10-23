'use client';

import { useState, useMemo } from 'react';
import { useAppContext } from '@/context/app-context';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { PlusCircle, Search, Trash2 } from 'lucide-react';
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

  const handleRemoveProduct = (productId: string) => {
    setPrescriptionItems(prescriptionItems.filter(item => item.product.id !== productId));
  };

  const handleQuantityChange = (productId: string, newQuantity: number) => {
    const item = prescriptionItems.find(i => i.product.id === productId);
    if (!item) return;

    if (newQuantity > 0 && newQuantity <= item.product.stock) {
      setPrescriptionItems(
        prescriptionItems.map(i =>
          i.product.id === productId ? { ...i, quantity: newQuantity } : i
        )
      );
    }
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
                  className="flex justify-between items-center"
                >
                  <div className="flex items-baseline">
                    <div className="font-medium">{product.productName}</div>
                    <div className="text-sm text-muted-foreground ml-2">{product.genericName}</div>
                  </div>
                  <div className="text-sm text-gray-500">
                    Stock: <span className='font-semibold'>{product.stock}</span>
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
                          <TableHead className="w-[50px] text-right">Action</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {prescriptionItems.length > 0 ? (
                        prescriptionItems.map(item => (
                            <TableRow key={item.product.id}>
                              <TableCell>
                                <div className="font-medium">{item.product.productName}</div>
                                <div className="text-sm text-muted-foreground">{item.product.genericName}</div>
                                <div className="flex items-center gap-2 mt-2">
                                  <Button variant="outline" size="icon" className="h-6 w-6" onClick={() => handleQuantityChange(item.product.id, item.quantity - 1)} disabled={item.quantity <= 1}>-</Button>
                                  <span className="font-bold text-blue-800 w-4 text-center">{item.quantity}</span>
                                  <Button variant="outline" size="icon" className="h-6 w-6" onClick={() => handleQuantityChange(item.product.id, item.quantity + 1)} disabled={item.quantity >= item.product.stock}>+</Button>
                                </div>
                              </TableCell>
                              <TableCell className="text-right">
                                <Button variant="ghost" size="icon" onClick={() => handleRemoveProduct(item.product.id)} className="text-destructive hover:text-destructive">
                                  <Trash2 className="h-4 w-4"/>
                                </Button>
                              </TableCell>
                            </TableRow>
                        ))
                        ) : (
                        <TableRow>
                            <TableCell colSpan={2} className="h-24 text-center">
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
