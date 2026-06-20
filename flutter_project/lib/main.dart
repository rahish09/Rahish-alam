import 'package:flutter/material.dart';
import 'models/material_model.dart';

void main() {
  runApp(const B2BTextileApp());
}

class B2BTextileApp extends StatelessWidget {
  const B2BTextileApp({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'TextilIn B2B Marketplace',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF0F172A),
          primary: const Color(0xFF1E3A8A),
          secondary: const Color(0xFF0D9488),
          background: const Color(0xFFF8FAFC),
        ),
        fontFamily: 'sans-serif',
      ),
      home: const LoginRoleSelectionScreen(),
    );
  }
}

// ==========================================
// SCREEN 1: PREMIUM ROLE SELECTION & PHONE OTP
// ==========================================
class LoginRoleSelectionScreen extends StatefulWidget {
  const LoginRoleSelectionScreen({Key? key}) : super(key: key);

  @override
  State<LoginRoleSelectionScreen> createState() => _LoginRoleSelectionScreenState();
}

class _LoginRoleSelectionScreenState extends State<LoginRoleSelectionScreen> {
  String selectedRole = "Buyer"; // Default selection
  bool isOtpSent = false;
  
  final TextEditingController _phoneController = TextEditingController(text: "+91 98765 43210");
  final TextEditingController _otpController = TextEditingController();

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Container(
        padding: const EdgeInsets.symmetric(horizontal: 24.0),
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            colors: [Color(0xFF0F172A), Color(0xFF1E3A8A)], // Premium Slate-Dark Blue Gradient
            begin: Alignment.topCenter,
            end: Alignment.bottomCenter,
          ),
        ),
        child: Center(
          child: SingleChildScrollView(
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                // Premium Brand Identity Emblem
                const Icon(Icons.diamond_outlined, color: Color(0xFFD97706), size: 70),
                const SizedBox(height: 10),
                const Text(
                  "TEXTILIN® B2B",
                  textAlign: TextAlign.center,
                  style: TextStyle(
                    color: Colors.white, 
                    fontSize: 24, 
                    fontWeight: FontWeight.black, 
                    letterSpacing: 3
                  ),
                ),
                const Text(
                  "Industrial Loom & Custom Dye Marketplace",
                  textAlign: TextAlign.center,
                  style: TextStyle(color: Colors.white60, fontSize: 13, fontWeight: FontWeight.w500),
                ),
                const SizedBox(height: 40),

                if (!isOtpSent) ...[
                  // Step 1: Role Configuration ChoiceChips
                  const Text(
                    "Select Marketplace Profile:", 
                    style: TextStyle(color: Colors.white, fontWeight: FontWeight.bold, fontSize: 13)
                  ),
                  const SizedBox(height: 12),
                  Row(
                    children: [
                      Expanded(
                        child: ChoiceChip(
                          label: Container(
                            width: double.infinity,
                            alignment: Alignment.center,
                            child: Text(
                              "BUYER / BOUTIQUE", 
                              style: TextStyle(
                                fontWeight: FontWeight.extrabold, 
                                fontSize: 11,
                                color: selectedRole == "Buyer" ? Colors.white : Colors.slate[400]
                              ),
                            ),
                          ),
                          selected: selectedRole == "Buyer",
                          selectedColor: const Color(0xFFD97706),
                          backgroundColor: Colors.white10,
                          side: BorderSide.none,
                          onSelected: (val) => setState(() => selectedRole = "Buyer"),
                        ),
                      ),
                      const SizedBox(width: 12),
                      Expanded(
                        child: ChoiceChip(
                          label: Container(
                            width: double.infinity,
                            alignment: Alignment.center,
                            child: Text(
                              "SELLER / MILL", 
                              style: TextStyle(
                                fontWeight: FontWeight.extrabold, 
                                fontSize: 11,
                                color: selectedRole == "Seller" ? Colors.white : Colors.slate[400]
                              ),
                            ),
                          ),
                          selected: selectedRole == "Seller",
                          selectedColor: const Color(0xFFD97706),
                          backgroundColor: Colors.white10,
                          side: BorderSide.none,
                          onSelected: (val) => setState(() => selectedRole = "Seller"),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 25),

                  // Phone Number Field Injection
                  TextField(
                    controller: _phoneController,
                    keyboardType: TextInputType.phone,
                    style: const TextStyle(color: Colors.white, fontWeight: FontWeight.bold),
                    decoration: InputDecoration(
                      filled: true,
                      fillColor: Colors.white10,
                      hintText: "Enter Mobile Number",
                      hintStyle: const TextStyle(color: Colors.white38),
                      prefixIcon: const Icon(Icons.phone, color: Colors.white70, size: 20),
                      border: OutlineInputBorder(borderRadius: BorderRadius.circular(12), borderSide: BorderSide.none),
                    ),
                  ),
                  const SizedBox(height: 20),

                  ElevatedButton(
                    style: ElevatedButton.styleFrom(
                      backgroundColor: const Color(0xFFD97706), 
                      padding: const EdgeInsets.symmetric(vertical: 16),
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                    ),
                    onPressed: () {
                      if (_phoneController.text.isNotEmpty) {
                        setState(() => isOtpSent = true);
                      }
                    },
                    child: const Text(
                      "Send Verification OTP", 
                      style: TextStyle(color: Colors.white, fontSize: 15, fontWeight: FontWeight.black, letterSpacing: 0.5)
                    ),
                  ),
                ] else ...[
                  // Step 2: Verification Input Node
                  const Text(
                    "Verify Secure Access Code", 
                    style: TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.black)
                  ),
                  const SizedBox(height: 6),
                  Text(
                    "One-Time OTP transmitted securely to ${_phoneController.text}", 
                    style: const TextStyle(color: Colors.white60, fontSize: 12)
                  ),
                  const SizedBox(height: 20),
                  TextField(
                    controller: _otpController,
                    keyboardType: TextInputType.number,
                    maxLength: 6,
                    style: const TextStyle(color: Colors.white, letterSpacing: 12, fontSize: 22, fontWeight: FontWeight.black),
                    textAlign: TextAlign.center,
                    decoration: InputDecoration(
                      counterText: "",
                      filled: true,
                      fillColor: Colors.white10,
                      hintText: "XXXXXX",
                      hintStyle: const TextStyle(color: Colors.white24, letterSpacing: 0, fontSize: 14),
                      border: OutlineInputBorder(borderRadius: BorderRadius.circular(12), borderSide: BorderSide.none),
                    ),
                  ),
                  const SizedBox(height: 20),
                  ElevatedButton(
                    style: ElevatedButton.styleFrom(
                      backgroundColor: Colors.teal[600], 
                      padding: const EdgeInsets.symmetric(vertical: 16),
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                    ),
                    onPressed: () {
                      // Move to corporate business profiling details screen
                      Navigator.push(
                        context,
                        MaterialPageRoute(
                          builder: (context) => BusinessDetailsFormScreen(role: selectedRole),
                        ),
                      );
                    },
                    child: const Text(
                      "Verify & Continue", 
                      style: TextStyle(color: Colors.white, fontSize: 15, fontWeight: FontWeight.bold)
                    ),
                  ),
                  const SizedBox(height: 12),
                  TextButton(
                    onPressed: () => setState(() => isOtpSent = false),
                    child: const Text("Change phone number", style: TextStyle(color: Colors.white54, fontSize: 12)),
                  ),
                ],
              ],
            ),
          ),
        ),
      ),
    );
  }
}

