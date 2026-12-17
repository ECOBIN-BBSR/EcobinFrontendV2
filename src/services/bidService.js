
import api from "./api";

const BASE_URL = "/v1/bids";

const bidService = {

  // 1. Place a new bid
  placeBid: async (bidData) => {
    const response = await api.post(BASE_URL, bidData);
    return response.data;
  },

  // 2. Update bid status
  updateBidStatus: async (bidId, status, sellerId = null, collectorId = null) => {
    const response = await api.put(
      `${BASE_URL}/${bidId}/status`,
      {
        status,
        sellerId,
        collectorId
      }
    );
    return response.data;
  },

  // 3. Update bid price (within 30 minutes)
  updateBidPrice: async (bidId, collectorId, bidPrice) => {
    const response = await api.put(
      `${BASE_URL}/${bidId}/price`,
      { bidPrice },
      {
        params: { collectorId }
      }
    );
    return response.data;
  },

  // 4. Get bid by ID
  getBidById: async (bidId) => {
    const response = await api.get(`${BASE_URL}/${bidId}`);
    return response.data;
  },

  // 5. Get all bids for a product
  getBidsByProduct: async (productId) => {
    const response = await api.get(
      `${BASE_URL}/product/${productId}`
    );
    return response.data;
  },

  // 6. Get all bids by collector
  getBidsByCollector: async (collectorId) => {
    const response = await api.get(
      `${BASE_URL}/collector/${collectorId}`
    );
    return response.data;
  },

  // 7. Get highest bid for a product
  getHighestBidByProduct: async (productId) => {
    const response = await api.get(
      `${BASE_URL}/product/${productId}/highest`
    );
    return response.data;
  },

};

export default bidService;
