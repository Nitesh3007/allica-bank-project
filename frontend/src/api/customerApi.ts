export interface Customer {
  id: number;
  first_name: string;
  last_name: string;
  date_of_birth: string;
}

export type CreateCustomer = Omit<Customer, "id">;

const BASE_URL = "http://localhost:8000/customers";

export async function createCustomer(customer: CreateCustomer) {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(customer),
  });

  if (!response.ok) {
    throw new Error("Failed to create customer");
  }

  return response.json();
}

export async function getCustomers(): Promise<Customer[]> {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch customers");
  }

  return response.json();
}
