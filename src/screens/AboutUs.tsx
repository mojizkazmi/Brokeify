import React from 'react';
import {
  View,
  StyleSheet,
  Image,
  ScrollView,
} from 'react-native';
import {BottomTabScreenProps} from '@react-navigation/bottom-tabs';

import {AppText, Spacer} from '@app/components';
import {FlexContainer, MainContainer, PaddingContainer} from '@app/containers';
import {AppColors} from '@app/utils';
import {AppScreensParamsList} from '@app/types';

type AboutUsScreenProps = BottomTabScreenProps<AppScreensParamsList, 'AboutUsScreen'>;

export default ({navigation}: AboutUsScreenProps): JSX.Element => {
  return (
    <MainContainer>
      <PaddingContainer>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Header */}
          <FlexContainer position="center" direction="column">
            <AppText style={styles.headerTitle}>About Us</AppText>
            <Spacer space={20} />
          </FlexContainer>

          {/* Logo Section */}
          <View style={styles.logoContainer}>
            <Image
              source={require('@assets/images/icon.png')}
              style={styles.logo}
              resizeMode="contain"
            />
            <Spacer space={20} />
                         <AppText style={styles.appName}>Brokeify</AppText>
             <AppText style={styles.tagline}>Grocery at Your Doorstep</AppText>
          </View>

          <Spacer space={30} />

          {/* Description Section */}
          <View style={styles.descriptionContainer}>
            <AppText style={styles.sectionTitle}>Our Story</AppText>
            <Spacer space={15} />
                         <AppText style={styles.descriptionText}>
               Welcome to Brokeify, your trusted partner for all your grocery needs. We understand that in today's fast-paced world, convenience is key. That's why we've created a seamless shopping experience that brings fresh, quality groceries right to your doorstep.
             </AppText>
            <Spacer space={20} />
            
            <AppText style={styles.sectionTitle}>What We Offer</AppText>
            <Spacer space={15} />
            <AppText style={styles.descriptionText}>
              • Fresh groceries and household essentials{'\n'}
              • Wide selection of products from trusted brands{'\n'}
              • Fast and reliable delivery service{'\n'}
              • Secure payment options including EasyPaisa and JazzCash{'\n'}
              • User-friendly mobile app for easy shopping{'\n'}
              • Excellent customer support
            </AppText>
            <Spacer space={20} />

            <AppText style={styles.sectionTitle}>Our Mission</AppText>
            <Spacer space={15} />
                         <AppText style={styles.descriptionText}>
               At Brokeify, our mission is to make grocery shopping effortless and enjoyable. We believe that everyone deserves access to fresh, quality products without the hassle of visiting crowded stores. We're committed to providing exceptional service and building lasting relationships with our customers.
             </AppText>
            <Spacer space={20} />

                         <AppText style={styles.sectionTitle}>Why Choose Brokeify?</AppText>
            <Spacer space={15} />
            <AppText style={styles.descriptionText}>
              • Convenience: Shop from anywhere, anytime{'\n'}
              • Quality: We partner with the best suppliers{'\n'}
              • Speed: Quick delivery to your location{'\n'}
              • Safety: Contactless delivery options{'\n'}
              • Support: 24/7 customer assistance{'\n'}
              • Trust: Secure and reliable platform
            </AppText>
          </View>

          <Spacer space={20} />
        </ScrollView>
      </PaddingContainer>
    </MainContainer>
  );
};

const styles = StyleSheet.create({
  headerTitle: {
    fontSize: 28,
    fontFamily: 'ManropeBold',
    color: AppColors.PureBlack,
    textAlign: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  logo: {
    width: 120,
    height: 120,
  },
  appName: {
    fontSize: 32,
    fontFamily: 'ManropeBold',
    color: AppColors.PrimaryBlue,
    textAlign: 'center',
  },
  tagline: {
    fontSize: 18,
    fontFamily: 'ManropeMedium',
    color: AppColors.Grey,
    textAlign: 'center',
    marginTop: 5,
  },
  descriptionContainer: {
    backgroundColor: AppColors.PureWhite,
    borderRadius: 15,
    padding: 20,
    shadowColor: AppColors.PureBlack,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'ManropeBold',
    color: AppColors.PureBlack,
    marginBottom: 5,
  },
  descriptionText: {
    fontSize: 16,
    fontFamily: 'ManropeRegular',
    color: AppColors.Grey,
    lineHeight: 24,
  },

});
