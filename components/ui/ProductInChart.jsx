import { Image, StyleSheet, Text, View } from "react-native";

const ProductInChart = () => (
  <View style={styles.productContainer}>
    <Image
      style={styles.productImage}
      source={require("@/assets/images/sg2500.png")}
    ></Image>
    <View style={styles.productInfo}>
      <Text style={styles.productName}>Генератор Schepach SG2500I</Text>
      <Text style={styles.productTrader}>ТОВ "Енергія"</Text>
      <Text style={styles.productPrice}>11700.00 грн</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  productContainer: {
    flexDirection: "row",
    gap: 8,
    width: 132,
  },
  productImage: {
    width: 80,
    height: 80,
  },
  productName: {
    fontWeight: 700,
    lineHeight: 24,
  },
  productTrader: {
    fontSize: 12,
    color: "#888",
  },

  productPrice: {
    fontSize: 18,
    fontWeight: 700,
    lineHeight: 24,
  },
  productInfo: {
    gap: 8,
  },
});

export default ProductInChart;
