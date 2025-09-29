class TopupModel {
  final String amount;
  final String create_date;
  final String reload_code;
  final String station_name;
  final String reload_status;

  TopupModel(
    this.amount,
    this.create_date,
    this.reload_code,
    this.station_name,
    this.reload_status,
  );

  factory TopupModel.fromJson(Map<String, dynamic> json) {
    return TopupModel(
      json['amount']?.toString() ?? '',
      json['create_date']?.toString() ?? '',
      json['reload_code']?.toString() ?? '',
      json['station_name']?.toString() ?? '',
      json['reload_status']?.toString() ?? '',
    );
  }
}
