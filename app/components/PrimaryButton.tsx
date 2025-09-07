import { FC } from 'react';
import { StyleSheet, PressableProps, Text, Pressable } from 'react-native';

interface Props extends Omit<PressableProps, 'onPress'> {
  title?: string;
  onPress?: (val: string) => void;
}

export const PrimaryButton: FC<Props> = ({
  title = 'OK',
  onPress,
  ...props
}) => {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.container,
        { opacity: pressed ? 0.5 : 1 },
      ]}
      onPress={() => onPress?.('new val')}
      {...props}
    >
      <Text style={styles.title}>{title}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: '#FFA500',
    borderRadius: 16,
  },
  title: {
    color: 'white',
    fontSize: 18,
    textAlign: 'center',
  },
});
