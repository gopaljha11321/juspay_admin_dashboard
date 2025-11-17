import type { TopSellingProduct } from "../types";
import { formatCurrency } from "../utils/format.utils";
import { ANALYTICS_LABELS, TABLE_HEADERS } from "../constants/analytics.constants";
import "../styles/TopProductsTable.css";

type TopProductsTableProps = {
  products: TopSellingProduct[];
};

export const TopProductsTable = ({ products }: TopProductsTableProps) => {
  return (
    <div className="top-products">
      <h3 className="top-products__title">
        {ANALYTICS_LABELS.TOP_SELLING_PRODUCTS}
      </h3>
      <div className="top-products__table-wrapper">
        <table className="top-products__table">
          <thead>
            <tr>
              <th>{TABLE_HEADERS.NAME}</th>
              <th>{TABLE_HEADERS.PRICE}</th>
              <th>{TABLE_HEADERS.QUANTITY}</th>
              <th>{TABLE_HEADERS.AMOUNT}</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td className="top-products__name">{product.name}</td>
                <td>{formatCurrency(product.price)}</td>
                <td>{product.quantity}</td>
                <td>{formatCurrency(product.amount)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

