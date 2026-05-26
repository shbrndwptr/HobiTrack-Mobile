import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://gqfmoufhtymmqgtwexzw.supabase.co'; // ganti ini 
const supabaseAnonKey = 'sb_publishable_xkGh4SFLTyrhUjPp0zZfdQ_xwkVlzZ6'; // ganti ini

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});