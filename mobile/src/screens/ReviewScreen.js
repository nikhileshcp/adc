import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, Platform, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import StepIndicator from '../components/StepIndicator';
import { useOnboarding } from '../context/OnboardingContext';
import { predictBrainHealth } from '../api/predict';
import { useAuth } from '../context/AuthContext';

export default function ReviewScreen({ navigation }) {
  const { user } = useAuth();
  const {
    sleepType, bedTime, wakeTime,
    age, heightFt, heightIn, heightCm, weight, unit,
    ethnicity, gender,
    setPredictionResult,
  } = useOnboarding();

  const formatTime = (date) => {
    if (!date) return 'Not set';
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const toTimeString = (date) => {
    const h = String(date.getHours()).padStart(2, '0');
    const m = String(date.getMinutes()).padStart(2, '0');
    return `${h}:${m}`;
  };

  const getSleepDurationHours = () => {
    let diff = wakeTime.getTime() - bedTime.getTime();
    if (diff < 0) diff += 24 * 60 * 60 * 1000;
    return Number((diff / (1000 * 60 * 60)).toFixed(2));
  };

  const getHeightCmValue = () => {
    if (unit === 'kg') return Number(heightCm);
    return Math.round(((Number(heightFt || 0) * 12) + Number(heightIn || 0)) * 2.54);
  };

  const getWeightKgValue = () => {
    if (unit === 'kg') return Number(weight);
    return Number(weight) * 0.453592;
  };

  const getBmi = () => {
    const hM = getHeightCmValue() / 100;
    return Number((getWeightKgValue() / (hM * hM)).toFixed(2));
  };

  const mapChronotype = () => {
    if (!sleepType) return 'Intermediate';
    return sleepType;
  };

  const mapEthnicity = () => {
    if (ethnicity === 'Black or African American') return 'African American';
    if (ethnicity === 'White') return 'Caucasian';
    if (ethnicity === 'Hispanic or Latino') return 'Hispanic';
    if (ethnicity === 'East Asian') return 'East Asian';
    if (ethnicity === 'South Asian') return 'South Asian';
    return 'Other';
  };

  const getHeightDisplay = () => {
    if (unit === 'lbs') {
      return `${heightFt || '0'} ft ${heightIn || '0'} in`;
    }
    return `${heightCm || '0'} cm`;
  };

  const getWeightDisplay = () => {
    return `${weight || '0'} ${unit}`;
  };

  const handleGeneratePrediction = async () => {
    try {
      const payload = {
        user_id: user?.id,
        age: Number(age),
        bmi: getBmi(),
        ethnicity: mapEthnicity(),
        chronotype: mapChronotype(),
        family_history: 'No',
        sleep_time: toTimeString(bedTime),
        wake_time: toTimeString(wakeTime),
        sleep_duration: getSleepDurationHours(),
      };

      console.log('Prediction payload:', payload);

      const result = await predictBrainHealth(payload);

      console.log('Prediction result:', result);

      setPredictionResult(result);
      navigation.navigate('Loading');
    } catch (error) {
      console.log('Prediction error:', error);
    }
  };

  return (
    <>
      <SafeAreaView style={styles.safeAreaTop} />
      <SafeAreaView style={styles.safeAreaBottom}>
        <View style={styles.container}>
          <LinearGradient
            colors={['#030827', '#030A31']}
            style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '55%' }}
          />

          <View style={styles.imageContainer}>
            <Image
              source={require('../assets/home1.png')}
              style={styles.heroImage}
              resizeMode="cover"
            />
            <LinearGradient colors={['transparent', '#030A31']} style={styles.imageOverlay} />
          </View>

          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
              <Feather name="chevron-left" size={28} color="#ffffff" />
            </TouchableOpacity>
            <StepIndicator currentStep={5} totalSteps={5} />
            <View style={{ width: 28 }} />
          </View>

          <View style={styles.contentWrapper}>
            <View style={styles.textContainer}>
              <Text style={styles.title}>Review your details</Text>
            </View>

            <View style={styles.cardScrollView}>
              <View style={styles.summaryCard}>
                <View style={styles.row}>
                  <Ionicons name="person" size={20} color="#8a52f3" style={styles.icon} />
                  <Text style={styles.label}>Sleep type</Text>
                  <Text style={styles.value}>{sleepType || 'Not set'}</Text>
                </View>
                <View style={styles.divider} />

                <View style={styles.row}>
                  <Feather name="moon" size={20} color="#8a52f3" style={styles.icon} />
                  <Text style={styles.label}>Bedtime</Text>
                  <Text style={styles.value}>{formatTime(bedTime)}</Text>
                </View>
                <View style={styles.divider} />

                <View style={styles.row}>
                  <Feather name="sun" size={20} color="#fcd53f" style={styles.icon} />
                  <Text style={styles.label}>Wake-up time</Text>
                  <Text style={styles.value}>{formatTime(wakeTime)}</Text>
                </View>
                <View style={styles.divider} />

                <View style={styles.row}>
                  <Ionicons name="person" size={20} color="#8a52f3" style={styles.icon} />
                  <Text style={styles.label}>Age</Text>
                  <Text style={styles.value}>{age || 'Not set'}</Text>
                </View>
                <View style={styles.divider} />

                <View style={styles.row}>
                  <MaterialCommunityIcons name="human-male-height" size={20} color="#8a52f3" style={styles.icon} />
                  <Text style={styles.label}>Height</Text>
                  <Text style={styles.value}>{getHeightDisplay()}</Text>
                </View>
                <View style={styles.divider} />

                <View style={styles.row}>
                  <MaterialCommunityIcons name="weight" size={20} color="#8a52f3" style={styles.icon} />
                  <Text style={styles.label}>Weight</Text>
                  <Text style={styles.value}>{getWeightDisplay()}</Text>
                </View>
                <View style={styles.divider} />

                <View style={styles.row}>
                  <Feather name="globe" size={20} color="#8a52f3" style={styles.icon} />
                  <Text style={styles.label}>Ethnicity</Text>
                  <Text style={styles.value}>{ethnicity || 'Not set'}</Text>
                </View>
                <View style={styles.divider} />

                <View style={styles.row}>
                  <Ionicons name="people" size={20} color="#8a52f3" style={styles.icon} />
                  <Text style={styles.label}>Gender</Text>
                  <Text style={styles.value}>{gender || 'Prefer not to say'}</Text>
                </View>
              </View>
            </View>
          </View>

          <View style={styles.bottomButtons}>
            <TouchableOpacity
              style={styles.editButton}
              activeOpacity={0.8}
              onPress={() => navigation.navigate('SleepType')}
            >
              <Text style={styles.editButtonText}>Edit</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.generateButton}
              activeOpacity={0.8}
              onPress={handleGeneratePrediction}
            >
              <Text style={styles.generateButtonText}>Generate Prediction</Text>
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
    marginBottom: 24,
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
  cardScrollView: {
    flex: 1,
  },
  summaryCard: {
    backgroundColor: '#161b3d',
    borderRadius: 16,
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
  },
  icon: {
    marginRight: 16,
    width: 24,
    textAlign: 'center',
  },
  label: {
    color: '#e0e0e0',
    fontSize: 16,
    fontWeight: '500',
    flex: 1,
  },
  value: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'right',
  },
  divider: {
    height: 1,
    backgroundColor: '#1f254f',
    width: '100%',
  },
  bottomButtons: {
    flexDirection: 'row',
    marginBottom: 20,
    marginTop: 12,
    gap: 12,
  },
  editButton: {
    flex: 1,
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: '#4d4178',
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
  generateButton: {
    flex: 2,
    backgroundColor: '#8a52f3',
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  generateButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
});