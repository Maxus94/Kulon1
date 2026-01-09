import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import SearchInput from "./SearchInput";

const Header = () => (
  <View style={styles.container}>
    <View style={styles.logo}>
      <TouchableOpacity>
        <Image source={require("@/assets/images/Hamburger.png")} />
      </TouchableOpacity>
      <Image source={require("@/assets/images/Logo.png")} />
    </View>
    <SearchInput></SearchInput>
  </View>
);

const styles = StyleSheet.create({
  container: {
    height: 164,
    width: "100%",
    backgroundColor: "#ffddaa",
    padding: 24,
    paddingTop: 16,
    gap: 24,
  },
  logo: {
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
  },
});

export default Header;
