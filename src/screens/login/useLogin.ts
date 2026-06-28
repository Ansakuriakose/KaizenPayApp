import {useCallback, useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../../navigation/types';
import {
  stripPhoneDigits,
  validateEmail,
  validateFirstName,
  validateLastName,
  validatePhoneNumber,
} from './loginValidation';

export type LoginForm = {
  phoneNumber: string;
  firstName: string;
  lastName: string;
  email: string;
};

export type LoginFieldErrors = Partial<Record<keyof LoginForm, string>>;

const VALIDATORS: Record<keyof LoginForm, (value: string) => string | undefined> =
  {
    phoneNumber: validatePhoneNumber,
    firstName: validateFirstName,
    lastName: validateLastName,
    email: validateEmail,
  };

export function useLogin() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const [form, setForm] = useState<LoginForm>({
    phoneNumber: '',
    firstName: '',
    lastName: '',
    email: '',
  });
  const [errors, setErrors] = useState<LoginFieldErrors>({});
  const [keepLoggedIn, setKeepLoggedIn] = useState(true);
  const [loading, setLoading] = useState(false);

  const validateField = useCallback((field: keyof LoginForm, value: string) => {
    return VALIDATORS[field](value);
  }, []);

  const updateField = useCallback(
    (field: keyof LoginForm, value: string) => {
      const nextValue =
        field === 'phoneNumber' ? stripPhoneDigits(value) : value;

      setForm(prev => ({...prev, [field]: nextValue}));

      setErrors(prev => {
        if (!prev[field]) {
          return prev;
        }
        return {
          ...prev,
          [field]: validateField(field, nextValue),
        };
      });
    },
    [validateField],
  );

  const blurField = useCallback(
    (field: keyof LoginForm) => {
      setErrors(prev => ({
        ...prev,
        [field]: validateField(field, form[field]),
      }));
    },
    [form, validateField],
  );

  const handleLogin = useCallback(() => {
    const nextErrors: LoginFieldErrors = {
      phoneNumber: validatePhoneNumber(form.phoneNumber),
      firstName: validateFirstName(form.firstName),
      lastName: validateLastName(form.lastName),
      email: validateEmail(form.email),
    };

    setErrors(nextErrors);

    const hasErrors = Object.values(nextErrors).some(Boolean);
    if (hasErrors) {
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigation.reset({
        index: 0,
        routes: [{name: 'MainTabs'}],
      });
    }, 600);
  }, [form, navigation]);

  const handleSignUp = useCallback(() => {}, []);

  const handleBiometricLogin = useCallback(() => {}, []);

  return {
    form,
    errors,
    keepLoggedIn,
    loading,
    updateField,
    blurField,
    setKeepLoggedIn,
    handleLogin,
    handleSignUp,
    handleBiometricLogin,
  };
}
