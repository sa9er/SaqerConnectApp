import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from './Calls.styles';

interface ActiveCallProps {
  callType: 'audio' | 'video';
  duration: number;
  onEnd: () => void;
}

const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

const ActiveCall: React.FC<ActiveCallProps> = ({ callType, duration, onEnd }) => {
  return (
    <View style={callType === 'video' ? styles.videoBackground : styles.audioBackground}>
      <View style={styles.callInfo}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>👤</Text>
        </View>
        <Text style={styles.callName}>Family Member</Text>
        <Text style={styles.callStatus}>
          {callType === 'video' ? '📹 Video call' : '🎤 Audio call'}
        </Text>
        <Text style={styles.timer}>{formatTime(duration)}</Text>
      </View>

      {callType === 'video' && (
        <View style={styles.videoPlaceholder}>
          <Text style={styles.videoPlaceholderText}>📹 Camera will appear here</Text>
        </View>
      )}

      <View style={styles.callControls}>
        <ControlButton icon="🎤" label="Mute" />
        <ControlButton icon="🔊" label="Speaker" />
        {callType === 'video' && <ControlButton icon="📹" label="Camera" />}
        <TouchableOpacity style={[styles.controlButton, styles.endCallButton]} onPress={onEnd}>
          <Text style={styles.controlIcon}>🔴</Text>
          <Text style={styles.controlLabel}>End</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const ControlButton = ({ icon, label }: { icon: string; label: string }) => (
  <TouchableOpacity style={styles.controlButton}>
    <Text style={styles.controlIcon}>{icon}</Text>
    <Text style={styles.controlLabel}>{label}</Text>
  </TouchableOpacity>
);

export default ActiveCall;
