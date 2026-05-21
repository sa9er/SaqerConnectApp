import React, { useState, useEffect, useRef } from 'react';
import { SafeAreaView, StatusBar, Alert } from 'react-native';
import Dialer from './Dialer';
import ActiveCall from './ActiveCall';
import { colors } from '../../styles/theme';
import { connect, disconnect, getSocket } from '../../services/signaling';

const USER_ID = 'user-' + Math.random().toString(36).substr(2, 9);
const ROOM = 'family';

const CallsScreen = () => {
  const [isInCall, setIsInCall] = useState(false);
  const [callType, setCallType] = useState<'audio' | 'video' | null>(null);
  const [callDuration, setCallDuration] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const socket = connect(USER_ID, ROOM);
    socket.on('incoming-call', (data: any) => {
      Alert.alert('Incoming Call', `${data.from} is calling (${data.callType})`, [
        { text: 'Decline', style: 'cancel' },
        {
          text: 'Answer',
          onPress: () => {
            setCallType(data.callType);
            setIsInCall(true);
            setCallDuration(0);
            intervalRef.current = setInterval(() => setCallDuration(prev => prev + 1), 1000);
          },
        },
      ]);
    });
    return () => {
      disconnect();
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const handleStartCall = (type: 'audio' | 'video') => {
    const socket = getSocket();
    if (!socket) return;
    socket.emit('call-user', { callType: type });
    setCallType(type);
    setIsInCall(true);
    setCallDuration(0);
    intervalRef.current = setInterval(() => setCallDuration(prev => prev + 1), 1000);
  };

  const handleEndCall = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsInCall(false);
    setCallType(null);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />
      {isInCall && callType ? (
        <ActiveCall callType={callType} duration={callDuration} onEnd={handleEndCall} />
      ) : (
        <Dialer onStartCall={handleStartCall} />
      )}
    </SafeAreaView>
  );
};

export default CallsScreen;
