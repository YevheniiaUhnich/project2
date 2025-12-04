/**
 * HomeScreen - Main screen for the Гортай application
 * This is the first screen users see when opening the app
 * @format
 */

import React from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import BadgeMessage from '../../components/BadgeMessage';
import {styles} from './HomeScreen.styles';
import type {HomeScreenProps} from './HomeScreen.types';

const profileFlameImage = require('../../assets/images/profile-flame.png');

function HomeScreen({}: HomeScreenProps): React.JSX.Element {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#746FEF" />
      {/* Gradient Layer 2: Purple base gradient */}
      <LinearGradient
        colors={['#ADAAFF', '#746FEF']}
        start={{x: 1, y: 0}}
        end={{x: 0, y: 0}}
        locations={[0, 1]}
        style={styles.gradientBase}>
        {/* Gradient Layer 1: Top fade overlay */}
        <LinearGradient
          colors={['rgba(255, 255, 255, 0.00)', '#FCFCFC']}
          start={{x: 0, y: 0}}
          end={{x: 0, y: 1}}
          locations={[0.3992, 0.7453]}
          style={styles.gradientOverlay}
        />
      </LinearGradient>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          {/* Profile Flame Images - Top Left */}
          <View style={styles.flameTopLeft}>
            <Image
              source={profileFlameImage}
              style={styles.flameImageSmall}
              resizeMode="contain"
            />
            <View style={styles.flameShadowLeft} />
          </View>

          {/* Profile Flame Images - Top Right */}
          <View style={styles.flameTopRight}>
            <Image
              source={profileFlameImage}
              style={styles.flameImageLarge}
              resizeMode="cover"
            />
            <View style={styles.flameShadowRight} />
          </View>

          {/* Welcome Message Container */}
          <View style={styles.welcomeContainer}>
            <Text style={styles.greetingText}>Привіт👋</Text>
            <Text style={styles.welcomeTitle}>Вітаємо у Гортай!</Text>

            {/* Subtitle Badge */}
            <View style={styles.badgeWrapper}>
              <BadgeMessage message="Твоя книжкова історія починається тут!" />
            </View>
          </View>

          {/* Profile Flame Images - Bottom Right */}
          <View style={styles.flameBottomRight}>
            <Image
              source={profileFlameImage}
              style={styles.flameImageMedium}
              resizeMode="contain"
            />
            <View style={styles.flameShadowBottomRight} />
          </View>

          {/* Action Buttons Section */}
          <View style={styles.actionsContainer}>
            {/* First Row - Three Pills */}
            <View style={styles.actionsRow}>
              {/* Left Partial Pill */}
              <View style={styles.infoPillPartial}>
                <Text style={styles.infoPillPartialText}>
                  Відзначай свої досягнення та перемоги
                </Text>
              </View>

              {/* Center Pill */}
              <View style={styles.infoPill}>
                <Text style={styles.infoPillText}>
                  Організуй свої книжки 📚
                </Text>
              </View>

              {/* Right Full Pill */}
              <View style={styles.infoPillFull}>
                <Text style={styles.infoPillPartialText}>
                  Відзначай свої досягнення та перемоги
                </Text>
              </View>
            </View>

            {/* Second Row - Progress Pills */}
            <View style={styles.progressRow}>
              {/* Left Progress Pill */}
              <View style={styles.progressPillLeft}>
                <Text style={styles.progressPillText}>
                  Досліджуй нові горизонти разом
                </Text>
              </View>

              {/* Center Pill - Progress */}
              <View style={styles.infoPillLeft}>
                <Text style={styles.infoPillText}>
                  Трекінгуй читацький прогрес 📈
                </Text>
              </View>

              {/* Right Progress Pill */}
              <View style={styles.progressPillRight}>
                <Text style={styles.progressPillText}>
                  Досліджуй нові горизонти разом
                </Text>
              </View>
            </View>

            {/* Third Row - Community Pills */}
            <View style={styles.thirdRow}>
              {/* Left Skills Pill */}
              <View style={styles.skillsPillLeft}>
                <Text style={styles.progressPillText}>
                  Покращуй свої навички щодня
                </Text>
              </View>

              {/* Center Pill - Community */}
              <View style={styles.infoPillRight}>
                <Text style={styles.infoPillText}>Знаходь однодумців 🫂</Text>
              </View>

              {/* Right Skills Pill */}
              <View style={styles.skillsPillRight}>
                <Text style={styles.progressPillText}>
                  Покращуй свої навички щодня
                </Text>
              </View>
            </View>
          </View>

          {/* Create Account Button */}
          <View style={styles.bottomSection}>
            <TouchableOpacity style={styles.createAccountButton}>
              <Text style={styles.createAccountText}>Створити акаунт</Text>
            </TouchableOpacity>

            <View style={styles.loginContainer}>
              <Text style={styles.loginPromptText}>Вже маєте акаунт?</Text>
              <TouchableOpacity>
                <Text style={styles.loginLinkText}> Увійти</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
export default HomeScreen;
