import React from 'react';
import {StatusBar, StyleSheet, Text, View} from 'react-native';
import {SafeAreaProvider, SafeAreaView} from 'react-native-safe-area-context';
import {AppShell} from './src/components/AppShell';
import {colors, radii, spacing} from './src/theme';

function Home() {
  return (
    <AppShell>
      <View style={styles.panel}>
        <Text style={styles.title}>Master barang</Text>
        <Text style={styles.copy}>Fondasi aplikasi native siap dikembangkan. Database SQLite dan pertukaran CSV menjadi modul berikutnya.</Text>
      </View>
    </AppShell>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor={colors.surface} />
      <SafeAreaView style={styles.safe} edges={['top','bottom']}>
        <Home />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles=StyleSheet.create({
  safe:{flex:1,backgroundColor:colors.background},
  panel:{backgroundColor:colors.surface,borderColor:colors.border,borderWidth:1,borderRadius:radii.md,padding:spacing.lg,gap:spacing.sm},
  title:{fontSize:16,fontWeight:'600',color:colors.text},
  copy:{fontSize:14,lineHeight:21,color:colors.muted}
});
