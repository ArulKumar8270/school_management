import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:school_management_app/main.dart';
void main() { testWidgets('app renders onboarding or login', (t) async { await t.pumpWidget(const SchoolApp()); await t.pump(); expect(find.byType(MaterialApp), findsOneWidget); }); }
