import React, { useState } from 'react';
import {
  AppButton,
  AppText,
  CartProductQuantitySelector,
  QuickActionButton,
  Spacer,
} from '@app/components';
import {ACTIVE_BUTTON_OPACITY} from '@app/constants';
import {FlexContainer, MainContainer, PaddingContainer} from '@app/containers';
import {useCartStore} from '@app/store';
import {AppScreensParamsList} from '@app/types';
import {AppColors} from '@app/utils';
import {ArrowIcon} from '@assets/svg';
import {BottomTabScreenProps} from '@react-navigation/bottom-tabs';
import {ScrollView, StyleSheet, TouchableOpacity, View, Alert} from 'react-native';




const RenderOrderDetailsText = ({
  title,
  value,
}: {
  title: string;
  value: number;
}): JSX.Element => {
  return (
    <>
      <FlexContainer direction="row" position="rowBetween">
        <AppText color="LightGrey">{title}</AppText>
        <AppText color="GreyDark" fontFamily="ManropeMedium">
          {value === 0 ? 'Free' : `$${value.toFixed(2)}`}
        </AppText>
      </FlexContainer>
      <Spacer space={13} />
    </>
  );
};



type CartScreenProps = BottomTabScreenProps<AppScreensParamsList, 'Cart'>;

const CartScreen = ({navigation}: CartScreenProps): JSX.Element => {
  const store = useCartStore();
  const isCartEmpty = store.cart.length === 0;
  
  const getTotalCartPrice = (): number => {
    const totalCartPrice = store.cart.reduce((total, item) => {
      return total + item.quantity * item.product.price;
    }, 0);
    return totalCartPrice;
  };



  const handleCheckout = () => {
    // Pass delivery method to checkout screen
    // @ts-ignore
    navigation.navigate('CheckoutScreen', {
  
    });
  };

  const handleEditCart = () => {
    Alert.alert(
      'Edit Cart',
      'What would you like to do?',
      [
        {
          text: 'Clear All Items',
          style: 'destructive',
          onPress: () => {
            Alert.alert(
              'Clear Cart',
              'Are you sure you want to remove all items?',
              [
                {text: 'Cancel', style: 'cancel'},
                {text: 'Clear', style: 'destructive', onPress: () => store.clearCart()},
              ]
            );
          },
        },
        {text: 'Cancel', style: 'cancel'},
      ]
    );
  };

  return (
    <MainContainer style={{paddingHorizontal: 0}} fillHeight>
      <PaddingContainer>
        <FlexContainer direction="row" position="start">
          <QuickActionButton onPress={navigation.goBack}>
            <ArrowIcon fill={AppColors.GreyDark} height={12} width={12} />
          </QuickActionButton>
          <Spacer space={17} between />
          <AppText>{`Shopping Cart (${store.cart.length || 0})`}</AppText>
        </FlexContainer>
      </PaddingContainer>

      {isCartEmpty ? (
        <View style={styles.noItemsIndicator}>
          <AppText fontSize="extraLarge" style={styles.emptyCartText}>
            Uh oh, Looks like you haven't shopped anything!
          </AppText>
          <Spacer space={20} />
          <AppText>Add some items to your cart to continue shopping.</AppText>
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>
          <PaddingContainer style={{paddingVertical: 0}}>
            <Spacer space={30} />
            {store.cart.map(({product}, index) => {
              const isLastProduct = store.cart.length - 1 === index;
              return (
                <CartProductQuantitySelector
                  isLastProduct={isLastProduct}
                  key={product.id}
                  productDetails={product}
                />
              );
            })}
            <Spacer space={10} />
            
            {!isCartEmpty && (
              <FlexContainer position="end">
                <TouchableOpacity
                  activeOpacity={ACTIVE_BUTTON_OPACITY}
                  onPress={handleEditCart}>
                  <AppText color="PrimaryBlue">Edit</AppText>
                </TouchableOpacity>
              </FlexContainer>
            )}
            <Spacer space={30} />
    
          </PaddingContainer>
        </ScrollView>
      )}

      {!isCartEmpty && (
        <PaddingContainer style={styles.checkoutView}>
          <Spacer space={10} />
          <RenderOrderDetailsText title="Subtotal" value={getTotalCartPrice()} />
          
          <View style={styles.totalRow}>
            <FlexContainer direction="row" position="rowBetween">
              <AppText fontFamily="ManropeBold" fontSize="large">Total</AppText>
              <AppText fontFamily="ManropeBold" fontSize="large" color="PrimaryBlue">
               
              </AppText>
            </FlexContainer>
          </View>
          <Spacer space={30} />
          <AppButton onPress={handleCheckout}>
            Proceed To Checkout
          </AppButton>
        </PaddingContainer>
      )}
    </MainContainer>
  );
};

const styles = StyleSheet.create({
  checkoutView: {
    backgroundColor: AppColors.LightWhite,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
  noItemsIndicator: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  emptyCartText: {
    textAlign: 'center',
    lineHeight: 28,
  },
  totalRow: {
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: AppColors.LightGrey,
    marginTop: 10,
  },
  deliveryMethodContainer: {
    marginBottom: 20,
  },
  sectionTitle: {
    marginBottom: 10,
  },
  deliveryOption: {
    backgroundColor: AppColors.PureWhite,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: AppColors.LightGrey,
    marginBottom: 10,
  },
  selectedDeliveryOption: {
    borderColor: AppColors.PrimaryBlue,
    backgroundColor: '#F0F8FF', // Light blue tint
  },
  deliveryOptionContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  deliveryOptionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: AppColors.LightGrey,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedRadioButton: {
    borderColor: AppColors.PrimaryBlue,
  },
  radioButtonInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: AppColors.PrimaryBlue,
  },
});

export default CartScreen;