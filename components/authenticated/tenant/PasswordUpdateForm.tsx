import { updatePassword } from "@/api/auth";
import ToastHelper from "@/components/ui/Toast";
import { passwordUpdateFields } from "@/constants/tenant/PasswordUpdateItems";
import { PasswordUpdateInfo } from "@/schemas/validation";
import { theme } from "@/styles/theme";
import { PasswordUpdateField } from "@/types/passwordUpdate";
import { FieldType } from "@/types/shared/userInfo";
import { handleAuthenticationFailure } from "@/utils/token";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Button, TextInput } from "react-native-paper";
import { scale, verticalScale } from "react-native-size-matters";
import { z } from "zod";

const PasswordUpdateForm = () => {
  const [passwordFormDetails, setPasswordFormDetails] =
    useState<PasswordUpdateField>({
      oldPassword: "",
      newPassword: "",
      confirmPassword: "",
    });

  const [realTimeErrors, setRealTimeErrors] = useState<{
    oldPassword?: string;
    newPassword?: string;
    confirmPassword?: string;
  }>({});

  const [touchedFields, setTouchedFields] = useState<{
    oldPassword?: boolean;
    newPassword?: boolean;
    confirmPassword?: boolean;
  }>({});

  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{
    oldPassword?: string;
    newPassword?: string;
    confirmPassword?: string;
    general?: string;
  }>({});

  const [isOldPasswordVisible, setIsOldPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] =
    useState(false);
  const [isNewPasswordVisible, setIsNewPasswordVisible] = useState(false);

  const togglePasswordVisibility = (
    field: "oldPassword" | "newPassword" | "confirmPassword"
  ) => {
    if (field === "oldPassword") {
      setIsOldPasswordVisible(!isOldPasswordVisible);
    } else if (field === "newPassword") {
      setIsNewPasswordVisible(!isNewPasswordVisible);
    } else {
      setIsConfirmPasswordVisible(!isConfirmPasswordVisible);
    }
  };

  const validateField = (
    fieldName: string,
    value: string,
    shouldShowError = true
  ) => {
    const currentData = { ...passwordFormDetails, [fieldName]: value };

    try {
      // Validate the entire form
      PasswordUpdateInfo.parse(currentData);

      // If validation passes, clear real-time errors for this field
      setRealTimeErrors((prev) => ({
        ...prev,
        [fieldName]: undefined,
        // Also clear confirm password error if we're validating new password
        ...(fieldName === "newPassword" ? { confirmPassword: undefined } : {}),
      }));

      return true;
    } catch (error) {
      if (error instanceof z.ZodError && shouldShowError) {
        const fieldErrors: any = {};

        error.issues.forEach((issue) => {
          const path = issue.path[0] as string;
          if (
            path === fieldName ||
            (fieldName === "newPassword" && path === "confirmPassword")
          ) {
            // Only show error if field has been touched and has some content (except for empty required fields)
            const fieldValue = currentData[path as keyof PasswordUpdateField];
            const isFieldTouched =
              touchedFields[path as keyof typeof touchedFields];

            if (path === fieldName) {
              // For the field being validated, show error if:
              // 1. Field is not empty and validation fails, OR
              // 2. Field is empty but was touched (user clicked and left empty)
              if (
                fieldValue.length > 0 ||
                (isFieldTouched && fieldValue.length === 0)
              ) {
                fieldErrors[path] = issue.message;
              }
            } else if (
              path === "confirmPassword" &&
              fieldName === "newPassword"
            ) {
              // For confirm password when validating new password
              const confirmValue = currentData.confirmPassword;
              const isConfirmTouched = touchedFields.confirmPassword;

              if (
                confirmValue.length > 0 ||
                (isConfirmTouched && confirmValue.length === 0)
              ) {
                fieldErrors[path] = issue.message;
              }
            }
          }
        });

        setRealTimeErrors((prev) => ({
          ...prev,
          ...fieldErrors,
        }));
      }
      return false;
    }
  };

  const isFormValid = () => {
    // Check if all fields have values
    const allFieldsFilled = Object.values(passwordFormDetails).every(
      (value) => value.trim().length > 0
    );

    if (!allFieldsFilled) return false;

    // Check if form passes validation without showing errors
    try {
      PasswordUpdateInfo.parse(passwordFormDetails);
      return true;
    } catch {
      return false;
    }
  };

  const handleFieldChange = (fieldName: string, text: string) => {
    setPasswordFormDetails((prev) => ({
      ...prev,
      [fieldName]: text,
    }));

    // Mark field as touched when user starts typing
    if (text.length > 0) {
      setTouchedFields((prev) => ({
        ...prev,
        [fieldName]: true,
      }));
    }

    // Real-time validation with smart error showing
    validateField(fieldName, text);

    // Clear submit errors when user types
    if (errors[fieldName as keyof typeof errors]) {
      setErrors((prev) => ({
        ...prev,
        [fieldName]: undefined,
      }));
    }
  };

  const handleFieldBlur = (fieldName: string) => {
    setTouchedFields((prev) => ({
      ...prev,
      [fieldName]: true,
    }));

    // Validate on blur to show errors for empty required fields
    const currentValue =
      passwordFormDetails[fieldName as keyof PasswordUpdateField];
    validateField(fieldName, currentValue, true);
  };

  const handlePasswordUpdate = async () => {
    try {
      setIsLoading(true);
      PasswordUpdateInfo.parse(passwordFormDetails);
      setErrors({});
      const res = await updatePassword(
        passwordFormDetails.oldPassword,
        passwordFormDetails.newPassword
      );
      ToastHelper.success({
        title: "Success!",
        message: res.message,
      });
      await handleAuthenticationFailure();
    } catch (error) {
      if (error instanceof z.ZodError) {
        const formattedErrors = error.format();
        setErrors({
          oldPassword: formattedErrors.oldPassword?._errors[0],
          newPassword: formattedErrors.newPassword?._errors[0],
          confirmPassword: formattedErrors.confirmPassword?._errors[0],
        });
      } else if (error instanceof Error) {
        setErrors({
          general: error.message,
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {passwordUpdateFields.map((passwordField, index) => {
        if (passwordField.type === FieldType.Text) {
          const isPasswordField =
            passwordField.name === "newPassword" ||
            passwordField.name === "confirmPassword" ||
            passwordField.name === "oldPassword";

          const isOldPassword = passwordField.name === "oldPassword";
          const isNewPassword = passwordField.name === "newPassword";

          const currentPasswordVisible = isOldPassword
            ? isOldPasswordVisible
            : isNewPassword
            ? isNewPasswordVisible
            : isConfirmPasswordVisible;

          const currentError =
            realTimeErrors[passwordField.name as keyof typeof realTimeErrors] ||
            errors[passwordField.name as keyof typeof errors];

          return (
            <View key={passwordField.name} style={styles.inputContainer}>
              <TextInput
                label={passwordField.label}
                value={String(
                  passwordFormDetails[
                    passwordField.name as keyof PasswordUpdateField
                  ] || ""
                )}
                onChangeText={(text) =>
                  handleFieldChange(passwordField.name, text)
                }
                onBlur={() => handleFieldBlur(passwordField.name)}
                secureTextEntry={isPasswordField && !currentPasswordVisible}
                mode="outlined"
                outlineColor={currentError ? theme.colors.error : "#E0E0E0"}
                activeOutlineColor={
                  currentError ? theme.colors.error : theme.colors.primary
                }
                style={[
                  styles.textInput,
                  currentError && {
                    backgroundColor: theme.colors.errorBackground,
                  },
                ]}
                contentStyle={styles.inputContent}
                right={
                  isPasswordField && (
                    <TextInput.Icon
                      icon={currentPasswordVisible ? "eye-off" : "eye"}
                      onPress={() =>
                        togglePasswordVisibility(
                          isOldPassword
                            ? "oldPassword"
                            : isNewPassword
                            ? "newPassword"
                            : "confirmPassword"
                        )
                      }
                    />
                  )
                }
                error={!!currentError}
              />
              {currentError && (
                <Text style={styles.errorText}>{currentError}</Text>
              )}
            </View>
          );
        }
        return null;
      })}

      {errors.general && (
        <View style={styles.generalErrorContainer}>
          <Text style={styles.errorText}>{errors.general}</Text>
        </View>
      )}

      <Button
        mode="contained"
        buttonColor={
          isLoading || !isFormValid()
            ? theme.colors.disabledBackground
            : theme.colors.primary
        }
        style={[
          styles.button,
          (!isFormValid() || isLoading) && styles.disabledButton,
        ]}
        contentStyle={styles.buttonContent}
        labelStyle={[
          styles.buttonLabel,
          (!isFormValid() || isLoading) && {
            color: theme.colors.secondaryTextColor,
          },
        ]}
        onPress={handlePasswordUpdate}
        loading={isLoading}
        disabled={isLoading || !isFormValid()}
      >
        Change Password
      </Button>
    </View>
  );
};

export default PasswordUpdateForm;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  inputContainer: {
    marginBottom: verticalScale(20),
  },
  textInput: {
    backgroundColor: theme.colors.surface,
    fontSize: scale(16),
    borderRadius: scale(12),
  },
  inputContent: {
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(12),
    fontSize: scale(16),
  },
  errorText: {
    color: theme.colors.error,
    fontSize: scale(12),
    fontWeight: "400",
    marginTop: verticalScale(4),
    paddingLeft: scale(4),
  },
  generalErrorContainer: {
    marginBottom: verticalScale(16),
    padding: scale(12),
    backgroundColor: theme.colors.errorBackground,
    borderRadius: scale(8),
    borderLeftWidth: 4,
    borderLeftColor: theme.colors.error,
  },
  button: {
    marginTop: verticalScale(20),
    marginBottom: verticalScale(30),
    borderRadius: scale(12),
    elevation: 0,
    shadowColor: "transparent",
  },
  disabledButton: {
    elevation: 0,
    shadowColor: "transparent",
  },
  buttonContent: {
    paddingVertical: verticalScale(12),
  },
  buttonLabel: {
    fontSize: scale(16),
    fontWeight: "600",
    color: theme.colors.surface,
  },
});
