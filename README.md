# Smart Finance Tracker

A comprehensive personal finance management web application built with Next.js, React, and TypeScript. Features secure user authentication, financial tracking, and beautiful responsive design.

## 🚀 Features

### ✅ Implemented Features
- **🔐 Complete Authentication System**
  - User registration with email validation
  - Secure login with password visibility toggle
  - JWT token simulation (localStorage-based for demo)
  - Protected routes with automatic redirects
  - Password reset flow
  - Demo accounts for quick testing

- **🎨 Beautiful UI/UX**
  - Modern, responsive design with Tailwind CSS
  - Form validation with Formik + Yup
  - Loading states and error handling
  - Accessible components with ARIA labels
  - Smooth transitions and micro-interactions

- **📊 Dashboard**
  - Financial overview with stats cards
  - Recent transactions display
  - Quick action buttons
  - User profile with logout functionality

- **🛠️ Developer Experience**
  - TypeScript for type safety
  - Modular component architecture
  - Reusable UI components
  - Comprehensive error handling
  - Ready for backend integration

### 🔄 Backend Ready
The frontend is fully prepared for backend integration with detailed API specifications in `BACKEND_INTEGRATION.md`.

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Forms**: Formik + Yup validation
- **Icons**: Lucide React
- **Authentication**: Custom JWT simulation (ready for real backend)
- **State Management**: React Context API

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd financetracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 Demo Accounts

For quick testing, use these demo accounts:

| Email | Password | Role |
|-------|----------|------|
| `john@example.com` | `password123` | Regular User |
| `jane@example.com` | `password123` | Regular User |
| `admin@example.com` | `admin123` | Admin |

**Quick Access**: Click the demo account buttons on the login page to auto-fill credentials.

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── auth/              # Authentication pages
│   │   ├── login/         # Login page
│   │   ├── signup/        # Registration page
│   │   └── forgot-password/ # Password reset
│   ├── dashboard/         # Protected dashboard
│   ├── layout.tsx         # Root layout with AuthProvider
│   └── page.tsx          # Home page (redirects based on auth)
├── components/            # Reusable UI components
│   ├── InputField.tsx     # Form input with validation
│   ├── Button.tsx         # Custom button component
│   └── ProtectedRoute.tsx # Route protection wrapper
├── contexts/              # React contexts
│   └── AuthContext.tsx    # Authentication state management
└── utils/                 # Utility functions
    └── validation.ts      # Form validation schemas
```

## 🔐 Authentication Flow

1. **Unauthenticated users** are redirected to `/auth/login`
2. **Authenticated users** can access `/dashboard`
3. **Protected routes** automatically check for valid tokens
4. **Logout** clears tokens and redirects to login

## 🎨 UI Components

### InputField Component
- Integrated with Formik
- Password visibility toggle
- Real-time validation feedback
- Accessible error messages

### Button Component
- Multiple variants (primary, secondary, danger, outline)
- Loading states with spinner
- Disabled states
- Size variations

### ProtectedRoute Component
- Automatic authentication checking
- Loading states during verification
- Custom redirect URLs
- Seamless integration with AuthContext

## 🚀 Getting Started with Development

### Environment Setup
1. Node.js 18+ required
2. npm or yarn package manager
3. Modern web browser

### Available Scripts
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

### Code Quality
- TypeScript for type safety
- ESLint for code linting
- Prettier for code formatting (recommended)
- Component-based architecture
- Comprehensive error handling

## 🔧 Backend Integration

The frontend is fully prepared for backend integration. See `BACKEND_INTEGRATION.md` for:

- Complete API endpoint specifications
- Database schema recommendations
- Security implementation guidelines
- JWT configuration
- CORS setup
- Rate limiting strategies

### Quick Backend Setup
1. Implement the specified API endpoints
2. Update `AuthContext.tsx` to use real API calls
3. Configure environment variables
4. Set up database with provided schema

## 📱 Mobile App Ready

The same authentication system and API endpoints are designed to work seamlessly with a React Native mobile app. The backend integration guide includes mobile-specific considerations.

## 🎯 Key Features Demonstrated

### Authentication Skills
- JWT token management
- Protected routes implementation
- Form validation and error handling
- User session management
- Security best practices

### Frontend Development
- Modern React patterns with hooks
- TypeScript implementation
- Responsive design with Tailwind CSS
- Component reusability
- State management with Context API

### User Experience
- Intuitive navigation flow
- Loading states and feedback
- Error handling and recovery
- Accessibility considerations
- Mobile-responsive design

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the React framework
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Formik](https://formik.org/) for form management
- [Yup](https://github.com/jquense/yup) for schema validation
- [Lucide](https://lucide.dev/) for beautiful icons

## 📞 Support

For questions or support:
- Create an issue in the repository
- Check the `BACKEND_INTEGRATION.md` for API questions
- Review the demo accounts for testing

---

**Built with ❤️ for modern web development**
