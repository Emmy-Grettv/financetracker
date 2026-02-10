'use client';

import React from 'react';
import { Formik, Form, FormikHelpers } from 'formik';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import InputField from '@/components/InputField';
import Button from '@/components/Button';
import { registerSchema, RegisterFormData } from '@/utils/validation';
import { UserPlus, Shield, CheckCircle, ArrowRight, Mail, Lock, User, Key } from 'lucide-react';

// OTP Verification Component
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
      refs[index + 1]?.current?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const refs = [input1Ref, input2Ref, input3Ref, input4Ref, input5Ref, input6Ref];
      refs[index - 1]?.current?.focus();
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
            Didn't receive code?{' '}
            <button type="button" className="text-blue-600 hover:text-blue-500 font-medium">
              Resend
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

const SignupPage: React.FC = () => {
  const { register } = useAuth();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [showSuccess, setShowSuccess] = React.useState(false);
  const [showOTP, setShowOTP] = React.useState(false);
  const [userEmail, setUserEmail] = React.useState<string>('');

  const initialValues: RegisterFormData = {
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  };

  const handleSubmit = async (
    values: RegisterFormData,
    { resetForm }: FormikHelpers<RegisterFormData>
  ) => {
    setIsSubmitting(true);
    setError(null);

    try {
      const result = await register(values.name, values.email, values.password);
      
      if (result.success) {
        setUserEmail(values.email);
        setShowOTP(true);
        resetForm();
      } else {
        setError(result.error || 'Registration failed');
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOTPVerify = (otp: string) => {
    // For demo purposes, accept "123456" as valid OTP
    if (otp === '123456') {
      setShowOTP(false);
      setShowSuccess(true);
      setTimeout(() => {
        router.push('/dashboard');
      }, 2000);
    } else {
      // Show error for invalid OTP
      alert('Invalid OTP. For demo, use: 123456');
    }
  };

  if (showOTP) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full">
          <OTPVerification
            email={userEmail}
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
        {/* Left Side - Welcome Section */}
        <div className="hidden lg:flex lg:w-5/12 bg-gradient-to-br from-slate-800 to-slate-900 p-12 flex-col justify-center fixed left-0 top-0 h-full">
          <div className="max-w-md mx-auto w-full">
            <div className="text-center mb-8">
              <div className="mx-auto h-20 w-20 bg-blue-600/20 backdrop-blur rounded-2xl flex items-center justify-center mb-6">
                <UserPlus className="h-12 w-12 text-blue-400" />
              </div>
              <h1 className="text-4xl font-bold text-white mb-4">
                Join CashMate
              </h1>
              <p className="text-slate-300 text-lg">
                Take control of your financial future
              </p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-6 border border-slate-700">
              <h3 className="text-white font-semibold mb-4">Why Choose Us?</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Shield className="h-5 w-5 text-blue-300 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-white font-medium">Secure & Private</p>
                    <p className="text-slate-300 text-sm">Bank-level security for your data</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Lock className="h-5 w-5 text-blue-300 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-white font-medium">End-to-End Encryption</p>
                    <p className="text-slate-300 text-sm">Your financial data stays private</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <User className="h-5 w-5 text-blue-300 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-white font-medium">Easy to Use</p>
                    <p className="text-slate-300 text-sm">Intuitive interface for everyone</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Signup Form */}
        <div className="flex-1 lg:ml-5/12 overflow-y-auto">
          <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-end px-8 py-12">
            <div className="max-w-md w-full mr-48">
              <div className="text-center mb-8 lg:hidden">
                <div className="mx-auto h-16 w-16 bg-blue-600 rounded-full flex items-center justify-center mb-4">
                  <UserPlus className="h-10 w-10 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900">
                  Create your account
                </h2>
                <p className="mt-2 text-sm text-gray-600">
                  Join Smart Finance Tracker to manage your finances
                </p>
              </div>

              {/* Signup Form */}
              <div className="bg-white shadow-xl rounded-2xl p-8">
                <Formik
                  initialValues={initialValues}
                  validationSchema={registerSchema}
                  onSubmit={handleSubmit}
                >
                  <Form className="space-y-6">
                    {error && (
                      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg" role="alert">
                        {error}
                      </div>
                    )}

                    <InputField
                      name="name"
                      label="Full Name"
                      type="text"
                      placeholder="Enter your full name"
                      required
                    />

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
                      placeholder="Create a strong password"
                      required
                    />

                    <InputField
                      name="confirmPassword"
                      label="Confirm Password"
                      type="password"
                      placeholder="Confirm your password"
                      required
                    />

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <p className="text-sm text-blue-800 font-medium mb-2">Password Requirements:</p>
                      <ul className="text-xs text-blue-700 space-y-1">
                        <li className="flex items-center">
                          <CheckCircle className="h-3 w-3 mr-2 text-blue-600" />
                          At least 6 characters long
                        </li>
                        <li className="flex items-center">
                          <CheckCircle className="h-3 w-3 mr-2 text-blue-600" />
                          Contains uppercase letter
                        </li>
                        <li className="flex items-center">
                          <CheckCircle className="h-3 w-3 mr-2 text-blue-600" />
                          Contains lowercase letter
                        </li>
                        <li className="flex items-center">
                          <CheckCircle className="h-3 w-3 mr-2 text-blue-600" />
                          Contains at least one number
                        </li>
                      </ul>
                    </div>

                    <Button
                      type="submit"
                      loading={isSubmitting}
                      disabled={isSubmitting}
                      className="w-full"
                      size="lg"
                    >
                      {isSubmitting ? 'Creating Account...' : 'Create Account'}
                    </Button>
                  </Form>
                </Formik>

                {/* Demo Accounts Info */}
                <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                  <p className="text-sm font-medium text-amber-900 mb-3">🎯 Quick Demo Access:</p>
                  <div className="text-xs text-amber-800 space-y-2">
                    <div className="bg-white rounded p-2 border border-amber-300">
                      <p><strong>Regular User:</strong> john@example.com / password123</p>
                    </div>
                    <div className="bg-white rounded p-2 border border-amber-300">
                      <p><strong>Admin:</strong> admin@example.com / admin123</p>
                    </div>
                  </div>
                  <p className="text-xs text-amber-700 mt-3">
                    💡 Want to try first? <Link href="/auth/login" className="text-blue-600 hover:text-blue-500 font-medium underline">Sign in with demo accounts</Link>
                  </p>
                </div>

                {/* Login Link */}
                <div className="mt-6 text-center">
                  <p className="text-sm text-gray-600">
                    Already have an account?{' '}
                    <Link 
                      href="/auth/login" 
                      className="font-medium text-blue-600 hover:text-blue-500 transition-colors"
                    >
                      Sign in
                    </Link>
                  </p>
                </div>
              </div>

              {/* Terms */}
              <div className="text-center text-xs text-gray-500 mt-6">
                <p>By creating an account, you agree to our</p>
                <div className="space-x-2">
                  <Link href="/terms" className="text-blue-600 hover:text-blue-500">Terms of Service</Link>
                  <span className="text-gray-400">and</span>
                  <Link href="/privacy" className="text-blue-600 hover:text-blue-500">Privacy Policy</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
