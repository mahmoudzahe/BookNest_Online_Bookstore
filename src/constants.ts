export const BOOKNEST_LOGO_PATH = "/assets/booknest-logo.svg";

export const APP_ROUTES = {
  home: "/",
  admin: "/admin",
  cart: "/cart",
  checkout: "/checkout",
  login: "/login",
  register: "/register",
  orderSuccessPrefix: "/order-success/",
  books: "/books",
  dashboard: "/dashboard",
  profile: "/profile",
  myOrders: "/my-orders",
  orderDetailsPrefix: "/my-orders/",
  changePassword: "/change-password",
  adminBooks: "/admin/books",
  adminOrders: "/admin/orders",
  adminUsers: "/admin/users",
} as const;

export const USER_ROLES = {
  admin: "admin",
  user: "user",
} as const;

export const NAVBAR_MIN_HEIGHT = 76;

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

export const BOOKS_PAGE_SIZE = 8;

export const BOOK_SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "price-low", label: "Price: low to high" },
  { value: "price-high", label: "Price: high to low" },
  { value: "rating", label: "Best rated" },
] as const;

export const ACCOUNT_MENU_WIDTH = 245;
export const USER_DASHBOARD_RECENT_ORDERS_LIMIT = 4;

export const LOW_STOCK_THRESHOLD = 5;

export const STOCK_LABELS = {
  outOfStock: "Out of Stock",
  lowStock: "Low Stock",
  available: "Available",
} as const;

export const CART_ACTION_LABELS = {
  soldOut: "Sold out",
  maxAdded: "Max added",
  addToCart: "Add to Cart",
} as const;

export const CART_COVER_WIDTH = { xs: 65, sm: 85 };
export const CART_COVER_HEIGHT = 110;
