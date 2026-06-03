import { Category } from '../types';
import colors from '../theme/colors';

const categories: Category[] = [
  {
    id: 'you',
    name: 'You',
    icon: { library: 'Ionicons', name: 'person' },
    color: colors.teal,
  },
  {
    id: 'home',
    name: 'Home',
    icon: { library: 'MaterialCommunityIcons', name: 'home' },
    color: colors.coral,
  },
  {
    id: 'love',
    name: 'Love',
    icon: { library: 'Ionicons', name: 'heart' },
    color: colors.rose,
  },
  {
    id: 'family',
    name: 'Family',
    icon: { library: 'Feather', name: 'users' },
    color: colors.indigo,
  },
  {
    id: 'friends',
    name: 'Friends',
    icon: { library: 'Ionicons', name: 'people' },
    color: colors.amber,
  },
  {
    id: 'school',
    name: 'School',
    icon: { library: 'MaterialCommunityIcons', name: 'school' },
    color: colors.sky,
  },
];

export default categories;
