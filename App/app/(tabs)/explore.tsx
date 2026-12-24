import { StyleSheet, Image, Platform, View } from 'react-native';

import { Collapsible } from '@/components/Collapsible';
import { ExternalLink } from '@/components/ExternalLink';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { IconSymbol } from '@/components/ui/IconSymbol';

export default function TabTwoScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
      // You can replace this with your own image for the header
      headerImage={<Image source={require('@/assets/images/partial-react-logo.png')} style={styles.headerImage} />}
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">About Us</ThemedText>
      </ThemedView>

      <ThemedView style={styles.section}>
        <ThemedText type="subtitle">Your Comprehensive School Management Solution</ThemedText>
        <ThemedText>
          Welcome to our School Management System, designed to streamline and enhance the educational experience for students, teachers, and administrators alike. Our platform provides a robust set of tools to manage academic records, attendance, fees, communication, and much more, all in one intuitive interface.
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.section}>
        <ThemedText type="subtitle">Our Mission</ThemedText>
        <ThemedText>
          Our mission is to empower educational institutions with cutting-edge technology that simplifies administrative tasks, fosters better communication, and ultimately contributes to a more efficient and engaging learning environment. We believe in leveraging technology to unlock the full potential of every student and educator.
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.section}>
        <ThemedText type="subtitle">Why Choose Us?</ThemedText>
        <ThemedText style={styles.listItem}>
          <ThemedText style={styles.bullet}>• </ThemedText>
          <ThemedText style={styles.listItemTextBold}>Efficiency:</ThemedText> Automate routine tasks and reduce manual workload.
        </ThemedText>
        <ThemedText style={styles.listItem}>
          <ThemedText style={styles.bullet}>• </ThemedText>
          <ThemedText style={styles.listItemTextBold}>Accessibility:</ThemedText> Access critical information anytime, anywhere.
        </ThemedText>
        <ThemedText style={styles.listItem}>
          <ThemedText style={styles.bullet}>• </ThemedText>
          <ThemedText style={styles.listItemTextBold}>Communication:</ThemedText> Facilitate seamless interaction between all stakeholders.
        </ThemedText>
        <ThemedText style={styles.listItem}>
          <ThemedText style={styles.bullet}>• </ThemedText>
          <ThemedText style={styles.listItemTextBold}>Data Security:</ThemedText> Ensure the safety and privacy of sensitive data.
        </ThemedText>
        <ThemedText style={styles.listItem}>
          <ThemedText style={styles.bullet}>• </ThemedText>
          <ThemedText style={styles.listItemTextBold}>User-Friendly:</ThemedText> Intuitive design for easy navigation and adoption.
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.section}>
        <ThemedText type="subtitle">Contact Us</ThemedText>
        <ThemedText>
          For more information or support, please visit our website or contact our support team.
        </ThemedText>
        <ExternalLink href="https://winkites.com/" style={styles.link}>
          <ThemedText type="link">Visit Our Website</ThemedText>
        </ExternalLink>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 20,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  section: {
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 5,
  },
  bullet: {
    marginRight: 5,
    fontSize: 16, // Adjust as needed
  },
  listItemTextBold: {
    fontWeight: 'bold',
  },
  link: {
    marginTop: 10,
  },
});
