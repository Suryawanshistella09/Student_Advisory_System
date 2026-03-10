import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // { type: 'faculty' | 'student', name: string, id: string }

  const loginFaculty = (email, password) => {
    // Mock faculty login
    setUser({
      type: 'faculty',
      name: 'Dr. John Smith',
      email: email,
      id: 'FAC001'
    });
  };

  const loginStudent = (studentId, password) => {
    // Mock student login
    setUser({
      type: 'student',
      name: 'Alice Johnson',
      studentId: studentId,
      id: 'STU001',
      class: 'Grade 10'
    });
  };

  const logout = () => {
    setUser(null);
  };

  const value = {
    user,
    loginFaculty,
    loginStudent,
    logout,
    isAuthenticated: !!user,
    isFaculty: user?.type === 'faculty',
    isStudent: user?.type === 'student',
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
