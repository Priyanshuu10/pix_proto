async function getSummary(query = {}) {
  return {
    from: query.from || null,
    to: query.to || null,
    metrics: {
      revenue: 0,
      orders: 0,
      customers: 0,
      refunds: 0,
      avgOrderValue: 0,
      conversionRate: 0,
    },
  };
}

async function getPerformance(query = {}) {
  return { metric: query.metric || 'revenue', interval: query.interval || 'day', series: [] };
}

async function getCategories(query = {}) {
  return { from: query.from || null, to: query.to || null, data: [] };
}

async function getTopProducts(query = {}) {
  return { from: query.from || null, to: query.to || null, limit: query.limit || 10, data: [] };
}

async function getCustomerRetention(query = {}) {
  return { from: query.from || null, to: query.to || null, data: { new: 0, returning: 0 } };
}

async function getGeography(query = {}) {
  return { from: query.from || null, to: query.to || null, cities: [] };
}

async function getHourlyOrders(query = {}) {
  return { from: query.from || null, to: query.to || null, data: [] };
}

async function getOrderStatus(query = {}) {
  return { from: query.from || null, to: query.to || null, data: [] };
}

async function getPaymentsAnalytics(query = {}) {
  return { from: query.from || null, to: query.to || null, data: [] };
}

async function createCustomReport(body = {}) {
  return { id: 'report-1', metrics: body.metrics || [], dimension: body.dimension || 'day', from: body.from || null, to: body.to || null };
}

async function exportReport(reportId, query = {}) {
  return { reportId, format: query.format || 'csv', exported: true };
}

export default {
  getSummary,
  getPerformance,
  getCategories,
  getTopProducts,
  getCustomerRetention,
  getGeography,
  getHourlyOrders,
  getOrderStatus,
  getPaymentsAnalytics,
  createCustomReport,
  exportReport,
};
