class AddressModel {
  final String address_id;
  final String customer_id;
  final String address;
  final String geo_code;
  final String latitude;
  final String longitude;
  final String type;
  final String status;
  final String create_date;

  AddressModel(
    this.address_id,
    this.customer_id,
    this.address,
    this.geo_code,
    this.latitude,
    this.longitude,
    this.type,
    this.status,
    this.create_date,
  );

  factory AddressModel.fromJson(Map<String, dynamic> json) {
    return AddressModel(
      json['address_id']?.toString() ?? '',
      json['customer_id']?.toString() ?? '',
      json['address']?.toString() ?? '',
      json['geo_code']?.toString() ?? '',
      json['latitude']?.toString() ?? '',
      json['longitude']?.toString() ?? '',
      json['type']?.toString() ?? '',
      json['status']?.toString() ?? '',
      json['create_date']?.toString() ?? '',
    );
  }
}
