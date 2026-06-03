export interface Category {
  id: string;
  name: string;
  icon: {
    library: 'Ionicons' | 'MaterialCommunityIcons' | 'Feather';
    name: string;
  };
  color: string;
}

export interface Message {
  id: string;
  categoryId: string;
  text: string;
  date?: string; // ISO string
}
