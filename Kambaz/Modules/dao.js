import { v4 as uuidv4 } from "uuid";
 
export default function ModulesDao(db) {
  function updateModule(moduleId, moduleUpdates) {
    const { modules } = db;
    const module = modules.find((m) => m._id === moduleId);
    if (!module) {
      return null;
    }
    Object.assign(module, moduleUpdates);
    return module;
  }
 
  function deleteModule(moduleId) {
    const { modules } = db;
    const before = modules.length;
    db.modules = modules.filter((m) => m._id !== moduleId);
    const after = db.modules.length;
    return { deletedCount: before - after };
  }
 
  function createModule(module) {
    const newModule = { ...module, _id: uuidv4() };
    db.modules = [...db.modules, newModule];
    return newModule;
  }
 
  function findModulesForCourse(courseId) {
    const { modules } = db;
    return modules.filter((m) => m.course === courseId);
  }
 
  // ✅ return ALL the functions you want to use in routes
  return {
    findModulesForCourse,
    createModule,
    deleteModule,
    updateModule,
  };
}
 