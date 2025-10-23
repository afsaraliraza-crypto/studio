'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { BrainCircuit, Loader2 } from 'lucide-react';
import { getDosageSuggestion } from '@/app/actions';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

interface DosageSuggestionDialogProps {
  productName: string;
}

export default function DosageSuggestionDialog({ productName }: DosageSuggestionDialogProps) {
  const [open, setOpen] = useState(false);
  const [medicalRecords, setMedicalRecords] = useState('');
  const [suggestion, setSuggestion] = useState<{ dosage: string; reasoning: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!medicalRecords) {
      setError('Patient medical records cannot be empty.');
      return;
    }
    setError(null);
    setSuggestion(null);
    setLoading(true);
    try {
      const result = await getDosageSuggestion({ productName, medicalRecords });
      if (result) {
        setSuggestion(result);
      } else {
        setError('Failed to get a suggestion. The AI model might be unavailable.');
      }
    } catch (e) {
      setError('An error occurred while fetching the dosage suggestion.');
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const resetState = (isOpen: boolean) => {
    if(!isOpen) {
      setMedicalRecords('');
      setSuggestion(null);
      setError(null);
      setLoading(false);
    }
    setOpen(isOpen);
  }

  return (
    <Dialog open={open} onOpenChange={resetState}>
      <DialogTrigger asChild>
        <Button variant="outline" size="icon" className="text-primary hover:text-primary">
            <BrainCircuit className="h-4 w-4" />
            <span className="sr-only">AI Dosage Suggestion</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>AI-Powered Dosage Suggestion</DialogTitle>
          <DialogDescription>
            Get an AI-generated dosage suggestion for <strong>{productName}</strong>. This is not medical advice.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid w-full gap-1.5">
            <Label htmlFor="medical-records">Patient Medical Records</Label>
            <Textarea
              id="medical-records"
              placeholder="e.g., Age: 35, Weight: 70kg, Height: 175cm, History: hypertension..."
              value={medicalRecords}
              onChange={(e) => setMedicalRecords(e.target.value)}
            />
          </div>
          <Button onClick={handleSubmit} disabled={loading}>
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <BrainCircuit className="mr-2 h-4 w-4" />}
            Get Suggestion
          </Button>
        </div>
        {error && (
          <Alert variant="destructive">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        {suggestion && (
          <div className="space-y-4">
            <h4 className="font-semibold">Suggestion Result</h4>
            <div className='p-4 border rounded-lg bg-accent'>
                <p><strong>Dosage:</strong> {suggestion.dosage}</p>
                <p className="mt-2"><strong>Reasoning:</strong> {suggestion.reasoning}</p>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