// ==========================================
// SCREEN 2: B2B COMMERCIAL PROFILE SETUP FORM
// ==========================================
class BusinessDetailsFormScreen extends StatefulWidget {
  final String role;
  const BusinessDetailsFormScreen({Key? key, required this.role}) : super(key: key);

  @override
  State<BusinessDetailsFormScreen> createState() => _BusinessDetailsFormScreenState();
}

class _BusinessDetailsFormScreenState extends State<BusinessDetailsFormScreen> {
  final _formKey = GlobalKey<FormState>();
  final TextEditingController _companyController = TextEditingController(text: "Acme Boutique & Couture");
  final TextEditingController _gstinController = TextEditingController(text: "03AAAAA1111A1Z1");
  final TextEditingController _cityController = TextEditingController(text: "Ludhiana");

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Setup Commercial Profile', style: TextStyle(fontWeight: FontWeight.black, fontSize: 16, color: Colors.white)),
        backgroundColor: const Color(0xFF0F172A),
        iconTheme: const IconThemeData(color: Colors.white),
      ),
      body: Padding(
        padding: const EdgeInsets.all(24.0),
        child: Form(
          key: _formKey,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                "Corporate Directory Log", 
                style: TextStyle(fontSize: 18, fontWeight: FontWeight.black, color: Colors.blue[950])
              ),
              const SizedBox(height: 3),
              Text(
                "Configuring operational structures as a structural ${widget.role.toUpperCase()}", 
                style: const TextStyle(color: Colors.grey, fontSize: 12, fontWeight: FontWeight.w500)
              ),
              const SizedBox(height: 30),

              // Firm/Company Name Field
              TextFormField(
                controller: _companyController,
                style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 14),
                decoration: const InputDecoration(
                  labelText: "Registered Firm Name / Brand",
                  border: OutlineInputBorder(borderRadius: BorderRadius.all(Radius.circular(12))),
                  prefixIcon: Icon(Icons.business_rounded),
                ),
                validator: (v) => v!.isEmpty ? "Enter legitimate enterprise corporate name" : null,
              ),
              const SizedBox(height: 16),

              // B2B GSTIN Corporate Registry Check
              TextFormField(
                controller: _gstinController,
                style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 14, fontFamily: 'monospace'),
                decoration: const InputDecoration(
                  labelText: "Business GSTIN (Optional / ITC Credit Claim)",
                  border: OutlineInputBorder(borderRadius: BorderRadius.all(Radius.circular(12))),
                  prefixIcon: Icon(Icons.assignment_turned_in_rounded),
                  hintText: "e.g., 03AAAAA1111A1Z1",
                ),
              ),
              const SizedBox(height: 16),

              // Base Operational City Regional Hub
              TextFormField(
                controller: _cityController,
                style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 14),
                decoration: const InputDecoration(
                  labelText: "Primary Operational Textile Trade Hub",
                  border: OutlineInputBorder(borderRadius: BorderRadius.all(Radius.circular(12))),
                  prefixIcon: Icon(Icons.location_city_rounded),
                ),
                validator: (v) => v!.isEmpty ? "Operational base city required" : null,
              ),
              
              const Spacer(),

              // Submit Onboarding Stack Button
              SizedBox(
                width: double.infinity,
                height: 52,
                child: ElevatedButton(
                  style: ElevatedButton.styleFrom(
                    backgroundColor: const Color(0xFF1E3A8A),
                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
                  ),
                  onPressed: () {
                    if (_formKey.currentState!.validate()) {
                      // Onboarding finished successfully! Let's pass parameters directly to Marketplace Dashboard
                      Navigator.pushAndRemoveUntil(
                        context,
                        MaterialPageRoute(
                          builder: (context) => TextileMarketplacePage(
                            role: widget.role,
                            companyName: _companyController.text,
                            gstin: _gstinController.text.trim().toUpperCase(),
                            city: _cityController.text,
                          ),
                        ),
                        (route) => false,
                      );
                    }
                  },
                  child: const Text(
                    'Initialize Dashboard Access', 
                    style: TextStyle(color: Colors.white, fontWeight: FontWeight.black, fontSize: 15)
                  ),
                ),
              )
            ],
          ),
        ),
      ),
    );
  }
}

// ==========================================
// SCREEN 3: HIGH FIDELITY MARKETPLACE PAGE (PRESERVED & LINKED)
// ==========================================
class TextileMarketplacePage extends StatefulWidget {
  final String role;
  final String companyName;
  final String gstin;
  final String city;

  const TextileMarketplacePage({
    Key? key,
    this.role = "Buyer",
    this.companyName = "Acme Boutique & Couture",
    this.gstin = "03AAAAA1111A1Z1",
    this.city = "Ludhiana",
  }) : super(key: key);

  @override
  State<TextileMarketplacePage> createState() => _TextileMarketplacePageState();
}

