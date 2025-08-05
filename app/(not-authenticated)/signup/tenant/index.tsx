import PropertyDetail from "@/components/non-authenticated/signup/tenant/PropertyDetail";
import TenantPersonalInfo from "@/components/non-authenticated/signup/tenant/TenantPersonalInfo";
import UnitDetais from "@/components/non-authenticated/signup/tenant/UnitDetais";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Avatar, Button } from "react-native-paper";
import { scale } from "react-native-size-matters";
const TenantSignup = () => {
  const steps = [
    {
      stepIndex: 1,
      component: <TenantPersonalInfo />,
    },
    {
      stepIndex: 2,
      component: <PropertyDetail />,
    },
    {
      stepIndex: 3,
      component: <UnitDetais />,
    },
  ];
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const handleNextPress = () => {
    if (currentStep < steps.length) {
      // TODO -> submit each page data to the api
      setCurrentStep(currentStep + 1);
    } else {
      router.push("/authenticated/tenant");
    }
  };

  const handleStepperPress = (stepIndex: number) => {
    if (stepIndex < currentStep) {
      setCurrentStep(stepIndex);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.stepperContainer}>
        {steps.map((step, index) => (
          <Pressable
            key={step.stepIndex}
            style={styles.stepWrapper}
            onPress={() => handleStepperPress(index + 1)}
          >
            <Avatar.Text
              size={scale(40)}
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
          </Pressable>
        ))}
      </View>
      <View>
        <Text>Welcome! Let{`'`}s set up your account.</Text>
        <Text>As A Tenant</Text>
      </View>
      {steps.filter((step) => step.stepIndex === currentStep)[0].component}

      <Button mode="contained" style={styles.button} onPress={handleNextPress}>
        {currentStep === steps.length ? "Finish" : "Next"}
      </Button>
    </ScrollView>
  );
};
export default TenantSignup;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: scale(16),
  },
  stepperContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginVertical: scale(24),
  },
  stepWrapper: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  stepAvatar: {
    elevation: 0,
  },
  activeStep: {
    backgroundColor: "#25265E",
  },
  inactiveStep: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#2F61D5",
  },
  completedStep: {
    backgroundColor: "#2F61D5",
  },
  stepLabel: {
    fontSize: scale(16),
    fontWeight: "500",
  },
  activeStepLabel: {
    color: "#FFFFFF",
  },
  inactiveStepLabel: {
    color: "#2F61D5",
  },
  completedStepLabel: {
    color: "#FFFFFF",
  },
  stepperLine: {
    flex: 1,
    height: scale(2),
    marginHorizontal: scale(8),
  },
  activeStepperLine: {
    backgroundColor: "#2F61D5",
  },
  inactiveStepperLine: {
    backgroundColor: "#E0E0E0",
  },
  completedStepperLine: {
    backgroundColor: "#2F61D5",
  },
  button: {
    marginTop: scale(24),
    marginBottom: scale(16),
    backgroundColor: "#2F61D5",
    borderRadius: scale(8),
    paddingVertical: scale(8),
  },
});
