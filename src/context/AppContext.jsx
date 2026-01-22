import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [group, setGroup] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    // TODO: Replace with Supabase auth check
    const storedUser = localStorage.getItem('longevity_user');
    const storedGroup = localStorage.getItem('longevity_group');

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    if (storedGroup) {
      setGroup(JSON.parse(storedGroup));
    }
    setIsLoading(false);
  }, []);

  const login = async (email, password) => {
    // TODO: Replace with Supabase auth
    const mockUser = {
      id: '1',
      email,
      name: 'You',
      avatar: 'ME',
    };
    setUser(mockUser);
    localStorage.setItem('longevity_user', JSON.stringify(mockUser));
    return mockUser;
  };

  const signup = async (name, email, password) => {
    // TODO: Replace with Supabase auth
    const mockUser = {
      id: '1',
      email,
      name,
      avatar: name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2),
    };
    setUser(mockUser);
    localStorage.setItem('longevity_user', JSON.stringify(mockUser));
    return mockUser;
  };

  const logout = async () => {
    setUser(null);
    setGroup(null);
    localStorage.removeItem('longevity_user');
    localStorage.removeItem('longevity_group');
  };

  const createGroup = async (groupName) => {
    // Generate a random 6-character code
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    const newGroup = {
      id: '1',
      name: groupName,
      code,
      members: [user],
    };

    setGroup(newGroup);
    localStorage.setItem('longevity_group', JSON.stringify(newGroup));
    return newGroup;
  };

  const joinGroup = async (code) => {
    // TODO: Replace with Supabase lookup
    const mockGroup = {
      id: '1',
      name: 'The Longevity Squad',
      code,
      members: [],
    };

    setGroup(mockGroup);
    localStorage.setItem('longevity_group', JSON.stringify(mockGroup));
    return mockGroup;
  };

  const value = {
    user,
    group,
    isLoading,
    isAuthenticated: !!user,
    hasGroup: !!group,
    login,
    signup,
    logout,
    createGroup,
    joinGroup,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export default AppContext;
