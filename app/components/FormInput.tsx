import { FC } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TextInputProps,
} from 'react-native';

interface Props extends TextInputProps {
  label?: string;
}

export const FormInput: FC<Props> = ({
  label,
  placeholder,
  autoCapitalize = 'none',
  ...props
}) => {
  return (
    <View style={styles.inputContainer}>
      <Text style={styles.inputLabel}>{label}</Text>
      <TextInput
        {...props}
        style={styles.textInput}
        placeholder={placeholder}
        autoCapitalize={autoCapitalize}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  inputContainer: { padding: 10, borderRadius: 16, backgroundColor: '#dedede' },
  textInput: {
    fontSize: 20,
  },
  inputLabel: {
    fontSize: 14,
    color: 'rgba(0, 0, 0, 0.5)',
  },
});
