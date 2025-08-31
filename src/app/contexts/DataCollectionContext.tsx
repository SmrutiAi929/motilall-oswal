"use client";

import React, { createContext, useContext, useState, FC, PropsWithChildren } from 'react';

export interface DataPoint {
  id: string;
  name: string;
  value: string | null;
  status: 'pending' | 'captured' | 'verified';
  timestamp?: Date;
}

interface DataCollectionContextValue {
  capturedData: DataPoint[];
  currentAgentType: 'MotilalOswal';
  switchAgentType: (agentType: 'MotilalOswal') => void;
  captureDataPoint: (dataId: string, value: string, status?: 'captured' | 'verified') => void;
  updateDataPoint: (dataId: string, updates: Partial<DataPoint>) => void;
  resetAllData: () => void;
  getCompletionPercentage: () => number;
  getCapturedCount: () => number;
  exportData: () => any;
}

const DataCollectionContext = createContext<DataCollectionContextValue | undefined>(undefined);

export const useDataCollection = () => {
  const context = useContext(DataCollectionContext);
  if (context === undefined) {
    throw new Error('useDataCollection must be used within a DataCollectionProvider');
  }
  return context;
};

export const DataCollectionProvider: FC<PropsWithChildren> = ({ children }) => {
  // Define data fields for Motilal Oswal
  const motilalOswalFields: DataPoint[] = [
    { id: 'customer_name', name: 'Customer Name', value: null, status: 'pending' },
    { id: 'ucc_number', name: 'UCC Number', value: null, status: 'pending' },
    { id: 'confirm_email', name: 'Email Confirmation', value: null, status: 'pending' },
    { id: 'updated_email', name: 'Updated Email', value: null, status: 'pending' },
    { id: 'confirm_brokerage', name: 'Brokerage Confirmation', value: null, status: 'pending' },
    { id: 'updated_brokerage', name: 'Updated Brokerage', value: null, status: 'pending' },
    { id: 'pms_interest', name: 'PMS Interest', value: null, status: 'pending' },
  ];

  const [capturedData, setCapturedData] = useState<DataPoint[]>(motilalOswalFields);
  const [currentAgentType, setCurrentAgentType] = useState<'MotilalOswal'>('MotilalOswal');

  // Function to switch agent type and reset data (kept for compatibility)
  const switchAgentType = (agentType: 'MotilalOswal') => {
    setCurrentAgentType(agentType);
    setCapturedData(motilalOswalFields);
  };

  const captureDataPoint = (dataId: string, value: string, status: 'captured' | 'verified' = 'captured') => {
    console.log(`[DataCollection] Capturing ${dataId}: ${value}`);
    setCapturedData(prev => prev.map(item => 
      item.id === dataId 
        ? { ...item, value, status, timestamp: new Date() }
        : item
    ));
  };

  const updateDataPoint = (dataId: string, updates: Partial<DataPoint>) => {
    setCapturedData(prev => prev.map(item => 
      item.id === dataId 
        ? { ...item, ...updates, timestamp: new Date() }
        : item
    ));
  };

  const resetAllData = () => {
    setCapturedData(prev => prev.map(item => ({
      ...item,
      value: null,
      status: 'pending' as const,
      timestamp: undefined
    })));
  };

  const getCompletionPercentage = () => {
    const capturedCount = capturedData.filter(item => item.status === 'captured' || item.status === 'verified').length;
    return Math.round((capturedCount / capturedData.length) * 100);
  };

  const getCapturedCount = () => {
    return capturedData.filter(item => item.status === 'captured' || item.status === 'verified').length;
  };

  const exportData = () => {
    return capturedData
      .filter(item => item.value)
      .reduce((acc, item) => {
        acc[item.name] = {
          value: item.value,
          timestamp: item.timestamp?.toISOString(),
          status: item.status
        };
        return acc;
      }, {} as any);
  };

  const value: DataCollectionContextValue = {
    capturedData,
    currentAgentType,
    switchAgentType,
    captureDataPoint,
    updateDataPoint,
    resetAllData,
    getCompletionPercentage,
    getCapturedCount,
    exportData,
  };

  return (
    <DataCollectionContext.Provider value={value}>
      {children}
    </DataCollectionContext.Provider>
  );
}; 