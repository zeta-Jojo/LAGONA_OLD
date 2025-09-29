class WalletModel {
  final String rider_id;
  final String rider_code;
  final String budget;

  WalletModel(
    this.rider_id,
    this.rider_code,
    this.budget,
  );

  factory WalletModel.fromJson(Map<String, dynamic> json) {
    return WalletModel(
      json['rider_id']?.toString() ?? '',
      json['rider_code']?.toString() ?? '',
      json['budget']?.toString() ?? '',
    );
  }
}
