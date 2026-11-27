import { StatusBar, StyleSheet, Text, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <BackgroundSizes />
    </SafeAreaProvider>
  );
}

// Two 200x100 Views with a red-to-blue gradient that does not repeat: the first sized `20px auto`, the second
// `20px 100%`, which CSS gives the same 20x100 tile at the left edge.
function BackgroundSizes() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View style={[styles.screen, { paddingTop: safeAreaInsets.top + 16 }]}>
      <View
        accessible
        accessibilityLabel="20px auto"
        style={[styles.box, { backgroundSize: '20px auto' }]}
      />
      <Text style={styles.caption}>backgroundSize: '20px auto'</Text>
      <View
        accessible
        accessibilityLabel="20px 100%"
        style={[styles.box, { backgroundSize: '20px 100%' }]}
      />
      <Text style={styles.caption}>backgroundSize: '20px 100%'</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  box: {
    width: 200,
    height: 100,
    marginTop: 24,
    backgroundColor: '#ffffff',
    backgroundImage: 'linear-gradient(#ff0000, #0000ff)',
    backgroundRepeat: 'no-repeat',
  },
  caption: {
    marginTop: 8,
    fontSize: 12,
    color: '#57606a',
  },
});

export default App;
