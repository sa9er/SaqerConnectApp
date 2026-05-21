import { StyleSheet } from 'react-native';
import { colors, spacing, fontSize } from '../../styles/theme';

export default StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { padding: spacing.xl, borderBottomWidth: 1, borderBottomColor: colors.border },
  headerTitle: { fontSize: fontSize.xxxl, fontWeight: 'bold', color: colors.text },
  messageList: { flex: 1, padding: spacing.lg },
  myMessage: { alignSelf: 'flex-end', backgroundColor: colors.primary, padding: spacing.md, borderRadius: 12, maxWidth: '80%', marginBottom: spacing.sm },
  theirMessage: { alignSelf: 'flex-start', backgroundColor: colors.card, padding: spacing.md, borderRadius: 12, maxWidth: '80%', marginBottom: spacing.sm },
  messageText: { color: colors.text, fontSize: fontSize.lg },
  messageUser: { color: colors.textSecondary, fontSize: fontSize.xs, marginBottom: 2 },
  inputBar: { flexDirection: 'row', padding: spacing.md, borderTopWidth: 1, borderTopColor: colors.border, alignItems: 'center' },
  input: { flex: 1, backgroundColor: colors.card, color: colors.text, padding: spacing.md, borderRadius: 20, fontSize: fontSize.lg, marginRight: spacing.sm },
  sendButton: { backgroundColor: colors.primary, padding: spacing.md, borderRadius: 20, paddingHorizontal: spacing.xl },
  sendText: { color: colors.text, fontWeight: 'bold', fontSize: fontSize.lg },
  emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyIcon: { fontSize: 48, marginBottom: spacing.md },
  emptyText: { color: colors.textSecondary, fontSize: fontSize.xl },
});
