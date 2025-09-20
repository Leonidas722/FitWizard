// index.js
import 'react-native-gesture-handler';
// Only if you actually use Reanimated later:
// import 'react-native-reanimated';

import { registerRootComponent } from 'expo';
import App from './src/App';
registerRootComponent(App);
