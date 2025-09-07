import { FC } from 'react';
import { StyleSheet, View, TextInput, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FormInput } from './components/FormInput';

interface Props {}

export const SignIn: FC<Props> = () => {
  return (
    <SafeAreaView style={styles.safeAreView}>
      <View style={styles.container}>
        <FormInput label="Email" placeholder="example@email.com" />
        <FormInput label="Password" placeholder="******" secureTextEntry />
        <FormInput />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeAreView: { flex: 1 },
  container: { flex: 1, padding: 10, gap: 10 },
});
