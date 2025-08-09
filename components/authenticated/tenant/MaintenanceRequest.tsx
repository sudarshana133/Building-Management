import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import {
  Avatar,
  Card,
  Chip,
  IconButton,
  List,
  Surface,
  Text,
  TextInput,
} from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

export interface MaintenanceRequestData {
  id: string;
  title: string;
  category: string;
  status: "In Progress" | "Completed" | "Pending" | "Cancelled";
  apartment: {
    name: string;
    type: string;
    address: string;
  };
  submittedDate: string;
  lastUpdate: string;
  landlord: {
    name: string;
    email: string;
    phone: string;
    avatar: string;
  };
  description: string;
  timeline: {
    id: string;
    type: "request" | "update" | "visit";
    title: string;
    date: string;
    time: string;
    description: string;
  }[];
  messages: {
    id: string;
    sender: "tenant" | "landlord";
    message: string;
    timestamp: string;
  }[];
}

const MaintenanceRequest = () => {
  const [newMessage, setNewMessage] = useState("");

  const maintenanceData: MaintenanceRequestData = {
    id: "MR-2025-001",
    title: "Sunset Apartments",
    category: "Plumbing",
    status: "In Progress",
    apartment: {
      name: "Sunset Apartments",
      type: "Apartment",
      address: "789 Maple Street, Denver, CO 80202, USA",
    },
    submittedDate: "Jan 15, 2025",
    lastUpdate: "Feb 10, 2025",
    landlord: {
      name: "Same Kane",
      email: "samekane23@gmail.com",
      phone: "(303) 555-6213",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    },
    description:
      "The television is not working as expected. It does not turn on, and there is no display, sound, or power indicator light. I have already checked the power cable, socket, and remote batteries, but the TV remains completely unresponsive. It seems to require professional inspection or repair to resolve the issue.",
    timeline: [
      {
        id: "1",
        type: "request",
        title: "Maintenance Request Submit",
        date: "Jan 15, 2025",
        time: "12:15 am",
        description: "Your Maintenance Request has been submitted.",
      },
      {
        id: "2",
        type: "visit",
        title: "Visit Schedule",
        date: "Jan 15, 2025",
        time: "12:15 am",
        description: "Plumber visit scheduled by manager.",
      },
      {
        id: "3",
        type: "visit",
        title: "Visit Schedule",
        date: "Jan 15, 2025",
        time: "12:15 am",
        description: "Plumber visit scheduled by manager.",
      },
    ],
    messages: [
      {
        id: "1",
        sender: "tenant",
        message:
          "Hi, I've submitted a maintenance request for the plumbing issue.",
        timestamp: "Jan 15, 2025 • 12:20 pm",
      },
      {
        id: "2",
        sender: "landlord",
        message:
          "Thanks for reporting this. I've scheduled a plumber visit for tomorrow.",
        timestamp: "Jan 15, 2025 • 2:30 pm",
      },
    ],
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "In Progress":
        return "#9C27B0";
      case "Completed":
        return "#4CAF50";
      case "Pending":
        return "#FF9800";
      case "Cancelled":
        return "#F44336";
      default:
        return "#666";
    }
  };

  const getTimelineIcon = (type: string) => {
    switch (type) {
      case "request":
        return "clipboard-check";
      case "visit":
        return "calendar-clock";
      case "update":
        return "update";
      default:
        return "information";
    }
  };

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // Add message sending logic here
      setNewMessage("");
    }
  };

  const renderTimelineItem = (item: any) => (
    <List.Item
      key={item.id}
      title={item.title}
      description={`${item.date} • ${item.time}\n${item.description}`}
      left={(props) => (
        <List.Icon
          {...props}
          icon={getTimelineIcon(item.type)}
          color="#2F61D5"
        />
      )}
      titleStyle={styles.timelineTitle}
      descriptionStyle={styles.timelineDescription}
      style={styles.timelineItem}
    />
  );

  const renderMessage = (message: any) => (
    <Card
      key={message.id}
      style={[
        styles.messageCard,
        message.sender === "tenant"
          ? styles.tenantMessageCard
          : styles.landlordMessageCard,
      ]}
      mode="contained"
    >
      <Card.Content style={styles.messageContent}>
        <Text variant="bodyMedium" style={styles.messageText}>
          {message.message}
        </Text>
        <Text variant="bodySmall" style={styles.messageTime}>
          {message.timestamp}
        </Text>
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      {/* Header Card */}
      <Card style={styles.card} mode="elevated">
        <Card.Content>
          <View style={styles.headerRow}>
            <View style={styles.headerLeft}>
              <List.Icon icon="tools" color="#2F61D5" />
              <View style={styles.headerInfo}>
                <Text variant="headlineSmall" style={styles.mainTitle}>
                  {maintenanceData.title}
                </Text>
                <Text variant="bodyMedium" style={styles.category}>
                  {maintenanceData.category}
                </Text>
              </View>
            </View>
            <Chip
              mode="flat"
              textStyle={[
                styles.statusText,
                { color: getStatusColor(maintenanceData.status) },
              ]}
              style={[
                styles.statusChip,
                {
                  backgroundColor: `${getStatusColor(
                    maintenanceData.status
                  )}20`,
                },
              ]}
            >
              {maintenanceData.status}
            </Chip>
          </View>

          <List.Item
            title={maintenanceData.apartment.name}
            description={maintenanceData.apartment.address}
            left={(props) => <List.Icon {...props} icon="office-building" />}
            titleStyle={styles.apartmentTitle}
            descriptionStyle={styles.apartmentAddress}
            style={styles.apartmentItem}
          />

          <View style={styles.dateRow}>
            <View style={styles.dateItem}>
              <Text variant="bodySmall" style={styles.dateLabel}>
                Submitted:
              </Text>
              <Text variant="bodyLarge" style={styles.dateValue}>
                {maintenanceData.submittedDate}
              </Text>
            </View>
            <View style={styles.dateItem}>
              <Text variant="bodySmall" style={styles.dateLabel}>
                Last Update:
              </Text>
              <Text variant="bodyLarge" style={styles.dateValue}>
                {maintenanceData.lastUpdate}
              </Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* Landlord Details */}
      <Card style={styles.card} mode="elevated">
        <Card.Title title="Landlord Details" titleStyle={styles.cardTitle} />
        <Card.Content>
          <List.Item
            title={maintenanceData.landlord.name}
            description={`${maintenanceData.landlord.email}\n${maintenanceData.landlord.phone}`}
            left={() => (
              <Avatar.Image
                size={moderateScale(48)}
                source={{ uri: maintenanceData.landlord.avatar }}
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

      {/* Description */}
      <Card style={styles.card} mode="elevated">
        <Card.Title title="Description" titleStyle={styles.cardTitle} />
        <Card.Content>
          <Text variant="bodyMedium" style={styles.description}>
            {maintenanceData.description}
          </Text>
        </Card.Content>
      </Card>

      {/* Maintenance Progress */}
      <Card style={styles.card} mode="elevated">
        <Card.Title
          title="Maintenance Progress"
          titleStyle={styles.cardTitle}
        />
        <Card.Content style={styles.timelineContent}>
          {maintenanceData.timeline.map(renderTimelineItem)}
          <Text variant="bodyMedium" style={styles.repliesCount}>
            {maintenanceData.messages.length} replies
          </Text>
        </Card.Content>
      </Card>

      {/* Messages */}
      <Card style={styles.card} mode="elevated">
        <Card.Content>
          <View style={styles.messagesContainer}>
            {maintenanceData.messages.map(renderMessage)}
          </View>
        </Card.Content>
      </Card>

      {/* Message Input */}
      <Surface style={styles.messageInputContainer} elevation={4}>
        <TextInput
          placeholder="Enter message"
          value={newMessage}
          onChangeText={setNewMessage}
          multiline
          style={styles.messageInput}
          contentStyle={styles.messageInputContent}
          right={
            <TextInput.Icon
              icon="send"
              onPress={handleSendMessage}
              disabled={!newMessage.trim()}
            />
          }
        />
      </Surface>
    </View>
  );
};

