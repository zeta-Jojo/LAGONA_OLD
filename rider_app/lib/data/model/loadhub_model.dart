class LoadhubModel {
  final String station_id;
  final String load_name;
  final String load_code;
  final String load_address;
  final String qr_code;

  LoadhubModel(
    this.station_id,
    this.load_name,
    this.load_code,
    this.load_address,
    this.qr_code,
  );

  factory LoadhubModel.fromJson(Map<String, dynamic> json) {
    return LoadhubModel(
      json['station_id']?.toString() ?? '',
      json['load_name']?.toString() ?? '',
      json['load_code']?.toString() ?? '',
      json['load_address']?.toString() ?? '',
      json['qr_code']?.toString() ?? '',
    );
  }
}
