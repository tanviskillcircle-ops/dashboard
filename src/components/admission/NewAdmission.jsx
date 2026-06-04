import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addAdmission } from '../../store';
import { COURSES, CITIES, BATCH_MODES, LEAD_SOURCES, PAYMENT_MODES, COUNSELLORS } from '../../data';
import {
  User, BookOpen, CreditCard, FileText, CheckCircle,
  ChevronRight, ChevronLeft, Upload, Sparkles
} from 'lucide-react';

const STEPS = [
  { id: 1, label: 'Student Info', icon: User, desc: 'Personal details' },
  { id: 2, label: 'Course & Batch', icon: BookOpen, desc: 'Enrollment details' },
  { id: 3, label: 'Payment', icon: CreditCard, desc: 'Fee & payment info' },
  { id: 4, label: 'Documents', icon: FileText, desc: 'KYC & references' },
  { id: 5, label: 'Review', icon: CheckCircle, desc: 'Confirm & submit' },
];

const INIT = {
  studentName: '', phone: '', email: '', city: '',
  course: '', batchMode: '', leadGenerated: '',
  courseFee: '', registrationAmount: '', paymentMode: '',
  counsellorName: '', counsellorEmail: '',
  aadhar: '', reference: '', affiliate: '',
  paymentScreenshot: null, admissionDate: new Date().toISOString().split('T')[0],
  status: 'Active',
};

