# SOH Shared UI Components

This package provides reusable **Header** and **Footer** components for internal use within SOH repositories. It is built using **Next.js** and **TypeScript**, ensuring modularity, reusability, and easy integration.

## 📦 Installation

To install the package directly from GitHub:

```bash
npm install https://github.com/Simple-Online-Healthcare/global_modules
# or
yarn add https://github.com/Simple-Online-Healthcare/global_modules
```

If you are working with a local version for development, use **npm link**:

```bash
cd path/to/global_modules
npm link
cd path/to/your-nextjs-project
npm link soh-shared-ui
```

## 🚀 Usage

### Importing Components

```tsx
import { Header, Footer } from "soh-shared-ui";

export default function Home() {
  return (
    <div>
      <Header
        topImageUrl="https://example.com/logo.png"
        topLabel="Free Shipping on orders over $50!"
        logoUrl="https://example.com/logo.png"
        topSearchTitle="Search"
        topSearch={[
          { label: "Product 1", url: "" },
          { label: "Product 2", url: "" },
        ]}
        topBar={true}
        mobileLogoUrl="https://example.com/logo-mobile.png"
        textForAdviceSupportSection="Advice & Support"
        textForAdviceSupportUrl="https://example.com/support"
        myAccountMenu={[
          {
            label: "Login",
            icon: "",
            url: "www.google.com",
            badgeNumber: 0,
            showDivider: false,
            showBadge: false,
          },
          {
            label: "Sign up",
            icon: "",
            url: "www.google.com",
            badgeNumber: 0,
            showDivider: false,
            showBadge: false,
          },
        ]}
      />

      {/* Your page content here */}

      <Footer
        logoUrl="https://example.com/logo.png"
        socialMedias={[]}
        certificates={[]}
        paymentIcons={[]}
        linksData={[
          {
            headline: "Company",
            links: [{ title: "About Us", url: "/about" }],
          },
        ]}
        phone="+1 234 567 890"
        hours="Mon-Fri: 9AM - 5PM"
        email="support@example.com"
      />
    </div>
  );
}
```

## 🌟 Features

- **Reusable Header & Footer Components**
- **Fully Typed with TypeScript**
- **Optimized for Next.js Projects**
- **TailwindCSS Support**
- **GraphQL Support (Apollo Client)**
- **Easy Customization with Props**

## 🛠 Development & Contribution

### Running the Package Locally

To start the development server for testing:

```bash
npm run dev
```

To build the package:

```bash
npm run build
```

To publish updates (internal use only):

```bash
npm publish --access=restricted
```

### Folder Structure

```
global_modules/
│── src/
│   ├── components/
│   │   ├── Header/
│   │   │   ├── Header.tsx
│   │   │   ├── HeaderMain.tsx
│   │   │   ├── types.ts
│   │   ├── Footer/
│   │   │   ├── Footer.tsx
│   │   │   ├── FooterMain.tsx
│   │   │   ├── types.ts
│── tsconfig.json
│── package.json
│── README.md
```

## 📄 License

This package is **private** and for internal use within SOH repositories only.

---

For any questions or issues, reach out to the SOH development team.
