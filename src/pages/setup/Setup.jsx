import { useState } from "react";
import MainLayout from "../../layouts/MainLayout";
import { saveSettings } from "../../services/settingsService";

function Setup() {
  const [formData, setFormData] = useState({
    schoolName: "",
    className: "",
    schoolYear: "2026/2027",
    weeklyFee: 2000,
    studentCount: 32,
    homeroomTeacher: "",
    treasurer: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
  try {
    console.log("Data yang akan disimpan:", formData);

    await saveSettings(formData);

    console.log("Berhasil disimpan");

    alert("Data berhasil disimpan!");
  } catch (error) {
    console.error("Error:", error);

    alert("Gagal menyimpan data.");
  }
};
  return (
    <MainLayout>
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-3xl font-bold mb-2">
          Inisialisasi Kelas
        </h1>

        <p className="text-gray-500 mb-8">
          Lengkapi data awal sebelum aplikasi digunakan.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div>
            <label className="font-medium">Nama Sekolah</label>
            <input
              type="text"
              name="schoolName"
              value={formData.schoolName}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 mt-2"
            />
          </div>

          <div>
            <label className="font-medium">Nama Kelas</label>
            <input
              type="text"
              name="className"
              value={formData.className}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 mt-2"
            />
          </div>

          <div>
            <label className="font-medium">Tahun Ajaran</label>
            <input
              type="text"
              name="schoolYear"
              value={formData.schoolYear}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 mt-2"
            />
          </div>

          <div>
            <label className="font-medium">Kas per Minggu</label>
            <input
              type="number"
              name="weeklyFee"
              value={formData.weeklyFee}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 mt-2"
            />
          </div>

          <div>
            <label className="font-medium">Jumlah Murid</label>
            <input
              type="number"
              name="studentCount"
              value={formData.studentCount}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 mt-2"
            />
          </div>

          <div>
            <label className="font-medium">Nama Wali Kelas</label>
            <input
              type="text"
              name="homeroomTeacher"
              value={formData.homeroomTeacher}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 mt-2"
            />
          </div>

          <div className="md:col-span-2">
            <label className="font-medium">Nama Bendahara</label>
            <input
              type="text"
              name="treasurer"
              value={formData.treasurer}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 mt-2"
            />
          </div>

        </div>

        <button
          onClick={handleSubmit}
          className="mt-8 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
        >
          Simpan Data
        </button>

      </div>
    </MainLayout>
  );
}

export default Setup;