import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, Platform, Image, Modal } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import StepIndicator from '../components/StepIndicator';
import { useOnboarding } from '../context/OnboardingContext';

export default function UserInfoScreen({ navigation }) {
  const { 
    age, setAge,
    heightFt, setHeightFt,
    heightIn, setHeightIn,
    heightCm, setHeightCm,
    weight, setWeight,
    unit, setUnit
  } = useOnboarding();
  
  const [activePicker, setActivePicker] = useState(null); // 'age', 'height', 'weight'

  // Generate arrays for picker items
  const ages = Array.from({ length: 83 }, (_, i) => String(i + 18)); // 18 to 100
  const feet = Array.from({ length: 5 }, (_, i) => String(i + 4)); // 4 to 8
  const inches = Array.from({ length: 12 }, (_, i) => String(i)); // 0 to 11
  const cms = Array.from({ length: 151 }, (_, i) => String(i + 100)); // 100 to 250
  const weightsLbs = Array.from({ length: 351 }, (_, i) => String(i + 50)); // 50 to 400
  const weightsKg = Array.from({ length: 201 }, (_, i) => String(i + 30)); // 30 to 230

  const toggleUnit = (newUnit) => {
    if (newUnit === unit) return;
    
    if (newUnit === 'kg') {
      // Convert lbs to kg
      if (weight) {
        const kg = Math.round(parseInt(weight) * 0.453592);
        setWeight(kg.toString());
      }
      // Convert ft/in to cm
      if (heightFt || heightIn) {
        const ft = parseInt(heightFt || '0');
        const inc = parseInt(heightIn || '0');
        const totalInches = (ft * 12) + inc;
        const cm = Math.round(totalInches * 2.54);
        setHeightCm(cm.toString());
      }
    } else {
      // Convert kg to lbs
      if (weight) {
        const lbs = Math.round(parseInt(weight) * 2.20462);
        setWeight(lbs.toString());
      }
      // Convert cm to ft/in
      if (heightCm) {
        const cm = parseInt(heightCm);
        const totalInches = cm / 2.54;
        const ft = Math.floor(totalInches / 12);
        const inc = Math.round(totalInches % 12);
        setHeightFt(ft.toString());
        setHeightIn(inc.toString());
      }
    }
    setUnit(newUnit);
  };

  const openPicker = (type) => {
    setActivePicker(type);
    // Auto-fill a reasonable default the first time they tap so the wheel doesn't start at extreme ends
    if (type === 'age' && !age) setAge('25');
    if (type === 'height' && unit === 'lbs' && (!heightFt || !heightIn)) {
      if (!heightFt) setHeightFt('5');
      if (!heightIn) setHeightIn('3');
    }
    if (type === 'height' && unit === 'kg' && !heightCm) setHeightCm('160');
    if (type === 'weight' && !weight) setWeight(unit === 'lbs' ? '125' : '60');
  };

  const isFormValid = age && weight && (unit === 'lbs' ? (heightFt && heightIn) : heightCm);

  const renderPickerContent = () => {
    if (activePicker === 'age') {
      return (
        <Picker
          selectedValue={age}
          onValueChange={(itemValue) => setAge(itemValue)}
          itemStyle={styles.pickerItem}
        >
          {ages.map((a) => <Picker.Item key={a} label={a} value={a} />)}
        </Picker>
      );
    }
    
    if (activePicker === 'height') {
      if (unit === 'lbs') {
        return (
          <View style={styles.dualPickerContainer}>
            <Picker
              style={styles.pickerFlex}
              selectedValue={heightFt}
              onValueChange={(itemValue) => setHeightFt(itemValue)}
              itemStyle={styles.pickerItem}
            >
              {feet.map((f) => <Picker.Item key={f} label={`${f} ft`} value={f} />)}
            </Picker>
            <Picker
              style={styles.pickerFlex}
              selectedValue={heightIn}
              onValueChange={(itemValue) => setHeightIn(itemValue)}
              itemStyle={styles.pickerItem}
            >
              {inches.map((i) => <Picker.Item key={i} label={`${i} in`} value={i} />)}
            </Picker>
          </View>
        );
      } else {
        return (
          <Picker
            selectedValue={heightCm}
            onValueChange={(itemValue) => setHeightCm(itemValue)}
            itemStyle={styles.pickerItem}
          >
            {cms.map((c) => <Picker.Item key={c} label={`${c} cm`} value={c} />)}
          </Picker>
        );
      }
    }
    
    if (activePicker === 'weight') {
      const items = unit === 'lbs' ? weightsLbs : weightsKg;
      return (
        <Picker
          selectedValue={weight}
          onValueChange={(itemValue) => setWeight(itemValue)}
          itemStyle={styles.pickerItem}
        >
          {items.map((w) => <Picker.Item key={w} label={`${w}`} value={w} />)}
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
            
            <StepIndicator currentStep={3} totalSteps={5} />
            
            <View style={{ width: 28 }} />
          </View>

          {/* Centered Content Wrapper */}
          <View style={styles.contentWrapper}>
            <View style={styles.textContainer}>
              <Text style={styles.title}>What is your physical profile?</Text>
              <Text style={styles.subtitle}>This helps us personalize your insights.</Text>
            </View>

            <View style={styles.formContainer}>
              {/* Age */}
              <View style={styles.formGroup}>
                <Text style={styles.inputLabel}>Age</Text>
                <View style={styles.row}>
                  <View style={styles.iconBox}>
                    <Ionicons name="person" size={22} color="#8a52f3" />
                  </View>
                  <TouchableOpacity 
                    style={[styles.inputCard, { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }]} 
                    activeOpacity={0.7}
                    onPress={() => openPicker('age')}
                  >
                    <Text style={[styles.inputText, !age && styles.placeholderText]}>{age || 'Select'}</Text>
                    <Feather name="chevron-down" size={18} color="#a0a3b8" />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Height */}
              <View style={styles.formGroup}>
                <Text style={styles.inputLabel}>Height</Text>
                <View style={styles.row}>
                  <View style={styles.iconBox}>
                    <MaterialCommunityIcons name="human-male-height" size={24} color="#8a52f3" />
                  </View>
                  
                  {unit === 'lbs' ? (
                    <>
                      <TouchableOpacity 
                        style={[styles.inputCard, { flex: 1, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }]} 
                        activeOpacity={0.7}
                        onPress={() => openPicker('height')}
                      >
                        <Text style={[styles.inputText, !heightFt && styles.placeholderText]}>
                          {heightFt ? `${heightFt} ft` : 'Select'}
                        </Text>
                        <Feather name="chevron-down" size={18} color="#a0a3b8" />
                      </TouchableOpacity>
                      <TouchableOpacity 
                        style={[styles.inputCard, { flex: 1, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }]} 
                        activeOpacity={0.7}
                        onPress={() => openPicker('height')}
                      >
                        <Text style={[styles.inputText, !heightIn && styles.placeholderText]}>
                          {heightIn ? `${heightIn} in` : 'Select'}
                        </Text>
                        <Feather name="chevron-down" size={18} color="#a0a3b8" />
                      </TouchableOpacity>
                    </>
                  ) : (
                    <TouchableOpacity 
                      style={[styles.inputCard, { flex: 1, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }]} 
                      activeOpacity={0.7}
                      onPress={() => openPicker('height')}
                    >
                      <Text style={[styles.inputText, !heightCm && styles.placeholderText]}>
                        {heightCm ? `${heightCm} cm` : 'Select'}
                      </Text>
                      <Feather name="chevron-down" size={18} color="#a0a3b8" />
                    </TouchableOpacity>
                  )}
                </View>
              </View>

              {/* Weight */}
              <View style={styles.formGroup}>
                <Text style={styles.inputLabel}>Weight</Text>
                <View style={styles.row}>
                  <View style={styles.iconBox}>
                    <MaterialCommunityIcons name="weight" size={22} color="#8a52f3" />
                  </View>
                  <TouchableOpacity 
                    style={[styles.inputCard, { flex: 1.5, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }]} 
                    activeOpacity={0.7}
                    onPress={() => openPicker('weight')}
                  >
                    <Text style={[styles.inputText, !weight && styles.placeholderText]}>{weight || 'Select'}</Text>
                    <Feather name="chevron-down" size={18} color="#a0a3b8" />
                  </TouchableOpacity>
                  <View style={[styles.inputCard, { flex: 1, alignItems: 'center', justifyContent: 'center' }]}>
                    <Text style={styles.inputUnitLabel}>{unit}</Text>
                  </View>
                </View>
              </View>

              {/* Unit Toggle */}
              <View style={styles.toggleContainer}>
                <TouchableOpacity 
                  style={[styles.toggleButton, unit === 'lbs' && styles.toggleButtonActive]}
                  onPress={() => toggleUnit('lbs')}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.toggleText, unit === 'lbs' && styles.toggleTextActive]}>lbs</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.toggleButton, unit === 'kg' && styles.toggleButtonActive]}
                  onPress={() => toggleUnit('kg')}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.toggleText, unit === 'kg' && styles.toggleTextActive]}>kg</Text>
                </TouchableOpacity>
              </View>

            </View>
          </View>

          {/* Next Button */}
          <View style={styles.bottomContainer}>
            <TouchableOpacity 
              style={[styles.nextButton, !isFormValid && styles.nextButtonDisabled]}
              disabled={!isFormValid}
              activeOpacity={0.8}
              onPress={() => navigation.navigate('BackgroundInfo')}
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
  inputUnitLabel: {
    color: '#a0a3b8',
    fontSize: 18,
    fontWeight: '600',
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
  toggleContainer: {
    flexDirection: 'row',
    marginTop: 8,
    gap: 12,
  },
  toggleButton: {
    flex: 1,
    height: 48,
    backgroundColor: '#161b3d',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  toggleButtonActive: {
    backgroundColor: '#8a52f3',
  },
  toggleText: {
    color: '#a0a3b8',
    fontSize: 16,
    fontWeight: '600',
  },
  toggleTextActive: {
    color: '#ffffff',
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
  dualPickerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  pickerFlex: {
    flex: 1,
  },
});
