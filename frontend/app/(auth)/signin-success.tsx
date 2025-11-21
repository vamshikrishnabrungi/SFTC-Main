import { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function SigninSuccess() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { email } = useLocalSearchParams<{ email?: string }>();
  const [dontShow, setDontShow] = useState(false);

  const handleContinue = () => {
    router.push({
      pathname: '/(auth)/privacy-preferences',
      params: { email: email ?? '' },
    });
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: insets.top + 6,
            paddingBottom: Math.max(20, insets.bottom + 20),
          },
        ]}
      >
        <View style={styles.headerRow}>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => router.replace('/(auth)/login')}
            activeOpacity={0.8}
          >
            <Ionicons name="close" size={20} color="#111" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>accounts.sftc.com</Text>
          <TouchableOpacity style={styles.menuButton} activeOpacity={0.8}>
            <Ionicons name="menu-outline" size={24} color="#111" />
          </TouchableOpacity>
        </View>

        <View style={styles.brandRow}>
          <Text style={styles.brandMark}>SFTC</Text>
        </View>

        <Text style={styles.heroText}>
          You have been signed in successfully.
        </Text>

        {email ? (
          <Text style={styles.emailDetail}>{email}</Text>
        ) : null}

        <TouchableOpacity
          style={styles.checkboxRow}
          activeOpacity={0.8}
          onPress={() => setDontShow((prev) => !prev)}
        >
          <View style={[styles.checkbox, dontShow && styles.checkboxChecked]}>
            {dontShow ? <Ionicons name="checkmark" size={16} color="#fff" /> : null}
          </View>
          <Text style={styles.checkboxLabel}>Don't show me this again</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.continueButton}
          activeOpacity={0.9}
          onPress={handleContinue}
        >
          <Text style={styles.continueButtonText}>Continue</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    paddingHorizontal: 24,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  closeButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '500',
    color: '#111',
    marginHorizontal: 12,
    fontFamily: 'Helvetica Neue',
  },
  menuButton: {
    padding: 6,
  },
  brandRow: {
    marginTop: 10,
  },
  brandMark: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111',
    letterSpacing: 2,
    fontFamily: 'Helvetica Neue',
  },
  heroText: {
    marginTop: 26,
    fontSize: 26,
    fontWeight: '600',
    color: '#111',
    lineHeight: 32,
    fontFamily: 'Helvetica Neue',
  },
  emailDetail: {
    marginTop: 8,
    fontSize: 15,
    color: '#555',
    fontFamily: 'Helvetica Neue',
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 30,
    gap: 14,
  },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#b5b5b5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#111',
    borderColor: '#111',
  },
  checkboxLabel: {
    fontSize: 16,
    color: '#111',
    fontFamily: 'Helvetica Neue',
  },
  continueButton: {
    height: 52,
    borderRadius: 28,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30,
    alignSelf: 'flex-end',
    marginTop: 32,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  continueButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'Helvetica Neue',
  },
});
