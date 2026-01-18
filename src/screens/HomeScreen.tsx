import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import CustomButton from '../components/CustomButton';
import { useAuth } from '../context/AuthContext';
import LinearGradient from 'react-native-linear-gradient';

const Home = () => {
  const { user, logout } = useAuth();

  return (
    <LinearGradient colors={['#f2f5f8', '#e6f0ff']} style={styles.gradient}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.container}>
          {/* Header / Welcome */}
          <View style={styles.header}>
            <Text style={styles.greeting}>Welcome, {user?.name}!</Text>
            <Text style={styles.subtitle}>Here’s your dashboard</Text>
          </View>

          {/* User Info Card */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Your Profile</Text>
            <Text style={styles.cardContent}>Name: {user?.name}</Text>
            <Text style={styles.cardContent}>Email: {user?.email}</Text>
          </View>

          {/* Quick Actions */}
          <View style={styles.actionContainer}>
            <CustomButton
              title="Logout"
              buttonStyle={styles.logoutButton}
              onPress={logout}
            />
            <CustomButton
              title="Edit Profile"
              buttonStyle={styles.editButton}
              onPress={() => console.log('Edit profile clicked')}
            />
          </View>

          {/* Stats / Insights */}
          <Text style={styles.sectionTitle}>Activity</Text>
          <View style={styles.cardRow}>
            <View style={[styles.statCard, { backgroundColor: '#fcd5ce' }]}>
              <Text style={styles.statNumber}>12</Text>
              <Text style={styles.statLabel}>Messages</Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: '#d0f4de' }]}>
              <Text style={styles.statNumber}>3</Text>
              <Text style={styles.statLabel}>Tasks</Text>
            </View>
          </View>

          <View style={{ height: 50 }} />
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default Home;

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  container: {
    padding: 24,
    flexGrow: 1,
  },
  header: {
    marginBottom: 30,
    marginTop:30
  },
  greeting: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  subtitle: {
    fontSize: 18,
    color: '#555',
    marginTop: 4,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 5,
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 12,
    color: '#333',
  },
  cardContent: {
    fontSize: 16,
    color: '#555',
    marginBottom: 4,
  },
  actionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  logoutButton: { flex: 1, marginRight: 10, backgroundColor: '#ff6b6b' },
  editButton: { flex: 1, marginLeft: 10, backgroundColor: '#4dabf7' },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    flex: 1,
    borderRadius: 16,
    padding: 20,
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statNumber: { fontSize: 28, fontWeight: '700', color: '#1a1a1a' },
  statLabel: { fontSize: 14, color: '#555', marginTop: 4 },
});
