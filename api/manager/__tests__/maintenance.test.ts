import axios from 'axios';
import MockAdapter from 'axios-mock-adapter';
import { BACKEND_URL } from '@/api';
import * as tokenUtils from '@/utils/token';
import {
  getOpenRequestCount,
  getAllMaintenanceRequests,
  getMaintenanceDetail,
  getMaintenanceProgress,
  updateMaintenanceProgress,
  getLatestOpenRequestMessage,
} from '../maintenance';
import type { STATUS } from '@/types/shared/maintenance';

const mock = new MockAdapter(axios);

describe('Manager Maintenance API', () => {
  beforeEach(() => {
    mock.reset();
    jest.clearAllMocks();
  });

  describe('getOpenRequestCount', () => {
    it('should successfully get count of open requests', async () => {
      const mockToken = 'valid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      const mockResponse = {
        success: true,
        data: [
          { id: 'req-1', status: 'OPEN' },
          { id: 'req-2', status: 'OPEN' },
          { id: 'req-3', status: 'OPEN' },
        ],
        message: 'Open requests fetched successfully',
      };

      mock.onGet(`${BACKEND_URL}/maintenance/requests/status/OPEN`).reply(200, mockResponse);

      const result = await getOpenRequestCount();

      expect(result).toBe(3);
      expect(mock.history.get[0].headers?.Authorization).toBe(`Bearer ${mockToken}`);
    });

    it('should return 0 when no open requests', async () => {
      const mockToken = 'valid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      const mockResponse = {
        success: true,
        data: [],
        message: 'No open requests',
      };

      mock.onGet(`${BACKEND_URL}/maintenance/requests/status/OPEN`).reply(200, mockResponse);

      const result = await getOpenRequestCount();

      expect(result).toBe(0);
    });

    it('should throw error when token is missing', async () => {
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(null);

      await expect(getOpenRequestCount()).rejects.toThrow();
    });

    it('should handle 401 unauthorized', async () => {
      const mockToken = 'invalid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);
      const handleAuthFailureSpy = jest
        .spyOn(tokenUtils, 'handleAuthenticationFailure')
        .mockResolvedValue();

      mock.onGet(`${BACKEND_URL}/maintenance/requests/status/OPEN`).reply(401);

      await expect(getOpenRequestCount()).rejects.toThrow(
        'Some error occured while getting open request count'
      );
      expect(handleAuthFailureSpy).toHaveBeenCalled();
    });
  });

  describe('getAllMaintenanceRequests', () => {
    it('should successfully fetch all maintenance requests', async () => {
      const mockToken = 'valid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      const mockResponse = {
        success: true,
        data: [
          {
            id: 'maint-1',
            title: 'Leaking faucet',
            description: 'Kitchen faucet is leaking',
            priority: 'HIGH',
            status: 'OPEN',
            apartmentUnitNumber: 'A101',
            serviceCategoryName: 'Plumbing',
            tenantName: 'John Doe',
            tenantPhoto: null,
            createdAt: '2024-01-01T10:00:00Z',
            updatedAt: '2024-01-01T10:00:00Z',
            managerInitiated: false,
          },
          {
            id: 'maint-2',
            title: 'HVAC Maintenance',
            description: 'Routine HVAC check',
            priority: 'MEDIUM',
            status: 'IN_PROGRESS',
            apartmentUnitNumber: 'B202',
            serviceCategoryName: 'HVAC',
            tenantName: 'Jane Smith',
            tenantPhoto: 'photo.jpg',
            createdAt: '2024-01-02T10:00:00Z',
            updatedAt: '2024-01-02T11:00:00Z',
            managerInitiated: true,
          },
        ],
        message: 'Maintenance requests fetched successfully',
        path: null,
        errors: null,
        timestamp: '2024-01-01',
      };

      mock.onGet(`${BACKEND_URL}/maintenance/requests`).reply(200, mockResponse);

      const result = await getAllMaintenanceRequests();

      expect(result).toEqual(mockResponse);
      expect(result.data).toHaveLength(2);
      expect(result.data[0].title).toBe('Leaking faucet');
      expect(mock.history.get[0].headers?.Authorization).toBe(`Bearer ${mockToken}`);
    });

    it('should handle empty maintenance requests', async () => {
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

      mock.onGet(`${BACKEND_URL}/maintenance/requests`).reply(200, mockResponse);

      const result = await getAllMaintenanceRequests();

      expect(result.data).toHaveLength(0);
    });

    it('should handle 401 unauthorized', async () => {
      const mockToken = 'invalid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);
      const handleAuthFailureSpy = jest
        .spyOn(tokenUtils, 'handleAuthenticationFailure')
        .mockResolvedValue();

      mock.onGet(`${BACKEND_URL}/maintenance/requests`).reply(401);

      await expect(getAllMaintenanceRequests()).rejects.toThrow('Failed to get the requests');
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
          progressHistory: [],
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
    });

    it('should throw error when maintenance request not found', async () => {
      const mockToken = 'valid-token';
      const maintenanceId = 'nonexistent';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      mock.onGet(`${BACKEND_URL}/maintenance/requests/${maintenanceId}/details`).reply(404, {
        success: false,
        message: 'Maintenance request not found',
      });

      await expect(getMaintenanceDetail(maintenanceId)).rejects.toThrow(
        'Some error occured while getting maintenance details'
      );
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
            notes: 'Technician assigned and work scheduled',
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

  describe('updateMaintenanceProgress', () => {
    it('should successfully update maintenance status with notes', async () => {
      const mockToken = 'valid-token';
      const maintenanceId = 'maint-123';
      const status: STATUS = 'RESOLVED';
      const notes = 'Faucet repaired successfully. Tested for leaks.';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      const mockResponse = {
        success: true,
        data: {
          id: 'progress-3',
          maintenanceRequestId: 'maint-123',
          updateType: 'STATUS_CHANGE',
          currentStatus: 'RESOLVED',
          message: 'Status changed from IN_PROGRESS to RESOLVED',
          notes: 'Faucet repaired successfully. Tested for leaks.',
          updatedById: 'manager-1',
          updatedByName: 'Property Manager',
          updatedByEmail: 'manager@example.com',
          updatedByRole: 'PROPERTY_MANAGER',
          timestamp: '2024-01-01T14:00:00Z',
        },
        message: 'Maintenance request status updated successfully',
      };

      mock
        .onPut(`${BACKEND_URL}/maintenance/requests/${maintenanceId}/status`)
        .reply(200, mockResponse);

      const result = await updateMaintenanceProgress(maintenanceId, status, notes);

      expect(result).toEqual(mockResponse);
      expect(mock.history.put[0].headers?.Authorization).toBe(`Bearer ${mockToken}`);
      const requestData = JSON.parse(mock.history.put[0].data);
      expect(requestData.status).toBe(status);
      expect(requestData.notes).toBe(notes);
    });

    it('should update status to IN_PROGRESS', async () => {
      const mockToken = 'valid-token';
      const maintenanceId = 'maint-123';
      const status: STATUS = 'IN_PROGRESS';
      const notes = 'Technician is on the way';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      const mockResponse = {
        success: true,
        data: {
          id: 'progress-4',
          currentStatus: 'IN_PROGRESS',
          message: 'Status changed from OPEN to IN_PROGRESS',
          notes: 'Technician is on the way',
        },
        message: 'Status updated',
      };

      mock
        .onPut(`${BACKEND_URL}/maintenance/requests/${maintenanceId}/status`)
        .reply(200, mockResponse);

      const result = await updateMaintenanceProgress(maintenanceId, status, notes);

      expect(result.data.currentStatus).toBe('IN_PROGRESS');
    });

    it('should throw error when token is missing', async () => {
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(null);

      await expect(
        updateMaintenanceProgress('maint-123', 'RESOLVED', 'Fixed')
      ).rejects.toThrow();
    });

    it('should handle 401 unauthorized', async () => {
      const mockToken = 'invalid-token';
      const maintenanceId = 'maint-123';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);
      const handleAuthFailureSpy = jest
        .spyOn(tokenUtils, 'handleAuthenticationFailure')
        .mockResolvedValue();

      mock.onPut(`${BACKEND_URL}/maintenance/requests/${maintenanceId}/status`).reply(401);

      await expect(
        updateMaintenanceProgress(maintenanceId, 'RESOLVED', 'Fixed')
      ).rejects.toThrow('Some error occured while updating maintenance progress');
      expect(handleAuthFailureSpy).toHaveBeenCalled();
    });

    it('should handle forbidden error for tenant trying to update', async () => {
      const mockToken = 'tenant-token';
      const maintenanceId = 'maint-123';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      mock.onPut(`${BACKEND_URL}/maintenance/requests/${maintenanceId}/status`).reply(403, {
        success: false,
        message: 'Only property managers can update maintenance status',
      });

      await expect(
        updateMaintenanceProgress(maintenanceId, 'RESOLVED', 'Fixed')
      ).rejects.toThrow('Some error occured while updating maintenance progress');
    });
  });

  describe('getLatestOpenRequestMessage', () => {
    it('should successfully fetch latest open request message', async () => {
      const mockToken = 'valid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      const mockResponse = {
        success: true,
        data: [
          {
            id: 'req-1',
            tenantPhoto: 'photo1.jpg',
            tenantName: 'Jane Smith',
            description: 'AC not working',
            createdAt: '2024-01-01T08:00:00Z',
          },
          {
            id: 'req-2',
            tenantPhoto: 'photo2.jpg',
            tenantName: 'John Doe',
            description: 'Leaking faucet in kitchen',
            createdAt: '2024-01-01T10:00:00Z',
          },
        ],
        message: 'Open requests fetched',
      };

      mock.onGet(`${BACKEND_URL}/maintenance/requests/status/OPEN`).reply(200, mockResponse);

      const result = await getLatestOpenRequestMessage();

      expect(result).toEqual({
        tenantPhoto: 'photo2.jpg',
        tenantName: 'John Doe',
        maintenanceRequestDescription: 'Leaking faucet in kitchen',
        time: '2024-01-01T10:00:00Z',
      });
    });

    it('should return null when no open requests', async () => {
      const mockToken = 'valid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      const mockResponse = {
        success: true,
        data: [],
        message: 'No open requests',
      };

      mock.onGet(`${BACKEND_URL}/maintenance/requests/status/OPEN`).reply(200, mockResponse);

      const result = await getLatestOpenRequestMessage();

      expect(result).toBeNull();
    });

    it('should handle tenant with null photo', async () => {
      const mockToken = 'valid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      const mockResponse = {
        success: true,
        data: [
          {
            id: 'req-1',
            tenantPhoto: null,
            tenantName: 'John Doe',
            description: 'Electrical issue',
            createdAt: '2024-01-01T10:00:00Z',
          },
        ],
        message: 'Open requests fetched',
      };

      mock.onGet(`${BACKEND_URL}/maintenance/requests/status/OPEN`).reply(200, mockResponse);

      const result = await getLatestOpenRequestMessage();

      expect(result?.tenantPhoto).toBeNull();
      expect(result?.tenantName).toBe('John Doe');
    });

    it('should handle 401 unauthorized', async () => {
      const mockToken = 'invalid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);
      const handleAuthFailureSpy = jest
        .spyOn(tokenUtils, 'handleAuthenticationFailure')
        .mockResolvedValue();

      mock.onGet(`${BACKEND_URL}/maintenance/requests/status/OPEN`).reply(401);

      await expect(getLatestOpenRequestMessage()).rejects.toThrow(
        'Error while getting latest open request message'
      );
      expect(handleAuthFailureSpy).toHaveBeenCalled();
    });
  });
});
