//List performance 
import React from 'react';

import {
  View,
  StyleSheet,
  ViewProps,
} from 'react-native';

import theme from './theme';

export default function ScreenContainer({
  children,
  ...rest
}: ViewProps) {

  return (
    <View
      style={styles.container}
      {...rest}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.lg,
  },

});