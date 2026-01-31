import { handleSignup, updateProfile } from "@/api/auth";
import { SignUpPayload } from "@/api/auth/types";
import { uploadImage } from "@/api/images/image";
import AsyncImage from "@/components/ui/AsyncImage";
import OTPValidatorInput from "@/components/ui/OTPValidatorInput";
import ToastHelper from "@/components/ui/Toast";
import { fields } from "@/constants/tenant/TenantFields";
import { UserContactInfo, UserSignupInfo } from "@/schemas/validation";
import { useUserFormStore } from "@/store/userProfileForm";
import { theme } from "@/styles/theme";
import { FieldType, Gender, Role, UserInfo } from "@/types/shared/userInfo";
import { mapGenderEnumtoString } from "@/utils/gender";
import { getFormData } from "@/utils/image";
import DateTimePicker from "@react-native-community/datetimepicker";
import { AxiosError } from "axios";
import { BlurView } from "expo-blur";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import * as SecureStore from "expo-secure-store";
import parsePhoneNumberFromString from "libphonenumber-js";
import { useState } from "react";
import {
  Dimensions,
  Modal,
  Platform,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { Button, RadioButton, Text, TextInput } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import * as z from "zod";
import ProfileSelectModal from "../../ProfileSelectModal";

const TenantPersonalInfo = ({
  isHeaderRequired,
  isPasswordFieldToBeShown,
}: {
  isHeaderRequired?: boolean;
  isPasswordFieldToBeShown?: boolean;
}) => {
  const { userDetails: tenantUserDetails } = useUserFormStore();
  const [userDetails, setUserDetails] = useState<UserInfo>({
    firstName: tenantUserDetails?.firstName || "",
    lastName: tenantUserDetails?.lastName || "",
    email: tenantUserDetails?.email || "",
    dob: tenantUserDetails?.dob || new Date(),
    contactNum: tenantUserDetails?.contactNum || "",
    password: "",
    confirmPassword: "",
    gender: tenantUserDetails?.gender || Gender.Male,
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] =
    useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [profileImageUrl, setProfileImageUrl] = useState<string | null>(
    tenantUserDetails?.profileImageUrl || null,
  );
  const [imageUploadLoading, setImageUploadLoading] = useState(false);

  // Form validation errors from zod
  const [errors, setErrors] = useState<{
    firstName?: string;
    lastName?: string;
    email?: string;
    contactNum?: string;
    password?: string;
    confirmPassword?: string;
    dob?: string;
    gender?: string;
    general?: string;
  }>({});

  // Real-time validation errors
  const [realTimeErrors, setRealTimeErrors] = useState<{
    firstName?: string;
    lastName?: string;
    email?: string;
    contactNum?: string;
    password?: string;
    confirmPassword?: string;
    dob?: string;
    gender?: string;
  }>({});

  const [isLoading, setIsLoading] = useState(false);

  // ✅ ADD THESE MISSING VERIFICATION STATES
  const [phoneVerified, setPhoneVerified] = useState(
    isPasswordFieldToBeShown ? false : true,
  );
  const [emailVerified, setEmailVerified] = useState(
    isPasswordFieldToBeShown ? false : true,
  );
  const [fieldsChanged, setFieldsChanged] = useState<Set<string>>(new Set());

  // Real-time validation function
  const validateFieldRealTime = (fieldName: string, value: any) => {
    try {
      const schema = isPasswordFieldToBeShown
        ? UserSignupInfo
        : UserContactInfo;

      const fieldSchema = schema.pick({ [fieldName]: true });
      fieldSchema.parse({ [fieldName]: value });

      setRealTimeErrors((prev) => ({
        ...prev,
        [fieldName]: undefined,
      }));
    } catch (error) {
      if (error instanceof z.ZodError) {
        const formatted = error.format();

        const formattedErrors = formatted as Record<string, any>;
        const errorMessage = formattedErrors[fieldName]?._errors?.[0];

        setRealTimeErrors((prev) => ({
          ...prev,
          [fieldName]: errorMessage,
        }));
      }
    }
  };

  const handleDateChange = (event: any, selectedDate?: Date) => {
    // On Android, close immediately. On iOS, the modal "Done" button handles closing.
    if (Platform.OS === "android") {
      setShowDatePicker(false);
    }
    if (selectedDate) {
      setUserDetails((prev) => ({
        ...prev,
        dob: selectedDate,
      }));
      const originalDate = tenantUserDetails?.dob;
      if (selectedDate.getTime() !== originalDate?.getTime()) {
        setFieldsChanged((prev) => new Set([...prev, "dob"]));
      } else {
        setFieldsChanged((prev) => {
          const newSet = new Set(prev);
          newSet.delete("dob");
          return newSet;
        });
      }
      // Validate date field in real-time
      validateFieldRealTime("dob", selectedDate);
    }
  };

  const togglePasswordVisibility = (field: "password" | "confirmPassword") => {
    if (field === "password") {
      setIsPasswordVisible(!isPasswordVisible);
    } else {
      setIsConfirmPasswordVisible(!isConfirmPasswordVisible);
    }
  };
  const isSignupDisabled = () => {
    // Signup mode (new user)
    if (isPasswordFieldToBeShown) {
      if (isLoading) return true;
      if (!phoneVerified || !emailVerified) return true;

      const hasErrors = Object.keys(realTimeErrors).some(
        (key) => realTimeErrors[key as keyof typeof realTimeErrors],
      );

      const hasEmptyRequiredFields =
        !userDetails.firstName.trim() ||
        !userDetails.lastName.trim() ||
        !userDetails.email.trim() ||
        !userDetails.contactNum.trim() ||
        !userDetails.password.trim() ||
        !userDetails.confirmPassword.trim();

      // Enable button if image is selected, even if fields are unchanged.
      if (selectedImage) return false;

      return hasErrors || hasEmptyRequiredFields;
    }

    // Edit mode (profile update)
    if (isLoading) return true;

    // Enable button if image is selected, even if nothing else changed
    if (selectedImage) return false;

    if (fieldsChanged.size === 0) return true;
    if (fieldsChanged.has("contactNum") && !phoneVerified) return true;
    if (fieldsChanged.has("email") && !emailVerified) return true;

    return false;
  };

  const handlePress = async () => {
    try {
      setIsLoading(true);

      // Check OTP verifications first for signup
      if (isPasswordFieldToBeShown) {
        if (!phoneVerified) {
          setErrors({ general: "Please verify your phone number first" });
          return;
        }
        if (!emailVerified) {
          setErrors({ general: "Please verify your email address first" });
          return;
        }
      }

      const schema = isPasswordFieldToBeShown
        ? UserSignupInfo
        : UserContactInfo;
      const validatedData = schema.parse(userDetails);
      setErrors({});
      setRealTimeErrors({});

      let s3Url = profileImageUrl;
      if (selectedImage) {
        setImageUploadLoading(true);
        const pickedImage = {
          uri: selectedImage,
          fileName: "profile.jpg",
        } as ImagePicker.ImagePickerAsset;
        const formData = getFormData(pickedImage, "PROFILE"); // Use your enum/type
        const imageResponse = await uploadImage(formData);
        s3Url = imageResponse.data.fileUrl;
        setImageUploadLoading(false);
        setProfileImageUrl(s3Url);
      }
      if (isPasswordFieldToBeShown) {
        const { confirmPassword, ...data } = userDetails;
        const phoneNumber = parsePhoneNumberFromString(userDetails.contactNum);
        // Use full international number (e.g., +916901745029) to match OTP verification
        const internationalPhoneNumber =
          phoneNumber?.number || userDetails.contactNum;
        const signupRes: SignUpPayload = await handleSignup(
          {
            ...data,
            contactNum: internationalPhoneNumber,
          },
          Role.Tenant,
        );
        const { accessToken, refreshToken } = signupRes.data;

        await Promise.all([
          SecureStore.setItemAsync("accessToken", accessToken),
          SecureStore.setItemAsync("refreshToken", refreshToken),
        ]);

        router.push("/(authenticated)/tenant/(tabs)");
      } else {
        const phoneNumber = parsePhoneNumberFromString(
          validatedData.contactNum,
        );
        const nationalPhoneNumber = phoneNumber?.nationalNumber;
        await updateProfile({
          firstName: validatedData.firstName,
          lastName: validatedData.lastName,
          email: validatedData.email,
          dateOfBirth: validatedData.dob.toISOString().split("T")[0],
          phone: nationalPhoneNumber,
          gender: mapGenderEnumtoString(validatedData.gender),
          profileImageUrl: s3Url || "",
        });
        ToastHelper.success({
          title: "Successfully updated profile",
        });
      }
    } catch (error) {
      if (error instanceof z.ZodError) {
        const formatted = error.format();
        setErrors({
          firstName: formatted.firstName?._errors[0],
          lastName: formatted.lastName?._errors[0],
          email: formatted.email?._errors[0],
          contactNum: formatted.contactNum?._errors[0],
          password: formatted.password?._errors[0],
          confirmPassword: formatted.confirmPassword?._errors[0],
          dob: formatted.dob?._errors[0],
          gender: formatted.gender?._errors[0],
        });
      } else if (error instanceof AxiosError) {
        setErrors({ general: error.message });
      }
      ToastHelper.error({
        title: isPasswordFieldToBeShown
          ? "Signup Failed"
          : "Failed to updated profile.",
      });
    } finally {
      setIsLoading(false);
      setImageUploadLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header Section */}
      {isHeaderRequired && (
        <View style={styles.headerSection}>
          <Text style={styles.titleText}>Personal Information</Text>
          <Text style={styles.subtitleText}>
            Tell us about yourself to get started.
          </Text>
        </View>
      )}

      {/* Profile Image Section */}
      {!isPasswordFieldToBeShown && (
        <View style={styles.profileSection}>
          <TouchableOpacity
            onPress={() => setIsModalOpen(true)}
            style={styles.profileImageContainer}
            activeOpacity={0.8}
          >
            <View style={styles.profileImageWrapper}>
              <AsyncImage
                image={
                  selectedImage
                    ? { uri: selectedImage }
                    : profileImageUrl
                      ? { uri: profileImageUrl }
                      : require("../../../../assets/images/profile.png")
                }
                style={styles.profileImage}
                resizeMode="cover"
              />
            </View>
          </TouchableOpacity>
        </View>
      )}

      {/* Scrollable Form Fields */}
      <View style={styles.formContainer}>
        {fields.map((tenantField, index) => {
          // ✅ FIXED OTP VALIDATION FIELDS
          if (tenantField.isOTPValidationRequired) {
            const isPhone = tenantField.name === "contactNum";
            const isEmail = tenantField.name === "email";

            return (
              <OTPValidatorInput
                key={index}
                setUserDetails={setUserDetails}
                isPhoneOrEmail={isPhone ? "phone" : "email"}
                onVerificationChange={(verified) => {
                  if (isPhone) {
                    setPhoneVerified(verified);
                  } else if (isEmail) {
                    setEmailVerified(verified);
                  }
                }}
                onValidationError={(error) => {
                  setRealTimeErrors((prev) => ({
                    ...prev,
                    [tenantField.name]: error,
                  }));
                }}
                initialValue={
                  isPhone
                    ? userDetails.contactNum
                    : isEmail
                      ? userDetails.email
                      : ""
                }
                onFieldChange={(fieldName: string, hasChanged: boolean) => {
                  if (hasChanged) {
                    setFieldsChanged((prev) => new Set([...prev, fieldName]));
                    if (fieldName === "contactNum") {
                      setPhoneVerified(false);
                    }
                    if (fieldName === "email") {
                      setEmailVerified(false);
                    }
                  } else {
                    setFieldsChanged((prev) => {
                      const newSet = new Set(prev);
                      newSet.delete(fieldName);
                      return newSet;
                    });
                    if (fieldName === "contactNum") {
                      setPhoneVerified(!isPasswordFieldToBeShown);
                    }
                    if (fieldName === "email") {
                      setEmailVerified(!isPasswordFieldToBeShown);
                    }
                  }
                }}
                originalValue={
                  isPhone
                    ? tenantUserDetails?.contactNum || ""
                    : tenantUserDetails?.email || ""
                }
              />
            );
          }

          if (tenantField.type === FieldType.Text) {
            const isPassword = tenantField.name
              .toLowerCase()
              .includes("password");
            const isConfirmPassword = tenantField.name === "confirmPassword";
            const currentPasswordVisible = isConfirmPassword
              ? isConfirmPasswordVisible
              : isPasswordVisible;

            if (isPassword && !isPasswordFieldToBeShown) {
              return null;
            }

            // ✅ COMBINE BOTH ERROR STATES
            const fieldError =
              errors[tenantField.name as keyof typeof errors] ||
              realTimeErrors[tenantField.name as keyof typeof realTimeErrors];

            return (
              <View key={tenantField.name} style={styles.inputContainer}>
                <TextInput
                  label={tenantField.label}
                  value={String(
                    userDetails[tenantField.name as keyof UserInfo] || "",
                  )}
                  onChangeText={(text) => {
                    setUserDetails((prev) => ({
                      ...prev,
                      [tenantField.name]: text,
                    }));

                    // track field changes
                    const originalValue =
                      tenantUserDetails?.[tenantField.name as keyof UserInfo];
                    if (text !== originalValue) {
                      setFieldsChanged(
                        (prev) => new Set([...prev, tenantField.name]),
                      );
                    } else {
                      setFieldsChanged((prev) => {
                        const newSet = new Set(prev);
                        newSet.delete(tenantField.name);
                        return newSet;
                      });
                    }
                    // Clear existing errors
                    if (errors[tenantField.name as keyof typeof errors]) {
                      setErrors((prev) => ({
                        ...prev,
                        [tenantField.name]: undefined,
                      }));
                    }

                    // Real-time validation
                    validateFieldRealTime(tenantField.name, text);
                  }}
                  secureTextEntry={isPassword && !currentPasswordVisible}
                  error={!!fieldError}
                  style={styles.textInput}
                  contentStyle={styles.textInputContent}
                  theme={{
                    colors: {
                      primary: theme.colors.primary,
                      onSurfaceVariant: "#6B7280",
                      error: "#FF4444",
                    },
                  }}
                  right={
                    isPassword && (
                      <TextInput.Icon
                        icon={currentPasswordVisible ? "eye-off" : "eye"}
                        onPress={() =>
                          togglePasswordVisibility(
                            isConfirmPassword ? "confirmPassword" : "password",
                          )
                        }
                      />
                    )
                  }
                />
                {fieldError && (
                  <Text style={styles.errorText}>{fieldError}</Text>
                )}
              </View>
            );
          } else if (tenantField.type === FieldType.Date) {
            const fieldError = errors.dob || realTimeErrors.dob;

            return (
              <View key={tenantField.name} style={styles.inputContainer}>
                <TouchableOpacity onPress={() => setShowDatePicker(true)}>
                  <TextInput
                    label={tenantField.label}
                    value={
                      userDetails.dob
                        ? userDetails.dob.toLocaleDateString()
                        : ""
                    }
                    editable={false}
                    style={styles.textInput}
                    contentStyle={styles.textInputContent}
                    error={!!fieldError}
                    theme={{
                      colors: {
                        primary: theme.colors.primary,
                        onSurfaceVariant: "#6B7280",
                        error: "#FF4444",
                      },
                    }}
                    right={
                      <TextInput.Icon
                        icon="calendar"
                        onPress={() => setShowDatePicker(true)}
                      />
                    }
                  />
                </TouchableOpacity>

                {showDatePicker && Platform.OS === "ios" && (
                  <Modal
                    transparent
                    animationType="slide"
                    visible={showDatePicker}
                    onRequestClose={() => setShowDatePicker(false)}
                  >
                    <View style={styles.datePickerModalOverlay}>
                      <View style={styles.datePickerModalContent}>
                        <View style={styles.datePickerHeader}>
                          <TouchableOpacity
                            onPress={() => setShowDatePicker(false)}
                          >
                            <Text style={styles.datePickerDone}>Done</Text>
                          </TouchableOpacity>
                        </View>
                        <DateTimePicker
                          value={userDetails.dob || new Date()}
                          mode="date"
                          display="spinner"
                          onChange={handleDateChange}
                          themeVariant="light"
                          textColor="#000"
                          style={{ backgroundColor: "#fff" }}
                        />
                      </View>
                    </View>
                  </Modal>
                )}
                {showDatePicker && Platform.OS === "android" && (
                  <DateTimePicker
                    value={userDetails.dob || new Date()}
                    mode="date"
                    display="default"
                    onChange={handleDateChange}
                  />
                )}

                {fieldError && (
                  <Text style={styles.errorText}>{fieldError}</Text>
                )}
              </View>
            );
          } else if (tenantField.type === FieldType.Radio) {
            const fieldError = errors.gender || realTimeErrors.gender;

            return (
              <View key={tenantField.name} style={styles.inputContainer}>
                <RadioButton.Group
                  onValueChange={(newValue) => {
                    setUserDetails((prev) => ({
                      ...prev,
                      gender: newValue as Gender,
                    }));
                    const originalGender = tenantUserDetails?.gender;
                    if (newValue !== originalGender) {
                      setFieldsChanged((prev) => new Set([...prev, "gender"]));
                    } else {
                      setFieldsChanged((prev) => {
                        const newSet = new Set(prev);
                        newSet.delete("gender");
                        return newSet;
                      });
                    }
                    // Real-time validation for gender
                    validateFieldRealTime("gender", newValue);
                  }}
                  value={userDetails.gender!}
                >
                  <View style={styles.radioGroup}>
                    {[Gender.Male, Gender.Female, Gender.Other].map((g) => (
                      <View key={g} style={styles.radioItem}>
                        <RadioButton value={g} />
                        <Text>{g.charAt(0).toUpperCase() + g.slice(1)}</Text>
                      </View>
                    ))}
                  </View>
                </RadioButton.Group>

                {fieldError && (
                  <Text style={styles.errorText}>{fieldError}</Text>
                )}
              </View>
            );
          }
          return null;
        })}
        {errors.general && (
          <Text style={styles.errorText}>{errors.general}</Text>
        )}
      </View>

      {/* ✅ ENHANCED BUTTON SECTION with verification status */}
      <View
        style={[
          styles.buttonContainer,
          isPasswordFieldToBeShown
            ? { bottom: -30 }
            : fieldsChanged.has("email") || fieldsChanged.has("contactNum")
              ? { bottom: 10 }
              : { bottom: 50 },
        ]}
      >
        {/* Verification Status Display */}

        {(isPasswordFieldToBeShown ||
          fieldsChanged.has("contactNum") ||
          fieldsChanged.has("email")) && (
          <View style={styles.verificationStatus}>
            <View style={styles.statusRow}>
              {(isPasswordFieldToBeShown ||
                fieldsChanged.has("contactNum")) && (
                <Text
                  style={
                    phoneVerified ? styles.verifiedText : styles.pendingText
                  }
                >
                  {phoneVerified ? "✓" : "○"} Phone Verified
                </Text>
              )}
              {(isPasswordFieldToBeShown || fieldsChanged.has("email")) && (
                <Text
                  style={
                    emailVerified ? styles.verifiedText : styles.pendingText
                  }
                >
                  {emailVerified ? "✓" : "○"} Email Verified
                </Text>
              )}
            </View>
          </View>
        )}

        <Button
          mode="contained"
          style={[styles.button, isSignupDisabled() && styles.disabledButton]}
          labelStyle={styles.buttonLabel}
          onPress={handlePress}
          contentStyle={styles.buttonContent}
          loading={isLoading || imageUploadLoading}
          disabled={isSignupDisabled() || imageUploadLoading || isLoading}
        >
          {imageUploadLoading
            ? "Uploading Image..."
            : isLoading
              ? isPasswordFieldToBeShown
                ? "Signing Up..."
                : "Editing..."
              : isPasswordFieldToBeShown
                ? "Signup"
                : "Edit"}
        </Button>
      </View>

      {/* Modal */}
      <Modal
        animationType="slide"
        onRequestClose={() => setIsModalOpen(false)}
        visible={isModalOpen}
        transparent={true}
      >
        <View style={styles.modalOverlay}>
          <BlurView
            intensity={60}
            tint="systemMaterialDark"
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.modalContent}>
            <ProfileSelectModal
              onClose={() => setIsModalOpen(false)}
              setSelectedImage={setSelectedImage}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "transparent",
  },
  headerSection: {
    marginBottom: verticalScale(24),
    alignItems: "flex-start",
  },
  titleText: {
    fontSize: moderateScale(22),
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: verticalScale(8),
  },
  subtitleText: {
    fontSize: moderateScale(16),
    color: "#6B7280",
    fontWeight: "400",
    lineHeight: moderateScale(22),
  },
  profileSection: {
    alignItems: "center",
    marginBottom: verticalScale(32),
  },
  profileImageContainer: {
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  profileImageWrapper: {
    position: "relative",
    width: moderateScale(100),
    height: moderateScale(100),
    borderRadius: moderateScale(50),
    borderWidth: 4,
    borderColor: "#2F61D5",
    overflow: "hidden",
    backgroundColor: "#FFFFFF",
  },
  profileImage: {
    width: "100%",
    height: "100%",
  },
  cameraIconContainer: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: moderateScale(32),
    height: moderateScale(32),
    borderRadius: moderateScale(16),
    backgroundColor: "#2F61D5",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#FFFFFF",
  },
  cameraIcon: {
    fontSize: moderateScale(14),
  },
  formContainer: {
    flex: 1,
    paddingBottom: verticalScale(160),
  },
  inputContainer: {
    marginBottom: verticalScale(16),
  },
  textInput: {
    backgroundColor: "#FFFFFF",
    fontSize: moderateScale(16),
  },
  textInputContent: {
    paddingVertical: verticalScale(4),
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "transparent",
  },
  modalContent: {
    backgroundColor: "white",
    height: Dimensions.get("window").height * 0.3,
    borderTopLeftRadius: moderateScale(24),
    borderTopRightRadius: moderateScale(24),
    padding: scale(24),
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: -4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 10,
  },
  buttonContainer: {
    position: "absolute",
    left: 0,
    right: 0,
    paddingTop: verticalScale(16),
    paddingHorizontal: scale(16),
    paddingBottom: verticalScale(32),
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  verificationStatus: {
    marginBottom: verticalScale(16),
    padding: moderateScale(12),
    borderRadius: moderateScale(8),
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  statusRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  verifiedText: {
    color: "#22C55E",
    fontSize: moderateScale(14),
    fontWeight: "600",
  },
  pendingText: {
    color: "#6B7280",
    fontSize: moderateScale(14),
  },
  button: {
    backgroundColor: theme.colors.primary,
    borderRadius: moderateScale(12),
  },
  disabledButton: {
    opacity: 0.6,
  },
  buttonContent: {
    paddingVertical: verticalScale(14),
  },
  buttonLabel: {
    fontSize: moderateScale(16),
    fontWeight: "600",
    color: "#FFFFFF",
  },
  radioGroupLabel: {
    color: "#6B7280",
    fontSize: moderateScale(16),
    paddingLeft: moderateScale(4),
    marginBottom: verticalScale(8),
  },
  radioGroup: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
  },
  radioItem: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: scale(20),
  },
  errorText: {
    color: "#FF4444",
    fontSize: moderateScale(12),
    marginTop: verticalScale(4),
    marginLeft: scale(4),
  },
  datePickerModalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  datePickerModalContent: {
    backgroundColor: "#fff",
    borderTopLeftRadius: moderateScale(16),
    borderTopRightRadius: moderateScale(16),
    paddingBottom: verticalScale(20),
  },
  datePickerHeader: {
    flexDirection: "row",
    justifyContent: "flex-end",
    padding: moderateScale(16),
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  datePickerDone: {
    fontSize: moderateScale(16),
    fontWeight: "600",
    color: theme.colors.primary,
  },
});

export default TenantPersonalInfo;
