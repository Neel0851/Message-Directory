import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Animated,
  useWindowDimensions,
  Platform,
} from 'react-native';
import { Category } from '../types';
import spacing from '../theme/spacing';
import colors from '../theme/colors';
import typography from '../theme/typography';
import { Ionicons, MaterialCommunityIcons, Feather } from '@expo/vector-icons';

// Simple mapping for icon libraries
const Icon = ({ library, name, size, color }: any) => {
  if (library === 'Ionicons') return <Ionicons name={name} size={size} color={color} />;
  if (library === 'MaterialCommunityIcons')
    return <MaterialCommunityIcons name={name} size={size} color={color} />;
  return <Feather name={name} size={size} color={color} />;
};

export default function CategoryCard({
  category,
  onPress,
}: {
  category: Category;
  onPress: () => void;
}) {
  const scale = useRef(new Animated.Value(1)).current;
  const { width } = useWindowDimensions();
  const cardSize = Math.min(140, (width - spacing.md * 2 - spacing.md) / 2);

  const pressIn = () => {
    Animated.spring(scale, { toValue: 0.96, useNativeDriver: Platform.OS !== 'web' }).start();
  };
  const pressOut = () => {
    Animated.spring(scale, { toValue: 1, friction: 6, useNativeDriver: Platform.OS !== 'web' }).start();
  };

  return (
    <Pressable
      onPress={onPress}
      onPressIn={pressIn}
      onPressOut={pressOut}
      style={{ width: cardSize }}
    >
      <Animated.View
        style={[
          styles.card,
          { transform: [{ scale }], backgroundColor: colors.surface, shadowColor: colors.shadow },
          Platform.OS === 'web' && { boxShadow: '0px 4px 10px rgba(0,0,0,0.125)' },
        ]}
      >
        <View style={[styles.iconWrap, { backgroundColor: category.color }] }>
          <Icon library={category.icon.library} name={category.icon.name} size={28} color="#fff" />
        </View>
        <Text style={styles.label}>{category.name}</Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    padding: spacing.sm,
    borderRadius: 16,
    elevation: 3,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
  },
  iconWrap: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  label: {
    fontSize: typography.sizes.md,
    color: colors.text,
  },
});
