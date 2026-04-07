import { Stack } from 'expo-router';

export default function ServicesLayout() {
  return (
    <Stack>
      <Stack.Screen name="airtime" options={{ title: 'Buy Airtime', headerBackTitle: 'Back' }} />
      <Stack.Screen name="data" options={{ title: 'Buy Data', headerBackTitle: 'Back' }} />
      <Stack.Screen name="electricity" options={{ title: 'Pay Electricity', headerBackTitle: 'Back' }} />
      <Stack.Screen name="cable" options={{ title: 'Cable TV', headerBackTitle: 'Back' }} />
    </Stack>
  );
}
