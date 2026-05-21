import React, { useState } from 'react';
import { SafeAreaView, StatusBar, View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import HomeScreen from './src/screens/Home/HomeScreen';
import CallsScreen from './src/screens/Calls/CallsScreen';
import MessagesScreen from './src/screens/Messages/MessagesScreen';
import { colors, spacing } from './src/styles/theme';

type Screen = 'home' | 'calls' | 'messages' | 'family' | 'files';

const App = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'calls':
        return <CallsScreen />;
      case 'messages':
        return <MessagesScreen />;
      case 'family':
      case 'files':
        return (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderIcon}>🚧</Text>
            <Text style={styles.placeholderText}>Coming Soon</Text>
          </View>
        );
      default:
        return <HomeScreen onNavigate={(s) => setCurrentScreen(s as Screen)} />;
    }
  };

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />
      {renderScreen()}
      {currentScreen !== 'home' && (
        <TouchableOpacity style={styles.backButton} onPress={() => setCurrentScreen('home')}>
          <Text style={styles.backText}>← Home</Text>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  backButton: { position: 'absolute', top: spacing.xl, left: spacing.lg, padding: spacing.sm },
  backText: { color: colors.primary, fontSize: 16 },
  placeholder: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background },
  placeholderIcon: { fontSize: 48, marginBottom: spacing.md },
  placeholderText: { fontSize: 20, color: colors.textSecondary },
});

export default App;
