import ChartItem from "@/components/ui/ChartItem";
import Footer from "@/components/ui/Footer";
import FooterItem from "@/components/ui/FooterItem";
import Header from "@/components/ui/Header";
import MyButton from "@/components/ui/MyButton";
import ProductCard from "@/components/ui/ProductCard";
import ProductInChart from "@/components/ui/ProductInChart";
import ProductQuantity from "@/components/ui/ProductQuantity";
import QuantityButton from "@/components/ui/QuantityButton";
import SearchButton from "@/components/ui/SearchButton";
import SearchInput from "@/components/ui/SearchInput";
import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";

const footerItems = [
  {
    itemID: 1,
    itemName: "Каталог",
    itemImage: require("@/assets/images/Catalog.png"),
  },
  {
    itemID: 2,
    itemName: "Кошик",
    itemImage: require("@/assets/images/Cart.png"),
  },
  {
    itemID: 3,
    itemName: "Улюблене",
    itemImage: require("@/assets/images/Favorites.png"),
  },
  {
    itemID: 4,
    itemName: "Профіль",
    itemImage: require("@/assets/images/Profile.png"),
  },
];

export default function HomeScreen() {
  return (
    <ScrollView>
      <View
        style={{
          marginTop: 60,
          alignItems: "center",
          gap: 16,
          backgroundColor: "#fff",
        }}
      >
        <MyButton buttonText="PresS"></MyButton>
        <SearchButton></SearchButton>
        <SearchInput></SearchInput>
        <Header></Header>
        <FooterItem
          itemName="Каталог"
          itemImage={require("@/assets/images/Catalog.png")}
        ></FooterItem>
        <Footer footerItems={footerItems}></Footer>
        <ProductCard
          productImage={require("@/assets/images/sg2500.png")}
          productName="Schepach SG2500I"
          productPrice={14800}
        ></ProductCard>
        <ProductInChart></ProductInChart>
        <QuantityButton plus={true}></QuantityButton>
        <ProductQuantity></ProductQuantity>
        <ChartItem></ChartItem>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
});
