"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Edit, Save } from "lucide-react";

export default function TindakanDiambil({
  actionTaken,
  followUpDate,
  notes,
  isEditModalOpen,
  setIsEditModalOpen,
  formData,
  handleInputChange,
  handleActionSubmit,
}) {
  return (
    <Card className="shadow-md">
      <CardHeader>
        <CardTitle className="text-lg text-blue-600">Tindakan yang Diambil</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Info label="Sanksi/Tindakan" value={actionTaken} />
        <Info label="Tanggal Tindak Lanjut" value={followUpDate} />
        <Info label="Catatan" value={notes} />

        <div className="pt-4 border-t">
          <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white w-full sm:w-auto">
                <Edit className="w-4 h-4 mr-2" /> Update Tindakan
              </Button>
            </DialogTrigger>
            <DialogContent className="w-[95vw] max-w-md max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-lg text-blue-600">Update Tindakan</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="action">Tindakan Baru</Label>
                  <Textarea
                    id="action"
                    value={formData.action}
                    onChange={(e) => handleInputChange("action", e.target.value)}
                    placeholder="Masukkan tindakan yang akan diambil"
                    className="min-h-[80px]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="note">Catatan Tambahan</Label>
                  <Textarea
                    id="note"
                    value={formData.note}
                    onChange={(e) => handleInputChange("note", e.target.value)}
                    placeholder="Masukkan catatan tambahan"
                    className="min-h-[80px]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="followUp">Tanggal Tindak Lanjut</Label>
                  <Input
                    id="followUp"
                    type="date"
                    value={formData.followUp}
                    onChange={(e) => handleInputChange("followUp", e.target.value)}
                    className="h-11"
                  />
                </div>
                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <Button
                    onClick={handleActionSubmit}
                    className="bg-blue-600 hover:bg-blue-700 text-white h-11 flex-1"
                  >
                    <Save className="w-4 h-4 mr-2" /> Simpan
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setIsEditModalOpen(false)}
                    className="h-11 flex-1"
                  >
                    Batal
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardContent>
    </Card>
  );
}

function Info({ label, value }) {
  return (
    <div>
      <p className="text-sm text-gray-600 mb-2">{label}</p>
      <p className="font-medium text-gray-800">{value}</p>
    </div>
  );
}
