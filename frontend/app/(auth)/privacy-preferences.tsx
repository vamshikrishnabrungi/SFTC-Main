import { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Linking,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useAuthStore } from '../../store/authStore';

type PreferenceValue = 'allow' | 'deny' | null;

export default function PrivacyPreferences() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { email } = useLocalSearchParams<{ email?: string }>();

  const [performance, setPerformance] = useState<PreferenceValue>(null);
  const [personalisedExperience, setPersonalisedExperience] = useState<PreferenceValue>(null);
  const [personalisedAds, setPersonalisedAds] = useState<PreferenceValue>(null);
  const [profileAds, setProfileAds] = useState<PreferenceValue>(null);

  const setAllPreferences = (value: PreferenceValue) => {
    setPerformance(value);
    setPersonalisedExperience(value);
    setPersonalisedAds(value);
    setProfileAds(value);
  };

  const { user } = useAuthStore();

  const handleConfirm = () => {
    if (user && !user.onboarding_completed) {
      router.replace('/onboarding');
    } else {
      router.replace('/(tabs)');
    }
  };

  const handlePolicyPress = (type: 'privacy' | 'cookie') => {
    const url =
      type === 'privacy'
        ? 'https://sftc.com/privacy'
        : 'https://sftc.com/privacy-cookie-policy';
    Linking.openURL(url).catch(() => { });
  };

  const renderRadioRow = (
    label: string,
    selected: boolean,
    onSelect: () => void
  ) => (
    <TouchableOpacity style={styles.radioRow} onPress={onSelect} activeOpacity={0.8}>
      <View style={[styles.radioOuter, selected && styles.radioOuterActive]}>
        {selected ? <View style={styles.radioInner} /> : null}
      </View>
      <Text style={styles.radioLabel}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: insets.top + 20,
            paddingBottom: Math.max(40, insets.bottom + 40),
          },
        ]}
      >
        <Text style={styles.title}>Your privacy preferences</Text>
        <Text style={styles.body}>
          Review your selections or make changes below. Any selections you make now will be applied
          across Nike.com and all the Nike apps you use. We use cookies and similar technologies,
          both Nike owned and third party owned, as well as data sent directly from our servers. You
          can make changes at any time by visiting "Privacy" in Settings.
        </Text>
        <Text style={styles.body}>
          For more information, see our{' '}
          <Text style={styles.link} onPress={() => handlePolicyPress('privacy')}>
            Privacy & Cookie Policy
          </Text>
          .
        </Text>

        <View style={styles.divider} />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Strictly necessary (always on)</Text>
          <Text style={styles.sectionDescription}>
            Enables core functionality to power your language, location and shopping bag. Also
            supports security, network management and accessibility.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Performance & analytics</Text>
          <Text style={styles.sectionDescription}>
            Allows use of behavioural data to optimise performance, review how you interact with our
            sites and apps, and improve Nike experiences.
          </Text>
          {renderRadioRow(
            'Allow data for improved experiences',
            performance === 'allow',
            () => setPerformance('allow')
          )}
          {renderRadioRow(
            'Do not allow data for improved experiences',
            performance === 'deny',
            () => setPerformance('deny')
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Personalised experiences</Text>
          <Text style={styles.sectionDescription}>
            Allows use of behavioural data, using cookies and other technologies, to improve your
            experience and provide relevant content on Nike platforms and in communications.
          </Text>
          {renderRadioRow(
            'Allow personalised experiences',
            personalisedExperience === 'allow',
            () => setPersonalisedExperience('allow')
          )}
          {renderRadioRow(
            'Do not allow personalised experiences',
            personalisedExperience === 'deny',
            () => setPersonalisedExperience('deny')
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Personalised advertising</Text>
          <Text style={styles.sectionDescription}>
            Allows sharing of behavioural data with advertising partners. This data is used to
            enhance and report on the personalised advertising experience on partner sites.
          </Text>
          <Text style={styles.learnMore} onPress={() => handlePolicyPress('cookie')}>
            Learn more about personalised advertising
          </Text>
          {renderRadioRow(
            'Allow behavioural data sharing',
            personalisedAds === 'allow',
            () => setPersonalisedAds('allow')
          )}
          {renderRadioRow(
            'Do not allow behavioural data sharing',
            personalisedAds === 'deny',
            () => setPersonalisedAds('deny')
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Profile-based personalised advertising</Text>
          <Text style={styles.sectionDescription}>
            Allows sharing of your email address and phone number with advertising partners to
            personalise advertising based on your interests and measure the effectiveness of
            advertising on partner sites.
          </Text>
          <Text style={styles.learnMore} onPress={() => handlePolicyPress('cookie')}>
            Learn more about profile-based advertising
          </Text>
          {renderRadioRow(
            'Allow profile-based data sharing',
            profileAds === 'allow',
            () => setProfileAds('allow')
          )}
          {renderRadioRow(
            'Do not allow profile-based data sharing',
            profileAds === 'deny',
            () => setProfileAds('deny')
          )}
        </View>

        <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm} activeOpacity={0.9}>
          <Text style={styles.confirmText}>Confirm Choices</Text>
        </TouchableOpacity>

        <View style={styles.bulkButtons}>
          <TouchableOpacity
            style={[styles.bulkButton, styles.acceptButton]}
            onPress={() => {
              setAllPreferences('allow');
              handleConfirm();
            }}
            activeOpacity={0.9}
          >
            <Text style={styles.bulkButtonText}>Accept All</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.bulkButton, styles.declineButton]}
            onPress={() => {
              setAllPreferences('deny');
              handleConfirm();
            }}
            activeOpacity={0.9}
          >
            <Text style={styles.bulkButtonText}>Decline All</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    paddingHorizontal: 24,
    gap: 18,
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#111',
    fontFamily: 'Helvetica Neue',
  },
  body: {
    fontSize: 15,
    lineHeight: 22,
    color: '#444',
    fontFamily: 'Helvetica Neue',
  },
  link: {
    color: '#111',
    textDecorationLine: 'underline',
  },
  divider: {
    height: 1,
    backgroundColor: '#e3e3e3',
    marginVertical: 8,
  },
  section: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ededed',
    gap: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111',
    fontFamily: 'Helvetica Neue',
  },
  sectionDescription: {
    fontSize: 15,
    lineHeight: 22,
    color: '#555',
    fontFamily: 'Helvetica Neue',
  },
  learnMore: {
    fontSize: 14,
    color: '#111',
    textDecorationLine: 'underline',
    fontFamily: 'Helvetica Neue',
  },
  radioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: '#bbb',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterActive: {
    borderColor: '#111',
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#111',
  },
  radioLabel: {
    fontSize: 15,
    color: '#111',
    flex: 1,
    fontFamily: 'Helvetica Neue',
  },
  confirmButton: {
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#d8d8d8',
    borderRadius: 36,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111',
    fontFamily: 'Helvetica Neue',
  },
  bulkButtons: {
    marginTop: 20,
    gap: 14,
  },
  bulkButton: {
    height: 56,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  acceptButton: {
    backgroundColor: '#000',
  },
  declineButton: {
    backgroundColor: '#000',
  },
  bulkButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'Helvetica Neue',
  },
});
