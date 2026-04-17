import { Stack } from 'expo-router';
import { Provider } from 'react-redux';
import { store } from '../store';

export default function RootLayout() {
  return (
    <Provider store={store}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="product/[id]"
          options={{
            headerShown: true,
            title: 'Product Detail',
            headerBackTitle: 'Back',
            headerTintColor: '#6366f1',
          }}
        />
      </Stack>
    </Provider>
  );
}