export default MaintenanceRequest;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  card: {
    marginHorizontal: scale(16),
    marginBottom: scale(12),
    backgroundColor: "#fff",
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: verticalScale(16),
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "flex-start",
    flex: 1,
  },
  headerInfo: {
    marginLeft: scale(8),
    flex: 1,
  },
  mainTitle: {
    color: "#2c3e50",
    fontWeight: "bold",
  },
  category: {
    color: "#666",
    marginTop: verticalScale(4),
  },
  statusChip: {
    alignSelf: "flex-start",
  },
  statusText: {
    fontSize: moderateScale(12),
    fontWeight: "600",
  },
  apartmentItem: {
    paddingLeft: 0,
    marginBottom: verticalScale(16),
  },
  apartmentTitle: {
    fontSize: moderateScale(16),
    color: "#2c3e50",
    fontWeight: "600",
  },
  apartmentAddress: {
    fontSize: moderateScale(14),
    color: "#666",
  },
  dateRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  dateItem: {
    flex: 1,
  },
  dateLabel: {
    color: "#666",
  },
  dateValue: {
    color: "#2c3e50",
    fontWeight: "600",
    marginTop: verticalScale(4),
  },
  cardTitle: {
    fontSize: moderateScale(18),
    fontWeight: "600",
    color: "#2F61D5",
  },
  landlordName: {
    fontSize: moderateScale(18),
    fontWeight: "bold",
    color: "#2c3e50",
  },
  landlordContact: {
    fontSize: moderateScale(14),
    color: "#666",
    marginTop: verticalScale(4),
  },
  messageButton: {
    backgroundColor: "#f0f8ff",
    margin: 0,
  },
  description: {
    color: "#2c3e50",
    lineHeight: moderateScale(20),
  },
  timelineContent: {
    paddingVertical: 0,
  },
  timelineItem: {
    paddingLeft: 0,
    marginBottom: verticalScale(8),
  },
  timelineTitle: {
    fontSize: moderateScale(16),
    fontWeight: "600",
    color: "#2c3e50",
  },
  timelineDescription: {
    fontSize: moderateScale(14),
    color: "#666",
    lineHeight: moderateScale(18),
  },
  repliesCount: {
    color: "#666",
    textAlign: "center",
    marginTop: verticalScale(16),
  },
  messagesContainer: {
    paddingVertical: verticalScale(8),
  },
  messageCard: {
    marginBottom: verticalScale(12),
    maxWidth: "85%",
    elevation: 1,
  },
  tenantMessageCard: {
    alignSelf: "flex-end",
    backgroundColor: "#2F61D5",
  },
  landlordMessageCard: {
    alignSelf: "flex-start",
    backgroundColor: "#f8f9fa",
  },
  messageContent: {
    paddingVertical: verticalScale(8),
  },
  messageText: {
    color: "#2c3e50",
    marginBottom: verticalScale(4),
  },
  messageTime: {
    color: "#666",
  },
  messageInputContainer: {
    marginHorizontal: scale(16),
    marginTop: scale(12),
    marginBottom: scale(16),
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(12),
    backgroundColor: "#fff",
    borderRadius: moderateScale(12),
  },
  messageInput: {
    backgroundColor: "transparent",
    fontSize: moderateScale(14),
  },
  messageInputContent: {
    paddingHorizontal: scale(12),
  },
});
