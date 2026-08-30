/**
 * Data Resilience & Quality Service
 * Cleans messy data, normalizes formats, and generates quality audit reports.
 */

export function normalizeSector(sector) {
  if (!sector) return 'Others';
  const s = sector.trim().toLowerCase();
  if (s.includes('renewable')) return 'Renewables';
  if (s.includes('mine') || s.includes('mining')) return 'Mining';
  if (s.includes('rail')) return 'Railways';
  if (s.includes('power')) return 'Powerline';
  if (s.includes('construct')) return 'Construction';
  if (s.includes('tender')) return 'Tender';
  if (s.includes('dsp')) return 'DSP';
  if (s.includes('manuf')) return 'Manufacturing';
  if (s.includes('aviat')) return 'Aviation';
  return 'Others';
}

export function formatDate(dateStr) {
  if (!dateStr || dateStr === 'None' || dateStr === 'nan') return null;
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toISOString().split('T')[0];
  } catch (e) {
    return dateStr;
  }
}

export function formatCurrency(num) {
  if (num === null || num === undefined || isNaN(num)) return '₹0';
  const val = Math.abs(num);
  if (val >= 10000000) {
    return `₹${(num / 10000000).toFixed(2)} Cr`;
  }
  if (val >= 100000) {
    return `₹${(num / 100000).toFixed(2)} Lakhs`;
  }
  if (val >= 1000) {
    return `₹${(num / 1000).toFixed(1)} K`;
  }
  return `₹${num.toLocaleString('en-IN')}`;
}

/**
 * Calculates dataset quality metrics and missing field statistics
 */
export function calculateDataQualityReport(deals = [], workOrders = []) {
  const dealsTotal = deals.length || 1;
  const woTotal = workOrders.length || 1;

  // Deals statistics
  let missingCloseDates = 0;
  let missingProbability = 0;
  let missingSectors = 0;

  deals.forEach(d => {
    if (!d.close_date_actual && !d.tentative_close_date) missingCloseDates++;
    if (!d.closure_probability && d.deal_status === 'Open') missingProbability++;
    if (!d.sector_service || d.sector_service === 'Others') missingSectors++;
  });

  // Work Orders statistics
  let missingInvoiceDate = 0;
  let missingCollectionDate = 0;
  let missingARPriority = 0;
  let missingExpectedBilling = 0;

  workOrders.forEach(w => {
    if (!w.last_invoice_date) missingInvoiceDate++;
    if (!w.collection_date) missingCollectionDate++;
    if (!w.ar_priority_account) missingARPriority++;
    if (!w.expected_billing_month) missingExpectedBilling++;
  });

  const dealsCompleteness = Math.round(((dealsTotal * 12 - (missingCloseDates + missingProbability + missingSectors)) / (dealsTotal * 12)) * 100);
  const woCompleteness = Math.round(((woTotal * 38 - (missingInvoiceDate + missingCollectionDate + missingARPriority + missingExpectedBilling)) / (woTotal * 38)) * 100);
  const overallHealth = Math.round((dealsCompleteness + woCompleteness) / 2);

  return {
    overallHealth,
    dealsCompleteness,
    woCompleteness,
    totalDeals: deals.length,
    totalWorkOrders: workOrders.length,
    dealCaveats: [
      { field: 'Close Date', missingCount: missingCloseDates, pct: Math.round((missingCloseDates / dealsTotal) * 100), note: 'Missing actual/tentative close date for open deals' },
      { field: 'Closure Probability', missingCount: missingProbability, pct: Math.round((missingProbability / dealsTotal) * 100), note: 'Open deals missing closure confidence' },
      { field: 'Unmapped Sector', missingCount: missingSectors, pct: Math.round((missingSectors / dealsTotal) * 100), note: 'Categorized under "Others" or missing sector tag' }
    ],
    woCaveats: [
      { field: 'Collection Date', missingCount: missingCollectionDate, pct: Math.round((missingCollectionDate / woTotal) * 100), note: 'Missing exact collection payment timestamps' },
      { field: 'AR Priority Account', missingCount: missingARPriority, pct: Math.round((missingARPriority / woTotal) * 100), note: 'Unclassified accounts receivable priority level' },
      { field: 'Expected Billing Month', missingCount: missingExpectedBilling, pct: Math.round((missingExpectedBilling / woTotal) * 100), note: 'Undated operational forecasting timeline' }
    ]
  };
}
