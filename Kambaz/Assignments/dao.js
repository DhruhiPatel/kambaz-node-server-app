import { v4 as uuidv4 } from "uuid";

export default function AssignmentsDao(db) {
  function findAssignmentsForCourse(courseId) {
    return db.assignments.filter((a) => a.course === courseId);
  }

  function findAssignmentById(assignmentId) {
    return db.assignments.find((a) => a._id === assignmentId);
  }

  function createAssignment(assignment) {
    const newAssignment = { ...assignment, _id: uuidv4() };
    db.assignments = [...db.assignments, newAssignment];
    return newAssignment;
  }

  function updateAssignment(assignmentId, updates) {
    const a = db.assignments.find((x) => x._id === assignmentId);
    if (!a) return null;
    Object.assign(a, updates);
    return a;
  }

  function deleteAssignment(assignmentId) {
    const before = db.assignments.length;
    db.assignments = db.assignments.filter((a) => a._id !== assignmentId);
    const after = db.assignments.length;
    return { deletedCount: before - after };
  }

  return {
    findAssignmentsForCourse,
    findAssignmentById,
    createAssignment,
    updateAssignment,
    deleteAssignment,
  };
}
