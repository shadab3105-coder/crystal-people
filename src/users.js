// Hardcoded users - no auth system needed
const names = [
  "Aarav", "Diya", "Rohan", "Sneha", "Kabir", "Meera", "Arjun", "Isha", "Vikram", "Naina",
  "Rahul", "Pooja", "Aditya", "Kavya", "Sameer", "Tanvi", "Nikhil", "Riya", "Yash", "Anika",
];

export const employees = names.map((n) => ({
  id: n.toLowerCase(),
  name: n,
   username: `${n.toLowerCase()}@crystalpeople.com`,
  password: "Employee123",
  role: "employee",
}));

export const manager = {
  id: "manager",
  name: "Manager",
    username: "admin@crystalpeople.com",
  password: "Admin123",
  role: "manager",
};

export const allUsers = [manager, ...employees];
