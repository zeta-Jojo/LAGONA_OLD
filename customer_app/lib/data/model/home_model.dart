class RestaurantModel {
  final String merchant_id;
  final String merchant_code;
  final String business_name;
  final String business_branch;
  String logo;  // Add logo field to store base64 logo

  RestaurantModel(
    this.merchant_id,
    this.merchant_code,
    this.business_name,
    this.business_branch,
    this.logo,  // Add logo parameter
  );

  factory RestaurantModel.fromJson(Map<String, dynamic> json){
    return RestaurantModel(
      json['merchant_id'],
      json['merchant_code'],
      json['business_name'],
      json['business_branch'],
      json['logo'] ?? '',  // Ensure logo is provided if available
    );
  }
}

class ConvinienceStoreModel {
  final String merchant_id;
  final String merchant_code;
  final String business_name;
  final String business_branch;
  String logo;  // Add logo field to store base64 logo

  ConvinienceStoreModel(
    this.merchant_id,
    this.merchant_code,
    this.business_name,
    this.business_branch,
    this.logo,  // Add logo parameter
  );

  factory ConvinienceStoreModel.fromJson(Map<String, dynamic> json){
    return ConvinienceStoreModel(
      json['merchant_id'],
      json['merchant_code'],
      json['business_name'],
      json['business_branch'],
      json['logo'] ?? '',  // Ensure logo is provided if available
    );
  }
}

class FastFoodModel {
  final String merchant_id;
  final String merchant_code;
  final String business_name;
  final String business_branch;
  String logo;  // Add logo field to store base64 logo

  FastFoodModel(
    this.merchant_id,
    this.merchant_code,
    this.business_name,
    this.business_branch,
    this.logo,  // Add logo parameter
  );

  factory FastFoodModel.fromJson(Map<String, dynamic> json){
    return FastFoodModel(
      json['merchant_id'],
      json['merchant_code'],
      json['business_name'],
      json['business_branch'],
      json['logo'] ?? '',  // Ensure logo is provided if available
    );
  }
}
