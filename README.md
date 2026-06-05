# Budget Craft

**Budget Craft** is a gorgeous, interactive pixel-art simulator that challenges you to balance the United States national budget and control the "debt tower." Built as an educational tool, it visualizes the massive scale of fiscal policy and the hard trade-offs between public spending and tax revenue.

---

## Key Features

* **Interactive Outlay & Revenue Controls:** Adjust major federal spending categories (Social Security, Medicare, Defense, Health, Domestic, Income Security) and revenue sources (Income Tax, Payroll Tax, Corporate Tax, Tariffs).
* **The Debt Tower:** Watch the national debt literally tower over the screen. Increasing borrowing stacks the blocks higher, while cutting the deficit keeps the tower stable.
* **Annual Deficit/Surplus Gauge:** A real-time dial indicating how close your adjusted policies are to a balanced yearly budget.
* **Quest Presets:** Apply pre-defined package presets to explore different policy combinations and agendas.
* **Budget Ledger:** Tracks every slider change, calculating the net annual billions of impact and projecting a rough 10-year total.
* **Educational Policy Cards:** Explains the purpose of each budget item, baseline amounts, and the policy context of changes (modeled after Congressional Budget Office data).

---

## Tech Stack & Styling

* **Framework:** React 19 + Vite
* **Design & Aesthetics:** Retro pixel-art style, styled entirely in Vanilla CSS and custom SVG icons (`PixelGlyph` component) for a premium, unified theme.

---

## Getting Started

### Installation
Clone the repository and install dependencies:
```bash
npm install
```

### Running Locally
Start the development server:
```bash
npm run dev
```

### Production Build
Compile and optimize for production:
```bash
npm run build
```
