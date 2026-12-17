
import {
  CalendarCheck,
  Wallet,
  Check,
  Info,
  CircleCheck
} from 'lucide-react';

const stages = [
  {
    name: 'Pending',
    icon: CalendarCheck,
    description: 'Bid accepted'
  },
  {
    name: 'Active',
    icon: Wallet,
    description: 'Awaiting cash collection'
  },
  {
    name: 'Completed',
    icon: Check,
    description: 'Cash received'
  }
];

const statusMessages = {
  Pending: 'Bid accepted. Awaiting payment activation.',
  Active: 'Payment is active. Awaiting cash collection.',
  Completed: 'Cash collected successfully. Payment completed.'
};

function PaymentProgress({ payment }) {
  const currentStage = stages.findIndex(
    (stage) => stage.name === payment.status
  );

  const timestamps = [
    payment.createdAt,
    payment.activatedAt,
    payment.completedAt
  ];

  const progress = Math.max(0, currentStage) * 50;

  const StatusIcon =
    payment.status === 'Completed' ? CircleCheck : Info;

  return (
    <section className="payment-progress-card">

      {/* Card header */}

      <div className="progress-card-header">
        <div>
          <h2>Payment Status</h2>
          <p>
            Payment #{String(payment.id).padStart(3, '0')}
            {' \u00B7 '}Cash on delivery
          </p>
        </div>

        <div className={`payment-status-badge ${
          payment.status.toLowerCase()
        }`}>
          <span className="status-dot" />
          {payment.status}
        </div>
      </div>

      {/* Payment details */}

      <div className="payment-details-grid">

        <div className="payment-detail-item bid-detail">
          <span className="payment-detail-label">
            Bid ID
          </span>

          <span className="payment-detail-value">
            {payment.bidId || 'Unavailable'}
          </span>
        </div>

        <div className="payment-detail-item">
          <span className="payment-detail-label">
            Seller ID
          </span>

          <span className="payment-detail-value">
            {payment.sellerId ?? 'Unavailable'}
          </span>
        </div>

        <div className="payment-detail-item">
          <span className="payment-detail-label">
            Collector ID
          </span>

          <span className="payment-detail-value">
            {payment.buyerId ?? 'Unavailable'}
          </span>
        </div>

      </div>

      {/* Payment progress tracker */}

      <div
        className="payment-stepper"
        role="group"
        aria-label={`Payment status: ${payment.status}`}
      >

        <div className="stepper-track">
          <div
            className="stepper-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        {stages.map((stage, index) => {
          const Icon = stage.icon;

          const isCompleted =
            index < currentStage || currentStage === 2;

          const isCurrent =
            index === currentStage && currentStage !== 2;

          const stepClass = isCompleted
            ? 'completed'
            : isCurrent
              ? 'current'
              : 'upcoming';

          return (
            <div
              key={stage.name}
              className={`payment-step ${stepClass}`}
              aria-current={
                index === currentStage ? 'step' : undefined
              }
            >
              <div className="step-icon-wrapper">
                <div className="step-icon">
                  {isCompleted ? (
                    <Check size={23} strokeWidth={2.5} />
                  ) : (
                    <Icon size={23} strokeWidth={1.8} />
                  )}
                </div>
              </div>

              <h3 className="step-title">
                {stage.name}
              </h3>

              <p className="step-description">
                {stage.description}
              </p>

              <span className="step-state">
                {isCompleted
                  ? 'Finished'
                  : isCurrent
                    ? 'In progress'
                    : 'Upcoming'}
              </span>

              <p className="step-timestamp">
                {timestamps[index] || '\u2014'}
              </p>
            </div>
          );
        })}
      </div>

      {/* Status information */}

      <div className="progress-message">
        <StatusIcon size={18} strokeWidth={1.8} />

        <p aria-live="polite">
          {statusMessages[payment.status]
            || 'Payment status unavailable.'}
        </p>
      </div>

    </section>
  );
}

export default PaymentProgress;
