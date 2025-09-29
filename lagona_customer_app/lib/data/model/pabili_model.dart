class PabiliModel {
  final String merchant_id;
  final String merchant_code;
  final String business_name;
  final String business_branch;
  String logo; 

  PabiliModel(
    this.merchant_id,
    this.merchant_code,
    this.business_name,
    this.business_branch,
    this.logo,
  );

  factory PabiliModel.fromJson(Map<String, dynamic> json){
    return PabiliModel(
      json['merchant_id'],
      json['merchant_code'],
      json['business_name'],
      json['business_branch'],
      json['logo'] ?? '',
    );
  }
}