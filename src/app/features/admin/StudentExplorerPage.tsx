import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Badge } from '../../components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../../components/ui/dialog';
import { Input } from '../../components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { AdminPageHeader, EmptyState, riskBadgeClass } from './AdminShared';
import { students, type AdminStudent } from './adminMockData';

export function StudentExplorerPage() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<AdminStudent | null>(null);

  const filtered = useMemo(() => {
    const normalized = query.toLowerCase().trim();
    if (!normalized) return students;
    return students.filter((student) => {
      return (
        student.rollNo.toLowerCase().includes(normalized) ||
        student.name.toLowerCase().includes(normalized) ||
        student.section.toLowerCase().includes(normalized) ||
        student.risk.toLowerCase().includes(normalized)
      );
    });
  }, [query]);

  return (
    <div>
      <AdminPageHeader
        title="Student Explorer"
        description="Search and inspect student-level risk, marks trend, and attendance analytics."
      />

      <Card className="mb-4">
        <CardContent className="p-4">
          <div className="relative">
            <Search className="w-4 h-4 absolute top-1/2 left-3 -translate-y-1/2 text-slate-400" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="pl-9"
              placeholder="Search by roll number, name, risk level, or section"
            />
          </div>
        </CardContent>
      </Card>

      {filtered.length === 0 ? (
        <EmptyState message="No students matched your search." />
      ) : (
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Roll No</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Section</TableHead>
                  <TableHead>GPA</TableHead>
                  <TableHead>Attendance</TableHead>
                  <TableHead>Risk</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((student) => (
                  <TableRow key={student.rollNo} className="cursor-pointer" onClick={() => setSelected(student)}>
                    <TableCell className="font-medium">{student.rollNo}</TableCell>
                    <TableCell>{student.name}</TableCell>
                    <TableCell>{student.section}</TableCell>
                    <TableCell>{student.gpa.toFixed(1)}</TableCell>
                    <TableCell>{student.attendance}%</TableCell>
                    <TableCell>
                      <Badge className={riskBadgeClass(student.risk)}>{student.risk}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle>{selected.name}</DialogTitle>
                <DialogDescription>
                  {selected.rollNo} • {selected.section} • Semester {selected.semester}
                </DialogDescription>
              </DialogHeader>

              <div className="grid gap-4 lg:grid-cols-3">
                <Card className="lg:col-span-1">
                  <CardHeader>
                    <CardTitle className="text-base">Subject Radar</CardTitle>
                  </CardHeader>
                  <CardContent className="h-64 px-2">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={selected.subjects}>
                        <PolarGrid />
                        <PolarAngleAxis dataKey="subject" />
                        <Radar dataKey="score" stroke="#0891b2" fill="#0891b2" fillOpacity={0.45} />
                        <Tooltip />
                      </RadarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card className="lg:col-span-2">
                  <CardHeader>
                    <CardTitle className="text-base">Attendance History</CardTitle>
                  </CardHeader>
                  <CardContent className="h-64 px-2">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={selected.attendanceHistory}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis domain={[70, 100]} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="value" stroke="#6366f1" name="Attendance %" />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card className="lg:col-span-3">
                  <CardHeader>
                    <CardTitle className="text-base">Marks Trend</CardTitle>
                  </CardHeader>
                  <CardContent className="h-60 px-2">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={selected.marksTrend}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="exam" />
                        <YAxis domain={[45, 100]} />
                        <Tooltip />
                        <Line type="monotone" dataKey="marks" stroke="#0ea5e9" strokeWidth={3} />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
