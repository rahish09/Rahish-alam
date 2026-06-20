class CustomMaterial {
  final String id;
  final String name;
  final int gsm;
  final double pricePerMeter;
  final int moq;
  final String composition;
  final String description;
  final String tag;
  final String colorHex;
  final String image;

  CustomMaterial({
    required this.id,
    required this.name,
    required this.gsm,
    required this.pricePerMeter,
    required this.moq,
    required this.composition,
    required this.description,
    required this.tag,
    required this.colorHex,
    required this.image,
  });
}

class LogisticsHub {
  final String id;
  final String name;
  final String state;
  final String coordinates;
  final String approach;
  final bool isHeavyAccessible;
  final double freightCost;

  LogisticsHub({
    required this.id,
    required this.name,
    required this.state,
    required this.coordinates,
    required this.approach,
    required this.isHeavyAccessible,
    required this.freightCost,
  });
}

class PresetPrint {
  final String id;
  final String name;
  final String colorHex;
  final String description;

  PresetPrint({
    required this.id,
    required this.name,
    required this.colorHex,
    required this.description,
  });
}
