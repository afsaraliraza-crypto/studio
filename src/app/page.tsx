
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import ProductList from '@/components/product-list';

export default function ProductListPage() {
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
