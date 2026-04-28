import React from 'react';
import { Text, View } from 'react-native';

export const SampleComponent = () => {
  return (
    <View style={{ padding: 20, backgroundColor: '#f0f0f0', borderRadius: 10 }}>
      <Text style={{ fontSize: 18, color: '#333' }}>
        Hello from Sample Module! (Try editing me and saving)
      </Text>
    </View>
  );
};
