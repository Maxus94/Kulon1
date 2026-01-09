import { Image, StyleSheet, Text, View } from "react-native";

const ProductCard = ({ productImage, productName, productPrice }) => (
  <View style={styles.container}>
    <Image style={{ width: 120, height: 120 }} source={productImage}></Image>
    <Text style={styles.itemName}>{productName}</Text>
    <Text style={styles.itemPrice}>від {productPrice} грн</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    width: 192,
    height: 200,
    padding: 8,
    borderWidth: 1,
    borderRadius: 16,
    borderColor: "#B8B8B8",
    justifyContent: "space-between",
    alignItems: "center",
  },
  itemName: {
    fontSize: 18,
    // lineHeight: 1.3,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: 600,
    // lineHeight: 1.3,
  },
});

export default ProductCard;
