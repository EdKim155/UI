import { createContext, useContext, useState } from 'react';

const UserDataContext = createContext();

export const useUserData = () => {
  const context = useContext(UserDataContext);
  if (!context) {
    throw new Error('useUserData must be used within UserDataProvider');
  }
  return context;
};

export const UserDataProvider = ({ children }) => {
  const [userData, setUserData] = useState({
    childName: '',
    childAge: '',
    childGender: '',
    interests: '',
    wishes: '',
    videoOrientation: '', // 'vertical' or 'horizontal'
    avatarId: null,
  });

  const [telegramUser, setTelegramUser] = useState(null);

  const updateUserData = (key, value) => {
    setUserData(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const updateMultipleFields = (fields) => {
    setUserData(prev => ({
      ...prev,
      ...fields
    }));
  };

  const resetUserData = () => {
    setUserData({
      childName: '',
      childAge: '',
      childGender: '',
      interests: '',
      wishes: '',
      videoOrientation: '',
      avatarId: null,
    });
  };

  const isDataComplete = () => {
    return (
      userData.childName &&
      userData.childAge &&
      userData.interests &&
      userData.wishes &&
      userData.videoOrientation &&
      userData.avatarId !== null
    );
  };

  const value = {
    userData,
    telegramUser,
    setTelegramUser,
    updateUserData,
    updateMultipleFields,
    resetUserData,
    isDataComplete
  };

  return (
    <UserDataContext.Provider value={value}>
      {children}
    </UserDataContext.Provider>
  );
};
