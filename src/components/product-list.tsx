'use client';

import { useState, useMemo } from 'react';
import { useAppContext } from '@/context/app-context';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search } from 'lucide-react';
import { Button } from './ui/button';
import DosageSuggestionDialog from './dosage-suggestion-dialog';

export default function ProductList() {
  const { products, showZeroStock } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = useMemo(() => {
    return products
      .filter(product => showZeroStock || product.stock > 0)
      .filter(product =>
        product.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.genericName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
  }, [products, showZeroStock, searchTerm]);

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
            type="text"
            placeholder="Search by Product, Generic Name, or Category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-accent border-0 focus-visible:ring-primary"
            />
        </div>
      </div>
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px]">Sr #</TableHead>
              <TableHead>Product Name</TableHead>
              <TableHead>Generic Name</TableHead>
              <TableHead>Stock</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Pack Size</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>AI</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product, index) => (
                <TableRow key={product.id} className={product.status === 'short-expiry' ? 'bg-red-50 dark:bg-red-900/20' : ''}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell className="font-medium">{product.productName}</TableCell>
                  <TableCell>{product.genericName}</TableCell>
                  <TableCell>
                    {product.stock > 0 ? (
                      <Badge variant={product.stock < 20 ? 'destructive' : 'secondary'} className="bg-green-100 text-green-800">
                        {product.stock}
                      </Badge>
                    ) : (
                      <Badge variant="destructive">Out of Stock</Badge>
                    )}
                  </TableCell>
                  <TableCell>{product.category}</TableCell>
                  <TableCell>{product.packSize}</TableCell>
                  <TableCell>Rs. {product.price.toFixed(2)}</TableCell>
                  <TableCell>
                    {product.status === 'short-expiry' ? (
                        <Button
                            variant="destructive"
                            size="sm"
                            className="cursor-default bg-red-100 text-red-800 hover:bg-red-200"
                        >
                            Short Expiry
                        </Button>
                    ) : (
                        <Button
                            variant={product.stock > 0 ? 'secondary' : 'destructive'}
                            size="sm"
                            className={`cursor-default ${product.stock > 0 ? 'bg-green-100 text-green-800 hover:bg-green-200' : ''}`}
                        >
                            {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                        </Button>
                    )}
                  </TableCell>
                  <TableCell>
                    <DosageSuggestionDialog productName={product.productName} />
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={9} className="h-24 text-center">
                  No products found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
