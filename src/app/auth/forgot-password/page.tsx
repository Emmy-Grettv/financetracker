'use client';

import React from 'react';
import { Formik, Form, FormikHelpers } from 'formik';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import InputField from '@/components/InputField';
import Button from '@/components/Button';
import * as Yup from 'yup';
import { Mail, ArrowLeft, Shield, CheckCircle, Key } from 'lucide-react';

const forgotPasswordSchema = Yup.object().shape({
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
});

interface ForgotPasswordFormData {
  email: string;
}

const ForgotPasswordPage: React.FC = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const initialValues: ForgotPasswordFormData = {
    email: '',
  };

  const handleSubmit = async (
    values: ForgotPasswordFormData,
    { resetForm }: FormikHelpers<ForgotPasswordFormData>
  ) => {
    setIsSubmitting(true);
    setError(null);

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      // In a real app, this would send a password reset email
      console.log('Password reset requested for:', values.email);
      
      setIsSubmitted(true);
      resetForm();
    } catch (err) {
      setError('Failed to send reset email. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="flex min-h-screen">
          {/* Left Side - Success Message */}
          <div className="hidden lg:flex lg:w-5/12 bg-gradient-to-br from-green-800 to-emerald-900 p-12 flex-col justify-center fixed left-0 top-0 h-full">
            <div className="max-w-md mx-auto w-full text-center">
              <div className="mb-8">
                <div className="mx-auto h-20 w-20 bg-green-600/20 backdrop-blur rounded-2xl flex items-center justify-center mb-6">
                  <CheckCircle className="h-12 w-12 text-green-400" />
                </div>
                <h1 className="text-4xl font-bold text-white mb-4">
                  Check Your Email
                </h1>
                <p className="text-green-100 text-lg mb-6">
                  We've sent you instructions to reset your password
                </p>
              </div>

              <div className="bg-green-800/50 backdrop-blur rounded-2xl p-6 border border-green-700">
                <h3 className="text-white font-semibold mb-3">What's Next?</h3>
                <div className="space-y-3 text-left">
                  <div className="flex items-start space-x-3">
                    <Mail className="h-5 w-5 text-green-300 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-white font-medium">Check your inbox</p>
                      <p className="text-green-100 text-sm">Look for an email from Smart Finance Tracker</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Key className="h-5 w-5 text-green-300 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-white font-medium">Click reset link</p>
                      <p className="text-green-100 text-sm">Follow instructions in email</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Shield className="h-5 w-5 text-green-300 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-white font-medium">Create new password</p>
                      <p className="text-green-100 text-sm">Choose a secure new password</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Actions */}
          <div className="flex-1 lg:ml-5/12 overflow-y-auto">
            <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center px-4 py-12">
              <div className="max-w-md w-full">
                <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
                  <div className="mb-6">
                    <div className="mx-auto h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                      <Mail className="h-8 w-8 text-green-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">
                      Email Sent Successfully!
                    </h2>
                    <p className="text-gray-600 mb-6">
                      Please check your email and follow the instructions to reset your password.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <Button
                      onClick={() => router.push('/auth/login')}
                      className="w-full"
                      size="lg"
                    >
                      Return to Login
                    </Button>
                    
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="w-full text-sm text-gray-600 hover:text-gray-900 transition-colors"
                    >
                      Send another reset email
                    </button>
                  </div>

                  <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm text-blue-800">
                      <strong>Didn't receive email?</strong> Check your spam folder or 
                      <button 
                        onClick={() => setIsSubmitted(false)}
                        className="text-blue-600 hover:text-blue-500 font-medium underline ml-1"
                      >
                        try again
                      </button>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex min-h-screen">
        {/* Left Side - Info */}
        <div className="hidden lg:flex lg:w-5/12 bg-gradient-to-br from-slate-800 to-slate-900 p-12 flex-col justify-center fixed left-0 top-0 h-full">
          <div className="max-w-md mx-auto w-full">
            <div className="text-center mb-8">
              <div className="mx-auto h-20 w-20 bg-blue-600/20 backdrop-blur rounded-2xl flex items-center justify-center mb-6">
                <Key className="h-12 w-12 text-blue-400" />
              </div>
              <h1 className="text-4xl font-bold text-white mb-4">
                Reset Your Password
              </h1>
              <p className="text-slate-300 text-lg">
                We'll help you get back to your account
              </p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-6 border border-slate-700">
              <h3 className="text-white font-semibold mb-4">Password Reset Process</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-white/20 rounded-full flex items-center justify-center text-sm font-bold text-white">1</div>
                  <div>
                    <p className="text-white font-medium">Enter your email</p>
                    <p className="text-slate-300 text-sm">Provide your account email address</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-white/20 rounded-full flex items-center justify-center text-sm font-bold text-white">2</div>
                  <div>
                    <p className="text-white font-medium">Check your email</p>
                    <p className="text-slate-300 text-sm">Receive reset instructions via email</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-white/20 rounded-full flex items-center justify-center text-sm font-bold text-white">3</div>
                  <div>
                    <p className="text-white font-medium">Create new password</p>
                    <p className="text-slate-300 text-sm">Set a new secure password</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="flex-1 lg:ml-5/12 overflow-y-auto">
          <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-end px-8 py-12">
            <div className="max-w-md w-full mr-48">
              <div className="text-center mb-8 lg:hidden">
                <div className="mx-auto h-16 w-16 bg-blue-600 rounded-full flex items-center justify-center mb-4">
                  <Key className="h-10 w-10 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900">
                  Welcome back to CashMate
                </h2>
                <p className="mt-2 text-sm text-gray-600">
                  Enter your email address and we'll send you a link to reset your password
                </p>
              </div>

              {/* Forgot Password Form */}
              <div className="bg-white shadow-xl rounded-2xl p-8">
                <Formik
                  initialValues={initialValues}
                  validationSchema={forgotPasswordSchema}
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
                      placeholder="Enter your email address"
                      required
                    />

                    <Button
                      type="submit"
                      loading={isSubmitting}
                      disabled={isSubmitting}
                      className="w-full"
                      size="lg"
                    >
                      {isSubmitting ? 'Sending...' : 'Send Reset Link'}
                    </Button>
                  </Form>
                </Formik>

                {/* Demo Info */}
                <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                  <p className="text-sm text-amber-800">
                    <strong>🎯 Demo Mode:</strong> In a real application, this would send an actual password reset email. 
                    For demo purposes, any email will be accepted.
                  </p>
                </div>

                {/* Back to Login */}
                <div className="mt-6 text-center">
                  <Link 
                    href="/auth/login" 
                    className="inline-flex items-center text-blue-600 hover:text-blue-500 transition-colors"
                  >
                    <ArrowLeft size={16} className="mr-2" />
                    Back to Login
                  </Link>
                </div>
              </div>

              {/* Signup Link */}
              <div className="text-center mt-6">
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
  );
};

export default ForgotPasswordPage;
