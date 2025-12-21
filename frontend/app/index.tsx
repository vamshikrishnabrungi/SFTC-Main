import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Video } from 'expo-av';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAuthStore } from '../store/authStore';

export default function Welcome() {
  const router = useRouter();
  const { token, isLoading } = useAuthStore();
  const insets = useSafeAreaInsets();
  const videoOpacity = useRef(new Animated.Value(0)).current;
  const contentOpacity = useRef(new Animated.Value(0)).current;
  const contentTranslate = useRef(new Animated.Value(20)).current;
  const titleOpacity = useRef(new Animated.Value(0)).current;
  const subtitleOpacity = useRef(new Animated.Value(0)).current;
  const buttonsOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!isLoading && token) {
      router.replace('/(tabs)/home');
    }
  }, [token, isLoading]);

  useEffect(() => {
    Animated.timing(videoOpacity, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();

    Animated.parallel([
      Animated.timing(contentOpacity, {
        toValue: 1,
        duration: 450,
        delay: 100,
        useNativeDriver: true,
      }),
      Animated.timing(contentTranslate, {
        toValue: 0,
        duration: 450,
        delay: 100,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.timing(titleOpacity, {
      toValue: 1,
      duration: 300,
      delay: 150,
      useNativeDriver: true,
    }).start();

    Animated.timing(subtitleOpacity, {
      toValue: 1,
      duration: 300,
      delay: 250,
      useNativeDriver: true,
    }).start();

    Animated.timing(buttonsOpacity, {
      toValue: 1,
      duration: 300,
      delay: 350,
      useNativeDriver: true,
    }).start();
  }, [videoOpacity, contentOpacity, contentTranslate, titleOpacity, subtitleOpacity, buttonsOpacity]);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <StatusBar style="light" translucent />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  const safeTopOffset = insets.top || 0;
  const safeBottomSpacing = Math.max(36, insets.bottom + 36);
  return (
    <View style={styles.container}>
      <StatusBar style="light" translucent backgroundColor="transparent" />
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: videoOpacity, zIndex: 0 }]}>
        <Video
          source={require('../video.mp4')}
          style={styles.backgroundVideo}
          resizeMode="cover"
          shouldPlay
          isLooping
          isMuted
          pointerEvents="none"
        />
      </Animated.View>
      <LinearGradient
        colors={['rgba(0,0,0,0.55)', 'rgba(0,0,0,0)']}
        start={{ x: 0.5, y: 1 }}
        end={{ x: 0.5, y: 0 }}
        style={styles.bottomGradient}
        pointerEvents="none"
      />
      <View style={styles.overlay} pointerEvents="box-none">
        <Text
          style={[
            styles.logoMark,
            {
              top: safeTopOffset + 40,
            },
          ]}
        >
          SFTC
        </Text>
        <Animated.View
          style={[
            styles.heroContent,
            {
              bottom: safeBottomSpacing,
              opacity: contentOpacity,
              transform: [{ translateY: contentTranslate }],
            },
          ]}
        >
          <Animated.Text style={[styles.title, { opacity: titleOpacity }]}>
            Nike Training Club
          </Animated.Text>
          <Animated.Text style={[styles.subtitle, { opacity: subtitleOpacity }]}>
            Strength starts here. Train with us.
          </Animated.Text>
          <Animated.View style={[styles.buttonRow, { opacity: buttonsOpacity }]}>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => router.push('/(auth)/signup')}
            >
              <Text style={styles.primaryButtonText}>Join Us</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => router.push('/(auth)/login')}
            >
              <Text style={styles.secondaryButtonText}>Sign In</Text>
            </TouchableOpacity>
          </Animated.View>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#000',
  },
  backgroundVideo: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  bottomGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '40%',
    zIndex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 2,
  },
  logoMark: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: 0.6,
    position: 'absolute',
    left: 24,
    zIndex: 2,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  heroContent: {
    position: 'absolute',
    left: 24,
    right: 24,
    zIndex: 2,
  },
  title: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 10,
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.75)',
    fontSize: 18,
    lineHeight: 26,
    marginBottom: 24,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 16,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  primaryButton: {
    backgroundColor: '#fff',
    paddingVertical: 16,
    paddingHorizontal: 28,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: '#0A0A0A',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    paddingVertical: 16,
    paddingHorizontal: 28,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.4,
    borderColor: 'rgba(255, 255, 255, 0.9)',
  },
  secondaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  loadingText: {
    color: '#fff',
    fontSize: 18,
  },
});
