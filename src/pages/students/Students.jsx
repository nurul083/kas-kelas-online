import { useEffect, useState, useRef } from "react";
import * as XLSX from "xlsx";

import MainLayout from "../../layouts/MainLayout";
import StudentTable from "../../components/tables/StudentTable";
import StudentForm from "../../components/forms/StudentForm";
import Modal from "../../components/ui/Modal";

import {
  addStudent,
  getStudents,
  updateStudent,
  deleteStudent,
} from "../../services/studentService";

function Students() {
  const [openModal, setOpenModal] = useState(false);
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [editingStudent, setEditingStudent] = useState(null);
  const fileInputRef = useRef(null);

  async function handleSave(student) {
    try {
      if (student.id) {
        await updateStudent(student.id, {
          name: student.name,
          attendanceNumber: student.attendanceNumber,
          gender: student.gender,
          status: student.status,
        });
      } else {
        await addStudent(student);
      }

      await loadStudents();

      setOpenModal(false);
      setEditingStudent(null);

      alert("Data berhasil disimpan.");
    } catch (error) {
      console.error(error);
      alert("Gagal menyimpan data.");
    }
  }

  async function handleDelete(student) {
    const confirmDelete = window.confirm(
      `Apakah Anda yakin ingin menghapus murid "${student.name}"?`
    );

    if (!confirmDelete) return;

    try {
      await deleteStudent(student.id);

      await loadStudents();

      alert("Murid berhasil dihapus.");
    } catch (error) {
      console.error(error);

      alert("Gagal menghapus murid.");
    }
  }

  async function loadStudents() {
  try {
    const data = await getStudents();

    setStudents(data);

  } catch (error) {
    console.error(error);
  }
  }

  function handleImport(event) {
    const file = event.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = (e) => {
      const data = e.target.result;

      const workbook = XLSX.read(data, {
        type: "array",
      });

      const sheetName = workbook.SheetNames[0];

      const worksheet = workbook.Sheets[sheetName];

      const jsonData = XLSX.utils.sheet_to_json(worksheet);

      const studentsData = jsonData.map((row) => ({
        attendanceNumber: row["No. Absen"],
        name: row["Nama Murid"],
        gender: row["L/P"],
        status: row["Status"],
      }));

      console.log(studentsData);

      importStudents(studentsData);

      event.target.value = "";
    };

    reader.readAsArrayBuffer(file);
  }
  
  async function importStudents(studentsData) {
    try {
      for (const student of studentsData) {
        await addStudent(student);
      }

      await loadStudents();

      alert(`${studentsData.length} murid berhasil diimport.`);

    } catch (error) {
      console.error(error);
      alert("Gagal mengimport data.");
    }
  }

  useEffect(() => {
  loadStudents();
  }, []);

  const filteredStudents = students.filter((student) =>
   student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <MainLayout>

      <div className="flex justify-between items-center">

  <div>
    <h1 className="text-3xl font-bold">
      Data Murid
    </h1>

    <p className="text-gray-500">
      Kelola data murid kelas.
    </p>
  </div>

  <div className="flex gap-3">

    <button
      onClick={() => fileInputRef.current.click()}
      className="bg-green-600 text-white px-5 py-3 rounded-lg hover:bg-green-700"
    >
      📥 Import Excel
    </button>

    <button
      onClick={() => {
        setEditingStudent(null);
        setOpenModal(true);
      }}
      className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
    >
      + Tambah Murid
    </button>

  </div>

</div>

<input
  type="file"
  ref={fileInputRef}
  accept=".xlsx,.xls"
  onChange={handleImport}
  className="hidden"
/>
      
      <div className="mt-6">

        <input
          type="text"
          placeholder="Cari nama murid..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-lg px-4 py-3 w-80"
        />

      </div>

      <div className="mt-6">
        <StudentTable
          students={filteredStudents}
          onEdit={(student) => {
            setEditingStudent(student);
            setOpenModal(true);
          }}
          onDelete={handleDelete}
        />
      </div>

      <Modal
        isOpen={openModal}
        title={editingStudent ? "Edit Murid" : "Tambah Murid"}
        onClose={() => {
          setOpenModal(false);
          setEditingStudent(null);
        }}
      >
        <StudentForm
          onSave={handleSave}
          initialData={editingStudent || {}}
        />
      </Modal>

    </MainLayout>
  );
}

export default Students;