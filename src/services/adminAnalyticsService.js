
import api from "./api";

const ADMIN_ANALYTICS_API = "/api/v1/admin/analytics";

const getData = async (endpoint) => {
  const response = await api.get(
    `${ADMIN_ANALYTICS_API}${endpoint}`
  );

  return response.data?.data ?? response.data;
};

export const getAdminSummary = () =>
  getData("/summary");

export const getRevenueAndPickups = () =>
  getData("/revenue-pickups");

export const getCategoryDistribution = () =>
  getData("/categories");

export const getTopProducts = () =>
  getData("/top-products");

export const getRecentTransactions = () =>
  getData("/transactions");

export const getEnvironmentalImpact = () =>
  getData("/environmental-impact");
