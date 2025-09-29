class OrderModel {
  final String order_id;
  final String buisness_name;
  final String total;
  final String status;

  OrderModel(
    this.order_id,
    this.buisness_name,
    this.total,
    this.status,
  );

  factory OrderModel.fromJson(Map<String, dynamic> json){
    return OrderModel(
      json['order_id'],
      json['buisness_name'],
      json['total'],
      json['status'],
    );
  }
}

class OrderDetailsModel {
  final int moOrderId;
  final String moOrderCode;
  final String moMerchantName;
  final String moRiderName;
  final double moRiderLatitude;
  final double moRiderLongitude;
  final double moCustomerLatitude;
  final double moCustomerLongitude;
  final String moOrderStatus;
  final List<OrderItem> orderDetails;

  OrderDetailsModel({
    required this.moOrderId,
    required this.moOrderCode,
    required this.moMerchantName,
    required this.moRiderName,
    required this.moRiderLatitude,
    required this.moRiderLongitude,
    required this.moCustomerLatitude,
    required this.moCustomerLongitude,
    required this.moOrderStatus,
    required this.orderDetails,
  });

  factory OrderDetailsModel.fromJson(Map<String, dynamic> json) {
    return OrderDetailsModel(
      moOrderId: json['mo_order_id'],
      moOrderCode: json['mo_order_code'],
      moMerchantName: json['mo_merchant_name'],
      moRiderName: json['mo_rider_name'],
      moRiderLatitude: json['mo_rider_latitude'].toDouble(),
      moRiderLongitude: json['mo_rider_longitude'].toDouble(),
      moCustomerLatitude: double.parse(json['mo_customer_latitude']),
      moCustomerLongitude: double.parse(json['mo_customer_longitude']),
      moOrderStatus: json['mo_order_status'],
      orderDetails: (json['orderDetails'] as List)
          .map((item) => OrderItem.fromJson(item))
          .toList(),
    );
  }
}

class OrderItem {
  final String odOrderCode;
  final String odOrderCategory;
  final int odQuantity;
  final String odStatus;
  final String odCreateDate;
  final String odProductName;
  final String odProductPrice;

  OrderItem({
    required this.odOrderCode,
    required this.odOrderCategory,
    required this.odQuantity,
    required this.odStatus,
    required this.odCreateDate,
    required this.odProductName,
    required this.odProductPrice,
  });

  factory OrderItem.fromJson(Map<String, dynamic> json) {
    return OrderItem(
      odOrderCode: json['od_order_code'],
      odOrderCategory: json['od_order_category'],
      odQuantity: json['od_quantity'],
      odStatus: json['od_status'],
      odCreateDate: json['od_create_date'],
      odProductName: json['od_product_name'],
      odProductPrice: json['od_product_price'],
    );
  }
}
