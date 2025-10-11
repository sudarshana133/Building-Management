import axios from 'axios';
import MockAdapter from 'axios-mock-adapter';
import { BACKEND_URL } from '@/api';
import * as tokenUtils from '@/utils/token';
import {
  getServiceCategories,
  createMaintenanceRequest,
  getApartmentsOfTenant,
  getMaintenanceRequests,
  getMaintenanceDashboardSummary,
  getMaintenanceDetail,
  getMaintenanceProgress,
} from '../maintenance';
import { CreateMaintenanceRequestData } from '../types';
import type { STATUS } from '@/types/shared/maintenance';

const mock = new MockAdapter(axios);

describe('Tenant Maintenance API', () => {
  beforeEach(() => {
    mock.reset();
    jest.clearAllMocks();
  });

  describe('getServiceCategories', () => {
    it('should successfully fetch all service categories', async () => {
      const mockToken = 'valid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      const mockResponse = {
        success: true,
        data: [
          {
            id: 'cat-1',
            name: 'Plumbing',
            description: 'Water, pipes, faucets, and drainage issues',
            createdAt: '2024-01-01T00:00:00Z',
            updatedAt: null,
          },
          {
            id: 'cat-2',
            name: 'HVAC',
            description: 'Heating, ventilation, and air conditioning',
            createdAt: '2024-01-01T00:00:00Z',
            updatedAt: null,
          },
          {
            id: 'cat-3',
            name: 'Electrical',
            description: 'Lighting, outlets, and electrical systems',
            createdAt: '2024-01-01T00:00:00Z',
            updatedAt: null,
          },
        ],
        message: 'Service categories retrieved successfully',
        path: null,
        errors: null,
        timestamp: '2024-01-01',
      };

      mock.onGet(`${BACKEND_URL}/maintenance/categories`).reply(200, mockResponse);

      const result = await getServiceCategories();

      expect(result).toEqual(mockResponse);
      expect(result.data).toHaveLength(3);
      expect(result.data[0].name).toBe('Plumbing');
      expect(mock.history.get[0].headers?.Authorization).toBe(`Bearer ${mockToken}`);
    });

    it('should throw error when token is missing', async () => {
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(null);

      await expect(getServiceCategories()).rejects.toThrow();
    });

    it('should handle 401 unauthorized', async () => {
      const mockToken = 'invalid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);
      const handleAuthFailureSpy = jest
        .spyOn(tokenUtils, 'handleAuthenticationFailure')
        .mockResolvedValue();

      mock.onGet(`${BACKEND_URL}/maintenance/categories`).reply(401);

      await expect(getServiceCategories()).rejects.toThrow(
        'Some error occured while getting service categories'
      );
      expect(handleAuthFailureSpy).toHaveBeenCalled();
    });
  });

  describe('createMaintenanceRequest', () => {
    const mockRequestData: CreateMaintenanceRequestData = {
      apartmentId: 'apt-123',
      serviceCategoryId: 'cat-1',
      title: 'Leaking faucet',
      description: 'Kitchen faucet is dripping constantly',
      priority: 'HIGH',
      photos: ['base64-encoded-image-1', 'base64-encoded-image-2'],
    };

    it('should successfully create a maintenance request with photos', async () => {
      const mockToken = 'valid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      const mockResponse = {
        success: true,
        data: {
          id: 'maint-123',
          title: 'Leaking faucet',
          description: 'Kitchen faucet is dripping constantly',
          priority: 'HIGH',
          status: 'OPEN',
          apartmentId: 'apt-123',
          serviceCategoryId: 'cat-1',
          managerInitiated: false,
          createdAt: '2024-01-01T10:00:00Z',
        },
        message: 'Maintenance request created successfully',
      };

      mock.onPost(`${BACKEND_URL}/maintenance/requests`).reply(200, mockResponse);

      await createMaintenanceRequest(mockRequestData);

      expect(mock.history.post[0].headers?.Authorization).toBe(`Bearer ${mockToken}`);
      const requestData = JSON.parse(mock.history.post[0].data);
      expect(requestData.apartmentId).toBe('apt-123');
      expect(requestData.title).toBe('Leaking faucet');
      expect(requestData.priority).toBe('HIGH');
      expect(requestData.photos).toHaveLength(2);
    });

    it('should create request without title', async () => {
      const mockToken = 'valid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      const requestWithoutTitle: CreateMaintenanceRequestData = {
        apartmentId: 'apt-123',
        serviceCategoryId: 'cat-1',
        description: 'AC not cooling properly',
        priority: 'MEDIUM',
      };

      mock.onPost(`${BACKEND_URL}/maintenance/requests`).reply(200, {
        success: true,
        data: { id: 'maint-124' },
        message: 'Request created',
      });

      await createMaintenanceRequest(requestWithoutTitle);

      const requestData = JSON.parse(mock.history.post[0].data);
      expect(requestData.title).toBeUndefined();
      expect(requestData.photos).toBeUndefined();
    });

    it('should create request without photos', async () => {
      const mockToken = 'valid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      const requestWithoutPhotos: CreateMaintenanceRequestData = {
        apartmentId: 'apt-123',
        serviceCategoryId: 'cat-2',
        title: 'HVAC Issue',
        description: 'AC not cooling',
        priority: 'HIGH',
      };

      mock.onPost(`${BACKEND_URL}/maintenance/requests`).reply(200, {
        success: true,
        data: { id: 'maint-125' },
        message: 'Request created',
      });

      await createMaintenanceRequest(requestWithoutPhotos);

      const requestData = JSON.parse(mock.history.post[0].data);
      expect(requestData.photos).toBeUndefined();
    });

    it('should throw error when token is missing', async () => {
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(null);

      await expect(createMaintenanceRequest(mockRequestData)).rejects.toThrow();
    });

    it('should handle 401 unauthorized', async () => {
      const mockToken = 'invalid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);
      const handleAuthFailureSpy = jest
        .spyOn(tokenUtils, 'handleAuthenticationFailure')
        .mockResolvedValue();

      mock.onPost(`${BACKEND_URL}/maintenance/requests`).reply(401);

      await expect(createMaintenanceRequest(mockRequestData)).rejects.toThrow(
        'Some error occured while getting service categories'
      );
      expect(handleAuthFailureSpy).toHaveBeenCalled();
    });

    it('should handle validation errors', async () => {
      const mockToken = 'valid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      mock.onPost(`${BACKEND_URL}/maintenance/requests`).reply(400, {
        success: false,
        message: 'Apartment ID is required',
      });

      await expect(createMaintenanceRequest(mockRequestData)).rejects.toThrow();
    });
  });

  describe('getApartmentsOfTenant', () => {
    it('should successfully fetch tenant apartments', async () => {
      const mockToken = 'valid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      const mockResponse = {
        success: true,
        data: [
          {
            id: 'apt-1',
            propertyId: 'prop-1',
            unitNumber: 'A101',
            unitType: '2BHK',
            floor: 1,
            bedrooms: 2,
            bathrooms: 2,
            squareFootage: 1200,
            occupancyStatus: 'OCCUPIED',
            baseRent: 2000,
            imageUrls: ['apt1.jpg'],
          },
        ],
        message: 'Apartments fetched successfully',
        path: null,
        errors: null,
        timestamp: '2024-01-01',
      };

      mock.onGet(`${BACKEND_URL}/apartments`).reply(200, mockResponse);

      const result = await getApartmentsOfTenant();

      expect(result).toEqual(mockResponse);
      expect(result.data).toHaveLength(1);
      expect(result.data[0].unitNumber).toBe('A101');
      expect(mock.history.get[0].headers?.Authorization).toBe(`Bearer ${mockToken}`);
    });

    it('should handle tenant with no apartments', async () => {
      const mockToken = 'valid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      const mockResponse = {
        success: true,
        data: [],
        message: 'No apartments found',
        path: null,
        errors: null,
        timestamp: '2024-01-01',
      };

      mock.onGet(`${BACKEND_URL}/apartments`).reply(200, mockResponse);

      const result = await getApartmentsOfTenant();

      expect(result.data).toHaveLength(0);
    });

    it('should handle 401 unauthorized', async () => {
      const mockToken = 'invalid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);
      const handleAuthFailureSpy = jest
        .spyOn(tokenUtils, 'handleAuthenticationFailure')
        .mockResolvedValue();

      mock.onGet(`${BACKEND_URL}/apartments`).reply(401);

      await expect(getApartmentsOfTenant()).rejects.toThrow(
        'Some error occured while getting service categories'
      );
      expect(handleAuthFailureSpy).toHaveBeenCalled();
    });
  });

  describe('getMaintenanceRequests', () => {
    it('should successfully fetch tenant maintenance requests', async () => {
      const mockToken = 'valid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      const mockResponse = {
        success: true,
        data: [
          {
            id: 'maint-1',
            title: 'Leaking faucet',
            description: 'Kitchen faucet issue',
            priority: 'HIGH',
            status: 'OPEN',
            apartmentUnitNumber: 'A101',
            serviceCategoryName: 'Plumbing',
            requesterEmail: 'tenant@example.com',
            tenantEmail: 'tenant@example.com',
            assignedToEmail: null,
            submittedAt: '2024-01-01T10:00:00Z',
            scheduledAt: null,
            resolvedAt: null,
            createdAt: '2024-01-01T10:00:00Z',
            updatedAt: '2024-01-01T10:00:00Z',
            photos: null,
          },
          {
            id: 'maint-2',
            title: 'HVAC Maintenance',
            description: 'Routine check',
            priority: 'MEDIUM',
            status: 'IN_PROGRESS',
            apartmentUnitNumber: 'A101',
            serviceCategoryName: 'HVAC',
            requesterEmail: 'manager@example.com',
            tenantEmail: 'tenant@example.com',
            assignedToEmail: 'tech@example.com',
            submittedAt: '2024-01-02T10:00:00Z',
            scheduledAt: '2024-01-03T09:00:00Z',
            resolvedAt: null,
            createdAt: '2024-01-02T10:00:00Z',
            updatedAt: '2024-01-02T11:00:00Z',
            photos: [{ id: 'photo-1', photoData: 'base64' }],
          },
        ],
        message: 'Maintenance requests fetched successfully',
        path: null,
        errors: null,
        timestamp: '2024-01-01',
      };

      mock.onGet(`${BACKEND_URL}/tenant/dashboard/maintenance/my-requests`).reply(200, mockResponse);

      const result = await getMaintenanceRequests();

      expect(result).toEqual(mockResponse);
      expect(result.data).toHaveLength(2);
      expect(result.data[0].status).toBe('OPEN');
      expect(result.data[1].status).toBe('IN_PROGRESS');
    });

    it('should handle tenant with no maintenance requests', async () => {
      const mockToken = 'valid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      const mockResponse = {
        success: true,
        data: [],
        message: 'No maintenance requests found',
        path: null,
        errors: null,
        timestamp: '2024-01-01',
      };

      mock.onGet(`${BACKEND_URL}/tenant/dashboard/maintenance/my-requests`).reply(200, mockResponse);

      const result = await getMaintenanceRequests();

      expect(result.data).toHaveLength(0);
    });

    it('should handle 401 unauthorized', async () => {
      const mockToken = 'invalid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);
      const handleAuthFailureSpy = jest
        .spyOn(tokenUtils, 'handleAuthenticationFailure')
        .mockResolvedValue();

      mock.onGet(`${BACKEND_URL}/tenant/dashboard/maintenance/my-requests`).reply(401);

      await expect(getMaintenanceRequests()).rejects.toThrow(
        'Some error occured while getting maintenance requests'
      );
      expect(handleAuthFailureSpy).toHaveBeenCalled();
    });
  });

  describe('getMaintenanceDashboardSummary', () => {
    it('should successfully fetch maintenance dashboard summary', async () => {
      const mockToken = 'valid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      const mockResponse = {
        success: true,
        data: {
          totalRequests: 5,
          statusBreakdown: {
            OPEN: 2,
            IN_PROGRESS: 1,
            SUBMITTED: 0,
            RESOLVED: 2,
            CANCELLED: 0,
          },
          priorityBreakdown: {
            HIGH: 2,
            MEDIUM: 2,
            LOW: 1,
          },
          recentRequests: [
            {
              id: 'maint-1',
              title: 'Leaking faucet',
              description: 'Kitchen issue',
              priority: 'HIGH',
              status: 'OPEN',
              apartmentUnitNumber: 'A101',
              serviceCategoryName: 'Plumbing',
              requesterEmail: 'tenant@example.com',
              tenantEmail: 'tenant@example.com',
              createdAt: '2024-01-01T10:00:00Z',
              updatedAt: '2024-01-01T10:00:00Z',
            },
          ],
        },
        message: 'Dashboard summary fetched successfully',
        path: null,
        errors: null,
        timestamp: '2024-01-01',
      };

      mock.onGet(`${BACKEND_URL}/tenant/dashboard/maintenance/summary`).reply(200, mockResponse);

      const result = await getMaintenanceDashboardSummary();

      expect(result).toEqual(mockResponse);
      expect(result.data.totalRequests).toBe(5);
      expect(result.data.statusBreakdown.OPEN).toBe(2);
      expect(result.data.priorityBreakdown.HIGH).toBe(2);
      expect(result.data.recentRequests).toHaveLength(1);
    });

    it('should handle tenant with no maintenance history', async () => {
      const mockToken = 'valid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      const mockResponse = {
        success: true,
        data: {
          totalRequests: 0,
          statusBreakdown: {
            OPEN: 0,
            IN_PROGRESS: 0,
            SUBMITTED: 0,
            RESOLVED: 0,
            CANCELLED: 0,
          },
          priorityBreakdown: {
            HIGH: 0,
            MEDIUM: 0,
            LOW: 0,
          },
          recentRequests: [],
        },
        message: 'Dashboard summary fetched',
        path: null,
        errors: null,
        timestamp: '2024-01-01',
      };

      mock.onGet(`${BACKEND_URL}/tenant/dashboard/maintenance/summary`).reply(200, mockResponse);

      const result = await getMaintenanceDashboardSummary();

      expect(result.data.totalRequests).toBe(0);
      expect(result.data.recentRequests).toHaveLength(0);
    });

    it('should handle 401 unauthorized', async () => {
      const mockToken = 'invalid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);
      const handleAuthFailureSpy = jest
        .spyOn(tokenUtils, 'handleAuthenticationFailure')
        .mockResolvedValue();

      mock.onGet(`${BACKEND_URL}/tenant/dashboard/maintenance/summary`).reply(401);

      await expect(getMaintenanceDashboardSummary()).rejects.toThrow(
        'Some error occured while getting maintenance requests'
      );
      expect(handleAuthFailureSpy).toHaveBeenCalled();
    });
  });

  describe('getMaintenanceDetail', () => {
    it('should successfully fetch maintenance request details', async () => {
      const mockToken = 'valid-token';
      const maintenanceId = 'maint-123';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      const mockResponse = {
        success: true,
        data: {
          id: 'maint-123',
          title: 'Leaking faucet',
          description: 'Kitchen faucet is leaking constantly',
          priority: 'HIGH',
          status: 'IN_PROGRESS',
          apartmentId: 'apt-1',
          apartmentUnitNumber: 'A101',
          apartmentUnitType: '2BHK',
          serviceCategoryId: 'cat-1',
          serviceCategoryName: 'Plumbing',
          requesterId: 'tenant-1',
          requesterName: 'John Doe',
          requesterEmail: 'john@example.com',
          tenantId: 'tenant-1',
          tenantName: 'John Doe',
          tenantEmail: 'john@example.com',
          landlordId: 'manager-1',
          landlordName: 'Property Manager',
          landlordEmail: 'manager@example.com',
          landlordPhone: '+1234567890',
          assignedToId: 'tech-1',
          assignedToName: 'Plumber',
          assignedToEmail: 'plumber@example.com',
          managerInitiated: false,
          submittedAt: '2024-01-01T10:00:00Z',
          scheduledAt: '2024-01-02T09:00:00Z',
          resolvedAt: null,
          createdAt: '2024-01-01T10:00:00Z',
          updatedAt: '2024-01-01T11:00:00Z',
          photos: [
            {
              id: 'photo-1',
              photoData: 'base64-encoded-image',
              fileName: 'leak.jpg',
              contentType: 'image/jpeg',
            },
          ],
          progressHistory: [
            {
              id: 'progress-1',
              updateType: 'STATUS_CHANGE',
              currentStatus: 'IN_PROGRESS',
              message: 'Status changed',
              notes: 'Technician assigned',
              timestamp: '2024-01-01T11:00:00Z',
            },
          ],
        },
        message: 'Maintenance request details fetched successfully',
        path: null,
        errors: null,
        timestamp: '2024-01-01',
      };

      mock
        .onGet(`${BACKEND_URL}/maintenance/requests/${maintenanceId}/details`)
        .reply(200, mockResponse);

      const result = await getMaintenanceDetail(maintenanceId);

      expect(result).toEqual(mockResponse);
      expect(result.data.id).toBe(maintenanceId);
      expect(result.data.photos).toHaveLength(1);
      expect(result.data.progressHistory).toHaveLength(1);
    });

    it('should handle 401 unauthorized', async () => {
      const mockToken = 'invalid-token';
      const maintenanceId = 'maint-123';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);
      const handleAuthFailureSpy = jest
        .spyOn(tokenUtils, 'handleAuthenticationFailure')
        .mockResolvedValue();

      mock.onGet(`${BACKEND_URL}/maintenance/requests/${maintenanceId}/details`).reply(401);

      await expect(getMaintenanceDetail(maintenanceId)).rejects.toThrow(
        'Some error occured while getting maintenance details'
      );
      expect(handleAuthFailureSpy).toHaveBeenCalled();
    });
  });

  describe('getMaintenanceProgress', () => {
    it('should successfully fetch maintenance progress history', async () => {
      const mockToken = 'valid-token';
      const maintenanceId = 'maint-123';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      const mockResponse = {
        success: true,
        data: [
          {
            id: 'progress-1',
            maintenanceRequestId: 'maint-123',
            updateType: 'STATUS_CHANGE',
            currentStatus: 'IN_PROGRESS',
            message: 'Status changed from OPEN to IN_PROGRESS',
            notes: 'Technician assigned',
            updatedById: 'manager-1',
            updatedByName: 'Property Manager',
            updatedByEmail: 'manager@example.com',
            updatedByRole: 'PROPERTY_MANAGER',
            timestamp: '2024-01-01T11:00:00Z',
          },
          {
            id: 'progress-2',
            maintenanceRequestId: 'maint-123',
            updateType: 'STATUS_CHANGE',
            currentStatus: 'OPEN',
            message: 'Request created',
            notes: null,
            updatedById: 'tenant-1',
            updatedByName: 'John Doe',
            updatedByEmail: 'john@example.com',
            updatedByRole: 'TENANT',
            timestamp: '2024-01-01T10:00:00Z',
          },
        ],
        message: 'Progress history fetched successfully',
        path: null,
        errors: null,
        timestamp: '2024-01-01',
      };

      mock
        .onGet(`${BACKEND_URL}/maintenance/requests/${maintenanceId}/progress`)
        .reply(200, mockResponse);

      const result = await getMaintenanceProgress(maintenanceId);

      expect(result).toEqual(mockResponse);
      expect(result.data).toHaveLength(2);
      expect(result.data[0].currentStatus).toBe('IN_PROGRESS');
    });

    it('should handle 401 unauthorized', async () => {
      const mockToken = 'invalid-token';
      const maintenanceId = 'maint-123';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);
      const handleAuthFailureSpy = jest
        .spyOn(tokenUtils, 'handleAuthenticationFailure')
        .mockResolvedValue();

      mock.onGet(`${BACKEND_URL}/maintenance/requests/${maintenanceId}/progress`).reply(401);

      await expect(getMaintenanceProgress(maintenanceId)).rejects.toThrow(
        'Some error occured while getting maintenance history'
      );
      expect(handleAuthFailureSpy).toHaveBeenCalled();
    });
  });
});
