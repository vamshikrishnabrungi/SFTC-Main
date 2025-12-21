import { Platform } from 'react-native';

// Prevent importing native-only modules on web.
const Screen = Platform.OS === 'web'
  ? require('./run.web').default
  : require('./run.native').default;

export default Screen;
