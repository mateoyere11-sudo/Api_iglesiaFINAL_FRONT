import { StyleSheet, View, Text, TextInput } from 'react-native';

export const InputUser = ({ name, value, onChange }) => {
  return (
    <View style={styles.stylespace}>
      <Text style={styles.label}>{name}</Text>
      <TextInput style={styles.Input} value={value} onChangeText={onChange} />
    </View>
  );
};

export const styles = StyleSheet.create({
  stylespace: {
    padding: 20,
    fontWeight: 'bold',
  },
  Input: {
    borderWidth: 1,
    padding: 5,
    marginTop: 10,
    borderRadius: 5,
    backgroundColor: '#FFFFFF',
  },
  label: {
    fontWeight: 'bold',
    fontSize: 15,
  },
});