import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const LoginForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'student'
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const roleOptions = [
    { value: 'student', label: 'Student' },
    { value: 'teacher', label: 'Teacher' },
    { value: 'administrator', label: 'Administrator' }
  ];

  // Mock credentials for different user types
  const mockCredentials = {
    student: { email: 'student@ecolearn.edu', password: 'student123' },
    teacher: { email: 'teacher@ecolearn.edu', password: 'teacher123' },
    administrator: { email: 'admin@ecolearn.edu', password: 'admin123' }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData?.password) {
      newErrors.password = 'Password is required';
    } else if (formData?.password?.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      const mockCred = mockCredentials?.[formData?.role];
      
      if (formData?.email === mockCred?.email && formData?.password === mockCred?.password) {
        // Successful login - navigate based on role
        switch (formData?.role) {
          case 'student': navigate('/student-dashboard');
            break;
          case 'teacher': navigate('/student-dashboard'); // Redirect to student dashboard for demo
            break;
          case 'administrator': navigate('/student-dashboard'); // Redirect to student dashboard for demo
            break;
          default:
            navigate('/student-dashboard');
        }
      } else {
        setErrors({
          submit: `Invalid credentials. Use ${mockCred?.email} / ${mockCred?.password} for ${formData?.role} login`
        });
      }
      
      setIsLoading(false);
    }, 1500);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Role Selection */}
      <Select
        label="Login as"
        options={roleOptions}
        value={formData?.role}
        onChange={(value) => handleInputChange('role', value)}
        className="mb-6"
      />
      {/* Email Input */}
      <Input
        type="email"
        label="Email Address"
        placeholder="Enter your email"
        value={formData?.email}
        onChange={(e) => handleInputChange('email', e?.target?.value)}
        error={errors?.email}
        required
        disabled={isLoading}
      />
      {/* Password Input */}
      <Input
        type="password"
        label="Password"
        placeholder="Enter your password"
        value={formData?.password}
        onChange={(e) => handleInputChange('password', e?.target?.value)}
        error={errors?.password}
        required
        disabled={isLoading}
      />
      {/* Submit Error */}
      {errors?.submit && (
        <div className="p-3 bg-error/10 border border-error/20 rounded-lg">
          <div className="flex items-start space-x-2">
            <Icon name="AlertCircle" size={16} color="var(--color-error)" className="mt-0.5 flex-shrink-0" />
            <p className="text-sm text-error font-medium">{errors?.submit}</p>
          </div>
        </div>
      )}
      {/* Login Button */}
      <Button
        type="submit"
        variant="default"
        size="lg"
        fullWidth
        loading={isLoading}
        disabled={isLoading}
        iconName="LogIn"
        iconPosition="right"
        className="mt-8"
      >
        {isLoading ? 'Signing In...' : 'Sign In'}
      </Button>
      {/* Forgot Password Link */}
      <div className="text-center">
        <Button
          variant="link"
          size="sm"
          onClick={() => console.log('Navigate to forgot password')}
          className="text-primary hover:text-primary/80"
        >
          Forgot your password?
        </Button>
      </div>
    </form>
  );
};

export default LoginForm;