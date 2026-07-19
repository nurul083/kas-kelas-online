import { useEffect, useState } from "react";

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