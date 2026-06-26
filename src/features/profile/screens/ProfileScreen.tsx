import React from 'react';
import {
  Alert,
  FlatList,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  AppButton,
  AppText,
  Avatar,
  Badge,
  Card,
  Screen,
  SectionHeader,
} from '@/components/ui';
import { useAuthStore } from '@/store/auth.store';
import { colors, spacing } from '@/theme';
import type { ProfileStackParamList } from '@/navigation/types';

/** Tab Profile — hồ sơ cá nhân, settings, enrollments. */
export const ProfileScreen = () => {
  const user = useAuthStore((s) => s.user);
  const navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();

  const handleLogout = () => {
    Alert.alert('Đăng xuất', 'Bạn có chắc muốn đăng xuất?', [
      { text: 'Huỷ', style: 'cancel' },
      {
        text: 'Đăng xuất',
        style: 'destructive',
        onPress: () => useAuthStore.getState().signOut(),
      },
    ]);
  };

  const handleMenuPress = (key: string) => {
    switch (key) {
      case 'faq':
        navigation.navigate('Faq');
        break;
      case 'notifications':
        navigation.navigate('NotificationSettings');
        break;
      case 'settings':
        navigation.navigate('Settings');
        break;
      case 'enrollments':
        navigation.navigate('MyEnrollments');
        break;
      case 'submissions':
        navigation.navigate('MySubmissions');
        break;
      default:
        break;
    }
  };

  return (
    <Screen>
      {/* Profile header */}
      <View style={styles.header}>
        <Avatar uri={user?.avatarUrl} size={72} />
        <View style={styles.headerInfo}>
          <AppText variant="subtitle" weight="bold">
            {user?.displayName ?? 'Người dùng'}
          </AppText>
          <AppText variant="caption" color={colors.textMuted}>
            {user?.email}
          </AppText>
          {user?.role === 'ADMIN' ? (
            <Badge label="Admin" variant="primary" style={styles.adminBadge} />
          ) : null}
        </View>
      </View>

      {/* Quick stats — placeholder */}
      <SectionHeader title="Thống kê" />
      <View style={styles.statsRow}>
        <Card style={styles.statCard} variant="surface">
          <AppText variant="title">0</AppText>
          <AppText variant="caption">Khóa học</AppText>
        </Card>
        <Card style={styles.statCard} variant="surface">
          <AppText variant="title">0</AppText>
          <AppText variant="caption">Bài đã hoàn thành</AppText>
        </Card>
        <Card style={styles.statCard} variant="surface">
          <AppText variant="title">0</AppText>
          <AppText variant="caption">Ngày streak 🔥</AppText>
        </Card>
      </View>

      {/* Menu items */}
      <SectionHeader title="Cài đặt" />
      {menuItems.map((item) => (
        <Card
          key={item.key}
          style={styles.menuCard}
          onPress={() => handleMenuPress(item.key)}
        >
          <AppText variant="body">{item.icon} {item.label}</AppText>
        </Card>
      ))}

      <AppButton
        title="Đăng xuất"
        variant="outline"
        onPress={handleLogout}
        style={styles.logoutBtn}
      />
    </Screen>
  );
};

const menuItems = [
  { key: 'enrollments', icon: '📚', label: 'Khóa học đã đăng ký' },
  { key: 'submissions', icon: '📝', label: 'Bài đã nộp' },
  { key: 'notifications', icon: '🔔', label: 'Cài đặt thông báo' },
  { key: 'settings', icon: '⚙️', label: 'Cài đặt ứng dụng' },
  { key: 'faq', icon: '❓', label: 'Câu hỏi thường gặp' },
];

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.xl },
  headerInfo: { marginLeft: spacing.lg, flex: 1 },
  adminBadge: { marginTop: spacing.xs },
  statsRow: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.xl },
  statCard: { flex: 1, alignItems: 'center', padding: spacing.md },
  menuCard: { marginBottom: spacing.sm },
  logoutBtn: { marginTop: spacing.xxl },
});
