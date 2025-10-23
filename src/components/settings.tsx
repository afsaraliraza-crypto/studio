'use client';

import { useAppContext } from '@/context/app-context';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';
import { Upload, Trash2 } from 'lucide-react';

export default function Settings() {
  const { showZeroStock, setShowZeroStock, importSampleData, deleteDatabase } = useAppContext();
  const { toast } = useToast();

  const handleImport = () => {
    importSampleData();
    toast({
      title: 'Data Imported',
      description: 'Sample product data has been loaded.',
      variant: 'default',
      className: 'bg-secondary text-secondary-foreground'
    });
  };

  const handleDelete = () => {
    deleteDatabase();
    toast({
      title: 'Database Deleted',
      description: 'All product data has been removed.',
      variant: 'destructive',
    });
  };

  return (
    <div className="space-y-8 max-w-2xl">
      <div className="p-6 border rounded-lg shadow-sm bg-card">
        <h3 className="text-lg font-semibold mb-4">Display Settings</h3>
        <div className="flex items-center justify-between">
          <Label htmlFor="show-zero-stock" className="text-base">
            Show items with zero stock
          </Label>
          <Switch
            id="show-zero-stock"
            checked={showZeroStock}
            onCheckedChange={setShowZeroStock}
          />
        </div>
      </div>
      
      <div className="p-6 border rounded-lg shadow-sm bg-card">
        <h3 className="text-lg font-semibold mb-4">Database Management</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-muted-foreground">Import data from a file (loads sample data).</p>
            <Button onClick={handleImport}>
              <Upload className="mr-2 h-4 w-4" />
              Import Data
            </Button>
          </div>
          <div className="flex items-center justify-between">
            <p className="text-muted-foreground">Permanently delete the entire database.</p>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive">
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete Database
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete all
                    product data from your browser's storage.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90">
                    Yes, delete it
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </div>
    </div>
  );
}
