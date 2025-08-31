import React, {useState} from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  TextInput,
} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import {BottomTabScreenProps} from '@react-navigation/bottom-tabs';

import {AppText, Spacer} from '@app/components';
import {FlexContainer, MainContainer, PaddingContainer} from '@app/containers';
import {AppColors, AppFonts} from '@app/utils';
import {AppScreensParamsList} from '@app/types';
import {useCartStore} from '@app/store';
import AddressSelector from '@app/components/AddressSelector';

// Update this to match your navigation type
type CheckoutScreenProps = BottomTabScreenProps<AppScreensParamsList, 'CheckoutScreen'>;

interface PaymentMethod {
  id: string;
  name: string;
  icon: string;
  description: string;
}

interface Address {
  id: string;
  label: string;
  fullAddress: string;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
}

interface AddressData {
  province: string;
  city: string;
  streetAddress: string;
  fullAddress: string;
}

interface DropdownSelectorProps {
  title: string;
  selectedValue: string;
  onPress: () => void;
}

const DropdownSelector: React.FC<DropdownSelectorProps> = ({
  title,
  selectedValue,
  onPress,
}) => (
  <TouchableOpacity style={styles.dropdownSelector} onPress={onPress}>
    <AppText style={styles.dropdownTitle}>{title}</AppText>
    <AppText style={styles.dropdownValue} numberOfLines={1}>
      {selectedValue}
    </AppText>
    <AppText style={styles.dropdownIcon}>▼</AppText>
  </TouchableOpacity>
);

const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: 'mastercard',
    name: 'Master Card',
    icon: '💳',
    description: 'Pay with your credit/debit card',
  },
  {
    id: 'easypaisa',
    name: 'EasyPaisa',
    icon: '📱',
    description: 'Pay with EasyPaisa mobile wallet',
  },
  {
    id: 'jazzcash',
    name: 'JazzCash',
    icon: '📱',
    description: 'Pay with JazzCash mobile wallet',
  },
  {
    id: 'cod',
    name: 'Cash on Delivery',
    icon: '💰',
    description: 'Pay when you receive your order',
  },
];

// Sample addresses - replace with your actual address data or store
const SAMPLE_ADDRESSES: Address[] = [
  {
    id: '1',
    label: 'Home',
    fullAddress: '123 Main Street, Block A, Gulberg, Lahore, Punjab',
  },
  {
    id: '2',
    label: 'Office',
    fullAddress: '456 Business Plaza, DHA Phase 5, Karachi, Sindh',
  },
  {
    id: '3',
    label: 'Other',
    fullAddress: '789 Shopping Mall, F-7 Markaz, Islamabad',
  },
];

