import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';

export default function Shop() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.shopName}>ร้านสวัสดิการ IT</Text>
        <Text style={styles.hours}>เวลาเปิดร้าน: จันทร์ - ศุกร์ 08:30 - 16:30 น.</Text>
        <Text style={styles.admin}>ผู้ดูแล: คริษฐา จาคีไพบูลย์ </Text>
        <Text style={styles.admin}>รหัสนักศึกษา: 68319010016</Text>

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.button, styles.primaryButton]}
            onPress={() => router.push('/products')}
          >
            <Text style={styles.buttonText}>ดูสินค้า</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.secondaryButton]}
            onPress={() => router.push('/order')}
          >
            <Text style={styles.buttonText}>คิดเงิน</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f1f5f9',
    padding: 16,
  },
  card: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 20,
    alignItems: 'center',
    elevation: 2,
    gap: 8,
  },
  shopName: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#0f172a',
    textAlign: 'center',
  },
  hours: {
    fontSize: 15,
    color: '#64748b',
    textAlign: 'center',
  },
  admin: {
    fontSize: 15,
    color: '#334155',
    textAlign: 'center',
    marginBottom: 12,
  },
  buttonRow: {
    flexDirection: 'row',
    width: '100%',
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  primaryButton: {
    backgroundColor: '#1d4ed8',
  },
  secondaryButton: {
    backgroundColor: '#059669',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },
});