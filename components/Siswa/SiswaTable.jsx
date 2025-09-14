"use client";

import { DataTable } from "@/components/Layout/Table";
import { Button } from "@/components/ui/button";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import ConfirmDeleteDialog from "@/components/Layout/DeleteDialog";
import AddSiswaDialog from "@/components/Siswa/AddSiswaDialog";

export default function SiswaTable({
  dataSiswa = [],
  dataKelas = [],
  selectedKelasId = null,
  setSelectedKelasId = () => {},
  handleEdit = () => {},
  handleDelete = () => {},
  addDialogOpen = false,
  setAddDialogOpen = () => {},
  data = {},
  handleChange = () => {},
  handleAdd = () => {},
}) {
  const filteredSiswa = selectedKelasId
    ? dataSiswa.filter((s) => s.kelas_id === selectedKelasId)
    : dataSiswa;

  const columns = [
    {
      header: "No",
      cell: ({ row }) => <div className="text-center">{row.index + 1}</div>,
    },
    { accessorKey: "nama", header: "Nama" },
    {
      accessorKey: "nis",
      header: "NIS",
      cell: ({ row }) => <div className="text-center">{row.original.nis}</div>,
    },
    {
      header: "Kelas",
      cell: ({ row }) => {
        const kelas = dataKelas.find((k) => k.id === row.original.kelas_id);
        return <div className="text-center">{kelas?.kelas ?? "-"}</div>;
      },
    },
    {
      accessorKey: "jenis_kelamin",
      header: "Jenis Kelamin",
      cell: ({ row }) => <div className="text-center">{row.original.jenis_kelamin}</div>,
    },
    {
      accessorKey: "tanggal_lahir",
      header: "Tanggal Lahir",
      cell: ({ row }) => <div className="text-center">{row.original.tanggal_lahir}</div>,
    },
    {
      header: "Aksi",
      cell: ({ row }) => {
        const siswa = row.original;
        return (
          <div className="flex gap-2 justify-center items-center">
            <Button onClick={() => handleEdit(siswa)} className="bg-yellow-300">
              Edit
            </Button>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-red-500 text-white">Hapus</Button>
              </DialogTrigger>
              <ConfirmDeleteDialog onConfirm={() => handleDelete(siswa.id)} />
            </Dialog>
          </div>
        );
      },
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={filteredSiswa}
      filterByKelas={
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium">Filter by Kelas:</label>
          <select
            value={selectedKelasId ?? ""}
            onChange={(e) =>
              setSelectedKelasId(e.target.value ? Number(e.target.value) : null)
            }
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Semua Kelas</option>
            {dataKelas.map((kelas) => (
              <option key={kelas.id} value={kelas.id}>
                {kelas.kelas}
              </option>
            ))}
          </select>
        </div>
      }
      actions={
        <AddSiswaDialog
          open={addDialogOpen}
          setOpen={setAddDialogOpen}
          data={data}
          handleChange={handleChange}
          handleAdd={handleAdd}
          dataKelas={dataKelas}
        />
      }
    />
  );
}
