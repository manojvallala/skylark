import dealsData from '../data/deals.json';
import workOrdersData from '../data/work_orders.json';

const STORAGE_KEY = 'monday_bi_agent_config';

export function getStoredConfig() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      console.error("Failed to parse saved config", e);
    }
  }
  return {
    apiKey: '',
    dealsBoardId: '',
    workOrdersBoardId: '',
    useLiveApi: false
  };
}

export function saveStoredConfig(config) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
}

/**
 * Main Data Fetcher - returns { deals, workOrders, isLiveApi, error }
 */
export async function fetchBoardData() {
  const config = getStoredConfig();

  if (config.useLiveApi && config.apiKey && config.dealsBoardId && config.workOrdersBoardId) {
    try {
      const deals = await fetchMondayBoardItems(config.apiKey, config.dealsBoardId, 'deals');
      const workOrders = await fetchMondayBoardItems(config.apiKey, config.workOrdersBoardId, 'workOrders');
      return {
        deals: deals.length > 0 ? deals : dealsData,
        workOrders: workOrders.length > 0 ? workOrders : workOrdersData,
        isLiveApi: true,
        error: null
      };
    } catch (err) {
      console.warn("Monday.com API fetch failed, defaulting to embedded dataset:", err);
      return {
        deals: dealsData,
        workOrders: workOrdersData,
        isLiveApi: false,
        error: `Live API Connection Error: ${err.message}. Defaulted to embedded dataset.`
      };
    }
  }

  // Standard Demo Mode
  return {
    deals: dealsData,
    workOrders: workOrdersData,
    isLiveApi: false,
    error: null
  };
}

/**
 * Execute GraphQL query to Monday.com API v2
 */
async function fetchMondayBoardItems(apiKey, boardId, boardType) {
  const query = `
    query {
      boards(ids: [${boardId}]) {
        items_page(limit: 500) {
          items {
            id
            name
            column_values {
              id
              title
              text
              value
            }
          }
        }
      }
    }
  `;

  const response = await fetch("https://api.monday.com/v2", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": apiKey,
      "API-Version": "2023-10"
    },
    body: JSON.stringify({ query })
  });

  const json = await response.json();
  if (json.errors) {
    throw new Error(json.errors[0].message || "Monday GraphQL API error");
  }

  const items = json.data?.boards?.[0]?.items_page?.items || [];
  return parseMondayItemsToSchema(items, boardType);
}

function parseMondayItemsToSchema(items, boardType) {
  return items.map(item => {
    const colMap = {};
    item.column_values?.forEach(cv => {
      colMap[cv.title?.toLowerCase() || cv.id] = cv.text;
    });

    if (boardType === 'deals') {
      return {
        id: item.id,
        deal_name: item.name,
        owner_code: colMap['owner code'] || colMap['owner'] || 'OWNER_001',
        client_code: colMap['client code'] || 'CLIENT_001',
        deal_status: colMap['deal status'] || colMap['status'] || 'Open',
        close_date_actual: colMap['close date (a)'] || colMap['close date'],
        closure_probability: colMap['closure probability'] || colMap['probability'],
        masked_deal_value: parseFloat(colMap['masked deal value'] || colMap['deal value'] || colMap['value'] || '0') || 0,
        tentative_close_date: colMap['tentative close date'],
        deal_stage: colMap['deal stage'] || colMap['stage'] || 'A. Lead Generated',
        product_deal: colMap['product deal'] || colMap['product'],
        sector_service: colMap['sector/service'] || colMap['sector'] || 'Others',
        created_date: colMap['created date']
      };
    } else {
      return {
        id: item.id,
        deal_name_masked: item.name,
        customer_name_code: colMap['customer name code'] || 'WOCOMPANY_001',
        serial_no: colMap['serial #'] || item.id,
        nature_of_work: colMap['nature of work'] || 'One time Project',
        execution_status: colMap['execution status'] || 'Ongoing',
        sector: colMap['sector'] || 'Others',
        amount_excl_gst: parseFloat(colMap['amount in rupees (excl of gst) (masked)'] || '0') || 0,
        billed_value_incl_gst: parseFloat(colMap['billed value in rupees (incl of gst.) (masked)'] || '0') || 0,
        collected_amount_incl_gst: parseFloat(colMap['collected amount in rupees (incl of gst.) (masked)'] || '0') || 0,
        amount_receivable: parseFloat(colMap['amount receivable (masked)'] || '0') || 0,
        wo_status_billed: colMap['wo status (billed)'] || 'Open',
        billing_status: colMap['billing status'] || 'Pending'
      };
    }
  });
}
