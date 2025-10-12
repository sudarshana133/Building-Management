import axios from 'axios';
import MockAdapter from 'axios-mock-adapter';
import * as SecureStore from 'expo-secure-store';
import { Role } from '@/types/shared/userInfo';
import {
  handleLoginWithEmail,
  handleSignup,
  getProfile,
  updateProfile
} from '../index';
import { BACKEND_URL } from '@/api';
import * as tokenUtils from '@/utils/token';

// Create axios mock
const mock = new MockAdapter(axios);

// Mock SecureStore
jest.mock('expo-secure-store');

describe('Auth API', () => {
  beforeEach(() => {
    mock.reset();
    jest.clearAllMocks();
  });

  describe('handleLoginWithEmail', () => {
    it('should successfully login with valid credentials', async () => {
      const mockResponse = {
        success: true,
        data: {
          accessToken: 'mock-access-token',
          refreshToken: 'mock-refresh-token',
        },
      };

      mock.onPost(`${BACKEND_URL}/auth/login`).reply(200, mockResponse);

      const result = await handleLoginWithEmail(
        'test@example.com',
        'password123',
        Role.Manager
      );

      expect(result).toEqual(mockResponse);
      expect(mock.history.post[0].data).toEqual(
        JSON.stringify({
          identifier: 'test@example.com',
          password: 'password123',
          role: Role.Manager,
        })
      );
    });

    it('should throw error on login failure', async () => {
      mock.onPost(`${BACKEND_URL}/auth/login`).reply(401, {
        success: false,
        message: 'Invalid credentials',
      });

      await expect(
        handleLoginWithEmail('test@example.com', 'wrongpassword', Role.Manager)
      ).rejects.toThrow('Login failed');
    });

    it('should handle network errors', async () => {
      mock.onPost(`${BACKEND_URL}/auth/login`).networkError();

      await expect(
        handleLoginWithEmail('test@example.com', 'password123', Role.Manager)
      ).rejects.toThrow('Login failed');
    });
  });

  describe('handleSignup', () => {
    const mockUserDetails = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      phone: '+1234567890',
      password: 'password123',
      dob: new Date('1990-01-01'),
      gender: 'Male',
    };

    it('should successfully signup with valid user details', async () => {
      const mockResponse = {
        success: true,
        data: {
          accessToken: 'mock-access-token',
          refreshToken: 'mock-refresh-token',
        },
      };

      mock.onPost(`${BACKEND_URL}/auth/signup`).reply(200, mockResponse);

      const result = await handleSignup(mockUserDetails, Role.Manager);

      expect(result).toEqual(mockResponse);
      const requestData = JSON.parse(mock.history.post[0].data);
      expect(requestData.email).toBe('john@example.com');
      expect(requestData.role).toBe(Role.Manager);
      expect(requestData.dob).toBeDefined();
    });

    it('should throw error with proper message when email already exists', async () => {
      const mockError = {
        success: false,
        message: 'Email already registered',
      };

      mock.onPost(`${BACKEND_URL}/auth/signup`).reply(409, mockError);

      await expect(
        handleSignup(mockUserDetails, Role.Tenant)
      ).rejects.toThrow('Email already registered');
    });

    it('should format date of birth correctly', async () => {
      const mockResponse = {
        success: true,
        data: {
          accessToken: 'mock-access-token',
          refreshToken: 'mock-refresh-token',
        },
      };

      mock.onPost(`${BACKEND_URL}/auth/signup`).reply(200, mockResponse);

      await handleSignup(mockUserDetails, Role.Manager);

      const requestData = JSON.parse(mock.history.post[0].data);
      // Check that dob is formatted as a string (not a Date object)
      expect(typeof requestData.dob).toBe('string');
    });
  });

  describe('getProfile', () => {
    const mockProfileData = {
      id: '123',
      email: 'test@example.com',
      phone: '+1234567890',
      firstName: 'John',
      lastName: 'Doe',
      role: 'MANAGER',
      accountStatus: 'ACTIVE',
      emailVerified: true,
      phoneVerified: true,
      profileImageUrl: null,
      dateOfBirth: '1990-01-01',
      createdAt: '2024-01-01',
      lastLogin: '2024-01-10',
      fullName: 'John Doe',
      verificationComplete: true,
      gender: 'Male',
    };

    it('should successfully get profile with valid token', async () => {
      const mockToken = 'valid-access-token';
      (SecureStore.getItemAsync as jest.Mock).mockResolvedValue(mockToken);
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      mock.onGet(`${BACKEND_URL}/auth/profile`).reply(200, {
        success: true,
        data: mockProfileData,
        message: 'Profile fetched successfully',
      });

      const result = await getProfile();

      expect(result).toEqual(mockProfileData);
      expect(mock.history.get[0].headers?.Authorization).toBe(`Bearer ${mockToken}`);
    });

    it('should return null when token is missing', async () => {
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(null);

      const result = await getProfile();

      expect(result).toBeNull();
      expect(mock.history.get.length).toBe(0);
    });

    it('should handle 401 unauthorized and trigger authentication failure', async () => {
      const mockToken = 'invalid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);
      const handleAuthFailureSpy = jest.spyOn(tokenUtils, 'handleAuthenticationFailure').mockResolvedValue();

      mock.onGet(`${BACKEND_URL}/auth/profile`).reply(401, {
        success: false,
        message: 'Unauthorized',
      });

      const result = await getProfile();

      expect(result).toBeNull();
      expect(handleAuthFailureSpy).toHaveBeenCalled();
    });

    it('should return null on network error', async () => {
      const mockToken = 'valid-access-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      mock.onGet(`${BACKEND_URL}/auth/profile`).networkError();

      const result = await getProfile();

      expect(result).toBeNull();
    });
  });

  describe('updateProfile', () => {
    const mockUpdateData = {
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane@example.com',
      phone: '+9876543210',
      gender: 'Female',
      dateOfBirth: '1995-05-15',
    };

    it('should successfully update profile with valid data', async () => {
      const mockToken = 'valid-access-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      mock.onPut(`${BACKEND_URL}/auth/update-contact`).reply(200, {
        success: true,
        message: 'Profile updated successfully',
      });

      await updateProfile(mockUpdateData);

      expect(mock.history.put[0].headers?.Authorization).toBe(`Bearer ${mockToken}`);
      expect(JSON.parse(mock.history.put[0].data)).toEqual(mockUpdateData);
    });

    it('should throw error when token is missing', async () => {
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(null);

      await expect(updateProfile(mockUpdateData)).rejects.toThrow();
    });

    it('should handle 401 unauthorized and trigger authentication failure', async () => {
      const mockToken = 'invalid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);
      const handleAuthFailureSpy = jest.spyOn(tokenUtils, 'handleAuthenticationFailure').mockResolvedValue();

      mock.onPut(`${BACKEND_URL}/auth/update-contact`).reply(401, {
        success: false,
        message: 'Unauthorized',
      });

      await expect(updateProfile(mockUpdateData)).rejects.toThrow(
        'Updating profile failed'
      );
      expect(handleAuthFailureSpy).toHaveBeenCalled();
    });

    it('should throw error on server error', async () => {
      const mockToken = 'valid-access-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      mock.onPut(`${BACKEND_URL}/auth/update-contact`).reply(500, {
        success: false,
        message: 'Internal server error',
      });

      await expect(updateProfile(mockUpdateData)).rejects.toThrow(
        'Updating profile failed'
      );
    });

    it('should allow partial profile updates', async () => {
      const mockToken = 'valid-access-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      const partialUpdate = {
        firstName: 'UpdatedName',
        gender: 'Male',
        dateOfBirth: '1990-01-01',
      };

      mock.onPut(`${BACKEND_URL}/auth/update-contact`).reply(200, {
        success: true,
        message: 'Profile updated successfully',
      });

      await updateProfile(partialUpdate);

      expect(JSON.parse(mock.history.put[0].data)).toEqual(partialUpdate);
    });
  });
});
