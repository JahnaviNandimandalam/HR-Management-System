
const Employee = require("../models/Employee");
const createNotification = require("../utils/createNotification");

// ADD EMPLOYEE
exports.addEmployee = async (req, res) => {
  try {
    const employee = await Employee.create(req.body);

    await createNotification(
      "New Employee Added",
      `${employee.name} has been added to employees`,
      "Employee"
    );

    res.status(201).json({
      message: "Employee added",
      employee,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET EMPLOYEES
exports.getEmployees = async (req, res) => {
  try {
    const employees = await Employee.find();
    res.json(employees);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// DEACTIVATE EMPLOYEE
exports.deactivateEmployee = async (req, res) => {
  try {
    const employee = await Employee.findOneAndUpdate(
      { employeeId: req.params.id },
      { active: false },
      { new: true }
    );

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    await createNotification(
      "Employee Deactivated",
      `${employee.name} has been deactivated`,
      "Employee"
    );

    res.json({
      message: "Employee deactivated",
      employee,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// UPDATE EMPLOYEE
exports.updateEmployee = async (req, res) => {
  try {

    const employee = await Employee.findByIdAndUpdate(
  req.params.id,
  req.body,
  { new: true }
);

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found"
      });
    }

    await createNotification(
      "Employee Updated",
      `${employee.name} details updated`,
      "Employee"
    );

    res.json({
      message: "Employee updated successfully",
      employee
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// DELETE EMPLOYEE
exports.deleteEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    await createNotification(
      "Employee Deleted",
      `${employee.name} has been deleted`,
      "Employee"
    );

    res.json({
      message: "Employee deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};