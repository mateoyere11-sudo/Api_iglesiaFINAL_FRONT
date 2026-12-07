import { StyleSheet, View, Text, TextInput } from 'react-native';
import { colors } from '../../../theme'; // NUEVO

export const InputUser = ({ name, value, onChange }) => {
  return (
    <View style={styles.stylespace}>
      <Text style={styles.label}>{name}</Text>
      <TextInput
        style={styles.Input}
        value={value}
        onChangeText={onChange}
        placeholderTextColor={colors.textSoft} // NUEVO
      />
    </View>
  );
};

export const styles = StyleSheet.create({
  stylespace: {
    paddingHorizontal: 24, // NUEVO: antes padding: 20
    paddingVertical: 10,
  },
  Input: {
    borderWidth: 1,
    borderColor: colors.accent, // NUEVO: borde dorado
    padding: 12, // NUEVO: antes 5, más cómodo para tocar
    marginTop: 8,
    borderRadius: 10,
    backgroundColor: colors.white,
    color: colors.text, // NUEVO
    fontSize: 15,
  },
  label: {
    fontWeight: '700',
    fontSize: 14,
    color: colors.primary, // NUEVO
  },
});