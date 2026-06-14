import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { COLORS } from '@/constants/colors';

interface CategoryItemProps {
  category: string;
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

const CategoryItem: React.FC<CategoryItemProps> = ({ category, selectedCategory, onSelectCategory }) => {
  const isSelected = category === selectedCategory;

  return (
    <TouchableOpacity
      style={[
        styles.categoryButton,
        isSelected ? styles.categoryButtonActive : styles.categoryButtonInactive
      ]}
      onPress={() => onSelectCategory(category)}
    >
      <Text style={[
        styles.categoryText,
        isSelected ? styles.categoryTextActive : styles.categoryTextInactive
      ]}>
        {category.toUpperCase()}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: COLORS.primary || '#007AFF', 
  },
  categoryButtonActive: {
    backgroundColor: COLORS.primary || '#007AFF',
  },
  categoryButtonInactive: {
    backgroundColor: 'transparent',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
  },
  categoryTextActive: {
    color: '#FFFFFF',
  },
  categoryTextInactive: {
    color: COLORS.primary || '#007AFF',
  }
});

export default CategoryItem;
