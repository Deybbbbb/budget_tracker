import { useState } from 'react';
import { useNavigation } from "@react-navigation/native";
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function EditBudgetScreen() {
  const navigation = useNavigation();
  const [amount, setAmount] = useState('');

  const handleSaveBudget = () => {
    const numericAmount = parseFloat(amount) || 0; // convert to number
    navigation.replace('home', { spentAmount: numericAmount }); // pass value
  };

  const handleCancel = () => {
    navigation.replace('home');
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoid}
      >
        <View style={styles.innerContainer}>
          
          {/* Top Content */}
          <View>
            <View style={styles.header}>
              <Text style={styles.title}>Edit Budget</Text>
            </View>

            <View style={styles.content}>
              <Text style={styles.label}>Amount</Text>
              <TextInput
                style={styles.input}
                placeholder="0"
                placeholderTextColor="#999"
                value={amount}
                onChangeText={setAmount}
                keyboardType="numeric"
              />
            </View>
          </View>

          {/* Bottom Buttons */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.saveBudgetButton} onPress={handleSaveBudget}>
              <Text style={styles.saveBudgetButtonText}>Save Budget</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>

        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  keyboardAvoid: { flex: 1 },

  innerContainer: {
    flex: 1,
    justifyContent: 'space-between', // 🔥 THIS FIXES EVERYTHING
  },

  header: {
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },

  title: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },

  content: {
    padding: 16,
  },

  label: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 12,
  },

  input: {
    backgroundColor: '#e8e8f0',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
  },

  buttonContainer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },

  saveBudgetButton: {
    backgroundColor: '#6366f1',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 12,
  },

  saveBudgetButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

  cancelButton: {
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },

  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});