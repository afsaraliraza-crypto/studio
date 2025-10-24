'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { useAppContext } from '@/context/app-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Ticket, Calendar, Clock } from 'lucide-react';
import { format } from 'date-fns';

export default function OpdDashboardPage() {
  const { patients, tokens } = useAppContext();

  const dashboardStats = useMemo(() => {
    const today = format(new Date(), 'yyyy-MM-dd');
    const todayTokens = tokens.filter(t => format(new Date(t.date), 'yyyy-MM-dd') === today);

    const sortedTodayTokens = [...todayTokens].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    
    const firstTokenTime = sortedTodayTokens.length > 0 ? format(new Date(sortedTodayTokens[0].date), 'p') : 'N/A';

    return {
      totalRegisteredPatients: patients.length,
      totalTodayPatients: todayTokens.length,
      todayDate: format(new Date(), 'PPP'),
      firstTokenTime,
    };
  }, [patients, tokens]);

  return (
    <main className="min-h-screen bg-background p-4 sm:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <Button asChild variant="outline">
            <Link href="/"> &larr; Back to Home</Link>
          </Button>
          <h1 className="text-3xl font-bold text-foreground mt-4">OPD Dashboard</h1>
          <p className="text-muted-foreground">Real-time statistics for the Outpatient Department.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Registered Patients</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{dashboardStats.totalRegisteredPatients}</div>
              <p className="text-xs text-muted-foreground">Total patients in the system</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Today's Patients</CardTitle>
              <Ticket className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{dashboardStats.totalTodayPatients}</div>
              <p className="text-xs text-muted-foreground">Tokens generated today</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">First Token Time</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{dashboardStats.firstTokenTime}</div>
              <p className="text-xs text-muted-foreground">Time of the first token today</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Today's Date</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{dashboardStats.todayDate}</div>
              <p className="text-xs text-muted-foreground">Current date</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
