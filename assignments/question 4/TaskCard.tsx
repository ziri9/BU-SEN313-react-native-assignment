import React from 'react';

import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import theme from './theme';

interface TaskCardProps {
  title: string;
  description: string;
}

export default function TaskCard({
  title,
  description,
}: TaskCardProps) {

  return (
    <View style={styles.card}>

      <Text style={styles.title}>
        {title}
      </Text>

      <Text style={styles.description}>
        {description}
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({

  card: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },

  title: {
    color: theme.colors.text,
    fontSize: theme.typography.heading,
    fontWeight: 'bold',
    marginBottom: theme.spacing.xs,
  },

  description: {
    color: theme.colors.muted,
    fontSize: theme.typography.body,
  },

});