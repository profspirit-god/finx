import ProfileSection from './components/ProfileSection';
import SecuritySection from './components/SecuritySection';
import DataSection from './components/DataSection';
import AppearanceSection from './components/AppearanceSection';
import AboutSection from './components/AboutSection';

export default function SettingsPage() {
  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <h1 className="text-2xl font-semibold">Settings</h1>
        <p className="text-sm text-dim mt-1">Manage your account, security, and preferences.</p>
      </div>

      <ProfileSection />
      <SecuritySection />
      <DataSection />
      <AppearanceSection />
      <AboutSection />
    </div>
  );
}