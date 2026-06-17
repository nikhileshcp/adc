import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, Platform, Image, Modal } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather, Ionicons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import StepIndicator from '../components/StepIndicator';
import { useOnboarding } from '../context/OnboardingContext';

export default function BackgroundInfoScreen({ navigation }) {
  const { ethnicity, setEthnicity, gender, setGender } = useOnboarding();
  const [activePicker, setActivePicker] = useState(null); // 'ethnicity' or 'gender'

  const ethnicities = [
    'South Asian',
    'East Asian',
    'Black or African American',
    'Hispanic or Latino',
    'White',
    'Middle Eastern',
    'Native American',
    'Pacific Islander',
    'Other',
    'Prefer not to say'
  ];

  const genders = [
    'Male',
    'Female',
    'Non-binary',
    'Prefer not to say'
  ];

  const openPicker = (type) => {
    setActivePicker(type);
    if (type === 'ethnicity' && !ethnicity) setEthnicity('South Asian');
    if (type === 'gender' && !gender) setGender('Prefer not to say');
  };

  // Gender is explicitly marked as (optional) in the design, so only ethnicity is required
  const isFormValid = ethnicity; 

  const renderPickerContent = () => {
    if (activePicker === 'ethnicity') {
      return (
        <Picker
          selectedValue={ethnicity}
          onValueChange={(itemValue) => setEthnicity(itemValue)}
          itemStyle={styles.pickerItem}
        >
          {ethnicities.map((e) => <Picker.Item key={e} label={e} value={e} />)}
        </Picker>
      );
    }
    
    if (activePicker === 'gender') {
      return (
        <Picker
          selectedValue={gender}
          onValueChange={(itemValue) => setGender(itemValue)}
          itemStyle={styles.pickerItem}
        >
          {genders.map((g) => <Picker.Item key={g} label={g} value={g} />)}
        </Picker>
      );
    }
    
    return null;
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
          
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
              <Feather name="chevron-left" size={28} color="#ffffff" />
            </TouchableOpacity>
            
            <StepIndicator currentStep={4} totalSteps={5} />
            
            <View style={{ width: 28 }} />
          </View>

          {/* Centered Content Wrapper */}
          <View style={styles.contentWrapper}>
            <View style={styles.textContainer}>
              <Text style={styles.title}>What is your background info?</Text>
              <Text style={styles.subtitle}>This helps us personalize your prediction.</Text>
            </View>

            <View style={styles.formContainer}>
              {/* Ethnicity */}
              <View style={styles.formGroup}>
                <Text style={styles.inputLabel}>Ethnicity</Text>
                <View style={styles.row}>
                  <View style={styles.iconBox}>
                    <Feather name="globe" size={22} color="#8a52f3" />
                  </View>
                  <TouchableOpacity 
                    style={[styles.inputCard, { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }]} 
                    activeOpacity={0.7}
                    onPress={() => openPicker('ethnicity')}
                  >
                    <Text style={[styles.inputText, !ethnicity && styles.placeholderText]}>{ethnicity || 'Select'}</Text>
                    <Feather name="chevron-down" size={18} color="#a0a3b8" />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Gender */}
              <View style={styles.formGroup}>
                <Text style={styles.inputLabel}>Gender (optional)</Text>
                <View style={styles.row}>
                  <View style={styles.iconBox}>
                    <Ionicons name="people" size={22} color="#8a52f3" />
                  </View>
                  <TouchableOpacity 
                    style={[styles.inputCard, { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }]} 
                    activeOpacity={0.7}
                    onPress={() => openPicker('gender')}
                  >
                    <Text style={[styles.inputText, !gender && styles.placeholderText]}>{gender || 'Select'}</Text>
                    <Feather name="chevron-down" size={18} color="#a0a3b8" />
                  </TouchableOpacity>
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
              onPress={() => navigation.navigate('Review')}
            >
              <Text style={styles.nextButtonText}>Next</Text>
            </TouchableOpacity>
          </View>

          {/* Native Wheel Picker Modal Overlay */}
          {!!activePicker && (
            <Modal transparent={true} animationType="slide">
              <View style={styles.modalOverlay}>
                <View style={styles.pickerContainer}>
                  <View style={styles.pickerHeader}>
                    <TouchableOpacity onPress={() => setActivePicker(null)}>
                      <Text style={styles.pickerDone}>Done</Text>
                    </TouchableOpacity>
                  </View>
                  {renderPickerContent()}
                </View>
              </View>
            </Modal>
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
  formContainer: {
    gap: 20,
  },
  formGroup: {
    gap: 8,
  },
  inputLabel: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#161b3d',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputCard: {
    flex: 1,
    height: 48,
    backgroundColor: '#161b3d',
    borderRadius: 12,
    paddingHorizontal: 16,
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'transparent',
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
  pickerItem: {
    color: '#ffffff',
  },
});
