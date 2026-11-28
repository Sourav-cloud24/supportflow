import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { DEFAULT_TICKET_FILTERS } from "@/constants/ticket.constants";

import type { SupportUiState, MobileWorkspaceView } from "@/types/support.type";
import type {
  TicketFilters,
  TicketStatus,
  TicketPriority,
  TicketSortOption,
} from "@/types/ticket.type";

/* ========================== INITIAL STATE ========================== */

function createInitialUiState(): SupportUiState {
  return {
    selectedTicketId: null,
    filters: { ...DEFAULT_TICKET_FILTERS },
    sortBy: "latest",
    mobileView: "inbox",
    customerPanelOpen: false,
  };
}

/* ========================== UI SLICE ========================== */

const uiSlice = createSlice({
  name: "ui",
  initialState: createInitialUiState,

  reducers: {
    selectTicket(state, action: PayloadAction<string | null>) {
      state.selectedTicketId = action.payload;
      state.mobileView = action.payload ? "conversation" : "inbox";
      state.customerPanelOpen = false;
    },

    setSearchQuery(state, action: PayloadAction<string>) {
      state.filters.searchQuery = action.payload;
    },

    setStatusFilter(state, action: PayloadAction<TicketStatus | "all">) {
      state.filters.status = action.payload;
    },

    setPriorityFilter(state, action: PayloadAction<TicketPriority | "all">) {
      state.filters.priority = action.payload;
    },

    setAgentFilter(state, action: PayloadAction<string>) {
      state.filters.assignedAgentId = action.payload;
    },

    setUnreadOnly(state, action: PayloadAction<boolean>) {
      state.filters.unreadOnly = action.payload;
    },

    setFilters(state, action: PayloadAction<Partial<TicketFilters>>) {
      state.filters = { ...state.filters, ...action.payload };
    },

    setSortBy(state, action: PayloadAction<TicketSortOption>) {
      state.sortBy = action.payload;
    },

    resetFilters(state) {
      state.filters = { ...DEFAULT_TICKET_FILTERS };
      state.sortBy = "latest";
    },

    setMobileView(state, action: PayloadAction<MobileWorkspaceView>) {
      state.mobileView = action.payload;
    },

    setCustomerPanelOpen(state, action: PayloadAction<boolean>) {
      state.customerPanelOpen = action.payload;
    },

    toggleCustomerPanel(state) {
      state.customerPanelOpen = !state.customerPanelOpen;
    },

    resetUiState() {
      return createInitialUiState();
    },
  },
});

export const {
  selectTicket,
  setSearchQuery,
  setStatusFilter,
  setPriorityFilter,
  setAgentFilter,
  setUnreadOnly,
  setFilters,
  setSortBy,
  resetFilters,
  setMobileView,
  setCustomerPanelOpen,
  toggleCustomerPanel,
  resetUiState,
} = uiSlice.actions;

export default uiSlice.reducer;
