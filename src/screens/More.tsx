import React, {useState} from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import {AppText} from '@app/components';
import {FlexContainer, MainContainer} from '@app/containers';
import {AppColors} from '@app/utils';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// Add your Formspree URL at the top of the component (after useState)
const FORMSPREE_URL = 'https://formspree.io/f/xqadzylb'; // Replace YOUR_FORM_ID

export default (): JSX.Element => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const validateForm = (): boolean => {
    if (!formData.name.trim()) {
      Alert.alert('Error', 'Please enter your name');
      return false;
    }
    if (!formData.email.trim()) {
      Alert.alert('Error', 'Please enter your email');
      return false;
    }
    if (!formData.message.trim()) {
      Alert.alert('Error', 'Please enter your message');
      return false;
    }
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    try {
      const response = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject || 'Contact Form Submission',
          message: formData.message,
        }),
      });

      if (response.ok) {
        Alert.alert(
          'Success',
          'Thank you for your message! We will get back to you soon.',
          [
            {
              text: 'OK',
              onPress: () => {
                setFormData({
                  name: '',
                  email: '',
                  subject: '',
                  message: '',
                });
              },
            },
          ]
        );
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to send message. Please try again.');
      console.error('Formspree submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <MainContainer backgroundColor={AppColors.PureWhite} fillHeight>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled">
          <FlexContainer style={styles.container}>
            <AppText style={styles.title}>Contact Us</AppText>
            <AppText style={styles.subtitle}>
              We'd love to hear from you. Send us a message and we'll respond as
              soon as possible.
            </AppText>

            <FlexContainer style={styles.formContainer}>
              <TextInput
                style={styles.input}
                placeholder="Your Name *"
                placeholderTextColor="#999"
                value={formData.name}
                onChangeText={value => handleInputChange('name', value)}
              />

              <TextInput
                style={styles.input}
                placeholder="Your Email *"
                placeholderTextColor="#999"
                value={formData.email}
                onChangeText={value => handleInputChange('email', value)}
                keyboardType="email-address"
                autoCapitalize="none"
              />

              <TextInput
                style={styles.input}
                placeholder="Subject (Optional)"
                placeholderTextColor="#999"
                value={formData.subject}
                onChangeText={value => handleInputChange('subject', value)}
              />

              <TextInput
                style={[styles.input, styles.messageInput]}
                placeholder="Your Message *"
                placeholderTextColor="#999"
                value={formData.message}
                onChangeText={value => handleInputChange('message', value)}
                multiline
                numberOfLines={5}
                textAlignVertical="top"
              />

              <TouchableOpacity
                style={[
                  styles.submitButton,
                  isSubmitting && styles.submitButtonDisabled,
                ]}
                onPress={handleSubmit}
                disabled={isSubmitting}>
                <AppText style={styles.submitButtonText}>
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </AppText>
              </TouchableOpacity>
            </FlexContainer>
          </FlexContainer>
        </ScrollView>
      </KeyboardAvoidingView>
    </MainContainer>
  );
};

const styles = StyleSheet.create({
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  container: {
    padding: 20,
    flex: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: AppColors.PureBlack,
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: AppColors.Grey,
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 24,
  },
  formContainer: {
    flex: 1,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    padding: 15,
    fontSize: 16,
    marginBottom: 15,
    backgroundColor: '#FAFAFA',
  },
  messageInput: {
    height: 120,
    textAlignVertical: 'top',
  },
  submitButton: {
    backgroundColor: AppColors.PrimaryBlue,
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    marginTop: 10,
  },
  submitButtonDisabled: {
    backgroundColor: '#CCCCCC',
  },
  submitButtonText: {
    color: AppColors.PureWhite,
    fontSize: 16,
    fontWeight: '600',
  },
});
