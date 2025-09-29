class HistoryModel {
  final String mm_order_ride_id;
  final String mm_merchant;
  final String mm_order_code;
  final String mm_order_id;
  final String mm_customer;
  final String mm_merchant_lng;
  final String mm_merchant_lat;
  final String mm_customer_lng;
  final String mm_customer_lat;
  final String mm_distance;
  final String mm_del_fee;

  HistoryModel(
    this.mm_order_ride_id,
    this.mm_merchant,
    this.mm_order_code,
    this.mm_order_id,
    this.mm_customer,
    this.mm_merchant_lng,
    this.mm_merchant_lat,
    this.mm_customer_lng,
    this.mm_customer_lat,
    this.mm_distance,
    this.mm_del_fee,
  );

  factory HistoryModel.fromJson(Map<String, dynamic> json) {
    return HistoryModel(
      json['mm_order_ride_id']?.toString() ?? '',
      json['mm_merchant']?.toString() ?? '',
      json['mm_order_code']?.toString() ?? '',
      json['mm_order_id']?.toString() ?? '',
      json['mm_customer']?.toString() ?? '',
      json['mm_merchant_lng']?.toString() ?? '',
      json['mm_merchant_lat']?.toString() ?? '',
      json['mm_customer_lng']?.toString() ?? '',
      json['mm_customer_lat']?.toString() ?? '',
      json['mm_distance']?.toString() ?? '',
      json['mm_del_fee']?.toString() ?? '',
    );
  }
}
