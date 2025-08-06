import { tenantFields } from "@/constants/TenantFields";
import { TenantPersonlInfo } from "@/schemas/validation";
import { Gender, TenantFieldType, TenantUserInfo } from "@/types/tenant";
import DateTimePicker from "@react-native-community/datetimepicker";
import { BlurView } from "expo-blur";
import { useState } from "react";
import {
  Dimensions,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { Button, RadioButton, Text, TextInput } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import z from "zod";
import ProfileSelectModal from "../../ProfileSelectModal";

const TenantPersonalInfo = ({
  currentStep,
  setCurrentStep,
  totalSteps,
}: {
  currentStep: number;
  setCurrentStep: React.Dispatch<React.SetStateAction<number>>;
  totalSteps: number;
}) => {
  const [userDetails, setUserDetails] = useState<TenantUserInfo>({
    firstName: "",
    lastName: "",
    email: "",
    contactNum: "",
    password: "",
    confirmPassword: "",
    gender: Gender.Male,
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
  }>({});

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

  const handleNextPress = async () => {
    if (currentStep < totalSteps) {
      try {
        const parsed = TenantPersonlInfo.parse(userDetails);
        const { confirmPassword, ...data } = parsed;
        console.log("Valid data:", data);
        setErrors({});
        setCurrentStep(currentStep + 1);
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
        } else {
          console.error("Unexpected error:", error);
        }
      }
    }
  };

  const getKeyboardType = (fieldName: string) => {
    switch (fieldName) {
      case 'email':
        return 'email-address';
      case 'contactNum':
        return 'phone-pad';
      default:
        return 'default';
    }
  };

  const getAutoCapitalize = (fieldName: string) => {
    if (fieldName.toLowerCase().includes('password') || fieldName === 'email') {
      return 'none';
    }
    if (fieldName === 'firstName' || fieldName === 'lastName') {
      return 'words';
    }
    return 'sentences';
  };

  const getReturnKeyType = (index: number, totalFields: number) => {
    if (index === totalFields - 1) return 'done';
    return 'next';
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.innerContainer}>
          <ScrollView
            style={styles.scrollContainer}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {/* Header Section */}
            <View style={styles.headerSection}>
              <Text style={styles.titleText}>Personal Information</Text>
              <Text style={styles.subtitleText}>
                Tell us about yourself to get started.
              </Text>
            </View>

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

            {/* Form Fields */}
            <View style={styles.formContainer}>
              {tenantFields.map((tenantField, index) => {
                if (tenantField.type === TenantFieldType.Text) {
                  const isPassword = tenantField.name
                    .toLowerCase()
                    .includes("password");
                  const isConfirmPassword = tenantField.name === "confirmPassword";
                  const currentPasswordVisible = isConfirmPassword
                    ? isConfirmPasswordVisible
                    : isPasswordVisible;

                  return (
                    <View key={tenantField.name} style={styles.inputContainer}>
                      <TextInput
                        label={tenantField.label}
                        value={String(
                          userDetails[tenantField.name as keyof TenantUserInfo] || ""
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
                        keyboardType={getKeyboardType(tenantField.name)}
                        autoCapitalize={getAutoCapitalize(tenantField.name)}
                        autoComplete={
                          tenantField.name === 'email' ? 'email' :
                          tenantField.name === 'password' ? 'password' :
                          tenantField.name === 'confirmPassword' ? 'password' :
                          tenantField.name === 'contactNum' ? 'tel' :
                          tenantField.name === 'firstName' ? 'given-name' :
                          tenantField.name === 'lastName' ? 'family-name' :
                          'off'
                        }
                        returnKeyType={getReturnKeyType(index, tenantFields.length)}
                        onSubmitEditing={() => {
                          if (index === tenantFields.length - 1) {
                            Keyboard.dismiss();
                          }
                        }}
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
                } else if (tenantField.type === TenantFieldType.Date) {
                  return (
                    <View key={tenantField.name} style={styles.inputContainer}>
                      <TouchableOpacity 
                        onPress={() => setShowDatePicker(true)}
                        activeOpacity={0.7}
                      >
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
                          maximumDate={new Date()} // Prevent future dates
                        />
                      )}

                      {errors.dob && (
                        <Text style={styles.errorText}>{errors.dob}</Text>
                      )}
                    </View>
                  );
                } else if (tenantField.type === TenantFieldType.Radio) {
                  return (
                    <View key={tenantField.name} style={styles.inputContainer}>
                      <Text style={styles.radioGroupLabel}>Gender</Text>
                      <RadioButton.Group
                        onValueChange={(newValue) => {
                          setUserDetails((prev) => ({
                            ...prev,
                            gender: newValue as Gender,
                          }));
                          if (errors.gender) {
                            setErrors((prev) => ({ ...prev, gender: undefined }));
                          }
                        }}
                        value={userDetails.gender!}
                      >
                        <View style={styles.radioGroup}>
                          {[Gender.Male, Gender.Female, Gender.Others].map((g) => (
                            <TouchableOpacity
                              key={g}
                              style={styles.radioItem}
                              onPress={() =>
                                setUserDetails((prev) => ({
                                  ...prev,
                                  gender: g,
                                }))
                              }
                              activeOpacity={0.7}
                            >
                              <RadioButton value={g} />
                              <Text style={styles.radioItemText}>
                                {g.charAt(0).toUpperCase() + g.slice(1)}
                              </Text>
                            </TouchableOpacity>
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
            </View>

            {/* Extra padding for keyboard space */}
            <View style={styles.bottomPadding} />
          </ScrollView>

          {/* Fixed Button at Bottom */}
          <View style={styles.buttonContainer}>
            <Button
              mode="contained"
              style={styles.button}
              labelStyle={styles.buttonLabel}
              onPress={handleNextPress}
              contentStyle={styles.buttonContent}
            >
              Next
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
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "transparent",
  },
  innerContainer: {
    flex: 1,
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: verticalScale(120), // Extra space for button + keyboard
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
  },
  inputContainer: {
    marginBottom: verticalScale(20),
  },
  textInput: {
    backgroundColor: "#FFFFFF",
    fontSize: moderateScale(16),
  },
  textInputContent: {
    paddingVertical: verticalScale(4),
  },
  radioGroupLabel: {
    color: "#6B7280",
    fontSize: moderateScale(16),
    fontWeight: "500",
    marginBottom: verticalScale(12),
    paddingLeft: scale(4),
  },
  radioGroup: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    flexWrap: "wrap",
  },
  radioItem: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: scale(20),
    marginBottom: verticalScale(8),
  },
  radioItemText: {
    fontSize: moderateScale(16),
    color: "#1F2937",
    marginLeft: scale(8),
  },
  bottomPadding: {
    height: verticalScale(40),
  },
  buttonContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    paddingVertical: verticalScale(16),
    paddingHorizontal: scale(16),
    paddingBottom: verticalScale(32),
    borderTopWidth: 1,
    borderTopColor: "rgba(0, 0, 0, 0.05)",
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
  errorText: {
    color: "#FF4444",
    fontSize: moderateScale(12),
    marginTop: verticalScale(4),
    marginLeft: scale(4),
  },
});

export default TenantPersonalInfo;