function StepIndicator({ steps, currentStep }) {
  return (
    <div className="relative flex items-center justify-between mb-10">
      {/* Line */}
      <div className="absolute left-0 right-0 top-4 h-0.5 bg-blue-100 z-0">
        <div
          className="h-full bg-gradient-to-r from-sc-blue to-sc-blue-light transition-all duration-500"
          style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
        />
      </div>
      {steps.map((step, i) => {
        const done = currentStep > step.id;
        const active = currentStep === step.id;
        return (
          <div key={step.id} className="relative z-10 flex flex-col items-center gap-1.5">
            <div className={`step-dot shadow-md ${done ? 'bg-sc-blue text-white scale-110' : active ? 'bg-sc-yellow text-sc-blue-dark scale-110 ring-4 ring-yellow-200' : 'bg-white border-2 border-blue-100 text-blue-300'}`}>
              {done ? <CheckCircle className="w-4 h-4" /> : <step.icon className="w-4 h-4" />}
            </div>
            <span className={`hidden sm:block text-[10px] font-semibold uppercase tracking-wider ${active ? 'text-sc-blue' : done ? 'text-sc-blue-light' : 'text-blue-300'}`}>
              {step.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function FieldGroup({ children, title }) {
  return (
    <div className="mb-6">
      {title && <div className="flex items-center gap-2 mb-4"><div className="w-1 h-5 rounded-full bg-sc-yellow" /><h4 className="text-sm font-bold text-sc-blue uppercase tracking-wider">{title}</h4></div>}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {children}
      </div>
    </div>
  );
}

function Field({ label, children, full }) {
  return (
    <div className={full ? 'sm:col-span-2' : ''}>
      <label className="sc-label">{label}</label>
      {children}
    </div>
  );
}

export default function NewAdmission() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector(s => s.auth);
  const { list } = useSelector(s => s.admissions);

  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    ...INIT,
    counsellorName: user?.role === 'counsellor' ? user.name : '',
    counsellorEmail: user?.role === 'counsellor' ? user.email : '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [errors, setErrors] = useState({});

  const set = (field, val) => setForm(prev => ({ ...prev, [field]: val }));

  const selectedCourse = COURSES.find(c => c.name === form.course);

  const validate = () => {
    const e = {};
    if (step === 1) {
      if (!form.studentName.trim()) e.studentName = 'Required';
      if (!form.phone.match(/^[6-9]\d{9}$/)) e.phone = 'Invalid phone';
      if (!form.city) e.city = 'Required';
    }
    if (step === 2) {
      if (!form.course) e.course = 'Required';
      if (!form.batchMode) e.batchMode = 'Required';
    }
    if (step === 3) {
      if (!form.courseFee) e.courseFee = 'Required';
      if (!form.paymentMode) e.paymentMode = 'Required';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => { if (validate()) setStep(s => s + 1); };
  const prev = () => setStep(s => s - 1);

  const handleSubmit = () => {
    const id = `ADM-${String(list.length + 1).padStart(3, '0')}`;
    dispatch(addAdmission({ ...form, id, courseFee: Number(form.courseFee), registrationAmount: Number(form.registrationAmount) }));
    setSubmitted(true);
  };

  const simulateUpload = async (field) => {
    setUploading(true);
    await new Promise(r => setTimeout(r, 1200));
    set(field, 'uploaded_file.jpg');
    setUploading(false);
  };

  if (submitted) {
    return (
      <div className="flex items-center justify-center min-h-[70vh]">
        <div className="text-center animate-scale-in">
          <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl" style={{ background: 'linear-gradient(135deg, #1A3C8F, #2550B8)' }}>
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-3xl font-display font-bold text-sc-blue-dark mb-2">Admission Confirmed! 🎉</h2>
          <p className="text-blue-400 mb-2">{form.studentName} is now enrolled in</p>
          <p className="font-semibold text-sc-blue text-lg mb-8">{form.course}</p>
          <div className="inline-flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 rounded-xl px-4 py-2 text-sm mb-8">
            <Sparkles className="w-4 h-4" /> ID: ADM-{String(list.length).padStart(3, '0')}
          </div>
          <div className="flex gap-3 justify-center">
            <button onClick={() => { setSubmitted(false); setStep(1); setForm({ ...INIT }); }} className="sc-btn-primary">
              + New Admission
            </button>
            <button onClick={() => navigate('/admissions')} className="sc-btn-yellow">
              View All Admissions
            </button>
          </div>
        </div>
      </div>
    );
  }

  const progress = ((step - 1) / (STEPS.length - 1)) * 100;

  return (
    <div className="max-w-3xl mx-auto animate-fade-slide-up">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-display font-bold text-sc-blue-dark">New Admission</h1>
        <p className="text-blue-400 text-sm mt-1">Complete all steps to enroll a new student</p>
      </div>

      <div className="sc-card">
        {/* Progress bar */}
        <div className="mb-6">
          <div className="flex justify-between text-xs mb-2">
            <span className="text-sc-blue font-semibold">Step {step} of {STEPS.length}</span>
            <span className="text-blue-400">{Math.round(progress)}% complete</span>
          </div>
          <div className="h-2 bg-blue-50 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-sc-blue to-sc-blue-light progress-bar-inner" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <StepIndicator steps={STEPS} currentStep={step} />

        {/* Step Content */}
        <div className="animate-fade-slide-up" key={step}>
          {step === 1 && (
            <div>
              <div className="flex items-center gap-3 mb-6 p-4 rounded-xl" style={{ background: 'linear-gradient(135deg, #EEF2FF, #F0F7FF)' }}>
                <User className="w-6 h-6 text-sc-blue" />
                <div>
                  <div className="font-bold text-sc-blue-dark text-sm">Student Information</div>
                  <div className="text-xs text-blue-400">Fill in the student's personal details</div>
                </div>
              </div>
              <FieldGroup>
                <Field label="Full Name *">
                  <input className={`sc-input ${errors.studentName ? 'border-red-300' : ''}`} placeholder="e.g. Priya Sharma" value={form.studentName} onChange={e => set('studentName', e.target.value)} />
                  {errors.studentName && <p className="text-red-400 text-xs mt-1">{errors.studentName}</p>}
                </Field>
                <Field label="Phone Number *">
                  <input className={`sc-input ${errors.phone ? 'border-red-300' : ''}`} placeholder="10-digit mobile" value={form.phone} onChange={e => set('phone', e.target.value)} maxLength={10} />
                  {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                </Field>
                <Field label="Email Address">
                  <input type="email" className="sc-input" placeholder="student@email.com" value={form.email} onChange={e => set('email', e.target.value)} />
                </Field>
                <Field label="City *">
                  <select className={`sc-input ${errors.city ? 'border-red-300' : ''}`} value={form.city} onChange={e => set('city', e.target.value)}>
                    <option value="">Select City</option>
                    {CITIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                  {errors.city && <p className="text-red-400 text-xs mt-1">{errors.city}</p>}
                </Field>
                <Field label="Admission Date" full>
                  <input type="date" className="sc-input" value={form.admissionDate} onChange={e => set('admissionDate', e.target.value)} />
                </Field>
              </FieldGroup>
            </div>
          )}

          {step === 2 && (
            <div>
              <div className="flex items-center gap-3 mb-6 p-4 rounded-xl" style={{ background: 'linear-gradient(135deg, #FFFBEB, #FFF8DC)' }}>
                <BookOpen className="w-6 h-6 text-yellow-600" />
                <div>
                  <div className="font-bold text-sc-blue-dark text-sm">Course & Batch Details</div>
                  <div className="text-xs text-blue-400">Select course, batch mode and lead source</div>
                </div>
              </div>

              {/* Course Selector as cards */}
              <div className="mb-5">
                <label className="sc-label">Select Course *</label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {COURSES.slice(0, 6).map(c => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => { set('course', c.name); set('courseFee', c.fee); }}
                      className={`flex items-center gap-2 p-3 rounded-xl border-2 text-left transition-all duration-200 text-xs ${form.course === c.name ? 'border-sc-blue bg-blue-50 shadow-md' : 'border-blue-100 hover:border-sc-blue-light'}`}
                    >
                      <span className="text-lg">{c.icon}</span>
                      <div>
                        <div className="font-semibold text-sc-blue-dark text-xs leading-tight">{c.name}</div>
                        <div className="text-blue-400 text-[10px]">₹{(c.fee / 1000).toFixed(0)}K · {c.duration}</div>
                      </div>
                    </button>
                  ))}
                </div>
                {errors.course && <p className="text-red-400 text-xs mt-1">{errors.course}</p>}
              </div>

              <FieldGroup>
                <Field label="Batch Mode *">
                  <select className={`sc-input ${errors.batchMode ? 'border-red-300' : ''}`} value={form.batchMode} onChange={e => set('batchMode', e.target.value)}>
                    <option value="">Select Mode</option>
                    {BATCH_MODES.map(m => <option key={m}>{m}</option>)}
                  </select>
                </Field>
                <Field label="Lead Generated Via">
                  <select className="sc-input" value={form.leadGenerated} onChange={e => set('leadGenerated', e.target.value)}>
                    <option value="">Select Source</option>
                    {LEAD_SOURCES.map(l => <option key={l}>{l}</option>)}
                  </select>
                </Field>
              </FieldGroup>

              <FieldGroup title="Counsellor Details">
                <Field label="Counsellor Name">
                  {user?.role === 'counsellor' ? (
                    <input className="sc-input bg-blue-50" value={form.counsellorName} readOnly />
                  ) : (
                    <select className="sc-input" value={form.counsellorName} onChange={e => {
                      const c = COUNSELLORS.find(c => c.name === e.target.value);
                      set('counsellorName', e.target.value);
                      if (c) set('counsellorEmail', c.email);
                    }}>
                      <option value="">Select Counsellor</option>
                      {COUNSELLORS.map(c => <option key={c.email}>{c.name}</option>)}
                    </select>
                  )}
                </Field>
                <Field label="Counsellor Email">
                  <input type="email" className="sc-input bg-blue-50" value={form.counsellorEmail} readOnly placeholder="Auto-filled" />
                </Field>
              </FieldGroup>
            </div>
          )}

          {step === 3 && (
            <div>
              <div className="flex items-center gap-3 mb-6 p-4 rounded-xl" style={{ background: 'linear-gradient(135deg, #F0FDF4, #ECFDF5)' }}>
                <CreditCard className="w-6 h-6 text-green-600" />
                <div>
                  <div className="font-bold text-sc-blue-dark text-sm">Payment Information</div>
                  <div className="text-xs text-blue-400">Fee structure and payment method</div>
                </div>
              </div>

              {selectedCourse && (
                <div className="mb-5 p-4 rounded-xl border-2 border-sc-yellow/30" style={{ background: 'linear-gradient(135deg, #FFFBEB, #FFF8DC)' }}>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs font-semibold text-yellow-700 uppercase tracking-wider">Auto-filled from course</div>
                      <div className="text-sc-blue-dark font-bold mt-0.5">{selectedCourse.name}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-display font-bold text-sc-blue-dark">₹{selectedCourse.fee.toLocaleString('en-IN')}</div>
                      <div className="text-xs text-yellow-600">Course Fee</div>
                    </div>
                  </div>
                </div>
              )}

              <FieldGroup>
                <Field label="Course Fee (₹) *">
                  <input type="number" className="sc-input" value={form.courseFee} onChange={e => set('courseFee', e.target.value)} placeholder="e.g. 45000" />
                </Field>
                <Field label="Registration Amount (₹)">
                  <input type="number" className="sc-input" value={form.registrationAmount} onChange={e => set('registrationAmount', e.target.value)} placeholder="e.g. 5000" />
                </Field>
                <Field label="Mode of Payment *" full>
                  <div className="grid grid-cols-3 gap-2">
                    {PAYMENT_MODES.map(m => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => set('paymentMode', m)}
                        className={`py-2.5 rounded-xl text-xs font-semibold border-2 transition-all duration-200 ${form.paymentMode === m ? 'border-sc-blue bg-sc-blue text-white' : 'border-blue-100 text-blue-500 hover:border-sc-blue-light'}`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </Field>
                <Field label="Admission Status" full>
                  <div className="grid grid-cols-3 gap-2">
                    {['Active', 'Pending', 'Cancelled'].map(s => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => set('status', s)}
                        className={`py-2.5 rounded-xl text-xs font-semibold border-2 transition-all duration-200 ${form.status === s ? (s === 'Active' ? 'border-green-500 bg-green-500 text-white' : s === 'Pending' ? 'border-yellow-400 bg-yellow-400 text-sc-blue-dark' : 'border-red-400 bg-red-400 text-white') : 'border-blue-100 text-blue-500 hover:border-blue-300'}`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </Field>
              </FieldGroup>
            </div>
          )}

          {step === 4 && (
            <div>
              <div className="flex items-center gap-3 mb-6 p-4 rounded-xl" style={{ background: 'linear-gradient(135deg, #F5F3FF, #EDE9FE)' }}>
                <FileText className="w-6 h-6 text-purple-600" />
                <div>
                  <div className="font-bold text-sc-blue-dark text-sm">Documents & References</div>
                  <div className="text-xs text-blue-400">KYC documents and affiliate info</div>
                </div>
              </div>

              <FieldGroup>
                <Field label="Aadhaar Number">
                  <input className="sc-input" placeholder="XXXX XXXX XXXX" value={form.aadhar} onChange={e => set('aadhar', e.target.value)} maxLength={14} />
                </Field>
                <Field label="Reference">
                  <input className="sc-input" placeholder="How did they hear about us?" value={form.reference} onChange={e => set('reference', e.target.value)} />
                </Field>
                <Field label="Affiliate Code">
                  <input className="sc-input" placeholder="e.g. SC-AFF-101" value={form.affiliate} onChange={e => set('affiliate', e.target.value)} />
                </Field>
              </FieldGroup>

              {/* Upload zones */}
              <div className="grid grid-cols-2 gap-4 mt-2">
                {[
                  { label: 'Payment Screenshot', field: 'paymentScreenshot' },
                  { label: 'ID Proof Upload', field: 'idProof' },
                ].map(({ label, field }) => (
                  <div key={field}>
                    <label className="sc-label">{label}</label>
                    <div
                      className="upload-zone"
                      onClick={() => !uploading && simulateUpload(field)}
                    >
                      {form[field] ? (
                        <div className="flex flex-col items-center gap-2 text-green-600">
                          <CheckCircle className="w-8 h-8" />
                          <span className="text-xs font-semibold">Uploaded ✓</span>
                        </div>
                      ) : uploading ? (
                        <div className="flex flex-col items-center gap-2 text-sc-blue">
                          <div className="w-8 h-8 border-2 border-sc-blue border-t-transparent rounded-full animate-spin" />
                          <span className="text-xs">Uploading...</span>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-2 text-blue-300">
                          <Upload className="w-8 h-8" />
                          <span className="text-xs font-medium">Click to upload</span>
                          <span className="text-[10px]">PNG, JPG, PDF</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 5 && (
            <div>
              <div className="flex items-center gap-3 mb-6 p-4 rounded-xl" style={{ background: 'linear-gradient(135deg, #F0FDF4, #DCFCE7)' }}>
                <CheckCircle className="w-6 h-6 text-green-600" />
                <div>
                  <div className="font-bold text-sc-blue-dark text-sm">Review & Confirm</div>
                  <div className="text-xs text-blue-400">Check all details before submitting</div>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  {
                    title: 'Student Details', color: '#EEF2FF',
                    fields: [
                      ['Name', form.studentName], ['Phone', form.phone],
                      ['Email', form.email || '—'], ['City', form.city],
                    ]
                  },
                  {
                    title: 'Course & Batch', color: '#FFFBEB',
                    fields: [
                      ['Course', form.course], ['Batch Mode', form.batchMode],
                      ['Lead Source', form.leadGenerated || '—'], ['Counsellor', form.counsellorName || '—'],
                    ]
                  },
                  {
                    title: 'Payment', color: '#F0FDF4',
                    fields: [
                      ['Course Fee', form.courseFee ? `₹${Number(form.courseFee).toLocaleString('en-IN')}` : '—'],
                      ['Registration', form.registrationAmount ? `₹${Number(form.registrationAmount).toLocaleString('en-IN')}` : '—'],
                      ['Payment Mode', form.paymentMode || '—'], ['Status', form.status],
                    ]
                  },
                ].map(section => (
                  <div key={section.title} className="p-4 rounded-xl" style={{ background: section.color }}>
                    <div className="text-xs font-bold text-sc-blue uppercase tracking-wider mb-3">{section.title}</div>
                    <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                      {section.fields.map(([k, v]) => (
                        <div key={k}>
                          <div className="text-[10px] text-blue-400">{k}</div>
                          <div className="text-sm font-semibold text-sc-blue-dark">{v || '—'}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-blue-50">
          <button
            onClick={prev}
            disabled={step === 1}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl border-2 border-blue-100 text-blue-500 font-semibold text-sm hover:border-sc-blue hover:text-sc-blue transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" /> Back
          </button>
          <div className="flex items-center gap-2">
            {STEPS.map(s => (
              <div key={s.id} className={`w-2 h-2 rounded-full transition-all duration-300 ${s.id === step ? 'bg-sc-blue w-5' : s.id < step ? 'bg-sc-blue-light' : 'bg-blue-100'}`} />
            ))}
          </div>
          {step < 5 ? (
            <button onClick={next} className="sc-btn-primary flex items-center gap-2 text-sm">
              Next <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button onClick={handleSubmit} className="sc-btn-yellow flex items-center gap-2 text-sm">
              <Sparkles className="w-4 h-4" /> Confirm Admission
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
