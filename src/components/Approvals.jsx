import React, { useState, useEffect } from 'react';
import { Package, CheckCircle, XCircle, Clock, User } from 'lucide-react';
import { api } from '../api';

const Approvals = () => {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processingAssets, setProcessingAssets] = useState(new Set());

  useEffect(() => {
    loadPendingAssets();
  }, []);

  const loadPendingAssets = async () => {
    try {
      const assetsData = await api.getAssets();
      const pendingAssets = assetsData.filter(asset => asset.status === 'Pending Approval');
      setAssets(pendingAssets);
    } catch (error) {
      console.error('Error loading pending assets:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (assetId) => {
    setProcessingAssets(prev => new Set([...prev, assetId]));
    
    try {
      const result = await api.approveAsset(assetId);
      if (result.success) {
        setAssets(assets.filter(asset => asset.id !== assetId));
      }
    } catch (error) {
      console.error('Error approving asset:', error);
    } finally {
      setProcessingAssets(prev => {
        const newSet = new Set(prev);
        newSet.delete(assetId);
        return newSet;
      });
    }
  };

  const handleReject = async (assetId) => {
    if (!window.confirm('Are you sure you want to reject this asset? This will permanently delete it.')) {
      return;
    }

    setProcessingAssets(prev => new Set([...prev, assetId]));
    
    try {
      const result = await api.rejectAsset(assetId);
      if (result.success) {
        setAssets(assets.filter(asset => asset.id !== assetId));
      }
    } catch (error) {
      console.error('Error rejecting asset:', error);
    } finally {
      setProcessingAssets(prev => {
        const newSet = new Set(prev);
        newSet.delete(assetId);
        return newSet;
      });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Asset Approvals</h1>
          <p className="text-gray-600">Review and approve pending asset requests</p>
        </div>
        <div className="flex items-center space-x-2 bg-yellow-50 px-3 py-2 rounded-lg">
          <Clock size={16} className="text-yellow-600" />
          <span className="text-sm font-medium text-yellow-800">
            {assets.length} pending
          </span>
        </div>
      </div>

      {assets.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <CheckCircle size={64} className="mx-auto text-green-400 mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">All caught up!</h3>
          <p className="text-gray-500">No assets pending approval at the moment.</p>
        </div>
      ) : (
        <div className="grid gap-6">
          {assets.map((asset) => {
            const isProcessing = processingAssets.has(asset.id);
            
            return (
              <div key={asset.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                        <Package size={24} className="text-yellow-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{asset.name}</h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                          <span>ID: {asset.id}</span>
                          <span>•</span>
                          <span>Location: {asset.location}</span>
                          <span>•</span>
                          <span>Added: {asset.dateAdded}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center space-x-2 text-sm text-gray-500 mr-4">
                        <User size={16} />
                        <span>{asset.addedBy}</span>
                      </div>
                      <span className="px-3 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded-full">
                        Pending Approval
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-end space-x-3 mt-6 pt-6 border-t border-gray-200">
                    <button
                      onClick={() => handleReject(asset.id)}
                      disabled={isProcessing}
                      className={`
                        inline-flex items-center px-4 py-2 border border-red-300 text-red-700 bg-white 
                        rounded-lg font-medium transition-all duration-200
                        ${isProcessing 
                          ? 'opacity-50 cursor-not-allowed' 
                          : 'hover:bg-red-50 hover:border-red-400 hover:text-red-800 active:scale-95'
                        }
                      `}
                    >
                      {isProcessing ? (
                        <div className="w-4 h-4 border-2 border-red-600 border-t-transparent rounded-full animate-spin mr-2" />
                      ) : (
                        <XCircle size={16} className="mr-2" />
                      )}
                      Reject
                    </button>
                    <button
                      onClick={() => handleApprove(asset.id)}
                      disabled={isProcessing}
                      className={`
                        inline-flex items-center px-6 py-2 bg-green-600 text-white rounded-lg 
                        font-medium transition-all duration-200
                        ${isProcessing 
                          ? 'opacity-50 cursor-not-allowed' 
                          : 'hover:bg-green-700 hover:shadow-lg active:scale-95'
                        }
                      `}
                    >
                      {isProcessing ? (
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                      ) : (
                        <CheckCircle size={16} className="mr-2" />
                      )}
                      Approve
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Approvals;