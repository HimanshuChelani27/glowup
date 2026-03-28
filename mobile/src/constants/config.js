import { Platform } from 'react-native';

const API_URL = Platform.select({
  android: 'http://192.168.1.47:8002',
  ios: 'http://localhost:8002',
  default: 'http://localhost:8002',
});

export default {
  API_URL,
};
