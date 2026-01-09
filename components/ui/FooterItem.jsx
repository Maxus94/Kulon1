import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const FooterItem = ({ itemName, itemImage }) => (
  <TouchableOpacity>
    <View style={styles.container}>
      <Image source={itemImage} />
      <Text>{itemName}</Text>
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    height: 44,
    alignItems: "center",
    justifyContent: "space-between",
  },
  logo: {
    flexDirection: "row",
    gap: 12,
  },
});

export default FooterItem;
