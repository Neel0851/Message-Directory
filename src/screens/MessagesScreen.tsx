import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { MessagesProps } from '../navigation/types';
import MessageCard from '../components/MessageCard';
import messages from '../data/messages';
import spacing from '../theme/spacing';
import colors from '../theme/colors';
import { Ionicons } from '@expo/vector-icons';

export default function MessagesScreen({ navigation, route }: MessagesProps) {
  const { category } = route.params;
  const categoryMessages = messages.filter((m) => m.categoryId === category.id);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={22} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.title}>{category.name}</Text>
      </View>

      <FlatList
        data={categoryMessages}
        keyExtractor={(it) => it.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => <MessageCard message={item} color={category.color} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundEnd,
    padding: spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  backButton: {
    marginRight: spacing.sm,
    padding: spacing.xs,
    borderRadius: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: '700' as any,
    color: colors.text,
  },
  list: {
    paddingBottom: spacing.lg,
  },
});
