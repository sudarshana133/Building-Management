import ManagerPersonalInfo from "@/components/non-authenticated/signup/manager/ManagerPersonalInfo";
import PropertyDetail from "@/components/non-authenticated/signup/manager/PropertyDetail";
import UnitDetails from "@/components/non-authenticated/signup/manager/UnitDetails";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Avatar } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

const ManagerSignup = () => {
  const [currentStep, setCurrentStep] = useState(1);

  const handleStepperPress = (stepIndex: number) => {
    if (stepIndex < currentStep) {
      setCurrentStep(stepIndex);
    }
  };
  const steps = [
    {
      stepIndex: 1,
      component: (
        <ManagerPersonalInfo
          currentStep={currentStep}
          setCurrentStep={setCurrentStep}
          totalSteps={3}
        />
      ),
    },
    {
      stepIndex: 2,
      component: (
        <PropertyDetail
          currentStep={currentStep}
          setCurrentStep={setCurrentStep}
          totalSteps={3}
        />
      ),
    },
    {
      stepIndex: 3,
      component: <UnitDetails />,
    },
  ];
  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Stepper Container */}
        <View style={styles.stepperContainer}>
          {steps.map((step, index) => (
            <View key={step.stepIndex} style={styles.stepWrapper}>
              <Pressable
                onPress={() => handleStepperPress(index + 1)}
                style={({ pressed }) => [
                  styles.stepButton,
                  pressed && styles.stepButtonPressed,
                ]}
              >
                <Avatar.Text
                  size={moderateScale(45)}
                  label={step.stepIndex.toString()}
                  style={[
                    styles.stepAvatar,
                    currentStep > step.stepIndex
                      ? styles.completedStep
                      : currentStep === step.stepIndex
                      ? styles.activeStep
                      : styles.inactiveStep,
                  ]}
                  labelStyle={[
                    styles.stepLabel,
                    currentStep > step.stepIndex
                      ? styles.completedStepLabel
                      : currentStep === step.stepIndex
                      ? styles.activeStepLabel
                      : styles.inactiveStepLabel,
                  ]}
                />
              </Pressable>
              {index < steps.length - 1 && (
                <View
                  style={[
                    styles.stepperLine,
                    currentStep > step.stepIndex + 1
                      ? styles.completedStepperLine
                      : currentStep > step.stepIndex
                      ? styles.activeStepperLine
                      : styles.inactiveStepperLine,
                  ]}
                />
              )}
            </View>
          ))}
        </View>

        {/* Header Section */}
        <View style={styles.headerContainer}>
          <Text style={styles.welcomeText}>Welcome! Let{`'`}s set up</Text>
          <Text style={styles.welcomeText}>your account.</Text>
          <Text style={styles.roleText}>As a Manager</Text>
        </View>

        {/* Dynamic Component */}
        <View style={styles.componentContainer}>
          {steps.filter((step) => step.stepIndex === currentStep)[0].component}
        </View>
      </ScrollView>
    </View>
  );
};

export default ManagerSignup;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: verticalScale(100), // Space for fixed button
  },
  stepperContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginVertical: verticalScale(32),
    paddingHorizontal: scale(20),
    backgroundColor: "#FFFFFF",
    paddingVertical: verticalScale(20),
    marginHorizontal: scale(16),
    borderRadius: moderateScale(12),
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  stepWrapper: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  stepButton: {
    borderRadius: moderateScale(30),
  },
  stepButtonPressed: {
    opacity: 0.7,
  },
  stepAvatar: {
    elevation: 0,
    shadowColor: "transparent",
  },
  activeStep: {
    backgroundColor: "#25265E",
  },
  inactiveStep: {
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderColor: "#E0E7FF",
  },
  completedStep: {
    backgroundColor: "#2F61D5",
  },
  stepLabel: {
    fontSize: moderateScale(16),
    fontWeight: "600",
  },
  activeStepLabel: {
    color: "#FFFFFF",
  },
  inactiveStepLabel: {
    color: "#9CA3AF",
  },
  completedStepLabel: {
    color: "#FFFFFF",
  },
  stepperLine: {
    width: scale(60),
    height: moderateScale(3),
    marginHorizontal: scale(12),
    borderRadius: moderateScale(2),
  },
  activeStepperLine: {
    backgroundColor: "#2F61D5",
  },
  inactiveStepperLine: {
    backgroundColor: "#E5E7EB",
  },
  completedStepperLine: {
    backgroundColor: "#2F61D5",
  },
  headerContainer: {
    paddingHorizontal: scale(20),
    marginBottom: verticalScale(24),
    alignItems: "center",
  },
  welcomeText: {
    fontSize: moderateScale(24),
    fontWeight: "700",
    color: "#1F2937",
    textAlign: "center",
    lineHeight: moderateScale(32),
  },
  roleText: {
    fontSize: moderateScale(16),
    color: "#6B7280",
    marginTop: verticalScale(8),
    fontWeight: "400",
  },
  componentContainer: {
    flex: 1,
    paddingHorizontal: scale(20),
  },
});