class _TextileMarketplacePageState extends State<TextileMarketplacePage> {
  // Static datasets
  final List<CustomMaterial> materials = [
    CustomMaterial(
      id: 'cotton-premium',
      name: 'Premium Combed Cotton',
      gsm: 140,
      pricePerMeter: 150.0,
      moq: 100,
      composition: '100% Giza Long-Staple Cotton',
      description: 'Super-combed, bio-washed, highly breathable fabric with an ultra-smooth finish. Best for fashion wear & premium everyday garments.',
      tag: 'Best Seller',
      colorHex: '#F0E6D2',
      image: 'https://images.unsplash.com/photo-1594913785162-e678574d3fc2?auto=format&fit=crop&q=80&w=400',
    ),
    CustomMaterial(
      id: 'linen-organic',
      name: 'Organic Linen Blend',
      gsm: 180,
      pricePerMeter: 290.0,
      moq: 80,
      composition: '65% Belgian Flax, 35% Organic Cotton',
      description: 'Crisp hand feel, exquisite natural slub texture, and incredible breathability. Naturally antimicrobial and highly sustainable.',
      tag: 'Sustainable',
      colorHex: '#D2C1B1',
      image: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&q=80&w=400',
    ),
    CustomMaterial(
      id: 'duck-canvas',
      name: 'Reinforced Duck Canvas',
      gsm: 280,
      pricePerMeter: 195.0,
      moq: 150,
      composition: '100% Unbleached Heavy Cotton Canvas',
      description: 'Tightly woven heavy-duty structural canvas. Exceptional puncture resistance, ideal for accessories, workwear, and thick aprons.',
      tag: 'Industrial Grade',
      colorHex: '#C5B59E',
      image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=400',
    ),
    CustomMaterial(
      id: 'silk-georgette',
      name: 'Mulberry Silk Georgette',
      gsm: 65,
      pricePerMeter: 520.0,
      moq: 50,
      composition: '100% Grade 6A Pure Mulberry Silk',
      description: 'Fluid drape with a subtle, elegant crinkle texture. Ultra-light, semi-sheer premium luxury fabric woven from high-twist silk yarns.',
      tag: 'Luxury',
      colorHex: '#ECE0FF',
      image: 'https://images.unsplash.com/photo-1517524008436-138b320a7b6e?auto=format&fit=crop&q=80&w=400',
    ),
    CustomMaterial(
      id: 'recycled-poly',
      name: 'Technical Repreve® Polyester',
      gsm: 120,
      pricePerMeter: 110.0,
      moq: 200,
      composition: '100% Recycled PET Ocean Plastic',
      description: 'High-performance athletic knit featuring moisture-wicking technology and GRS global recycled standard certification.',
      tag: 'Eco Tech',
      colorHex: '#D1E8E2',
      image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&q=80&w=400',
    ),
  ];

  final List<LogisticsHub> hubs = [
    LogisticsHub(
      id: 'ludhiana',
      name: 'Ludhiana Industrial Hub (Punjab)',
      state: 'Punjab',
      coordinates: 'Lat: 30.9010, Lng: 75.8573',
      approach: 'Wide Road (Heavy Truck & Container Accessible)',
      isHeavyAccessible: true,
      freightCost: 3500.0,
    ),
    LogisticsHub(
      id: 'tirupur',
      name: 'Tirupur Knitwear Cluster (Tamil Nadu)',
      state: 'Tamil Nadu',
      coordinates: 'Lat: 11.1085, Lng: 77.3411',
      approach: 'Express Highway Connection (Full Container Load Compliant)',
      isHeavyAccessible: true,
      freightCost: 4500.0,
    ),
    LogisticsHub(
      id: 'surat',
      name: 'Surat Textile GIDC (Gujarat)',
      state: 'Gujarat',
      coordinates: 'Lat: 21.1702, Lng: 72.8311',
      approach: 'Highly Congested Area (Schedule Night Unloading Only)',
      isHeavyAccessible: true,
      freightCost: 3800.0,
    ),
    LogisticsHub(
      id: 'ahmedabad',
      name: 'Ahmedabad Naroda Zone (Gujarat)',
      state: 'Gujarat',
      coordinates: 'Lat: 23.0225, Lng: 72.5714',
      approach: 'Standard Industrial Sector Link (All Cargo Vehicles Allowed)',
      isHeavyAccessible: true,
      freightCost: 3600.0,
    ),
  ];

  final List<PresetPrint> presets = [
    PresetPrint(id: 'p1', name: 'Indigo Block Print', colorHex: '#1E3A8A', description: 'Indigo floral dabu style pattern'),
    PresetPrint(id: 'p2', name: 'Charcoal Grid Pattern', colorHex: '#374151', description: 'Structured symmetry grid layout'),
    PresetPrint(id: 'p3', name: 'Sunset Terrazzo Flecks', colorHex: '#D97706', description: 'Organic flecks pattern styling'),
    PresetPrint(id: 'p4', name: 'Floral Outline Sketch', colorHex: '#0F172A', description: 'Romantic minimal botany graphics'),
  ];

  // Selected State variables
  late CustomMaterial selectedMaterial;
  late LogisticsHub selectedHub;
  late PresetPrint selectedPresetPrint;

  int quantity = 100;
  bool isSampleOrder = false;
  late String localGstin;
  bool isPrintingSelected = true;
  bool isEmbroiderySelected = false;
  String embroideryType = 'border'; // border, logo, all-over
  String embroideryColor = '#D4AF37'; // Gold default
  String embroideryStitchCount = 'Standard'; // Standard, High-Density

  final TextEditingController _gstinController = TextEditingController();
  final TextEditingController _coordsController = TextEditingController();
  final TextEditingController _approachController = TextEditingController();
  bool isCustomLogisticsMode = false;

  @override
  void initState() {
    super.initState();
    selectedMaterial = materials[0];
    selectedHub = hubs[0];
    selectedPresetPrint = presets[0];
    localGstin = widget.gstin;
    _gstinController.text = localGstin;
    _coordsController.text = selectedHub.coordinates;
    _approachController.text = selectedHub.approach;
  }

  // Reactive price math
  double _calculatePrintCost() => isPrintingSelected ? 40.0 : 0.0;
  double _calculateEmbroideryCost() => isEmbroiderySelected ? 60.0 : 0.0;

  Map<String, double> get breakdown {
    if (isSampleOrder) {
      const swatchBase = 250.0;
      const gst = swatchBase * 0.05;
      const freight = 150.0;
      return {
        'base': swatchBase,
        'customization': 0.0,
        'gross': swatchBase,
        'discount': 0.0,
        'subtotal': swatchBase,
        'gst': gst,
        'freight': freight,
        'total': swatchBase + gst + freight,
      };
    }

    final double baseFabricTotal = selectedMaterial.pricePerMeter * quantity;
    final double customTotal = (_calculatePrintCost() + _calculateEmbroideryCost()) * quantity;
    final double grossValue = baseFabricTotal + customTotal;

    double discountRate = 0.0;
    if (quantity >= 500) {
      discountRate = 0.15;
    } else if (quantity >= 200) {
      discountRate = 0.10;
    }

    final double discountAmt = grossValue * discountRate;
    final double subtotal = grossValue - discountAmt;
    final double gstAmt = subtotal * 0.05;
    final double freightAmt = isCustomLogisticsMode ? 4000.0 : selectedHub.freightCost;

    return {
      'base': baseFabricTotal,
      'customization': customTotal,
      'gross': grossValue,
      'discount': discountAmt,
      'subtotal': subtotal,
      'gst': gstAmt,
      'freight': freightAmt,
      'total': subtotal + gstAmt + freightAmt,
    };
  }

