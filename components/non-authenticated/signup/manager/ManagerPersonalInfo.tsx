import { handleSignup, updateProfile } from "@/api/auth";
import { uploadImage } from "@/api/images/image";
import AsyncImage from "@/components/ui/AsyncImage";
import ToastHelper from "@/components/ui/Toast";
import { managerFields } from "@/constants/manager/ManagerFields";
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

const ManagerPersonalInfo = ({
  isHeaderRequired,
  isPasswordFieldToBeShown,
}: {
  isHeaderRequired?: boolean;
  isPasswordFieldToBeShown?: boolean;
}) => {
  const { userDetails: managerUserDetails } = useUserFormStore();
  const [userDetails, setUserDetails] = useState<UserInfo>({
    firstName: managerUserDetails.firstName || "",
    lastName: managerUserDetails.lastName || "",
    email: managerUserDetails.email || "",
    dob: managerUserDetails.dob || new Date(),
    contactNum: managerUserDetails.contactNum || "",
    password: "",
    confirmPassword: "",
    gender: managerUserDetails.gender || Gender.Male,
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
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [profileImageUrl, setProfileImageUrl] = useState<string | null>(
    managerUserDetails.profileImageUrl || null,
  );
  const [imageUploadLoading, setImageUploadLoading] = useState(false);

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

  const handleSignupPress = async () => {
    try {
      setIsLoading(true);
      setImageUploadLoading(false);

      const schema = isPasswordFieldToBeShown
        ? UserSignupInfo
        : UserContactInfo;

      schema.parse(userDetails);
      setErrors({});

      let s3Url = profileImageUrl;

      if (selectedImage) {
        setImageUploadLoading(true);
        const pickedImage = {
          uri: selectedImage,
          fileName: "profile.jpg",
        } as ImagePicker.ImagePickerAsset;
        const formData = getFormData(pickedImage, "PROFILE");
        const imageResponse = await uploadImage(formData);
        s3Url = imageResponse.data.fileUrl;
        setImageUploadLoading(false);
        setProfileImageUrl(s3Url);
      }

      if (isPasswordFieldToBeShown) {
        const { confirmPassword, ...data } = userDetails;
        await handleSignup(data, Role.Manager);
        router.push("/(not-authenticated)/login");
      } else {
        await updateProfile({
          firstName: userDetails.firstName,
          lastName: userDetails.lastName,
          email: userDetails.email,
          dateOfBirth: userDetails.dob.toISOString().split("T")[0],
          phone: userDetails.contactNum,
          gender: mapGenderEnumtoString(userDetails.gender),
          profileImageUrl: s3Url || "",
        });
        ToastHelper.success({
          title: "Successfully updated profile",
        });
      }
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        const formatted = error.format();
        setErrors({
          firstName: formatted.firstName?._errors?.[0],
          lastName: formatted.lastName?._errors?.[0],
          email: formatted.email?._errors?.[0],
          contactNum: formatted.contactNum?._errors?.[0],
          password: formatted.password?._errors?.[0],
          confirmPassword: formatted.confirmPassword?._errors?.[0],
          dob: formatted.dob?._errors?.[0],
          gender: formatted.gender?._errors?.[0],
        });
      } else if (error instanceof AxiosError) {
        setErrors({ general: error.message });
      } else {
        setErrors({ general: error?.message || "Unknown error occurred." });
      }

      if (!isPasswordFieldToBeShown) {
        ToastHelper.error({
          title: "Failed to update profile",
        });
      }
    } finally {
      setIsLoading(false);
      setImageUploadLoading(false);
    }
  };

  return (
    <View style={styles.container}>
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
        {managerFields.map((managerField, index) => {
          if (managerField.type === FieldType.Text) {
            const isPassword = managerField.name
              .toLowerCase()
              .includes("password");
            const isConfirmPassword = managerField.name === "confirmPassword";
            const currentPasswordVisible = isConfirmPassword
              ? isConfirmPasswordVisible
              : isPasswordVisible;
            if (isPassword && !isPasswordFieldToBeShown) {
              return null;
            }
            return (
              <View key={managerField.name} style={styles.inputContainer}>
                <TextInput
                  label={managerField.label}
                  value={String(
                    userDetails[managerField.name as keyof UserInfo] || "",
                  )}
                  onChangeText={(text) => {
                    setUserDetails((prev) => ({
                      ...prev,
                      [managerField.name]: text,
                    }));
                    if (errors[managerField.name as keyof typeof errors]) {
                      setErrors((prev) => ({
                        ...prev,
                        [managerField.name]: undefined,
                      }));
                    }
                  }}
                  secureTextEntry={isPassword && !currentPasswordVisible}
                  error={!!errors[managerField.name as keyof typeof errors]}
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
                {errors[managerField.name as keyof typeof errors] && (
                  <Text style={styles.errorText}>
                    {errors[managerField.name as keyof typeof errors]}
                  </Text>
                )}
              </View>
            );
          } else if (managerField.type === FieldType.Date) {
            return (
              <View key={managerField.name} style={styles.inputContainer}>
                <TouchableOpacity onPress={() => setShowDatePicker(true)}>
                  <TextInput
                    label={managerField.label}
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
          } else if (managerField.type === FieldType.Radio) {
            return (
              <View key={managerField.name} style={styles.inputContainer}>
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
          style={[
            styles.button,
            isLoading || imageUploadLoading ? { opacity: 0.5 } : {},
          ]}
          labelStyle={styles.buttonLabel}
          onPress={handleSignupPress}
          contentStyle={styles.buttonContent}
          loading={isLoading || imageUploadLoading}
          disabled={isLoading || imageUploadLoading}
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

export default ManagerPersonalInfo;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "transparent",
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
    backgroundColor: theme.colors.primary,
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
    marginVertical: verticalScale(4),
    marginLeft: scale(4),
  },
});
