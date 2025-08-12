import TenantPersonalInfo from "@/components/non-authenticated/signup/tenant/TenantPersonalInfo";
import { useUserFormStore } from "@/store/userProfileForm";
import { Gender } from "@/types/shared/userInfo";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { ActivityIndicator } from "react-native-paper";
import { scale } from "react-native-size-matters";
const ContactInformation = () => {
  const { setUserDetails, reset } = useUserFormStore();
  const [isDataLoaded, setIsDataLoaded] = useState(false);

  useEffect(() => {
    // TODO -> later call the api to get the user details
    setUserDetails({
      firstName: "Sam",
      lastName: "Kane",
      dob: new Date(),
      gender: Gender.Others,
      contactNum: "0123345678",
      email: "samkane@example.com",
    });
    setIsDataLoaded(true);
    return () => {
      reset();
    };
  }, []);

  // Don't render the form until data is loaded
  if (!isDataLoaded) {
    return (
      <View
        style={[
          styles.componentContainer,
          { justifyContent: "center", alignItems: "center" },
        ]}
      >
        <ActivityIndicator size="large" color="#2F61D5" />
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.componentContainer}>
      <TenantPersonalInfo
        isHeaderRequired={false}
        isPasswordFieldToBeShown={false}
      />
    </ScrollView>
  );
};
export default ContactInformation;
const styles = StyleSheet.create({
  componentContainer: {
    flex: 1,
    paddingHorizontal: scale(20),
    marginTop: scale(20),
  },
});
