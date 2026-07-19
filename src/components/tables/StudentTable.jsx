function StudentTable({ students, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
      <table className="w-full">
        <thead className="bg-slate-100">
          <tr>
            <th className="p-3 text-left">No</th>
            <th className="p-3 text-left">Absen</th>
            <th className="p-3 text-left">Nama Murid</th>
            <th className="p-3 text-left">L/P</th>
            <th className="p-3 text-left">Status</th>
            <th className="p-3 text-center">Aksi</th>
          </tr>
        </thead>

        <tbody>
          {students.length === 0 ? (
            <tr>
              <td
                colSpan="6"
                className="text-center p-6 text-gray-500"
              >
                Belum ada data murid.
              </td>
            </tr>
          ) : (
            students.map((student, index) => (
              <tr
                key={student.id}
                className="border-t hover:bg-slate-50"
              >
                <td className="p-3">{index + 1}</td>

                <td className="p-3">
                  {student.attendanceNumber}
                </td>

                <td className="p-3">
                  {student.name}
                </td>

                <td className="p-3">
                  {student.gender}
                </td>

                <td className="p-3">
                  {student.status}
                </td>

                <td className="p-3 text-center">
                  <div className="flex justify-center gap-2">

                    <button
                      onClick={() => onEdit(student)}
                      className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
                    >
                      ✏️ Edit
                    </button>

                    <button
                       onClick={() => onDelete(student)}
                       className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                    >
                      🗑️ Hapus
                    </button>

                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;