import React from 'react';
import { SafeAreaView, Text, View } from 'react-native';
// @ts-ignore
import { SampleComponent } from 'sample-module';

const App = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 20 }}>
        Sample App
      </Text>
      
      {/* This component comes from the linked module! */}
      <SampleComponent />
      
    </SafeAreaView>
  );
};

export default App;
