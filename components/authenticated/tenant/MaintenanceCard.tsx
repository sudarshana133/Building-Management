import { Image, StyleSheet, Text, View } from "react-native";
import { scale } from "react-native-size-matters";

interface MaintenanceProps {
  title: string;
  status: string;
  category: string;
  description: string;
  images: string[];
  submittedDate: string;
  managerUpdate: string;
}

export default function MaintenanceCard({
  title,
  status,
  category,
  description,
  images,
  submittedDate,
  managerUpdate,
}: MaintenanceProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Maintenance</Text>
      <View style={styles.card}>
        <View style={styles.topRow}>
          <View>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.category}>{category}</Text>
          </View>
          <Text style={styles.status}>{status}</Text>
        </View>
        <Text style={styles.desc}>{description}</Text>
        <View style={styles.imageRow}>
          {images.map((uri, index) => (
            <Image key={index} source={{ uri }} style={styles.image} />
          ))}
        </View>
        <Text style={styles.submitted}>Submitted: {submittedDate}</Text>
        <View style={styles.updateBox}>
          <Text style={styles.managerLabel}>Manager Update:</Text>
          <Text style={styles.managerUpdate}>{managerUpdate}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: scale(16),
    marginTop: scale(16),
    marginBottom: scale(24),
  },
  header: { fontSize: scale(16), fontWeight: "bold", marginBottom: scale(8) },
  card: {
    backgroundColor: "white",
    borderRadius: scale(12),
    padding: scale(12),
    shadowColor: "#000",
    shadowOpacity: 0.1,
    elevation: 2,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: { fontWeight: "bold", fontSize: scale(14) },
  category: { color: "#888", fontSize: scale(12) },
  status: {
    backgroundColor: "#E3DDFD",
    color: "#6B5CFF",
    fontSize: scale(12),
    paddingHorizontal: scale(8),
    paddingVertical: scale(4),
    borderRadius: scale(12),
  },
  desc: { fontSize: scale(12), marginTop: scale(8), color: "#333" },
  imageRow: { flexDirection: "row", marginTop: scale(10), gap: scale(8) },
  image: { width: scale(80), height: scale(60), borderRadius: scale(6) },
  submitted: { fontSize: scale(11), color: "#888", marginTop: scale(8) },
  updateBox: {
    backgroundColor: "#F5F5F5",
    marginTop: scale(8),
    padding: scale(10),
    borderRadius: scale(8),
  },
  managerLabel: { fontSize: scale(11), color: "#666" },
  managerUpdate: { fontSize: scale(12), fontWeight: "500", color: "#000" },
});
