import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Badge } from '../../components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from '../../components/ui/drawer';
import { Input } from '../../components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { EmptyState, AdminPageHeader } from './AdminShared';
import { faculty, type AdminFaculty } from './adminMockData';

const sections = ['All Sections', 'Section A', 'Section B', 'Section C'] as const;

export function FacultyAnalyticsPage() {
  const [query, setQuery] = useState('');
  const [sectionFilter, setSectionFilter] = useState<(typeof sections)[number]>('All Sections');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [selectedFaculty, setSelectedFaculty] = useState<AdminFaculty | null>(null);

  const filtered = useMemo(() => {
    return faculty
      .filter((item) => item.name.toLowerCase().includes(query.toLowerCase()))
      .filter((item) => (sectionFilter === 'All Sections' ? true : item.sectionsHandled.includes(sectionFilter)))
      .sort((a, b) => (sortOrder === 'desc' ? b.avgClassGpa - a.avgClassGpa : a.avgClassGpa - b.avgClassGpa));
  }, [query, sectionFilter, sortOrder]);

  return (
    <div>
      <AdminPageHeader
        title="Faculty Analytics"
        description="Monitor faculty performance trends, section coverage, and submission compliance."
      />

      <Card className="mb-4">
        <CardContent className="p-4 grid gap-3 md:grid-cols-[1fr_auto_auto]">
          <div className="relative">
            <Search className="w-4 h-4 absolute top-1/2 left-3 -translate-y-1/2 text-slate-400" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search faculty name"
              className="pl-9"
            />
          </div>
          <select
            className="rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2 text-sm"
            value={sectionFilter}
            onChange={(event) => setSectionFilter(event.target.value as (typeof sections)[number])}
          >
            {sections.map((section) => (
              <option key={section} value={section}>
                {section}
              </option>
            ))}
          </select>
          <button
            className="rounded-xl border border-slate-300 dark:border-slate-700 px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-800"
            onClick={() => setSortOrder((prev) => (prev === 'desc' ? 'asc' : 'desc'))}
          >
            Sort GPA: {sortOrder === 'desc' ? 'High-Low' : 'Low-High'}
          </button>
        </CardContent>
      </Card>

      {filtered.length === 0 ? (
        <EmptyState message="No faculty records match your filters." />
      ) : (
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Faculty Name</TableHead>
                  <TableHead>Subject</TableHead>
                  <TableHead>Sections Handled</TableHead>
                  <TableHead>Avg Class GPA</TableHead>
                  <TableHead>Avg Attendance</TableHead>
                  <TableHead>High Risk %</TableHead>
                  <TableHead>Submission Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((item) => (
                  <TableRow
                    key={item.id}
                    className="cursor-pointer"
                    onClick={() => setSelectedFaculty(item)}
                  >
                    <TableCell className="font-medium">{item.name}</TableCell>
                    <TableCell>{item.subject}</TableCell>
                    <TableCell>{item.sectionsHandled.join(', ')}</TableCell>
                    <TableCell>{item.avgClassGpa.toFixed(1)}</TableCell>
                    <TableCell>{item.avgAttendance}%</TableCell>
                    <TableCell>{item.highRiskPct}%</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={item.marksSubmissionStatus === 'On Time' ? 'text-emerald-600 border-emerald-200' : 'text-amber-600 border-amber-200'}>
                        {item.marksSubmissionStatus}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      <Drawer open={Boolean(selectedFaculty)} onOpenChange={(open) => !open && setSelectedFaculty(null)} direction="right">
        <DrawerContent className="data-[vaul-drawer-direction=right]:sm:max-w-xl data-[vaul-drawer-direction=right]:w-[90vw]">
          <DrawerHeader>
            <DrawerTitle>{selectedFaculty?.name}</DrawerTitle>
            <DrawerDescription>{selectedFaculty?.subject}</DrawerDescription>
          </DrawerHeader>
          {selectedFaculty && (
            <div className="px-4 pb-4 space-y-4 overflow-y-auto">
              <Card>
                <CardContent className="p-4 text-sm space-y-1">
                  <p>
                    <span className="font-medium">Sections:</span> {selectedFaculty.sectionsHandled.join(', ')}
                  </p>
                  <p>
                    <span className="font-medium">Avg GPA:</span> {selectedFaculty.avgClassGpa.toFixed(1)}
                  </p>
                  <p>
                    <span className="font-medium">Avg Attendance:</span> {selectedFaculty.avgAttendance}%
                  </p>
                  <p>
                    <span className="font-medium">High Risk:</span> {selectedFaculty.highRiskPct}%
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Monthly Performance</CardTitle>
                </CardHeader>
                <CardContent className="h-52 px-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={selectedFaculty.monthlyPerformance}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis yAxisId="left" domain={[6, 9]} />
                      <YAxis yAxisId="right" orientation="right" domain={[70, 95]} />
                      <Tooltip />
                      <Legend />
                      <Line yAxisId="left" type="monotone" dataKey="gpa" stroke="#0891b2" />
                      <Line yAxisId="right" type="monotone" dataKey="attendance" stroke="#4f46e5" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Section Comparison</CardTitle>
                </CardHeader>
                <CardContent className="h-52 px-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={selectedFaculty.sectionPerformance}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="section" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="gpa" fill="#0ea5e9" name="GPA" />
                      <Bar dataKey="attendance" fill="#6366f1" name="Attendance" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          )}
        </DrawerContent>
      </Drawer>
    </div>
  );
}
