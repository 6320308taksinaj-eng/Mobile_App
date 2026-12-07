import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

// ฟังก์ชันคำนวณราคาสินค้า
const calculateTotal = (price: number, quantity: number): number => {
  return price * quantity;
};

const Calc = () => {
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");

  // ตรวจสอบข้อมูล
  const isValid =
    price.trim() !== "" &&
    quantity.trim() !== "" &&
    Number.isFinite(Number(price)) &&
    Number.isFinite(Number(quantity)) &&
    Number(price) >= 0 &&
    Number(quantity) > 0;

  // คำนวณราคา
  const total = isValid ? calculateTotal(Number(price), Number(quantity)) : 0;

  // VAT 7%
  const vat = total * 0.07;

  // ราคารวม VAT
  const totalVat = total + vat;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>เครื่องคำนวณราคารวม</Text>

      <Text style={styles.label}>ราคาสินค้า</Text>

      <TextInput
        style={styles.input}
        placeholder="กรอกราคาสินค้า"
        keyboardType="numeric"
        value={price}
        onChangeText={setPrice}
      />

      <Text style={styles.label}>จำนวนสินค้า</Text>

      <TextInput
        style={styles.input}
        placeholder="กรอกจำนวนสินค้า"
        keyboardType="numeric"
        value={quantity}
        onChangeText={setQuantity}
      />

      {/* แสดงผลลัพธ์ */}
      {!isValid ? (
        <Text style={styles.warning}>กรุณากรอกราคาและจำนวน</Text>
      ) : (
        <View style={styles.result}>
          <Text style={styles.resultText}>ราคารวม: {total.toFixed(2)} บาท</Text>

          <Text style={styles.resultText}>VAT 7%: {vat.toFixed(2)} บาท</Text>

          <Text style={styles.totalText}>
            รวมทั้งหมด: {totalVat.toFixed(2)} บาท
          </Text>
        </View>
      )}
    </View>
  );
};

export default Calc;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 30,
    backgroundColor: '#f1f5f9',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#2563eb',
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    fontSize: 20,
    marginBottom: 15,
    color: "#1e293b",
  },
  result: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },
  resultText: {
    fontSize: 16,
    marginBottom: 8,
    color: "#475569",
  },
  totalText: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#16a34a",
    marginTop: 8,
  },
  warning: {
    color: "red",
    textAlign: "center",
    marginTop: 15,
    fontSize: 16,
  },
});
