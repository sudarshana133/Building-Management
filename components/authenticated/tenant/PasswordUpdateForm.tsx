import { passwordUpdateFields } from "@/constants/tenant/PasswordUpdateItems";
import { PasswordUpdateInfo } from "@/schemas/validation";
import { theme } from "@/styles/theme";
import { PasswordUpdateField } from "@/types/passwordUpdate";
import { FieldType } from "@/types/shared/userInfo";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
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

  const handlePasswordUpdate = async () => {
    try {
      PasswordUpdateInfo.parse(passwordFormDetails);
      setErrors({});
      console.log(passwordFormDetails);
      // TODO -> call the api for this later
    } catch (error) {
      if (error instanceof z.ZodError) {
        const formattedErrors = error.format();
        setErrors({
          oldPassword: formattedErrors.oldPassword?._errors[0],
          newPassword: formattedErrors.newPassword?._errors[0],
          confirmPassword: formattedErrors.confirmPassword?._errors[0],
        });
      }
    }
  };

  return (
    <KeyboardAwareScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      enableOnAndroid={true}
      extraScrollHeight={50}
      enableAutomaticScroll={true}
      keyboardOpeningTime={250}
    >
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

          return (
            <View key={passwordField.name} style={styles.inputContainer}>
              <TextInput
                label={passwordField.label}
                value={String(
                  passwordFormDetails[
                    passwordField.name as keyof PasswordUpdateField
                  ] || ""
                )}
                onChangeText={(text) => {
                  setPasswordFormDetails((prev) => ({
                    ...prev,
                    [passwordField.name]: text,
                  }));
                  if (errors[passwordField.name as keyof typeof errors]) {
                    setErrors((prev) => ({
                      ...prev,
                      [passwordField.name]: undefined,
                    }));
                  }
                }}
                secureTextEntry={isPasswordField && !currentPasswordVisible}
                mode="outlined"
                outlineColor="#E0E0E0"
                activeOutlineColor={theme.colors.primary || "#4A90E2"}
                style={styles.textInput}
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
                error={!!errors[passwordField.name as keyof typeof errors]}
              />
              {errors[passwordField.name as keyof typeof errors] && (
                <Text style={styles.errorText}>
                  {errors[passwordField.name as keyof typeof errors]}
                </Text>
              )}
            </View>
          );
        }
        return null;
      })}

      <Button
        mode="contained"
        buttonColor={theme.colors.primary || "#4A90E2"}
        style={styles.button}
        contentStyle={styles.buttonContent}
        labelStyle={styles.buttonLabel}
        onPress={handlePasswordUpdate}
      >
        Change Password
      </Button>
    </KeyboardAwareScrollView>
  );
};

export default PasswordUpdateForm;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    flexGrow: 1,
    paddingBottom: verticalScale(30),
  },
  inputContainer: {
    marginBottom: verticalScale(20),
  },
  textInput: {
    backgroundColor: "white",
    fontSize: scale(16),
  },
  inputContent: {
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(8),
  },
  errorText: {
    color: "#FF5252",
    fontSize: scale(12),
    marginTop: verticalScale(4),
    marginLeft: scale(12),
    fontWeight: "400",
  },
  button: {
    marginTop: verticalScale(40),
    marginBottom: verticalScale(20),
    borderRadius: scale(8),
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  buttonContent: {
    paddingVertical: verticalScale(8),
  },
  buttonLabel: {
    fontSize: scale(16),
    fontWeight: "600",
    color: "white",
  },
});
