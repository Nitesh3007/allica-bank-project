import { useState } from "react";
import { CustomerForm } from "./components/CustomerForm";
import { CustomerList } from "./components/CustomerList";

function App() {
  const [refresh, setRefresh] = useState(0);

  return (
    <div className="container">
      <h1>Customer Management</h1>

      <CustomerForm
        onCustomerCreated={() => setRefresh((prev) => prev + 1)}
      />

      <CustomerList refreshTrigger={refresh} />
    </div>
  );
}

export default App;
