import React from 'react';

import {
  Pressable,
  Text,
  StyleSheet,
} from 'react-native';

import theme from './theme';

interface ButtonProps {
  label: string;
  onPress: () => void;
}

export default function PrimaryButton({
  label,
  onPress,
}: ButtonProps) {

  return (
    <Pressable
      onPress={onPress}
      style={styles.button}
    >
      <Text style={styles.label}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({

  button: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.radius.md,
    alignItems: 'center',
  },

  label: {
    color: theme.colors.surface,
    fontSize: theme.typography.body,
    fontWeight: 'bold',
  },

});