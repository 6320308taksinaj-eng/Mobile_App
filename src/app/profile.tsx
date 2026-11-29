
import React from 'react'
import { StyleSheet, Text, View, Pressable } from 'react-native'

const Profile = () => {
  return (
    <View style={styles.container}>
      <View style={styles.card}>

        <Text style={styles.title}>My Profile</Text>

        <Text style={styles.name}>ชื่อ-สกุล:นางสาวคริษฐา จาคีไพบูลย์</Text>
        <Text style={styles.info}>รหัสนักศึกษา:68319010016</Text>
        <Text style={styles.info}>สาขาวิชา: เทคโนโลยีสารสนเทศ</Text>

        <View style={styles.divider} />

        <Text style={styles.subtitle}>งานอดิเรก</Text>

        <Text style={styles.skill}> วาดภาพ/ออกแบบตัวละคร</Text>
        <Text style={styles.skill}> ทำอาหาร</Text>
        <Text style={styles.skill}> สะสมหนังสือที่สนใจ</Text>
        <Text style={styles.skill}> อ่านนิยายและวรรณกรรม,จิตวิทยาและพัฒนาตนเอง</Text>

        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>ติดต่อ</Text>
        </Pressable>

      </View>
    </View>
  )
}

export default Profile

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f1f5f9',
    padding: 20,
  },
  card: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 25,
    elevation: 5,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2563eb',
    textAlign: 'center',
    marginBottom: 25,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 12,
  },
  info: {
    fontSize: 16,
    color: '#475569',
    marginBottom: 10,
  },
  divider: {
    height: 1,
    backgroundColor: '#cbd5e1',
    marginVertical: 20,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2563eb',
    marginBottom: 12,
  },
  skill: {
    fontSize: 16,
    color: '#475569',
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#ff496e',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
})