  bool get isGstinValid {
    final regex = RegExp(r'^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$');
    return regex.hasMatch(localGstin.toUpperCase().trim());
  }

  void _updateQuantity(int newQty) {
    if (isSampleOrder) return;
    setState(() {
      quantity = newQty.clamp(selectedMaterial.moq, 2000);
    });
  }

  @override
  Widget build(BuildContext context) {
    final Color schemePrimary = Theme.of(context).colorScheme.primary;
    final b = breakdown;

    return Scaffold(
      backgroundColor: Colors.grey[50],
      appBar: AppBar(
        backgroundColor: const Color(0xFF0F172A),
        foregroundColor: Colors.white,
        elevation: 0,
        centerTitle: false,
        actions: [
          IconButton(
            icon: const Icon(Icons.logout, size: 20, color: Colors.white70),
            tooltip: "Switch accounts",
            onPressed: () {
              Navigator.pushAndRemoveUntil(
                context,
                MaterialPageRoute(builder: (c) => const LoginRoleSelectionScreen()),
                (r) => false,
              );
            },
          )
        ],
        title: Row(
          children: [
            Container(
              padding: const EdgeInsets.all(6),
              decoration: BoxDecoration(
                color: Colors.blue[900],
                borderRadius: BorderRadius.circular(8),
              ),
              child: const Icon(Icons.business_outlined, size: 20, color: Colors.white),
            ),
            const SizedBox(width: 10),
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    const Text(
                      'TEXTILIN B2B App',
                      style: TextStyle(fontSize: 14, fontWeight: FontWeight.black, letterSpacing: 1),
                    ),
                    const SizedBox(width: 6),
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 1.5),
                      decoration: BoxDecoration(
                        color: Colors.blue[850],
                        borderRadius: BorderRadius.circular(12),
                      ),
                      child: const Text('PRO', style: TextStyle(fontSize: 8, fontWeight: FontWeight.bold, color: Colors.blueAccent)),
                    )
                  ],
                ),
                Text(
                  'Multi-Loom Custom Fabric Dispatch Engine',
                  style: TextStyle(fontSize: 10, color: Colors.grey[400]),
                ),
              ],
            )
          ],
        ),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          children: [
            // INTEGRANTED PROFILE HEADER INSIGNIA
            _buildProfileBadge(),
            const SizedBox(height: 12),

            // SWATCH TOGGLE CARD
            _buildSectionCard(
              child: Column(
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            const Text(
                              'Request Swatch Sample Kit?',
                              style: TextStyle(fontSize: 14, fontWeight: FontWeight.extrabold, color: Color(0xFF1E293B)),
                            ),
                            const SizedBox(height: 3),
                            Text(
                              'Highly recommended to confirm real look & tactile loom feel of custom prints.',
                              style: TextStyle(fontSize: 11, color: Colors.grey[600], height: 1.3),
                            )
                          ],
                        ),
                      ),
                      Switch(
                        value: isSampleOrder,
                        onChanged: (val) {
                          setState(() {
                            isSampleOrder = val;
                          });
                        },
                        activeColor: const Color(0xFF1E3A8A),
                      )
                    ],
                  ),
                  if (isSampleOrder) ...[
                    const SizedBox(height: 12),
                    Container(
                      padding: const EdgeInsets.all(12),
                      decoration: BoxDecoration(
                        color: Colors.amber[50],
                        border: Border.all(color: Colors.amber[100]!),
                        borderRadius: BorderRadius.circular(12),
                      ),
                      child: Row(
                        children: [
                          Icon(Icons.star, color: Colors.amber[800], size: 16),
                          const SizedBox(width: 8),
                          Expanded(
                            child: Text(
                              'Swatch Pack flat rate is ₹250.00. Bypasses general machine min-MOQ. Dispatch Courier Cargo set to ₹150.00.',
                              style: TextStyle(fontSize: 10, fontWeight: FontWeight.bold, color: Colors.amber[900], height: 1.3),
                            ),
                          )
                        ],
                      ),
                    )
                  ]
                ],
              ),
            ),
            const SizedBox(height: 12),

            // FABRIC ITEM SELECTION GRID
            _buildSectionHeader('Base Industrial Fabric Selection'),
            Card(
              elevation: 0,
              shape: RoundedRectangleBorder(
                side: BorderSide(color: Colors.grey[200]!, width: 1.5),
                borderRadius: BorderRadius.circular(20),
              ),
              color: Colors.white,
              child: Padding(
                padding: const EdgeInsets.all(16.0),
                child: Column(
                  children: [
                    // Hero active Preview
                    Container(
                      padding: const EdgeInsets.all(12),
                      decoration: BoxDecoration(
                        color: Colors.grey[50],
                        border: Border.all(color: Colors.grey[200]!),
                        borderRadius: BorderRadius.circular(16),
                      ),
                      child: Row(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          ClipRRect(
                            borderRadius: BorderRadius.circular(10),
                            child: Image.network(
                              selectedMaterial.image,
                              width: 80,
                              height: 80,
                              fit: BoxFit.cover,
                              errorBuilder: (c, o, s) => Container(color: Colors.grey, width: 80, height: 80),
                            ),
                          ),
                          const SizedBox(width: 14),
                          Expanded(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Row(
                                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                                  children: [
                                    Expanded(
                                      child: Text(
                                        selectedMaterial.name,
                                        style: const TextStyle(fontWeight: FontWeight.black, fontSize: 14, color: Color(0xFF1E293B)),
                                      ),
                                    ),
                                    Container(
                                      padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                                      decoration: BoxDecoration(
                                        color: Colors.grey[250],
                                        borderRadius: BorderRadius.circular(12),
                                      ),
                                      child: Text('${selectedMaterial.gsm} GSM', style: TextStyle(fontSize: 9, fontWeight: FontWeight.bold, color: Colors.grey[750])),
                                    )
                                  ],
                                ),
                                const SizedBox(height: 3),
                                Text(
                                  selectedMaterial.description,
                                  style: TextStyle(fontSize: 11, color: Colors.grey[500], height: 1.3),
                                  maxLines: 2,
                                  overflow: TextOverflow.ellipsis,
                                ),
                                const SizedBox(height: 8),
                                Row(
                                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                                  children: [
                                    Column(
                                      crossAxisAlignment: CrossAxisAlignment.start,
                                      children: [
                                        const Text('WHOLESALE RATE', style: TextStyle(fontSize: 8, color: Colors.grey, fontWeight: FontWeight.bold)),
                                        Text('₹${selectedMaterial.pricePerMeter}/m', style: TextStyle(fontSize: 13, fontWeight: FontWeight.black, color: Colors.blue[900])),
                                      ],
                                    ),
                                    Column(
                                      crossAxisAlignment: CrossAxisAlignment.end,
                                      children: [
                                        const Text('SET MOQ REQUIRE', style: TextStyle(fontSize: 8, color: Colors.grey, fontWeight: FontWeight.bold)),
                                        Text('${selectedMaterial.moq} meters', style: TextStyle(fontSize: 11, fontWeight: FontWeight.extrabold, color: Colors.amber[700])),
                                      ],
                                    )
                                  ],
                                )
                              ],
                            ),
                          )
                        ],
                      ),
                    ),
                    const SizedBox(height: 12),
                    // Small Selection buttons
                    const Align(
                      alignment: Alignment.centerLeft,
                      child: Text('AVAILABLE LOOM CATALOGS:', style: TextStyle(fontSize: 9, fontWeight: FontWeight.bold, color: Colors.grey)),
                    ),
                    const SizedBox(height: 6),
                    SizedBox(
                      height: 52,
                      child: ListView.separated(
                        scrollDirection: Axis.horizontal,
                        itemCount: materials.length,
                        separatorBuilder: (context, index) => const SizedBox(width: 8),
                        itemBuilder: (context, index) {
                          final mat = materials[index];
                          final isSelected = mat.id == selectedMaterial.id;
                          return InkWell(
                            onTap: () {
                              setState(() {
                                selectedMaterial = mat;
                                if (quantity < mat.moq) {
                                  quantity = mat.moq;
                                }
                              });
                            },
                            borderRadius: BorderRadius.circular(12),
                            child: Container(
                              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
                              decoration: BoxDecoration(
                                color: isSelected ? Colors.blue[50]!.withOpacity(0.3) : Colors.white,
                                border: Border.all(color: isSelected ? Colors.blue[900]! : Colors.grey[200]!, width: isSelected ? 1.5 : 1.0),
                                borderRadius: BorderRadius.circular(12),
                              ),
                              child: Row(
                                children: [
                                  Container(
                                    width: 12,
                                    height: 12,
                                    decoration: BoxDecoration(
                                      color: _parseHexColor(mat.colorHex),
                                      shape: BoxShape.circle,
                                      border: Border.all(color: Colors.grey[400]!),
                                    ),
                                  ),
                                  const SizedBox(width: 8),
                                  Column(
                                    mainAxisAlignment: MainAxisAlignment.center,
                                    crossAxisAlignment: CrossAxisAlignment.start,
                                    children: [
                                      Text(mat.name.split(' ')[0], style: const TextStyle(fontSize: 11, fontWeight: FontWeight.bold)),
                                      Text('₹${mat.pricePerMeter}', style: const TextStyle(fontSize: 9, color: Colors.grey)),
                                    ],
                                  )
                                ],
                              ),
                            ),
                          );
                        },
                      ),
                    )
                  ],
                ),
              ),
            ),
            const SizedBox(height: 12),

            // VOLUME DYNAMIC SCALE SLIDER
            if (!isSampleOrder) ...[
              _buildSectionHeader('Industrial Volume Counter (Meters)'),
              _buildSectionCard(
                child: Column(
                  children: [
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            const Text('Confirm Loom Length', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 13)),
                            Text('Preset machine minimum set at ${selectedMaterial.moq}m', style: const TextStyle(fontSize: 10, color: Colors.grey)),
                          ],
                        ),
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                          decoration: BoxDecoration(color: Colors.grey[100], borderRadius: BorderRadius.circular(8)),
                          child: Row(
                            children: [
                              IconButton(
                                constraints: const BoxConstraints(),
                                padding: EdgeInsets.zero,
                                icon: const Icon(Icons.remove, size: 16),
                                onPressed: () => _updateQuantity(quantity - 25),
                              ),
                              Padding(
                                padding: const EdgeInsets.symmetric(horizontal: 12),
                                child: Text('${quantity}m', style: const TextStyle(fontWeight: FontWeight.black, fontSize: 13)),
                              ),
                              IconButton(
                                constraints: const BoxConstraints(),
                                padding: EdgeInsets.zero,
                                icon: const Icon(Icons.add, size: 16),
                                onPressed: () => _updateQuantity(quantity + 25),
                              ),
                            ],
                          ),
                        )
                      ],
                    ),
                    Slider(
                      value: quantity.toDouble(),
                      min: selectedMaterial.moq.toDouble(),
                      max: 2000.0,
                      divisions: 76,
                      activeColor: const Color(0xFF1E3A8A),
                      inactiveColor: Colors.grey[200],
                      onChanged: (val) {
                        _updateQuantity(val.toInt());
                      },
                    ),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text('MOQ: ${selectedMaterial.moq}m', style: const TextStyle(fontSize: 9, color: Colors.grey, fontWeight: FontWeight.bold)),
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                          decoration: BoxDecoration(
                            color: quantity >= 200 ? Colors.emerald[50] : Colors.transparent,
                            borderRadius: BorderRadius.circular(6),
                          ),
                          child: Text('Tier-2 (200m+ 10% Off)', style: TextStyle(fontSize: 9, color: quantity >= 200 ? Colors.emerald[800] : Colors.grey, fontWeight: FontWeight.bold)),
                        ),
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                          decoration: BoxDecoration(
                            color: quantity >= 500 ? Colors.emerald[50] : Colors.transparent,
                            borderRadius: BorderRadius.circular(6),
                          ),
                          child: Text('Tier-3 Bulk (500m+ 15%)', style: TextStyle(fontSize: 9, color: quantity >= 500 ? Colors.emerald[800] : Colors.grey, fontWeight: FontWeight.bold)),
                        ),
                        const Text('LMT: 2000m', style: TextStyle(fontSize: 9, color: Colors.grey, fontWeight: FontWeight.bold)),
                      ],
                    )
                  ],
                ),
              ),
              const SizedBox(height: 12),
            ],

            // TEXTILIN LOOM CUSTOMIZATIONS
            _buildSectionHeader('Dye Sublimation & Loom Customizations'),
            _buildSectionCard(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  // Printing Selector
                  Row(
                    children: [
                      Checkbox(
                        value: isPrintingSelected,
                        onChanged: (val) {
                          setState(() {
                            isPrintingSelected = val ?? false;
                          });
                        },
                        activeColor: const Color(0xFF1E3A8A),
                      ),
                      const Expanded(
                        child: Text(
                          'Include High-Res Digital Fabric Printing',
                          style: TextStyle(fontSize: 13, fontWeight: FontWeight.extrabold, color: Color(0xFF1E293B)),
                        ),
                      ),
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 1.5),
                        decoration: BoxDecoration(color: Colors.emerald[50], borderRadius: BorderRadius.circular(8)),
                        child: const Text('+₹40/m', style: TextStyle(fontSize: 9, color: Colors.emerald, fontWeight: FontWeight.bold)),
                      )
                    ],
                  ),
                  if (isPrintingSelected) ...[
                    Padding(
                      padding: const EdgeInsets.only(left: 36, bottom: 8),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          const Text('CHOOSE PRE-LOADED MOTIF DESIGN:', style: TextStyle(fontSize: 9, fontWeight: FontWeight.bold, color: Colors.grey)),
                          const SizedBox(height: 6),
                          SizedBox(
                            height: 38,
                            child: ListView.separated(
                              scrollDirection: Axis.horizontal,
                              itemCount: presets.length,
                              separatorBuilder: (c, i) => const SizedBox(width: 6),
                              itemBuilder: (c, idx) {
                                final p = presets[idx];
                                final isSel = p.id == selectedPresetPrint.id;
                                return InkWell(
                                  onTap: () {
                                    setState(() {
                                      selectedPresetPrint = p;
                                    });
                                  },
                                  child: Container(
                                    padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                                    decoration: BoxDecoration(
                                      color: isSel ? Colors.blue[50]!.withOpacity(0.2) : Colors.white,
                                      border: Border.all(color: isSel ? Colors.blue[900]! : Colors.grey[200]!, width: isSel ? 1.5 : 1.0),
                                      borderRadius: BorderRadius.circular(10),
                                    ),
                                    child: Row(
                                      children: [
                                        Container(
                                          width: 8,
                                          height: 8,
                                          decoration: BoxDecoration(color: _parseHexColor(p.colorHex), shape: BoxShape.circle),
                                        ),
                                        const SizedBox(width: 6),
                                        Text(p.name.split(' ')[0], style: const TextStyle(fontSize: 10, fontWeight: FontWeight.bold)),
                                      ],
                                    ),
                                  ),
                                );
                              },
                            ),
                          )
                        ],
                      ),
                    )
                  ],

                  const Divider(height: 20),

                  // Embroidery selector
                  Row(
                    children: [
                      Checkbox(
                        value: isEmbroiderySelected,
                        onChanged: (val) {
                          setState(() {
                            isEmbroiderySelected = val ?? false;
                          });
                        },
                        activeColor: const Color(0xFF1E3A8A),
                      ),
                      const Expanded(
                        child: Text(
                          'Add specialized Hem Border Embroidery',
                          style: TextStyle(fontSize: 13, fontWeight: FontWeight.extrabold, color: Color(0xFF1E293B)),
                        ),
                      ),
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 1.5),
                        decoration: BoxDecoration(color: Colors.emerald[50], borderRadius: BorderRadius.circular(8)),
                        child: const Text('+₹60/m', style: TextStyle(fontSize: 9, color: Colors.emerald, fontWeight: FontWeight.bold)),
                      )
                    ],
                  ),

                  if (isEmbroiderySelected) ...[
                    Padding(
                      padding: const EdgeInsets.only(left: 36, top: 4),
                      child: Row(
                        children: [
                          Expanded(
                            child: DropdownButtonFormField<String>(
                              value: embroideryType,
                              decoration: const InputDecoration(
                                labelText: 'Embroidery Finish',
                                labelStyle: TextStyle(fontSize: 10),
                                border: OutlineInputBorder(),
                                isDense: true,
                                contentPadding: EdgeInsets.symmetric(horizontal: 8, vertical: 8),
                              ),
                              items: const [
                                DropdownMenuItem(value: 'border', child: Text('Classic Border Hem', style: TextStyle(fontSize: 10))),
                                DropdownMenuItem(value: 'logo', child: Text('Brand Stitched Patch', style: TextStyle(fontSize: 10))),
                                DropdownMenuItem(value: 'all-over', child: Text('Scattered Motif', style: TextStyle(fontSize: 10))),
                              ],
                              onChanged: (val) {
                                if (val != null) setState(() => embroideryType = val);
                              },
                            ),
                          ),
                          const SizedBox(width: 8),
                          Expanded(
                            child: DropdownButtonFormField<String>(
                              value: embroideryStitchCount,
                              decoration: const InputDecoration(
                                labelText: 'Stitch Density',
                                labelStyle: TextStyle(fontSize: 10),
                                border: OutlineInputBorder(),
                                isDense: true,
                                contentPadding: EdgeInsets.symmetric(horizontal: 8, vertical: 8),
                              ),
                              items: const [
                                DropdownMenuItem(value: 'Standard', child: Text('Standard Stitches', style: TextStyle(fontSize: 10))),
                                DropdownMenuItem(value: 'High-Density', child: Text('Lock Stitches', style: TextStyle(fontSize: 10))),
                              ],
                              onChanged: (val) {
                                if (val != null) setState(() => embroideryStitchCount = val);
                              },
                            ),
                          ),
                        ],
                      ),
                    )
                  ],
                ],
              ),
            ),
            const SizedBox(height: 12),

            // LOGISTICS ROUTING HUB
            _buildSectionHeader('CARGO & LOGISTICS UNLOADING DISPATCH'),
            _buildSectionCard(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      const Text('Dispatch Destination Mode', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 12)),
                      ToggleButtons(
                        constraints: const BoxConstraints(minHeight: 28, minWidth: 70),
                        borderRadius: BorderRadius.circular(8),
                        borderColor: Colors.grey[300],
                        selectedBorderColor: const Color(0xFF1E3A8A),
                        fillColor: Colors.blue[50]!.withOpacity(0.3),
                        selectedColor: const Color(0xFF1E3A8A),
                        children: const [
                          Text('HUBS', style: TextStyle(fontSize: 10, fontWeight: FontWeight.bold)),
                          Text('CUSTOM', style: TextStyle(fontSize: 10, fontWeight: FontWeight.bold)),
                        ],
                        isSelected: [!isCustomLogisticsMode, isCustomLogisticsMode],
                        onPressed: (idx) {
                          setState(() {
                            isCustomLogisticsMode = (idx == 1);
                            if (!isCustomLogisticsMode) {
                              _coordsController.text = selectedHub.coordinates;
                              _approachController.text = selectedHub.approach;
                            } else {
                              _coordsController.text = "Lat: 28.7041, Lng: 77.1025";
                              _approachController.text = "30ft road, forklift loading clearance ready";
                            }
                          });
                        },
                      ),
                    ],
                  ),
                  const SizedBox(height: 10),
                  if (!isCustomLogisticsMode) ...[
                    // Hub radio picker
                    DropdownButtonFormField<LogisticsHub>(
                      value: selectedHub,
                      isExpanded: true,
                      decoration: const InputDecoration(
                        labelText: 'Select Corporate Hub',
                        border: OutlineInputBorder(),
                        isDense: true,
                      ),
                      items: hubs.map((h) {
                        return DropdownMenuItem<LogisticsHub>(
                          value: h,
                          child: Text(h.name, style: const TextStyle(fontSize: 11)),
                        );
                      }).toList(),
                      onChanged: (hub) {
                        if (hub != null) {
                          setState(() {
                            selectedHub = hub;
                            _coordsController.text = hub.coordinates;
                            _approachController.text = hub.approach;
                          });
                        }
                      },
                    ),
                  ] else ...[
                    // Custom coordinates field
                    TextField(
                      controller: _coordsController,
                      style: const TextStyle(fontSize: 11),
                      decoration: const InputDecoration(
                        labelText: 'Custom GPS Coordinates',
                        border: OutlineInputBorder(),
                        isDense: true,
                        prefixIcon: Icon(Icons.map_outlined, size: 16),
                      ),
                    ),
                    const SizedBox(height: 8),
                    TextField(
                      controller: _approachController,
                      style: const TextStyle(fontSize: 11),
                      decoration: const InputDecoration(
                        labelText: 'Approach Unloading Clearance Notes',
                        border: OutlineInputBorder(),
                        isDense: true,
                        prefixIcon: Icon(Icons.info_outline, size: 16),
                      ),
                    ),
                  ],
                  const SizedBox(height: 10),
                  Container(
                    padding: const EdgeInsets.all(12),
                    decoration: BoxDecoration(
                      color: Colors.grey[100],
                      border: Border.all(color: Colors.grey[200]!),
                      borderRadius: BorderRadius.circular(12),
                    ),
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            const Text('Unloading Approach Clearance:', style: TextStyle(fontSize: 8, color: Colors.grey, fontWeight: FontWeight.bold)),
                            const SizedBox(height: 2),
                            Row(
                              children: [
                                const Icon(Icons.check_circle, size: 10, color: Colors.emerald),
                                const SizedBox(width: 4),
                                SizedBox(
                                  width: 140,
                                  child: Text(
                                    _approachController.text.isNotEmpty ? _approachController.text : "Cleared for double-decker flatbeds",
                                    style: const TextStyle(fontSize: 9, fontWeight: FontWeight.bold, overflow: TextOverflow.ellipsis),
                                  ),
                                ),
                              ],
                            )
                          ],
                        ),
                        if (!isCustomLogisticsMode) ...[
                          Column(
                            crossAxisAlignment: CrossAxisAlignment.end,
                            children: [
                              const Text('Est. Cargo Freight:', style: TextStyle(fontSize: 8, color: Colors.grey, fontWeight: FontWeight.bold)),
                              const SizedBox(height: 2),
                              Text('₹${selectedHub.freightCost}', style: const TextStyle(fontSize: 11, fontWeight: FontWeight.black)),
                            ],
                          )
                        ]
                      ],
                    ),
                  )
                ],
              ),
            ),
            const SizedBox(height: 12),

            // DYNAMIC COMMERCIAL LEDGER INVOICING
            _buildSectionHeader('Commercial Tax Invoice Ledger (GSTR-1 Validated)'),
            _buildSectionCard(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      const Text('Buyer Corporate GSTIN Check', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 12)),
                      TextButton(
                        onPressed: () {
                          // Handled elegantly
                        },
                        style: TextButton.styleFrom(padding: EdgeInsets.zero, minimumSize: Size.zero),
                        child: const Text('What is GSTR-1 credit?', style: TextStyle(fontSize: 10, fontWeight: FontWeight.bold, color: Color(0xFF1E3A8A))),
                      )
                    ],
                  ),
                  const SizedBox(height: 6),
                  TextField(
                    controller: _gstinController,
                    style: const TextStyle(fontSize: 11, fontFamily: 'monospace', letterSpacing: 1),
                    onChanged: (val) {
                      setState(() {
                        localGstin = val;
                      });
                    },
                    decoration: InputDecoration(
                      hintText: 'e.g. 03AAAAA1111A1Z1',
                      border: const OutlineInputBorder(),
                      isDense: true,
                      suffixIcon: Icon(
                        isGstinValid ? Icons.check_circle_rounded : Icons.warning_amber_rounded,
                        color: isGstinValid ? Colors.emerald : Colors.amber[700],
                        size: 18,
                      ),
                    ),
                  ),
                  const SizedBox(height: 8),
                  if (isGstinValid) ...[
                    Container(
                      padding: const EdgeInsets.all(10),
                      decoration: BoxDecoration(color: Colors.emerald[50]!.withOpacity(0.4), border: Border.all(color: Colors.emerald[100]!), borderRadius: BorderRadius.circular(10)),
                      child: Text(
                        '✔ Activated ITC Credit: GST refund tax component of ₹${b["gst"]!.toStringAsFixed(2)} successfully logged to company: ${widget.companyName}.',
                        style: TextStyle(fontSize: 9, fontWeight: FontWeight.bold, color: Colors.emerald[900], height: 1.3),
                      ),
                    )
                  ] else ...[
                    Container(
                      padding: const EdgeInsets.all(10),
                      decoration: BoxDecoration(color: Colors.amber[50]!.withOpacity(0.4), border: Border.all(color: Colors.amber[100]!), borderRadius: BorderRadius.circular(10)),
                      child: const Text(
                        '⚠ Alert: Invalid GSTIN pattern. Entering a corporate GSTIN logs secure Input Tax Credit under Textile HSN codes.',
                        style: TextStyle(fontSize: 9, fontWeight: FontWeight.bold, color: Color(0xFFB45309), height: 1.3),
                      ),
                    )
                  ],

                  const SizedBox(height: 16),
                  const Text('DUE AMOUNT BREAKDOWN:', style: TextStyle(fontSize: 9, fontWeight: FontWeight.bold, color: Colors.grey)),
                  const SizedBox(height: 6),

                  _buildLedgerRow('Base Fabric Total Value:', '₹${b["base"]!.toStringAsFixed(2)}'),
                  _buildLedgerRow('Customization Setup Fee:', '₹${b["customization"]!.toStringAsFixed(2)}'),
                  if (b["discount"]! > 0)
                    _buildLedgerRow('Wholesale Scaler Discount:', '-₹${b["discount"]!.toStringAsFixed(2)}', isDiscount: true),
                  _buildLedgerRow('Loom Logistics Dispatch Carriage:', '₹${b["freight"]!.toStringAsFixed(2)}'),
                  _buildLedgerRow('Industrial Textile GST (5%):', '₹${b["gst"]!.toStringAsFixed(2)}'),
                  const Divider(height: 16),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      const Text('TOTAL COMMERCIAL DUE:', style: TextStyle(fontSize: 12, fontWeight: FontWeight.black, color: Color(0xFF0F172A))),
                      Text('₹${b["total"]!.toStringAsFixed(2)}', style: const TextStyle(fontSize: 15, fontFamily: 'monospace', fontWeight: FontWeight.black, color: Color(0xFF1E3A8A))),
                    ],
                  )
                ],
              ),
            ),
            const SizedBox(height: 20),

            // FIRM COMMIT TRIGGER BUTTON
            SizedBox(
              width: double.infinity,
              height: 50,
              child: ElevatedButton.icon(
                style: ElevatedButton.styleFrom(
                  backgroundColor: const Color(0xFF1E3A8A),
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
                ),
                icon: const Icon(Icons.check_circle_outlined, color: Colors.white),
                label: const Text('Initialize Industrial Loom Weave', style: TextStyle(color: Colors.white, fontWeight: FontWeight.black, fontSize: 13)),
                onPressed: () => _showWeaveDialog(context),
              ),
            ),
            const SizedBox(height: 40),
          ],
        ),
      ),
    );
  }

  Widget _buildProfileBadge() {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
      decoration: BoxDecoration(
        color: Colors.white,
        border: Border.all(color: Colors.blue[900]!.withOpacity(0.2), width: 1.5),
        borderRadius: BorderRadius.circular(16),
        boxShadow: [
          BoxShadow(
            color: Colors.blue[950]!.withOpacity(0.04),
            blurRadius: 10,
            offset: const Offset(0, 4)
          )
        ]
      ),
      child: Row(
        children: [
          CircleAvatar(
            backgroundColor: widget.role == "Buyer" ? const Color(0xFFD97706) : Colors.teal[600],
            radius: 16,
            child: Icon(
              widget.role == "Buyer" ? Icons.shopping_bag_outlined : Icons.factory_outlined,
              size: 16,
              color: Colors.white,
            ),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Text(
                      widget.companyName, 
                      style: const TextStyle(fontSize: 12, fontWeight: FontWeight.black, color: Color(0xFF0F172A)),
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                    ),
                    const SizedBox(width: 6),
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 5, vertical: 1),
                      decoration: BoxDecoration(
                        color: Colors.blue[50],
                        borderRadius: BorderRadius.circular(6),
                      ),
                      child: Text(
                        widget.role.toUpperCase(), 
                        style: TextStyle(fontSize: 7.5, fontWeight: FontWeight.extrabold, color: Colors.blue[900])
                      ),
                    )
                  ],
                ),
                const SizedBox(height: 2),
                Text(
                  "Operational Trade Hub: ${widget.city} • GSTIN Status: ${isGstinValid ? 'VALID' : 'NO ITC CLAIM'}",
                  style: TextStyle(fontSize: 9, color: Colors.grey[500], fontWeight: FontWeight.bold),
                ),
              ],
            ),
          )
        ],
      ),
    );
  }

  Widget _buildSectionHeader(String title) {
    return Align(
      alignment: Alignment.centerLeft,
      child: Padding(
        padding: const EdgeInsets.only(left: 4, bottom: 6, top: 18),
        child: Text(
          title.toUpperCase(),
          style: const TextStyle(fontSize: 10, fontWeight: FontWeight.black, letterSpacing: 0.5, color: Color(0xFF64748B)),
        ),
      ),
    );
  }

  Widget _buildSectionCard({required Widget child}) {
    return Card(
      elevation: 0,
      margin: EdgeInsets.zero,
      shape: RoundedRectangleBorder(
        side: BorderSide(color: Colors.grey[200]!, width: 1.5),
        borderRadius: BorderRadius.circular(20),
      ),
      color: Colors.white,
      child: Padding(
        padding: const EdgeInsets.all(16.0),
        child: child,
      ),
    );
  }

  Widget _buildLedgerRow(String label, String value, {bool isDiscount = false}) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 4.5),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(label, style: TextStyle(fontSize: 10.5, color: isDiscount ? Colors.emerald[800] : Colors.grey[650], fontWeight: isDiscount ? FontWeight.extrabold : FontWeight.normal)),
          Text(value, style: TextStyle(fontSize: 10.5, fontFamily: 'monospace', fontWeight: FontWeight.bold, color: isDiscount ? Colors.emerald[800] : Colors.grey[800])),
        ],
      ),
    );
  }

  Color _parseHexColor(String hex) {
    hex = hex.replaceAll('#', '');
    if (hex.length == 6) {
      hex = 'FF$hex';
    }
    return Color(int.parse(hex, radix: 16));
  }

  void _showWeaveDialog(BuildContext context) {
    showDialog(
      context: context,
      builder: (c) {
        return AlertDialog(
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
          title: const Row(
            children: [
              Icon(Icons.check_circle_rounded, color: Colors.emerald, size: 22),
              SizedBox(width: 8),
              Text('Specifications Confirmed', style: TextStyle(fontSize: 15, fontWeight: FontWeight.black)),
            ],
          ),
          content: Text(
            'Loom weave has been locked successfully. Your dispatch code: #DIS-IN-LUDH-M4910.\n\nMaterial: ${selectedMaterial.name}\nQuantity: ${isSampleOrder ? "Multi-Swatch Special" : "$quantity meters"}\nTotal Budget: ₹${breakdown["total"]!.toStringAsFixed(2)}',
            style: const TextStyle(fontSize: 11.5, height: 1.5, fontWeight: FontWeight.w500),
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.pop(c),
              child: const Text('Back to Loom', style: TextStyle(fontWeight: FontWeight.black)),
            )
          ],
        );
      },
    );
  }
}
