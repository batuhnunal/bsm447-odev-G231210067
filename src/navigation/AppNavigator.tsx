import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text } from 'react-native';
import { ListScreen } from '../screens/ListScreen';
import { DetailScreen } from '../screens/DetailScreen';
import { SavedScreen } from '../screens/SavedScreen';
import { useAppTheme } from '../theme/AppTheme';
import type { MainTabParamList, RootStackParamList } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

function MainTabs() {
  const { colors } = useAppTheme();
  return <Tab.Navigator screenOptions={{ headerStyle: { backgroundColor: colors.bg }, headerTintColor: colors.text, headerTitleStyle: { color: colors.text }, sceneStyle: { backgroundColor: colors.bg }, tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border }, tabBarActiveTintColor: colors.accent, tabBarInactiveTintColor: colors.muted }}>
    <Tab.Screen name="List" component={ListScreen} options={{ title: 'Bilgi Yarışması', tabBarLabel: 'Sorular', tabBarIcon: ({ color, size }) => <Text style={{ color, fontSize: size }}>📚</Text> }} />
    <Tab.Screen name="Saved" component={SavedScreen} options={{ title: 'Kaydedilenler', tabBarLabel: 'Kaydedilenler', tabBarIcon: ({ color, size }) => <Text style={{ color, fontSize: size }}>🔖</Text> }} />
  </Tab.Navigator>;
}

export function AppNavigator() {
  const { colors } = useAppTheme();
  return <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: colors.bg }, headerTintColor: colors.text, headerTitleStyle: { color: colors.text }, contentStyle: { backgroundColor: colors.bg } }}>
    <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
    <Stack.Screen name="Detail" component={DetailScreen} options={({ route }) => ({ title: route.params.question.difficulty + ' soru' })} />
  </Stack.Navigator>;
}
