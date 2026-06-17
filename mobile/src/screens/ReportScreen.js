import React, { useCallback, useRef, useState } from 'react';
import { StyleSheet, Text, View, SafeAreaView, TouchableOpacity, ScrollView, Platform, RefreshControl } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import Svg, { Circle } from 'react-native-svg';
import { Animated } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useOnboarding } from '../context/OnboardingContext';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export default function ReportScreen() {
  const scoreAnim = useRef(new Animated.Value(0)).current;
  const [refreshing, setRefreshing] = useState(false);

  const { predictionResult } = useOnboarding();

  const predictionScore = Math.round(predictionResult?.prediction ?? 0);

  const riskLabel =
    predictionScore >= 70
      ? 'High Risk'
      : predictionScore >= 40
        ? 'Moderate Risk'
        : 'Low Risk';

  useFocusEffect(
    useCallback(() => {
      // Reset animation to 0
      scoreAnim.setValue(0);
      
      // Start animation
      Animated.timing(scoreAnim, {
        toValue: predictionScore,
        duration: 1500,
        useNativeDriver: false,
      }).start();

      // Clean up if screen is unfocused mid-animation
      return () => scoreAnim.stopAnimation();
    }, [scoreAnim])
  );

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    // Immediately clear the pie to 0 as soon as reload starts
    scoreAnim.setValue(0);
    
    // Simulate a shorter network fetch delay
    setTimeout(() => {
      setRefreshing(false);
      // Re-trigger the animation after refresh completes
      Animated.timing(scoreAnim, {
        toValue: 74,
        duration: 1500,
        useNativeDriver: false,
      }).start();
    }, 600);
  }, [scoreAnim]);

  const CIRCUMFERENCE = 2 * Math.PI * 36;
  const strokeDashoffset = scoreAnim.interpolate({
    inputRange: [0, 100],
    outputRange: [-CIRCUMFERENCE, 0],
  });

  return (
    <>
      <SafeAreaView style={styles.safeAreaTop} />
      <SafeAreaView style={styles.safeAreaBottom}>
        <View style={styles.container}>
          <LinearGradient 
            colors={['#030827', '#030A31']} 
            style={styles.absoluteBackground} 
          />
          
          <ScrollView 
            style={styles.scrollView} 
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl 
                refreshing={refreshing} 
                onRefresh={onRefresh}
                tintColor="#8a52f3"
                colors={['#8a52f3']}
                progressBackgroundColor="#161b3d"
              />
            }
          >
            
            {/* Header */}
            <View style={styles.header}>
              <View style={styles.headerTextContainer}>
                <Text style={styles.greeting}>Good morning</Text>
                <Text style={styles.name}>Nikhilesh Chand</Text>
              </View>
              <TouchableOpacity style={styles.notificationButton} activeOpacity={0.8}>
                <Feather name="bell" size={20} color="#ffffff" />
              </TouchableOpacity>
            </View>

            {/* Premium Brain Health Score Card */}
            <View style={styles.scoreCard}>
              <View style={styles.scoreContent}>
                
                {/* Glowing Circular Ring */}
                <View style={styles.scoreRingOuter}>
                  <View style={styles.svgWrapper}>
                    <Svg width={80} height={80} viewBox="0 0 80 80">
                      <Circle
                        cx="40"
                        cy="40"
                        r="36"
                        stroke="#1f254f"
                        strokeWidth="6"
                        fill="transparent"
                      />
                      <AnimatedCircle
                        cx="40"
                        cy="40"
                        r="36"
                        stroke="#8a52f3"
                        strokeWidth="6"
                        fill="transparent"
                        strokeDasharray={CIRCUMFERENCE}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                        rotation="-90"
                        origin="40, 40"
                      />
                    </Svg>
                  </View>
                  <View style={styles.scoreTextAbsolute}>
                    <Text style={styles.scoreValue}>{predictionScore}</Text>
                    <Text style={styles.scoreLabel}>score</Text>
                  </View>
                </View>
                
                <View style={styles.scoreTextContainer}>
                  <Text style={styles.scoreTitle}>BRAIN HEALTH SCORE</Text>
                  <View style={styles.riskBadge}>
                    <Text style={styles.riskBadgeText}>{riskLabel}</Text>
                  </View>
                  <Text style={styles.updateText}>Last updated: Today</Text>
                </View>

                {/* Decorative Brain Graphic */}
                <View style={styles.brainGraphicContainer}>
                  <MaterialCommunityIcons name="brain" size={60} color="#372b66" />
                  <Feather name="plus" size={10} color="#4d4178" style={[styles.sparkle, { top: 0, left: 10 }]} />
                  <Feather name="plus" size={14} color="#8a52f3" style={[styles.sparkle, { top: 10, right: 0 }]} />
                  <Feather name="plus" size={12} color="#6c7094" style={[styles.sparkle, { bottom: 0, left: 0 }]} />
                  <Feather name="plus" size={10} color="#b892ff" style={[styles.sparkle, { bottom: 10, right: 10 }]} />
                  <Feather name="plus" size={12} color="#372b66" style={[styles.sparkle, { top: 30, left: -10 }]} />
                </View>
              </View>
            </View>

            {/* Action Grid (Row layout) */}
            <View style={styles.gridContainer}>
              <TouchableOpacity style={styles.gridCard} activeOpacity={0.8}>
                <Ionicons name="moon-outline" size={26} color="#8a52f3" style={styles.gridIcon} />
                <Text style={styles.gridText}>Log Sleep</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.gridCard} activeOpacity={0.8}>
                <Ionicons name="flash-outline" size={26} color="#8a52f3" style={styles.gridIcon} />
                <Text style={styles.gridText}>Daily Test</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.gridCard} activeOpacity={0.8}>
                <MaterialCommunityIcons name="chart-bar" size={26} color="#8a52f3" style={styles.gridIcon} />
                <Text style={styles.gridText}>Insights</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.gridCard} activeOpacity={0.8}>
                <MaterialCommunityIcons name="account-heart-outline" size={26} color="#8a52f3" style={styles.gridIcon} />
                <Text style={styles.gridText}>Caregiver</Text>
              </TouchableOpacity>
            </View>

            {/* Custom 7-Day Trend Chart with Y-Axis */}
            <View style={styles.sectionCard}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>7-Day Sleep Trend</Text>
                <View style={styles.trendBadge}>
                  <Feather name="arrow-up" size={12} color="#b892ff" style={{marginRight: 4}} />
                  <Text style={styles.trendBadgeText}>12% this week</Text>
                </View>
              </View>
              
              <View style={styles.chartWrapper}>
                {/* Y-Axis */}
                <View style={styles.yAxis}>
                  <Text style={styles.yAxisText}>10h</Text>
                  <Text style={styles.yAxisText}>8h</Text>
                  <Text style={styles.yAxisText}>6h</Text>
                  <Text style={styles.yAxisText}>4h</Text>
                  <Text style={styles.yAxisText}>2h</Text>
                  <Text style={styles.yAxisText}>0h</Text>
                </View>

                {/* Chart Area */}
                <View style={styles.chartArea}>
                  {/* Horizontal Grid Lines */}
                  <View style={[styles.gridLine, { top: '0%' }]} />
                  <View style={[styles.gridLine, { top: '20%' }]} />
                  <View style={[styles.gridLine, { top: '40%' }]} />
                  <View style={[styles.gridLine, { top: '60%' }]} />
                  <View style={[styles.gridLine, { top: '80%' }]} />
                  <View style={[styles.gridLine, { top: '100%' }]} />

                  {/* Bars */}
                  {[
                    { day: 'Mon', height: '62%' },
                    { day: 'Tue', height: '75%' },
                    { day: 'Wed', height: '67%' },
                    { day: 'Thu', height: '88%' },
                    { day: 'Fri', height: '70%' },
                    { day: 'Sat', height: '80%' },
                    { day: 'Sun', height: '90%' },
                  ].map((item, index) => (
                    <View key={index} style={styles.chartCol}>
                      <View style={styles.chartBarBackground}>
                        <LinearGradient 
                          colors={['#b892ff', '#6e41c2']}
                          style={[styles.chartBarFill, { height: item.height }]} 
                          start={{ x: 0, y: 0 }}
                          end={{ x: 0, y: 1 }}
                        />
                      </View>
                      <Text style={styles.chartDay}>{item.day}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>

            {/* Premium Streak Card */}
            <View style={[styles.sectionCard, styles.streakCard]}>
              <View style={styles.streakIconRing}>
                <Ionicons name="flame-outline" size={26} color="#b892ff" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.streakTitle}>14-Day Streak!</Text>
                <Text style={styles.streakSubtitle}>Keep logging daily to maintain your streak</Text>
              </View>
            </View>

            {/* Bottom Padding for scroll space */}
            <View style={{ height: 100 }} />
          </ScrollView>

          {/* Upgraded Bottom Navigation */}
          <View style={styles.bottomNavWrapper}>
            <LinearGradient colors={['transparent', 'rgba(3,10,49,0.9)', '#030A31']} style={styles.bottomNavGradient} pointerEvents="none" />
            <View style={styles.bottomNav}>
              <TouchableOpacity style={styles.navItem} activeOpacity={0.8}>
                <Ionicons name="home-outline" size={24} color="#b892ff" />
                <Text style={[styles.navText, { color: '#b892ff' }]}>Home</Text>
                <View style={styles.activeDot} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.navItem} activeOpacity={0.8}>
                <Ionicons name="moon-outline" size={24} color="#6c7094" />
                <Text style={styles.navText}>Sleep</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.navItem} activeOpacity={0.8}>
                <MaterialCommunityIcons name="brain" size={24} color="#6c7094" />
                <Text style={styles.navText}>Brain</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.navItem} activeOpacity={0.8}>
                <Ionicons name="stats-chart" size={24} color="#6c7094" />
                <Text style={styles.navText}>Insights</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.navItem} activeOpacity={0.8}>
                <Ionicons name="person-outline" size={24} color="#6c7094" />
                <Text style={styles.navText}>Profile</Text>
              </TouchableOpacity>
            </View>
          </View>

        </View>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safeAreaTop: { flex: 0, backgroundColor: '#030827' },
  safeAreaBottom: { flex: 1, backgroundColor: '#030A31' },
  container: { flex: 1, backgroundColor: '#030A31' },
  absoluteBackground: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  scrollView: { flex: 1, paddingHorizontal: 20 },
  
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 40, marginBottom: 30 },
  headerTextContainer: { paddingLeft: 8 },
  greeting: { color: '#8c91b5', fontSize: 16, marginBottom: 6, fontWeight: '500', letterSpacing: 0.5 },
  name: { color: '#ffffff', fontSize: 30, fontWeight: '800', letterSpacing: 0.5 },
  notificationButton: { width: 44, height: 44, borderRadius: 14, borderWidth: 1, borderColor: '#1f254f', alignItems: 'center', justifyContent: 'center', backgroundColor: '#161b3d' },
  
  scoreCard: { borderRadius: 20, padding: 24, marginBottom: 24, borderWidth: 1, borderColor: '#1f254f', backgroundColor: '#161b3d' },
  scoreContent: { flexDirection: 'row', alignItems: 'center', position: 'relative' },
  scoreRingOuter: { width: 90, height: 90, borderRadius: 45, backgroundColor: 'rgba(138, 82, 243, 0.15)', alignItems: 'center', justifyContent: 'center', marginRight: 20 },
  svgWrapper: { position: 'absolute', top: 5, left: 5 },
  scoreTextAbsolute: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  scoreValue: { color: '#ffffff', fontSize: 28, fontWeight: '900', textAlign: 'center' },
  scoreLabel: { color: '#8c91b5', fontSize: 11, fontWeight: '600', textTransform: 'uppercase', marginTop: -2, textAlign: 'center' },
  scoreTextContainer: { flex: 1, zIndex: 2 },
  scoreTitle: { color: '#8c91b5', fontSize: 11, fontWeight: '800', letterSpacing: 1, marginBottom: 12 },
  riskBadge: { alignSelf: 'flex-start', backgroundColor: 'rgba(138, 82, 243, 0.1)', borderWidth: 1, borderColor: '#8a52f3', borderRadius: 16, paddingHorizontal: 12, paddingVertical: 4, marginBottom: 14 },
  riskBadgeText: { color: '#b892ff', fontSize: 12, fontWeight: '600' },
  updateText: { color: '#6c7094', fontSize: 12, fontWeight: '500' },
  brainGraphicContainer: { position: 'absolute', right: -10, top: 0, bottom: 0, justifyContent: 'center', zIndex: 1, opacity: 0.8 },
  sparkle: { position: 'absolute' },

  gridContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 24 },
  gridCard: { width: '48%', flexDirection: 'row', alignItems: 'center', backgroundColor: '#161b3d', borderRadius: 16, paddingVertical: 20, paddingHorizontal: 16, borderWidth: 1, borderColor: '#1f254f', marginBottom: 16 },
  gridIcon: { marginRight: 16 },
  gridText: { color: '#ffffff', fontSize: 16, fontWeight: '600', letterSpacing: 0.3 },

  sectionCard: { backgroundColor: '#161b3d', borderRadius: 20, padding: 24, marginBottom: 24, borderWidth: 1, borderColor: '#1f254f' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30 },
  sectionTitle: { color: '#ffffff', fontSize: 18, fontWeight: '800' },
  trendBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'transparent', borderRadius: 16, paddingHorizontal: 12, paddingVertical: 4, borderWidth: 1, borderColor: '#1f254f' },
  trendBadgeText: { color: '#b892ff', fontSize: 12, fontWeight: '600' },
  
  chartWrapper: { flexDirection: 'row', height: 160 },
  yAxis: { justifyContent: 'space-between', paddingRight: 12, height: '100%', paddingBottom: 24 },
  yAxisText: { color: '#6c7094', fontSize: 11, fontWeight: '500' },
  chartArea: { flex: 1, flexDirection: 'row', justifyContent: 'space-between', position: 'relative' },
  gridLine: { position: 'absolute', width: '100%', height: 1, borderTopWidth: 1, borderStyle: 'dashed', borderColor: '#1f254f', zIndex: 0 },
  chartCol: { alignItems: 'center', flex: 1, zIndex: 1, justifyContent: 'flex-end' },
  chartBarBackground: { width: 28, height: '100%', justifyContent: 'flex-end', paddingBottom: 28 },
  chartBarFill: { width: '100%', borderRadius: 4 },
  chartDay: { color: '#6c7094', fontSize: 11, position: 'absolute', bottom: 0, fontWeight: '500' },

  streakCard: { flexDirection: 'row', alignItems: 'center', paddingVertical: 24 },
  streakIconRing: { width: 56, height: 56, borderRadius: 28, borderWidth: 2, borderColor: '#8a52f3', alignItems: 'center', justifyContent: 'center', marginRight: 20 },
  streakTitle: { color: '#ffffff', fontSize: 20, fontWeight: '800', marginBottom: 6 },
  streakSubtitle: { color: '#8c91b5', fontSize: 13, lineHeight: 20, paddingRight: 10, fontWeight: '500' },

  bottomNavWrapper: { position: 'absolute', bottom: 0, left: 0, right: 0 },
  bottomNavGradient: { position: 'absolute', top: -50, left: 0, right: 0, height: 50 },
  bottomNav: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', backgroundColor: '#030A31', paddingVertical: 10, borderTopWidth: 1, borderTopColor: '#1f254f' },
  navItem: { alignItems: 'center', justifyContent: 'center', width: 60 },
  navText: { color: '#6c7094', fontSize: 11, marginTop: 6, fontWeight: '600' },
  activeDot: { width: 4, height: 4, borderRadius: 2, backgroundColor: '#b892ff', position: 'absolute', bottom: -12 }
});
