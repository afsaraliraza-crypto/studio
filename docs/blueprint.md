# **App Name**: RMC Pharmacy Database

## Core Features:

- Product List Display: Display medicine stock data in a table format, filterable by Product Name or Generic Name.
- Make a Prescription: Search and add products to a bill-style prescription form. Doctors can dynamically add or remove products.
- Settings Tab: Includes options to import data, delete the database, and show/hide zero stock items.
- Persistent Data Storage: Data is stored persistently and remains available until manually deleted through the Settings tab.
- Zero-Stock Visibility: Setting to show/hide items with 0 stock in the Product List.
- Database Management: Allows admin to import data from Excel files and manually delete the entire database when needed.
- AI-Powered Dosage Suggestion: The app can suggest dosages appropriate for patients based on their medical records by using a tool connected to a large language model (LLM).

## Style Guidelines:

- Primary color: Soft Medical Blue (#007BFF or #2F80ED) for buttons, highlights, and key accents
- Secondary color: Fresh Mint Green (#00C9A7) for success indicators and highlights
- Background: Light Neutral Gray (#F7F9FB) for clean, non-distracting pages
- Table/Panel Background: White (#FFFFFF) with soft shadows
- Text Color: Dark Gray (#333333) for high readability
- Error/Warning Color: Medical Red (#FF4C4C) for alerts
- Accent Elements: Light Blue-gray tones (#E3F2FD) for input fields or search boxes
- Use a modern, easy-to-read sans-serif font, e.g. Inter, Roboto, or Open Sans.
- Headings: Bold, medium-large (18–22px)
- Body Text: Regular (14–16px)
- Use card-based design for sections and tables with subtle shadows (box-shadow) and rounded corners (border-radius: 12px).
- Each main tab (Product List, Make a Prescription, Settings) should open within the same window using a tabbed navigation bar at the top.
- Buttons should be rounded and elevated, with hover effects for interactivity.
- Search bars should have icons, placeholders (e.g., “Search by Product or Generic Name”), and soft borders.
- Make the layout responsive so that it works on both desktop and tablet browsers.