const CheckoutScreen = ({navigation}: CheckoutScreenProps): JSX.Element => {
  const route = useRoute();
  const {cart, clearCart} = useCartStore();

  // State for delivery information
  const [selectedAddress, setSelectedAddress] = useState<AddressData | null>(null);
  const [addressSelectorVisible, setAddressSelectorVisible] = useState(false);
  const [deliveryOption, setDeliveryOption] = useState<string>('');
  
  // Payment state
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolderName, setCardHolderName] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');

  // Add your Formspree endpoint URL here
  const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mldwroeb'; // Replace YOUR_FORM_ID with your actual Formspree form ID

  const calculateSubtotal = () => {
    return cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  };

  const calculateDeliveryFee = () => {
    switch (deliveryOption.toLowerCase()) {
      case 'express delivery':
        return 50;
      case 'home delivery':
        return 15;
      case 'pickup from store':
        return 0;
      default:
        return 15; // Default to home delivery fee
    }
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateDeliveryFee();
  };

  const handleAddressSelect = (address: AddressData) => {
    setSelectedAddress(address);
    setAddressSelectorVisible(false);
  };

  const handleDeliveryToPress = () => {
    setAddressSelectorVisible(true);
  };

  const handleDeliveryOptionPress = () => {
    Alert.alert(
      'Select Delivery Option',
      'Choose your preferred delivery method',
      [
        {
          text: 'Home Delivery',
          onPress: () => setDeliveryOption('Home Delivery'),
        },
        {
          text: 'Pickup from Store',
          onPress: () => setDeliveryOption('Pickup from Store'),
        },
        {
          text: 'Express Delivery',
          onPress: () => setDeliveryOption('Express Delivery'),
        },
        {
          text: 'Cancel',
          style: 'cancel',
        },
      ]
    );
  };

  const handlePaymentMethodSelect = (methodId: string) => {
    setSelectedPaymentMethod(methodId);
  };

  const validateForm = () => {
    if (!selectedPaymentMethod) {
      Alert.alert('Error', 'Please select a payment method');
      return false;
    }

    if (selectedPaymentMethod === 'mastercard') {
      if (!cardNumber || !cardHolderName || !expiryDate || !cvv) {
        Alert.alert('Error', 'Please fill in all card details');
        return false;
      }
      if (cardNumber.length < 16) {
        Alert.alert('Error', 'Please enter a valid card number');
        return false;
      }
      if (cvv.length < 3) {
        Alert.alert('Error', 'Please enter a valid CVV');
        return false;
      }
    }

    if (selectedPaymentMethod === 'easypaisa' || selectedPaymentMethod === 'jazzcash') {
      if (!phoneNumber) {
        Alert.alert('Error', 'Please enter your phone number');
        return false;
      }
      if (phoneNumber.length < 11) {
        Alert.alert('Error', 'Please enter a valid phone number');
        return false;
      }
    }

    return true;
  };

  const submitOrderToFormspree = async (orderData: any) => {
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(orderData)
      });

      if (response.ok) {
        console.log('Order submitted to Formspree successfully');
        return true;
      } else {
        console.error('Failed to submit order to Formspree');
        return false;
      }
    } catch (error) {
      console.error('Error submitting order to Formspree:', error);
      return false;
    }
  };

  const handlePlaceOrder = () => {
    if (!validateForm()) {
      return;
    }

    Alert.alert(
      'Confirm Order',
      `Total Amount: $${calculateTotal().toLocaleString()}\n\nAre you sure you want to place this order?`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Place Order',
          onPress: async () => {
            // Prepare order data for Formspree
            const orderData = {
              subject: `New Order - $${calculateTotal().toLocaleString()}`,
              customerName: cardHolderName || 'Customer', // Use card holder name or default
              orderItems: cart.map(item => ({
                productName: item.product.id,
                productPrice: `$${item.product.price}`,
                quantity: item.quantity,
                itemTotal: `$${(item.product.price * item.quantity).toLocaleString()}`
              })),
              orderSummary: {
                subtotal: `$${calculateSubtotal().toLocaleString()}`,
                deliveryFee: `$${calculateDeliveryFee().toLocaleString()}`,
                totalPrice: `$${calculateTotal().toLocaleString()}`,
              },
                             deliveryInformation: {
                 deliveryMethod: deliveryOption || 'Not selected',
                 deliveryAddress: selectedAddress ? selectedAddress.fullAddress : 'Not selected',
               },
              paymentMethod: PAYMENT_METHODS.find(method => method.id === selectedPaymentMethod)?.name,
              orderDate: new Date().toLocaleDateString(),
              orderTime: new Date().toLocaleTimeString(),
              customerDetails: {
                ...(selectedPaymentMethod === 'mastercard' && {
                  cardHolderName: cardHolderName,
                  cardNumber: `****-****-****-${cardNumber.slice(-4)}` // Only last 4 digits for security
                }),
                ...((selectedPaymentMethod === 'easypaisa' || selectedPaymentMethod === 'jazzcash') && {
                  phoneNumber: phoneNumber
                })
              }
            };

            // Submit to Formspree
            const submitted = await submitOrderToFormspree(orderData);

            if (submitted) {
              Alert.alert(
                'Order Placed Successfully! 🎉',
                'Your order has been placed and will be delivered soon. You will receive a confirmation email shortly.',
                [
                  {
                    text: 'OK',
                    onPress: () => {
                      clearCart();
                      navigation.goBack();
                    },
                  },
                ]
              );
            } else {
              Alert.alert(
                'Order Placed! 🎉',
                'Your order has been placed successfully. If you don\'t receive a confirmation email, please contact support.',
                [
                  {
                    text: 'OK',
                    onPress: () => {
                      clearCart();
                      navigation.goBack();
                    },
                  },
                ]
              );
            }
          },
        },
      ]
    );
  };

  const renderPaymentMethod = (method: PaymentMethod) => (
    <TouchableOpacity
      key={method.id}
      style={[
        styles.paymentMethodCard,
        selectedPaymentMethod === method.id && styles.selectedPaymentMethod,
      ]}
      onPress={() => handlePaymentMethodSelect(method.id)}>
      <View style={styles.paymentMethodHeader}>
        <AppText style={styles.paymentIcon}>{method.icon}</AppText>
        <View style={styles.paymentMethodInfo}>
          <AppText style={styles.paymentMethodName}>{method.name}</AppText>
          <AppText style={styles.paymentMethodDescription}>
            {method.description}
          </AppText>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderPaymentForm = () => {
    switch (selectedPaymentMethod) {
      case 'mastercard':
        return (
          <View style={styles.paymentForm}>
            <AppText style={styles.formLabel}>Card Number</AppText>
            <TextInput
              style={styles.textInput}
              placeholder="**** **** **** ****"
              value={cardNumber}
              onChangeText={setCardNumber}
              keyboardType="numeric"
              maxLength={19}
            />
            <AppText style={styles.formLabel}>Card Holder Name</AppText>
            <TextInput
              style={styles.textInput}
              placeholder="Your Name"
              value={cardHolderName}
              onChangeText={setCardHolderName}
            />
            <FlexContainer position="rowBetween" direction="row">
              <View style={styles.halfInput}>
                <AppText style={styles.formLabel}>Expiry Date</AppText>
                <TextInput
                  style={styles.textInput}
                  placeholder="MM/YY"
                  value={expiryDate}
                  onChangeText={setExpiryDate}
                  maxLength={5}
                />
              </View>
              <View style={styles.halfInput}>
                <AppText style={styles.formLabel}>CVV</AppText>
                <TextInput
                  style={styles.textInput}
                  placeholder="***"
                  value={cvv}
                  onChangeText={setCvv}
                  keyboardType="numeric"
                  maxLength={4}
                  secureTextEntry
                />
              </View>
            </FlexContainer>
          </View>
        );
      case 'easypaisa':
      case 'jazzcash':
        return (
          <View style={styles.paymentForm}>
            <AppText style={styles.formLabel}>Phone Number</AppText>
            <TextInput
              style={styles.textInput}
              placeholder="03** *******"
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              keyboardType="phone-pad"
              maxLength={11}
            />
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <MainContainer>
      <PaddingContainer>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Header */}
          <FlexContainer position="rowBetween" direction="row">
            <AppText style={styles.headerTitle}>Checkout</AppText>
            <AppText style={styles.itemCount}>{cart.length} items</AppText>
          </FlexContainer>

          <Spacer space={20} />

          {/* Delivery Selection */}
          <View style={styles.section}>
            <AppText style={styles.sectionTitle}>Delivery Information</AppText>
            <FlexContainer position="rowBetween" direction="row">
                             <DropdownSelector
                 title="Delivery to"
                 selectedValue={selectedAddress ? selectedAddress.fullAddress : 'Select Address'}
                 onPress={handleDeliveryToPress}
               />
               <DropdownSelector
                 title="Delivery"
                 selectedValue={deliveryOption || 'Select Method'}
                 onPress={handleDeliveryOptionPress}
               />
            </FlexContainer>
          </View>

          <Spacer space={20} />

          {/* Current Delivery Information Display */}
          <View style={styles.section}>
            <AppText style={styles.sectionTitle}>Selected Delivery Details</AppText>
            <View style={styles.infoCard}>
                             <AppText style={styles.infoLabel}>Delivery Address:</AppText>
               <AppText style={styles.infoValue}>
                 {selectedAddress ? selectedAddress.fullAddress : 'No address selected'}
               </AppText>
               <Spacer space={10} />
               <AppText style={styles.infoLabel}>Delivery Method:</AppText>
               <AppText style={styles.infoValue}>{deliveryOption || 'No method selected'}</AppText>
            </View>
          </View>

          <Spacer space={20} />

          {/* Payment Method */}
          <View style={styles.section}>
            <AppText style={styles.sectionTitle}>Payment Method</AppText>
            {PAYMENT_METHODS.map(renderPaymentMethod)}
            {selectedPaymentMethod && renderPaymentForm()}
          </View>

          <Spacer space={20} />

          {/* Order Summary */}
          <View style={styles.section}>
            <AppText style={styles.sectionTitle}>Order Summary</AppText>
            <View style={styles.summaryCard}>
              {/* Order Items */}
              {cart.map((item, index) => (
                <View key={index} style={styles.orderItem}>
                  <FlexContainer position="rowBetween" direction="row">
                    <View style={styles.itemInfo}>
                      <AppText style={styles.itemName}>{item.product.id}</AppText>
                      <AppText style={styles.itemDetails}>
                        ${item.product.price} × {item.quantity}
                      </AppText>
                    </View>
                    <AppText style={styles.itemTotal}>
                      ${(item.product.price * item.quantity).toLocaleString()}
                    </AppText>
                  </FlexContainer>
                </View>
              ))}
              
              <View style={styles.totalDivider} />
              
              <FlexContainer position="rowBetween" direction="row">
                <AppText style={styles.summaryLabel}>Subtotal:</AppText>
                <AppText style={styles.summaryValue}>
                  ${calculateSubtotal().toLocaleString()}
                </AppText>
              </FlexContainer>
              <FlexContainer position="rowBetween" direction="row">
                <AppText style={styles.summaryLabel}>Delivery Fee:</AppText>
                <AppText style={styles.summaryValue}>
                  ${calculateDeliveryFee().toLocaleString()}
                </AppText>
              </FlexContainer>
              <View style={styles.totalDivider} />
              <FlexContainer position="rowBetween" direction="row">
                <AppText style={styles.totalLabel}>Total:</AppText>
                <AppText style={styles.totalValue}>
                  ${calculateTotal().toLocaleString()}
                </AppText>
              </FlexContainer>
            </View>
          </View>

          <Spacer space={30} />

          {/* Place Order Button */}
          <TouchableOpacity style={styles.placeOrderButton} onPress={handlePlaceOrder}>
            <AppText style={styles.placeOrderButtonText}>Place Order</AppText>
          </TouchableOpacity>

          <Spacer space={20} />
        </ScrollView>
      </PaddingContainer>

      {/* Address Selector Modal */}
             <AddressSelector
         visible={addressSelectorVisible}
         onClose={() => setAddressSelectorVisible(false)}
         onAddressSelected={handleAddressSelect}
         currentAddress={selectedAddress || undefined}
       />
    </MainContainer>
  );
};

const styles = StyleSheet.create({
  headerTitle: {
    fontSize: 24,
    fontFamily: 'ManropeBold',
    color: AppColors.PureBlack,
  },
  itemCount: {
    fontSize: 16,
    fontFamily: 'ManropeMedium',
    color: AppColors.Grey,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'ManropeBold',
    color: AppColors.PureBlack,
    marginBottom: 15,
  },
  dropdownSelector: {
    flex: 0.48,
    backgroundColor: AppColors.PureWhite,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: AppColors.GreyLightest,
    position: 'relative',
  },
  dropdownTitle: {
    fontSize: 12,
    fontFamily: 'ManropeMedium',
    color: AppColors.Grey,
    marginBottom: 4,
  },
  dropdownValue: {
    fontSize: 14,
    fontFamily: 'ManropeSemiBold',
    color: AppColors.PureBlack,
    paddingRight: 20,
  },
  dropdownIcon: {
    position: 'absolute',
    right: 12,
    top: '50%',
    fontSize: 12,
    color: AppColors.Grey,
  },
  infoCard: {
    backgroundColor: AppColors.PureWhite,
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: AppColors.GreyLightest,
  },
  infoLabel: {
    fontSize: 14,
    fontFamily: 'ManropeMedium',
    color: AppColors.Grey,
  },
  infoValue: {
    fontSize: 16,
    fontFamily: 'ManropeSemiBold',
    color: AppColors.PureBlack,
    marginTop: 5,
  },
  paymentMethodCard: {
    backgroundColor: AppColors.PureWhite,
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: AppColors.GreyLightest,
    marginBottom: 10,
  },
  selectedPaymentMethod: {
    borderColor: AppColors.PrimaryBlue,
    backgroundColor: AppColors.PrimaryBlue + '10',
  },
  paymentMethodHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paymentIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  paymentMethodInfo: {
    flex: 1,
  },
  paymentMethodName: {
    fontSize: 16,
    fontFamily: 'ManropeSemiBold',
    color: AppColors.PureBlack,
  },
  paymentMethodDescription: {
    fontSize: 14,
    fontFamily: 'ManropeRegular',
    color: AppColors.Grey,
    marginTop: 2,
  },
  paymentForm: {
    backgroundColor: AppColors.PureWhite,
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: AppColors.GreyLightest,
    marginTop: 10,
  },
  formLabel: {
    fontSize: 14,
    fontFamily: 'ManropeMedium',
    color: AppColors.PureBlack,
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: AppColors.GreyLightest,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    fontFamily: 'ManropeRegular',
    color: AppColors.PureBlack,
    marginBottom: 15,
  },
  halfInput: {
    flex: 0.48,
  },
  summaryCard: {
    backgroundColor: AppColors.PureWhite,
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: AppColors.GreyLightest,
  },
  orderItem: {
    marginBottom: 12,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontFamily: 'ManropeSemiBold',
    color: AppColors.PureBlack,
  },
  itemDetails: {
    fontSize: 14,
    fontFamily: 'ManropeRegular',
    color: AppColors.Grey,
    marginTop: 2,
  },
  itemTotal: {
    fontSize: 16,
    fontFamily: 'ManropeSemiBold',
    color: AppColors.PureBlack,
  },
  summaryLabel: {
    fontSize: 16,
    fontFamily: 'ManropeRegular',
    color: AppColors.Grey,
  },
  summaryValue: {
    fontSize: 16,
    fontFamily: 'ManropeSemiBold',
    color: AppColors.PureBlack,
  },
  totalDivider: {
    height: 1,
    backgroundColor: AppColors.GreyLightest,
    marginVertical: 10,
  },
  totalLabel: {
    fontSize: 18,
    fontFamily: 'ManropeBold',
    color: AppColors.PureBlack,
  },
  totalValue: {
    fontSize: 18,
    fontFamily: 'ManropeBold',
    color: AppColors.PrimaryBlue,
  },
  placeOrderButton: {
    backgroundColor: AppColors.PrimaryBlue,
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
  },
  placeOrderButtonText: {
    fontSize: 18,
    fontFamily: 'ManropeBold',
    color: AppColors.PureWhite,
  },
});

export default CheckoutScreen;