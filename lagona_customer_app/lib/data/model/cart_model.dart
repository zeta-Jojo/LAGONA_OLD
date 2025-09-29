class CartModel {
  final String category;
  final String name;
  final String merchant_id;
  final String product_id;
  final String quantity;
  final String total_price;
  final String image;

  CartModel(
    this.category,
    this.name,
    this.merchant_id,
    this.product_id,
    this.quantity,
    this.total_price,
    this.image,
  );

  factory CartModel.fromJson(Map<String, dynamic> json) {
    return CartModel(
      json['category']?.toString() ?? '',
      json['name']?.toString() ?? '',
      json['merchant_id']?.toString() ?? '',
      json['product_id']?.toString() ?? '',
      json['quantity']?.toString() ?? '',
      json['total_price']?.toString() ?? '',
      json['image']?.toString() ?? '',
    );
  }

  // Add the toJson() method
  Map<String, dynamic> toJson() {
    return {
      'category': category,
      'name': name,
      'merchant_id': merchant_id,
      'product_id': product_id,
      'quantity': quantity,
      'total_price': total_price,
      'image': image,
    };
  }
}
