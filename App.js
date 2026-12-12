import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Button,
  Pressable,
  Switch,
  Alert,
  FlatList,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const FAVORITE_FOODS = [
  { id: '1', name: '1. Sinigang' },
  { id: '2', name: '2. Pizza' },
  { id: '3', name: '3. Pasta' },
  { id: '4', name: '4. Ginataang kalabasa with labahita' },
  { id: '5', name: '5. 24chicken (yangnyeom/jd)' },
];

export default function App() {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [count, setCount] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const showAlert = () => {
    Alert.alert(
      'Hello!',
      'You pressed the alert button.',
      [{ text: 'OK' }]
    );
  };

  const theme = {
    bg: isDarkMode ? '#121212' : '#ffffff',
    cardBg: isDarkMode ? '#1e1e1e' : '#f8f9fa',
    text: isDarkMode ? '#f5f5f5' : '#111111',
    subText: isDarkMode ? '#aaaaaa' : '#555555',
    border: isDarkMode ? '#333333' : '#cccccc',
  };

  // Store JSX in a variable instead of a function so TextInput keeps focus
  const headerContent = (
    <View>
      <Text style={[styles.title, { color: theme.text }]}>Input Lab</Text>

      {/* 1. Name TextInput */}
      <Text style={[styles.label, { color: theme.subText }]}>Your name</Text>
      <TextInput
        style={[
          styles.input,
          { color: theme.text, borderColor: theme.border, backgroundColor: theme.cardBg },
        ]}
        placeholder="Enter your name"
        placeholderTextColor={theme.subText}
        value={name}
        onChangeText={setName}
      />
      <Text style={[styles.greeting, { color: theme.text }]}>
        Hello, {name.trim() ? name : 'Guest'}!
      </Text>

      {/* 2. Age TextInput with placeholder & numeric keyboard */}
      <Text style={[styles.label, { color: theme.subText }]}>
        Age (numeric keyboard)
      </Text>
      <TextInput
        style={[
          styles.input,
          { color: theme.text, borderColor: theme.border, backgroundColor: theme.cardBg },
        ]}
        placeholder="e.g. 19"
        placeholderTextColor={theme.subText}
        keyboardType="numeric"
        value={age}
        onChangeText={setAge}
      />

      {/* 3. Counter using Button */}
      <Text style={[styles.label, { color: theme.subText }]}>Counter</Text>
      <View style={styles.counterRow}>
        <View style={styles.counterBtn}>
          <Button
            title="-"
            color="#555555"
            onPress={() => setCount(count - 1)}
          />
        </View>
        <Text style={[styles.countText, { color: theme.text }]}>{count}</Text>
        <View style={styles.counterBtn}>
          <Button
            title="+"
            color="#555555"
            onPress={() => setCount(count + 1)}
          />
        </View>
      </View>

      {/* 4. Custom Pressable button that changes color when pressed */}
      <Pressable
        onPress={() => setCount(0)}
        style={({ pressed }) => [
          styles.pressableBtn,
          { backgroundColor: pressed ? '#1b4f72' : '#4a5568' },
        ]}
      >
        <Text style={styles.pressableText}>Reset counter (Pressable)</Text>
      </Pressable>

      {/* 5. Dark Mode Switch */}
      <View style={styles.switchRow}>
        <Text style={[styles.switchLabel, { color: theme.text }]}>
          Dark Mode
        </Text>
        <Switch
          value={isDarkMode}
          onValueChange={setIsDarkMode}
        />
      </View>

      {/* 6. Alert Button */}
      <View style={styles.alertBtnWrapper}>
        <Button
          title="SHOW ALERT"
          color="#555555"
          onPress={showAlert}
        />
      </View>

      {/* 7. Section header for FlatList */}
      <Text style={[styles.sectionTitle, { color: theme.text }]}>
        Favorite Foods
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={theme.bg}
      />

      <FlatList
        data={FAVORITE_FOODS}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={headerContent}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View
            style={[
              styles.foodCard,
              { backgroundColor: theme.cardBg, borderColor: theme.border },
            ]}
          >
            <Text style={[styles.foodText, { color: theme.text }]}>
              {item.name}
            </Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 14,
  },
  label: {
    fontSize: 13,
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    marginBottom: 10,
  },
  greeting: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  counterBtn: {
    width: 60,
  },
  countText: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  pressableBtn: {
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  pressableText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  switchLabel: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  alertBtnWrapper: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  foodCard: {
    padding: 12,
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 8,
  },
  foodText: {
    fontSize: 15,
  },
});
