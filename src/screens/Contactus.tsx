import React, {useState} from 'react';
import {
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {AppText} from '@app/components';
import {FlexContainer, MainContainer} from '@app/containers';
import {AppColors} from '@app/utils';

const ContactUsScreen = (): JSX.Element => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

export default ContactUsScreen;
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Replace YOUR_FORM_ID with your actual Formspree form ID
  const FORMSPREE_URL = 'https://formspree.io/f/YOUR_FORM_ID';

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      Alert.alert('Error', 'Please enter your name');
      return false;
    }
    if (!formData.email.trim()) {
      Alert.alert('Error', 'Please enter your email');
      return false;
    }
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return false;
    }
    if (!formData.message.trim()) {
      Alert.alert('Error', 'Please enter your message');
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
          'Success!',
          'Thank you for your message. We\'ll get back to you soon!',
          [
            {
              text: 'OK',
              onPress: () => {
                // Clear form after successful submission
                setFormData({
                  name: '',
                  email: '',
                  subject: '',
                  message: '',
                });
              },
            },
          ],
        );
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      Alert.alert(
        'Error',
        'Failed to send your message. Please try again later.',
      );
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
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
    color: '#000',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
    color: '#666',
    lineHeight: 22,
  },
  formContainer: {
    flex: 1,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 15,
    backgroundColor: '#FFF',
    color: '#000',
  },
  messageInput: {
    height: 120,
    paddingTop: 12,
  },
  submitButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  submitButtonDisabled: {
    backgroundColor: '#CCCCCC',
    elevation: 0,
    shadowOpacity: 0,
  },
  submitButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
});