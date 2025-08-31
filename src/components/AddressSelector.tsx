import React, {useState} from 'react';
import {
  View,
  StyleSheet,
  Modal,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import AppText from './AppText';
import Spacer from './Spacer';
import {AppColors} from '@app/utils';

interface AddressData {
  province: string;
  city: string;
  streetAddress: string;
  fullAddress: string;
}

interface AddressSelectorProps {
  visible: boolean;
  onClose: () => void;
  onAddressSelected: (address: AddressData) => void;
  currentAddress?: AddressData;
}

const PROVINCES = [
  'Punjab',
  'Sindh',
  'Khyber Pakhtunkhwa',
  'Balochistan',
  'Gilgit-Baltistan',
  'Azad Jammu and Kashmir',
  'Islamabad Capital Territory',
];

const CITIES_BY_PROVINCE = {
  'Punjab': [
    'Lahore',
    'Faisalabad',
    'Rawalpindi',
    'Multan',
    'Gujranwala',
    'Sialkot',
    'Bahawalpur',
    'Sargodha',
    'Sheikhupura',
    'Jhang',
    'Rahim Yar Khan',
    'Gujrat',
    'Kasur',
    'Okara',
    'Sahiwal',
    'Mianwali',
    'Pakpattan',
    'Dera Ghazi Khan',
    'Vehari',
    'Khanewal',
  ],
  'Sindh': [
    'Karachi',
    'Hyderabad',
    'Sukkur',
    'Larkana',
    'Nawabshah',
    'Mirpur Khas',
    'Jacobabad',
    'Shikarpur',
    'Khairpur',
    'Dadu',
    'Badin',
    'Thatta',
    'Sanghar',
    'Naushahro Feroze',
    'Ghotki',
    'Tando Allahyar',
    'Tando Muhammad Khan',
    'Matiari',
    'Umerkot',
    'Tharparkar',
  ],
  'Khyber Pakhtunkhwa': [
    'Peshawar',
    'Mardan',
    'Mingora',
    'Kohat',
    'Abbottabad',
    'Dera Ismail Khan',
    'Mansehra',
    'Swabi',
    'Nowshera',
    'Charsadda',
    'Bannu',
    'Haripur',
    'Karak',
    'Lakki Marwat',
    'Tank',
    'Hangu',
    'Battagram',
    'Shangla',
    'Upper Dir',
    'Lower Dir',
  ],
  'Balochistan': [
    'Quetta',
    'Turbat',
    'Khuzdar',
    'Chaman',
    'Gwadar',
    'Dera Bugti',
    'Sibi',
    'Loralai',
    'Ziarat',
    'Kohlu',
    'Mastung',
    'Kalat',
    'Nushki',
    'Washuk',
    'Panjgur',
    'Kech',
    'Awaran',
    'Lasbela',
    'Killa Abdullah',
    'Pishin',
  ],
  'Gilgit-Baltistan': [
    'Gilgit',
    'Skardu',
    'Astore',
    'Diamer',
    'Ghanche',
    'Ghizer',
    'Hunza',
    'Kharmang',
    'Nagar',
    'Shigar',
  ],
  'Azad Jammu and Kashmir': [
    'Muzaffarabad',
    'Mirpur',
    'Rawalakot',
    'Kotli',
    'Bagh',
    'Bhimber',
    'Hattian Bala',
    'Haveli',
    'Neelum',
    'Poonch',
    'Sudhnoti',
  ],
  'Islamabad Capital Territory': [
    'Islamabad',
  ],
};

export default function AddressSelector({
  visible,
  onClose,
  onAddressSelected,
  currentAddress,
}: AddressSelectorProps) {
  const [step, setStep] = useState<'province' | 'city' | 'address'>('province');
  const [selectedProvince, setSelectedProvince] = useState(currentAddress?.province || '');
  const [selectedCity, setSelectedCity] = useState(currentAddress?.city || '');
  const [streetAddress, setStreetAddress] = useState(currentAddress?.streetAddress || '');

  const handleProvinceSelect = (province: string) => {
    setSelectedProvince(province);
    setSelectedCity('');
    setStep('city');
  };

  const handleCitySelect = (city: string) => {
    setSelectedCity(city);
    setStep('address');
  };

  const handleAddressSubmit = () => {
    if (streetAddress.trim()) {
      const fullAddress = `${streetAddress}, ${selectedCity}, ${selectedProvince}`;
      const addressData: AddressData = {
        province: selectedProvince,
        city: selectedCity,
        streetAddress: streetAddress.trim(),
        fullAddress,
      };
      onAddressSelected(addressData);
      resetForm();
    }
  };

  const resetForm = () => {
    setStep('province');
    setSelectedProvince('');
    setSelectedCity('');
    setStreetAddress('');
  };

  const handleBack = () => {
    if (step === 'city') {
      setStep('province');
      setSelectedCity('');
    } else if (step === 'address') {
      setStep('city');
      setStreetAddress('');
    }
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const renderProvinceStep = () => (
    <View style={styles.stepContainer}>
      <AppText style={styles.stepTitle}>Select Province</AppText>
      <Spacer space={20} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {PROVINCES.map((province) => (
          <TouchableOpacity
            key={province}
            style={styles.optionItem}
            onPress={() => handleProvinceSelect(province)}>
            <AppText style={styles.optionText}>{province}</AppText>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  const renderCityStep = () => (
    <View style={styles.stepContainer}>
      <AppText style={styles.stepTitle}>Select City</AppText>
      <AppText style={styles.stepSubtitle}>{selectedProvince}</AppText>
      <Spacer space={20} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {CITIES_BY_PROVINCE[selectedProvince as keyof typeof CITIES_BY_PROVINCE]?.map((city) => (
          <TouchableOpacity
            key={city}
            style={styles.optionItem}
            onPress={() => handleCitySelect(city)}>
            <AppText style={styles.optionText}>{city}</AppText>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  const renderAddressStep = () => (
    <View style={styles.stepContainer}>
      <AppText style={styles.stepTitle}>Enter Street Address</AppText>
      <AppText style={styles.stepSubtitle}>{selectedCity}, {selectedProvince}</AppText>
      <Spacer space={20} />
      <TextInput
        style={styles.addressInput}
        placeholder="Enter your street address, area, or landmark"
        value={streetAddress}
        onChangeText={setStreetAddress}
        multiline
        numberOfLines={3}
        textAlignVertical="top"
      />
      <Spacer space={20} />
      <TouchableOpacity
        style={[styles.submitButton, !streetAddress.trim() && styles.submitButtonDisabled]}
        onPress={handleAddressSubmit}
        disabled={!streetAddress.trim()}>
        <AppText style={styles.submitButtonText}>Confirm Address</AppText>
      </TouchableOpacity>
    </View>
  );

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={handleClose}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
            <AppText style={styles.closeButtonText}>✕</AppText>
          </TouchableOpacity>
          <AppText style={styles.headerTitle}>Select Address</AppText>
          {step !== 'province' && (
            <TouchableOpacity onPress={handleBack} style={styles.backButton}>
              <AppText style={styles.backButtonText}>←</AppText>
            </TouchableOpacity>
          )}
        </View>

        {/* Progress Indicator */}
        <View style={styles.progressContainer}>
          <View style={[styles.progressDot, step === 'province' && styles.progressDotActive]} />
          <View style={[styles.progressLine, step !== 'province' && styles.progressLineActive]} />
          <View style={[styles.progressDot, step === 'city' && styles.progressDotActive]} />
          <View style={[styles.progressLine, step === 'address' && styles.progressLineActive]} />
          <View style={[styles.progressDot, step === 'address' && styles.progressDotActive]} />
        </View>

        {/* Content */}
        {step === 'province' && renderProvinceStep()}
        {step === 'city' && renderCityStep()}
        {step === 'address' && renderAddressStep()}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.PureWhite,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: AppColors.GreyLightest,
  },
  closeButton: {
    padding: 5,
  },
  closeButtonText: {
    fontSize: 20,
    color: AppColors.Grey,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: 'ManropeBold',
    color: AppColors.PureBlack,
  },
  backButton: {
    padding: 5,
  },
  backButtonText: {
    fontSize: 20,
    color: AppColors.PrimaryBlue,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    paddingHorizontal: 40,
  },
  progressDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: AppColors.GreyLightest,
  },
  progressDotActive: {
    backgroundColor: AppColors.PrimaryBlue,
  },
  progressLine: {
    flex: 1,
    height: 2,
    backgroundColor: AppColors.GreyLightest,
    marginHorizontal: 10,
  },
  progressLineActive: {
    backgroundColor: AppColors.PrimaryBlue,
  },
  stepContainer: {
    flex: 1,
    padding: 20,
  },
  stepTitle: {
    fontSize: 24,
    fontFamily: 'ManropeBold',
    color: AppColors.PureBlack,
    textAlign: 'center',
  },
  stepSubtitle: {
    fontSize: 16,
    fontFamily: 'ManropeMedium',
    color: AppColors.Grey,
    textAlign: 'center',
    marginTop: 5,
  },
  optionItem: {
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: AppColors.GreyLightest,
  },
  optionText: {
    fontSize: 16,
    fontFamily: 'ManropeRegular',
    color: AppColors.PureBlack,
  },
  addressInput: {
    borderWidth: 1,
    borderColor: AppColors.GreyLightest,
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    fontFamily: 'ManropeRegular',
    color: AppColors.PureBlack,
    minHeight: 100,
  },
  submitButton: {
    backgroundColor: AppColors.PrimaryBlue,
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
    alignItems: 'center',
  },
  submitButtonDisabled: {
    backgroundColor: AppColors.GreyLightest,
  },
  submitButtonText: {
    fontSize: 16,
    fontFamily: 'ManropeBold',
    color: AppColors.PureWhite,
  },
});
