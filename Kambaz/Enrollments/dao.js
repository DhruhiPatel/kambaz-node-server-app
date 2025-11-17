import { v4 as uuidv4 } from "uuid";

export default function EnrollmentsDao(db) {

  // ✅ Already provided by you (kept intact)
  function enrollUserInCourse(userId, courseId) {
    const { enrollments } = db;
    enrollments.push({
      _id: uuidv4(),
      user: userId,
      course: courseId,
    });
    return { status: "enrolled" };
  }

  // ✅ NEW: Unenroll user from a course
  function unenrollUserFromCourse(userId, courseId) {
    const before = db.enrollments.length;

    db.enrollments = db.enrollments.filter(
      (e) => !(e.user === userId && e.course === courseId)
    );

    const after = db.enrollments.length;

    return { deletedCount: before - after };
  }

  // ✅ NEW: Return all enrollments for a user
  function findEnrollmentsForUser(userId) {
    return db.enrollments.filter((e) => e.user === userId);
  }

  return {
    enrollUserInCourse,
    unenrollUserFromCourse,
    findEnrollmentsForUser,
  };
}
