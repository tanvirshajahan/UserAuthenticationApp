
export const validatePassword = (password: string) => {
    if (!password || password.trim().length <6) {
      return false;
    }
    
    return true;
  };

export  const validateEmail = (email: string) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      return false;
    }
    return true;
  };