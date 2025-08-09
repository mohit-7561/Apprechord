import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView, TextInput, KeyboardAvoidingView, Platform, Dimensions } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Colors, Typography, Layout } from '../../constants';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn, FadeInDown, FadeInUp, interpolate, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';

// Define field types
interface Field {
  field: string;
  label: string;
  placeholder: string;
  icon: string;
  value: string;
  setter: (value: string) => void;
  keyboardType?: 'default' | 'email-address' | 'numeric';
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  isPassword?: boolean;
  isTextArea?: boolean;
}

// Update the Step interface
interface Step {
  field: string;
  label: string;
  fields?: Field[];
  placeholder?: string;
  icon?: string;
  value?: string;
  setter?: (value: string) => void;
  keyboardType?: 'default' | 'email-address' | 'numeric';
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  isTextArea?: boolean;
}

// Use a light blue-gray placeholder color instead of light brown
const placeholderColor = '#A0B2C6';

export default function SignupDetailsScreen() {
  const { userType } = useLocalSearchParams<{ userType: string }>();
  const router = useRouter();
  
  // Common fields for all user types
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  
  // Solo artist specific fields
  const [age, setAge] = useState('');
  const [bio, setBio] = useState('');
  const [skills, setSkills] = useState('');
  const [genre, setGenre] = useState('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [customSkills, setCustomSkills] = useState('');
  
  // Group artist specific fields
  const [groupName, setGroupName] = useState('');
  const [memberEmails, setMemberEmails] = useState('');
  
  // Non-artist specific fields
  const [venueType, setVenueType] = useState('');
  const [budgetRange, setBudgetRange] = useState('');
  const [customBudgetAmount, setCustomBudgetAmount] = useState('');
  const [customVenueType, setCustomVenueType] = useState('');
  
  // Add a new state for confirm password
  const [confirmPassword, setConfirmPassword] = useState('');
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
  
  // Add these state variables at the top with other state declarations
  const [venueName, setVenueName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [eventTypes, setEventTypes] = useState<string[]>([]);
  const [audienceInfo, setAudienceInfo] = useState('');
  const [venuePhotos, setVenuePhotos] = useState<string[]>([]);
  
  // Step management for solo artist flow
  const [currentStep, setCurrentStep] = useState(0);
  const soloSteps: Step[] = [
    { 
      field: 'basic_info', 
      label: 'Basic Information', 
      fields: [
        { field: 'name', label: 'Full Name', placeholder: 'Your full name', icon: 'person-outline', value: name, setter: setName },
        { field: 'email', label: 'Email', placeholder: 'Your email address', icon: 'mail-outline', value: email, setter: setEmail, keyboardType: 'email-address', autoCapitalize: 'none' },
        { field: 'password', label: 'Password', placeholder: 'Create a password', icon: 'lock-closed-outline', value: password, setter: setPassword, isPassword: true },
        { field: 'confirmPassword', label: 'Confirm Password', placeholder: 'Confirm your password', icon: 'lock-closed-outline', value: confirmPassword, setter: setConfirmPassword, isPassword: true },
      ]
    },
    { field: 'age', label: 'Age', placeholder: 'Your age', icon: 'calendar-outline', value: age, setter: setAge, keyboardType: 'numeric' },
    { field: 'skills', label: 'Skills', placeholder: 'e.g. Guitar, Vocals, Production', icon: 'musical-notes-outline', value: skills, setter: setSkills },
    { field: 'genre', label: 'Genre', placeholder: 'e.g. Rock, Pop, Hip-hop', icon: 'radio-outline', value: genre, setter: setGenre },
    { field: 'bio', label: 'Bio', placeholder: 'Tell us about yourself, your experience, and musical journey', value: bio, setter: setBio, isTextArea: true },
  ];

  // Step management for group artist flow
  const [groupCurrentStep, setGroupCurrentStep] = useState(0);
  const groupSteps: Step[] = [
    { 
      field: 'basic_info', 
      label: 'Basic Information', 
      fields: [
        { field: 'name', label: 'Full Name', placeholder: 'Your full name', icon: 'person-outline', value: name, setter: setName },
        { field: 'email', label: 'Email', placeholder: 'Your email address', icon: 'mail-outline', value: email, setter: setEmail, keyboardType: 'email-address', autoCapitalize: 'none' },
        { field: 'password', label: 'Password', placeholder: 'Create a password', icon: 'lock-closed-outline', value: password, setter: setPassword, isPassword: true },
        { field: 'confirmPassword', label: 'Confirm Password', placeholder: 'Confirm your password', icon: 'lock-closed-outline', value: confirmPassword, setter: setConfirmPassword, isPassword: true },
      ]
    },
    { field: 'group_name', label: 'Group/Band Name', placeholder: 'Your group or band name', icon: 'musical-notes-outline', value: groupName, setter: setGroupName },
    { field: 'member_emails', label: 'Member Emails', placeholder: 'Enter email addresses separated by commas', value: memberEmails, setter: setMemberEmails, isTextArea: true },
    { field: 'genre', label: 'Genre', placeholder: 'e.g. Rock, Pop, Hip-hop', icon: 'radio-outline', value: genre, setter: setGenre },
    { field: 'bio', label: 'Bio', placeholder: 'Tell us about your group, your music style and achievements', value: bio, setter: setBio, isTextArea: true },
  ];
  
  const handleSignup = () => {
    // Check if passwords match
    if (password !== confirmPassword) {
      // In a real app, you would show an error message
      alert('Passwords do not match');
      return;
    }
    
    // In a real app, this would validate inputs and make API calls
    // For now, we'll just navigate to the next screen
    router.replace('/dashboard');
  };

  const nextStep = () => {
    if (userType === 'solo') {
      if (currentStep < soloSteps.length - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        handleSignup();
      }
    } else if (userType === 'group') {
      if (groupCurrentStep < groupSteps.length - 1) {
        setGroupCurrentStep(groupCurrentStep + 1);
      } else {
        handleSignup();
      }
    }
  };

  const prevStep = () => {
    if (userType === 'solo') {
      if (currentStep > 0) {
        setCurrentStep(currentStep - 1);
      } else {
        router.back();
      }
    } else if (userType === 'group') {
      if (groupCurrentStep > 0) {
        setGroupCurrentStep(groupCurrentStep - 1);
      } else {
        router.back();
      }
    } else {
      router.back();
    }
  };

  // Get the appropriate color based on user type
  const getUserTypeColor = () => {
    switch(userType) {
      case 'solo': return '#0047AB'; // Cobalt blue
      case 'group': return '#4169E1'; // Royal blue
      case 'non-artist': return '#0047AB'; // Cobalt blue
      default: return '#0047AB'; // Cobalt blue
    }
  };

  // Get the appropriate icon based on user type
  const getUserTypeIcon = () => {
    switch(userType) {
      case 'solo': return 'person';
      case 'group': return 'people';
      case 'non-artist': return 'business';
      default: return 'person';
    }
  };
  
  // Define age range options
  const ageRanges = [
    { label: 'Below 10', value: 'below_10' },
    { label: '10-15', value: '10-15' },
    { label: '15-20', value: '15-20' },
    { label: '21-25', value: '21-25' },
    { label: '26-30', value: '26-30' },
    { label: 'Above 30', value: 'above_30' },
  ];

  // Define skills options
  const skillOptions = [
    { label: 'Vocals', value: 'vocals', icon: 'mic-outline' },
    { label: 'Guitar', value: 'guitar', icon: 'musical-note-outline' },
    { label: 'Bass', value: 'bass', icon: 'musical-notes-outline' },
    { label: 'Drums', value: 'drums', icon: 'radio-outline' },
    { label: 'Piano/Keyboard', value: 'keyboard', icon: 'musical-note-outline' },
    { label: 'Production', value: 'production', icon: 'options-outline' },
    { label: 'Songwriting', value: 'songwriting', icon: 'create-outline' },
    { label: 'DJ', value: 'dj', icon: 'disc-outline' },
    { label: 'Other', value: 'other', icon: 'add-outline' },
  ];

  // Define genre options
  const genreOptions = [
    { label: 'Rock', value: 'rock', icon: 'musical-note-outline' },
    { label: 'Pop', value: 'pop', icon: 'musical-note-outline' },
    { label: 'Hip-hop', value: 'hiphop', icon: 'musical-note-outline' },
    { label: 'R&B', value: 'rnb', icon: 'musical-note-outline' },
    { label: 'Jazz', value: 'jazz', icon: 'musical-note-outline' },
    { label: 'Electronic', value: 'electronic', icon: 'musical-note-outline' },
    { label: 'Classical', value: 'classical', icon: 'musical-note-outline' },
    { label: 'Country', value: 'country', icon: 'musical-note-outline' },
    { label: 'Folk', value: 'folk', icon: 'musical-note-outline' },
    { label: 'Other', value: 'other', icon: 'add-outline' },
  ];

  // Define event type options
  const eventTypeOptions = [
    { label: 'Live Music', value: 'live_music', icon: 'musical-notes-outline' },
    { label: 'Corporate Event', value: 'corporate', icon: 'business-outline' },
    { label: 'Wedding', value: 'wedding', icon: 'heart-outline' },
    { label: 'Private Party', value: 'private_party', icon: 'people-outline' },
    { label: 'Festival', value: 'festival', icon: 'flag-outline' },
    { label: 'Club Night', value: 'club_night', icon: 'moon-outline' },
    { label: 'Restaurant/Bar', value: 'restaurant_bar', icon: 'wine-outline' },
    { label: 'Other', value: 'other', icon: 'add-outline' },
  ];

  // Function to toggle skill selection
  const toggleSkill = (value: string) => {
    if (selectedSkills.includes(value)) {
      setSelectedSkills(selectedSkills.filter(skill => skill !== value));
      if (value === 'other') {
        setCustomSkills('');
      }
    } else {
      setSelectedSkills([...selectedSkills, value]);
    }
    // Update the skills string for compatibility with existing code
    const otherSkills = selectedSkills.filter(s => s !== 'other');
    const finalSkills = [...otherSkills, customSkills].filter(Boolean);
    setSkills(finalSkills.join(', '));
  };

  // Function to toggle genre selection
  const toggleGenre = (value: string) => {
    if (selectedGenres.includes(value)) {
      setSelectedGenres(selectedGenres.filter(genre => genre !== value));
    } else {
      setSelectedGenres([...selectedGenres, value]);
    }
    // Update the genre string for compatibility with existing code
    setGenre(selectedGenres.join(', '));
  };

  // Render solo artist fields
  const renderSoloArtistFields = () => {
    const currentField = soloSteps[currentStep];
    
    if (currentStep === 0) {
      // First screen with all fields
      return (
        <Animated.View entering={FadeInUp.duration(400)} key={`step-${currentStep}`} style={styles.stepContainer}>
          {currentField.fields?.map((field, index) => (
            <View key={`field-${index}`} style={styles.inputContainer}>
              <Text style={styles.label}>{field.label}</Text>
              <View style={[styles.inputWrapper, field.isTextArea && styles.textAreaWrapper]}>
                <TextInput
                  style={[styles.input, field.isTextArea && styles.textArea]}
                  value={field.value}
                  onChangeText={field.setter}
                  placeholder={field.placeholder}
                  keyboardType={field.keyboardType as any || 'default'}
                  autoCapitalize={field.autoCapitalize as any || 'sentences'}
                  secureTextEntry={field.isPassword && (field.field === 'password' ? !passwordVisible : !confirmPasswordVisible)}
                  multiline={field.isTextArea}
                  numberOfLines={field.isTextArea ? 4 : 1}
                  placeholderTextColor={placeholderColor}
                />
                {field.isPassword ? (
                  <TouchableOpacity 
                    style={styles.inputIcon} 
                    onPress={() => {
                      if (field.field === 'password') {
                        setPasswordVisible(!passwordVisible);
                      } else {
                        setConfirmPasswordVisible(!confirmPasswordVisible);
                      }
                    }}
                  >
                    <Ionicons 
                      name={(field.field === 'password' ? passwordVisible : confirmPasswordVisible) ? "eye-off-outline" : "eye-outline"} 
                      size={20} 
                      color={placeholderColor} 
                    />
                  </TouchableOpacity>
                ) : field.icon && (
                  <Ionicons name={field.icon as any} size={20} color={placeholderColor} style={styles.inputIcon} />
                )}
              </View>
              {field.field === 'password' && (
                <Text style={styles.passwordHint}>
                  Password must be at least 8 characters
                </Text>
              )}
            </View>
          ))}
          
          <View style={styles.stepNavigation}>
            <TouchableOpacity 
              style={[styles.navButton, styles.prevButton]}
              onPress={prevStep}
            >
              <Ionicons name="arrow-back" size={20} color="#0047AB" />
              <Text style={[styles.navButtonText, {color: "#0047AB"}]}>Back</Text>
            </TouchableOpacity>
            
            <View style={styles.stepIndicator}>
              {soloSteps.map((_, index) => (
                <View 
                  key={`step-dot-${index}`}
                  style={[
                    styles.stepDot, 
                    index === currentStep && {backgroundColor: getUserTypeColor()}
                  ]} 
                />
              ))}
            </View>
            
            <TouchableOpacity 
              style={[styles.navButton, styles.nextButton, {backgroundColor: getUserTypeColor()}]}
              onPress={nextStep}
            >
              <Text style={styles.nextButtonText}>Next</Text>
              <Ionicons name="arrow-forward" size={20} color={Colors.text.light} />
            </TouchableOpacity>
          </View>
        </Animated.View>
      );
    } else if (currentStep === 1) {
      // Age selection screen
      return (
        <Animated.View entering={FadeInUp.duration(400)} key={`step-${currentStep}`} style={styles.stepContainer}>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Age Range</Text>
            <Text style={styles.optionsSubtitle}>Select your age range</Text>
            
            <View style={styles.ageOptionsList}>
              {ageRanges.map((range, index) => (
                <TouchableOpacity
                  key={`age-option-${index}`}
                  style={[
                    styles.ageOptionItem,
                    age === range.value && [styles.selectedOption, { borderColor: getUserTypeColor() }]
                  ]}
                  onPress={() => setAge(range.value)}
                >
                  <View 
                    style={[
                      styles.checkmark, 
                      { backgroundColor: age === range.value ? getUserTypeColor() : 'transparent' }
                    ]}
                  >
                    {age === range.value && (
                      <Ionicons name="checkmark" size={12} color="#FFFFFF" />
                    )}
                  </View>
                  <Text style={styles.optionText}>{range.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          
          <View style={styles.stepNavigation}>
            <TouchableOpacity 
              style={[styles.navButton, styles.prevButton]}
              onPress={prevStep}
            >
              <Ionicons name="arrow-back" size={20} color="#0047AB" />
              <Text style={[styles.navButtonText, {color: "#0047AB"}]}>Back</Text>
            </TouchableOpacity>
            
            <View style={styles.stepIndicator}>
              {soloSteps.map((_, index) => (
                <View 
                  key={`step-dot-${index}`}
                  style={[
                    styles.stepDot, 
                    index === currentStep && {backgroundColor: getUserTypeColor()}
                  ]} 
                />
              ))}
            </View>
            
            <TouchableOpacity 
              style={[
                styles.navButton, 
                styles.nextButton, 
                {backgroundColor: getUserTypeColor(), opacity: age ? 1 : 0.7}
              ]}
              onPress={nextStep}
              disabled={!age}
            >
              <Text style={styles.nextButtonText}>Next</Text>
              <Ionicons name="arrow-forward" size={20} color={Colors.text.light} />
            </TouchableOpacity>
          </View>
        </Animated.View>
      );
    } else if (currentStep === 2) {
      // Skills selection screen
      return (
        <Animated.View entering={FadeInUp.duration(400)} key={`step-${currentStep}`} style={[styles.stepContainer, { flex: 1 }]}>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Skills</Text>
            <Text style={styles.optionsSubtitle}>Select your musical skills (select all that apply)</Text>
            
            <View style={styles.skillsOptionsList}>
              {skillOptions.map((skill, index) => (
                <TouchableOpacity
                  key={`skill-option-${index}`}
                  style={[
                    styles.skillOptionItem,
                    selectedSkills.includes(skill.value) && [styles.selectedOption, { borderColor: getUserTypeColor() }]
                  ]}
                  onPress={() => toggleSkill(skill.value)}
                >
                  <View 
                    style={[
                      styles.checkmark, 
                      { backgroundColor: selectedSkills.includes(skill.value) ? getUserTypeColor() : 'transparent' }
                    ]}
                  >
                    {selectedSkills.includes(skill.value) && (
                      <Ionicons name="checkmark" size={12} color="#FFFFFF" />
                    )}
                  </View>
                  <Ionicons name={skill.icon as any} size={18} color={Colors.text.secondary} style={styles.skillIcon} />
                  <Text style={styles.optionText}>{skill.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
            
            {selectedSkills.includes('other') && (
              <View style={[styles.inputWrapper, { marginTop: Layout.spacing.md }]}>
                <TextInput
                  style={styles.input}
                  placeholder="Specify your other skills"
                  placeholderTextColor={placeholderColor}
                  value={customSkills}
                  onChangeText={(text) => {
                    setCustomSkills(text);
                    // Update the skills string for compatibility with existing code
                    const otherSkills = selectedSkills.filter(s => s !== 'other');
                    const finalSkills = [...otherSkills, text].filter(Boolean);
                    setSkills(finalSkills.join(', '));
                  }}
                />
              </View>
            )}
          </View>
          
          <View style={styles.stepNavigation}>
            <TouchableOpacity 
              style={[styles.navButton, styles.prevButton]}
              onPress={prevStep}
            >
              <Ionicons name="arrow-back" size={20} color="#0047AB" />
              <Text style={[styles.navButtonText, {color: "#0047AB"}]}>Back</Text>
            </TouchableOpacity>
            
            <View style={styles.stepIndicator}>
              {soloSteps.map((_, index) => (
                <View 
                  key={`step-dot-${index}`}
                  style={[
                    styles.stepDot, 
                    index === currentStep && {backgroundColor: getUserTypeColor()}
                  ]} 
                />
              ))}
            </View>
            
            <TouchableOpacity 
              style={[
                styles.navButton, 
                styles.nextButton, 
                {backgroundColor: getUserTypeColor(), opacity: selectedSkills.length > 0 ? 1 : 0.7}
              ]}
              onPress={nextStep}
              disabled={selectedSkills.length === 0}
            >
              <Text style={styles.nextButtonText}>Next</Text>
              <Ionicons name="arrow-forward" size={20} color={Colors.text.light} />
            </TouchableOpacity>
          </View>
        </Animated.View>
      );
    } else if (currentStep === 3) {
      // Genre selection screen
      return (
        <Animated.View entering={FadeInUp.duration(400)} key={`step-${currentStep}`} style={styles.stepContainer}>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Genre</Text>
            <Text style={styles.optionsSubtitle}>Select your preferred music genres (select all that apply)</Text>
            
            <View style={styles.genreOptionsList}>
              {genreOptions.map((genreOption, index) => (
                <TouchableOpacity
                  key={`genre-option-${index}`}
                  style={[
                    styles.genreOptionItem,
                    selectedGenres.includes(genreOption.value) && [styles.selectedOption, { borderColor: getUserTypeColor() }]
                  ]}
                  onPress={() => toggleGenre(genreOption.value)}
                >
                  <View 
                    style={[
                      styles.checkmark, 
                      { backgroundColor: selectedGenres.includes(genreOption.value) ? getUserTypeColor() : 'transparent' }
                    ]}
                  >
                    {selectedGenres.includes(genreOption.value) && (
                      <Ionicons name="checkmark" size={12} color="#FFFFFF" />
                    )}
                  </View>
                  <Ionicons name={genreOption.icon as any} size={18} color={Colors.text.secondary} style={styles.genreIcon} />
                  <Text style={styles.optionText}>{genreOption.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
            
            {selectedGenres.includes('other') && (
              <View style={[styles.inputWrapper, { marginTop: Layout.spacing.md }]}>
                <TextInput
                  style={styles.input}
                  placeholder="Specify your other genres"
                  placeholderTextColor={placeholderColor}
                  onChangeText={(text) => {
                    // Add the custom genre to the genre string
                    const otherGenres = selectedGenres.filter(g => g !== 'other');
                    setGenre([...otherGenres, text].join(', '));
                  }}
                />
              </View>
            )}
          </View>
          
          <View style={styles.stepNavigation}>
            <TouchableOpacity 
              style={[styles.navButton, styles.prevButton]}
              onPress={prevStep}
            >
              <Ionicons name="arrow-back" size={20} color="#0047AB" />
              <Text style={[styles.navButtonText, {color: "#0047AB"}]}>Back</Text>
            </TouchableOpacity>
            
            <View style={styles.stepIndicator}>
              {soloSteps.map((_, index) => (
                <View 
                  key={`step-dot-${index}`}
                  style={[
                    styles.stepDot, 
                    index === currentStep && {backgroundColor: getUserTypeColor()}
                  ]} 
                />
              ))}
            </View>
            
            <TouchableOpacity 
              style={[
                styles.navButton, 
                styles.nextButton, 
                {backgroundColor: getUserTypeColor(), opacity: selectedGenres.length > 0 ? 1 : 0.7}
              ]}
              onPress={nextStep}
              disabled={selectedGenres.length === 0}
            >
              <Text style={styles.nextButtonText}>Next</Text>
              <Ionicons name="arrow-forward" size={20} color={Colors.text.light} />
            </TouchableOpacity>
          </View>
        </Animated.View>
      );
    } else {
      // Other screens with single fields (Bio)
      return (
        <Animated.View entering={FadeInUp.duration(400)} key={`step-${currentStep}`} style={styles.stepContainer}>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>{currentField.label}</Text>
            <View style={[styles.inputWrapper, currentField.isTextArea && styles.textAreaWrapper]}>
              <TextInput
                style={[styles.input, currentField.isTextArea && styles.textArea]}
                value={currentField.value}
                onChangeText={currentField.setter}
                placeholder={currentField.placeholder}
                keyboardType={currentField.keyboardType as any || 'default'}
                autoCapitalize={'sentences'}
                secureTextEntry={false}
                multiline={currentField.isTextArea}
                numberOfLines={currentField.isTextArea ? 4 : 1}
                placeholderTextColor={placeholderColor}
              />
              {currentField.icon && (
                <Ionicons name={currentField.icon as any} size={20} color={placeholderColor} style={styles.inputIcon} />
              )}
            </View>
          </View>
          
          <View style={styles.stepNavigation}>
            <TouchableOpacity 
              style={[styles.navButton, styles.prevButton]}
              onPress={prevStep}
            >
              <Ionicons name="arrow-back" size={20} color="#0047AB" />
              <Text style={[styles.navButtonText, {color: "#0047AB"}]}>Back</Text>
            </TouchableOpacity>
            
            <View style={styles.stepIndicator}>
              {soloSteps.map((_, index) => (
                <View 
                  key={`step-dot-${index}`}
                  style={[
                    styles.stepDot, 
                    index === currentStep && {backgroundColor: getUserTypeColor()}
                  ]} 
                />
              ))}
            </View>
          </View>

          {currentStep === soloSteps.length - 1 && (
            <View style={styles.buttonContainer}>
              <TouchableOpacity 
                style={[
                  styles.navButton, 
                  styles.nextButton, 
                  {backgroundColor: getUserTypeColor(), width: '100%', justifyContent: 'center'}
                ]}
                onPress={nextStep}
              >
                <Text style={styles.nextButtonText}>Create Account</Text>
                <Ionicons name="arrow-forward" size={20} color={Colors.text.light} />
              </TouchableOpacity>
            </View>
          )}
        </Animated.View>
      );
    }
  };
  
  // Render group artist fields
  const renderGroupArtistFields = () => {
    const currentField = groupSteps[groupCurrentStep];
    
    if (groupCurrentStep === 0) {
      // First screen with basic info fields
      return (
        <Animated.View entering={FadeInUp.duration(400)} key={`group-step-${groupCurrentStep}`} style={styles.stepContainer}>
          {currentField.fields?.map((field, index) => (
            <View key={`field-${index}`} style={styles.inputContainer}>
              <Text style={styles.label}>{field.label}</Text>
              <View style={[styles.inputWrapper, field.isTextArea && styles.textAreaWrapper]}>
                <TextInput
                  style={[styles.input, field.isTextArea && styles.textArea]}
                  value={field.value}
                  onChangeText={field.setter}
                  placeholder={field.placeholder}
                  keyboardType={field.keyboardType as any || 'default'}
                  autoCapitalize={field.autoCapitalize as any || 'sentences'}
                  secureTextEntry={field.isPassword && (field.field === 'password' ? !passwordVisible : !confirmPasswordVisible)}
                  multiline={field.isTextArea}
                  numberOfLines={field.isTextArea ? 4 : 1}
                  placeholderTextColor={placeholderColor}
                />
                {field.isPassword ? (
                  <TouchableOpacity 
                    style={styles.inputIcon} 
                    onPress={() => {
                      if (field.field === 'password') {
                        setPasswordVisible(!passwordVisible);
                      } else {
                        setConfirmPasswordVisible(!confirmPasswordVisible);
                      }
                    }}
                  >
                    <Ionicons 
                      name={(field.field === 'password' ? passwordVisible : confirmPasswordVisible) ? "eye-off-outline" : "eye-outline"} 
                      size={20} 
                      color={placeholderColor} 
                    />
                  </TouchableOpacity>
                ) : field.icon && (
                  <Ionicons name={field.icon as any} size={20} color={placeholderColor} style={styles.inputIcon} />
                )}
              </View>
              {field.field === 'password' && (
                <Text style={styles.passwordHint}>
                  Password must be at least 8 characters
                </Text>
              )}
            </View>
          ))}
          
          <View style={styles.stepNavigation}>
            <TouchableOpacity 
              style={[styles.navButton, styles.prevButton]}
              onPress={prevStep}
            >
              <Ionicons name="arrow-back" size={20} color={getUserTypeColor()} />
              <Text style={[styles.navButtonText, {color: getUserTypeColor()}]}>Back</Text>
            </TouchableOpacity>
            
            <View style={styles.stepIndicator}>
              {groupSteps.map((_, index) => (
                <View 
                  key={`step-dot-${index}`}
                  style={[
                    styles.stepDot, 
                    index === groupCurrentStep && {backgroundColor: getUserTypeColor()}
                  ]} 
                />
              ))}
            </View>
            
            <TouchableOpacity 
              style={[styles.navButton, styles.nextButton, {backgroundColor: getUserTypeColor()}]}
              onPress={nextStep}
            >
              <Text style={styles.nextButtonText}>Next</Text>
              <Ionicons name="arrow-forward" size={20} color={Colors.text.light} />
            </TouchableOpacity>
          </View>
        </Animated.View>
      );
    } else if (groupCurrentStep === 1) {
      // Group Name screen
      return (
        <Animated.View entering={FadeInUp.duration(400)} key={`group-step-${groupCurrentStep}`} style={styles.stepContainer}>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Group/Band Name</Text>
            <View style={[styles.inputWrapper, { marginTop: Layout.spacing.md }]}>
              <TextInput
                style={styles.input}
                value={groupName}
                onChangeText={setGroupName}
                placeholder="Your group or band name"
                placeholderTextColor={placeholderColor}
              />
              <Ionicons name="musical-notes-outline" size={20} color={placeholderColor} style={styles.inputIcon} />
            </View>
          </View>
          
          <View style={styles.stepNavigation}>
            <TouchableOpacity 
              style={[styles.navButton, styles.prevButton]}
              onPress={prevStep}
            >
              <Ionicons name="arrow-back" size={20} color={getUserTypeColor()} />
              <Text style={[styles.navButtonText, {color: getUserTypeColor()}]}>Back</Text>
            </TouchableOpacity>
            
            <View style={styles.stepIndicator}>
              {groupSteps.map((_, index) => (
                <View 
                  key={`step-dot-${index}`}
                  style={[
                    styles.stepDot, 
                    index === groupCurrentStep && {backgroundColor: getUserTypeColor()}
                  ]} 
                />
              ))}
            </View>
            
            <TouchableOpacity 
              style={[styles.navButton, styles.nextButton, {backgroundColor: getUserTypeColor()}]}
              onPress={nextStep}
            >
              <Text style={styles.nextButtonText}>Next</Text>
              <Ionicons name="arrow-forward" size={20} color={Colors.text.light} />
            </TouchableOpacity>
          </View>
        </Animated.View>
      );
    } else if (groupCurrentStep === 2) {
      // Member Emails screen
      return (
        <Animated.View entering={FadeInUp.duration(400)} key={`group-step-${groupCurrentStep}`} style={styles.stepContainer}>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Member Emails</Text>
            <View style={[styles.inputWrapper, { marginTop: Layout.spacing.md }]}>
              <TextInput
                style={styles.input}
                value={memberEmails}
                onChangeText={setMemberEmails}
                placeholder="Enter email addresses separated by commas"
                placeholderTextColor={placeholderColor}
                multiline
                numberOfLines={4}
              />
              <Ionicons name="mail-outline" size={20} color={placeholderColor} style={styles.inputIcon} />
            </View>
          </View>
          
          <View style={styles.stepNavigation}>
            <TouchableOpacity 
              style={[styles.navButton, styles.prevButton]}
              onPress={prevStep}
            >
              <Ionicons name="arrow-back" size={20} color={getUserTypeColor()} />
              <Text style={[styles.navButtonText, {color: getUserTypeColor()}]}>Back</Text>
            </TouchableOpacity>
            
            <View style={styles.stepIndicator}>
              {groupSteps.map((_, index) => (
                <View 
                  key={`step-dot-${index}`}
                  style={[
                    styles.stepDot, 
                    index === groupCurrentStep && {backgroundColor: getUserTypeColor()}
                  ]} 
                />
              ))}
            </View>
            
            <TouchableOpacity 
              style={[styles.navButton, styles.nextButton, {backgroundColor: getUserTypeColor()}]}
              onPress={nextStep}
            >
              <Text style={styles.nextButtonText}>Next</Text>
              <Ionicons name="arrow-forward" size={20} color={Colors.text.light} />
            </TouchableOpacity>
          </View>
        </Animated.View>
      );
    } else if (groupCurrentStep === 3) {
      // Genre selection screen
      return (
        <Animated.View entering={FadeInUp.duration(400)} key={`group-step-${groupCurrentStep}`} style={styles.stepContainer}>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Genre</Text>
            <Text style={styles.optionsSubtitle}>Select your group's music genres (select all that apply)</Text>
            
            <View style={styles.genreOptionsList}>
              {genreOptions.map((genreOption, index) => (
                <TouchableOpacity
                  key={`genre-option-${index}`}
                  style={[
                    styles.genreOptionItem,
                    selectedGenres.includes(genreOption.value) && [styles.selectedOption, { borderColor: getUserTypeColor() }]
                  ]}
                  onPress={() => toggleGenre(genreOption.value)}
                >
                  <View 
                    style={[
                      styles.checkmark, 
                      { backgroundColor: selectedGenres.includes(genreOption.value) ? getUserTypeColor() : 'transparent' }
                    ]}
                  >
                    {selectedGenres.includes(genreOption.value) && (
                      <Ionicons name="checkmark" size={12} color="#FFFFFF" />
                    )}
                  </View>
                  <Ionicons name={genreOption.icon as any} size={18} color={Colors.text.secondary} style={styles.genreIcon} />
                  <Text style={styles.optionText}>{genreOption.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
            
            {selectedGenres.includes('other') && (
              <View style={[styles.inputWrapper, { marginTop: Layout.spacing.md }]}>
                <TextInput
                  style={styles.input}
                  placeholder="Specify your other genres"
                  placeholderTextColor={placeholderColor}
                  onChangeText={(text) => {
                    // Add the custom genre to the genre string
                    const otherGenres = selectedGenres.filter(g => g !== 'other');
                    setGenre([...otherGenres, text].join(', '));
                  }}
                />
              </View>
            )}
          </View>
          
          <View style={styles.stepNavigation}>
            <TouchableOpacity 
              style={[styles.navButton, styles.prevButton]}
              onPress={prevStep}
            >
              <Ionicons name="arrow-back" size={20} color={getUserTypeColor()} />
              <Text style={[styles.navButtonText, {color: getUserTypeColor()}]}>Back</Text>
            </TouchableOpacity>
            
            <View style={styles.stepIndicator}>
              {groupSteps.map((_, index) => (
                <View 
                  key={`step-dot-${index}`}
                  style={[
                    styles.stepDot, 
                    index === groupCurrentStep && {backgroundColor: getUserTypeColor()}
                  ]} 
                />
              ))}
            </View>
            
            <TouchableOpacity 
              style={[
                styles.navButton, 
                styles.nextButton, 
                {backgroundColor: getUserTypeColor(), opacity: selectedGenres.length > 0 ? 1 : 0.7}
              ]}
              onPress={nextStep}
              disabled={selectedGenres.length === 0}
            >
              <Text style={styles.nextButtonText}>Next</Text>
              <Ionicons name="arrow-forward" size={20} color={Colors.text.light} />
            </TouchableOpacity>
          </View>
        </Animated.View>
      );
    } else {
      // Final screen for group artist
      return (
        <Animated.View entering={FadeInUp.duration(400)} key={`group-step-${groupCurrentStep}`} style={styles.stepContainer}>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>{currentField.label}</Text>
            <View style={[styles.inputWrapper, styles.textAreaWrapper]}>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={currentField.value}
                onChangeText={currentField.setter}
                placeholder={currentField.placeholder}
                keyboardType={currentField.keyboardType as any || 'default'}
                autoCapitalize={currentField.autoCapitalize as any || 'sentences'}
                secureTextEntry={false}
                multiline={true}
                numberOfLines={6}
                placeholderTextColor={placeholderColor}
              />
              {currentField.icon && (
                <Ionicons name={currentField.icon as any} size={20} color={placeholderColor} style={styles.inputIcon} />
              )}
            </View>
          </View>

          <View style={styles.stepIndicator}>
            {groupSteps.map((_, index) => (
              <View 
                key={`step-dot-${index}`}
                style={[
                  styles.stepDot, 
                  index === groupCurrentStep && {backgroundColor: getUserTypeColor()}
                ]} 
              />
            ))}
          </View>

          <View style={styles.termsContainer}>
            <Text style={styles.termsText}>
              By signing up, you agree to our Terms of Service and Privacy Policy
              </Text>
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity 
              style={[styles.navButton, styles.prevButton]}
              onPress={prevStep}
            >
              <Ionicons name="arrow-back" size={20} color={getUserTypeColor()} />
              <Text style={[styles.navButtonText, {color: getUserTypeColor()}]}>Back</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.navButton, styles.nextButton, {backgroundColor: getUserTypeColor()}]}
              onPress={handleSignup}
            >
              <Text style={styles.nextButtonText}>Create Account</Text>
              <Ionicons name="arrow-forward" size={20} color={Colors.text.light} />
            </TouchableOpacity>
          </View>
        </Animated.View>
      );
    }
  };

  const [nonArtistStep, setNonArtistStep] = useState(0);

  // Add these venue type options
  const venueTypeOptions = [
    { label: 'Bar/Pub', value: 'bar_pub', icon: 'wine-outline' },
    { label: 'Restaurant', value: 'restaurant', icon: 'restaurant-outline' },
    { label: 'Concert Hall', value: 'concert_hall', icon: 'musical-notes-outline' },
    { label: 'Wedding Venue', value: 'wedding_venue', icon: 'heart-outline' },
    { label: 'Corporate Space', value: 'corporate_space', icon: 'business-outline' },
    { label: 'Hotel', value: 'hotel', icon: 'bed-outline' },
    { label: 'Outdoor Venue', value: 'outdoor_venue', icon: 'sunny-outline' },
    { label: 'Club', value: 'club', icon: 'moon-outline' },
    { label: 'Other', value: 'other', icon: 'add-outline' },
  ];

  // Add these budget range options
  const budgetRangeOptions = [
    { label: '₹5,000 - ₹10,000', value: '5000-10000', icon: 'cash-outline' },
    { label: '₹10,000 - ₹20,000', value: '10000-20000', icon: 'cash-outline' },
    { label: '₹20,000 - ₹50,000', value: '20000-50000', icon: 'cash-outline' },
    { label: '₹50,000 - ₹1,00,000', value: '50000-100000', icon: 'cash-outline' },
    { label: 'Above ₹1,00,000', value: 'above-100000', icon: 'cash-outline' },
    { label: 'Custom Range', value: 'custom', icon: 'create-outline' },
  ];

  // Update the renderNonArtistFields function
  const renderNonArtistFields = () => {
    if (nonArtistStep === 0) {
      // Basic Info Screen
      return (
        <Animated.View entering={FadeInUp.duration(400)} key="non-artist-step-0" style={styles.stepContainer}>
      <View style={styles.inputContainer}>
          <Text style={styles.label}>Venue/Business Name</Text>
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
              value={venueName}
              onChangeText={setVenueName}
              placeholder="Venue or business name"
            placeholderTextColor={placeholderColor}
          />
          <Ionicons name="business-outline" size={20} color={placeholderColor} style={styles.inputIcon} />
        </View>
      </View>
      
      <View style={styles.inputContainer}>
          <Text style={styles.label}>Contact Information</Text>
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
              value={contactInfo}
              onChangeText={setContactInfo}
              placeholder="Phone number"
            placeholderTextColor={placeholderColor}
              keyboardType="phone-pad"
          />
            <Ionicons name="call-outline" size={20} color={placeholderColor} style={styles.inputIcon} />
        </View>
      </View>
      
        <View style={styles.stepNavigation}>
          <TouchableOpacity 
            style={[styles.navButton, styles.prevButton]}
            onPress={prevStep}
          >
            <Ionicons name="arrow-back" size={20} color={getUserTypeColor()} />
            <Text style={[styles.navButtonText, {color: getUserTypeColor()}]}>Back</Text>
          </TouchableOpacity>
          
          <View style={styles.stepIndicator}>
            {[0, 1, 2, 3].map((_, index) => (
              <View 
                key={`step-dot-${index}`}
                style={[
                  styles.stepDot, 
                  index === nonArtistStep && {backgroundColor: getUserTypeColor()}
                ]} 
              />
            ))}
          </View>
          
          <TouchableOpacity 
            style={[
              styles.navButton, 
              styles.nextButton, 
              {backgroundColor: getUserTypeColor(), opacity: venueName && contactInfo ? 1 : 0.7}
            ]}
            onPress={() => setNonArtistStep(1)}
            disabled={!venueName || !contactInfo}
          >
            <Text style={styles.nextButtonText}>Next</Text>
            <Ionicons name="arrow-forward" size={20} color={Colors.text.light} />
          </TouchableOpacity>
        </View>
      </Animated.View>
    );
  } else if (nonArtistStep === 1) {
    // Venue Type Selection Screen
    return (
      <Animated.View entering={FadeInUp.duration(400)} key="non-artist-step-1" style={[styles.stepContainer, { flex: 1 }]}>
        <Text style={styles.label}>Venue/Business Type</Text>
        <Text style={styles.optionsSubtitle}>Select your venue or business type</Text>
        
        <ScrollView 
          style={styles.optionsScrollView}
          contentContainerStyle={styles.optionsScrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.venueTypesList}>
            {venueTypeOptions.map((type, index) => (
              <TouchableOpacity
                key={`venue-type-${index}`}
                style={[
                  styles.venueTypeItem,
                  venueType === type.value && [styles.selectedOption, { borderColor: getUserTypeColor() }]
                ]}
                onPress={() => {
                  setVenueType(type.value);
                  if (type.value !== 'other') {
                    setCustomVenueType('');
                  }
                }}
              >
                <View 
                  style={[
                    styles.checkmark, 
                    { backgroundColor: venueType === type.value ? getUserTypeColor() : 'transparent' }
                  ]}
                >
                  {venueType === type.value && (
                    <Ionicons name="checkmark" size={12} color="#FFFFFF" />
                  )}
                </View>
                <Ionicons name={type.icon as any} size={24} color={Colors.text.secondary} style={styles.venueTypeIcon} />
                <Text style={styles.optionText}>{type.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {venueType === 'other' && (
            <View style={[styles.inputWrapper, { marginTop: Layout.spacing.md }]}>
              <TextInput
                style={styles.input}
                placeholder="Specify your venue type"
                placeholderTextColor={placeholderColor}
                value={customVenueType}
                onChangeText={setCustomVenueType}
              />
            </View>
          )}
        </ScrollView>

        <View style={styles.stepNavigation}>
          <TouchableOpacity 
            style={[styles.navButton, styles.prevButton]}
            onPress={() => setNonArtistStep(0)}
          >
            <Ionicons name="arrow-back" size={20} color={getUserTypeColor()} />
            <Text style={[styles.navButtonText, {color: getUserTypeColor()}]}>Back</Text>
          </TouchableOpacity>
          
          <View style={styles.stepIndicator}>
            {[0, 1, 2, 3].map((_, index) => (
              <View 
                key={`step-dot-${index}`}
                style={[
                  styles.stepDot, 
                  index === nonArtistStep && {backgroundColor: getUserTypeColor()}
                ]} 
              />
            ))}
          </View>
          
          <TouchableOpacity 
            style={[
              styles.navButton, 
              styles.nextButton, 
              {backgroundColor: getUserTypeColor(), opacity: venueType ? 1 : 0.7}
            ]}
            onPress={() => setNonArtistStep(2)}
            disabled={!venueType || (venueType === 'other' && !customVenueType)}
          >
            <Text style={styles.nextButtonText}>Next</Text>
            <Ionicons name="arrow-forward" size={20} color={Colors.text.light} />
          </TouchableOpacity>
        </View>
      </Animated.View>
    );
  } else if (nonArtistStep === 2) {
    // Budget Range Selection Screen
    return (
      <Animated.View entering={FadeInUp.duration(400)} key="non-artist-step-2" style={[styles.stepContainer, { flex: 1 }]}> 
        <Text style={styles.label}>Budget Range</Text>
        <Text style={styles.optionsSubtitle}>Select your typical budget range per artist/event</Text>
        <ScrollView 
          style={styles.optionsScrollView}
          contentContainerStyle={styles.optionsScrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.budgetRangeList}>
            {budgetRangeOptions.map((range, index) => (
              <TouchableOpacity
                key={`budget-range-${index}`}
                style={[
                  styles.budgetRangeItem,
                  budgetRange === range.value && [styles.selectedOption, { borderColor: getUserTypeColor() }]
                ]}
                onPress={() => {
              setBudgetRange(range.value);
              if (range.value !== 'custom') {
                setCustomBudgetAmount('');
              }
            }}
              >
                <View 
                  style={[
                    styles.checkmark, 
                    { backgroundColor: budgetRange === range.value ? getUserTypeColor() : 'transparent' }
                  ]}
                >
                  {budgetRange === range.value && (
                    <Ionicons name="checkmark" size={12} color="#FFFFFF" />
                  )}
                </View>
                <Ionicons name={range.icon as any} size={24} color={Colors.text.secondary} style={styles.budgetIcon} />
                <Text style={styles.optionText} numberOfLines={2} ellipsizeMode="tail">{range.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
          {budgetRange === 'custom' && (
            <View style={[styles.inputWrapper, { marginTop: Layout.spacing.md }]}>
              <TextInput
                style={styles.input}
                placeholder="Enter your custom budget range"
                placeholderTextColor={placeholderColor}
                value={customBudgetAmount}
                onChangeText={setCustomBudgetAmount}
                keyboardType="numeric"
              />
            </View>
          )}
        </ScrollView>
        <View style={styles.stepNavigation}>
          <TouchableOpacity 
            style={[styles.navButton, styles.prevButton]}
            onPress={() => setNonArtistStep(1)}
          >
            <Ionicons name="arrow-back" size={20} color={getUserTypeColor()} />
            <Text style={[styles.navButtonText, {color: getUserTypeColor()}]}>Back</Text>
          </TouchableOpacity>
          <View style={styles.stepIndicator}>
            {[0, 1, 2, 3].map((_, index) => (
              <View 
                key={`step-dot-${index}`}
                style={[
                  styles.stepDot, 
                  index === nonArtistStep && {backgroundColor: getUserTypeColor()}
                ]} 
              />
            ))}
          </View>
          <TouchableOpacity 
            style={[
              styles.navButton, 
              styles.nextButton, 
              {backgroundColor: getUserTypeColor(), opacity: budgetRange ? 1 : 0.7}
            ]}
            onPress={() => setNonArtistStep(3)}
            disabled={!budgetRange || (budgetRange === 'custom' && !customBudgetAmount)}
          >
            <Text style={styles.nextButtonText}>Next</Text>
            <Ionicons name="arrow-forward" size={20} color={Colors.text.light} />
          </TouchableOpacity>
        </View>
      </Animated.View>
    );
  } else {
    // Final Details Screen
    return (
      <Animated.View entering={FadeInUp.duration(400)} key="non-artist-step-3" style={[styles.stepContainer, { flex: 1 }]}>
        <ScrollView 
          style={styles.optionsScrollView}
          contentContainerStyle={styles.optionsScrollContent}
          showsVerticalScrollIndicator={false}
        >
      <View style={styles.inputContainer}>
            <Text style={styles.label}>Audience Information</Text>
            <View style={[styles.inputWrapper, styles.textAreaWrapper]}>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={audienceInfo}
                onChangeText={setAudienceInfo}
                placeholder="Describe your typical audience, capacity, and ambiance"
                multiline
                numberOfLines={4}
                placeholderTextColor={placeholderColor}
              />
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Venue Description</Text>
        <View style={[styles.inputWrapper, styles.textAreaWrapper]}>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={bio}
            onChangeText={setBio}
                placeholder="Tell us about your venue, facilities, and what makes it special"
            multiline
            numberOfLines={4}
            placeholderTextColor={placeholderColor}
          />
        </View>
      </View>
      
          <View style={[styles.inputContainer, { marginBottom: Layout.spacing.xl }]}>
            <Text style={styles.label}>Venue Photos</Text>
            <Text style={styles.optionsSubtitle}>Add photos of your venue (coming soon)</Text>
      <TouchableOpacity 
              style={styles.photoUploadButton}
              onPress={() => {
                // Photo upload functionality to be implemented
                alert('Photo upload feature coming soon!');
              }}
            >
              <Ionicons name="camera-outline" size={24} color={getUserTypeColor()} />
              <Text style={[styles.photoUploadText, { color: getUserTypeColor() }]}>Add Photos</Text>
      </TouchableOpacity>
          </View>
      
          <View style={styles.termsContainer}>
      <Text style={styles.termsText}>
        By signing up, you agree to our Terms of Service and Privacy Policy
      </Text>
          </View>
        </ScrollView>

        <View style={styles.stepNavigation}>
          <TouchableOpacity 
            style={[styles.navButton, styles.prevButton]}
            onPress={() => setNonArtistStep(2)}
          >
            <Ionicons name="arrow-back" size={20} color={getUserTypeColor()} />
            <Text style={[styles.navButtonText, {color: getUserTypeColor()}]}>Back</Text>
          </TouchableOpacity>
          
          <View style={styles.stepIndicator}>
            {[0, 1, 2, 3].map((_, index) => (
              <View 
                key={`step-dot-${index}`}
                style={[
                  styles.stepDot, 
                  index === nonArtistStep && {backgroundColor: getUserTypeColor()}
                ]} 
              />
            ))}
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={[
              styles.navButton, 
              styles.nextButton, 
              {backgroundColor: getUserTypeColor(), width: '100%', justifyContent: 'center'}
            ]}
            onPress={handleSignup}
          >
            <Text style={styles.nextButtonText}>Create Account</Text>
            <Ionicons name="arrow-forward" size={20} color={Colors.text.light} />
          </TouchableOpacity>
        </View>
    </Animated.View>
  );
  }
};

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#0A1929', '#0C1445', '#0A1929']}
        style={styles.backgroundGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
          style={styles.keyboardAvoidingView}
        >
          <Animated.View 
            entering={FadeInDown.duration(800)} 
            style={styles.header}
          >
            <View style={{ marginTop: 10 }}>
              <Ionicons name={getUserTypeIcon()} size={48} color={getUserTypeColor()} />
            </View>
            <Text style={styles.headerTitle}>
              {userType === 'solo' ? 'Solo Artist Details' : 
               userType === 'group' ? 'Group Artist Details' : 
               'Non-Artist Details'}
            </Text>
            <View style={styles.progressBar}>
              <Animated.View 
                style={[
                  styles.progressFill, 
                  { 
                    width: `${((userType === 'solo' ? currentStep : groupCurrentStep) + 1) * 
                      (100 / (userType === 'solo' ? soloSteps.length : groupSteps.length))}%` 
                  }
                ]} 
              />
          </View>
          </Animated.View>

          {/* Moving Text Component */}
          <Animated.View 
            entering={FadeInUp.duration(600).delay(200)}
            style={styles.movingTextContainer}
          >
            <Text style={styles.movingText}>
              {userType === 'solo' 
                ? "🎵 Connect with venues, find gigs, and showcase your talent to the world! 🎵"
                : userType === 'group'
                ? "🎸 Book venues, find new members, and manage your band's schedule! 🎸"
                : "🏢 Post gig opportunities, find talented artists, and grow your business! 🏢"
              }
            </Text>
          </Animated.View>

          {userType === 'solo' && renderSoloArtistFields()}
          {userType === 'group' && renderGroupArtistFields()}
          {userType === 'non-artist' && renderNonArtistFields()}
        </KeyboardAvoidingView>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A1929', // Deep navy background
  },
  scrollContent: {
    flexGrow: 1,
    padding: Layout.spacing.md,
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    marginBottom: Layout.spacing.xl,
    backgroundColor: 'rgba(10, 10, 10, 0.98)', // Nearly black for header background
    padding: Layout.spacing.lg,
    paddingTop: Layout.spacing.xl, // Increased top padding to move icon down
    borderRadius: Layout.borderRadius.large,
    shadowColor: Colors.glass.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  headerTitle: {
    fontSize: Typography.fontSize.xxl,
    fontWeight: '700',
    marginTop: Layout.spacing.md,
    textAlign: 'center',
    color: Colors.text.primary,
    letterSpacing: 0.5,
  },
  stepContainer: {
    backgroundColor: 'rgba(10, 10, 10, 0.98)', // Nearly black for step container
    borderRadius: Layout.borderRadius.large,
    padding: Layout.spacing.lg,
    shadowColor: Colors.glass.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 1,
    borderColor: 'rgba(0, 71, 171, 0.25)', // Subtle blue border
    margin: Layout.spacing.md,
  },
  inputContainer: {
    marginBottom: Layout.spacing.lg,
  },
  label: {
    fontSize: Typography.fontSize.lg,
    fontWeight: '600',
    color: '#0047AB', // Cobalt blue for labels
    marginBottom: Layout.spacing.md,
    letterSpacing: 0.3,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(20, 20, 20, 0.95)', // Dark background for input
    borderRadius: Layout.borderRadius.large,
    paddingHorizontal: Layout.spacing.md,
    paddingVertical: Layout.spacing.sm,
    borderWidth: 1,
    borderColor: 'rgba(0, 71, 171, 0.25)', // Subtle blue border
    shadowColor: Colors.glass.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  textAreaWrapper: {
    minHeight: 150,
    paddingVertical: Layout.spacing.sm,
  },
  input: {
    flex: 1,
    fontSize: Typography.fontSize.md,
    color: Colors.text.primary, // White for input text
    paddingVertical: Layout.spacing.xs,
    letterSpacing: 0.3,
  },
  textArea: {
    minHeight: 150,
    textAlignVertical: 'top',
    paddingTop: Layout.spacing.sm,
  },
  stepIndicator: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Layout.spacing.xl,
    marginBottom: Layout.spacing.md,
  },
  stepDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(200, 200, 200, 0.4)',
    marginHorizontal: Layout.spacing.sm,
    shadowColor: Colors.glass.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Layout.spacing.lg,
    paddingHorizontal: Layout.spacing.xs, // Add minimal padding
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Layout.spacing.sm,
    paddingHorizontal: Layout.spacing.md, // Reduce horizontal padding
    borderRadius: Layout.borderRadius.large,
    shadowColor: Colors.glass.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
    minWidth: 85, // Set minimum width
  },
  prevButton: {
    backgroundColor: 'rgba(10, 10, 10, 0.7)', // Dark transparent for back
    borderWidth: 1,
    borderColor: '#0047AB', // Cobalt blue border for back
  },
  nextButton: {
    backgroundColor: '#0047AB', // Cobalt blue
  },
  navButtonText: {
    fontSize: Typography.fontSize.sm, // Slightly smaller font
    marginLeft: Layout.spacing.xs, // Reduce margin
    fontWeight: '600',
    letterSpacing: 0.3,
    // color will be set inline for each button
  },
  termsContainer: {
    width: '100%',
    alignItems: 'center',
    marginVertical: Layout.spacing.md,
  },
  termsText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.primary, // White for terms
    textAlign: 'center',
  },
  progressBar: {
    height: 4,
    backgroundColor: 'rgba(200, 200, 200, 0.3)',
    borderRadius: Layout.borderRadius.small,
    marginTop: Layout.spacing.md,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#0047AB', // Cobalt blue
    borderRadius: Layout.borderRadius.small,
  },
  movingTextContainer: {
    backgroundColor: 'rgba(0, 71, 171, 0.1)',
    borderRadius: Layout.borderRadius.large,
    padding: Layout.spacing.md,
    marginHorizontal: Layout.spacing.md,
    marginBottom: Layout.spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(0, 71, 171, 0.2)',
  },
  movingText: {
    fontSize: Typography.fontSize.md,
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: '500',
    letterSpacing: 0.3,
    lineHeight: 22,
  },
  sectionTitle: {
    fontSize: Typography.fontSize.xl,
    fontWeight: '700',
    color: Colors.text.primary,
    marginBottom: Layout.spacing.lg,
    letterSpacing: 0.5,
  },
  eventTypesList: {
    flexDirection: 'column',
    marginTop: Layout.spacing.md,
  },
  eventTypeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: Layout.borderRadius.large,
    paddingVertical: Layout.spacing.sm,
    paddingHorizontal: Layout.spacing.lg,
    marginBottom: Layout.spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(200, 200, 200, 0.3)',
    shadowColor: Colors.glass.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 2,
  },
  eventTypeIcon: {
    marginRight: Layout.spacing.md,
    opacity: 0.7,
  },
  photoUploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: Layout.borderRadius.large,
    paddingVertical: Layout.spacing.lg,
    paddingHorizontal: Layout.spacing.xl,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: 'rgba(200, 200, 200, 0.5)',
    marginTop: Layout.spacing.md,
  },
  photoUploadText: {
    fontSize: Typography.fontSize.md,
    fontWeight: '600',
    marginLeft: Layout.spacing.sm,
    letterSpacing: 0.3,
  },
  venueTypesList: {
    flexDirection: 'column',
    paddingHorizontal: Layout.spacing.xs, // Add padding to accommodate the scale effect
  },
  venueTypeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(20, 20, 20, 0.95)', // Dark background
    borderRadius: Layout.borderRadius.large,
    paddingVertical: Layout.spacing.md,
    paddingHorizontal: Layout.spacing.lg,
    marginBottom: Layout.spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(0, 71, 171, 0.25)', // Subtle blue border
    shadowColor: Colors.glass.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 2,
    transform: [{ scale: 1 }], // Add default scale
    marginHorizontal: Layout.spacing.xs, // Add margin to prevent edge touching
  },
  venueTypeIcon: {
    marginRight: Layout.spacing.md,
    opacity: 0.7,
  },
  budgetRangeList: {
    flexDirection: 'column',
    paddingHorizontal: Layout.spacing.xs,
  },
  budgetRangeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(20, 20, 20, 0.95)', // Dark background
    borderRadius: Layout.borderRadius.large,
    paddingVertical: Layout.spacing.md,
    paddingHorizontal: Layout.spacing.lg,
    marginBottom: Layout.spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(0, 71, 171, 0.25)', // Subtle blue border
    shadowColor: Colors.glass.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 2,
    transform: [{ scale: 1 }],
    marginHorizontal: Layout.spacing.xs,
    width: '100%', // Ensure full width
  },
  budgetIcon: {
    marginRight: Layout.spacing.md,
    opacity: 0.7,
  },
  optionsScrollView: {
    flex: 1,
    marginTop: Layout.spacing.md,
    marginBottom: Layout.spacing.lg,
  },
  optionsScrollContent: {
    flexGrow: 1,
    padding: Layout.spacing.md,
  },
  bottomContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(200, 200, 200, 0.3)',
    paddingTop: Layout.spacing.md,
    paddingBottom: Platform.OS === 'ios' ? Layout.spacing.xl : Layout.spacing.lg,
    paddingHorizontal: Layout.spacing.lg,
    shadowColor: Colors.glass.shadow,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  inputIcon: {
    marginLeft: Layout.spacing.sm,
    opacity: 0.6,
  },
  optionsSubtitle: {
    fontSize: Typography.fontSize.md,
    color: Colors.text.primary, // White for subtitle
    marginBottom: Layout.spacing.md,
    letterSpacing: 0.2,
  },
  passwordHint: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
    marginTop: Layout.spacing.sm,
    letterSpacing: 0.2,
  },
  stepNavigation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Layout.spacing.xl,
  },
  nextButtonText: {
    fontSize: Typography.fontSize.sm, // Slightly smaller font
    fontWeight: '600',
    color: Colors.text.light,
    marginRight: Layout.spacing.xs, // Reduce margin
    letterSpacing: 0.3,
  },
  selectedOption: {
    backgroundColor: 'rgba(0, 71, 171, 0.1)',
    borderColor: '#0047AB',
    borderWidth: 2,
    transform: [{ scale: 1.02 }],
    shadowColor: '#0047AB',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  checkmark: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Layout.spacing.sm,
    borderWidth: 2,
    borderColor: 'rgba(200, 200, 200, 0.4)',
  },
  ageOptionsList: {
    flexDirection: 'column',
    marginTop: Layout.spacing.lg,
  },
  ageOptionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(20, 20, 20, 0.95)', // Dark background
    borderRadius: Layout.borderRadius.large,
    paddingVertical: Layout.spacing.sm,
    paddingHorizontal: Layout.spacing.lg,
    marginBottom: Layout.spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(0, 71, 171, 0.25)', // Subtle blue border
    shadowColor: Colors.glass.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 2,
  },
  optionText: {
    fontSize: Typography.fontSize.md,
    color: Colors.text.primary, // White for high contrast
    marginLeft: Layout.spacing.sm,
    fontWeight: '500',
    flex: 1, // Allow text to wrap
    flexShrink: 1, // Allow shrinking
    flexWrap: 'wrap', // Allow wrapping
    letterSpacing: 0.2,
  },
  skillsOptionsList: {
    flexDirection: 'column',
    marginTop: Layout.spacing.lg,
  },
  skillOptionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(20, 20, 20, 0.95)', // Dark background
    borderRadius: Layout.borderRadius.large,
    paddingVertical: Layout.spacing.sm,
    paddingHorizontal: Layout.spacing.lg,
    marginBottom: Layout.spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(0, 71, 171, 0.25)', // Subtle blue border
    shadowColor: Colors.glass.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 2,
  },
  skillIcon: {
    marginRight: Layout.spacing.md,
    opacity: 0.7,
  },
  genreOptionsList: {
    flexDirection: 'column',
    marginTop: Layout.spacing.lg,
  },
  genreOptionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(20, 20, 20, 0.95)', // Dark background
    borderRadius: Layout.borderRadius.large,
    paddingVertical: Layout.spacing.sm,
    paddingHorizontal: Layout.spacing.lg,
    marginBottom: Layout.spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(0, 71, 171, 0.25)', // Subtle blue border
    shadowColor: Colors.glass.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 2,
  },
  genreIcon: {
    marginRight: Layout.spacing.md,
    opacity: 0.7,
  },
  backgroundGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
});
