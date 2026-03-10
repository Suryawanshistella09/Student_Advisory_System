import { FileDown } from 'lucide-react';
import { toast } from 'sonner';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { AdminPageHeader } from './AdminShared';

const exportsList = [
  { id: 'institution', title: 'Export Institution Summary (PDF mock)' },
  { id: 'section', title: 'Export Section Report' },
  { id: 'faculty', title: 'Export Faculty Performance' },
];

export function ReportsPage() {
  const exportReport = (name: string) => {
    toast.success('Report generated successfully', {
      description: `${name} is ready for download.`,
    });
  };

  return (
    <div>
      <AdminPageHeader
        title="Reports"
        description="Generate and export summary reports for leadership reviews."
      />

      <Card>
        <CardHeader>
          <CardTitle>Generate Reports</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {exportsList.map((item) => (
            <button
              key={item.id}
              onClick={() => exportReport(item.title)}
              className="text-left rounded-xl border border-slate-200 dark:border-slate-700 p-4 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 grid place-items-center mb-3">
                <FileDown className="w-5 h-5" />
              </div>
              <p className="font-medium text-slate-900 dark:text-slate-100">{item.title}</p>
            </button>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
