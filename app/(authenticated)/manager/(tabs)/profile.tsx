import Welcome from "@/components/authenticated/shared/Welcome";
import CustomModal from "@/components/ui/CustomModal";
import {
  ProfileItem,
  createProfileItems,
} from "@/constants/manager/ProfileItems";
import { router } from "expo-router";
import React, { useState } from "react";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { Text } from "react-native-paper";

const Profile = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [modalConfig, setModalConfig] = useState<any>(null);

  // Function to show custom modal
  const showCustomModal = (config: any) => {
    setModalConfig({
      ...config,
      onCancel: () => {
        setModalVisible(false);
        config.onCancel?.();
      },
      onConfirm: () => {
        setModalVisible(false);
        config.onConfirm?.();
      },
    });
    setModalVisible(true);
  };

  // Get profile items with modal functionality
  const profileItems = createProfileItems(showCustomModal);

  const renderItem = (item: ProfileItem, index: number) => {
    return (
      <TouchableOpacity
        key={item.title}
        style={styles.profileItem}
        onPress={item.onClick}
      >
        <View style={styles.itemContent}>
          <View style={styles.iconContainer}>{item.icon}</View>
          <Text style={styles.itemTitle}>{item.title}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Welcome
        isNotificationIconRequired={false}
        onProfileIconClick={() => {
          router.push({
            pathname: "/(authenticated)/manager/personalInfo"
          })
        }}
      />
      <View style={styles.profileList}>
        {profileItems.map((item, index) => renderItem(item, index))}
      </View>

      {/* Custom Modal */}
      {modalConfig && (
        <CustomModal
          visible={modalVisible}
          title={modalConfig.title}
          description={modalConfig.description}
          confirmText={modalConfig.confirmText}
          cancelText={modalConfig.cancelText}
          onCancel={modalConfig.onCancel}
          onConfirm={modalConfig.onConfirm}
          onDismiss={() => setModalVisible(false)}
        />
      )}
    </ScrollView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  profileList: {
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  profileItem: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    marginBottom: 12,
    paddingVertical: 20,
    paddingHorizontal: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  itemContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconContainer: {
    marginRight: 16,
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: "500",
    color: "#2c3e50",
    flex: 1,
  },
});
