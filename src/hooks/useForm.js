import { useState, useCallback } from "react";

/**
 * Custom hook for managing form state and validation.
 * @param {Object} initialValues - The initial fields of the form.
 * @param {Function} validate - Validation function that returns an errors object.
 * @param {Function} onSubmit - Submit handler callback executed if validation passes.
 */
export const useForm = (initialValues = {}, validate, onSubmit) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // General change handler for text, textarea, select, checkbox
  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    const val = type === "checkbox" ? checked : value;
    
    setValues((prev) => ({
      ...prev,
      [name]: val
    }));

    // Clear error for the field being typed in, or run validation dynamically
    if (errors[name]) {
      setErrors((prev) => {
        const nextErrors = { ...prev };
        delete nextErrors[name];
        return nextErrors;
      });
    }
  }, [errors]);

  // Handle input blur (marking field as touched and validating it)
  const handleBlur = useCallback((e) => {
    const { name } = e.target;
    setTouched((prev) => ({
      ...prev,
      [name]: true
    }));

    if (validate) {
      const validationErrors = validate(values);
      if (validationErrors[name]) {
        setErrors((prev) => ({
          ...prev,
          [name]: validationErrors[name]
        }));
      } else {
        setErrors((prev) => {
          const nextErrors = { ...prev };
          delete nextErrors[name];
          return nextErrors;
        });
      }
    }
  }, [values, validate]);

  // Submit handler
  const handleSubmit = useCallback((e) => {
    if (e && typeof e.preventDefault === "function") {
      e.preventDefault();
    }

    setIsSubmitting(true);

    let validationErrors = {};
    if (validate) {
      validationErrors = validate(values);
    }

    setErrors(validationErrors);
    
    // Touch all fields on submit
    const allTouched = Object.keys(values).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {});
    setTouched(allTouched);

    const hasErrors = Object.keys(validationErrors).length > 0;
    
    if (!hasErrors && onSubmit) {
      onSubmit(values);
    } else {
      setIsSubmitting(false);
    }
  }, [values, validate, onSubmit]);

  // Reset form
  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setIsSubmitting(false);
  }, [initialValues]);

  return {
    values,
    errors,
    touched,
    isSubmitting,
    setIsSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
    reset,
    setValues,
    setErrors
  };
};
