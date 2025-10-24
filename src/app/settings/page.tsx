
'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Settings from '@/components/settings';
import { useAppContext } from '@/context/app-context';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function SettingsPage() {
    const { isSettingsAuthenticated } = useAppContext();
    const router = useRouter();

    useEffect(() => {
        if (!isSettingsAuthenticated) {
            router.push('/');
        }
    }, [isSettingsAuthenticated, router]);

    if (!isSettingsAuthenticated) {
        return null;
    }

    return (
        <Card className="shadow-lg rounded-xl">
            <CardHeader>
                <CardTitle>Application Settings</CardTitle>
            </CardHeader>
            <CardContent>
                <Settings />
            </CardContent>
        </Card>
    );
}
