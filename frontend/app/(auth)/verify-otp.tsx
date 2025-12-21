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
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { verifyOtp, setAuthToken } from '../../utils/api';
import { useAuthStore } from '../../store/authStore';

export default function VerifyOtp() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { email } = useLocalSearchParams<{ email?: string }>();
  const formattedEmail = typeof email === 'string' ? email : '';

  const [code, setCode] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [loading, setLoading] = useState(false);
  const { setUser, setToken } = useAuthStore();

  const handleCodeChange = (value: string) => {
    const digitsOnly = value.replace(/\D/g, '').slice(0, 8);
    setCode(digitsOnly);
  };

  const handleVerify = async () => {
    if (code.trim().length !== 8) {
      Alert.alert('Invalid code', 'Please enter the 8-digit code from your email.');
      return;
    }
    if (!formattedEmail) {
      Alert.alert('Missing email', 'Please go back and enter your email again.');
      return;
    }

    setLoading(true);
    try {
      const response = await verifyOtp(formattedEmail.toLowerCase(), code);
      const { token, user } = response;
      await setToken(token);
      setUser(user);
      setAuthToken(token);
      router.replace({
        pathname: '/(auth)/privacy-preferences',
        params: { email: formattedEmail },
      });
    } catch (error: any) {
      Alert.alert('Error', error.response?.data?.detail || 'Failed to verify OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = () => {
    Alert.alert('OTP sent', `A new code was sent to ${formattedEmail || 'your email'}.`);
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
            paddingBottom: Math.max(16, insets.bottom + 16),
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
          Enter the 8-digit code sent to your email.
        </Text>

        {formattedEmail ? (
          <View style={styles.emailRow}>
            <Text style={styles.emailText} numberOfLines={1}>
              {formattedEmail}
            </Text>
            <TouchableOpacity onPress={() => router.back()} activeOpacity={0.8}>
              <Text style={styles.editLink}>Edit</Text>
            </TouchableOpacity>
          </View>
        ) : null}

        <View style={[styles.codeInputRow, isFocused && styles.codeInputRowFocused]}>
          <TextInput
            style={styles.input}
            placeholder="8-digit code*"
            placeholderTextColor="#8A8A8A"
            keyboardType="number-pad"
            maxLength={8}
            inputMode="numeric"
            textContentType="oneTimeCode"
            returnKeyType="done"
            autoFocus
            value={code}
            onChangeText={handleCodeChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />
          <TouchableOpacity
            style={styles.resendButton}
            onPress={handleResend}
            activeOpacity={0.8}
          >
            <Ionicons name="refresh" size={20} color="#111" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.primaryButton, loading && { opacity: 0.7 }]}
          activeOpacity={0.9}
          onPress={handleVerify}
          disabled={loading}
        >
          <Text style={styles.primaryButtonText}>
            {loading ? 'Verifying...' : 'Sign In'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          activeOpacity={0.9}
          onPress={() => router.push('/(auth)/login')}
        >
          <Text style={styles.secondaryButtonText}>Use Password</Text>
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
    fontFamily: 'Helvetica Neue',
  },
  emailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    gap: 10,
  },
  emailText: {
    flex: 1,
    fontSize: 16,
    color: '#111',
    fontFamily: 'Helvetica Neue',
  },
  editLink: {
    fontSize: 16,
    color: '#1F3BB3',
    textDecorationLine: 'underline',
    fontFamily: 'Helvetica Neue',
  },
  codeInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 26,
    borderWidth: 1,
    borderColor: '#d1d1d1',
    borderRadius: 12,
    paddingRight: 8,
  },
  codeInputRowFocused: {
    borderColor: '#111',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  input: {
    flex: 1,
    height: 50,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#111',
    fontFamily: 'Helvetica Neue',
  },
  resendButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButton: {
    height: 56,
    borderRadius: 32,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'Helvetica Neue',
  },
  secondaryButton: {
    height: 56,
    borderRadius: 32,
    borderWidth: 1,
    borderColor: '#d9d9d9',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  secondaryButtonText: {
    color: '#111',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'Helvetica Neue',
  },
});
