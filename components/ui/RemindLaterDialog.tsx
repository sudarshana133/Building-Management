import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { Button, Dialog, Portal, Text } from "react-native-paper";
import { scale } from "react-native-size-matters";

interface RemindLaterDialogProps {
  isDialogVisible: boolean;
  cancelDialog: () => void;
  saveDialog: (selectedDate: Date, selectedTime: Date) => void;
  title?: string;
  leaseId?: string;
  dueDate?: string;
}

const RemindLaterDialog = ({
  isDialogVisible,
  cancelDialog,
  saveDialog,
  title = "Silver Birch Villa",
  leaseId = "Lease-001",
  dueDate = "Jan 1, 2025",
}: RemindLaterDialogProps) => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedTime, setSelectedTime] = useState<Date>(new Date());
  const [showTimePicker, setShowTimePicker] = useState(false);

  // Generate next 5 days from today
  const generateDates = () => {
    const dates = [];
    const today = new Date();

    for (let i = 0; i < 5; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push(date);
    }
    return dates;
  };

  const dates = generateDates();
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const isSameDay = (date1: Date, date2: Date) => {
    return date1.toDateString() === date2.toDateString();
  };

  const handleTimeChange = (event: any, time?: Date) => {
    setShowTimePicker(false);
    if (time) {
      setSelectedTime(time);
    }
  };

  const handleSave = () => {
    // Combine selected date with selected time
    const finalDateTime = new Date(selectedDate);
    finalDateTime.setHours(selectedTime.getHours());
    finalDateTime.setMinutes(selectedTime.getMinutes());

    saveDialog(selectedDate, finalDateTime);
  };

  // Reset to current date/time when dialog opens
  useEffect(() => {
    if (isDialogVisible) {
      const now = new Date();
      setSelectedDate(now);
      setSelectedTime(now);
    }
  }, [isDialogVisible]);

  return (
    <Portal>
      <Dialog
        visible={isDialogVisible}
        onDismiss={cancelDialog}
        style={styles.dialog}
      >
        <Dialog.Content style={styles.dialogContent}>
          {/* Header */}
          <Text style={styles.dialogTitle}>Remind Me</Text>
          <View style={styles.divider} />

          {/* Property Info */}
          <Text style={styles.propertyTitle}>{title}</Text>
          <Text style={styles.leaseInfo}>{leaseId}</Text>
          <Text style={styles.dueDateInfo}>{dueDate}</Text>

          {/* Day Selection */}
          <Text style={styles.sectionTitle}>Day</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.dateContainer}
          >
            {dates.map((date, index) => {
              const isSelected = isSameDay(date, selectedDate);
              return (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.dateButton,
                    isSelected && styles.selectedDateButton,
                  ]}
                  onPress={() => setSelectedDate(date)}
                >
                  <Text
                    style={[
                      styles.dateNumber,
                      isSelected && styles.selectedDateText,
                    ]}
                  >
                    {String(date.getDate()).padStart(2, "0")}
                  </Text>
                  <Text
                    style={[
                      styles.dayName,
                      isSelected && styles.selectedDateText,
                    ]}
                  >
                    {dayNames[date.getDay()]}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Time Selection */}
          <Text style={styles.sectionTitle}>Time</Text>
          <TouchableOpacity
            style={styles.timeButton}
            onPress={() => setShowTimePicker(true)}
          >
            <Text style={styles.timeText}>{formatTime(selectedTime)}</Text>
            <Ionicons name="time-outline" size={scale(20)} color="#2F61D5" />
          </TouchableOpacity>

          {/* DateTime Picker */}
          {showTimePicker && (
            <DateTimePicker
              value={selectedTime}
              mode="time"
              is24Hour={false}
              display="spinner"
              onChange={handleTimeChange}
            />
          )}
        </Dialog.Content>

        <Dialog.Actions style={styles.dialogActions}>
          <Button
            onPress={cancelDialog}
            style={styles.cancelButton}
            labelStyle={styles.cancelButtonText}
          >
            Cancel
          </Button>
          <Button
            onPress={handleSave}
            mode="contained"
            buttonColor="#2F61D5"
            style={styles.saveButton}
            labelStyle={styles.saveButtonText}
          >
            Save
          </Button>
        </Dialog.Actions>
      </Dialog>
    </Portal>
  );
};

export default RemindLaterDialog;

const styles = StyleSheet.create({
  dialog: {
    backgroundColor: "white",
    borderRadius: scale(20),
    margin: scale(20),
  },
  dialogContent: {
    paddingHorizontal: scale(24),
    paddingTop: scale(24),
    paddingBottom: scale(16),
  },
  dialogTitle: {
    fontSize: scale(20),
    fontWeight: "600",
    color: "#2F61D5",
    textAlign: "center",
    marginBottom: scale(16),
  },
  divider: {
    height: 1,
    backgroundColor: "#E5E5E5",
    marginBottom: scale(20),
  },
  propertyTitle: {
    fontSize: scale(18),
    fontWeight: "600",
    color: "#1A1A3C",
    marginBottom: scale(4),
  },
  leaseInfo: {
    fontSize: scale(14),
    color: "#999",
    marginBottom: scale(2),
  },
  dueDateInfo: {
    fontSize: scale(14),
    color: "#999",
    marginBottom: scale(24),
  },
  sectionTitle: {
    fontSize: scale(16),
    fontWeight: "600",
    color: "#1A1A3C",
    marginBottom: scale(16),
  },
  dateContainer: {
    marginBottom: scale(24),
  },
  dateButton: {
    backgroundColor: "#F8F9FA",
    paddingVertical: scale(12),
    paddingHorizontal: scale(16),
    borderRadius: scale(12),
    marginRight: scale(8),
    minWidth: scale(60),
    alignItems: "center",
  },
  selectedDateButton: {
    backgroundColor: "#2F61D5",
  },
  dateNumber: {
    fontSize: scale(16),
    fontWeight: "600",
    color: "#1A1A3C",
    marginBottom: scale(2),
  },
  dayName: {
    fontSize: scale(12),
    color: "#666",
  },
  selectedDateText: {
    color: "white",
  },
  timeButton: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#F8F9FA",
    paddingVertical: scale(16),
    paddingHorizontal: scale(16),
    borderRadius: scale(12),
    marginBottom: scale(24),
  },
  timeText: {
    fontSize: scale(16),
    fontWeight: "600",
    color: "#1A1A3C",
  },
  dialogActions: {
    paddingHorizontal: scale(24),
    paddingBottom: scale(24),
    gap: scale(12),
  },
  cancelButton: {
    flex: 1,
    backgroundColor: "#F0F0F0",
    borderRadius: scale(12),
  },
  saveButton: {
    flex: 1,
    borderRadius: scale(12),
  },
  cancelButtonText: {
    fontSize: scale(14),
    fontWeight: "600",
    color: "#666",
  },
  saveButtonText: {
    fontSize: scale(14),
    fontWeight: "600",
    color: "white",
  },
});
