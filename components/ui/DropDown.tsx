import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Animated,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import { ActivityIndicator, TextInput } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

interface DropDownProps<T> {
  data: T[];
  isLoading?: boolean;
  onSelectItem: (item: T) => void;
  renderItem: (item: T) => React.ReactNode;
  keyExtractor: (item: T) => string;
  isSearchable?: boolean;
  placeholder?: string;
  onSearch?: (searchTerm: string) => Promise<void>; // New prop for API search
  searchDebounceMs?: number; // Debounce delay for search
  enableApiSearch?: boolean; // Enable API search functionality
  style?: ViewStyle;
  onExpandStateChange?: (isExpanded: boolean) => void;
}

const DropDown = <T,>({
  data,
  isLoading = false,
  onSelectItem,
  renderItem,
  keyExtractor,
  isSearchable = false,
  placeholder = "Select an item",
  onSearch,
  searchDebounceMs = 500,
  enableApiSearch = false,
  style,
  onExpandStateChange,
}: DropDownProps<T>) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const animatedHeight = useState(new Animated.Value(0))[0];
  const animatedOpacity = useState(new Animated.Value(0))[0];

  // Debounced search effect
  useEffect(() => {
    if (!enableApiSearch || !onSearch || !searchTerm.trim()) {
      setIsSearching(false);
      return;
    }

    const timeoutId = setTimeout(async () => {
      setIsSearching(true);
      try {
        await onSearch(searchTerm.trim());
      } catch (error) {
        console.error("Search error:", error);
      } finally {
        setIsSearching(false);
      }
    }, searchDebounceMs);

    return () => clearTimeout(timeoutId);
  }, [searchTerm, enableApiSearch, onSearch, searchDebounceMs]);

  // Local filtering for non-API search
  const filteredData = useMemo(() => {
    if (!isSearchable || !searchTerm || enableApiSearch) {
      return data;
    }
    return data.filter((item) => {
      if (typeof item === "object" && item !== null && "name" in item) {
        return (item as any).name
          .toLowerCase()
          .includes(searchTerm.toLowerCase());
      }
      return false;
    });
  }, [data, searchTerm, isSearchable, enableApiSearch]);

  const animateDropdown = useCallback(
    (expand: boolean) => {
      // Notify parent about expansion state
      if (onExpandStateChange) {
        onExpandStateChange(expand);
      }

      if (expand) {
        Animated.parallel([
          Animated.timing(animatedHeight, {
            toValue: 1,
            duration: 250,
            useNativeDriver: false,
          }),
          Animated.timing(animatedOpacity, {
            toValue: 1,
            duration: 200,
            useNativeDriver: false,
          }),
        ]).start();
      } else {
        Animated.parallel([
          Animated.timing(animatedOpacity, {
            toValue: 0,
            duration: 200,
            useNativeDriver: false,
          }),
          Animated.timing(animatedHeight, {
            toValue: 0,
            duration: 250,
            useNativeDriver: false,
          }),
        ]).start();
      }
    },
    [animatedHeight, animatedOpacity, onExpandStateChange]
  );

  const toggleDropdown = useCallback(() => {
    const newExpandedState = !isExpanded;
    setIsExpanded(newExpandedState);
    animateDropdown(newExpandedState);
  }, [isExpanded, animateDropdown]);

  const handleSelect = useCallback(
    (item: T) => {
      onSelectItem(item);
      setIsExpanded(false);
      animateDropdown(false);
      setSearchTerm("");
    },
    [onSelectItem, animateDropdown]
  );

  const handleSearchChange = useCallback((text: string) => {
    setSearchTerm(text);
  }, []);

  const isShowingLoader = isLoading || isSearching;

  return (
    <View style={[styles.container, style]}>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          value={searchTerm}
          onChangeText={handleSearchChange}
          placeholder={placeholder}
          editable={isSearchable}
          onFocus={() => {
            if (!isExpanded) {
              setIsExpanded(true);
              animateDropdown(true);
            }
          }}
          right={
            <TextInput.Icon
              icon={isExpanded ? "chevron-up" : "chevron-down"}
              onPress={toggleDropdown}
            />
          }
          textColor="#000"
        />
      </View>

      <Animated.View
        style={[
          styles.dropdownListContainer,
          {
            height: animatedHeight.interpolate({
              inputRange: [0, 1],
              outputRange: [0, 220],
            }),
            opacity: animatedOpacity,
          },
        ]}
        pointerEvents={isExpanded ? "auto" : "none"}
      >
        {isShowingLoader ? (
          <View style={styles.loaderContainer}>
            <ActivityIndicator size="small" />
            <Text style={styles.loadingText}>
              {isSearching ? "Searching..." : "Loading..."}
            </Text>
          </View>
        ) : (
          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {filteredData.length > 0 ? (
              filteredData.map((item) => (
                <TouchableOpacity
                  key={keyExtractor(item)}
                  style={styles.item}
                  onPress={() => handleSelect(item)}
                  activeOpacity={0.7}
                >
                  {renderItem(item)}
                </TouchableOpacity>
              ))
            ) : (
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>
                  {searchTerm ? "No items found" : "Start typing to search"}
                </Text>
              </View>
            )}
          </ScrollView>
        )}
      </Animated.View>
    </View>
  );
};

export default DropDown;

const styles = StyleSheet.create({
  container: {
    position: "relative",
    width: "100%",
  },
  inputContainer: {
    width: "100%",
  },
  textInput: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    fontSize: moderateScale(14),
  },
  dropdownListContainer: {
    position: "absolute",
    top: 60,
    left: 0,
    right: 0,
    borderWidth: 1,
    borderColor: "#E4E7EC",
    borderRadius: moderateScale(8),
    backgroundColor: "#FFFFFF",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    overflow: "hidden",
  },
  loaderContainer: {
    padding: verticalScale(20),
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  loadingText: {
    marginLeft: scale(10),
    color: "#667085",
    fontSize: moderateScale(14),
  },
  item: {
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(16),
    borderBottomWidth: 1,
    borderBottomColor: "#F2F4F7",
  },
  emptyContainer: {
    padding: scale(16),
    alignItems: "center",
  },
  emptyText: {
    color: "#667085",
    fontSize: moderateScale(14),
  },
});
