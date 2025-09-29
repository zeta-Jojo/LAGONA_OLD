class MerchantModel {
  final String merchant_id;
  final String merchant_code;
  final String business_name;
  final String business_branch;
  String logo; 

  MerchantModel(
    this.merchant_id,
    this.merchant_code,
    this.business_name,
    this.business_branch,
    this.logo,
  );

  factory MerchantModel.fromJson(Map<String, dynamic> json){
    return MerchantModel(
      json['merchant_id'],
      json['merchant_code'],
      json['business_name'],
      json['business_branch'],
      json['logo'] ?? '',
    );
  }
}

class SoloModel {
  final String solo_id;
  final String solo_name;
  final String description;
  final String price;
  String logo; 

  SoloModel(
    this.solo_id,
    this.solo_name,
    this.description,
    this.price,
    this.logo,
  );

  factory SoloModel.fromJson(Map<String, dynamic> json){
    return SoloModel(
      json['solo_id'],
      json['solo_name'],
      json['description'],
      json['price'],
      json['logo'] ?? '',
    );
  }
}

class ItemDetailsModel {
  final String item_id;
  final String item_name;
  final String item_image;
  final String size;
  final String category_id;
  final String merchant_id;
  final String description;
  final String item_price;
  final String is_available;
  final String created_at;

  ItemDetailsModel(
    this.item_id,
    this.item_name,
    this.item_image,
    this.size,
    this.category_id,
    this.merchant_id,
    this.description,
    this.item_price,
    this.is_available,
    this.created_at,
  );

  factory ItemDetailsModel.fromJson(Map<String, dynamic> json){
    return ItemDetailsModel(
      json['item_id'],
      json['item_name'],
      json['item_image'],
      json['size'],
      json['category_id'],
      json['merchant_id'],
      json['description'],
      json['item_price'],
      json['is_available'],
      json['created_at'],
    );
  }
}
