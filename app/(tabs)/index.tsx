import { StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.card}>
      <Text style={styles.cardLabel}>Steps</Text>
      <Text style={styles.cardValue}>7,842</Text>
  </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
  },
  card: {
    marginTop: 24,
    width: '85%',
    padding: 20,
    borderRadius: 16,
    backgroundColor: '#f2f2f2',
  },
  cardLabel: {
    fontSize: 16,
    color: '#666',
  },
  cardValue: {
    marginTop: 8,
    fontSize: 28,
    fontWeight: '700',
  },
});