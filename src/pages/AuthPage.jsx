import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Check, ArrowRight, Utensils, Building2, Bike } from 'lucide-react';
import { ROLES } from '../data/dashboardData';
import { useApp } from '../context/AppContext';
import './AuthPage.css';

const ROLE_ICONS = {
  donor: Utensils,
  ngo: Building2,
  volunteer: Bike,
};

export default function AuthPage() {
  const [searchParams] = useSearchParams();
  const initialMode = searchParams.get('mode') === 'register' ? 'register' : 'signin';
  const initialRole = searchParams.get('role');

  const [mode, setMode] = useState(initialMode);
  const [selectedRole, setSelectedRole] = useState(
    ROLES.some((r) => r.id === initialRole) ? initialRole : 'donor'
  );
  const [form, setForm] = useState({
    name: '',
    organisation: '',
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});

  const { signIn } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    const paramMode = searchParams.get('mode');
    const paramRole = searchParams.get('role');
    if (paramMode === 'register' || paramMode === 'signin') {
      setMode(paramMode);
    }
    if (paramRole && ROLES.some((r) => r.id === paramRole)) {
      setSelectedRole(paramRole);
    }
  }, [searchParams]);

  const activeRoleObj = ROLES.find((r) => r.id === selectedRole) || ROLES[0];

  const validate = () => {
    const next = {};
    if (mode === 'register' && !form.name.trim()) {
      next.name = 'Please enter your full name.';
    }
    if (
      mode === 'register' &&
      selectedRole !== 'volunteer' &&
      !form.organisation.trim()
    ) {
      next.organisation =
        selectedRole === 'donor'
          ? 'Enter your restaurant, canteen, or kitchen name.'
          : 'Enter your NGO or community kitchen name.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Enter a valid email address.';
    }
    if (!form.password || form.password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const displayName =
      form.name.trim() ||
      form.email.split('@')[0].replace(/[^a-zA-Z0-9]/g, ' ');

    signIn({
      name: displayName,
      email: form.email.trim(),
      organisation:
        form.organisation.trim() ||
        (selectedRole === 'donor'
          ? 'Nalanda Campus Canteen'
          : selectedRole === 'ngo'
          ? 'Asha Community Kitchen'
          : 'Independent Volunteer'),
      role: selectedRole,
    });
    navigate('/dashboard');
  };

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  return (
    <div className="auth-page">
      <div className="container auth-layout">
        {/* Left column: Role selector & explanation */}
        <div className="auth-roles-panel">
          <span className="index-tag">
            <span className="index-tag__dot" />
            {mode === 'register' ? 'Step 01 · Choose Your Role' : 'Role Preview Access'}
          </span>
          <h1 className="auth-title">
            {mode === 'register'
              ? 'Join the Dorayaki network.'
              : 'Welcome back to Dorayaki.'}
          </h1>
          <p className="auth-subtitle">
            {mode === 'register'
              ? 'Select how you participate in food redistribution. Each role unlocks a tailored dispatch workspace.'
              : 'Sign in to open your role-specific dashboard preview. No backend account is required for this demo.'}
          </p>

          <div className="role-cards" role="radiogroup" aria-label="Select account role">
            {ROLES.map((role) => {
              const Icon = ROLE_ICONS[role.id];
              const isSelected = selectedRole === role.id;
              return (
                <button
                  key={role.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  className={`role-card ${isSelected ? 'role-card--selected' : ''}`}
                  onClick={() => setSelectedRole(role.id)}
                >
                  <div className="role-card__top">
                    <span className="role-card__icon">
                      <Icon size={18} />
                    </span>
                    <div className="role-card__titles">
                      <span className="role-card__title">{role.title}</span>
                      <span className="role-card__sub">{role.subtitle}</span>
                    </div>
                    <span className="role-card__check">
                      {isSelected && <Check size={14} strokeWidth={2.6} />}
                    </span>
                  </div>
                  <p className="role-card__desc">{role.description}</p>
                </button>
              );
            })}
          </div>

          <div className="role-capabilities">
            <span className="role-capabilities__heading">
              Capabilities for {activeRoleObj.title}:
            </span>
            <ul>
              {activeRoleObj.capabilities.map((cap) => (
                <li key={cap}>
                  <Check size={14} />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right column: Auth form */}
        <div className="auth-form-card">
          <div className="auth-tabs">
            <button
              type="button"
              className={`auth-tab ${mode === 'signin' ? 'auth-tab--active' : ''}`}
              onClick={() => {
                setMode('signin');
                setErrors({});
              }}
            >
              Sign in
            </button>
            <button
              type="button"
              className={`auth-tab ${mode === 'register' ? 'auth-tab--active' : ''}`}
              onClick={() => {
                setMode('register');
                setErrors({});
              }}
            >
              Create account
            </button>
          </div>

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            {mode === 'register' && (
              <>
                <div className="form-field">
                  <label htmlFor="auth-name">Full name *</label>
                  <input
                    id="auth-name"
                    type="text"
                    placeholder="e.g. Ananya Rao"
                    value={form.name}
                    onChange={(e) => updateField('name', e.target.value)}
                  />
                  {errors.name && <span className="form-error">{errors.name}</span>}
                </div>

                {selectedRole !== 'volunteer' && (
                  <div className="form-field">
                    <label htmlFor="auth-org">
                      {selectedRole === 'donor'
                        ? 'Kitchen / Restaurant / Canteen name *'
                        : 'NGO / Recovery organisation name *'}
                    </label>
                    <input
                      id="auth-org"
                      type="text"
                      placeholder={
                        selectedRole === 'donor'
                          ? 'e.g. Nalanda Campus Canteen'
                          : 'e.g. Asha Community Kitchen'
                      }
                      value={form.organisation}
                      onChange={(e) => updateField('organisation', e.target.value)}
                    />
                    {errors.organisation && (
                      <span className="form-error">{errors.organisation}</span>
                    )}
                  </div>
                )}
              </>
            )}

            <div className="form-field">
              <label htmlFor="auth-email">Email address *</label>
              <input
                id="auth-email"
                type="email"
                placeholder="you@organisation.org"
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
              />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="auth-password">Password *</label>
              <input
                id="auth-password"
                type="password"
                placeholder="Minimum 6 characters"
                value={form.password}
                onChange={(e) => updateField('password', e.target.value)}
              />
              {errors.password && <span className="form-error">{errors.password}</span>}
            </div>

            <button type="submit" className="btn btn--primary auth-submit">
              {mode === 'register'
                ? `Continue as ${activeRoleObj.shortLabel}`
                : `Sign in to ${activeRoleObj.shortLabel} preview`}
              <ArrowRight size={16} />
            </button>

            <p className="auth-demo-note">
              Frontend demonstration only — credentials are validated locally and
              open the interactive {activeRoleObj.title} dashboard preview.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
