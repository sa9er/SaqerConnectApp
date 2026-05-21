import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, FlatList,
  SafeAreaView, StatusBar, KeyboardAvoidingView, Platform,
} from 'react-native';
import styles from './Messages.styles';
import { colors } from '../../styles/theme';
import { connect, disconnect, getSocket } from '../../services/signaling';

const USER_ID = 'user-' + Math.random().toString(36).substr(2, 9);
const ROOM = 'family';

interface Message {
  id: string;
  userId: string;
  text: string;
  createdAt: number;
}

const MessagesScreen = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState('');
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    const socket = connect(USER_ID, ROOM);

    socket.on('message-history', (history: Message[]) => {
      setMessages(history);
    });

    socket.on('new-message', (msg: Message) => {
      setMessages(prev => [...prev, msg]);
    });

    return () => disconnect();
  }, []);

  const sendMessage = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const socket = getSocket();
    if (!socket) return;
    socket.emit('send-message', { text: trimmed });
    setText('');
  };

  const renderMessage = ({ item }: { item: Message }) => {
    const isMine = item.userId === USER_ID;
    return (
      <View style={isMine ? styles.myMessage : styles.theirMessage}>
        {!isMine && <Text style={styles.messageUser}>{item.userId}</Text>}
        <Text style={styles.messageText}>{item.text}</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Messages</Text>
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={item => item.id}
          style={styles.messageList}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyIcon}>💬</Text>
              <Text style={styles.emptyText}>No messages yet</Text>
            </View>
          }
        />

        <View style={styles.inputBar}>
          <TextInput
            style={styles.input}
            value={text}
            onChangeText={setText}
            placeholder="Type a message..."
            placeholderTextColor={colors.textMuted}
            onSubmitEditing={sendMessage}
            returnKeyType="send"
          />
          <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
            <Text style={styles.sendText}>Send</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default MessagesScreen;
