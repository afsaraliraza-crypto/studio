
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import MakePrescription from '@/components/make-prescription';

export default function MakePrescriptionPage() {
  return (
    <Card className="shadow-lg rounded-xl">
      <CardHeader>
        <CardTitle>New Prescription</CardTitle>
      </CardHeader>
      <CardContent>
        <MakePrescription />
      </CardContent>
    </Card>
  );
}
