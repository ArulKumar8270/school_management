import 'package:flutter_test/flutter_test.dart';
import 'package:school_management_app/main.dart';
void main() { testWidgets('login renders', (t) async { await t.pumpWidget(const SchoolApp()); await t.pump(); expect(find.text('School Management'), findsWidgets); }); }
