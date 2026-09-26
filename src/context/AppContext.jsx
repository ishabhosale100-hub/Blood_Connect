import React, { createContext, useContext, useState } from 'react';
import { initialRequisitions } from '../data/mockRequisitions';
import { initialFacilities } from '../data/mockFacilities';
import { mockInventory } from '../data/mockInventory';
import { mockBloodBanks } from '../data/mockBloodBanks';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [requisitions, setRequisitions] = useState(initialRequisitions);
  const [facilities, setFacilities] = useState(initialFacilities);
  const [inventory, setInventory] = useState(mockInventory);
  const [bloodBanks, setBloodBanks] = useState(mockBloodBanks);
  
  // Search query state shared between Find Blood, Home, and Search Results
  const [searchParams, setSearchParams] = useState({
    bloodGroup: 'O+',
    component: 'Packed Red Blood Cells (PRBC)',
    radius: '10 km',
    inStockOnly: true,
    district: 'All Districts'
  });

  // Toast feedback state
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Add new emergency requisition
  const addRequisition = (newReq) => {
    const created = {
      ...newReq,
      id: `REQ-${Math.floor(1000 + Math.random() * 9000)}`,
      elapsed: 'Just now',
      status: 'Pending Dispatch',
      priorityType: newReq.priority.includes('CRITICAL') ? 'critical' : newReq.priority.includes('High') ? 'high' : 'routine'
    };
    setRequisitions((prev) => [created, ...prev]);
    addToast(`Requisition #${created.id} broadcast to central medical grid!`, 'success');
    return created.id;
  };

  // Update requisition status (Approve & Dispense, Release to Van, etc.)
  const updateRequisitionStatus = (id, newStatus) => {
    setRequisitions((prev) =>
      prev.map((req) => (req.id === id ? { ...req, status: newStatus } : req))
    );
    addToast(`Order #${id} updated: ${newStatus}`, 'info');
  };

  // Quick add / restock inventory
  const adjustInventory = (bloodType, amount = 1) => {
    setInventory((prev) =>
      prev.map((item) => {
        if (item.type === bloodType) {
          const newTotal = item.total + amount;
          return {
            ...item,
            total: newTotal,
            prbc: item.prbc + amount,
            status: newTotal > 15 ? 'Healthy' : newTotal > 5 ? 'Moderate' : 'Critical',
            isCritical: newTotal <= 5
          };
        }
        return item;
      })
    );
    addToast(`Restocked ${amount} unit(s) of ${bloodType}`, 'success');
  };

  // Facility authorization
  const activateFacility = (id) => {
    setFacilities((prev) =>
      prev.map((fac) => (fac.id === id ? { ...fac, status: 'Active & Authorized' } : fac))
    );
    addToast(`Facility ${id} successfully authorized & synced to Grid`, 'success');
  };

  const requestInspection = (id) => {
    addToast(`Audit inspection order issued for ${id}`, 'info');
  };

  // Broadcast SOS alert
  const broadcastSos = (group = 'O+', count = 3400) => {
    addToast(`🚨 Emergency geofence alert pushed to ${count.toLocaleString()}+ verified nearby ${group} donors!`, 'urgent');
  };

  return (
    <AppContext.Provider
      value={{
        requisitions,
        facilities,
        inventory,
        bloodBanks,
        searchParams,
        setSearchParams,
        toasts,
        addToast,
        removeToast,
        addRequisition,
        updateRequisitionStatus,
        adjustInventory,
        activateFacility,
        requestInspection,
        broadcastSos
      }}
    >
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
