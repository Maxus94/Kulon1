import { StyleSheet, Text, View } from "react-native";
import QuantityButton from "./QuantityButton";

const ProductQuantity = () => (
  <View style={styles.quantityContainer}>
    <Text style={styles.containerTitle}>Кількість</Text>
    <View style={styles.quantitySelect}>
      <QuantityButton plus={false}></QuantityButton>
      <Text style={styles.quantity}>1</Text>
      <QuantityButton plus={true}></QuantityButton>
    </View>
  </View>
);

const styles = StyleSheet.create({
  quantityContainer: {
    width: 136,
    height: 64,
    padding: 4,
    backgroundColor: "#FFDDAA",
    borderRadius: 10,
    alignItems: "center",
  },
  containerTitle: { fontSize: 12, fontWeight: 700 },
  quantitySelect: { flexDirection: "row", gap: 16 },
  quantity: { fontSize: 20 },
});

export default ProductQuantity;
