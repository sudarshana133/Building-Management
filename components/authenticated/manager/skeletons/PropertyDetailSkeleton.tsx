import Skeleton from "@/components/ui/Skeleton";
import React from "react";
import { StyleSheet, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";

const PropertyDetailsSkeleton = () => (
  <ScrollView
    style={styles.container}
    contentContainerStyle={{ paddingBottom: 32 }}
    showsVerticalScrollIndicator={false}
  >
    {/* Main Image Card */}
    <View style={styles.card}>
      <Skeleton
        animated
        height={160}
        borderRadius={18}
        style={styles.imageBlock}
      />
      <View style={styles.textRow}>
        <Skeleton
          animated
          width="65%"
          height={19}
          borderRadius={8}
          style={styles.spaced}
        />
        <Skeleton
          animated
          width="40%"
          height={14}
          borderRadius={8}
          style={styles.spaced}
        />
      </View>
      <View style={styles.statsRow}>
        {[1, 2, 3].map((k) => (
          <Skeleton
            key={k}
            animated
            width={62}
            height={26}
            borderRadius={10}
            style={styles.stat}
          />
        ))}
      </View>
    </View>
    {/* Financial Overview Card */}
    <View style={styles.card}>
      <Skeleton
        animated
        width="30%"
        height={15}
        borderRadius={8}
        style={styles.headerBar}
      />
      <Skeleton
        animated
        width="70%"
        height={13}
        borderRadius={6}
        style={styles.spaced}
      />
      <Skeleton animated width="40%" height={13} borderRadius={6} />
    </View>
    {/* Tenants Card */}
    <View style={styles.card}>
      {[1, 2].map((k) => (
        <View key={k} style={styles.row}>
          <Skeleton
            animated
            width={36}
            height={36}
            borderRadius={18}
            style={styles.avatar}
          />
          <View style={{ flex: 1, marginLeft: 14 }}>
            <Skeleton
              animated
              width="55%"
              height={15}
              borderRadius={6}
              style={styles.spaced}
            />
            <Skeleton animated width="35%" height={11} borderRadius={6} />
          </View>
          <Skeleton animated width={64} height={24} borderRadius={12} />
        </View>
      ))}
    </View>
    {/* Maintenance Card */}
    <View style={styles.card}>
      <Skeleton
        animated
        width="30%"
        height={14}
        borderRadius={8}
        style={styles.headerBar}
      />
      <View style={styles.row}>
        <Skeleton
          animated
          width={30}
          height={30}
          borderRadius={15}
          style={styles.avatar}
        />
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Skeleton
            animated
            width="50%"
            height={12}
            borderRadius={6}
            style={styles.spaced}
          />
          <Skeleton animated width="25%" height={12} borderRadius={6} />
        </View>
        <Skeleton animated width={42} height={20} borderRadius={10} />
      </View>
    </View>
    {/* Unit List */}
    <View style={styles.card}>
      <Skeleton
        animated
        width="35%"
        height={16}
        borderRadius={8}
        style={styles.headerBar}
      />
      {[1, 2, 3, 4, 5].map((k) => (
        <View key={k} style={styles.unitRow}>
          <Skeleton
            animated
            width={13}
            height={13}
            borderRadius={6.5}
            style={styles.dot}
          />
          <View style={{ flex: 1, marginLeft: 10 }}>
            <Skeleton
              animated
              width="30%"
              height={12}
              borderRadius={6}
              style={styles.spaced}
            />
            <Skeleton animated width="45%" height={11} borderRadius={6} />
          </View>
          <Skeleton
            animated
            width={54}
            height={20}
            borderRadius={10}
            style={{ marginRight: 8 }}
          />
          <Skeleton animated width={30} height={11} borderRadius={5.5} />
        </View>
      ))}
    </View>
  </ScrollView>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F6F7F9" },
  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    marginHorizontal: 10,
    marginTop: 14,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.02,
    shadowRadius: 4,
  },
  imageBlock: { width: "100%", marginBottom: 12 },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
  },
  stat: { marginHorizontal: 4 },
  textRow: { marginTop: 10 },
  headerBar: { marginBottom: 14, marginTop: 2 },
  row: { flexDirection: "row", alignItems: "center", marginVertical: 10 },
  avatar: {},
  unitRow: { flexDirection: "row", alignItems: "center", marginVertical: 8 },
  dot: {},
  spaced: { marginBottom: 5 },
});

export default PropertyDetailsSkeleton;
