
import axios from "axios";

const BASE_URL = "http://localhost:8082/api/v1/bids";

const bidService = {

  // 1. Place a new bid
  placeBid: async (bidData) => {
    const response = await axios.post(BASE_URL, bidData);
    return response.data;
  },

  // 2. Update bid status
  updateBidStatus: async (bidId, status) => {
    const response = await axios.put(
      `${BASE_URL}/${bidId}/status`,
      { status }
    );
    return response.data;
  },

  // 3. Get bid by ID
  getBidById: async (bidId) => {
    const response = await axios.get(`${BASE_URL}/${bidId}`);
    return response.data;
  },

  // 4. Get all bids for a product
  getBidsByProduct: async (productId) => {
    const response = await axios.get(
      `${BASE_URL}/product/${productId}`
    );
    return response.data;
  },

  // 5. Get all bids by collector
  getBidsByCollector: async (collectorId) => {
    const response = await axios.get(
      `${BASE_URL}/collector/${collectorId}`
    );
    return response.data;
  },

    getHighestBidByProduct: async (productId) => {
    const response = await axios.get(
      `${BASE_URL}/product/${productId}/highest`
    );
    return response.data;
  },

};

export default bidService;
