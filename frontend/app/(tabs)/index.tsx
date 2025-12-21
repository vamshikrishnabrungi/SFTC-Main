import { useEffect } from 'react';
import { useRouter } from 'expo-router';

// Legacy route: redirect to the new Home tab to avoid stale copies.
export default function LegacyIndexRedirect() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/(tabs)/home');
  }, [router]);
  return null;
}
