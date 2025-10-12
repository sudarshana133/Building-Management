import axios from 'axios';
import MockAdapter from 'axios-mock-adapter';
import { BACKEND_URL } from '@/api';
import * as tokenUtils from '@/utils/token';
import {
  searchTenantsFromApi,
  connectTenantToProperty,
  getTenants,
  getTenant,
  getAllTenants,
} from '../tenant';
import { AddTenantRequest } from '../types';

const mock = new MockAdapter(axios);

describe('Tenant API', () => {
  beforeEach(() => {
    mock.reset();
    jest.clearAllMocks();
  });

  describe('searchTenantsFromApi', () => {
    it('should successfully search tenants with a search term', async () => {
      const mockToken = 'valid-token';
      const searchTerm = 'john';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      const mockResponse = {
        success: true,
        data: [
          {
            id: 'tenant-1',
            firstName: 'John',
            lastName: 'Doe',
            email: 'john@example.com',
            phone: '+1234567890',
            fullName: 'John Doe',
            role: 'TENANT',
            accountStatus: 'ACTIVE',
            emailVerified: true,
            phoneVerified: true,
            profileImageUrl: null,
            dateOfBirth: '1990-01-01',
            gender: 'Male',
            createdAt: '2024-01-01',
            lastLogin: '2024-01-10',
            verificationComplete: true,
            accountActive: true,
            accountNonLocked: true,
            accountLockedUntil: null,
            failedLoginAttempts: 0,
            passwordResetToken: null,
            passwordResetExpires: null,
            emailVerificationToken: null,
            phoneVerificationCode: null,
            createdBy: null,
            updatedAt: '2024-01-01',
          },
        ],
        message: 'Tenants found',
        path: null,
        errors: null,
        timestamp: '2024-01-01',
      };

      mock
        .onGet(`${BACKEND_URL}/tenants/search/global?searchText=${searchTerm}`)
        .reply(200, mockResponse);

      const result = await searchTenantsFromApi(searchTerm);

      expect(result).toEqual(mockResponse);
      expect(result.data).toHaveLength(1);
      expect(result.data[0].fullName).toContain('John');
      expect(mock.history.get[0].headers?.Authorization).toBe(`Bearer ${mockToken}`);
    });

    it('should return empty array when no tenants match', async () => {
      const mockToken = 'valid-token';
      const searchTerm = 'nonexistent';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      const mockResponse = {
        success: true,
        data: [],
        message: 'No tenants found',
        path: null,
        errors: null,
        timestamp: '2024-01-01',
      };

      mock
        .onGet(`${BACKEND_URL}/tenants/search/global?searchText=${searchTerm}`)
        .reply(200, mockResponse);

      const result = await searchTenantsFromApi(searchTerm);

      expect(result.data).toHaveLength(0);
    });

    it('should handle 401 unauthorized', async () => {
      const mockToken = 'invalid-token';
      const searchTerm = 'john';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);
      const handleAuthFailureSpy = jest.spyOn(tokenUtils, 'handleAuthenticationFailure').mockResolvedValue();

      mock.onGet(`${BACKEND_URL}/tenants/search/global?searchText=${searchTerm}`).reply(401);

      await expect(searchTenantsFromApi(searchTerm)).rejects.toThrow(
        'Some error occured while searching tenants'
      );
      expect(handleAuthFailureSpy).toHaveBeenCalled();
    });

    it('should throw error when token is missing', async () => {
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(null);

      await expect(searchTenantsFromApi('john')).rejects.toThrow();
    });
  });

  describe('connectTenantToProperty', () => {
    const mockConnectionData: AddTenantRequest = {
      tenantEmail: 'tenant@example.com',
      apartmentId: 'unit-123',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      monthlyRent: 2000,
      securityDeposit: 4000,
    };

    it('should successfully connect tenant to property', async () => {
      const mockToken = 'valid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      const mockResponse = {
        success: true,
        data: {
          id: 'connection-123',
          tenantEmail: 'tenant@example.com',
          apartmentId: 'unit-123',
          startDate: '2024-01-01',
          endDate: '2024-12-31',
          monthlyRent: 2000,
          securityDeposit: 4000,
        },
        message: 'Tenant connected successfully',
        path: null,
        errors: null,
        timestamp: '2024-01-01',
      };

      mock.onPost(`${BACKEND_URL}/tenants/connect`).reply(200, mockResponse);

      const result = await connectTenantToProperty(mockConnectionData);

      expect(result).toEqual(mockResponse);
      const requestData = JSON.parse(mock.history.post[0].data);
      expect(requestData.tenantEmail).toBe('tenant@example.com');
      expect(requestData.monthlyRent).toBe(2000);
      expect(mock.history.post[0].headers?.Authorization).toBe(`Bearer ${mockToken}`);
    });

    it('should throw specific error message when tenant is already connected', async () => {
      const mockToken = 'valid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      mock.onPost(`${BACKEND_URL}/tenants/connect`).reply(409, {
        success: false,
        message: 'Tenant is already connected to this unit',
      });

      await expect(connectTenantToProperty(mockConnectionData)).rejects.toThrow(
        'Tenant is already connected to this unit'
      );
    });

    it('should throw error when tenant email does not exist', async () => {
      const mockToken = 'valid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      mock.onPost(`${BACKEND_URL}/tenants/connect`).reply(404, {
        success: false,
        message: 'Tenant not found',
      });

      await expect(connectTenantToProperty(mockConnectionData)).rejects.toThrow('Tenant not found');
    });

    it('should handle 401 unauthorized', async () => {
      const mockToken = 'invalid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);
      const handleAuthFailureSpy = jest.spyOn(tokenUtils, 'handleAuthenticationFailure').mockResolvedValue();

      mock.onPost(`${BACKEND_URL}/tenants/connect`).reply(401);

      await expect(connectTenantToProperty(mockConnectionData)).rejects.toThrow(
        'Failed to connect tenant'
      );
      expect(handleAuthFailureSpy).toHaveBeenCalled();
    });

    it('should throw error when token is missing', async () => {
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(null);

      await expect(connectTenantToProperty(mockConnectionData)).rejects.toThrow();
    });
  });

  describe('getTenants', () => {
    it('should successfully fetch all connected tenants', async () => {
      const mockToken = 'valid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      const mockResponse = {
        success: true,
        data: [
          {
            apartmentId: 'unit-1',
            tenantId: 'tenant-1',
            tenantName: 'John Doe',
            tenantEmail: 'john@example.com',
            tenantPhone: '+1234567890',
            tenantImage: null,
            propertyId: 'prop-1',
            propertyName: 'Test Building',
            propertyAddress: '123 Main St',
            unitName: 'A101',
            rentAmount: 2000,
            securityDeposit: 4000,
            rentStart: '2024-01-01',
            rentEnd: '2024-12-31',
            paymentFrequency: 'MONTHLY',
            isActive: true,
            lastPaidOn: '2024-01-01',
            notes: null,
          },
          {
            apartmentId: 'unit-2',
            tenantId: 'tenant-2',
            tenantName: 'Jane Smith',
            tenantEmail: 'jane@example.com',
            tenantPhone: '+9876543210',
            tenantImage: 'photo.jpg',
            propertyId: 'prop-2',
            propertyName: 'Another Building',
            propertyAddress: '456 Oak Ave',
            unitName: 'B202',
            rentAmount: 1800,
            securityDeposit: 3600,
            rentStart: '2024-02-01',
            rentEnd: '2024-12-31',
            paymentFrequency: 'MONTHLY',
            isActive: true,
            lastPaidOn: null,
            notes: 'Good tenant',
          },
        ],
        message: 'Tenants fetched successfully',
        path: null,
        errors: null,
        timestamp: '2024-01-01',
      };

      mock.onGet(`${BACKEND_URL}/tenants/connections`).reply(200, mockResponse);

      const result = await getTenants();

      expect(result).toEqual(mockResponse);
      expect(result.data).toHaveLength(2);
      expect(result.data[0].tenantName).toBe('John Doe');
      expect(result.data[1].tenantName).toBe('Jane Smith');
    });

    it('should handle empty tenant list', async () => {
      const mockToken = 'valid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      const mockResponse = {
        success: true,
        data: [],
        message: 'No tenants found',
        path: null,
        errors: null,
        timestamp: '2024-01-01',
      };

      mock.onGet(`${BACKEND_URL}/tenants/connections`).reply(200, mockResponse);

      const result = await getTenants();

      expect(result.data).toHaveLength(0);
    });

    it('should handle 401 unauthorized', async () => {
      const mockToken = 'invalid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);
      const handleAuthFailureSpy = jest.spyOn(tokenUtils, 'handleAuthenticationFailure').mockResolvedValue();

      mock.onGet(`${BACKEND_URL}/tenants/connections`).reply(401);

      await expect(getTenants()).rejects.toThrow('Some error occured while getting tenants');
      expect(handleAuthFailureSpy).toHaveBeenCalled();
    });
  });

  describe('getTenant', () => {
    it('should successfully fetch tenant details by ID', async () => {
      const mockToken = 'valid-token';
      const tenantId = 'tenant-123';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      const mockResponse = {
        success: true,
        data: {
          tenantId: 'tenant-123',
          tenantName: 'John Doe',
          firstName: 'John',
          lastName: 'Doe',
          email: 'john@example.com',
          phone: '+1234567890',
          accountStatus: 'ACTIVE',
          createdAt: '2024-01-01',
          photo: null,
          properties: [
            {
              connectionId: 'conn-1',
              propertyId: 'prop-1',
              propertyName: 'Test Building',
              propertyType: 'RESIDENTIAL',
              propertyAddress: '123 Main St',
              apartmentId: 'unit-1',
              unitNumber: 'A101',
              floor: 1,
              bedrooms: 2,
              bathrooms: 2,
              squareFootage: 1200,
              occupancyStatus: 'OCCUPIED',
              furnished: 'UNFURNISHED',
              leaseStartDate: '2024-01-01',
              leaseEndDate: '2024-12-31',
              leaseDuration: '12 months',
              monthlyRent: 2000,
              securityDeposit: 4000,
              maintenanceCharges: 200,
              paymentFrequency: 'MONTHLY',
              notes: null,
              isActive: true,
              managerId: 'manager-1',
              managerName: 'Manager Name',
              managerEmail: 'manager@example.com',
              managerPhone: '+1111111111',
              hasMaintenanceRequests: false,
              hasDocuments: false,
              utilityMeterNumbers: 'MTR-001',
            },
          ],
          totalActiveLeases: 1,
          totalProperties: 1,
          totalMonthlyRent: 2000,
        },
        message: 'Tenant details fetched successfully',
        path: null,
        errors: null,
        timestamp: '2024-01-01',
      };

      mock.onGet(`${BACKEND_URL}/tenants/details/${tenantId}`).reply(200, mockResponse);

      const result = await getTenant(tenantId);

      expect(result).toEqual(mockResponse);
      expect(result.data.tenantId).toBe(tenantId);
      expect(result.data.properties).toHaveLength(1);
      expect(result.data.totalMonthlyRent).toBe(2000);
    });

    it('should throw error when tenant is not found', async () => {
      const mockToken = 'valid-token';
      const tenantId = 'nonexistent';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      mock.onGet(`${BACKEND_URL}/tenants/details/${tenantId}`).reply(404, {
        success: false,
        message: 'Tenant not found',
      });

      await expect(getTenant(tenantId)).rejects.toThrow('Some error occured while getting tenant');
    });

    it('should handle 401 unauthorized', async () => {
      const mockToken = 'invalid-token';
      const tenantId = 'tenant-123';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);
      const handleAuthFailureSpy = jest.spyOn(tokenUtils, 'handleAuthenticationFailure').mockResolvedValue();

      mock.onGet(`${BACKEND_URL}/tenants/details/${tenantId}`).reply(401);

      await expect(getTenant(tenantId)).rejects.toThrow('Some error occured while getting tenant');
      expect(handleAuthFailureSpy).toHaveBeenCalled();
    });
  });

  describe('getAllTenants', () => {
    it('should successfully fetch all tenants from global search', async () => {
      const mockToken = 'valid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      const mockResponse = {
        success: true,
        data: [
          {
            id: 'tenant-1',
            firstName: 'John',
            lastName: 'Doe',
            email: 'john@example.com',
            phone: '+1234567890',
            fullName: 'John Doe',
            role: 'TENANT',
            accountStatus: 'ACTIVE',
            emailVerified: true,
            phoneVerified: true,
            profileImageUrl: null,
            dateOfBirth: '1990-01-01',
            gender: 'Male',
            createdAt: '2024-01-01',
            lastLogin: '2024-01-10',
            verificationComplete: true,
            accountActive: true,
            accountNonLocked: true,
            accountLockedUntil: null,
            failedLoginAttempts: 0,
            passwordResetToken: null,
            passwordResetExpires: null,
            emailVerificationToken: null,
            phoneVerificationCode: null,
            createdBy: null,
            updatedAt: '2024-01-01',
          },
          {
            id: 'tenant-2',
            firstName: 'Jane',
            lastName: 'Smith',
            email: 'jane@example.com',
            phone: '+9876543210',
            fullName: 'Jane Smith',
            role: 'TENANT',
            accountStatus: 'ACTIVE',
            emailVerified: true,
            phoneVerified: false,
            profileImageUrl: 'photo.jpg',
            dateOfBirth: '1995-05-15',
            gender: 'Female',
            createdAt: '2024-01-05',
            lastLogin: '2024-01-09',
            verificationComplete: false,
            accountActive: true,
            accountNonLocked: true,
            accountLockedUntil: null,
            failedLoginAttempts: 0,
            passwordResetToken: null,
            passwordResetExpires: null,
            emailVerificationToken: null,
            phoneVerificationCode: null,
            createdBy: null,
            updatedAt: '2024-01-05',
          },
        ],
        message: 'All tenants fetched successfully',
        path: null,
        errors: null,
        timestamp: '2024-01-01',
      };

      mock.onGet(`${BACKEND_URL}/tenants/search/global`).reply(200, mockResponse);

      const result = await getAllTenants();

      expect(result).toEqual(mockResponse);
      expect(result.data).toHaveLength(2);
      expect(result.data[0].email).toBe('john@example.com');
      expect(result.data[1].email).toBe('jane@example.com');
    });

    it('should handle custom error messages', async () => {
      const mockToken = 'valid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      mock.onGet(`${BACKEND_URL}/tenants/search/global`).reply(500, {
        success: false,
        message: 'Database connection failed',
      });

      await expect(getAllTenants()).rejects.toThrow('Database connection failed');
    });

    it('should handle 401 unauthorized', async () => {
      const mockToken = 'invalid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);
      const handleAuthFailureSpy = jest.spyOn(tokenUtils, 'handleAuthenticationFailure').mockResolvedValue();

      mock.onGet(`${BACKEND_URL}/tenants/search/global`).reply(401);

      await expect(getAllTenants()).rejects.toThrow('Failed to get tenants');
      expect(handleAuthFailureSpy).toHaveBeenCalled();
    });

    it('should throw error when token is missing', async () => {
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(null);

      await expect(getAllTenants()).rejects.toThrow();
    });
  });
});
