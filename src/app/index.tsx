import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function index() {
  return (
    // เปลี่ยน Viwe <ScollView ContentContainerStyle={styles.container}> หากต้องการให้เลื่อนหน้าจอได้ หากเลื่อนหน้าจอไม่ไป
  
    <View style={styles.container}>
      <Text style={styles.title}>Example this days</Text>
      <Link href="/hello" style={styles.link}>1. Hello Native</Link>
      <Link href="/counter" style={styles.link}>2. Counter</Link>
      <Link href="/greet" style={styles.link}>3. Greet Textinput</Link>
      <Link href="/list" style={styles.link}>4. Student List</Link>
      <Link href="/studentapi" style={styles.link}>5. Student API</Link>
      <Link href="/profile" style={styles.link}>6. My Profile</Link>
      <Link href="/calc" style={styles.link}>7. Calculator</Link>
      <Link href="/recipes" style={styles.link}>8. Recipe List [FlatList]</Link>
      <Link href="/shop" style={styles.link}>9. shop</Link>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 12
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBlock: 4,
  },
  link: {
    backgroundColor: "#2563eb",
    color: "#fff",
    fontSize: 18,
    padding: 16,
    borderRadius: 12,
  }
})