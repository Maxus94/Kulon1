import { StyleSheet, View } from "react-native";
import FooterItem from "./FooterItem";

const Footer = ({ footerItems }) => (
  <View style={styles.container}>
    {/* <FooterItem
      itemName="Каталогk"
      itemImage={require("@/assets/images/Catalog.png")}
    /> */}
    {/* <FooterItem
      itemName="Кошик"
      itemImage={require("@/assets/images/Cart.png")}
    />
    <FooterItem
      itemName="Улюблене"
      itemImage={require("@/assets/images/Favorites.png")}
    />
    <FooterItem
      itemName="Профіль"
      itemImage={require("@/assets/images/Profile.png")}
    /> */}
    {footerItems.map((item) => (
      <FooterItem
        key={item.itemID}
        itemName={item.itemName}
        itemImage={item.itemImage}
      ></FooterItem>
    ))}
  </View>
);

const styles = StyleSheet.create({
  container: {
    height: 76,
    width: "100%",
    backgroundColor: "#ffddaa",
    padding: 24,
    paddingTop: 16,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  logo: {
    gap: 12,
    alignItems: "center",
  },
});

export default Footer;
