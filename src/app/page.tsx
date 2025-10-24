
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppContext } from '@/context/app-context';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import ProductList from '@/components/product-list';

export default function ProductListPage() {
  const { isAdminView } = useAppContext();
  const router = useRouter();

  useEffect(() => {
    if (!isAdminView) {
      router.replace('/make-prescription');
    }
  }, [isAdminView, router]);

  if (!isAdminView) {
    return null; // or a loading indicator
  }
  
  return (
    <Card className="shadow-lg rounded-xl">
      <CardHeader>
        <CardTitle>Medicine Stock</CardTitle>
      </CardHeader>
      <CardContent>
        <ProductList />
      </CardContent>
    </Card>
  );
}
