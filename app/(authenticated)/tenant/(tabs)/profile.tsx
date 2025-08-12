import Welcome from "@/components/authenticated/shared/Welcome";
import { ProfileItem, profileItems } from "@/constants/tenant/ProfileItems";
import {
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { Text } from "react-native-paper";

const Profile = () => {
  const renderItem = (item: ProfileItem, index: number) => {
    return (
      <TouchableOpacity 
        key={item.title} 
        style={styles.profileItem} 
        onPress={item.onClick}
      >
        <View style={styles.itemContent}>
          <View style={styles.iconContainer}>
            {item.icon}
          </View>
          <Text style={styles.itemTitle}>{item.title}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Welcome
        name="Same Kane"
        email="samekane23@gmail.com"
        isNotificationIconRequired={false}
      />
      <View style={styles.profileList}>
        {profileItems.map((item, index) => renderItem(item, index))}
      </View>
    </ScrollView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  profileList: {
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  profileItem: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginBottom: 12,
    paddingVertical: 20,
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  itemContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    marginRight: 16,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#2c3e50',
    flex: 1,
  },
});
