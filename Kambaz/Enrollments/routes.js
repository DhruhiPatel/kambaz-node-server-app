import EnrollmentsDao from "./dao.js";

export default function EnrollmentsRoutes(app, db) {
  const dao = EnrollmentsDao(db);

  // GET user enrollments
  const getUserEnrollments = (req, res) => {
    const { userId } = req.params;
    const response = dao.findEnrollmentsForUser(userId);
    res.json(response);
  };

  // POST enroll
  const enroll = (req, res) => {
    const { userId, courseId } = req.params;
    const response = dao.enrollUserInCourse(userId, courseId);
    res.json(response);
  };

  // DELETE unenroll
  const unenroll = (req, res) => {
    const { userId, courseId } = req.params;
    const response = dao.unenrollUserFromCourse(userId, courseId);
    res.json(response);
  };

  app.get("/api/users/:userId/enrollments", getUserEnrollments);
  app.post("/api/enroll/:userId/:courseId", enroll);
  app.delete("/api/enroll/:userId/:courseId", unenroll);
}
