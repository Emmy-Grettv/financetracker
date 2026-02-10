'use client';

import React from 'react';
import { Formik, Form, FormikHelpers, useFormikContext } from 'formik';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import InputField from '@/components/InputField';
import Button from '@/components/Button';
import { loginSchema, LoginFormData } from '@/utils/validation';
import { User, Shield, Mail, ArrowRight, CheckCircle } from 'lucide-react';

// Demo accounts data
const DEMO_ACCOUNTS = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
    role: 'Regular User',
    avatar: { type: 'user', color: 'text-blue-500', bg: 'bg-blue-100' }
  },
  {
    id: '2',
    name: 'Jane Smith', 
    email: 'jane@example.com',
    password: 'password123',
    role: 'Regular User',
    avatar: { type: 'user', color: 'text-purple-500', bg: 'bg-purple-100' }
  },
  {
    id: '3',
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'admin123',
    role: 'Administrator',
    avatar: { type: 'admin', color: 'text-green-500', bg: 'bg-green-100' }
  }
];

const OTPVerification: React.FC<{
  email: string;
  onVerify: (otp: string) => void;
  onCancel: () => void;
  loading: boolean;
}> = ({ email, onVerify, onCancel, loading }) => {
  const [otp, setOtp] = React.useState(['', '', '', '', '', '', '']);
  const input1Ref = React.useRef<HTMLInputElement>(null);
  const input2Ref = React.useRef<HTMLInputElement>(null);
  const input3Ref = React.useRef<HTMLInputElement>(null);
  const input4Ref = React.useRef<HTMLInputElement>(null);
  const input5Ref = React.useRef<HTMLInputElement>(null);
  const input6Ref = React.useRef<HTMLInputElement>(null);

  const handleInputChange = (index: number, value: string) => {
    if (value.length > 1) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      const refs = [input1Ref, input2Ref, input3Ref, input4Ref, input5Ref, input6Ref];
      const nextInput = refs[index + 1].current;
      if (nextInput) {
        nextInput.focus();
      }
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const refs = [input1Ref, input2Ref, input3Ref, input4Ref, input5Ref, input6Ref];
      const prevInput = refs[index - 1].current;
      if (prevInput) {
        prevInput.focus();
      }
    }
  };

  const handleSubmit = () => {
    const otpString = otp.join('');
    if (otpString.length === 6) {
      onVerify(otpString);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-xl p-8">
      <div className="text-center mb-6">
        <div className="mx-auto h-16 w-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
          <Mail className="h-8 w-8 text-blue-600" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Verify Your Email</h3>
        <p className="text-gray-600 mb-2">
          We sent a 6-digit code to<br />
          <span className="font-medium text-gray-900">{email}</span>
        </p>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-4">
          <p className="text-sm text-amber-800">
            <strong>Demo OTP:</strong> 123456
          </p>
        </div>
      </div>

      <div className="space-y-6">
        <div className="flex justify-center space-x-2">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={
                index === 0 ? input1Ref :
                index === 1 ? input2Ref :
                index === 2 ? input3Ref :
                index === 3 ? input4Ref :
                index === 4 ? input5Ref :
                input6Ref
              }
              type="text"
              maxLength={1}
              value={digit}
              onChange={(e) => handleInputChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className="w-12 h-12 text-center text-xl font-semibold border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors"
            />
          ))}
        </div>

        <div className="flex space-x-3">
          <Button
            type="button"
            onClick={onCancel}
            variant="outline"
            className="flex-1"
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleSubmit}
            loading={loading}
            disabled={loading || otp.join('').length !== 6}
            className="flex-1"
          >
            Verify
          </Button>
        </div>

        <div className="text-center">
          <p className="text-sm text-gray-600">
            Didn't receive the code?{' '}
            <button type="button" className="text-blue-600 hover:text-blue-500 font-medium">
              Resend
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [showOTP, setShowOTP] = React.useState(false);
  const [selectedDemoEmail, setSelectedDemoEmail] = React.useState<string | null>(null);
  const formikRef = React.useRef<any>(null);

  const initialValues: LoginFormData = {
    email: '',
    password: '',
  };

  const handleSubmit = async (
    values: LoginFormData,
    { resetForm }: FormikHelpers<LoginFormData>
  ) => {
    setIsSubmitting(true);
    setError(null);

    try {
      const result = await login(values.email, values.password);
      
      if (result.success) {
        resetForm();
        router.push('/dashboard');
      } else {
        setError(result.error || 'Login failed');
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const fillDemoAccount = (email: string, password: string) => {
    if (formikRef.current) {
      formikRef.current.setFieldValue('email', email);
      formikRef.current.setFieldValue('password', password);
      setSelectedDemoEmail(email);
    }
  };

  const handleOTPVerify = (otp: string) => {
    // For demo purposes, accept "123456" as valid OTP
    if (otp === '123456') {
      setShowOTP(false);
      // Show success message then auto-login
      const demoAccount = DEMO_ACCOUNTS.find(acc => acc.email === selectedDemoEmail);
      if (demoAccount) {
        login(demoAccount.email, demoAccount.password).then(() => {
          router.push('/dashboard');
        });
      }
    } else {
      // Show error for invalid OTP
      alert('Invalid OTP. For demo, use: 123456');
    }
  };

  const handleLoginWithOTP = (email: string) => {
    setSelectedDemoEmail(email);
    setShowOTP(true);
  };

  if (showOTP && selectedDemoEmail) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full">
          <OTPVerification
            email={selectedDemoEmail}
            onVerify={handleOTPVerify}
            onCancel={() => setShowOTP(false)}
            loading={false}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex min-h-screen">
        {/* Left Side - Demo Accounts */}
        <div className="hidden lg:flex lg:w-5/12 bg-gradient-to-br from-slate-800 to-slate-900 p-12 flex-col justify-center fixed left-0 top-0 h-full">
          <div className="max-w-md mx-auto w-full">
            <div className="text-center mb-8">
              <div className="mx-auto h-20 w-20 bg-blue-600/20 backdrop-blur rounded-2xl flex items-center justify-center mb-6">
                <Shield className="h-12 w-12 text-blue-400" />
              </div>
              <h1 className="text-4xl font-bold text-white mb-4">
                CashMate
              </h1>
              <p className="text-slate-300 text-lg">
                Experience seamless financial management
              </p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-6 border border-slate-700">
              <h3 className="text-white font-semibold mb-4 flex items-center">
                <User className="h-5 w-5 mr-2" />
                Quick Demo Access
              </h3>
              <p className="text-slate-300 text-sm mb-4">
                Click any account to auto-fill credentials
              </p>
              <div className="grid grid-cols-1 gap-2">
                {DEMO_ACCOUNTS.map((account) => (
                  <button
                    key={account.id}
                    onClick={() => fillDemoAccount(account.email, account.password)}
                    className={`w-full transition-all duration-300 ${
                      selectedDemoEmail === account.email
                        ? 'ring-2 ring-blue-500 ring-offset-2'
                        : 'hover:scale-105'
                    }`}
                  >
                    <div className={`bg-white rounded-xl border-2 p-3 ${
                      selectedDemoEmail === account.email
                        ? 'border-blue-500 shadow-lg'
                        : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
                    }`}>
                      <div className="flex items-center space-x-3">
                        {account.avatar.type === 'admin' ? (
                          <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                            <Shield className="h-5 w-5 text-green-500" />
                          </div>
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                            <User className="h-5 w-5 text-blue-500" />
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-gray-900 truncate text-sm">{account.name}</p>
                          <p className="text-xs text-gray-600 truncate">{account.email}</p>
                          <p className="text-xs text-blue-600 font-medium">{account.role}</p>
                        </div>
                        <ArrowRight className="h-4 w-4 text-gray-400 flex-shrink-0" />
                      </div>
                    </div>
                  </button>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-slate-700">
                <p className="text-slate-400 text-xs">
                  💡 Select account → Fill credentials → Sign in or try OTP
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="flex-1 lg:ml-5/12 overflow-y-auto">
          <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-end px-8 py-12">
            <div className="max-w-md w-full mr-48">
              <div className="text-center mb-8 lg:hidden">
                <div className="mx-auto h-16 w-16 bg-blue-600 rounded-full flex items-center justify-center mb-4">
                  <Shield className="h-10 w-10 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900">
                  Sign in to your account
                </h2>
                <p className="mt-2 text-sm text-gray-600">
                  Welcome back to Smart Finance Tracker
                </p>
              </div>

              {/* Login Form */}
              <div className="bg-white shadow-xl rounded-2xl p-8">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Welcome Back! 👋
                  </h3>
                  <p className="text-gray-600 mb-4">
                    We're glad to see you again. Sign in to access your financial dashboard.
                  </p>
                </div>
                <Formik
                  innerRef={formikRef}
                  initialValues={initialValues}
                  validationSchema={loginSchema}
                  onSubmit={handleSubmit}
                >
                  <Form className="space-y-6">
                    {error && (
                      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg" role="alert">
                        {error}
                      </div>
                    )}

                    <InputField
                      name="email"
                      label="Email Address"
                      type="email"
                      placeholder="Enter your email"
                      required
                    />

                    <InputField
                      name="password"
                      label="Password"
                      type="password"
                      placeholder="Enter your password"
                      required
                    />

                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <input
                          id="remember-me"
                          name="remember-me"
                          type="checkbox"
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
                          Remember me
                        </label>
                      </div>

                      <div className="text-sm">
                        <Link href="/auth/forgot-password" className="font-medium text-blue-600 hover:text-blue-500">
                          Forgot password?
                        </Link>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Button
                        type="submit"
                        loading={isSubmitting}
                        disabled={isSubmitting}
                        className="w-full"
                        size="lg"
                      >
                        {isSubmitting ? 'Signing in...' : 'Sign in'}
                      </Button>
                    </div>
                  </Form>
                </Formik>

                {/* Mobile Demo Accounts */}
                <div className="mt-6 lg:hidden p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm font-medium text-blue-900 mb-3">Quick Demo Access:</p>
                  <div className="space-y-2">
                    {DEMO_ACCOUNTS.map((account) => (
                      <button
                        key={account.id}
                        onClick={() => fillDemoAccount(account.email, account.password)}
                        className="w-full transition-all duration-300 hover:scale-105"
                      >
                        <div className="bg-white rounded-xl border-2 p-3 hover:border-gray-300 hover:shadow-md">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              {account.avatar.type === 'admin' ? (
                                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                                  <Shield className="h-4 w-4 text-green-500" />
                                </div>
                              ) : (
                                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                                  <User className="h-4 w-4 text-blue-500" />
                                </div>
                              )}
                              <div>
                                <p className="font-semibold text-gray-900 text-xs">{account.name}</p>
                                <p className="text-xs text-gray-600">{account.email}</p>
                              </div>
                            </div>
                            <ArrowRight className="h-3 w-3 text-gray-400 flex-shrink-0" />
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Signup Link */}
                <div className="mt-6 text-center">
                  <p className="text-sm text-gray-600">
                    Don't have an account?{' '}
                    <Link 
                      href="/auth/signup" 
                      className="font-medium text-blue-600 hover:text-blue-500 transition-colors"
                    >
                      Sign up
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
