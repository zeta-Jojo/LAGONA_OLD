import 'package:flutter/material.dart';
import 'package:flutter/widgets.dart';

class MyBottomNavBar extends StatelessWidget {
  final int currentIndex;
  final Function(int) onTap;
  final Color activeColor;

  const MyBottomNavBar({
    Key? key,
    required this.currentIndex,
    required this.onTap,
    required this.activeColor,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      height: 70,
      child: BottomAppBar(
        notchMargin: 5.0,
        shape: CircularNotchedRectangle(),
        color: Colors.white,
        child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceEvenly,
            children: [
              Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  IconButton(
                    onPressed: () {
                      onTap(0);
                    },
                    icon: Icon(
                      Icons.home_outlined,
                      color: currentIndex == 0 ? activeColor : Colors.black,
                    ),
                  ),
                  Text(
                    'Booking',
                    style: TextStyle(
                      color: currentIndex == 0 ? activeColor : Colors.black,
                    ),
                  ),
                ],
              ),
               Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  IconButton(
                    onPressed: () {
                      onTap(1);
                    },
                    icon: Icon(
                      Icons.history_outlined,
                      color: currentIndex == 1 ? activeColor : Colors.black,
                    ),
                  ),
                  Text(
                    'Record',
                    style: TextStyle(
                      color: currentIndex == 1 ? activeColor : Colors.black,
                    ),
                  ),
                ],
              ),
              Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  IconButton(
                    onPressed: () {
                      onTap(2);
                    },
                    icon: Icon(
                      Icons.wallet_rounded,
                      color: currentIndex == 2 ? activeColor : Colors.black,
                    ),
                  ),
                  Text(
                    'Wallet',
                    style: TextStyle(
                      color: currentIndex == 2 ? activeColor : Colors.black,
                    ),
                  ),
                ],
              ),
              Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  IconButton(
                    onPressed: () {
                      onTap(3);
                    },
                    icon: Icon(
                      Icons.person_outline_outlined,
                      color: currentIndex == 3 ? activeColor : Colors.black,
                    ),
                  ),
                  Text(
                    'Profile',
                    style: TextStyle(
                      color: currentIndex == 3 ? activeColor : Colors.black,
                    ),
                  ),
                ],
              ),
            ],
          ),
        ),
      
    );
  }
}
