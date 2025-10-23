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
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Checkbox } from '@/components/ui/checkbox';
import { AlertTriangle, Check, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useAppContext } from '@/context/app-context';
import type { Product } from '@/lib/types';
import { ScrollArea } from './ui/scroll-area';

interface ShortExpiryDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export default function ShortExpiryDialog({ isOpen, onOpenChange }: ShortExpiryDialogProps) {
  const { products, updateProductStatus } = useAppContext();
  const [selectedProducts, setSelectedProducts] = useState<string[]>(
    products.filter(p => p.status === 'short-expiry').map(p => p.id)
  );
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const { toast } = useToast();

  const handleToggleProduct = (productId: string) => {
    setSelectedProducts(prev =>
      prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
    );
  };

  const handleSave = () => {
    setLoading(true);

    const productsToUpdate = products.map(p => p.id);
    const productsToClear = productsToUpdate.filter(id => !selectedProducts.includes(id));
    
    // Clear status for products that are no longer short expiry
    if (productsToClear.length > 0) {
        updateProductStatus(productsToClear, undefined);
    }
    
    // Set status for newly selected short expiry products
    if (selectedProducts.length > 0) {
        updateProductStatus(selectedProducts, 'short-expiry');
    }

    toast({
      title: 'Short Expiry Updated',
      description: 'Product statuses have been successfully updated.',
      className: 'bg-secondary text-secondary-foreground'
    });
    setLoading(false);
    onOpenChange(false);
  };
  
  const resetState = (open: boolean) => {
    if(!open) {
        setSearchTerm('');
        setLoading(false);
        // Re-sync selected products on close in case of cancellation
        setSelectedProducts(products.filter(p => p.status === 'short-expiry').map(p => p.id));
    }
    onOpenChange(open);
  }
  
  const filteredProducts = products.filter(product =>
    product.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.genericName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Dialog open={isOpen} onOpenChange={resetState}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Mark Products with Short Expiry</DialogTitle>
          <DialogDescription>
            Select the products that have a short expiry date. This will highlight them in the product list.
          </DialogDescription>
        </DialogHeader>
        <Command className="rounded-lg border shadow-sm">
            <CommandInput 
                placeholder="Search products..."
                value={searchTerm}
                onValueChange={setSearchTerm}
            />
            <ScrollArea className="h-64">
                <CommandList>
                    <CommandEmpty>No products found.</CommandEmpty>
                    <CommandGroup>
                    {filteredProducts.map(product => (
                        <CommandItem
                            key={product.id}
                            onSelect={() => handleToggleProduct(product.id)}
                            className="flex items-center justify-between"
                        >
                            <span>{product.productName} <span className="text-muted-foreground text-xs">{product.genericName}</span></span>
                            <Checkbox
                                checked={selectedProducts.includes(product.id)}
                                onCheckedChange={() => handleToggleProduct(product.id)}
                            />
                        </CommandItem>
                    ))}
                    </CommandGroup>
                </CommandList>
            </ScrollArea>
        </Command>
        <Button onClick={handleSave} disabled={loading}>
          {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Check className="mr-2 h-4 w-4" />}
          Save Changes
        </Button>
      </DialogContent>
    </Dialog>
  );
}
