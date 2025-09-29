import 'package:get/get.dart';



enum JasSummaryOfRecordControllersListState { loading, empty, error, loaded }
class HomeControllers extends GetxController  {

   var chartData = <ChartData>[].obs;

  @override
  void onInit() async {

    super.onInit();
      fetchChartData();
  }

    void fetchChartData() {
    chartData.value = [
      ChartData('Location A', 50),
      ChartData('Location B', 30),
      ChartData('Location C', 20),
      ChartData('Location D', 40),
    ];
  }

}

class ChartData {
  ChartData(this.x, this.y);
  final String x;
  final double y;
}

