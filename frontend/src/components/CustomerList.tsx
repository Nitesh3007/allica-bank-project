import { useEffect, useState } from "react";
import type { Customer } from "../api/customerApi";
import { getCustomers } from "../api/customerApi";

interface Props {
  refreshTrigger: number;
}

export function CustomerList({ refreshTrigger }: Props) {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getCustomers()
      .then(setCustomers)
      .finally(() => setLoading(false));
  }, [refreshTrigger]);

 if (loading) {
  return <p>Loading customers...</p>;
}

return (
  <div className="card">
    <h3>Customers</h3>

    {customers.length === 0 ? (
      <p className="empty">No customers found</p>
    ) : (
      <div>
        {customers.map((customer) => (
          <div key={customer.id} className="list-item">
            <strong>
              {customer.first_name} {customer.last_name}
            </strong>
            <div style={{ fontSize: "13px", color: "#6b7280" }}>
              Date of Birth: {customer.date_of_birth}
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
);
}
