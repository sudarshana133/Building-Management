import { getProfile } from "@/api/auth";
import TenantPersonalInfo from "@/components/non-authenticated/signup/tenant/TenantPersonalInfo";
import { useUserFormStore } from "@/store/userProfileForm";
import { theme } from "@/styles/theme";
import { mapApiGenderToEnum } from "@/utils/gender";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { ActivityIndicator } from "react-native-paper";
import { scale } from "react-native-size-matters";
const ContactInformation = () => {
  const { setUserDetails, reset } = useUserFormStore();
  const [isDataLoaded, setIsDataLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await getProfile();
        console.log(JSON.stringify(res));
        if (!res) throw new Error("No profile data received");
        setUserDetails({
          firstName: res?.firstName,
          lastName: res?.lastName,
          dob: new Date(res?.dateOfBirth!),
          gender: mapApiGenderToEnum(res?.gender),
          contactNum: res?.phone,
          email: res?.email,
        });
        setIsDataLoaded(true);
      } catch {
        reset();
        setIsDataLoaded(false);
      }
    })();

    return () => {
      reset();
    };
  }, [reset, setUserDetails]);

  // Don't render the form until data is loaded
  if (!isDataLoaded) {
    return (
      <View
        style={[
          styles.componentContainer,
          { justifyContent: "center", alignItems: "center" },
        ]}
      >
        <ActivityIndicator size="large" color={theme.colors.primary} />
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
