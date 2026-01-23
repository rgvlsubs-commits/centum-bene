import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [group, setGroup] = useState(null);
  const [trackingStartDate, setTrackingStartDate] = useState(null);
  const [sleepTargets, setSleepTargets] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    // TODO: Replace with Supabase auth check
    const storedUser = localStorage.getItem('longevity_user');
    const storedGroup = localStorage.getItem('longevity_group');
    const storedTrackingStart = localStorage.getItem('longevity_tracking_start');
    const storedSleepTargets = localStorage.getItem('longevity_sleep_targets');

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    if (storedGroup) {
      setGroup(JSON.parse(storedGroup));
    }
    if (storedTrackingStart) {
      setTrackingStartDate(storedTrackingStart);
    }
    if (storedSleepTargets) {
      setSleepTargets(JSON.parse(storedSleepTargets));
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
    setTrackingStartDate(null);
    setSleepTargets(null);
    localStorage.removeItem('longevity_user');
    localStorage.removeItem('longevity_group');
    localStorage.removeItem('longevity_tracking_start');
    localStorage.removeItem('longevity_sleep_targets');
  };

  const startTracking = async (startDate, targets = {}) => {
    setTrackingStartDate(startDate);
    localStorage.setItem('longevity_tracking_start', startDate);

    // Store sleep targets
    if (targets.bedtimeTarget && targets.wakeTarget) {
      setSleepTargets(targets);
      localStorage.setItem('longevity_sleep_targets', JSON.stringify(targets));
    }

    // Update user with tracking start date and sleep targets
    const updatedUser = { ...user, trackingStartDate: startDate, sleepTargets: targets };
    setUser(updatedUser);
    localStorage.setItem('longevity_user', JSON.stringify(updatedUser));

    return startDate;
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
    trackingStartDate,
    sleepTargets,
    isLoading,
    isAuthenticated: !!user,
    hasGroup: !!group,
    isTracking: !!trackingStartDate,
    login,
    signup,
    logout,
    createGroup,
    joinGroup,
    startTracking,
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
