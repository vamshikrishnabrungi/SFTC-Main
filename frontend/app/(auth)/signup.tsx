import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  Linking,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { requestOtp } from '../../utils/api';

export default function Signup() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [email, setEmail] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      Alert.alert('Email required', 'Please enter your email to continue.');
      return;
    }
    setLoading(true);
    try {
      await requestOtp(trimmedEmail.toLowerCase());
      router.push({
        pathname: '/(auth)/verify-otp',
        params: { email: trimmedEmail },
      });
    } catch (error: any) {
      Alert.alert('Error', error.response?.data?.detail || 'Failed to generate OTP');
    } finally {
      setLoading(false);
    }
  };

  const openPolicy = (type: 'privacy' | 'terms') => {
    const url =
      type === 'privacy'
        ? 'https://sftc.com/privacy'
        : 'https://sftc.com/terms';
    Linking.openURL(url).catch(() => {});
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar style="dark" />
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: insets.top + 6,
            paddingBottom: Math.max(12, insets.bottom + 12),
          },
        ]}
      >
        <View style={styles.headerRow}>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => router.back()}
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
          Enter your email to join us or sign in.
        </Text>

        <View style={styles.countryRow}>
          <Text style={styles.countryText}>India</Text>
          <TouchableOpacity activeOpacity={0.8}>
            <Text style={styles.changeLink}>Change</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.inputWrapper}>
          <TextInput
            style={[
              styles.input,
              isFocused && styles.inputFocused,
            ]}
            placeholder="Email*"
            placeholderTextColor="#8A8A8A"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />
        </View>

        <Text style={styles.legalText}>
          By continuing, I agree to SFTC’s&nbsp;
          <Text style={styles.legalLink} onPress={() => openPolicy('privacy')}>
            Privacy Policy
          </Text>
          &nbsp;and&nbsp;
          <Text style={styles.legalLink} onPress={() => openPolicy('terms')}>
            Terms of Use
          </Text>
          .
        </Text>

        <TouchableOpacity
          style={[styles.continueButton, loading && { opacity: 0.7 }]}
          activeOpacity={0.9}
          onPress={handleContinue}
          disabled={loading}
        >
          <Text style={styles.continueButtonText}>
            {loading ? 'Please wait...' : 'Continue'}
          </Text>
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
    marginBottom: 6,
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
    marginTop: 24,
    fontSize: 26,
    fontWeight: '600',
    color: '#111',
    lineHeight: 30,
    maxWidth: '85%',
    fontFamily: 'Helvetica Neue',
  },
  countryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginTop: 8,
    marginBottom: 22,
  },
  countryText: {
    fontSize: 16,
    color: '#333',
    fontFamily: 'Helvetica Neue',
  },
  changeLink: {
    fontSize: 16,
    color: '#1F3BB3',
    textDecorationLine: 'underline',
    fontWeight: '500',
    fontFamily: 'Helvetica Neue',
  },
  inputWrapper: {
    marginBottom: 22,
  },
  input: {
    height: 50,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#d1d1d1',
    paddingHorizontal: 16,
    fontSize: 16,
    backgroundColor: '#fff',
    color: '#111',
    fontFamily: 'Helvetica Neue',
  },
  inputFocused: {
    borderColor: '#111',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  legalText: {
    fontSize: 12,
    color: '#777',
    lineHeight: 18,
    maxWidth: '85%',
    marginTop: 24,
    marginBottom: 20,
    fontFamily: 'Helvetica Neue',
  },
  legalLink: {
    color: '#111',
    textDecorationLine: 'underline',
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
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
    marginTop: 16,
  },
  continueButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.3,
    fontFamily: 'Helvetica Neue',
  },
});
