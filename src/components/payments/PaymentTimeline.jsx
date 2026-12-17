
import {
  CalendarCheck,
  Wallet,
  CircleCheck
} from 'lucide-react';

function PaymentTimeline({ payment }) {
  const events = [
    {
      title: 'Payment Created',
      description: 'Payment initiated after bid acceptance',
      timestamp: payment.createdAt,
      icon: CalendarCheck
    },
    {
      title: 'Payment Activated',
      description: 'Payment collection initiated',
      timestamp: payment.activatedAt,
      icon: Wallet
    },
    {
      title: 'Payment Completed',
      description: 'Cash received successfully',
      timestamp: payment.completedAt,
      icon: CircleCheck
    }
  ];

  return (
    <section className="timeline-card">
      <h2 className="section-title">
        Payment Timeline
      </h2>

      <div className="timeline-list">
        {events.map((event) => {
          const Icon = event.icon;
          const isReached = Boolean(event.timestamp);

          return (
            <div
              className={`timeline-item ${
                isReached ? 'reached' : 'unreached'
              }`}
              key={event.title}
            >
              <div className="timeline-icon">
                <Icon size={18} strokeWidth={1.8} />
              </div>

              <div className="timeline-details">
                <h3>{event.title}</h3>
                <p>{event.description}</p>
              </div>

              <span className="timeline-timestamp">
                {event.timestamp || 'Not yet reached'}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default PaymentTimeline;
