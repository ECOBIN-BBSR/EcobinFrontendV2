
import { ArrowUpRight } from 'lucide-react';

function PaymentHistory({
  payments,
  selectedPaymentId,
  onSelectPayment
}) {
  return (
    <section className="history-card">
      <div className="history-header">
        <h2 className="section-title">
          Payment History
        </h2>

        <span className="history-count">
          {payments.length} payments
        </span>
      </div>

      <div className="table-wrapper">
        <table className="payment-table">
          <thead>
            <tr>
              <th>Payment ID</th>
              <th>Bid ID</th>
              <th>Created At</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {payments.map((payment) => (
              <tr
                key={payment.id}
                className={
                  selectedPaymentId === payment.id
                    ? 'selected-row'
                    : ''
                }
              >
                <td className="payment-id">
                  #{String(payment.id).padStart(3, '0')}
                </td>

                <td className="payment-bid-id">
                  <span title={payment.bidId || ''}>
                    {payment.bidId
                      ? `${payment.bidId.slice(0, 8)}...`
                      : 'Unavailable'}
                  </span>
                </td>

                <td>{payment.createdAt}</td>

                <td>
                  <span
                    className={`payment-status-badge ${
                      payment.status.toLowerCase()
                    }`}
                  >
                    <span className="status-dot" />
                    {payment.status}
                  </span>
                </td>

                <td>
                  <button
                    type="button"
                    className="view-payment-button"
                    onClick={() => onSelectPayment(payment.id)}
                    aria-pressed={
                      selectedPaymentId === payment.id
                    }
                  >
                    {selectedPaymentId === payment.id
                      ? 'Viewing'
                      : 'View'}

                    <ArrowUpRight size={14} />
                  </button>
                </td>
              </tr>
            ))}

            {payments.length === 0 && (
              <tr>
                <td colSpan={5} className="empty-table">
                  No payments found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default PaymentHistory;
