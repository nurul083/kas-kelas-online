import db from "../firebase/firestore";
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  orderBy,
  query,
} from "firebase/firestore";

const studentCollection = collection(db, "students");

export async function getStudents() {
  const q = query(studentCollection, orderBy("attendanceNumber"));

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
}

export async function addStudent(student) {
  return await addDoc(studentCollection, student);
}

export async function updateStudent(id, data) {
  const ref = doc(db, "students", id);

  await updateDoc(ref, data);
}

export async function deleteStudent(id) {
  const studentDoc = doc(db, "students", id);

  return await deleteDoc(studentDoc);
}