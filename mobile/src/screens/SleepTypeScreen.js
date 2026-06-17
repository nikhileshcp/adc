import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, Platform, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather, Ionicons } from '@expo/vector-icons';
import StepIndicator from '../components/StepIndicator';
import { useOnboarding } from '../context/OnboardingContext';

export default function SleepTypeScreen({ navigation }) {
  const { sleepType: selectedOption, setSleepType: setSelectedOption } = useOnboarding();

  const options = [
    {
      id: 'Definite Morning',
      title: 'Definite Morning',
      subtitle: 'I feel strongly active and alert early in the morning',
      icon: <Feather name="sun" size={24} color="#fcd53f" />,
    },
    {
      id: 'Moderate Morning',
      title: 'Moderate Morning',
      subtitle: 'I prefer mornings but can adapt to other schedules',
      icon: <Feather name="sunrise" size={24} color="#a67cf4" />,
    },
    {
      id: 'Intermediate',
      title: 'Intermediate',
      subtitle: 'My sleep/wake schedule is flexible or normal',
      icon: <Ionicons name="person" size={24} color="#ffd25c" />,
    },
    {
      id: 'Moderate Evening',
      title: 'Moderate Evening',
      subtitle: 'I prefer evenings but can adapt to other schedules',
      icon: <Feather name="sunset" size={24} color="#9a73ef" />,
    },
    {
      id: 'Definite Evening',
      title: 'Definite Evening',
      subtitle: 'I feel strongly active and alert late in the evening',
      icon: <Feather name="moon" size={24} color="#8a52f3" />,
    },
  ];

  return (
    <>
      <SafeAreaView style={styles.safeAreaTop} />
      <SafeAreaView style={styles.safeAreaBottom}>
        <View style={styles.container}>
          {/* Base gradient */}
          <LinearGradient
            colors={['#030827', '#030A31']}
            style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '55%' }}
          />

          {/* Hero Image identical to Home Screen */}
          <View style={styles.imageContainer}>
            <Image
              source={require('../assets/home1.png')}
              style={styles.heroImage}
              resizeMode="cover"
            />
            <LinearGradient
              colors={['transparent', '#030A31']}
              style={styles.imageOverlay}
            />
          </View>

          {/* Header area with back button and progress */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
              <Feather name="chevron-left" size={28} color="#ffffff" />
            </TouchableOpacity>

            <StepIndicator currentStep={1} totalSteps={5} />

            {/* Empty view to balance the header flex row */}
            <View style={{ width: 28 }} />
          </View>

          {/* Centered Content Wrapper */}
          <View style={styles.contentWrapper}>
            {/* Titles */}
            <View style={styles.textContainer}>
              <Text style={styles.title}>What is your sleep type?</Text>
              <Text style={styles.subtitle}>Select the option that best describes you.</Text>
            </View>

            {/* Options */}
            <View style={styles.optionsContainer}>
              {options.map((option) => {
                const isActive = selectedOption === option.id;
                return (
                  <TouchableOpacity
                    key={option.id}
                    style={[styles.optionCard, isActive && styles.optionCardActive]}
                    activeOpacity={0.7}
                    onPress={() => setSelectedOption(option.id)}
                  >
                    <View style={styles.optionIconContainer}>
                      {option.icon}
                    </View>
                    <View style={styles.optionTextContainer}>
                      <Text style={styles.optionTitle}>{option.title}</Text>
                      <Text style={styles.optionSubtitle}>{option.subtitle}</Text>
                    </View>
                    <View style={styles.checkContainer}>
                      {isActive && (
                        <View style={styles.checkCircle}>
                          <Feather name="check" size={12} color="#ffffff" />
                        </View>
                      )}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Next Button */}
          <View style={styles.bottomContainer}>
            <TouchableOpacity
              style={[styles.nextButton, !selectedOption && styles.nextButtonDisabled]}
              disabled={!selectedOption}
              activeOpacity={0.8}
              onPress={() => navigation.navigate('SleepTime')}
            >
              <Text style={styles.nextButtonText}>Next</Text>
            </TouchableOpacity>
          </View>

        </View>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safeAreaTop: {
    flex: 0,
    backgroundColor: '#030827',
    paddingTop: Platform.OS === 'android' ? 25 : 0,
  },
  safeAreaBottom: {
    flex: 1,
    backgroundColor: '#030A31',
  },
  container: {
    flex: 1,
    backgroundColor: '#030A31',
    paddingHorizontal: 20,
  },
  imageContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '50%',
    zIndex: -1,
  },
  heroImage: {
    width: '100%',
    height: '100%',
    opacity: 0.9,
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 180,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 24, // increased vertical padding
  },
  backButton: {
    padding: 4,
  },
  contentWrapper: {
    flex: 1,
    justifyContent: 'flex-start',
    paddingTop: 40,
  },
  textContainer: {
    alignItems: 'center',
    marginBottom: 40,
    paddingHorizontal: 10,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    lineHeight: 38,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: '#e0e0e0',
    textAlign: 'center',
    lineHeight: 24,
  },
  optionsContainer: {
    gap: 16,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#161b3d',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  optionCardActive: {
    backgroundColor: '#181735',
    borderColor: '#8a52f3',
  },
  optionIconContainer: {
    width: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  optionTextContainer: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  optionSubtitle: {
    fontSize: 14,
    color: '#a0a3b8',
  },
  checkContainer: {
    width: 24,
    alignItems: 'flex-end',
  },
  checkCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#8a52f3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomContainer: {
    marginBottom: 20,
    marginTop: 20,
  },
  nextButton: {
    backgroundColor: '#8a52f3',
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: 'center',
  },
  nextButtonDisabled: {
    opacity: 0.5,
  },
  nextButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
});
