import { StyleSheet, View } from "react-native";
import ProductInChart from "./ProductInChart";
import ProductQuantity from "./ProductQuantity";

const ChartItem = () => (
  <View style={styles.container}>
    <ProductInChart></ProductInChart>
    <ProductQuantity></ProductQuantity>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    padding: 24,
  },
});

export default ChartItem;
