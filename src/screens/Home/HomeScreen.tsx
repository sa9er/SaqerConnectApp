import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from './Home.styles';

interface HomeScreenProps {
  onNavigate: (screen: string) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate }) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>FamilyConnect</Text>
        <Text style={styles.headerSubtitle}>Your private family space</Text>
      </View>

      <View style={styles.content}>
        <TouchableOpacity style={styles.card} onPress={() => onNavigate('messages')}>
          <Text style={styles.cardIcon}>💬</Text>
          <Text style={styles.cardTitle}>Messages</Text>
          <Text style={styles.cardSubtitle}>Chat with your family</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={() => onNavigate('calls')}>
          <Text style={styles.cardIcon}>📞</Text>
          <Text style={styles.cardTitle}>Calls</Text>
          <Text style={styles.cardSubtitle}>Audio & Video calls</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={() => onNavigate('family')}>
          <Text style={styles.cardIcon}>👥</Text>
          <Text style={styles.cardTitle}>Family</Text>
          <Text style={styles.cardSubtitle}>Manage contacts</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={() => onNavigate('files')}>
          <Text style={styles.cardIcon}>📁</Text>
          <Text style={styles.cardTitle}>Files</Text>
          <Text style={styles.cardSubtitle}>Photos, videos & more</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Built with ❤️ for family</Text>
      </View>
    </View>
  );
};

export default HomeScreen;
