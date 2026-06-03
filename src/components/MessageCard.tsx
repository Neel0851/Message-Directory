import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { Message } from '../types';
import spacing from '../theme/spacing';
import typography from '../theme/typography';
import colors from '../theme/colors';

export default function MessageCard({ message, color }: { message: Message; color?: string }) {
  return (
    <View
      style={[
        styles.card,
        { borderLeftColor: color ?? colors.sky },
        Platform.OS === 'web' && { boxShadow: '0px 4px 8px rgba(0,0,0,0.06)' },
      ]}
    >
      <Text style={styles.text}>{message.text}</Text>
      {message.date ? <Text style={styles.date}>{new Date(message.date).toLocaleDateString()}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: 12,
    marginBottom: spacing.sm,
    borderLeftWidth: 6,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
  },
  text: {
    fontSize: typography.sizes.md,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  date: {
    fontSize: typography.sizes.xs,
    color: colors.muted,
  },
});
