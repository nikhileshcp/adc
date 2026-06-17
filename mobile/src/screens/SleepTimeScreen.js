import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, Platform, Image, Modal } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import StepIndicator from '../components/StepIndicator';
import { useOnboarding } from '../context/OnboardingContext';

export default function SleepTimeScreen({ navigation }) {
  // Setup default times for smart injecting when they tap an empty field
  const defaultBedTime = new Date();
  defaultBedTime.setHours(22, 0, 0, 0); // 10:00 PM

  const defaultWakeTime = new Date();
  defaultWakeTime.setHours(7, 0, 0, 0); // 07:00 AM

  const { bedTime, setBedTime, wakeTime, setWakeTime } = useOnboarding();
  
  const [showPicker, setShowPicker] = useState(false);
  const [pickerMode, setPickerMode] = useState('bed'); // 'bed' or 'wake'

  const onChangeTime = (event, selectedDate) => {
    if (Platform.OS === 'android') {
      setShowPicker(false);
    }
    
    if (selectedDate) {
      if (pickerMode === 'bed') {
        setBedTime(selectedDate);
      } else {
        setWakeTime(selectedDate);
      }
    }
  };

  const calculateSleepDuration = () => {
    if (!bedTime || !wakeTime) return null;
    let diff = wakeTime.getTime() - bedTime.getTime();
    if (diff < 0) {
      diff += 24 * 60 * 60 * 1000;
    }
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    return { hours, minutes };
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const duration = calculateSleepDuration();
  const isFormValid = bedTime && wakeTime;

  const openPicker = (mode) => {
    setPickerMode(mode);
    // Smart defaults so the clock wheel doesn't start at current time
    if (mode === 'bed' && !bedTime) setBedTime(defaultBedTime);
    if (mode === 'wake' && !wakeTime) setWakeTime(defaultWakeTime);
    setShowPicker(true);
  };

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
            
            <StepIndicator currentStep={2} totalSteps={5} />
            
            <View style={{ width: 28 }} />
          </View>

          {/* Centered Content Wrapper */}
          <View style={styles.contentWrapper}>
            <View style={styles.textContainer}>
              <Text style={styles.title}>When do you usually sleep?</Text>
              <Text style={styles.subtitle}>Select your typical sleep and wake times.</Text>
            </View>

            <View style={styles.inputsContainer}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Bedtime</Text>
                <TouchableOpacity 
                  style={styles.inputCard} 
                  activeOpacity={0.7}
                  onPress={() => openPicker('bed')}
                >
                  <View style={styles.inputLeft}>
                    <Feather name="moon" size={20} color="#8a52f3" style={styles.inputIcon} />
                    <Text style={[styles.inputText, !bedTime && styles.placeholderText]}>
                      {bedTime ? formatTime(bedTime) : 'Select'}
                    </Text>
                  </View>
                  <Feather name="chevron-down" size={20} color="#a0a3b8" />
                </TouchableOpacity>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Wake-up time</Text>
                <TouchableOpacity 
                  style={styles.inputCard} 
                  activeOpacity={0.7}
                  onPress={() => openPicker('wake')}
                >
                  <View style={styles.inputLeft}>
                    <Feather name="sun" size={20} color="#fcd53f" style={styles.inputIcon} />
                    <Text style={[styles.inputText, !wakeTime && styles.placeholderText]}>
                      {wakeTime ? formatTime(wakeTime) : 'Select'}
                    </Text>
                  </View>
                  <Feather name="chevron-down" size={20} color="#a0a3b8" />
                </TouchableOpacity>
              </View>

              <View style={styles.summaryBox}>
                <Feather name="clock" size={28} color="#8a52f3" style={styles.summaryIcon} />
                <View style={styles.summaryTextContainer}>
                  <Text style={styles.summaryLabel}>You sleep about</Text>
                  <Text style={styles.summaryValue}>
                    {duration ? `${duration.hours}h ${duration.minutes}m` : '--h --m'} <Text style={styles.summaryLabel}>per day</Text>
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* Next Button */}
          <View style={styles.bottomContainer}>
            <TouchableOpacity 
              style={[styles.nextButton, !isFormValid && styles.nextButtonDisabled]}
              disabled={!isFormValid}
              activeOpacity={0.8}
              onPress={() => navigation.navigate('UserInfo')}
            >
              <Text style={styles.nextButtonText}>Next</Text>
            </TouchableOpacity>
          </View>

          {/* DateTime Picker Modal (mostly for iOS styling) */}
          {showPicker && (
            Platform.OS === 'ios' ? (
              <Modal transparent={true} animationType="slide">
                <View style={styles.modalOverlay}>
                  <View style={styles.pickerContainer}>
                    <View style={styles.pickerHeader}>
                      <TouchableOpacity onPress={() => setShowPicker(false)}>
                        <Text style={styles.pickerDone}>Done</Text>
                      </TouchableOpacity>
                    </View>
                    <DateTimePicker
                      value={pickerMode === 'bed' ? (bedTime || defaultBedTime) : (wakeTime || defaultWakeTime)}
                      mode="time"
                      display="spinner"
                      onChange={onChangeTime}
                      textColor="#ffffff"
                      themeVariant="dark"
                    />
                  </View>
                </View>
              </Modal>
            ) : (
              <DateTimePicker
                value={pickerMode === 'bed' ? (bedTime || defaultBedTime) : (wakeTime || defaultWakeTime)}
                mode="time"
                display="default"
                onChange={onChangeTime}
              />
            )
          )}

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
    paddingVertical: 24,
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
  inputsContainer: {
    gap: 16,
  },
  inputGroup: {
    gap: 8,
  },
  inputLabel: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 4,
  },
  inputCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#161b3d',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  inputLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputIcon: {
    marginRight: 16,
  },
  inputText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
  placeholderText: {
    color: '#6c7094',
    fontWeight: '500',
  },
  summaryBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1c1c3f',
    borderRadius: 16,
    padding: 20,
    marginTop: 8,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  summaryIcon: {
    marginRight: 16,
  },
  summaryTextContainer: {
    flex: 1,
  },
  summaryLabel: {
    color: '#a0a3b8',
    fontSize: 14,
    fontWeight: '500',
  },
  summaryValue: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 4,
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
    backgroundColor: '#372b66',
    opacity: 0.7,
  },
  nextButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  pickerContainer: {
    backgroundColor: '#161b3d',
    paddingBottom: 40,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  pickerHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#1f254f',
  },
  pickerDone: {
    color: '#8a52f3',
    fontSize: 18,
    fontWeight: '600',
  },
});
