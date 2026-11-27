import React, { useState } from "react";
import axios from "axios";
import { Alert, Button, Container, Form } from "react-bootstrap";
import { Link } from "react-router-dom";

const initialDetails = {
  academicSession: "",
  aadhaarNumber: "",
  name: "",
  gender: "",
  dateOfBirth: "",
  domicileState: "",
  category: "",
  contact: "",
  email: "",
  motherName: "",
  motherOccupation: "",
  fatherName: "",
  fatherOccupation: "",
  fatherContact: "",
  guardianName: "",
  guardianOccupation: "",
  guardianContact: "",
  course: "",
  semester: "",
  department: "",
  city: "",
  correspondenceAddress: "",
  permanentAddress: "",
  localGuardianName: "",
  localGuardianAddress: "",
  localGuardianContact: "",
  employed: "",
  employmentType: "",
  employerAddress: "",
  appointmentDate: "",
  appointmentDuration: "",
  salary: "",
  researchScholar: "",
  disciplinaryAction: "",
  disciplinaryDetails: "",
  chronicDisease: "",
  diseaseDetails: "",
  distanceToUniversity: "",
  academic12Board: "",
  academic12Year: "",
  academic12Percentage: "",
  undergraduateCourse: "",
  undergraduateBoard: "",
  undergraduateYear: "",
  undergraduatePercentage: "",
  postgraduateCourse: "",
  postgraduateBoard: "",
  postgraduateYear: "",
  postgraduatePercentage: "",
  applicantSignature: "",
  guardianSignature: "",
};

const optionalRecordGroups = [
  {
    prefix: "undergraduate",
    label: "Undergraduate degree (if completed)",
  },
  {
    prefix: "postgraduate",
    label: "Postgraduate degree (if completed)",
  },
];

