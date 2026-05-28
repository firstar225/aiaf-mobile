import React, { useState } from 'react';
import { View, Image, StyleSheet, Dimensions, TouchableOpacity, Modal, Text, FlatList } from 'react-native';
import { AIAF_COLORS, AIAF_RADIUS, AIAF_SPACING } from '../../constants';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface ImageGalleryProps {
  images: string[];
}

export function ImageGallery({ images }: ImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  if (!images.length) return null;

  return (
    <>
      <FlatList
        data={images}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <TouchableOpacity activeOpacity={0.9} onPress={() => setSelectedIndex(index)}>
            <Image source={{ uri: item }} style={styles.image} resizeMode="cover" />
          </TouchableOpacity>
        )}
        keyExtractor={(_, i) => String(i)}
      />
      <View style={styles.dots}>
        {images.map((_, i) => (
          <View key={i} style={[styles.dot, i === (selectedIndex ?? 0) && styles.dotActive]} />
        ))}
      </View>

      <Modal visible={selectedIndex !== null} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <TouchableOpacity style={styles.modalClose} onPress={() => setSelectedIndex(null)}>
            <Text style={styles.closeText}>✕</Text>
          </TouchableOpacity>
          {selectedIndex !== null && (
            <Image
              source={{ uri: images[selectedIndex] }}
              style={styles.modalImage}
              resizeMode="contain"
            />
          )}
          <View style={styles.modalDots}>
            {images.map((_, i) => (
              <View key={i} style={[styles.modalDot, i === selectedIndex && styles.modalDotActive]} />
            ))}
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  image: { width: SCREEN_WIDTH, height: 280 },
  dots: { flexDirection: 'row', justifyContent: 'center', position: 'absolute', bottom: 8, width: '100%', gap: 6 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: AIAF_COLORS.neutral[300] },
  dotActive: { backgroundColor: AIAF_COLORS.primary[500], width: 24 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.95)', justifyContent: 'center' },
  modalClose: { position: 'absolute', top: 50, right: 20, zIndex: 10, width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  closeText: { fontSize: 20, color: AIAF_COLORS.white, fontWeight: '700' },
  modalImage: { width: SCREEN_WIDTH, height: SCREEN_WIDTH },
  modalDots: { flexDirection: 'row', justifyContent: 'center', position: 'absolute', bottom: 40, width: '100%', gap: 8 },
  modalDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: AIAF_COLORS.neutral[600] },
  modalDotActive: { backgroundColor: AIAF_COLORS.white, width: 24 },
});
