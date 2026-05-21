import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from './Calls.styles';

interface DialerProps {
  onStartCall: (type: 'audio' | 'video') => void;
}

const Dialer: React.FC<DialerProps> = ({ onStartCall }) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Calls</Text>
      </View>

      <View style={styles.recentCalls}>
        <Text style={styles.sectionTitle}>Recent</Text>
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>📞</Text>
          <Text style={styles.emptyText}>No recent calls</Text>
          <Text style={styles.emptySubtext}>Start a call with your family</Text>
        </View>
      </View>

      <View style={styles.callActions}>
        <TouchableOpacity
          style={[styles.callButton, styles.audioCall]}
          onPress={() => onStartCall('audio')}
        >
          <Text style={styles.callButtonIcon}>🎤</Text>
          <Text style={styles.callButtonText}>Audio Call</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.callButton, styles.videoCall]}
          onPress={() => onStartCall('video')}
        >
          <Text style={styles.callButtonIcon}>📹</Text>
          <Text style={styles.callButtonText}>Video Call</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Dialer;
