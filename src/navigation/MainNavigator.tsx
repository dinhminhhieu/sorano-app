import React from 'react';
import { StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useThemeColors } from '@/components/providers/AppConfigProvider';
import { colors, spacing } from '@/theme';

// Screens
import { HomeScreen } from './screens/HomeScreen';
import { CourseListScreen } from '@/features/course/screens/CourseListScreen';
import { CourseDetailScreen } from '@/features/course/screens/CourseDetailScreen';
import { SkillsHomeScreen } from '@/features/skills/screens/SkillsHomeScreen';
import { ProfileScreen } from '@/features/profile/screens/ProfileScreen';
import { NotificationsScreen } from '@/features/notification/screens/NotificationsScreen';
import { FaqScreen } from '@/features/faq/screens/FaqScreen';

import type {
  MainTabParamList,
  HomeStackParamList,
  CourseStackParamList,
  SkillsStackParamList,
  ProfileStackParamList,
} from './types';

/* ── Tab Navigator ─────────────────────────────────── */

const Tab = createBottomTabNavigator<MainTabParamList>();

const TabNavigator = () => {
  const c = useThemeColors();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: c.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabLabel,
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeStackNavigator}
        options={{ tabBarLabel: 'Trang chủ', tabBarIcon: () => <TabIcon icon="🏠" /> }}
      />
      <Tab.Screen
        name="CourseTab"
        component={CourseStackNavigator}
        options={{ tabBarLabel: 'Khóa học', tabBarIcon: () => <TabIcon icon="📚" /> }}
      />
      <Tab.Screen
        name="SkillsTab"
        component={SkillsStackNavigator}
        options={{ tabBarLabel: 'Kỹ năng', tabBarIcon: () => <TabIcon icon="🎯" /> }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileStackNavigator}
        options={{ tabBarLabel: 'Cá nhân', tabBarIcon: () => <TabIcon icon="👤" /> }}
      />
    </Tab.Navigator>
  );
};

const TabIcon = ({ icon }: { icon: string }) => (
  <TabIconText>{icon}</TabIconText>
);

// Simple text icon until react-native-vector-icons installed
import { Text } from 'react-native';
const TabIconText = ({ children }: { children: string }) => (
  <Text style={{ fontSize: 20 }}>{children}</Text>
);

/* ── Home Stack ───────────────────────────────────── */

const HomeStack = createNativeStackNavigator<HomeStackParamList>();

const HomeStackNavigator = () => (
  <HomeStack.Navigator screenOptions={{ headerShown: false }}>
    <HomeStack.Screen name="Home" component={HomeScreen} />
    <HomeStack.Screen
      name="Notifications"
      component={NotificationsScreen}
      options={{ headerShown: true, title: 'Thông báo' }}
    />
    <HomeStack.Screen
      name="Faq"
      component={FaqScreen}
      options={{ headerShown: true, title: 'Câu hỏi thường gặp' }}
    />
  </HomeStack.Navigator>
);

/* ── Course Stack ─────────────────────────────────── */

const CourseStack = createNativeStackNavigator<CourseStackParamList>();

const CourseStackNavigator = () => (
  <CourseStack.Navigator
    screenOptions={{ headerShown: false }}
    initialRouteName="CourseList"
  >
    <CourseStack.Screen name="CourseList" component={CourseListScreen} />
    <CourseStack.Screen
      name="CourseDetail"
      component={CourseDetailScreen}
    />
    {/* TODO: UnitLessons, LessonDetail, ExercisePlay/Result, TestPlay/Result */}
  </CourseStack.Navigator>
);

/* ── Skills Stack ────────────────────────────────── */

const SkillsStack = createNativeStackNavigator<SkillsStackParamList>();

const SkillsStackNavigator = () => (
  <SkillsStack.Navigator screenOptions={{ headerShown: false }}>
    <SkillsStack.Screen name="SkillsHome" component={SkillsHomeScreen} />
    {/* TODO: VocabList, GrammarList, ReadingList, ListeningList, SpeakingList, WritingList */}
  </SkillsStack.Navigator>
);

/* ── Profile Stack ────────────────────────────────── */

const ProfileStack = createNativeStackNavigator<ProfileStackParamList>();

const ProfileStackNavigator = () => (
  <ProfileStack.Navigator screenOptions={{ headerShown: false }}>
    <ProfileStack.Screen name="Profile" component={ProfileScreen} />
    <ProfileStack.Screen
      name="Faq"
      component={FaqScreen}
      options={{ headerShown: true, title: 'Câu hỏi thường gặp' }}
    />
    {/* TODO: EditProfile, MyEnrollments, Settings, etc. */}
  </ProfileStack.Navigator>
);

/* ── Export ───────────────────────────────────────── */

export const MainNavigator = () => <TabNavigator />;

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.white,
    borderTopColor: colors.border,
    borderTopWidth: 1,
    height: 56 + spacing.sm,
    paddingTop: spacing.xs,
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '500' as const,
  },
});
