import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Switch,
  Image,
} from 'react-native';
import { Colors, Typography, Layout } from '../../constants';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

type PostType = 'gig' | 'collaboration';

export default function PostScreen() {
  const [postType, setPostType] = useState<PostType>('gig');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [location, setLocation] = useState('');
  const [budget, setBudget] = useState('');
  const [isPaid, setIsPaid] = useState(true);
  const router = useRouter();

  const handleSubmit = () => {
    // In a real app, this would validate and submit the post
    // For now, we'll just navigate back to the dashboard
    router.back();
  };

  // Function to automatically format date input
  const formatDateInput = (text: string) => {
    // Remove all non-digit characters
    const cleaned = text.replace(/\D/g, '');
    
    // Limit to 8 digits (DDMMYYYY)
    const limited = cleaned.slice(0, 8);
    
    // Format the date with automatic slashes
    let formatted = '';
    if (limited.length >= 1) {
      formatted += limited.slice(0, 2);
    }
    if (limited.length >= 3) {
      formatted += '/' + limited.slice(2, 4);
    }
    if (limited.length >= 5) {
      formatted += '/' + limited.slice(4, 8);
    }
    
    return formatted;
  };

  const handleDateChange = (text: string) => {
    const formatted = formatDateInput(text);
    setDate(formatted);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="close" size={24} color={Colors.text.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Create New Post</Text>
        <TouchableOpacity onPress={handleSubmit}>
          <Text style={styles.postButton}>Post</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.postTypeContainer}>
          <TouchableOpacity
            style={[
              styles.postTypeButton,
              postType === 'gig' && styles.activePostTypeButton,
            ]}
            onPress={() => setPostType('gig')}
          >
            <Ionicons
              name="musical-notes"
              size={20}
              color={postType === 'gig' ? '#0047AB' : Colors.text.primary}
            />
            <Text
              style={[
                styles.postTypeText,
                postType === 'gig' && styles.activePostTypeText,
              ]}
            >
              Gig
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.postTypeButton,
              postType === 'collaboration' && styles.activePostTypeButton,
            ]}
            onPress={() => setPostType('collaboration')}
          >
            <Ionicons
              name="people"
              size={20}
                              color={
                  postType === 'collaboration'
                    ? '#0047AB'
                    : Colors.text.primary
                }
            />
            <Text
              style={[
                styles.postTypeText,
                postType === 'collaboration' && styles.activePostTypeText,
              ]}
            >
              Collaboration
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>
            {postType === 'gig' ? 'Gig Details' : 'Collaboration Details'}
          </Text>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Title</Text>
            <TextInput
              style={styles.input}
              value={title}
              onChangeText={setTitle}
              placeholder={
                postType === 'gig'
                  ? 'e.g. Guitarist needed for wedding'
                  : 'e.g. Looking for a vocalist for recording'
              }
              placeholderTextColor={Colors.text.secondary}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Description</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={description}
              onChangeText={setDescription}
              placeholder="Describe your requirements in detail"
              placeholderTextColor={Colors.text.secondary}
              multiline
              numberOfLines={4}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>
              {postType === 'gig' ? 'Event Date' : 'Start Date'}
            </Text>
            <TextInput
              style={styles.input}
              value={date}
              onChangeText={handleDateChange}
              placeholder="DD/MM/YYYY"
              placeholderTextColor={Colors.text.secondary}
              keyboardType="numeric"
              maxLength={10}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Location</Text>
            <TextInput
              style={styles.input}
              value={location}
              onChangeText={setLocation}
              placeholder="City or Online"
              placeholderTextColor={Colors.text.secondary}
            />
          </View>

          <View style={styles.switchContainer}>
            <Text style={styles.label}>Is this a paid opportunity?</Text>
            <Switch
              value={isPaid}
              onValueChange={setIsPaid}
              trackColor={{ false: '#DDDDDD', true: 'rgba(0, 71, 171, 0.5)' }}
              thumbColor={isPaid ? '#0047AB' : '#f4f3f4'}
            />
          </View>

          {isPaid && (
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Budget/Rate</Text>
              <TextInput
                style={styles.input}
                value={budget}
                onChangeText={setBudget}
                placeholder="e.g. ₹5000 or ₹1000/hr"
                placeholderTextColor={Colors.text.secondary}
                keyboardType="numeric"
              />
            </View>
          )}
        </View>

        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Add Media</Text>
          <TouchableOpacity style={styles.uploadButton}>
            <Ionicons name="image" size={24} color="#0047AB" />
            <Text style={styles.uploadButtonText}>Upload Images</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>Create Post</Text>
        </TouchableOpacity>
      </ScrollView>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Layout.spacing.lg,
    paddingVertical: Layout.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 71, 171, 0.25)',
  },
  headerTitle: {
    fontSize: Typography.fontSize.lg,
    fontWeight: '600',
    color: Colors.text.primary,
  },
  postButton: {
    color: '#0047AB',
    fontSize: Typography.fontSize.md,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    padding: Layout.spacing.lg,
  },
  postTypeContainer: {
    flexDirection: 'row',
    marginBottom: Layout.spacing.lg,
  },
  postTypeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Layout.spacing.sm,
    paddingHorizontal: Layout.spacing.md,
    borderRadius: Layout.borderRadius.pill,
    backgroundColor: 'rgba(20, 20, 20, 0.95)',
    marginRight: Layout.spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(0, 71, 171, 0.15)',
  },
  activePostTypeButton: {
    backgroundColor: 'rgba(0, 71, 171, 0.1)',
    borderColor: '#0047AB',
  },
  postTypeText: {
    marginLeft: Layout.spacing.xs,
    fontSize: Typography.fontSize.sm,
    color: Colors.text.primary,
  },
  activePostTypeText: {
    color: '#0047AB',
    fontWeight: '500',
  },
  formSection: {
    marginBottom: Layout.spacing.xl,
  },
  sectionTitle: {
    fontSize: Typography.fontSize.lg,
    fontWeight: '600',
    color: Colors.text.primary,
    marginBottom: Layout.spacing.md,
  },
  inputContainer: {
    marginBottom: Layout.spacing.md,
  },
  label: {
    fontSize: Typography.fontSize.sm,
    fontWeight: '500',
    color: Colors.text.primary,
    marginBottom: Layout.spacing.xs,
  },
  input: {
    borderWidth: 1,
    borderColor: 'rgba(0, 71, 171, 0.25)',
    borderRadius: Layout.borderRadius.small,
    padding: Layout.spacing.md,
    fontSize: Typography.fontSize.md,
    color: Colors.text.primary,
    backgroundColor: 'rgba(20, 20, 20, 0.95)',
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Layout.spacing.md,
  },
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0, 71, 171, 0.5)',
    borderStyle: 'dashed',
    borderRadius: Layout.borderRadius.medium,
    padding: Layout.spacing.lg,
  },
  uploadButtonText: {
    marginLeft: Layout.spacing.sm,
    color: '#0047AB',
    fontSize: Typography.fontSize.md,
  },
  submitButton: {
    backgroundColor: '#0047AB',
    paddingVertical: Layout.spacing.md,
    borderRadius: Layout.borderRadius.medium,
    alignItems: 'center',
    marginTop: Layout.spacing.md,
    marginBottom: Layout.spacing.xxl,
  },
  submitButtonText: {
    color: Colors.text.dark, // Dark text for better visibility on green background
    fontSize: Typography.fontSize.md,
    fontWeight: '600',
  },
}); 