const StudentIntakeView = () => {
  const [details, setDetails] = useState(initialDetails);
  const [files, setFiles] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [applicationReference, setApplicationReference] = useState("");

  const changeHandler = (event) => {
    setDetails({ ...details, [event.target.name]: event.target.value });
  };

  const fileChangeHandler = (event) => {
    const { name, files: selectedFiles } = event.target;
    setFiles({ ...files, [name]: selectedFiles?.[0] || null });
  };

  const submitHandler = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setApplicationReference("");

    const formData = new FormData(event.currentTarget);

    try {
      const { data } = await axios.post("/student/submit", formData);
      setDetails(initialDetails);
      setFiles({});
      event.target.reset();
      setApplicationReference(data.applicationReference);
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Unable to submit your application. Please check your connection and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const textField = ({
    name,
    label,
    type = "text",
    required = true,
    autoComplete,
    inputMode,
    pattern,
    maxLength = 120,
    helper,
  }) => (
    <Form.Group className="registration-field" controlId={name} key={name}>
      <Form.Label>
        {label} {required && <span className="required-mark">*</span>}
      </Form.Label>
      <Form.Control
        name={name}
        type={type}
        autoComplete={autoComplete}
        inputMode={inputMode}
        pattern={pattern}
        maxLength={maxLength}
        value={details[name]}
        onChange={changeHandler}
        required={required}
      />
      {helper && <Form.Text muted>{helper}</Form.Text>}
    </Form.Group>
  );

  const textAreaField = ({ name, label, required = true, rows = 3 }) => (
    <Form.Group
      className="registration-field registration-field-wide"
      controlId={name}
      key={name}
    >
      <Form.Label>
        {label} {required && <span className="required-mark">*</span>}
      </Form.Label>
      <Form.Control
        as="textarea"
        rows={rows}
        name={name}
        maxLength={500}
        value={details[name]}
        onChange={changeHandler}
        required={required}
      />
    </Form.Group>
  );

  const selectField = (name, label, options, required = true) => (
    <Form.Group className="registration-field" controlId={name} key={name}>
      <Form.Label>
        {label} {required && <span className="required-mark">*</span>}
      </Form.Label>
      <Form.Control
        as="select"
        name={name}
        value={details[name]}
        onChange={changeHandler}
        required={required}
      >
        <option value="">Select an option</option>
        {options.map((option) => (
          <option value={option.value} key={option.value}>
            {option.label}
          </option>
        ))}
      </Form.Control>
    </Form.Group>
  );

  const fileField = ({ name, label, required = false, accept }) => (
    <Form.Group className="registration-field" controlId={name} key={name}>
      <Form.Label>
        {label} {required && <span className="required-mark">*</span>}
      </Form.Label>
      <Form.Control
        type="file"
        name={name}
        accept={accept || ".pdf,.jpg,.jpeg,.png,.webp"}
        onChange={fileChangeHandler}
        required={required}
      />
      <Form.Text muted>
        {files[name]?.name || "PDF or image, maximum 1 MB"}
      </Form.Text>
    </Form.Group>
  );

  const declaration = (name, label) => (
    <Form.Check
      className="declaration-check"
      id={name}
      key={name}
      name={name}
      type="checkbox"
      required
      label={label}
    />
  );

  return (
    <main className="registration-page">
      <div className="breadcrumb-bar">
        <Container fluid>
          <Link to="/">Home</Link>
          <span className="breadcrumb-separator">/</span>
          <span>Hostel Registration</span>
        </Container>
      </div>
      <Container className="registration-container">
        <div className="registration-heading">
          <div className="section-eyebrow">BBAU · Campus Hostels</div>
          <h2 className="portal-page-title">Hostel Registration Form</h2>
          <p>
            Complete the BBAU hostel admission application and attach the
            required documents.
          </p>
        </div>

        <div className="registration-card">
          <div className="registration-document-header">
            <span className="document-university-name">
              Babasaheb Bhimrao Ambedkar University, Lucknow
            </span>
            <span className="document-hindi-name">
              बाबासाहेब भीमराव अम्बेडकर विश्वविद्यालय, लखनऊ
            </span>
            <h3>Application Form for Hostel Admission (Boys / Girls)</h3>
            <p>छात्रावास हेतु आवेदन पत्र (छात्र / छात्रा)</p>
            <span className="document-session">
              Complete all fields marked <span className="required-mark">*</span>
            </span>
          </div>
          {error && <Alert variant="danger">{error}</Alert>}
          {applicationReference ? (
            <Alert variant="success" className="registration-success">
              <h3>Application submitted</h3>
              <p>
                Your application and documents have been saved. Keep this
                reference for your records:
              </p>
              <strong>{applicationReference}</strong>
            </Alert>
          ) : (
            <>
              <div className="required-legend">
                Fields marked <span className="required-mark">*</span> are
                required. Each upload must be no larger than 1 MB.
              </div>
              <Form onSubmit={submitHandler}>
                <section className="form-section" aria-labelledby="application-details">
                  <div className="form-section-heading">
                    <span className="form-section-number">01</span>
                    <div>
                      <h3 id="application-details">Application &amp; identity</h3>
                      <p>Admission session and student identification</p>
                    </div>
                  </div>
                  <div className="registration-grid">
                    {textField({
                      name: "academicSession",
                      label: "Academic session / शैक्षणिक सत्र",
                      maxLength: null,
                    })}
                    {textField({
                      name: "aadhaarNumber",
                      label: "Aadhaar number / आधार संख्या",
                      inputMode: "numeric",
                      pattern: "[0-9]{12}",
                      maxLength: 12,
                      helper: "Enter 12 digits. Do not enter spaces or dashes.",
                    })}
                    {textField({
                      name: "name",
                      label: "Name of student (in block letters) / छात्र का नाम",
                      autoComplete: "name",
                      maxLength: 100,
                    })}
                    {selectField("gender", "Gender", [
                      { value: "M", label: "Male" },
                      { value: "F", label: "Female" },
                      { value: "T", label: "Transgender / other" },
                    ])}
                    {textField({
                      name: "dateOfBirth",
                      label: "Date of birth / जन्म तिथि",
                      type: "date",
                    })}
                    {textField({
                      name: "domicileState",
                      label: "State of domicile / अधिवास राज्य",
                    })}
                    {selectField("category", "Category", [
                      { value: "GEN", label: "General (GEN)" },
                      { value: "SC", label: "Scheduled Caste (SC)" },
                      { value: "ST", label: "Scheduled Tribe (ST)" },
                      { value: "PH", label: "Person with disability (PH)" },
                    ])}
                    {textField({
                      name: "contact",
                      label: "Student mobile / landline / छात्र का दूरभाष",
                      type: "tel",
                      inputMode: "numeric",
                      pattern: "[0-9]{7,15}",
                      autoComplete: "tel",
                      helper: "Enter 7 to 15 digits.",
                    })}
                    {textField({
                      name: "email",
                      label: "Student email ID / ई-मेल",
                      type: "email",
                      autoComplete: "email",
                    })}
                    {fileField({
                      name: "applicantPhoto",
                      label: "Recent photograph of candidate / अभ्यर्थी का फोटो",
                      required: true,
                      accept: "image/jpeg,image/png,image/webp",
                    })}
                    {fileField({
                      name: "aadhaarCard",
                      label: "Aadhaar card copy / आधार कार्ड की प्रति",
                      required: true,
                    })}
                  </div>
                </section>

                <section className="form-section" aria-labelledby="family-details">
                  <div className="form-section-heading">
                    <span className="form-section-number">02</span>
                    <div>
                      <h3 id="family-details">Parent &amp; guardian details</h3>
                      <p>Family and local guardian contact information</p>
                    </div>
                  </div>
                  <div className="registration-grid">
                    {textField({
                      name: "motherName",
                      label: "Mother's name / माता का नाम",
                    })}
                    {textField({
                      name: "motherOccupation",
                      label: "Mother's occupation / माता का व्यवसाय",
                    })}
                    {textField({
                      name: "fatherName",
                      label: "Father's name / पिता का नाम",
                    })}
                    {textField({
                      name: "fatherOccupation",
                      label: "Father's occupation / पिता का व्यवसाय",
                    })}
                    {textField({
                      name: "fatherContact",
                      label: "Father's mobile number / पिता का मोबाइल नंबर",
                      type: "tel",
                      inputMode: "numeric",
                      pattern: "[0-9]{7,15}",
                    })}
                    {textField({
                      name: "guardianName",
                      label: "Guardian name / अभिभावक का नाम",
                    })}
                    {textField({
                      name: "guardianOccupation",
                      label: "Guardian occupation / अभिभावक का व्यवसाय",
                    })}
                    {textField({
                      name: "guardianContact",
                      label: "Guardian mobile number / अभिभावक का मोबाइल नंबर",
                      type: "tel",
                      inputMode: "numeric",
                      pattern: "[0-9]{7,15}",
                    })}
                    {textField({
                      name: "localGuardianName",
                      label: "Local guardian name / स्थानीय अभिभावक का नाम",
                    })}
                    {textField({
                      name: "localGuardianContact",
                      label: "Local guardian mobile number / स्थानीय अभिभावक का फोन",
                      type: "tel",
                      inputMode: "numeric",
                      pattern: "[0-9]{7,15}",
                    })}
                    {textAreaField({
                      name: "localGuardianAddress",
                      label: "Local guardian address / स्थानीय अभिभावक का पता",
                    })}
                    {fileField({
                      name: "localGuardianPhoto",
                      label: "Local guardian photograph / स्थानीय अभिभावक का फोटो",
                      required: true,
                      accept: "image/jpeg,image/png,image/webp",
                    })}
                  </div>
                </section>

                <section className="form-section" aria-labelledby="course-details">
                  <div className="form-section-heading">
                    <span className="form-section-number">03</span>
                    <div>
                      <h3 id="course-details">Course &amp; address</h3>
                      <p>University programme and residential addresses</p>
                    </div>
                  </div>
                  <div className="registration-grid">
                    {textField({
                      name: "course",
                      label: "Course of admission / दाखिले का पाठ्यक्रम",
                    })}
                    {textField({
                      name: "semester",
                      label: "Semester / छमाही",
                      maxLength: 20,
                    })}
                    {textField({
                      name: "department",
                      label: "School / department / अध्ययन केन्द्र या विभाग",
                    })}
                    {textField({ name: "city", label: "City / town" })}
                    {textField({
                      name: "distanceToUniversity",
                      label: "Distance from residence to university (km)",
                      inputMode: "decimal",
                      pattern: "[0-9]+([.][0-9]{1,2})?",
                      maxLength: 8,
                    })}
                    {textAreaField({
                      name: "correspondenceAddress",
                      label: "Postal address / पत्र व्यवहार का पता",
                    })}
                    {textAreaField({
                      name: "permanentAddress",
                      label: "Permanent address / स्थायी पता",
                    })}
                  </div>
                </section>

                <section className="form-section" aria-labelledby="employment-details">
                  <div className="form-section-heading">
                    <span className="form-section-number">04</span>
                    <div>
                      <h3 id="employment-details">Employment &amp; research</h3>
                      <p>Employment information and research fellowship status</p>
                    </div>
                  </div>
                  <div className="registration-grid">
                    {selectField("employed", "Are you employed?", [
                      { value: "No", label: "No" },
                      { value: "Yes", label: "Yes" },
                    ])}
                    {selectField("researchScholar", "JRF / SRF / research scholar?", [
                      { value: "No", label: "No" },
                      { value: "JRF", label: "JRF" },
                      { value: "SRF", label: "SRF" },
                      { value: "Research Scholar", label: "Research Scholar" },
                    ])}
                    {details.employed === "Yes" && (
                      <>
                        {selectField("employmentType", "Employment type", [
                          { value: "Ad hoc", label: "Ad hoc" },
                          { value: "Temporary", label: "Temporary" },
                          { value: "Permanent", label: "Permanent" },
                          { value: "Other", label: "Other" },
                        ])}
                        {textAreaField({
                          name: "employerAddress",
                          label: "Employer's address",
                        })}
                        {textField({
                          name: "appointmentDate",
                          label: "Appointment date",
                          type: "date",
                        })}
                        {textField({
                          name: "appointmentDuration",
                          label: "Appointment duration",
                        })}
                        {textField({
                          name: "salary",
                          label: "Total salary (INR)",
                          inputMode: "decimal",
                          pattern: "[0-9]+([.][0-9]{1,2})?",
                        })}
                      </>
                    )}
                  </div>
                  <p className="form-guidance">
                    Report ad hoc or temporary employment lasting more than
                    three months.
                  </p>
                </section>

                <section className="form-section" aria-labelledby="declaration-details">
                  <div className="form-section-heading">
                    <span className="form-section-number">05</span>
                    <div>
                      <h3 id="declaration-details">Declarations &amp; academic record</h3>
                      <p>Previous examination results and required declarations</p>
                    </div>
                  </div>
                  <div className="registration-grid">
                    {selectField("disciplinaryAction", "Disciplinary action at last institution?", [
                      { value: "No", label: "No" },
                      { value: "Yes", label: "Yes" },
                    ])}
                    {details.disciplinaryAction === "Yes" &&
                      textAreaField({
                        name: "disciplinaryDetails",
                        label: "Provide disciplinary action details",
                      })}
                    {selectField("chronicDisease", "Any chronic disease at admission?", [
                      { value: "No", label: "No" },
                      { value: "Yes", label: "Yes" },
                    ])}
                    {details.chronicDisease === "Yes" &&
                      textAreaField({
                        name: "diseaseDetails",
                        label: "Provide relevant medical details",
                      })}
                  </div>
                  <div className="academic-records">
                    <h4>Academic record / शैक्षणिक विवरण</h4>
                    <p>
                      Enter the board / college / university, year of passing,
                      and percentage for each completed qualification.
                    </p>
                    <div className="academic-record">
                      <strong>10+2 / Intermediate</strong>
                      <div className="registration-grid">
                        {textField({
                          name: "academic12Board",
                          label: "Board / college",
                          maxLength: null,
                        })}
                        {textField({
                          name: "academic12Year",
                          label: "Year of passing",
                          inputMode: "numeric",
                          maxLength: null,
                        })}
                        {textField({
                          name: "academic12Percentage",
                          label: "Percentage",
                          inputMode: "decimal",
                          maxLength: null,
                        })}
                      </div>
                    </div>
                    {optionalRecordGroups.map(({ prefix, label }) => (
                      <div className="academic-record" key={prefix}>
                        <strong>{label}</strong>
                        <div className="registration-grid">
                          {textField({
                            name: `${prefix}Course`,
                            label: "Degree / course",
                            required: false,
                            maxLength: null,
                          })}
                          {textField({
                            name: `${prefix}Board`,
                            label: "Board / college / university",
                            required: false,
                            maxLength: null,
                          })}
                          {textField({
                            name: `${prefix}Year`,
                            label: "Year of passing",
                            required: false,
                            inputMode: "numeric",
                            maxLength: null,
                          })}
                          {textField({
                            name: `${prefix}Percentage`,
                            label: "Percentage",
                            required: false,
                            inputMode: "decimal",
                            maxLength: null,
                          })}
                        </div>
                      </div>
                    ))}
                    <div className="registration-grid">
                      {fileField({
                        name: "admissionReceipt",
                        label: "Admission fee receipt",
                        required: true,
                      })}
                      {fileField({
                        name: "lastMarksheet",
                        label: "Last examination marksheet",
                        required: true,
                      })}
                      {details.category !== "GEN" &&
                        fileField({
                          name: "categoryCertificate",
                          label: "Caste / disability / domicile certificate",
                          required: true,
                        })}
                    </div>
                  </div>
                </section>

                <section className="form-section" aria-labelledby="undertaking-details">
                  <div className="form-section-heading">
                    <span className="form-section-number">06</span>
                    <div>
                      <h3 id="undertaking-details">Undertaking &amp; signatures</h3>
                      <p>Read and accept each declaration before submitting</p>
                    </div>
                  </div>
                  <div className="declaration-list">
                    {declaration(
                      "declarationTruth",
                      "I declare that the information provided is true and complete. I understand that incorrect or concealed information may result in cancellation or eviction from the hostel.",
                    )}
                    {declaration(
                      "declarationMedicalConsent",
                      "In a medical emergency, I authorize the hostel warden to consent to emergency surgery if advised by a doctor.",
                    )}
                    {declaration(
                      "declarationRules",
                      "I have read and agree to follow the University Hostel rules and instructions, and to pay hostel charges when due.",
                    )}
                    {declaration(
                      "declarationMessSecurity",
                      "I understand that any unclaimed mess security refund after one year of leaving the hostel may be adjusted against dues, with the remaining balance treated as lapsed as stated in the application.",
                    )}
                  </div>
                  <div className="registration-grid signature-grid">
                    {textField({
                      name: "applicantSignature",
                      label: "Type your full name as the applicant's signature",
                    })}
                    {textField({
                      name: "guardianSignature",
                      label: "Type your full name as the parent / guardian signature",
                    })}
                  </div>
                </section>

                <div className="privacy-note">
                  This form collects Aadhaar, contact, family, health,
                  disciplinary, and academic information and stores uploaded
                  files with the application for hostel processing. Submit
                  information only if this portal is approved by BBAU. Contact
                  the hostel administration if you are unsure.
                </div>
                <div className="registration-actions">
                  <Button
                    className="registration-submit"
                    type="submit"
                    disabled={loading}
                  >
                    {loading ? "Submitting..." : "Submit application"}
                    {!loading && <span aria-hidden="true">→</span>}
                  </Button>
                  <span>Review your details before submitting.</span>
                </div>
              </Form>
              <aside className="office-endorsement">
                <h3>For department / hostel office use</h3>
                <p>
                  The university will complete this section after submission.
                </p>
                <div className="office-endorsement-fields">
                  <span>Form number</span>
                  <span>Department</span>
                  <span>Entrance marks</span>
                  <span>Admission-list rank</span>
                  <span>Recommendation</span>
                  <span>Head of Department signature and seal</span>
                </div>
                <strong>
                  Accommodation is limited. Submitting this application does
                  not guarantee hostel admission.
                </strong>
              </aside>
            </>
          )}
        </div>
      </Container>
    </main>
  );
};

export default StudentIntakeView;
