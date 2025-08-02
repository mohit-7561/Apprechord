import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Typography, Layout } from '../../constants';
import { Ionicons } from '@expo/vector-icons';

export default function BookingScreen() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    eventName: '',
    eventType: '',
    date: '',
    startTime: '',
    endTime: '',
    venue: '',
    budget: '',
    requirements: '',
  });
  
  const eventTypes = [
    'Concert',
    'Private Party',
    'Corporate Event',
    'Wedding',
    'Festival',
    'Club Performance',
    'Other',
  ];
  
  const handleChange = (field, value) => {
    setFormData({
      ...formData,
      [field]: value,
    });
  };
  
  const handleSubmit = () => {
    // In a real app, this would send the booking request to the backend
    Alert.alert(
      'Booking Request Sent',
      'Your booking request has been sent to the artist. You will be notified once they respond.',
      [
        {
          text: 'OK',
          onPress: () => router.push('/dashboard'),
        },
      ]
    );
  };
  
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color={Colors.text.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Book Artist</Text>
        <View style={{ width: 40 }} />
      </View>
      
      <ScrollView style={styles.content}>
        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Event Details</Text>
          
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Event Name*</Text>
            <TextInput
              style={styles.input}
              value={formData.eventName}
              onChangeText={(text) => handleChange('eventName', text)}
              placeholder="Enter event name"
              placeholderTextColor={Colors.text.secondary}
            />
          </View>
          
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Event Type*</Text>
            <View style={styles.eventTypeContainer}>
              {eventTypes.map((type) => (
                <TouchableOpacity
                  key={type}
                  style={[
                    styles.eventTypeOption,
                    formData.eventType === type && styles.selectedEventType,
                  ]}
                  onPress={() => handleChange('eventType', type)}
                >
                  <Text
                    style={[
                      styles.eventTypeText,
                      formData.eventType === type && styles.selectedEventTypeText,
                    ]}
                  >
                    {type}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Event Date*</Text>
            <TextInput
              style={styles.input}
              value={formData.date}
              onChangeText={(text) => handleChange('date', text)}
              placeholder="DD/MM/YYYY"
              placeholderTextColor={Colors.text.secondary}
            />
          </View>
          
          <View style={styles.timeContainer}>
            <View style={[styles.inputGroup, { flex: 1, marginRight: Layout.spacing.md }]}>
              <Text style={styles.label}>Start Time*</Text>
              <TextInput
                style={styles.input}
                value={formData.startTime}
                onChangeText={(text) => handleChange('startTime', text)}
                placeholder="HH:MM"
                placeholderTextColor={Colors.text.secondary}
              />
            </View>
            
            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.label}>End Time*</Text>
              <TextInput
                style={styles.input}
                value={formData.endTime}
                onChangeText={(text) => handleChange('endTime', text)}
                placeholder="HH:MM"
                placeholderTextColor={Colors.text.secondary}
              />
            </View>
          </View>
          
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Venue/Location*</Text>
            <TextInput
              style={styles.input}
              value={formData.venue}
              onChangeText={(text) => handleChange('venue', text)}
              placeholder="Enter venue address"
              placeholderTextColor={Colors.text.secondary}
            />
          </View>
          
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Budget (₹)*</Text>
            <TextInput
              style={styles.input}
              value={formData.budget}
              onChangeText={(text) => handleChange('budget', text)}
              placeholder="Enter your budget"
              placeholderTextColor={Colors.text.secondary}
              keyboardType="numeric"
            />
          </View>
          
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Requirements & Notes</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={formData.requirements}
              onChangeText={(text) => handleChange('requirements', text)}
              placeholder="Any specific requirements or notes for the artist"
              placeholderTextColor={Colors.text.secondary}
              multiline
              numberOfLines={5}
              textAlignVertical="top"
            />
          </View>
        </View>
      </ScrollView>
      
      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.submitButton}
          onPress={handleSubmit}
        >
          <Text style={styles.submitButtonText}>Submit Request</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.light,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Layout.spacing.lg,
    paddingVertical: Layout.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.text.primary,
  },
  content: {
    flex: 1,
    padding: Layout.spacing.lg,
  },
  formSection: {
    marginBottom: Layout.spacing.lg,
  },
  sectionTitle: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.semiBold,
    color: Colors.text.primary,
    marginBottom: Layout.spacing.md,
  },
  inputGroup: {
    marginBottom: Layout.spacing.md,
  },
  label: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.medium,
    color: Colors.text.primary,
    marginBottom: Layout.spacing.xs,
  },
  input: {
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: Layout.borderRadius.medium,
    paddingHorizontal: Layout.spacing.md,
    paddingVertical: Layout.spacing.sm,
    fontSize: Typography.fontSize.md,
    color: Colors.text.primary,
  },
  textArea: {
    height: 120,
    paddingTop: Layout.spacing.sm,
  },
  eventTypeContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  eventTypeOption: {
    paddingHorizontal: Layout.spacing.md,
    paddingVertical: Layout.spacing.sm,
    borderRadius: Layout.borderRadius.pill,
    backgroundColor: '#F5F5F5',
    marginRight: Layout.spacing.sm,
    marginBottom: Layout.spacing.sm,
  },
  selectedEventType: {
    backgroundColor: Colors.primary,
  },
  eventTypeText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
  },
  selectedEventTypeText: {
    color: Colors.text.light,
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  footer: {
    padding: Layout.spacing.lg,
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
  },
  submitButton: {
    backgroundColor: Colors.primary,
    paddingVertical: Layout.spacing.md,
    borderRadius: Layout.borderRadius.medium,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitButtonText: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.medium,
    color: Colors.text.light,
  },
}); 