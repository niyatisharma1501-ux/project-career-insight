import { createClient } from '@supabase/supabase-js';

// Read from env. Vite uses VITE_ prefixes for client-side bundle injection.
const supabaseUrl = (import.meta as any).env?.VITE_SUPABASE_URL || '';
const supabaseAnonKey = (import.meta as any).env?.VITE_SUPABASE_ANON_KEY || '';

// Check if credentials are valid and not placeholders
const isRealSupabaseConfigured = 
  supabaseUrl && 
  supabaseAnonKey && 
  !supabaseUrl.includes('placeholder') && 
  !supabaseUrl.includes('MY_') &&
  supabaseUrl.startsWith('https://');

// Local storage keys for Mock Client
const LS_PREFIX = 'career_insight_db_';
const getStorageItem = <T>(key: string, defaultValue: T): T => {
  try {
    const item = localStorage.getItem(LS_PREFIX + key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (e) {
    return defaultValue;
  }
};

const setStorageItem = <T>(key: string, value: T): void => {
  try {
    localStorage.setItem(LS_PREFIX + key, JSON.stringify(value));
  } catch (e) {
    console.error('Error writing to localStorage', e);
  }
};

// Types for Mock Auth
interface MockUser {
  id: string;
  email: string;
  user_metadata: {
    name?: string;
    avatar_url?: string;
    [key: string]: any;
  };
  created_at: string;
}

interface MockSession {
  access_token: string;
  user: MockUser;
  expires_at: number;
}

// Global Auth State listeners
const authListeners = new Set<(event: string, session: MockSession | null) => void>();

// Initialize mock database tables
const initializeMockDB = () => {
  if (!localStorage.getItem(LS_PREFIX + 'initialized')) {
    // Initial standard profile
    const initialProfile = {
      id: 'demo-student-id',
      email: 'niyati15sharma@gmail.com',
      name: 'Niyati Sharma',
      photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
      country: 'India',
      currentClass: 'Class 12',
      currentDegree: 'Senior Secondary',
      stream: 'Science PCM',
      interests: ['Artificial Intelligence', 'Software Development', 'Robotics'],
      dreamCareer: 'AI Research Specialist',
      preferredCountries: ['India', 'United States', 'Germany'],
      preferredBudget: 'Moderate',
      preferredStudyDestination: 'Abroad',
      skills: ['Python', 'Problem Solving', 'Mathematics'],
      created_at: new Date().toISOString()
    };

    setStorageItem('profiles', [initialProfile]);
    setStorageItem('bookmarks', [
      { id: 'bm-1', userId: 'demo-student-id', type: 'career', itemId: 'science_ai_ml_specialist', created_at: new Date().toISOString() },
      { id: 'bm-2', userId: 'demo-student-id', type: 'college', itemId: '1', created_at: new Date().toISOString() }
    ]);
    setStorageItem('applications', [
      { id: 'app-1', userId: 'demo-student-id', type: 'University', name: 'Indian Institute of Technology, Bombay', status: 'In Progress', deadline: '2026-11-30', notes: 'Preparing JEE Advanced score sheet and scholarship application forms.' },
      { id: 'app-2', userId: 'demo-student-id', type: 'Scholarship', name: 'KVPY Fellowships', status: 'Applied', deadline: '2026-08-15', notes: 'Interview cleared, waiting for merit list release.' }
    ]);
    setStorageItem('notifications', [
      { id: 'notif-1', userId: 'demo-student-id', title: '🎯 Goal Update', message: 'You are on track for your dream career in AI Specialization.', read: false, created_at: new Date().toISOString() },
      { id: 'notif-2', userId: 'demo-student-id', title: '⏳ Scholarship Deadline', message: 'KVPY Fellowship applications are closing soon! Check details.', read: false, created_at: new Date().toISOString() }
    ]);
    setStorageItem('assessments', [
      {
        id: 'quiz-1',
        userId: 'demo-student-id',
        scores: { realistic: 8, investigative: 10, artistic: 5, social: 7, enterprising: 9, conventional: 6 },
        primaryType: 'Investigative',
        secondaryType: 'Enterprising',
        streamMatch: 'Science PCM',
        created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
      }
    ]);
    setStorageItem('ai_chats', [
      { id: 'chat-1', userId: 'demo-student-id', sender: 'assistant', text: 'Hello! I am your Advanced AI Career Coach. I see your target is AI Research. Let’s map out your preparation roadmaps.', created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString() }
    ]);
    setStorageItem('feedback', []);
    setStorageItem('initialized', 'true');
  }
};

initializeMockDB();

// Mock Supabase Client implementation
class MockSupabaseClient {
  private currentSession: MockSession | null = null;

  constructor() {
    // Restore demo user session as default unless signed out
    const savedSession = getStorageItem<MockSession | null>('session', {
      access_token: 'mock-access-token-xyz',
      user: {
        id: 'demo-student-id',
        email: 'niyati15sharma@gmail.com',
        user_metadata: { name: 'Niyati Sharma', avatar_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150' },
        created_at: new Date().toISOString()
      },
      expires_at: Date.now() + 7 * 24 * 60 * 60 * 1000
    });
    this.currentSession = savedSession;
  }

  // Auth Namespace
  auth = {
    signUp: async ({ email, password, options }: any) => {
      await new Promise(resolve => setTimeout(resolve, 600));
      const users = getStorageItem<any[]>('profiles', []);
      if (users.some(u => u.email === email)) {
        return { data: { user: null, session: null }, error: { message: 'User already exists' } };
      }

      const id = 'user-' + Math.random().toString(36).substr(2, 9);
      const newUserProfile = {
        id,
        email,
        name: options?.data?.name || email.split('@')[0],
        photo: options?.data?.avatar_url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
        country: 'India',
        currentClass: 'Class 10',
        currentDegree: 'Secondary School',
        stream: 'General Secondary',
        interests: [],
        dreamCareer: '',
        preferredCountries: ['India'],
        preferredBudget: 'Moderate',
        preferredStudyDestination: 'Local',
        skills: [],
        created_at: new Date().toISOString()
      };

      users.push(newUserProfile);
      setStorageItem('profiles', users);

      const session: MockSession = {
        access_token: 'mock-token-' + id,
        user: {
          id,
          email,
          user_metadata: { name: newUserProfile.name, avatar_url: newUserProfile.photo },
          created_at: newUserProfile.created_at
        },
        expires_at: Date.now() + 7 * 24 * 60 * 60 * 1000
      };

      this.currentSession = session;
      setStorageItem('session', session);
      this.triggerAuthEvent('SIGNED_IN', session);

      return { data: { user: session.user, session }, error: null };
    },

    signInWithPassword: async ({ email, password }: any) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      const users = getStorageItem<any[]>('profiles', []);
      const userProfile = users.find(u => u.email === email);

      if (!userProfile) {
        // Create user on-the-fly for seamless prototyping and testing
        return this.auth.signUp({
          email,
          password,
          options: { data: { name: email.split('@')[0] } }
        });
      }

      const session: MockSession = {
        access_token: 'mock-token-' + userProfile.id,
        user: {
          id: userProfile.id,
          email: userProfile.email,
          user_metadata: { name: userProfile.name, avatar_url: userProfile.photo },
          created_at: userProfile.created_at
        },
        expires_at: Date.now() + 7 * 24 * 60 * 60 * 1000
      };

      this.currentSession = session;
      setStorageItem('session', session);
      this.triggerAuthEvent('SIGNED_IN', session);

      return { data: { user: session.user, session }, error: null };
    },

    signOut: async () => {
      await new Promise(resolve => setTimeout(resolve, 300));
      this.currentSession = null;
      setStorageItem('session', null);
      this.triggerAuthEvent('SIGNED_OUT', null);
      return { error: null };
    },

    getSession: async () => {
      return { data: { session: this.currentSession }, error: null };
    },

    getUser: async () => {
      return { data: { user: this.currentSession?.user || null }, error: null };
    },

    onAuthStateChange: (callback: any) => {
      authListeners.add(callback);
      // Immediately call with current session
      callback('SIGNED_IN', this.currentSession);
      return {
        data: {
          subscription: {
            unsubscribe: () => {
              authListeners.delete(callback);
            }
          }
        }
      };
    },

    resetPasswordForEmail: async (email: string, options?: any) => {
      await new Promise(resolve => setTimeout(resolve, 400));
      return { data: {}, error: null };
    },

    updateUser: async (attributes: any) => {
      if (!this.currentSession) return { data: null, error: { message: 'Not logged in' } };
      const user = this.currentSession.user;
      user.user_metadata = { ...user.user_metadata, ...attributes.data };
      this.currentSession.user = user;
      setStorageItem('session', this.currentSession);
      return { data: { user }, error: null };
    }
  };

  private triggerAuthEvent(event: string, session: MockSession | null) {
    authListeners.forEach(listener => listener(event, session));
  }

  // Database Query Builder Simulator
  from(table: string) {
    const getTableData = (): any[] => {
      switch (table) {
        case 'profiles':
        case 'users':
          return getStorageItem<any[]>('profiles', []);
        case 'bookmarks':
          return getStorageItem<any[]>('bookmarks', []);
        case 'applications':
        case 'application_tracker':
          return getStorageItem<any[]>('applications', []);
        case 'notifications':
          return getStorageItem<any[]>('notifications', []);
        case 'assessments':
        case 'career_assessments':
          return getStorageItem<any[]>('assessments', []);
        case 'ai_chats':
          return getStorageItem<any[]>('ai_chats', []);
        case 'feedback':
        case 'user_feedback':
          return getStorageItem<any[]>('feedback', []);
        default:
          return getStorageItem<any[]>(table, []);
      }
    };

    const saveTableData = (data: any[]): void => {
      switch (table) {
        case 'profiles':
        case 'users':
          setStorageItem('profiles', data);
          break;
        case 'bookmarks':
          setStorageItem('bookmarks', data);
          break;
        case 'applications':
        case 'application_tracker':
          setStorageItem('applications', data);
          break;
        case 'notifications':
          setStorageItem('notifications', data);
          break;
        case 'assessments':
        case 'career_assessments':
          setStorageItem('assessments', data);
          break;
        case 'ai_chats':
          setStorageItem('ai_chats', data);
          break;
        case 'feedback':
        case 'user_feedback':
          setStorageItem('feedback', data);
          break;
        default:
          setStorageItem(table, data);
          break;
      }
    };

    let queryData = [...getTableData()];

    const queryBuilder = {
      select: (columns: string = '*') => {
        // In simulation, we just keep the array
        return queryBuilder;
      },

      insert: async (newData: any) => {
        await new Promise(resolve => setTimeout(resolve, 200));
        const currentData = getTableData();
        const itemsToInsert = Array.isArray(newData) ? newData : [newData];
        
        const preparedItems = itemsToInsert.map(item => ({
          id: item.id || 'id-' + Math.random().toString(36).substr(2, 9),
          created_at: new Date().toISOString(),
          ...item
        }));

        const updatedTable = [...currentData, ...preparedItems];
        saveTableData(updatedTable);
        return { data: preparedItems, error: null };
      },

      update: async (updatedFields: any) => {
        await new Promise(resolve => setTimeout(resolve, 250));
        // Find matching item based on filters applied before update
        const tableData = getTableData();
        let affectedRows: any[] = [];
        
        const updatedTableData = tableData.map(item => {
          let matches = true;
          for (const [key, val] of Object.entries(filterConditions)) {
            if (item[key] !== val) matches = false;
          }
          if (matches) {
            const updatedItem = { ...item, ...updatedFields, updated_at: new Date().toISOString() };
            affectedRows.push(updatedItem);
            return updatedItem;
          }
          return item;
        });

        saveTableData(updatedTableData);
        return { data: affectedRows, error: null };
      },

      delete: async () => {
        await new Promise(resolve => setTimeout(resolve, 200));
        const tableData = getTableData();
        const deletedRows: any[] = [];
        
        const remainingTableData = tableData.filter(item => {
          let matches = true;
          for (const [key, val] of Object.entries(filterConditions)) {
            if (item[key] !== val) matches = false;
          }
          if (matches) {
            deletedRows.push(item);
            return false; // exclude
          }
          return true; // keep
        });

        saveTableData(remainingTableData);
        return { data: deletedRows, error: null };
      },

      eq: (column: string, value: any) => {
        filterConditions[column] = value;
        queryData = queryData.filter(item => item[column] === value);
        return queryBuilder;
      },

      order: (column: string, { ascending = true } = {}) => {
        queryData.sort((a, b) => {
          if (a[column] < b[column]) return ascending ? -1 : 1;
          if (a[column] > b[column]) return ascending ? 1 : -1;
          return 0;
        });
        return queryBuilder;
      },

      single: async () => {
        await new Promise(resolve => setTimeout(resolve, 100));
        if (queryData.length === 0) {
          return { data: null, error: { message: 'Row not found', code: 'PGRST116' } };
        }
        return { data: queryData[0], error: null };
      },

      // Standard async terminator to return list of rows
      then: (onfulfilled: any) => {
        return Promise.resolve({ data: queryData, error: null }).then(onfulfilled);
      }
    };

    const filterConditions: Record<string, any> = {};

    return queryBuilder;
  }

  // Storage Namespace
  storage = {
    from: (bucket: string) => ({
      upload: async (path: string, file: File) => {
        await new Promise(resolve => setTimeout(resolve, 500));
        // Return a mock public URL
        const mockUrl = URL.createObjectURL(file);
        return { data: { path, publicUrl: mockUrl }, error: null };
      },
      getPublicUrl: (path: string) => {
        // Return a standard stock avatar or user picture based on path
        return { data: { publicUrl: path.startsWith('avatar') ? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150' : 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150' } };
      }
    })
  };
}

// Instantiation of the active Supabase client
export const supabase = isRealSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : (new MockSupabaseClient() as any);

// Check configuration status
export const isSupabaseConfigured = isRealSupabaseConfigured;
