import type { ProjectData } from "@/types";

export const projectData: ProjectData = {
  "projectId": "06",
  "folder": "06-revnexa-pos",
  "appName": "Revnexa POS",
  "domain": "Point of Sale",
  "heroHeadline": "Fast, reliable retail checkout",
  "heroSubtitle": "Process transactions quickly, manage your cart, and keep the line moving with a clean POS interface.",
  "features": [
    {
      "icon": "ShoppingCart",
      "title": "Quick Cart",
      "description": "Add products instantly and calculate totals automatically."
    },
    {
      "icon": "CreditCard",
      "title": "Multiple Payment Methods",
      "description": "Accept cash, card, or digital wallets smoothly."
    },
    {
      "icon": "List",
      "title": "Transaction History",
      "description": "View all past sales and process refunds if necessary."
    },
    {
      "icon": "BarChart3",
      "title": "Daily Sales Sync",
      "description": "See how much you've sold today at a glance."
    }
  ],
  "stats": [
    {
      "label": "Today's Sales",
      "value": "Rp 12.450.000",
      "trend": "+8%"
    },
    {
      "label": "Transactions",
      "value": "145",
      "trend": "+12"
    },
    {
      "label": "Average Order",
      "value": "Rp 85.862",
      "trend": "-2%"
    },
    {
      "label": "Top Product",
      "value": "Espresso Blend 250g",
      "trend": "Stable"
    }
  ],
  "tableColumns": [
    {
      "key": "items",
      "label": "Order#"
    },
    {
      "key": "total",
      "label": "Items"
    },
    {
      "key": "payment_method",
      "label": "Total"
    },
    {
      "key": "cashier",
      "label": "Payment Method"
    },
    {
      "key": "time",
      "label": "Cashier"
    },
    {
      "key": "status",
      "label": "Time"
    }
  ],
  "tableRows": [
    {
      "id": "ORD-10050",
      "items": "2x Espresso Blend, 1x Oat Milk",
      "total": "Rp 185.000",
      "payment_method": "QRIS",
      "cashier": "Andi M.",
      "time": "08:15 AM",
      "status": "Completed"
    },
    {
      "id": "ORD-10051",
      "items": "1x V60 Pour Over",
      "total": "Rp 35.000",
      "payment_method": "Cash",
      "cashier": "Andi M.",
      "time": "08:22 AM",
      "status": "Completed"
    },
    {
      "id": "ORD-10052",
      "items": "3x Croissant, 2x Americano",
      "total": "Rp 140.000",
      "payment_method": "Debit Card",
      "cashier": "Siti F.",
      "time": "08:45 AM",
      "status": "Completed"
    },
    {
      "id": "ORD-10053",
      "items": "1x Matcha Latte",
      "total": "Rp 45.000",
      "payment_method": "QRIS",
      "cashier": "Siti F.",
      "time": "09:05 AM",
      "status": "Refunded"
    },
    {
      "id": "ORD-10054",
      "items": "5x Kopi Susu Aren",
      "total": "Rp 125.000",
      "payment_method": "Cash",
      "cashier": "Andi M.",
      "time": "09:30 AM",
      "status": "Completed"
    },
    {
      "id": "ORD-10055",
      "items": "1x Tumbler",
      "total": "Rp 250.000",
      "payment_method": "Credit Card",
      "cashier": "Andi M.",
      "time": "10:15 AM",
      "status": "Completed"
    },
    {
      "id": "ORD-10056",
      "items": "Error Input",
      "total": "Rp 0",
      "payment_method": "-",
      "cashier": "Siti F.",
      "time": "10:20 AM",
      "status": "Voided"
    },
    {
      "id": "ORD-10057",
      "items": "2x Caramel Macchiato",
      "total": "Rp 90.000",
      "payment_method": "QRIS",
      "cashier": "Andi M.",
      "time": "10:45 AM",
      "status": "Completed"
    }
  ],
  "statuses": [
    "Completed",
    "Refunded",
    "Voided"
  ],
  "ctaHeadline": "Ready to speed up your checkout?",
  "ctaSubtitle": "Start processing orders faster with Revnexa POS.",
  "ctaButtonText": "Open Cashier",
  "readmeDescription": "A fast and responsive Point of Sale system for retail operations and cafes.",
  "readmeFeaturesList": [
    "Quick cart building",
    "Transaction history",
    "Daily sales metrics",
    "Multiple payment methods"
  ],
  "theme": {
    "heroLayout": "split",
    "navStyle": "solid-dark",
    "cardStyle": "lift",
    "primary": "#f97316",
    "secondary": "#fdba74",
    "accent": "#ffffff",
    "background": "#f4f4f5",
    "text": "#27272a",
    "heroGradient": "linear-gradient(135deg, rgba(249, 115, 22, 0.98) 0%, rgba(253, 186, 116, 0.88) 100%)",
    "heroGlow": "radial-gradient(circle at 15% 15%, rgba(253, 186, 116, 0.36) 0%, transparent 42%)",
    "heroEdge": "radial-gradient(circle at 90% 10%, rgba(255, 255, 255, 0.14) 0%, transparent 28%)",
    "surface": "rgba(249, 115, 22, 0.05)",
    "surfaceStrong": "rgba(249, 115, 22, 0.08)",
    "border": "rgba(249, 115, 22, 0.12)",
    "borderStrong": "rgba(249, 115, 22, 0.22)",
    "softText": "rgba(39, 39, 42, 0.72)",
    "primarySoft": "rgba(249, 115, 22, 0.12)",
    "secondarySoft": "rgba(253, 186, 116, 0.12)",
    "secondaryStrong": "rgba(253, 186, 116, 0.18)",
    "accentSoft": "rgba(255, 255, 255, 0.8)"
  }
};
