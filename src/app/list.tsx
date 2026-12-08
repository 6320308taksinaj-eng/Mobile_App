import { FlatList, StyleSheet, Text, View } from 'react-native'
type Student = { id: number; name: string; age: number; major: string };

const students: Student[] = [
  { id: 101, name: "John Doe", age: 20, major: "Information Technology" },
  { id: 102, name: "Jane Smith", age: 22, major: "Information Technology" },
  { id: 103, name: "Michael Johnson", age: 21, major: "Accounting" },
];

export default function list() {
  return (
    <FlatList
      data={students}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <view style={styles.card}>
          <Text style={styles.name}>{item.name}</Text>
          <Text> รหัส {item.id} . {item.major}</Text>
        </view>
      )}
    />
  )
}

const styles = StyleSheet.create({
  list: {
    padding: 16,
    gap: 12
  },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    elevation: 2
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2563eb"
  },
});