import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:lagona_merchant_app/app/config/app_colors.dart';
import 'package:lagona_merchant_app/presentation/pages/history/controller/history_controller.dart';
import 'package:table_calendar/table_calendar.dart';

class HistoryPages extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    final HistoryController controller = Get.put(HistoryController());

    return Scaffold(
      appBar: AppBar(
        title: Text('Lagona Express'),
        backgroundColor: AppColors.regcolor,
        elevation: 0,
        automaticallyImplyLeading: false,
      ),
      body: Column(
        children: [
          Obx(() => TableCalendar(
                firstDay: DateTime.utc(2020, 1, 1),
                lastDay: DateTime.now(),
                focusedDay: controller.focusedDay.value,
                selectedDayPredicate: (day) =>
                    isSameDay(controller.selectedDay.value, day),
                calendarFormat: CalendarFormat.week,
                headerStyle: HeaderStyle(
                  formatButtonVisible: false,
                  titleCentered: true,
                ),
                daysOfWeekStyle: DaysOfWeekStyle(
                  weekendStyle: TextStyle(color: Colors.red),
                ),
                calendarStyle: CalendarStyle(
                  selectedDecoration: BoxDecoration(
                    color: AppColors.regcolor,
                    shape: BoxShape.circle,
                  ),
                  todayDecoration: BoxDecoration(
                    color: Colors.blue,
                    shape: BoxShape.circle,
                  ),
                ),
                onDaySelected: (selectedDay, focusedDay) {
                  if (selectedDay.isAfter(DateTime.now())) {
                    return;
                  }
                  controller.selectedDay.value = selectedDay;
                  controller.focusedDay.value = focusedDay;

                  print("Selected Date: ${selectedDay.toLocal()}");
                  controller.gethistory();
                },
              )),
          Expanded(
            child: Obx(() {
              if (controller.isLoading.value) {
                return Center(child: CircularProgressIndicator());
              }

              if (controller.History.isEmpty) {
                return Center(child: Text("No history available"));
              }

              return ListView.builder(
                itemCount: controller.History.length,
                itemBuilder: (context, index) {
                  final history = controller.History[index];

                  return Container(
                    width: double.infinity,
                    margin: EdgeInsets.symmetric(vertical: 10.0),
                    padding: EdgeInsets.symmetric(horizontal: 20.0),
                    decoration: BoxDecoration(
                      borderRadius: BorderRadius.circular(12.0),
                      color: Colors.white,
                      boxShadow: [
                        BoxShadow(
                          color: Colors.black12,
                          blurRadius: 5,
                          spreadRadius: 1,
                        ),
                      ],
                    ),
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              "Order: ${history.mm_order_code}",
                              style: TextStyle(
                                  color: Colors.black, fontSize: 16.sp),
                            ),
                            SizedBox(height: 5),
                            Text(
                              "Merchant: ${history.mm_merchant}",
                              style: TextStyle(
                                  color: Colors.black87, fontSize: 14.sp),
                            ),
                            SizedBox(height: 5),
                            Text(
                              "Customer: ${history.mm_customer}",
                              style: TextStyle(
                                  color: Colors.black54, fontSize: 14.sp),
                            ),
                          ],
                        ),
                        Text(
                          "\₱${history.mm_del_fee}",
                          style: TextStyle(
                              color: Colors.black,
                              fontSize: 16.sp,
                              fontWeight: FontWeight.bold),
                        ),
                      ],
                    ),
                  );
                },
              );
            }),
          ),
        ],
      ),
    );
  }
}
