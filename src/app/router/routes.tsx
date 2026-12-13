import type { ReactElement } from 'react';
import { LockScreen } from '@/features/lock';
import { OnboardingWizard } from '@/features/onboarding';
import { WalletList, WalletDetail, WizardShell } from '@/features/wallets';
import { RecordList, RecordForm, RecordDetail } from '@/features/records';
import { useAuthStore } from '@/features/auth';
import { Button, Dialog } from '@/ui';
import { DashboardPage } from '@/features/dashboard';
import { DataToolsPage } from '@/features/data-tools';
import { useState } from 'react';
import { DevGuard, DevLogin, DevDashboard } from '@/features/dev-mode';
import { NoticesPage } from '@/features/notices';
import { AIPage } from '@/features/ai';
import { SettingsPage } from '@/features/settings';
import { HelpPage } from '@/features/help';
import { ProfilePage } from '@/features/profile';


export const routes: { path: string; element: ReactElement }[] = [
  { path: '/',             element: <DashboardPage /> },
  { path: '/dashboard',    element: <DashboardPage /> },
  { path: '/wallets',      element: <WalletList /> },
  { path: '/wallets/new',  element: <WizardShell /> },
  { path: '/wallets/:id',  element: <WalletDetail /> },
  { path: '/records',      element: <RecordList /> },
  { path: '/records/new',  element: <RecordForm /> },
  { path: '/records/:id',  element: <RecordDetail /> },
  { path: '/data-tools',   element: <DataToolsPage /> },
  { path: '/ai',  element: <AIPage /> },
  { path: '/profile', element: <ProfilePage /> },
  { path: '/settings',     element: <SettingsPage /> },
  { path: '/notices',    element: <NoticesPage /> },
  { path: '/help', element: <HelpPage /> },
  { path: '/lock',         element: <LockScreen /> },
  { path: '/onboarding',   element: <OnboardingWizard /> },
  { path: '/dev-login',  element: <DevLogin /> },
  { path: '/dev',        element: <DevGuard><DevDashboard /></DevGuard> },
];