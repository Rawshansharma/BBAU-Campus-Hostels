import mongoose from "mongoose";

const privateString = (required = true) => ({
  type: String,
  required,
  select: false,
});
const privateBoolean = () => ({ type: Boolean, select: false });

const studentSchema = mongoose.Schema(
  {
    academicSession: privateString(),
    aadhaarNumber: privateString(),
    name: privateString(),
    gender: privateString(),
    dateOfBirth: privateString(),
    domicileState: privateString(),
    category: privateString(),
    contact: privateString(),
    email: privateString(),
    motherName: privateString(),
    motherOccupation: privateString(),
    fatherName: privateString(),
    fatherOccupation: privateString(),
    fatherContact: privateString(),
    guardianName: privateString(),
    guardianOccupation: privateString(),
    guardianContact: privateString(),
    course: privateString(),
    semester: privateString(),
    department: privateString(),
    city: privateString(),
    correspondenceAddress: privateString(),
    permanentAddress: privateString(),
    localGuardianName: privateString(),
    localGuardianAddress: privateString(),
    localGuardianContact: privateString(),
    employed: privateString(),
    employmentType: privateString(false),
    employerAddress: privateString(false),
    appointmentDate: privateString(false),
    appointmentDuration: privateString(false),
    salary: privateString(false),
    researchScholar: privateString(),
    disciplinaryAction: privateString(),
    disciplinaryDetails: privateString(false),
    chronicDisease: privateString(),
    diseaseDetails: privateString(false),
    distanceToUniversity: privateString(),
    academic12Board: privateString(),
    academic12Year: privateString(),
    academic12Percentage: privateString(),
    undergraduateCourse: privateString(false),
    undergraduateBoard: privateString(false),
    undergraduateYear: privateString(false),
    undergraduatePercentage: privateString(false),
    postgraduateCourse: privateString(false),
    postgraduateBoard: privateString(false),
    postgraduateYear: privateString(false),
    postgraduatePercentage: privateString(false),
    declarationTruth: privateBoolean(),
    declarationMedicalConsent: privateBoolean(),
    declarationRules: privateBoolean(),
    declarationMessSecurity: privateBoolean(),
    applicantSignature: privateString(),
    guardianSignature: privateString(),
    attachments: {
      type: [
        {
          name: { type: String, required: true },
          originalName: { type: String, required: true },
          mimeType: { type: String, required: true },
          data: { type: Buffer, required: true },
        },
      ],
      required: true,
      select: false,
    },
  },
  { timestamps: true }
);

const Student = mongoose.model("Student", studentSchema);

export default Student;
