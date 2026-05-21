import { StyleSheet } from 'react-native';
import { colors, spacing, fontSize } from '../../styles/theme';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  audioBackground: {
    flex: 1,
    backgroundColor: colors.audioBg,
  },
  videoBackground: {
    flex: 1,
    backgroundColor: colors.videoBg,
  },
  header: {
    padding: spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitle: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.text,
  },
  recentCalls: {
    flex: 1,
    padding: spacing.xl,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: spacing.xl,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: fontSize.icon,
    marginBottom: spacing.md,
  },
  emptyText: {
    fontSize: fontSize.xl,
    color: '#ccc',
    fontWeight: '600',
  },
  emptySubtext: {
    fontSize: fontSize.md,
    color: colors.textMuted,
    marginTop: spacing.xs,
  },
  callActions: {
    flexDirection: 'row',
    padding: spacing.xl,
    gap: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  callButton: {
    flex: 1,
    padding: spacing.xl,
    borderRadius: 12,
    alignItems: 'center',
    gap: spacing.sm,
  },
  audioCall: {
    backgroundColor: colors.secondary,
  },
  videoCall: {
    backgroundColor: colors.primary,
  },
  callButtonIcon: {
    fontSize: fontSize.xxxl,
  },
  callButtonText: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.text,
  },
  callInfo: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  avatarText: {
    fontSize: 36,
  },
  callName: {
    fontSize: fontSize.xxl,
    fontWeight: 'bold',
    color: colors.text,
  },
  callStatus: {
    fontSize: fontSize.md,
    color: colors.success,
    marginTop: spacing.sm,
  },
  timer: {
    fontSize: fontSize.timer,
    fontWeight: '300',
    color: colors.text,
    marginTop: spacing.xl,
    fontVariant: ['tabular-nums'],
  },
  videoPlaceholder: {
    height: 200,
    backgroundColor: '#1a1a1a',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: spacing.xl,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#333',
  },
  videoPlaceholderText: {
    color: colors.textMuted,
    fontSize: fontSize.lg,
  },
  callControls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: spacing.xl,
    paddingBottom: 40,
  },
  controlButton: {
    alignItems: 'center',
    gap: spacing.xs,
    padding: spacing.md,
    borderRadius: 50,
    backgroundColor: colors.controlBg,
    width: 60,
    height: 60,
    justifyContent: 'center',
  },
  controlIcon: {
    fontSize: spacing.xl,
  },
  controlLabel: {
    fontSize: fontSize.xs,
    color: '#ccc',
  },
  endCallButton: {
    backgroundColor: colors.primary,
  },
});

export default styles;
