
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText } from 'lucide-react';

export default function ReportsPage() {
  return (
    <>
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mt-4">OPD Reports</h1>
        <p className="text-muted-foreground">View and generate reports for the OPD.</p>
      </header>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <FileText className="mr-2 h-5 w-5" />
            Coming Soon
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p>The reports feature is currently under development. Check back soon for updates!</p>
        </CardContent>
      </Card>
    </>
  );
}
