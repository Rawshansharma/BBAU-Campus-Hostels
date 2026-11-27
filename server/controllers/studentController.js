import asyncHandler from "express-async-handler";
import Student from "../models/student.js";

const submitStudentDetails = asyncHandler(async (req, res) => {
  const body =
    req.body && typeof req.body === "object" && !Array.isArray(req.body)
      ? req.body
      : {};
  const fields = [
    "academicSession",
    "aadhaarNumber",
    "name",
    "gender",
    "dateOfBirth",
    "domicileState",
    "category",
    "contact",
    "email",
    "motherName",
    "motherOccupation",
    "fatherName",
    "fatherOccupation",
    "fatherContact",
    "guardianName",
    "guardianOccupation",
    "guardianContact",
    "course",
    "semester",
    "department",
    "city",
    "correspondenceAddress",
    "permanentAddress",
    "localGuardianName",
    "localGuardianAddress",
    "localGuardianContact",
    "employed",
    "researchScholar",
    "disciplinaryAction",
    "chronicDisease",
    "distanceToUniversity",
    "academic12Board",
    "academic12Year",
    "academic12Percentage",
    "applicantSignature",
    "guardianSignature",
  ];
  const optionalFields = [
    "employmentType",
    "employerAddress",
    "appointmentDate",
    "appointmentDuration",
    "salary",
    "disciplinaryDetails",
    "diseaseDetails",
    "undergraduateCourse",
    "undergraduateBoard",
    "undergraduateYear",
    "undergraduatePercentage",
    "postgraduateCourse",
    "postgraduateBoard",
    "postgraduateYear",
    "postgraduatePercentage",
  ];
  const allFields = [...fields, ...optionalFields];
  const details = Object.fromEntries(
    allFields.map((field) => [
      field,
      typeof body[field] === "string" ? body[field].trim() : "",
    ])
  );
  const {
    aadhaarNumber,
    name,
    gender,
    dateOfBirth,
    category,
    contact,
    email,
    fatherContact,
    guardianContact,
    localGuardianContact,
    employed,
    distanceToUniversity,
  } = details;

  if (fields.some((field) => !details[field])) {
    res.status(400);
    throw new Error("Please complete all required student details");
  }

  if (employed === "Yes") {
    const employmentFields = [
      "employmentType",
      "employerAddress",
      "appointmentDate",
      "appointmentDuration",
      "salary",
    ];
    if (employmentFields.some((field) => !details[field])) {
      res.status(400);
      throw new Error("Please complete all employment details");
    }
  }

  if (
    (details.disciplinaryAction === "Yes" && !details.disciplinaryDetails) ||
    (details.chronicDisease === "Yes" && !details.diseaseDetails)
  ) {
    res.status(400);
    throw new Error("Please complete the conditional declaration details");
  }

  const maxLengths = {
    aadhaarNumber: 12,
    name: 100,
    gender: 20,
    dateOfBirth: 10,
    domicileState: 100,
    category: 10,
    contact: 15,
    email: 254,
    motherName: 100,
    motherOccupation: 100,
    fatherName: 100,
    fatherOccupation: 100,
    fatherContact: 15,
    guardianName: 100,
    guardianOccupation: 100,
    guardianContact: 15,
    course: 120,
    semester: 20,
    department: 120,
    city: 100,
    correspondenceAddress: 500,
    permanentAddress: 500,
    localGuardianName: 100,
    localGuardianAddress: 500,
    localGuardianContact: 15,
    employed: 3,
    employmentType: 30,
    employerAddress: 500,
    appointmentDate: 10,
    appointmentDuration: 50,
    salary: 20,
    researchScholar: 30,
    disciplinaryAction: 3,
    disciplinaryDetails: 500,
    chronicDisease: 3,
    diseaseDetails: 500,
    distanceToUniversity: 10,
    applicantSignature: 100,
    guardianSignature: 100,
  };
  if (
    Object.entries(maxLengths).some(
      ([field, maxLength]) => details[field].length > maxLength
    )
  ) {
    res.status(400);
    throw new Error("One or more student details exceed the allowed length");
  }

  if (
    [contact, fatherContact, guardianContact, localGuardianContact].some(
      (number) => !/^\d{7,15}$/.test(number)
    )
  ) {
    res.status(400);
    throw new Error("Contact numbers must contain 7 to 15 digits");
  }
  if (!/^\d{12}$/.test(aadhaarNumber)) {
    res.status(400);
    throw new Error("Aadhaar number must contain exactly 12 digits");
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    res.status(400);
    throw new Error("Please enter a valid email address");
  }

  const validCalendarDate = (value) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const date = new Date(`${value}T00:00:00.000Z`);
    return (
      Number.isFinite(date.getTime()) &&
      date.toISOString().slice(0, 10) === value
    );
  };
  if (
    !validCalendarDate(dateOfBirth) ||
    new Date(`${dateOfBirth}T00:00:00.000Z`).getTime() > Date.now()
  ) {
    res.status(400);
    throw new Error("Please enter a valid date of birth");
  }

  if (!["M", "F", "T"].includes(gender)) {
    res.status(400);
    throw new Error("Please select a valid gender");
  }
  if (!["GEN", "SC", "ST", "PH"].includes(category)) {
    res.status(400);
    throw new Error("Please select a valid admission category");
  }
  if (!/^\d{1,7}(\.\d{1,2})?$/.test(distanceToUniversity)) {
    res.status(400);
    throw new Error("Enter the distance to the university in kilometres");
  }
  if (!["Yes", "No"].includes(employed)) {
    res.status(400);
    throw new Error("Please select whether you are employed");
  }
  if (!["No", "JRF", "SRF", "Research Scholar"].includes(details.researchScholar)) {
    res.status(400);
    throw new Error("Please select a valid research scholar status");
  }
  if (!["Yes", "No"].includes(details.disciplinaryAction)) {
    res.status(400);
    throw new Error("Please select a disciplinary action response");
  }
  if (!["Yes", "No"].includes(details.chronicDisease)) {
    res.status(400);
    throw new Error("Please select a chronic disease response");
  }
  if (
    employed === "Yes" &&
    (!validCalendarDate(details.appointmentDate) ||
      !/^\d+(\.\d{1,2})?$/.test(details.salary))
  ) {
    res.status(400);
    throw new Error("Please check the employment date and salary");
  }

  const fileFields = {
    applicantPhoto: true,
    localGuardianPhoto: true,
    aadhaarCard: true,
    admissionReceipt: true,
    lastMarksheet: true,
  };
  if (category !== "GEN") fileFields.categoryCertificate = true;

  const files = req.files || {};
  const missingFiles = Object.keys(fileFields).filter(
    (field) => !files[field]?.[0]
  );
  if (missingFiles.length) {
    res.status(400);
    throw new Error("Please attach all required photographs and certificates");
  }

  const declarations = [
    "declarationTruth",
    "declarationMedicalConsent",
    "declarationRules",
    "declarationMessSecurity",
  ];
  if (declarations.some((declaration) => body[declaration] !== "on")) {
    res.status(400);
    throw new Error("Please accept all required declarations");
  }

  const normalizedAadhaar = aadhaarNumber.replace(/\s/g, "");
  const existingStudent = await Student.findOne({
    $or: [{ aadhaarNumber: normalizedAadhaar }, { name, contact }],
  });
  if (existingStudent) {
    res.status(409);
    throw new Error("An application for this student already exists");
  }

  const attachments = Object.entries(files).flatMap(([fileName, uploadedFiles]) =>
    uploadedFiles.map((file) => ({
      name: fileName,
      originalName: file.originalname.slice(0, 150),
      mimeType: file.mimetype,
      data: file.buffer,
    }))
  );

  const student = await Student.create({
    ...details,
    aadhaarNumber: normalizedAadhaar,
    email: email.toLowerCase(),
    declarationTruth: true,
    declarationMedicalConsent: true,
    declarationRules: true,
    declarationMessSecurity: true,
    attachments,
  });

  res.status(201).json({
    message: "Hostel application submitted successfully",
    applicationReference: `BBAU-${student._id.toString().slice(-8).toUpperCase()}`,
  });
});

export { submitStudentDetails };
