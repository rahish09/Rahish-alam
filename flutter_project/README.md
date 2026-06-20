# TextilIn® B2B Textile App (Flutter Edition)

A high-performance, design-focused B2B custom textile marketplace app built in Flutter. This is the exact mobile application architecture of the TextilIn marketplace, mirroring the wholesale tiered discounts, custom dye sublimation & stitch embroidery parameters, GSTR-1 input tax calculator, and heavy flatbed cargo delivery route tracking!

## 🚀 Features Loaded
- **Fabric Catalogue**: Integrated material structures for Premium Cotton, Organic Linen, Heavy Canvas, Mulberry Silk, and recycled ocean polymers with real-time GSM updates.
- **Micro-Dye Customizer**: Digital printing motif selectors and embroidery stitch finish adjusters.
- **Automatic Volume Discounts**: Tiers representing 10% off for 200m+ and 15% off for 500m+ orders.
- **Tax Invoice Desk**: Complete input ledger displaying Net allocation, Custom charge margins, and corporate 5% GST calculations for ITC government filings.
- **Approach Route clearance flags**: Logistics hub nodes with double-decker clearance diagnostics.

---

## 📂 Project Directory Structure Included
```yaml
b2b_textile_app/
├── pubspec.yaml               # Package dependencies & custom fonts
├── lib/
│   ├── main.dart             # Primary mobile UI screen, states, controllers, & calculation math
│   └── models/
│       └── material_model.dart  # Structured data schemas for Hubs, Prints, and Textiles
```

---

## 🏗️ Getting Started

### Prerequisites
Make sure you have Flutter SDK installed (v3.0.0 or higher).
Confirm by running:
```bash
flutter --version
```

### Steps to Run of Local Hardware
1. **Initialize a brand new Flutter shell** in your workspace:
   ```bash
   flutter create b2b_textile_app
   cd b2b_textile_app
   ```

2. **Replace the file tree** with the contents provided in this `/flutter_project/` folder:
   - Copy `pubspec.yaml` to root.
   - Copy `lib/main.dart` to your `/lib/main.dart`.
   - Copy `lib/models/material_model.dart` to your `/lib/models/material_model.dart`.

3. **Install dependencies** as registered:
   ```bash
   flutter pub get
   ```

4. **Launch the simulator** (Android Studio / Xcode iPhone Emulator) and deploy the debug code:
   ```bash
   flutter run
   ```

---

*Formulated by Google AI Studio agent. Designed with pride for premium wholesale textile operations.*
