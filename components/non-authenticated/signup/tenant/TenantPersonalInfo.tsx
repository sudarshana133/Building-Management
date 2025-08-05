import { tenantFields } from "@/constants/TenantFields";
import DateTimePicker from "@react-native-community/datetimepicker";
import { BlurView } from "expo-blur";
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
import { Text, TextInput } from "react-native-paper";
import { scale } from "react-native-size-matters";
import ProfileSelectModal from "../../ProfileSelectModal";

const TenantPersonalInfo = () => {
  const [userDetails, setUserDetails] = useState<TenantUserInfo>({
    firstName: "",
    lastName: "",
    email: "",
    contactNum: "",
    password: "",
    confirmPassword: "",
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] =
    useState(false);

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

  return (
    <View style={{ flex: 1 }}>
      <Text variant="titleLarge">Personal Information </Text>
      <Text variant="bodyLarge">Tell us about yourself to get started.</Text>
      <TouchableOpacity onPress={() => setIsModalOpen(true)}>
        <Image source={require("../../../../assets/images/profile.png")} />
      </TouchableOpacity>

      {tenantFields.map((tenantField) => {
        if (tenantField.type === "text") {
          const isPassword = tenantField.name
            .toLowerCase()
            .includes("password");
          const isConfirmPassword = tenantField.name === "confirmPassword";
          const currentPasswordVisible = isConfirmPassword
            ? isConfirmPasswordVisible
            : isPasswordVisible;

          return (
            <TextInput
              key={tenantField.name}
              label={tenantField.label}
              value={String(
                userDetails[tenantField.name as keyof TenantUserInfo] || ""
              )}
              onChangeText={(text) =>
                setUserDetails((prev) => ({
                  ...prev,
                  [tenantField.name]: text,
                }))
              }
              secureTextEntry={isPassword && !currentPasswordVisible}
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
          );
        } else if (tenantField.type === "date") {
          return (
            <View key={tenantField.name}>
              <TouchableOpacity onPress={() => setShowDatePicker(true)}>
                <TextInput
                  label={tenantField.label}
                  value={
                    userDetails.dob ? userDetails.dob.toLocaleDateString() : ""
                  }
                  editable={false}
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
            </View>
          );
        }
        return null;
      })}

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
  modalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "transparent",
  },
  modalContent: {
    backgroundColor: "white",
    height: Dimensions.get("window").height * 0.3,
    borderTopLeftRadius: scale(20),
    borderTopRightRadius: scale(20),
    padding: scale(20),
  },
});

export default TenantPersonalInfo;
