import { Link } from 'react-router-dom';
import { User as UserIcon, ExternalLink } from 'lucide-react';
import { Button, Notice } from '@/ui';
import SettingsSection from './SettingsSection';

export default function ProfileSection() {
  return (
    <SettingsSection
      title="Profile"
      description="Your display name, streaks, and achievements live on the Profile page."
    >
      <Notice variant="info" title="Profile moved">
        Your user profile, streak, and achievements are now on a dedicated Profile tab in the sidebar.
      </Notice>
      <Link to="/profile">
        <Button variant="secondary" leftIcon={<UserIcon size={14} />} rightIcon={<ExternalLink size={12} />}>
          Open Profile
        </Button>
      </Link>
    </SettingsSection>
  );
}