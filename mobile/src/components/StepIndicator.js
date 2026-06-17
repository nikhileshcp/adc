import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

export default function StepIndicator({ currentStep, totalSteps = 5 }) {
  const steps = Array.from({ length: totalSteps }, (_, i) => i + 1);

  return (
    <View style={styles.progressContainer}>
      {steps.map((step, index) => {
        const isActive = step === currentStep;
        const isCompleted = step < currentStep;
        return (
          <React.Fragment key={step}>
            <View style={[styles.progressCircle, isActive && styles.progressCircleActive]}>
              {isCompleted ? (
                <Feather name="check" size={16} color="#ffffff" />
              ) : (
                <Text style={[styles.progressText, isActive && styles.progressTextActive]}>
                  {step}
                </Text>
              )}
            </View>
            {index < totalSteps - 1 && <View style={styles.progressLine} />}
          </React.Fragment>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  progressCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#161b3d',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressCircleActive: {
    backgroundColor: '#8a52f3',
  },
  progressText: {
    color: '#6c7094',
    fontSize: 16,
    fontWeight: '600',
  },
  progressTextActive: {
    color: '#ffffff',
  },
  progressLine: {
    width: 20,
    height: 3,
    backgroundColor: '#161b3d',
    marginHorizontal: 6,
  },
});
