import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Switch } from '../../components/ui/switch';
import { AdminPageHeader } from './AdminShared';

export function AdminSettingsPage() {
  const [settings, setSettings] = useState({
    lockMarksEditing: false,
    lockAttendanceEditing: false,
    enableRiskAlerts: true,
    darkModeDefault: false,
  });

  const toggle = (key: keyof typeof settings) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const settingItems: { key: keyof typeof settings; label: string; description: string }[] = [
    {
      key: 'lockMarksEditing',
      label: 'Lock Marks Editing',
      description: 'Prevent faculty from modifying marks after freeze date.',
    },
    {
      key: 'lockAttendanceEditing',
      label: 'Lock Attendance Editing',
      description: 'Disable attendance updates outside configured windows.',
    },
    {
      key: 'enableRiskAlerts',
      label: 'Enable Risk Alerts',
      description: 'Trigger alerts for high-risk student thresholds.',
    },
    {
      key: 'darkModeDefault',
      label: 'Dark Mode Default',
      description: 'Set default portal appearance to dark mode.',
    },
  ];

  return (
    <div>
      <AdminPageHeader
        title="Settings"
        description="Control institution-level policy and notification switches."
      />

      <Card>
        <CardHeader>
          <CardTitle>Global Controls</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {settingItems.map((item) => (
            <div key={item.key} className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 flex items-center justify-between gap-4">
              <div>
                <p className="font-medium">{item.label}</p>
                <p className="text-sm text-slate-600 dark:text-slate-300">{item.description}</p>
              </div>
              <Switch checked={settings[item.key]} onCheckedChange={() => toggle(item.key)} />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
