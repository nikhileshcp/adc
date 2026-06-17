import React, { createContext, useState, useContext } from 'react';

const OnboardingContext = createContext();

export function OnboardingProvider({ children }) {
  // Screen 1: Sleep Type
  const [sleepType, setSleepType] = useState(null);

  // Screen 2: Sleep Time
  const [bedTime, setBedTime] = useState(null);
  const [wakeTime, setWakeTime] = useState(null);

  // Screen 3: User Info
  const [age, setAge] = useState(null);
  const [heightFt, setHeightFt] = useState(null);
  const [heightIn, setHeightIn] = useState(null);
  const [heightCm, setHeightCm] = useState(null);
  const [weight, setWeight] = useState(null);
  const [unit, setUnit] = useState('lbs'); // 'lbs' or 'kg'

 // Screen 4: Background Info
  const [ethnicity, setEthnicity] = useState(null);
  const [gender, setGender] = useState(null);

  // Prediction Result
  const [predictionResult, setPredictionResult] = useState(null);

  return (
    <OnboardingContext.Provider value={{
      sleepType, setSleepType,
      bedTime, setBedTime,
      wakeTime, setWakeTime,
      age, setAge,
      heightFt, setHeightFt,
      heightIn, setHeightIn,
      heightCm, setHeightCm,
      weight, setWeight,
      unit, setUnit,
      ethnicity, setEthnicity,
      gender, setGender,
      
      predictionResult, setPredictionResult

    }}>
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  return useContext(OnboardingContext);
}
