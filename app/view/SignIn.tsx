import { FC, useState } from 'react';
import { StyleSheet, View, TextInput, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FormInput } from '../components/FormInput';
import { PrimaryButton } from '../components/PrimaryButton';

interface Props {}

export const SignIn: FC<Props> = () => {
  const [singInIfo, setSingInIfo] = useState({ email: '', password: '' });
  const handlesSingInInfo =
    (field: 'password' | 'email') => (value: string) => {
      setSingInIfo(prev => ({ ...prev, [field]: value }));
    };
  return (
    <SafeAreaView style={styles.safeAreView}>
      <View style={styles.container}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Welcome to e-commerce</Text>
          <Text style={styles.subTitle}>Your own online store</Text>
        </View>
        <FormInput
          label="Email"
          placeholder="example@email.com"
          keyboardType="email-address"
          onChangeText={handlesSingInInfo('email')}
          value={singInIfo.email}
        />

        <FormInput
          label="Password"
          placeholder="******"
          secureTextEntry
          onChangeText={handlesSingInInfo('password')}
          value={singInIfo.password}
        />
        <PrimaryButton title="Log In" onPress={console.log} />
        <View style={styles.navLinkContainer}>
          <Text style={styles.navLink}>I don`t have an account</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeAreView: { flex: 1 },
  container: { flex: 1, padding: 10, gap: 10, paddingTop: 150 },
  titleContainer: {
    padding: 10,
  },
  title: {
    fontSize: 25,
    fontWeight: '700',
    textAlign: 'center',
  },
  subTitle: {
    fontSize: 16,
    textAlign: 'center',
  },
  navLinkContainer: {
    marginTop: 'auto',
    paddingVertical: 10,
  },
  navLink: {
    fontWeight: '500',
    textAlign: 'center',
    textDecorationStyle: 'solid',
    textDecorationLine: 'underline',
  },
});
