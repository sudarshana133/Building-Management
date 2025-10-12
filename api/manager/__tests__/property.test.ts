import axios from 'axios';
import MockAdapter from 'axios-mock-adapter';
import { BACKEND_URL } from '@/api';
import * as tokenUtils from '@/utils/token';
import {
  addProperty,
  getProperties,
  addUnitToProperty,
  getUnoccupiedProperties,
  getPropertyDetail,
  getUnitsUnderProperty,
  deleteProperty,
  editProperty,
  getTenantsOfProperty,
  getRecentMaintenceOfProperty,
} from '../property';
import { Property } from '@/types/property';
import { UnitDetail } from '@/types/unitdetail';
import { Furnished, Balcony, Occupancy } from '@/types/unitdetail';

const mock = new MockAdapter(axios);

describe('Property API', () => {
  beforeEach(() => {
    mock.reset();
    jest.clearAllMocks();
  });

  describe('addProperty', () => {
    const mockProperty: Property = {
      propertyName: 'Test Building',
      propertyAddress: '123 Test St',
      propertyType: 'RESIDENTIAL',
      residentialType: 'APARTMENT',
      numberOfUnits: 10,
      propertyImages: ['image1.jpg', 'image2.jpg'],
    };

    it('should successfully add a property', async () => {
      const mockToken = 'valid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      const mockResponse = {
        success: true,
        data: {
          id: 'prop-123',
          name: 'Test Building',
          address: '123 Test St',
          propertyType: 'RESIDENTIAL',
          residentialType: 'APARTMENT',
          totalUnits: 10,
          createdAt: '2024-01-01',
          updatedAt: '2024-01-01',
          amenities: null,
          totalFloors: null,
          yearBuilt: null,
        },
        message: 'Property added successfully',
        path: null,
        errors: null,
        timestamp: '2024-01-01',
      };

      mock.onPost(`${BACKEND_URL}/properties/buildings`).reply(200, mockResponse);

      const result = await addProperty(mockProperty);

      expect(result).toEqual(mockResponse);
      expect(mock.history.post[0].headers?.Authorization).toBe(`Bearer ${mockToken}`);
      const requestData = JSON.parse(mock.history.post[0].data);
      expect(requestData.name).toBe('Test Building');
      expect(requestData.address).toBe('123 Test St');
      expect(requestData.images).toEqual(['image1.jpg', 'image2.jpg']);
    });

    it('should throw error when token is missing', async () => {
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(null);

      await expect(addProperty(mockProperty)).rejects.toThrow();
    });

    it('should handle 401 unauthorized', async () => {
      const mockToken = 'invalid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);
      const handleAuthFailureSpy = jest.spyOn(tokenUtils, 'handleAuthenticationFailure').mockResolvedValue();

      mock.onPost(`${BACKEND_URL}/properties/buildings`).reply(401);

      await expect(addProperty(mockProperty)).rejects.toThrow('Unexpected error while adding property');
      expect(handleAuthFailureSpy).toHaveBeenCalled();
    });
  });

  describe('getProperties', () => {
    it('should successfully fetch properties', async () => {
      const mockToken = 'valid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      const mockResponse = {
        success: true,
        data: [
          {
            id: 'prop-1',
            name: 'Building 1',
            address: '123 Main St',
            propertyType: 'RESIDENTIAL',
            residentialType: 'APARTMENT',
            totalUnits: 20,
            occupiedUnits: 15,
            vacantUnits: 5,
            underMaintenanceUnits: 0,
            imageUrls: ['image1.jpg'],
          },
          {
            id: 'prop-2',
            name: 'Building 2',
            address: '456 Oak Ave',
            propertyType: 'COMMERCIAL',
            residentialType: null,
            totalUnits: 10,
            occupiedUnits: 8,
            vacantUnits: 2,
            underMaintenanceUnits: 0,
            imageUrls: null,
          },
        ],
        message: 'Properties fetched successfully',
        path: null,
        errors: null,
        timestamp: '2024-01-01',
      };

      mock.onGet(`${BACKEND_URL}/properties/buildings`).reply(200, mockResponse);

      const result = await getProperties();

      expect(result).toEqual(mockResponse);
      expect(result.data).toHaveLength(2);
      expect(mock.history.get[0].headers?.Authorization).toBe(`Bearer ${mockToken}`);
    });

    it('should handle 401 unauthorized', async () => {
      const mockToken = 'invalid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);
      const handleAuthFailureSpy = jest.spyOn(tokenUtils, 'handleAuthenticationFailure').mockResolvedValue();

      mock.onGet(`${BACKEND_URL}/properties/buildings`).reply(401);

      await expect(getProperties()).rejects.toThrow('Error getting properties');
      expect(handleAuthFailureSpy).toHaveBeenCalled();
    });
  });

  describe('addUnitToProperty', () => {
    const mockUnit: UnitDetail = {
      unitNumber: 'A101',
      unitType: '2BHK',
      floor: 1,
      bedrooms: 2,
      bathrooms: 2,
      squareFootage: 1200,
      furnished: Furnished.Unfurnished,
      balcony: Balcony.Yes,
      baseRent: 2000,
      baseSecurityDeposit: 4000,
      maintenanceCharges: 200,
      occupancy: Occupancy.Vacant,
      utilityMeterNumber: 'MTR-001',
      unitImages: ['unit1.jpg'],
    };

    it('should successfully add a unit to property', async () => {
      const mockToken = 'valid-token';
      const propertyId = 'prop-123';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      const mockResponse = {
        success: true,
        data: {
          id: 'unit-123',
          propertyId: 'prop-123',
          unitNumber: 'A101',
          unitType: '2BHK',
          floor: 1,
          bedrooms: 2,
          bathrooms: 2,
          squareFootage: 1200,
          furnished: 'UNFURNISHED',
          balcony: 'YES',
          baseRent: 2000,
          baseSecurityDeposit: 4000,
          maintenanceCharges: 200,
          occupancyStatus: 'VACANT',
          utilityMeterNumbers: 'MTR-001',
          imageUrls: ['unit1.jpg'],
          createdAt: '2024-01-01',
          updatedAt: '2024-01-01',
        },
        message: 'Unit added successfully',
        path: null,
        errors: null,
        timestamp: '2024-01-01',
      };

      mock.onPost(`${BACKEND_URL}/apartments`).reply(200, mockResponse);

      const result = await addUnitToProperty(mockUnit, propertyId);

      expect(result).toEqual(mockResponse);
      const requestData = JSON.parse(mock.history.post[0].data);
      expect(requestData.propertyId).toBe(propertyId);
      expect(requestData.unitNumber).toBe('A101');
      expect(requestData.baseRent).toBe(2000);
    });

    it('should throw error when token is missing', async () => {
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(null);

      await expect(addUnitToProperty(mockUnit, 'prop-123')).rejects.toThrow();
    });
  });

  describe('getPropertyDetail', () => {
    it('should successfully fetch property details', async () => {
      const mockToken = 'valid-token';
      const propertyId = 'prop-123';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      const mockResponse = {
        success: true,
        data: {
          id: 'prop-123',
          name: 'Test Building',
          address: '123 Test St',
          propertyType: 'RESIDENTIAL',
          residentialType: 'APARTMENT',
          totalUnits: 10,
          occupiedUnits: 7,
          vacantUnits: 3,
          imageUrls: ['image1.jpg'],
          createdAt: '2024-01-01',
          updatedAt: '2024-01-01',
          amenities: 'Pool, Gym',
          totalFloors: 5,
          yearBuilt: 2020,
        },
        message: 'Property details fetched successfully',
        path: null,
        errors: null,
        timestamp: '2024-01-01',
      };

      mock.onGet(`${BACKEND_URL}/properties/buildings/${propertyId}`).reply(200, mockResponse);

      const result = await getPropertyDetail(propertyId);

      expect(result).toEqual(mockResponse);
      expect(result.data.id).toBe(propertyId);
    });
  });

  describe('getUnitsUnderProperty', () => {
    it('should successfully fetch units under a property', async () => {
      const mockToken = 'valid-token';
      const propertyId = 'prop-123';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      const mockResponse = {
        success: true,
        data: [
          {
            id: 'unit-1',
            propertyId: 'prop-123',
            unitNumber: 'A101',
            unitType: '2BHK',
            floor: 1,
            bedrooms: 2,
            bathrooms: 2,
            squareFootage: 1200,
            occupancyStatus: 'OCCUPIED',
            baseRent: 2000,
            baseSecurityDeposit: 4000,
            maintenanceCharges: 200,
            furnished: 'UNFURNISHED',
            balcony: 'YES',
            utilityMeterNumbers: 'MTR-001',
            imageUrls: ['unit1.jpg'],
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
          },
        ],
        message: 'Units fetched successfully',
        path: null,
        errors: null,
        timestamp: '2024-01-01',
      };

      mock.onGet(`${BACKEND_URL}/apartments/property/${propertyId}`).reply(200, mockResponse);

      const result = await getUnitsUnderProperty(propertyId);

      expect(result).toEqual(mockResponse);
      expect(result.data).toHaveLength(1);
      expect(result.data[0].propertyId).toBe(propertyId);
    });
  });

  describe('deleteProperty', () => {
    it('should successfully delete a property', async () => {
      const mockToken = 'valid-token';
      const propertyId = 'prop-123';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      const mockResponse = {
        success: true,
        message: 'Property deleted successfully',
        data: null,
      };

      mock.onDelete(`${BACKEND_URL}/properties/buildings/${propertyId}`).reply(200, mockResponse);

      const result = await deleteProperty(propertyId);

      expect(result).toEqual(mockResponse);
      expect(mock.history.delete[0].headers?.Authorization).toBe(`Bearer ${mockToken}`);
    });

    it('should handle errors when deleting property', async () => {
      const mockToken = 'valid-token';
      const propertyId = 'prop-123';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      mock.onDelete(`${BACKEND_URL}/properties/buildings/${propertyId}`).reply(500);

      await expect(deleteProperty(propertyId)).rejects.toThrow(
        'Some error occured while deleting the property'
      );
    });
  });

  describe('editProperty', () => {
    const mockProperty: Property = {
      propertyName: 'Updated Building',
      propertyAddress: '456 Updated St',
      propertyType: 'COMMERCIAL',
      residentialType: null,
      numberOfUnits: 15,
      propertyImages: ['updated1.jpg'],
    };

    it('should successfully edit a property', async () => {
      const mockToken = 'valid-token';
      const propertyId = 'prop-123';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      const mockResponse = {
        success: true,
        data: {
          id: propertyId,
          name: 'Updated Building',
          address: '456 Updated St',
          propertyType: 'COMMERCIAL',
          residentialType: null,
          totalUnits: 15,
          createdAt: '2024-01-01',
          updatedAt: '2024-01-02',
          amenities: null,
          totalFloors: null,
          yearBuilt: null,
        },
        message: 'Property updated successfully',
        path: null,
        errors: null,
        timestamp: '2024-01-02',
      };

      mock.onPut(`${BACKEND_URL}/properties/buildings/${propertyId}`).reply(200, mockResponse);

      const result = await editProperty(mockProperty, propertyId);

      expect(result).toEqual(mockResponse);
      const requestData = JSON.parse(mock.history.put[0].data);
      expect(requestData.name).toBe('Updated Building');
      expect(requestData.totalUnits).toBe(15);
    });
  });

  describe('getTenantsOfProperty', () => {
    it('should successfully fetch tenants of a property', async () => {
      const mockToken = 'valid-token';
      const propertyId = 'prop-123';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      const mockResponse = {
        success: true,
        data: [
          {
            tenantId: 'tenant-1',
            tenantName: 'John Doe',
            firstName: 'John',
            lastName: 'Doe',
            email: 'john@example.com',
            phone: '+1234567890',
            photo: null,
            accountStatus: 'ACTIVE',
            totalActiveLeases: 1,
            totalProperties: 1,
            totalMonthlyRent: 2000,
            createdAt: '2024-01-01',
          },
        ],
        message: 'Tenants fetched successfully',
        path: null,
        errors: null,
        timestamp: '2024-01-01',
      };

      mock.onGet(`${BACKEND_URL}/properties/buildings/${propertyId}/tenants`).reply(200, mockResponse);

      const result = await getTenantsOfProperty(propertyId);

      expect(result).toEqual(mockResponse);
      expect(result.data).toHaveLength(1);
    });
  });

  describe('getRecentMaintenceOfProperty', () => {
    it('should successfully fetch recent maintenance of a property', async () => {
      const mockToken = 'valid-token';
      const propertyId = 'prop-123';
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
            apartmentUnitType: '2BHK',
            apartmentId: 'unit-1',
            serviceCategoryName: 'Plumbing',
            serviceCategoryId: 'cat-1',
            requesterEmail: 'tenant@example.com',
            requesterId: 'tenant-1',
            requesterName: 'John Doe',
            tenantEmail: 'tenant@example.com',
            tenantId: 'tenant-1',
            tenantName: 'John Doe',
            tenantPhoto: null,
            assignedToEmail: null,
            assignedToId: null,
            assignedToName: null,
            landlordEmail: 'manager@example.com',
            landlordId: 'manager-1',
            landlordName: 'Manager',
            landlordPhone: '+9876543210',
            managerInitiated: false,
            scheduledAt: null,
            submittedAt: '2024-01-01',
            resolvedAt: null,
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
            photos: null,
          },
        ],
        message: 'Maintenance requests fetched successfully',
        path: null,
        errors: null,
        timestamp: '2024-01-01',
      };

      mock
        .onGet(`${BACKEND_URL}/properties/buildings/${propertyId}/maintenance/recent`)
        .reply(200, mockResponse);

      const result = await getRecentMaintenceOfProperty(propertyId);

      expect(result).toEqual(mockResponse);
      expect(result.data).toHaveLength(1);
      expect(result.data[0].title).toBe('Leaking faucet');
    });

    it('should handle 401 unauthorized', async () => {
      const mockToken = 'invalid-token';
      const propertyId = 'prop-123';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);
      const handleAuthFailureSpy = jest.spyOn(tokenUtils, 'handleAuthenticationFailure').mockResolvedValue();

      mock.onGet(`${BACKEND_URL}/properties/buildings/${propertyId}/maintenance/recent`).reply(401);

      await expect(getRecentMaintenceOfProperty(propertyId)).rejects.toThrow(
        'Some error occured while getting maintenance of property'
      );
      expect(handleAuthFailureSpy).toHaveBeenCalled();
    });
  });

  describe('getUnoccupiedProperties', () => {
    it('should successfully fetch unoccupied properties', async () => {
      const mockToken = 'valid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      const mockResponse = {
        success: true,
        data: [
          {
            id: 'unit-1',
            propertyId: 'prop-1',
            unitNumber: 'B202',
            occupancyStatus: 'VACANT',
            baseRent: 1800,
            unitType: '1BHK',
            floor: 2,
            bedrooms: 1,
            bathrooms: 1,
            squareFootage: 800,
            furnished: 'SEMI_FURNISHED',
            balcony: 'NO',
            baseSecurityDeposit: 3600,
            maintenanceCharges: 150,
            utilityMeterNumbers: 'MTR-002',
            imageUrls: null,
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
          },
        ],
        message: 'Unoccupied units fetched successfully',
        path: null,
        errors: null,
        timestamp: '2024-01-01',
      };

      mock.onGet(`${BACKEND_URL}/properties/unoccupied`).reply(200, mockResponse);

      const result = await getUnoccupiedProperties();

      expect(result).toEqual(mockResponse);
      expect(result.data[0].occupancyStatus).toBe('VACANT');
    });

    it('should handle errors', async () => {
      const mockToken = 'valid-token';
      jest.spyOn(tokenUtils, 'getToken').mockResolvedValue(mockToken);

      mock.onGet(`${BACKEND_URL}/properties/unoccupied`).networkError();

      await expect(getUnoccupiedProperties()).rejects.toThrow(
        'Some error occured while getting unoccupied properties'
      );
    });
  });
});
