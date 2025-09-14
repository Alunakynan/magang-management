// Import komponen dari shadcn-ui
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";

// Anggap saja ini data palsu untuk menampilkan UI
const dashboardStats = [
  { title: "Total Magang", value: "150", icon: "📄" },
  { title: "Jumlah Logbook", value: "45", icon: "📘" },
  { title: "Proyek", value: "120", icon: "🚀" },
  { title: "Jumlah Lowongan", value: "85", icon: "💼" },
];

const recentLogbooks = [
  { nama: "Ahmad Rizal", judul: "Membuat Dashboard", status: "Selesai" },
  { nama: "Budi Santoso", judul: "Analisis Data", status: "Selesai" },
  { nama: "Citra Dewi", judul: "Perbaikan Bug", status: "Progres" },
  // Tambahkan data lain di sini jika perlu
];

export default function Page() {
  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
      </div>

      {/* Bagian Statistik (Cards) */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {dashboardStats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <span>{stat.icon}</span>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Bagian Logbook Terbaru dan Progress */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Logbook Terbaru</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nama</TableHead>
                  <TableHead>Judul</TableHead>
                  <TableHead className="text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentLogbooks.map((log, index) => (
                  <TableRow key={index}>
                    <TableCell>{log.nama}</TableCell>
                    <TableCell>{log.judul}</TableCell>
                    <TableCell className="text-right">{log.status}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Progress Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center">
              <p className="text-sm">Progress Umum</p>
              <Progress value={60} className="ml-auto w-[60%]" />
            </div>
            {/* Tambahkan progress bar lainnya di sini */}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}