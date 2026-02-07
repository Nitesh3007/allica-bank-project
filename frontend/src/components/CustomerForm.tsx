import { useState } from "react";
import { createCustomer } from "../api/customerApi";

interface Props {
  onCustomerCreated: () => void;
}

export function CustomerForm({ onCustomerCreated }: Props) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    if (!firstName || !lastName || !dateOfBirth) {
      alert("All fields are required");
      return;
    }

    setLoading(true);
    try {
      await createCustomer({
        first_name: firstName,
        last_name: lastName,
        date_of_birth: dateOfBirth,
      });

      setFirstName("");
      setLastName("");
      setDateOfBirth("");
      onCustomerCreated();
    } catch (err) {
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  }
  return (
  <div className="card">
    <h3>Add Customer</h3>

    <div className="input-group">
      <label>First Name</label>
      <input
        placeholder="e.g. Nitesh"
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
      />
    </div>

    <div className="input-group">
      <label>Last Name</label>
      <input
        placeholder="e.g. Patel"
        value={lastName}
        onChange={(e) => setLastName(e.target.value)}
      />
    </div>

    <div className="input-group">
      <label>Date of Birth</label>
      <input
        type="date"
        value={dateOfBirth}
        onChange={(e) => setDateOfBirth(e.target.value)}
      />
    </div>

    <button onClick={handleSubmit} disabled={loading}>
      {loading ? "Saving..." : "Add Customer"}
    </button>
  </div>
);
}