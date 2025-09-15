import { handleSignup, updateProfile } from "@/api/auth";
import { SignUpPayload } from "@/api/auth/types";
import ToastHelper from "@/components/ui/Toast";
import { fields } from "@/constants/tenant/TenantFields";
import { UserContactInfo, UserSignupInfo } from "@/schemas/validation";
import { useUserFormStore } from "@/store/userProfileForm";
import { FieldType, Gender, Role, UserInfo } from "@/types/shared/userInfo";
import { mapGenderEnumtoString } from "@/utils/gender";
import DateTimePicker from "@react-native-community/datetimepicker";
import { AxiosError } from "axios";
import { BlurView } from "expo-blur";
import { router } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { useState } from "react";
import {
  Dimensions,
  Image,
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
  const [isLoading, setIsLoading] = useState(false);

  const handleDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setUserDetails((prev) => ({
        ...prev,
        dob: selectedDate,
      }));
    }
  };

  const togglePasswordVisibility = (field: "password" | "confirmPassword") => {
    if (field === "password") {
      setIsPasswordVisible(!isPasswordVisible);
    } else {
      setIsConfirmPasswordVisible(!isConfirmPasswordVisible);
    }
  };

  const handlePress = async () => {
    try {
      setIsLoading(true);
      const schema = isPasswordFieldToBeShown
        ? UserSignupInfo
        : UserContactInfo;
      schema.parse(userDetails);
      setErrors({});

      if (isPasswordFieldToBeShown) {
        const { confirmPassword, ...data } = userDetails;
        const signupRes: SignUpPayload = await handleSignup(data, Role.Tenant);
        console.log(signupRes);
        const { accessToken, refreshToken } = signupRes.data;

        await Promise.all([
          SecureStore.setItemAsync("accessToken", accessToken),
          SecureStore.setItemAsync("refreshToken", refreshToken),
        ]);

        router.push("/(authenticated)/tenant/(tabs)");
      } else {
        await updateProfile({
          firstName: userDetails.firstName,
          lastName: userDetails.lastName,
          email: userDetails.email,
          dateOfBirth: userDetails.dob.toISOString().split("T")[0],
          phone: userDetails.contactNum,
          gender: mapGenderEnumtoString(userDetails.gender),
          profileImageUrl: "",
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
    } finally {
      setIsLoading(false);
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
      <View style={styles.profileSection}>
        <TouchableOpacity
          onPress={() => setIsModalOpen(true)}
          style={styles.profileImageContainer}
          activeOpacity={0.8}
        >
          <View style={styles.profileImageWrapper}>
            <Image
              source={require("../../../../assets/images/profile.png")}
              style={styles.profileImage}
              resizeMode="cover"
            />
            <View style={styles.cameraIconContainer}>
              <Text style={styles.cameraIcon}>📷</Text>
            </View>
          </View>
        </TouchableOpacity>
      </View>

      {/* Scrollable Form Fields */}
      <View style={styles.formContainer}>
        {fields.map((tenantField, index) => {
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

            return (
              <View key={tenantField.name} style={styles.inputContainer}>
                <TextInput
                  label={tenantField.label}
                  value={String(
                    userDetails[tenantField.name as keyof UserInfo] || ""
                  )}
                  onChangeText={(text) => {
                    setUserDetails((prev) => ({
                      ...prev,
                      [tenantField.name]: text,
                    }));
                    if (errors[tenantField.name as keyof typeof errors]) {
                      setErrors((prev) => ({
                        ...prev,
                        [tenantField.name]: undefined,
                      }));
                    }
                  }}
                  secureTextEntry={isPassword && !currentPasswordVisible}
                  error={!!errors[tenantField.name as keyof typeof errors]}
                  style={styles.textInput}
                  contentStyle={styles.textInputContent}
                  theme={{
                    colors: {
                      primary: "#2F61D5",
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
                            isConfirmPassword ? "confirmPassword" : "password"
                          )
                        }
                      />
                    )
                  }
                />
                {errors[tenantField.name as keyof typeof errors] && (
                  <Text style={styles.errorText}>
                    {errors[tenantField.name as keyof typeof errors]}
                  </Text>
                )}
              </View>
            );
          } else if (tenantField.type === FieldType.Date) {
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
                    error={!!errors.dob}
                    theme={{
                      colors: {
                        primary: "#2F61D5",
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

                {showDatePicker && (
                  <DateTimePicker
                    value={userDetails.dob || new Date()}
                    mode="date"
                    display={Platform.OS === "ios" ? "spinner" : "default"}
                    onChange={handleDateChange}
                  />
                )}

                {errors.dob && (
                  <Text style={styles.errorText}>{errors.dob}</Text>
                )}
              </View>
            );
          } else if (tenantField.type === FieldType.Radio) {
            return (
              <View key={tenantField.name} style={styles.inputContainer}>
                <RadioButton.Group
                  onValueChange={(newValue) =>
                    setUserDetails((prev) => ({
                      ...prev,
                      gender: newValue as Gender,
                    }))
                  }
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

                {errors.gender && (
                  <Text style={styles.errorText}>{errors.gender}</Text>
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

      {/* Fixed Button at Bottom */}
      <View style={styles.buttonContainer}>
        <Button
          mode="contained"
          style={styles.button}
          labelStyle={styles.buttonLabel}
          onPress={handlePress}
          contentStyle={styles.buttonContent}
          loading={isLoading}
          disabled={isLoading}
        >
          {isPasswordFieldToBeShown ? "Signup" : "Edit"}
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
            <ProfileSelectModal onClose={() => setIsModalOpen(false)} />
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
    paddingBottom: verticalScale(100), // Space for fixed button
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
    bottom: 0,
    left: 0,
    right: 0,
    paddingVertical: verticalScale(16),
    paddingBottom: verticalScale(32),
  },
  button: {
    backgroundColor: "#2F61D5",
    borderRadius: moderateScale(12),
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
  },
  errorText: {
    color: "#FF4444",
    fontSize: moderateScale(12),
    marginTop: verticalScale(4),
    marginLeft: scale(4),
  },
});

export default TenantPersonalInfo;
