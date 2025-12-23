// Generate 100 items for client-side pagination demo
const ITEMS = Array.from({ length: 100 }).map((_, i) => ({
  id: i + 1,
  title: `Item ${i + 1}`,
  description: `This is the description for item number ${i + 1}`
}));

export default ITEMS;
