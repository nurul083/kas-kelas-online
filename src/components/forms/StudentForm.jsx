import { useEffect, useState } from "react";

function StudentForm({ onSave, initialData = {} }) {
  const [student, setStudent] = useState({
      name: initialData.name || "",
      attendanceNumber: initialData.attendanceNumber || "",
      gender: initialData.gender || "L",
      status: initialData.status || "Aktif",
  });

  useEffect(() => {
    setStudent({
      name: initialData.name || "",
      attendanceNumber: initialData.attendanceNumber || "",
      gender: initialData.gender || "L",
      status: initialData.status || "Aktif",
    });
  }, [initialData]);

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (initialData.id) {
      onSave({
        id: initialData.id,
        ...student,
      });
    } else {
      onSave(student);
    }
  };
  
  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-6">
      <h2 className="text-xl font-bold mb-6">
        {initialData.id ? "Edit Murid" : "Tambah Murid"}
      </h2>

      <div className="space-y-4">
        <div>
          <label className="block mb-2">Nama Murid</label>
          <input
            type="text"
            name="name"
            value={student.name}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          />
        </div>

        <div>
          <label className="block mb-2">No. Absen</label>
          <input
            type="number"
            name="attendanceNumber"
            value={student.attendanceNumber}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          />
        </div>

        <div>
          <label className="block mb-2">Jenis Kelamin</label>
          <select
            name="gender"
            value={student.gender}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          >
            <option value="L">Laki-laki</option>
            <option value="P">Perempuan</option>
          </select>
        </div>

        <div>
          <label className="block mb-2">Status</label>
          <select
            name="status"
            value={student.status}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          >
            <option value="Aktif">Aktif</option>
            <option value="Pindah">Pindah</option>
            <option value="Lulus">Lulus</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg"
        >
          {initialData.id ? "Update Murid" : "Simpan Murid"}
        </button>
      </div>
    </form>
  );
}

export default StudentForm;