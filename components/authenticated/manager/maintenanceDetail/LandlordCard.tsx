import React from "react";
import { StyleSheet } from "react-native";
import { Avatar, Card, IconButton, List } from "react-native-paper";
import { moderateScale, scale } from "react-native-size-matters";

interface Props {
  landlord: {
    name: string;
    email: string;
    phoneNumber: string;
  };
}

export const LandlordCard: React.FC<Props> = ({ landlord }) => {
  return (
    <>
      <Card.Title title="Landlord Details" titleStyle={styles.cardTitle} />
      <Card style={styles.card} mode="elevated">
        <Card.Content>
          <List.Item
            title={landlord.name}
            description={`${landlord.email.slice(0, 10)}...\n${
              landlord.phoneNumber
            }`}
            left={() => (
              <Avatar.Image
                size={moderateScale(48)}
                source={{
                  uri: "https://via.placeholder.com/150/4A90E2/FFFFFF?text=SK",
                }}
              />
            )}
            right={() => (
              <IconButton
                icon="message"
                size={moderateScale(24)}
                iconColor="#2F61D5"
                style={styles.messageButton}
              />
            )}
            titleStyle={styles.landlordName}
            descriptionStyle={styles.landlordContact}
          />
        </Card.Content>
      </Card>
    </>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: scale(16),
    marginBottom: scale(12),
    backgroundColor: "#fff",
    elevation: 2,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  cardTitle: {
    fontSize: moderateScale(18),
    fontWeight: "600",
    color: "#2F61D5",
    marginTop: scale(8),
  },
  landlordName: {
    fontSize: moderateScale(18),
    fontWeight: "bold",
    color: "#2c3e50",
  },
  landlordContact: {
    fontSize: moderateScale(14),
    color: "#666",
    marginTop: scale(4),
    lineHeight: moderateScale(20),
  },
  messageButton: {
    backgroundColor: "#f0f8ff",
    margin: 0,
  },
});
