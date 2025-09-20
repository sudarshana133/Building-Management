import PropertyDetail from "@/components/non-authenticated/signup/manager/PropertyDetail";
import UnitDetais from "@/components/non-authenticated/signup/manager/UnitDetails";
import { theme } from "@/styles/theme";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

const TenantSignup = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [propertyId, setPropertyId] = useState("");

  const steps = [
    {
      stepIndex: 1,
      stepName: "Property",
      component: (
        <PropertyDetail
          currentStep={currentStep}
          setCurrentStep={setCurrentStep}
          totalSteps={2}
          setPropertyId={setPropertyId}
        />
      ),
    },
    {
      stepIndex: 2,
      stepName: "Unit",
      component: <UnitDetais propertyId={propertyId} />,
    },
  ];

  const renderContent = () => (
    <View style={styles.container}>
      {/* This header is likely part of your navigation stack, but the title/subtitle are here */}
      <View style={styles.headerSection}>
        <Text style={styles.title}>Add Property Details</Text>
        <Text style={styles.subtitle}>
          Set up your property to start managing tenants.
        </Text>
      </View>
      {/* Tabs Container */}
      <View style={styles.tabsContainer}>
        {steps.map((step) => {
          const isActive = currentStep === step.stepIndex;
          return (
            <Pressable key={step.stepIndex} style={styles.tab}>
              <Text style={[styles.tabText, isActive && styles.activeTabText]}>
                {step.stepName}
              </Text>
              {isActive && <View style={styles.activeTabIndicator} />}
            </Pressable>
          );
        })}
      </View>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Dynamic Component */}
        <View style={styles.componentContainer}>
          {steps.find((step) => step.stepIndex === currentStep)?.component}
        </View>
      </ScrollView>
    </View>
  );
  return Platform.OS === "ios" ? (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior="padding"
      keyboardVerticalOffset={80}
    >
      {renderContent()}
    </KeyboardAvoidingView>
  ) : (
    renderContent()
  );
};

export default TenantSignup;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  headerSection: {
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(20),
    paddingBottom: verticalScale(10),
  },
  title: {
    fontSize: moderateScale(24),
    fontWeight: "700",
    color: theme.colors.primaryTextColor,
    marginBottom: verticalScale(8),
  },
  subtitle: {
    fontSize: moderateScale(16),
    color: theme.colors.secondaryTextColor,
    lineHeight: moderateScale(22),
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: verticalScale(100),
  },
  tabsContainer: {
    flexDirection: "row",
    marginHorizontal: scale(16),
    marginTop: verticalScale(20),
    elevation: 3,
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    backgroundColor: theme.colors.secondaryBackground,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: verticalScale(16),
  },
  tabText: {
    fontSize: moderateScale(16),
    fontWeight: "500",
    color: theme.colors.secondary,
  },
  activeTabText: {
    color: theme.colors.primary,
    fontWeight: "600",
  },
  activeTabIndicator: {
    height: verticalScale(2.5),
    width: "100%",
    backgroundColor: theme.colors.primary,
    position: "absolute",
    bottom: 0,
  },
  componentContainer: {
    flex: 1,
    paddingHorizontal: scale(16),
    marginTop: verticalScale(24),
  },
});
