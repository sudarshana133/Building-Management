import { useDebounce } from "@/hooks/useDebounce";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Dropdown } from "react-native-element-dropdown";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

interface DropDownProps<T> {
  data: T[];
  isSearchable: boolean;
  onSelecteItem: (item: T) => void;
  label: string;
  placeholder: string;
  searchPlaceholder: string;
  onSearch?: (searchTerm: string) => Promise<T[]>;
  selectedValue?: string | null;
  emptyListMessage?: string;
}

const DropDown = <T,>({
  data,
  isSearchable,
  onSelecteItem,
  label,
  placeholder,
  searchPlaceholder,
  onSearch,
  selectedValue: externalSelectedValue,
  emptyListMessage,
}: DropDownProps<T>) => {
  const [isFocus, setIsFocus] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredData, setFilteredData] = useState(data);
  const [selectedValue, setSelectedValue] = useState<any>(null);
  const [selectedLabel, setSelectedLabel] = useState<string>("");

  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  useEffect(() => {
    if (externalSelectedValue) {
      setSelectedValue(externalSelectedValue);
    } else {
      setSelectedValue(null);
    }
  }, [externalSelectedValue]);

  // Safe string conversion function to fix TypeScript error
  const safeToString = (item: T): string => {
    if (typeof item === "string") {
      return item;
    }
    if (typeof item === "object" && item !== null) {
      // Check if it has the label property
      if (label in (item as any)) {
        return String((item as any)[label]);
      }
    }
    try {
      return String(item);
    } catch {
      return "";
    }
  };

  // Transform data to work with react-native-element-dropdown
  const transformedData = filteredData.map((item, index) => {
    const itemLabel = safeToString(item);
    return {
      label: itemLabel,
      value: itemLabel, // Using label as value for consistency
      originalItem: item,
      index: index,
    };
  });

  // Handle search
  useEffect(() => {
    const performSearch = async () => {
      if (debouncedSearchTerm && onSearch) {
        try {
          const results = await onSearch(debouncedSearchTerm);
          setFilteredData(results);
        } catch (error) {
          console.error("Search error:", error);
          setFilteredData([]);
        }
      } else if (!debouncedSearchTerm) {
        setFilteredData(data);
      }
    };

    performSearch();
  }, [debouncedSearchTerm, onSearch, data]);

  // Update filtered data when original data changes
  useEffect(() => {
    if (!debouncedSearchTerm) {
      setFilteredData(data);
    }
  }, [data, debouncedSearchTerm]);

  // Check if selected value still exists in current data
  useEffect(() => {
    if (selectedLabel && transformedData.length > 0) {
      const exists = transformedData.some(
        (item) => item.label === selectedLabel
      );
      if (!exists) {
        setSelectedValue(selectedLabel);
      }
    }
  }, [transformedData, selectedLabel]);

  const handleChange = (item: any) => {
    const newValue = item.label;
    const newLabel = item.label;

    setSelectedValue(newValue);
    setSelectedLabel(newLabel);
    onSelecteItem(item.originalItem);

    // Clear search term after selection
    setSearchTerm("");
    setIsFocus(false);
  };

  const handleBlur = () => {
    setIsFocus(false);
    // Reset to original data when not searching
    if (!selectedLabel) {
      setSearchTerm("");
      setFilteredData(data);
    }
  };

  const renderItem = (item: any) => (
    <View style={styles.item}>
      <Text style={styles.itemText}>{item.label}</Text>
    </View>
  );

  const EmptyListComponent = ({ message }: { message?: string }) => (
    <View style={styles.emptyListContainer}>
      <Text style={styles.emptyListText}>{message || "No items found"}</Text>
    </View>
  );

  return (
    <View>
      <Dropdown
        data={transformedData}
        search={isSearchable && data.length > 0}
        style={[styles.dropdown, isFocus && { borderColor: "#3366FF" }]}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        inputSearchStyle={styles.inputSearchStyle}
        onFocus={() => setIsFocus(true)}
        onBlur={handleBlur}
        onChange={handleChange}
        labelField="label"
        valueField="value"
        searchPlaceholder={searchPlaceholder}
        placeholder={selectedLabel || placeholder}
        value={selectedValue}
        renderItem={renderItem}
        onChangeText={setSearchTerm}
        maxHeight={200}
        autoScroll={false}
        flatListProps={{
          ListEmptyComponent: <EmptyListComponent message={emptyListMessage} />,
        }}
      />
    </View>
  );
};

export default DropDown;

const styles = StyleSheet.create({
  dropdown: {
    height: verticalScale(50),
    borderColor: "#E4E7EC",
    borderWidth: 1,
    borderRadius: moderateScale(8),
    paddingHorizontal: scale(12),
    backgroundColor: "#FFFFFF",
  },
  placeholderStyle: {
    fontSize: moderateScale(14),
    color: "#98A2B3",
  },
  selectedTextStyle: {
    fontSize: moderateScale(14),
    color: "#101828",
  },
  inputSearchStyle: {
    height: verticalScale(40),
    fontSize: moderateScale(14),
    borderRadius: moderateScale(8),
    paddingHorizontal: scale(12),
  },
  item: {
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(16),
    borderBottomWidth: 1,
    borderBottomColor: "#F2F4F7",
  },
  itemText: {
    fontSize: moderateScale(14),
    color: "#101828",
  },
  emptyListContainer: {
    padding: verticalScale(25),
    alignItems: "center",
  },
  emptyListText: {
    fontSize: moderateScale(14),
    color: "#98A2B3",
  },
});
