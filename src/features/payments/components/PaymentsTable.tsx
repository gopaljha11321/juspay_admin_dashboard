import type { PaymentsTableProps } from "../types";
import { formatRelativeTime } from "../../../utils/formatRelativeTime";
import { SearchInput } from "src/components/ui/searchInput";
import ChevronRight from "src/assets/svgs/chevronRight";
import ChevronLeft from "src/assets/svgs/chevronLeft";
import PlusIcon from "src/assets/svgs/plus";
import FilterIcon from "src/assets/svgs/filter";
import SortArrowsIcon from "src/assets/svgs/sortArrows";
import CalendarIcon from "src/assets/svgs/calendar";
import { usePaymentsTable } from "../hooks/usePaymentsTable";
import { getInitials, getAvatarColor } from "../utils/avatar.utils";
import { getStatusLabel } from "../utils/status.utils";
import {
  PAYMENTS_TABLE_CONSTANTS,
  TABLE_MESSAGES,
} from "../constants/paymentsTable.constants";

export const PaymentsTable = ({
  payments,
  isLoading,
  searchQuery,
  setSearchQuery,
  statusFilter,
  setStatusFilter,
  handleToggleDashboard,
}: PaymentsTableProps) => {
  const {
    page,
    pageCount,
    selectedRows,
    paginatedPayments,
    filteredPaymentsCount,
    setPage,
    toggleRowSelection,
    toggleAllRows,
    setSort,
    sortIndicatorFor,
    goToNextPage,
    goToPreviousPage,
    isAllRowsSelected,
  } = usePaymentsTable({ payments, searchQuery });

  return (
    <div>
      <div className="order-list-header">
        {TABLE_MESSAGES.ORDER_LIST_HEADER}
      </div>

      <section className="order-list-wrapper">
        <div className="table-filters">
          <div className="table-filters__left">
            <button className="filter-btn filter-btn--icon">
              <PlusIcon />
            </button>
            <button className="filter-btn filter-btn--icon">
              <FilterIcon />
            </button>
            <button className="filter-btn filter-btn--icon">
              <SortArrowsIcon />
            </button>
          </div>
          <div className="table-filters__right">
            <SearchInput
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={PAYMENTS_TABLE_CONSTANTS.SEARCH_PLACEHOLDER}
              hideKbdShortcut
              hocStyles={{ width: PAYMENTS_TABLE_CONSTANTS.SEARCH_INPUT_WIDTH }}
            />
          </div>
        </div>

        <div className="table-card" aria-label="Payments table">
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th
                    style={{
                      width: PAYMENTS_TABLE_CONSTANTS.CHECKBOX_COLUMN_WIDTH,
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={isAllRowsSelected}
                      onChange={toggleAllRows}
                      className="table-checkbox"
                    />
                  </th>
                  <th>
                    <button type="button" onClick={() => setSort("id")}>
                      Order ID {sortIndicatorFor("id")}
                    </button>
                  </th>
                  <th>
                    <button type="button" onClick={() => setSort("customer")}>
                      User {sortIndicatorFor("customer")}
                    </button>
                  </th>
                  <th>Project</th>
                  <th>Address</th>
                  <th>
                    <button type="button" onClick={() => setSort("date")}>
                      Date {sortIndicatorFor("date")}
                    </button>
                  </th>
                  <th>
                    <button type="button" onClick={() => setSort("status")}>
                      Status {sortIndicatorFor("status")}
                    </button>
                  </th>
                  <th
                    style={{
                      width: PAYMENTS_TABLE_CONSTANTS.CHECKBOX_COLUMN_WIDTH,
                    }}
                  ></th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr>
                    <td colSpan={PAYMENTS_TABLE_CONSTANTS.TABLE_COLUMNS_COUNT}>
                      {TABLE_MESSAGES.LOADING}
                    </td>
                  </tr>
                ) : paginatedPayments.length > 0 ? (
                  paginatedPayments.map((payment) => (
                    <tr
                      key={payment.id}
                      className={
                        selectedRows.has(payment.id)
                          ? "table-row--selected"
                          : ""
                      }
                      onClick={() => handleToggleDashboard()}
                    >
                      <td>
                        <input
                          type="checkbox"
                          checked={selectedRows.has(payment.id)}
                          onChange={() => toggleRowSelection(payment.id)}
                          className="table-checkbox"
                        />
                      </td>
                      <td className="table-cell--id">{payment.id}</td>
                      <td>
                        <div className="table-customer">
                          <div
                            className="table-customer__avatar"
                            style={{
                              background: getAvatarColor(payment.customer),
                            }}
                          >
                            {getInitials(payment.customer)}
                          </div>
                          <span className="table-customer__name">
                            {payment.customer}
                          </span>
                        </div>
                      </td>
                      <td className="table-cell--order">
                        {payment?.project ?? payment?.orderId ?? "-"}
                      </td>
                      <td className="table-cell--location">
                        {payment?.location ?? "-"}
                      </td>
                      <td className="table-cell--date">
                        <span className="table-date">
                          <CalendarIcon className="table-date__icon" />
                          {formatRelativeTime(payment.date)}
                        </span>
                      </td>
                      <td>
                        <span
                          className={`status-pill status-pill--${payment.status}`}
                        >
                          <span className="status-pill__dot" />
                          {getStatusLabel(payment.status)}
                        </span>
                      </td>
                      <td>
                        <button
                          className="table-menu-btn"
                          aria-label="More options"
                        >
                          ⋯
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={PAYMENTS_TABLE_CONSTANTS.TABLE_COLUMNS_COUNT}>
                      {TABLE_MESSAGES.NO_RESULTS}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <footer className="pagination">
            <div className="pagination__info"></div>
            <div className="pagination__controls">
              <button
                type="button"
                className="pagination__btn"
                onClick={goToPreviousPage}
                disabled={page === 1}
                aria-label="Previous page"
              >
                <ChevronLeft width={20} height={20} />
              </button>
              {Array.from({ length: pageCount }).map((_, index) => {
                const pageNumber = index + 1;
                return (
                  <button
                    key={pageNumber}
                    type="button"
                    className={`pagination__btn ${
                      page === pageNumber ? "pagination__btn--active" : ""
                    }`}
                    onClick={() => setPage(pageNumber)}
                  >
                    {pageNumber}
                  </button>
                );
              })}
              <button
                type="button"
                className="pagination__btn"
                onClick={goToNextPage}
                disabled={page === pageCount}
                aria-label="Next page"
              >
                <ChevronRight width={20} height={20} fillOpacity={1} />
              </button>
            </div>
          </footer>
        </div>
      </section>
    </div>
  );
};
