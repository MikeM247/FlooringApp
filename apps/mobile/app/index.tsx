import { useMemo, useState } from 'react';
import { Button, Image, Pressable, SafeAreaView, ScrollView, Text, TextInput, View } from 'react-native';
import { computeMeasurement, type Point } from '@repo/shared';

export default function MobileHome() {
  const [email, setEmail] = useState('customer@example.com');
  const [password, setPassword] = useState('password123');
  const [loggedIn, setLoggedIn] = useState(false);
  const [photoUrl] = useState('https://dummyimage.com/800x500/e7e5e4/1c1917&text=Room+Photo');
  const [points, setPoints] = useState<Point[]>([]);

  const measurement = useMemo(() => {
    if (points.length < 3) return null;
    return computeMeasurement({ polygon: points, calibration: { pixels: 100, meters: 1 }, wastePercent: 10 });
  }, [points]);

  if (!loggedIn) {
    return (
      <SafeAreaView style={{ flex: 1, justifyContent: 'center', padding: 20, gap: 12 }}>
        <Text style={{ fontSize: 28, fontWeight: '700' }}>Flooring Mobile Login</Text>
        <TextInput style={{ borderWidth: 1, borderRadius: 8, padding: 10 }} value={email} onChangeText={setEmail} />
        <TextInput style={{ borderWidth: 1, borderRadius: 8, padding: 10 }} secureTextEntry value={password} onChangeText={setPassword} />
        <Button title="Sign in" onPress={() => setLoggedIn(Boolean(email && password))} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 16 }}>
        <Text style={{ fontSize: 24, fontWeight: '700' }}>Measure Room</Text>
        <Text>Capture photo (v1 uses placeholder):</Text>
        <Image source={{ uri: photoUrl }} style={{ width: '100%', height: 200, borderRadius: 8 }} />
        <Text>Calibration preset: MANUAL (1m reference = 100px)</Text>
        <Text>Tap to add polygon vertices:</Text>
        <View style={{ borderWidth: 1, borderRadius: 8, minHeight: 180, padding: 10 }}>
          <Pressable onPress={() => setPoints((prev) => [...prev, { x: 20 + prev.length * 30, y: 40 + prev.length * 20 }])}>
            <Text style={{ color: '#047857' }}>Add Point</Text>
          </Pressable>
          <Text>{JSON.stringify(points)}</Text>
        </View>
        <Button title="Clear Polygon" onPress={() => setPoints([])} />

        {measurement ? (
          <View style={{ borderWidth: 1, borderRadius: 8, padding: 12, gap: 6 }}>
            <Text>Area: {measurement.areaSqM.toFixed(2)} m2</Text>
            <Text>Perimeter: {measurement.perimeterM.toFixed(2)} m</Text>
            <Text>Waste Total: {measurement.areaWithWasteSqM.toFixed(2)} m2</Text>
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}
