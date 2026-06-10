import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addAdmission } from '../../store';
import { COURSES, CITIES, BATCH_MODES, LEAD_SOURCES, PAYMENT_MODES } from '../../data';
import {
  User, BookOpen, CreditCard, FileText, CheckCircle,
  ChevronRight, ChevronLeft, Upload, Sparkles, GraduationCap
} from 'lucide-react';

const STEPS = [
  { id: 1, label: 'Personal Info', icon: User, desc: 'Tell us about yourself' },
  { id: 2, label: 'Choose Course', icon: BookOpen, desc: 'Pick your learning path' },
  { id: 3, label: 'Payment', icon: CreditCard, desc: 'Fee & payment details' },
  { id: 4, label: 'Documents', icon: FileText, desc: 'KYC & supporting docs' },
  { id: 5, label: 'Confirm', icon: CheckCircle, desc: 'Review and submit' },
];

function StepIndicator({ steps, currentStep }) {
  return (
    <div className="relative flex items-center justify-between mb-10">
      <div className="absolute left-0 right-0 top-4 h-0.5 bg-blue-100 z-0">
        <div
          className="h-full bg-gradient-to-r from-amber-400 to-sc-blue transition-all duration-500"
          style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
        />
      </div>
      {steps.map((step) => {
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

function Field({ label, children, full }) {
  return (
    <div className={full ? 'sm:col-span-2' : ''}>
      <label className="sc-label">{label}</label>
      {children}
    </div>
  );
}

function SectionBanner({ icon: Icon, title, desc, color, bg }) {
  return (
    <div className="flex items-center gap-3 mb-6 p-4 rounded-xl" style={{ background: bg }}>
      <Icon className="w-6 h-6" style={{ color }} />
      <div>
        <div className="font-bold text-sc-blue-dark text-sm">{title}</div>
        <div className="text-xs text-blue-400">{desc}</div>
      </div>
    </div>
  );
}

export default function StudentAdmission() {
  const dispatch = useDispatch();
  const { user } = useSelector(s => s.auth);
  const { list } = useSelector(s => s.admissions);

  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    studentName: user?.name || '',
    phone: '',
    email: user?.email || '',
    city: '',
    course: '',
    batchMode: '',
    leadGenerated: '',
    courseFee: '',
    registrationAmount: '',
    paymentMode: '',
    counsellorName: '',
    counsellorEmail: '',
    aadhar: '',
    reference: '',
    affiliate: '',
    paymentScreenshot: null,
    idProof: null,
    admissionDate: new Date().toISOString().split('T')[0],
    status: 'Pending',
  });
  const [errors, setErrors] = useState({});
  const [uploading, setUploading] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submittedId, setSubmittedId] = useState('');

  const set = (field, val) => setForm(prev => ({ ...prev, [field]: val }));
  const selectedCourse = COURSES.find(c => c.name === form.course);

  const validate = () => {
    const e = {};
    if (step === 1) {
      if (!form.studentName.trim()) e.studentName = 'Required';
      if (!form.phone.match(/^[6-9]\d{9}$/)) e.phone = 'Enter a valid 10-digit mobile number';
      if (!form.city) e.city = 'Please select your city';
    }
    if (step === 2) {
      if (!form.course) e.course = 'Please select a course';
      if (!form.batchMode) e.batchMode = 'Please select a batch mode';
    }
    if (step === 3) {
      if (!form.paymentMode) e.paymentMode = 'Please select a payment mode';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => { if (validate()) setStep(s => s + 1); };
  const prev = () => { setStep(s => s - 1); setErrors({}); };

  const simulateUpload = async (field) => {
    setUploading(field);
    await new Promise(r => setTimeout(r, 1200));
    set(field, 'uploaded_' + field + '.jpg');
    setUploading('');
  };

  const handleSubmit = () => {
    const id = `STU-${String(list.length + 1).padStart(3, '0')}`;
    dispatch(addAdmission({
      ...form,
      id,
      courseFee: Number(form.courseFee),
      registrationAmount: Number(form.registrationAmount),
      submittedByStudent: true,
    }));
    setSubmittedId(id);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex items-center justify-center min-h-[70vh]">
        <div className="text-center animate-scale-in max-w-md mx-auto">
          {/* Success burst */}
          <div className="relative w-28 h-28 mx-auto mb-8">
            <div className="absolute inset-0 rounded-full opacity-20 animate-ping" style={{ background: '#1A3C8F' }} />
            <div className="relative w-28 h-28 rounded-full flex items-center justify-center shadow-2xl"
              style={{ background: 'linear-gradient(135deg, #1A3C8F, #2550B8)' }}>
              <GraduationCap className="w-14 h-14 text-white" />
            </div>
          </div>

          <h2 className="text-3xl font-display font-bold text-sc-blue-dark mb-2">
            You're In! 🎉
          </h2>
          <p className="text-blue-500 mb-1">Your admission form has been submitted</p>
          <p className="text-blue-400 text-sm mb-6">Our team will review and confirm within 24 hours</p>

          <div className="inline-flex flex-col gap-1 bg-green-50 border border-green-200 rounded-2xl px-6 py-4 mb-8">
            <span className="text-xs text-green-600 font-semibold uppercase tracking-wider">Application ID</span>
            <span className="text-2xl font-mono font-bold text-green-700">{submittedId}</span>
            <span className="text-xs text-green-500">Save this for your records</span>
          </div>

          <div className="sc-card text-left mb-6">
            <div className="text-xs font-bold text-sc-blue uppercase tracking-wider mb-3">Summary</div>
            <div className="space-y-2">
              {[
                ['Name', form.studentName],
                ['Course', form.course],
                ['Batch', form.batchMode],
                ['City', form.city],
                ['Status', 'Under Review'],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between text-sm">
                  <span className="text-blue-400">{k}</span>
                  <span className="font-semibold text-sc-blue-dark">{v}</span>
                </div>
              ))}
            </div>
          </div>

          <p className="text-xs text-blue-400">
            📧 A confirmation email will be sent to <strong>{form.email}</strong>
          </p>
        </div>
      </div>
    );
  }

  const progress = ((step - 1) / (STEPS.length - 1)) * 100;

  return (
    <div className="max-w-2xl mx-auto animate-fade-slide-up">
      {/* Welcome header */}
      <div className="mb-8 text-center sm:text-left">
        <p className="text-blue-400 text-sm">Hello, <span className="font-semibold text-sc-blue">{user?.name?.split(' ')[0]}</span> 👋</p>
        <h1 className="text-2xl font-display font-bold text-sc-blue-dark mt-0.5">Complete Your Admission</h1>
        <p className="text-blue-400 text-sm mt-1">Fill in your details to enroll in your dream course at SkillCircle.</p>
      </div>

      <div className="sc-card">
        {/* Progress */}
        <div className="mb-6">
          <div className="flex justify-between text-xs mb-2">
            <span className="text-sc-blue font-semibold">Step {step} of {STEPS.length} — {STEPS[step - 1].label}</span>
            <span className="text-blue-400">{Math.round(progress)}% complete</span>
          </div>
          <div className="h-2 bg-blue-50 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-amber-400 to-sc-blue progress-bar-inner" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <StepIndicator steps={STEPS} currentStep={step} />

        <div className="animate-fade-slide-up" key={step}>

          {/* STEP 1 — Personal Info */}
          {step === 1 && (
            <div>
              <SectionBanner icon={User} title="Personal Information" desc="Your basic contact and location details" color="#1A3C8F" bg="#EEF2FF" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Full Name *">
                  <input className={`sc-input ${errors.studentName ? 'border-red-300' : ''}`}
                    placeholder="Your full name"
                    value={form.studentName}
                    onChange={e => set('studentName', e.target.value)} />
                  {errors.studentName && <p className="text-red-400 text-xs mt-1">{errors.studentName}</p>}
                </Field>
                <Field label="Mobile Number *">
                  <input className={`sc-input ${errors.phone ? 'border-red-300' : ''}`}
                    placeholder="10-digit mobile"
                    value={form.phone}
                    onChange={e => set('phone', e.target.value)}
                    maxLength={10} />
                  {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                </Field>
                <Field label="Email Address">
                  <input type="email" className="sc-input bg-blue-50"
                    value={form.email} readOnly
                    title="Email is set from your account" />
                </Field>
                <Field label="City *">
                  <select className={`sc-input ${errors.city ? 'border-red-300' : ''}`}
                    value={form.city} onChange={e => set('city', e.target.value)}>
                    <option value="">Select your city</option>
                    {CITIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                  {errors.city && <p className="text-red-400 text-xs mt-1">{errors.city}</p>}
                </Field>
                <Field label="How did you hear about us?" full>
                  <select className="sc-input" value={form.leadGenerated} onChange={e => set('leadGenerated', e.target.value)}>
                    <option value="">Select source</option>
                    {LEAD_SOURCES.map(l => <option key={l}>{l}</option>)}
                  </select>
                </Field>
              </div>
            </div>
          )}

          {/* STEP 2 — Course & Batch */}
          {step === 2 && (
            <div>
              <SectionBanner icon={BookOpen} title="Choose Your Course" desc="Pick the course and batch that fits your schedule" color="#D97706" bg="#FFFBEB" />

              {errors.course && <p className="text-red-400 text-xs mb-3">⚠️ {errors.course}</p>}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                {COURSES.map(c => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => { set('course', c.name); set('courseFee', c.fee); }}
                    className={`flex items-start gap-3 p-4 rounded-xl border-2 text-left transition-all duration-200 ${form.course === c.name ? 'border-sc-blue bg-blue-50 shadow-md' : 'border-blue-100 hover:border-sc-blue-light hover:bg-blue-50/30'}`}
                  >
                    <span className="text-2xl mt-0.5">{c.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-sc-blue-dark text-xs leading-tight">{c.name}</div>
                      <div className="text-blue-400 text-[10px] mt-0.5">{c.duration} · {c.level}</div>
                      <div className="text-sc-yellow font-bold text-xs mt-1">₹{(c.fee / 1000).toFixed(0)}K</div>
                    </div>
                    {form.course === c.name && (
                      <CheckCircle className="w-4 h-4 text-sc-blue flex-shrink-0 mt-0.5" />
                    )}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Batch Mode *">
                  <div className="flex gap-2">
                    {BATCH_MODES.map(m => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => set('batchMode', m)}
                        className={`flex-1 py-2.5 rounded-xl text-xs font-semibold border-2 transition-all duration-200 ${form.batchMode === m ? 'border-sc-blue bg-sc-blue text-white' : 'border-blue-100 text-blue-500 hover:border-sc-blue-light'}`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                  {errors.batchMode && <p className="text-red-400 text-xs mt-1">{errors.batchMode}</p>}
                </Field>
                <Field label="Preferred Start Date">
                  <input type="date" className="sc-input" value={form.admissionDate} onChange={e => set('admissionDate', e.target.value)} />
                </Field>
              </div>

              {selectedCourse && (
                <div className="mt-4 p-4 rounded-xl border-2 border-sc-yellow/40" style={{ background: 'linear-gradient(135deg, #FFFBEB, #FFF8DC)' }}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{selectedCourse.icon}</span>
                      <div>
                        <div className="font-bold text-sc-blue-dark text-sm">{selectedCourse.name}</div>
                        <div className="text-xs text-blue-400">{selectedCourse.duration} · {selectedCourse.mode.join(' / ')}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-display font-bold text-sc-blue-dark">₹{selectedCourse.fee.toLocaleString('en-IN')}</div>
                      <div className="text-[10px] text-yellow-600">Course Fee</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 3 — Payment */}
          {step === 3 && (
            <div>
              <SectionBanner icon={CreditCard} title="Payment Details" desc="Registration amount and mode of payment" color="#16A34A" bg="#F0FDF4" />

              {selectedCourse && (
                <div className="mb-5 p-4 rounded-xl" style={{ background: '#F4F6FC' }}>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-blue-600 font-medium">{selectedCourse.name}</span>
                    <span className="font-bold text-sc-blue-dark">₹{selectedCourse.fee.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <Field label="Course Fee (₹)">
                  <input type="number" className="sc-input bg-blue-50" value={form.courseFee} readOnly
                    placeholder="Auto-filled from course" />
                </Field>
                <Field label="Registration Amount (₹)">
                  <input type="number" className="sc-input" value={form.registrationAmount}
                    onChange={e => set('registrationAmount', e.target.value)}
                    placeholder="e.g. 5000" />
                </Field>
              </div>

              <Field label="Mode of Payment *" full>
                <div className="grid grid-cols-3 gap-2">
                  {PAYMENT_MODES.map(m => (
                    <button key={m} type="button"
                      onClick={() => set('paymentMode', m)}
                      className={`py-2.5 rounded-xl text-xs font-semibold border-2 transition-all duration-200 ${form.paymentMode === m ? 'border-green-500 bg-green-500 text-white' : 'border-blue-100 text-blue-500 hover:border-green-300'}`}>
                      {m}
                    </button>
                  ))}
                </div>
                {errors.paymentMode && <p className="text-red-400 text-xs mt-1">{errors.paymentMode}</p>}
              </Field>

              {form.paymentMode && (
                <div className="mt-4 p-4 rounded-xl bg-green-50 border border-green-200 text-sm text-green-700 flex gap-2">
                  <span>✅</span>
                  <span>Payment via <strong>{form.paymentMode}</strong> selected. You'll receive payment instructions after confirmation.</span>
                </div>
              )}
            </div>
          )}

          {/* STEP 4 — Documents */}
          {step === 4 && (
            <div>
              <SectionBanner icon={FileText} title="Documents & KYC" desc="Upload your ID proof and payment screenshot" color="#7C3AED" bg="#F5F3FF" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                <Field label="Aadhaar Number">
                  <input className="sc-input" placeholder="XXXX XXXX XXXX"
                    value={form.aadhar} onChange={e => set('aadhar', e.target.value)} maxLength={14} />
                </Field>
                <Field label="Reference / Promo Code">
                  <input className="sc-input" placeholder="Friend name / code"
                    value={form.reference} onChange={e => set('reference', e.target.value)} />
                </Field>
                <Field label="Affiliate Code" full>
                  <input className="sc-input" placeholder="e.g. SC-AFF-101 (optional)"
                    value={form.affiliate} onChange={e => set('affiliate', e.target.value)} />
                </Field>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: 'Payment Screenshot', field: 'paymentScreenshot', hint: 'UPI / bank transfer proof' },
                  { label: 'ID Proof (Aadhaar / PAN)', field: 'idProof', hint: 'Clear scan or photo' },
                ].map(({ label, field, hint }) => (
                  <div key={field}>
                    <label className="sc-label">{label}</label>
                    <div className="upload-zone" onClick={() => !uploading && simulateUpload(field)}>
                      {form[field] ? (
                        <div className="flex flex-col items-center gap-2 text-green-600 py-2">
                          <CheckCircle className="w-8 h-8" />
                          <span className="text-xs font-semibold">Uploaded ✓</span>
                          <span className="text-[10px] text-green-500">{form[field]}</span>
                        </div>
                      ) : uploading === field ? (
                        <div className="flex flex-col items-center gap-2 text-sc-blue py-2">
                          <div className="w-8 h-8 border-2 border-sc-blue border-t-transparent rounded-full animate-spin" />
                          <span className="text-xs">Uploading...</span>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-2 text-blue-300 py-2">
                          <Upload className="w-8 h-8" />
                          <span className="text-xs font-medium">Click to upload</span>
                          <span className="text-[10px]">{hint}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-xs text-blue-400 mt-4 text-center">
                🔒 Your documents are encrypted and stored securely. Only used for verification purposes.
              </p>
            </div>
          )}

          {/* STEP 5 — Review */}
          {step === 5 && (
            <div>
              <SectionBanner icon={CheckCircle} title="Review Your Application" desc="Please verify all details before submitting" color="#16A34A" bg="#F0FDF4" />

              <div className="space-y-4">
                {[
                  {
                    title: '👤 Personal Details',
                    bg: '#EEF2FF',
                    fields: [
                      ['Name', form.studentName], ['Phone', form.phone],
                      ['Email', form.email], ['City', form.city],
                      ['Lead Source', form.leadGenerated || '—'],
                    ]
                  },
                  {
                    title: '📚 Course & Batch',
                    bg: '#FFFBEB',
                    fields: [
                      ['Course', form.course || '—'],
                      ['Batch Mode', form.batchMode || '—'],
                      ['Preferred Date', form.admissionDate],
                    ]
                  },
                  {
                    title: '💳 Payment',
                    bg: '#F0FDF4',
                    fields: [
                      ['Course Fee', form.courseFee ? `₹${Number(form.courseFee).toLocaleString('en-IN')}` : '—'],
                      ['Registration', form.registrationAmount ? `₹${Number(form.registrationAmount).toLocaleString('en-IN')}` : '—'],
                      ['Payment Mode', form.paymentMode || '—'],
                    ]
                  },
                  {
                    title: '📎 Documents',
                    bg: '#F5F3FF',
                    fields: [
                      ['Aadhaar', form.aadhar || '—'],
                      ['Reference', form.reference || '—'],
                      ['Payment Screenshot', form.paymentScreenshot ? '✅ Uploaded' : '—'],
                      ['ID Proof', form.idProof ? '✅ Uploaded' : '—'],
                    ]
                  },
                ].map(section => (
                  <div key={section.title} className="p-4 rounded-xl" style={{ background: section.bg }}>
                    <div className="font-bold text-sc-blue-dark text-sm mb-3">{section.title}</div>
                    <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                      {section.fields.map(([k, v]) => (
                        <div key={k}>
                          <div className="text-[10px] text-blue-400">{k}</div>
                          <div className="text-sm font-semibold text-sc-blue-dark">{v}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 p-4 rounded-xl border border-sc-yellow/40 bg-yellow-50 text-xs text-yellow-800">
                <strong>Note:</strong> Your application status will be set to <strong>"Pending"</strong> until reviewed by our admissions team. You'll be notified within 24 hours.
              </div>
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-blue-50">
          <button
            onClick={prev}
            disabled={step === 1}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl border-2 border-blue-100 text-blue-500 font-semibold text-sm hover:border-sc-blue hover:text-sc-blue transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" /> Back
          </button>

          {/* Step dots */}
          <div className="flex items-center gap-2">
            {STEPS.map(s => (
              <div key={s.id} className={`h-2 rounded-full transition-all duration-300 ${s.id === step ? 'w-5 bg-sc-blue' : s.id < step ? 'w-2 bg-amber-400' : 'w-2 bg-blue-100'}`} />
            ))}
          </div>

          {step < 5 ? (
            <button onClick={next} className="sc-btn-primary flex items-center gap-2 text-sm">
              Next <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-sc-blue-dark shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
              style={{ background: 'linear-gradient(135deg, #F5C518, #E0B000)' }}
            >
              <Sparkles className="w-4 h-4" /> Submit Application
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
