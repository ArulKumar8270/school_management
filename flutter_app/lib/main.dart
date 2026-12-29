import 'dart:async';
import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'package:shared_preferences/shared_preferences.dart';

import 'catalog_data.dart';

const defaultBase = String.fromEnvironment(
  'API_BASE_URL',
  defaultValue: 'https://nicknameinfo.net/SchoolManagement',
);
final catalog = jsonDecode(catalogJson) as Map<String, dynamic>;
Map<String, dynamic> get modules =>
    (catalog['modules'] as Map).cast<String, dynamic>();
Map<String, dynamic> get features =>
    (catalog['features'] as Map).cast<String, dynamic>();
List<dynamic> get routes => catalog['routes'] as List<dynamic>;

String titleOf(Map m) {
  for (final k in [
    'name',
    'title',
    'studentName',
    'teacherName',
    'subjectName',
    'subName',
    'sclassName',
    'route',
    'vehicle',
    'text',
    'type',
    'status',
  ]) {
    final v = m[k];
    if (v is Map) {
      final n = v['name'] ?? v['title'] ?? v['sclassName'];
      if (n != null && '$n'.isNotEmpty) return '$n';
    }
    if (v != null && v is! List && '$v'.isNotEmpty) return '$v';
  }
  return 'Record';
}

String recordSub(Map m) {
  final bits = <String>[];
  for (final k in [
    'rollNum',
    'email',
    'sclassName',
    'subjectName',
    'teacherName',
    'date',
    'status',
    'amount',
    'phone',
  ]) {
    var v = m[k];
    if (v is Map) v = v['name'] ?? v['sclassName'];
    if (v != null && '$v'.isNotEmpty && '$v' != titleOf(m))
      bits.add(k == 'rollNum' ? 'Roll $v' : '$v');
    if (bits.length == 2) break;
  }
  return bits.join('  •  ');
}

String? deepId(dynamic v, List<String> keys) {
  if (v is Map) {
    for (final k in keys) {
      if (v[k] != null && v[k] is! Map && v[k] is! List) return '${v[k]}';
    }
    for (final x in v.values) {
      final r = deepId(x, keys);
      if (r != null) return r;
    }
  } else if (v is List) {
    for (final x in v) {
      final r = deepId(x, keys);
      if (r != null) return r;
    }
  }
  return null;
}

class Api {
  Api(this.base, this.token);
  String base;
  String? token;
  Uri uri(String path) => Uri.parse(
    '${base.replaceAll(RegExp(r'/+$'), '')}/${path.replaceAll(RegExp(r'^/+'), '')}',
  );
  Future<dynamic> call(
    String method,
    String path, [
    Map<String, dynamic>? body,
  ]) async {
    final headers = {
      'Content-Type': 'application/json',
      if (token != null && token!.isNotEmpty) 'Authorization': 'Bearer $token',
    };
    http.Response r;
    try {
      final u = uri(path);
      r = switch (method) {
        'POST' =>
          await http
              .post(u, headers: headers, body: jsonEncode(body ?? {}))
              .timeout(const Duration(seconds: 30)),
        'PUT' =>
          await http
              .put(u, headers: headers, body: jsonEncode(body ?? {}))
              .timeout(const Duration(seconds: 30)),
        'PATCH' =>
          await http
              .patch(u, headers: headers, body: jsonEncode(body ?? {}))
              .timeout(const Duration(seconds: 30)),
        'DELETE' =>
          await http
              .delete(u, headers: headers)
              .timeout(const Duration(seconds: 30)),
        _ =>
          await http
              .get(u, headers: headers)
              .timeout(const Duration(seconds: 30)),
      };
    } on TimeoutException {
      throw Exception(
        'Request timed out. Please check your connection and try again.',
      );
    } catch (e) {
      throw Exception(
        'No internet connection. Please check your network and try again.',
      );
    }
    dynamic data;
    try {
      data = r.body.isEmpty ? {} : jsonDecode(r.body);
    } catch (_) {
      data = {'message': r.body};
    }
    if (r.statusCode < 200 || r.statusCode >= 300) {
      final msg = data is Map
          ? (data['message'] ?? data['error'] ?? 'Request failed')
          : 'Request failed';
      throw Exception(cleanApiMessage(msg.toString()));
    }
    return data;
  }
}

class Session {
  Session({
    required this.role,
    required this.base,
    required this.raw,
    this.guest = false,
  });
  final String role;
  final String base;
  final dynamic raw;
  final bool guest;
  Api get api => Api(base, deepId(raw, ['token', 'accessToken', 'jwt']));
  String get name =>
      deepId(raw, ['name', 'studentName', 'teacherName', 'email']) ??
      (guest ? 'Guest' : role);
  String get schoolId =>
      deepId(raw, ['school', 'schoolId']) ?? deepId(raw, ['_id', 'id']) ?? '';
  String get userId => deepId(raw, ['_id', 'id']) ?? '';
  Map<String, dynamic> toJson() => {
    'role': role,
    'base': base,
    'raw': raw,
    'guest': guest,
  };
  static Session fromJson(Map<String, dynamic> j) => Session(
    role: j['role'],
    base: j['base'],
    raw: j['raw'],
    guest: j['guest'] == true,
  );
}

void main() => runApp(const SchoolApp());

class SchoolApp extends StatefulWidget {
  const SchoolApp({super.key});
  @override
  State<SchoolApp> createState() => _SchoolAppState();
}

class _SchoolAppState extends State<SchoolApp> {
  Session? session;
  bool loading = true;
  @override
  void initState() {
    super.initState();
    _restore();
  }

  Future<void> _restore() async {
    final p = await SharedPreferences.getInstance();
    final s = p.getString('session');
    if (s != null) {
      try {
        session = Session.fromJson(jsonDecode(s));
      } catch (_) {}
    }
    if (mounted) setState(() => loading = false);
  }

  Future<void> _set(Session? s) async {
    final p = await SharedPreferences.getInstance();
    if (s == null) {
      await p.remove('session');
    } else {
      await p.setString('session', jsonEncode(s.toJson()));
    }
    if (mounted) setState(() => session = s);
  }

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'School Management',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF5B4DFF),
          primary: const Color(0xFF5B4DFF),
          secondary: const Color(0xFF00B8A9),
          surface: Colors.white,
        ),
        scaffoldBackgroundColor: const Color(0xFFF6F7FB),
        appBarTheme: const AppBarTheme(
          backgroundColor: Color(0xFF5B4DFF),
          foregroundColor: Colors.white,
          elevation: 0,
          centerTitle: false,
          titleTextStyle: TextStyle(
            color: Colors.white,
            fontSize: 19,
            fontWeight: FontWeight.w800,
          ),
        ),
        cardTheme: CardThemeData(
          color: Colors.white,
          elevation: 2,
          shadowColor: const Color(0x225B4DFF),
          margin: const EdgeInsets.symmetric(horizontal: 14, vertical: 6),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(20),
            side: const BorderSide(color: Color(0xFFDFF7F3)),
          ),
        ),
        listTileTheme: const ListTileThemeData(
          contentPadding: EdgeInsets.symmetric(horizontal: 16, vertical: 6),
          iconColor: Color(0xFF5B4DFF),
        ),
        inputDecorationTheme: InputDecorationTheme(
          filled: true,
          fillColor: Colors.white,
          contentPadding: const EdgeInsets.symmetric(
            horizontal: 16,
            vertical: 15,
          ),
          border: OutlineInputBorder(
            borderRadius: BorderRadius.circular(16),
            borderSide: const BorderSide(color: Color(0xFFE8CBD6)),
          ),
          enabledBorder: OutlineInputBorder(
            borderRadius: BorderRadius.circular(16),
            borderSide: const BorderSide(color: Color(0xFFE8CBD6)),
          ),
          focusedBorder: OutlineInputBorder(
            borderRadius: BorderRadius.circular(16),
            borderSide: const BorderSide(color: Color(0xFF5B4DFF), width: 2),
          ),
        ),
        filledButtonTheme: FilledButtonThemeData(
          style: FilledButton.styleFrom(
            backgroundColor: const Color(0xFF5B4DFF),
            foregroundColor: Colors.white,
            minimumSize: const Size.fromHeight(52),
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(16),
            ),
            textStyle: const TextStyle(
              fontSize: 16,
              fontWeight: FontWeight.w700,
            ),
          ),
        ),
        outlinedButtonTheme: OutlinedButtonThemeData(
          style: OutlinedButton.styleFrom(
            foregroundColor: const Color(0xFF5B4DFF),
            side: const BorderSide(color: Color(0xFF5B4DFF)),
            minimumSize: const Size.fromHeight(48),
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(16),
            ),
          ),
        ),
        floatingActionButtonTheme: const FloatingActionButtonThemeData(
          backgroundColor: Color(0xFF5B4DFF),
          foregroundColor: Colors.white,
          elevation: 4,
        ),
        navigationBarTheme: NavigationBarThemeData(
          backgroundColor: Colors.white,
          elevation: 8,
          height: 72,
          indicatorColor: const Color(0xFFECEBFF),
          labelTextStyle: WidgetStateProperty.all(
            const TextStyle(fontSize: 12, fontWeight: FontWeight.w700),
          ),
        ),
        chipTheme: ChipThemeData(
          backgroundColor: const Color(0xFFECEBFF),
          side: BorderSide.none,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(999),
          ),
        ),
        snackBarTheme: SnackBarThemeData(
          backgroundColor: const Color(0xFF17142B),
          behavior: SnackBarBehavior.floating,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(14),
          ),
        ),
      ),
      builder: (context, child) => ColoredBox(
        color: const Color(0xFF12101F),
        child: Align(
          child: SizedBox(
            width: 480,
            child: ClipRect(child: child ?? const SizedBox()),
          ),
        ),
      ),
      home: loading
          ? const Scaffold(body: Center(child: CircularProgressIndicator()))
          : session == null
          ? LoginScreen(onLogin: _set)
          : HomeScreen(
              session: session!,
              onLogout: () => _set(null),
              onSession: _set,
            ),
    );
  }
}

String prettyLabel(String k) => k
    .replaceAllMapped(RegExp(r'([a-z])([A-Z])'), (m) => '${m[1]} ${m[2]}')
    .replaceAll('_', ' ')
    .split(' ')
    .map((w) => w.isEmpty ? w : '${w[0].toUpperCase()}${w.substring(1)}')
    .join(' ');
bool isDateField(Map f) {
  final t = '${f['type'] ?? ''}'.toLowerCase();
  final n = '${f['name'] ?? ''} ${f['label'] ?? ''}'.toLowerCase();
  return t == 'date' ||
      n.contains('date') ||
      n.contains('dob') ||
      n.contains('birth') ||
      n.contains('deadline') ||
      n.contains('expiry');
}

Future<void> pickDateInto(BuildContext context, TextEditingController c) async {
  final now = DateTime.now();
  final initial = DateTime.tryParse(c.text) ?? now;
  final picked = await showDatePicker(
    context: context,
    initialDate: initial,
    firstDate: DateTime(1950),
    lastDate: DateTime(now.year + 10),
    helpText: 'Select date',
  );
  if (picked != null) {
    c.text =
        '${picked.year.toString().padLeft(4, '0')}-${picked.month.toString().padLeft(2, '0')}-${picked.day.toString().padLeft(2, '0')}';
  }
}

Widget authHeader(String title, String subtitle, IconData icon) => Container(
  width: double.infinity,
  padding: const EdgeInsets.fromLTRB(22, 26, 22, 24),
  decoration: BoxDecoration(
    gradient: const LinearGradient(
      colors: [brand, Color(0xFF7C6CFF), Color(0xFF00B8A9)],
    ),
    borderRadius: BorderRadius.circular(28),
  ),
  child: Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    children: [
      CircleAvatar(
        radius: 26,
        backgroundColor: Colors.white,
        child: Icon(icon, color: brand, size: 28),
      ),
      const SizedBox(height: 16),
      Text(
        title,
        style: const TextStyle(
          color: Colors.white,
          fontSize: 26,
          fontWeight: FontWeight.w800,
        ),
      ),
      const SizedBox(height: 6),
      Text(
        subtitle,
        style: const TextStyle(
          color: Colors.white70,
          fontSize: 14,
          height: 1.35,
        ),
      ),
    ],
  ),
);
Widget roleGrid(String role, void Function(String) onChanged) {
  const roles = [
    ('Admin', Icons.admin_panel_settings_rounded),
    ('Teacher', Icons.co_present_rounded),
    ('Student', Icons.school_rounded),
    ('Parent', Icons.family_restroom_rounded),
  ];
  return GridView.count(
    crossAxisCount: 2,
    shrinkWrap: true,
    physics: const NeverScrollableScrollPhysics(),
    mainAxisSpacing: 10,
    crossAxisSpacing: 10,
    childAspectRatio: 2.7,
    children: [
      for (final r in roles)
        InkWell(
          onTap: () => onChanged(r.$1),
          borderRadius: BorderRadius.circular(18),
          child: Container(
            padding: const EdgeInsets.symmetric(horizontal: 12),
            decoration: BoxDecoration(
              color: role == r.$1 ? brand : Colors.white,
              borderRadius: BorderRadius.circular(18),
              border: Border.all(
                color: role == r.$1 ? brand : const Color(0xFFE3E6F5),
              ),
            ),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Icon(
                  r.$2,
                  size: 19,
                  color: role == r.$1 ? Colors.white : brand,
                ),
                const SizedBox(width: 8),
                Flexible(
                  child: Text(
                    r.$1,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: TextStyle(
                      fontWeight: FontWeight.w700,
                      color: role == r.$1 ? Colors.white : Colors.black87,
                    ),
                  ),
                ),
              ],
            ),
          ),
        ),
    ],
  );
}

String pretty(dynamic v) {
  if (v == null) return '';
  if (v is Map || v is List)
    return const JsonEncoder.withIndent('  ').convert(v);
  return '$v';
}

bool isHiddenKey(String k) =>
    k == '_id' ||
    k == 'id' ||
    k == '__v' ||
    k == 'password' ||
    k.toLowerCase().endsWith('id') ||
    k == 'school' ||
    k == 'admin' ||
    k == 'createdAt' ||
    k == 'updatedAt';
String cleanApiMessage(String msg) {
  final m = msg.toLowerCase();
  if (m.contains('cast to objectid') ||
      m.contains('objectid') ||
      m.contains('value "null"') ||
      m.contains("value 'null'")) {
    return 'This record could not be saved. Please refresh and try again.';
  }
  if (m.contains('failed host lookup') ||
      m.contains('socketexception') ||
      m.contains('network is unreachable') ||
      m.contains('connection refused')) {
    return 'No internet connection. Please check your network and try again.';
  }
  return msg.replaceAll(RegExp(r'\s*\(HTTP \d+\)'), '');
}

String friendlyError(dynamic e) {
  var t = '$e'.replaceAll('Exception: ', '').trim();
  final m = RegExp(r'^(\d{3})[: ]+(.*)$').firstMatch(t);
  if (m != null) {
    final c = m.group(1);
    t = m.group(2)!.trim();
    if (t.isEmpty ||
        t.toLowerCase().contains('cast to objectid') ||
        t.toLowerCase().contains('validation failed'))
      return 'Please check the form details and try again.';
    if (c == '401' || c == '403')
      return 'Your session has expired. Please sign in again.';
    if (c == '404')
      return 'This feature is not available yet. Please try again later.';
    if (c == '500')
      return 'Something went wrong on the server. Please try again.';
    return t;
  }
  if (t.toLowerCase().contains('network') || t.toLowerCase().contains('socket'))
    return 'No internet connection. Please check your network and try again.';
  return t.isEmpty ? 'Something went wrong. Please try again.' : t;
}

class RegisterScreen extends StatefulWidget {
  const RegisterScreen({super.key, required this.base});
  final String base;
  @override
  State<RegisterScreen> createState() => _RegisterState();
}

class _RegisterState extends State<RegisterScreen> {
  final c = {
    for (final k in ['name', 'schoolName', 'email', 'password'])
      k: TextEditingController(),
  };
  bool busy = false;
  String? msg;
  Future<void> submit() async {
    setState(() {
      busy = true;
      msg = null;
    });
    try {
      final d = await Api(widget.base, null).call('POST', '/AdminReg', {
        for (final e in c.entries) e.key: e.value.text.trim(),
      });
      setState(
        () => msg = d is Map
            ? '${d['message'] ?? 'Registered. Please sign in.'}'
            : 'Registered. Please sign in.',
      );
    } catch (e) {
      setState(() => msg = friendlyError(e));
    }
    setState(() => busy = false);
  }

  @override
  Widget build(BuildContext context) => Scaffold(
    appBar: AppBar(title: const Text('Register your school')),
    body: ListView(
      padding: const EdgeInsets.all(20),
      children: [
        authHeader(
          'Create school account',
          'Set up your school and start managing everything in one place.',
          Icons.school_rounded,
        ),
        const SizedBox(height: 22),
        for (final e in c.entries)
          Padding(
            padding: const EdgeInsets.only(bottom: 12),
            child: TextField(
              controller: e.value,
              obscureText: e.key == 'password',
              decoration: InputDecoration(
                labelText: prettyLabel(e.key),
                hintText: 'Enter ${prettyLabel(e.key).toLowerCase()}',
                prefixIcon: Icon(
                  e.key == 'email'
                      ? Icons.email_outlined
                      : e.key == 'password'
                      ? Icons.lock_outline_rounded
                      : e.key == 'schoolName'
                      ? Icons.apartment_rounded
                      : Icons.person_outline_rounded,
                ),
              ),
            ),
          ),
        if (msg != null) Text(msg!),
        FilledButton(
          onPressed: busy ? null : submit,
          child: const Text('Register'),
        ),
      ],
    ),
  );
}

Map<String, dynamic>? moduleFor(String text) {
  final t = text.toLowerCase().replaceAll(RegExp(r'[^a-z0-9]'), '');
  for (final e in modules.entries) {
    final m = (e.value as Map).cast<String, dynamic>();
    final keys = [
      e.key,
      '${m['api']}',
      '${m['title']}',
    ].map((s) => s.toLowerCase().replaceAll(RegExp(r'[^a-z0-9]'), ''));
    if (keys.any((k) => k.isNotEmpty && t.contains(k))) return m;
  }
  return null;
}

IconData iconFor(String s) {
  s = s.toLowerCase();
  if (s.contains('fee') ||
      s.contains('payment') ||
      s.contains('payroll') ||
      s.contains('expense'))
    return Icons.payments;
  if (s.contains('attendance') ||
      s.contains('timesheet') ||
      s.contains('leaves'))
    return Icons.event_available;
  if (s.contains('timetable') ||
      s.contains('mark') ||
      s.contains('result') ||
      s.contains('grade'))
    return Icons.assignment;
  if (s.contains('discussions') ||
      s.contains('announce') ||
      s.contains('message') ||
      s.contains('chat'))
    return Icons.campaign;
  if (s.contains('transport') || s.contains('bus')) return Icons.directions_bus;
  if (s.contains('materials') || s.contains('book')) return Icons.menu_book;
  if (s.contains('class') || s.contains('timetable') || s.contains('schedule'))
    return Icons.calendar_month;
  if (s.contains('student')) return Icons.school;
  if (s.contains('teacher') || s.contains('staff')) return Icons.person;
  if (s.contains('parent')) return Icons.family_restroom;
  if (s.contains('serviceRequests')) return Icons.report;
  if (s.contains('assignments') || s.contains('assignment')) return Icons.book;
  if (s.contains('inventory') ||
      s.contains('hostel') ||
      s.contains('admission') ||
      s.contains('serviceRequests') ||
      s.contains('materials'))
    return Icons.inventory_2;
  return Icons.apps;
}

class ProfileScreen extends StatelessWidget {
  const ProfileScreen({
    super.key,
    required this.session,
    required this.onLogout,
    required this.onSession,
  });
  final Session session;
  final VoidCallback onLogout;
  final ValueChanged<Session> onSession;
  @override
  Widget build(BuildContext context) => ListView(
    padding: const EdgeInsets.all(20),
    children: [
      CircleAvatar(
        radius: 44,
        backgroundColor: brand.withValues(alpha: .12),
        child: Text(
          session.name.isEmpty ? 'S' : session.name[0].toUpperCase(),
          style: const TextStyle(fontSize: 32, color: brand),
        ),
      ),
      const SizedBox(height: 16),
      Text(
        session.name,
        textAlign: TextAlign.center,
        style: Theme.of(context).textTheme.headlineSmall,
      ),
      Text(
        session.role,
        textAlign: TextAlign.center,
        style: const TextStyle(color: Colors.black54),
      ),
      const SizedBox(height: 24),
      Card(
        child: ListTile(
          leading: const Icon(Icons.school),
          title: const Text('School'),
          subtitle: Text(deepId(session.raw, ['schoolName']) ?? 'My School'),
        ),
      ),
      Card(
        child: ListTile(
          leading: const Icon(Icons.badge),
          title: const Text('Role'),
          subtitle: Text(session.role),
        ),
      ),
      Card(
        child: ListTile(
          leading: const Icon(Icons.email),
          title: const Text('Email'),
          subtitle: Text(deepId(session.raw, ['email']) ?? '-'),
        ),
      ),
      const SizedBox(height: 20),
      OutlinedButton.icon(
        onPressed: onLogout,
        icon: const Icon(Icons.logout),
        label: const Text('Sign out'),
      ),
    ],
  );
}

List<dynamic> extractList(dynamic d) {
  if (d is List) return d;
  if (d is Map) {
    for (final k in ['data', 'items', 'records', 'results', 'list']) {
      if (d[k] is List) return d[k];
    }
    for (final v in d.values) {
      if (v is List) return v;
    }
  }
  return d == null ? [] : [d];
}

Future<Map<String, dynamic>> enrichBody(
  Map<String, dynamic> body,
  Session session,
) async {
  final out = Map<String, dynamic>.from(body);
  out['school'] = session.schoolId;
  out['schoolId'] = session.schoolId;
  out['adminId'] = session.schoolId;
  out.putIfAbsent('ownerRole', () => session.role);
  out.putIfAbsent('ownerId', () => session.userId);
  out.putIfAbsent('fromRole', () => session.role);
  out.putIfAbsent('fromId', () => session.userId);
  out['adminID'] = session.schoolId;
  if (out.containsKey('subName')) {
    out['subjects'] = [
      {
        'subName': out['subName'],
        'subCode': out['subCode'] ?? '',
        'sessions': int.tryParse('${out['sessions'] ?? ''}') ?? 1,
      },
    ];
    
  }
  out.putIfAbsent(
    'applicantRole',
    () => session.role == 'Admin' ? 'Teacher' : session.role,
  );
  out.putIfAbsent('applicantId', () => session.userId);
  out['user'] = session.userId;
  out.putIfAbsent('paymentMethod', () => 'Cash');
  if ((out['examName'] ?? '').toString().isEmpty)
    out['examName'] = out['name'] ?? out['title'] ?? 'Exam';
  out.putIfAbsent('uploadedBy', () => session.userId);
  out.putIfAbsent(
    'date',
    () => DateTime.now().toIso8601String().substring(0, 10),
  );
  bool isId(dynamic v) => v is String && RegExp(r'^[a-f0-9]{24}$').hasMatch(v);
  Future<String?> firstId(String path) async {
    try {
      final r = await session.api.call('GET', path);
      final list = r is List
          ? r
          : (r is Map && r['data'] is List ? r['data'] as List : []);
      if (list.isNotEmpty && list.first is Map) return '${list.first['_id']}';
    } catch (_) {}
    return null;
  }

  final refs = <String, String?>{};
  Future<String?> ref(String kind) async {
    if (refs.containsKey(kind)) return refs[kind];
    final paths = {
      'class': '/SclassList/${session.schoolId}',
      'subject': '/AllSubjects/${session.schoolId}',
      'teacher': '/TeacherList/${session.schoolId}',
      'student': '/StudentList/${session.schoolId}',
      'route': '/TransportRouteList/${session.schoolId}',
    };
    // student/teacher list paths fall back via catalog modules below if needed
    var id = await firstId(paths[kind]!);
    if (id == null && kind == 'student')
      id = await firstId('/Students/${session.schoolId}');
    if (id == null && kind == 'teacher')
      id = await firstId('/Teachers/${session.schoolId}');
    refs[kind] = id;
    return id;
  }

  for (final k in out.keys.toList()) {
    final lk = k.toLowerCase();
    if (isId(out[k])) continue;
    String? kind;
    if (lk.contains('sclass') || lk == 'class' || lk.contains('classname'))
      kind = 'class';
    else if (lk.contains('subject'))
      kind = 'subject';
    else if (lk.contains('teacher'))
      kind = 'teacher';
    else if (lk.contains('student'))
      kind = 'student';
    else if (lk == 'route' || lk.contains('routeid'))
      kind = 'route';
    else if (lk == 'user' || lk.endsWith('by') || lk.endsWith('id')) {
      out[k] = session.userId;
      continue;
    }
    if (kind != null) {
      final id = await ref(kind);
      if (id != null)
        out[k] = id;
      else
        out.remove(k);
    }
  }
  if (out.containsKey('examName') && '${out['examName']}'.isEmpty)
    out['examName'] = 'Exam';
  out.removeWhere((k, v) => v == null || v == 'null');
  return out;
}

class ModuleScreen extends StatefulWidget {
  const ModuleScreen({super.key, required this.session, required this.module});
  final Session session;
  final Map<String, dynamic> module;
  @override
  State<ModuleScreen> createState() => _ModuleState();
}

class _ModuleState extends State<ModuleScreen> {
  bool loading = true;
  String? error;
  List<dynamic> items = [];
  String query = '';
  String get api => '${widget.module['api']}';
  @override
  void initState() {
    super.initState();
    load();
  }

  String pathFor(String key, String fallback, {String id = ''}) =>
      (widget.module[key] as String? ?? fallback)
          .replaceAll('{schoolId}', widget.session.schoolId)
          .replaceAll('{id}', id);
  Future<void> load() async {
    setState(() {
      loading = true;
      error = null;
    });
    try {
      final school = widget.session.schoolId;
      final path = pathFor(
        'listPath',
        school.isEmpty ? '/${api}List' : '/${api}List/$school',
      );
      final d = await widget.session.api.call('GET', path);
      items = extractList(d);
    } catch (e) {
      error = '$e'.replaceFirst('Exception: ', '');
    }
    if (mounted) setState(() => loading = false);
  }

  Future<void> form([Map? existing]) async {
    final fields = ((widget.module['fields'] as List?) ?? []);
    final ctrls = <String, TextEditingController>{};
    for (final f in fields)
      ctrls['${f['name']}'] = TextEditingController(
        text: existing == null ? '' : '${existing[f['name']] ?? ''}',
      );
    final ok = await showModalBottomSheet<bool>(
      context: context,
      isScrollControlled: true,
      builder: (ctx) => Padding(
        padding: EdgeInsets.fromLTRB(
          16,
          16,
          16,
          MediaQuery.of(ctx).viewInsets.bottom + 16,
        ),
        child: SingleChildScrollView(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Text(
                existing == null
                    ? 'Add ${widget.module['title']}'
                    : 'Edit ${widget.module['title']}',
                style: Theme.of(ctx).textTheme.titleLarge,
              ),
              const SizedBox(height: 12),
              for (final f in fields)
                Padding(
                  padding: const EdgeInsets.only(bottom: 12),
                  child:
                      (f['options'] is List &&
                          (f['options'] as List).isNotEmpty)
                      ? DropdownButtonFormField<String>(
                          value: ctrls['${f['name']}']!.text.isEmpty
                              ? null
                              : ctrls['${f['name']}']!.text,
                          decoration: InputDecoration(
                            labelText: prettyLabel(
                              '${f['label'] ?? f['name']}',
                            ),
                            suffixIcon: isDateField(f)
                                ? const Icon(Icons.calendar_month_rounded)
                                : null,
                          ),
                          items: [
                            for (final o in f['options'])
                              DropdownMenuItem(value: '$o', child: Text('$o')),
                          ],
                          onChanged: (v) =>
                              ctrls['${f['name']}']!.text = v ?? '',
                        )
                      : TextField(
                          controller: ctrls['${f['name']}'],
                          maxLines: f['type'] == 'textarea' ? 3 : 1,
                          readOnly: isDateField(f),
                          onTap: isDateField(f)
                              ? () => pickDateInto(ctx, ctrls['${f['name']}']!)
                              : null,
                          keyboardType:
                              (f['type'] == 'number' || f['type'] == 'amount')
                              ? TextInputType.number
                              : TextInputType.text,
                          decoration: InputDecoration(
                            labelText:
                                '${f['label'] ?? f['name']}${f['required'] == true ? ' *' : ''}',
                            hintText:
                                '${f['placeholder'] ?? (f['type'] == 'date' ? 'Select date' : '')}',
                          ),
                        ),
                ),
              FilledButton(
                onPressed: () => Navigator.pop(ctx, true),
                child: Text(existing == null ? 'Create' : 'Save changes'),
              ),
            ],
          ),
        ),
      ),
    );
    if (ok != true) return;
    final body = <String, dynamic>{};
    for (final f in fields) {
      final v = ctrls['${f['name']}']!.text.trim();
      if (v.isNotEmpty) body['${f['name']}'] = num.tryParse(v) ?? v;
    }
    if (widget.session.schoolId.isNotEmpty)
      body['school'] = widget.session.schoolId;
    body['adminID'] = widget.session.schoolId;
    body['schoolId'] = widget.session.schoolId;
    body['adminID'] = widget.session.schoolId;
    body['schoolId'] = widget.session.schoolId;
    body['createdByRole'] = widget.session.role;
    if (widget.session.userId.isNotEmpty)
      body['createdBy'] = widget.session.userId;
    if (body.values.every((v) => '$v'.trim().isEmpty)) { ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Please fill required fields'))); return; }
    body.addAll(await enrichBody(body, widget.session));
    try {
      if (existing == null) {
        await widget.session.api.call(
          'POST',
          pathFor('createPath', '/${api}Create'),
          body,
        );
      } else {
        await widget.session.api.call(
          'PUT',
          pathFor(
            'updatePath',
            '/$api/${existing['_id'] ?? existing['id']}',
            id: '${existing['_id'] ?? existing['id']}',
          ),
          body,
        );
      }
      if (mounted)
        ScaffoldMessenger.of(context)
            .showSnackBar(const SnackBar(content: Text('Saved')));
      load();
    } catch (e) {
      if (mounted)
        ScaffoldMessenger.of(context)
            .showSnackBar(SnackBar(content: Text(friendlyError(e))));
    }
  }

  Future<void> remove(Map item) async {
    final ok = await showDialog<bool>(
      context: context,
      builder: (_) => AlertDialog(
        title: const Text('Delete record?'),
        content: Text(titleOf(item)),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context, false),
            child: const Text('Cancel'),
          ),
          FilledButton(
            onPressed: () => Navigator.pop(context, true),
            child: const Text('Delete'),
          ),
        ],
      ),
    );
    if (ok != true) return;
    try {
      await widget.session.api.call(
        'DELETE',
        pathFor(
          'deletePath',
          '/$api/${item['_id'] ?? item['id']}',
          id: '${item['_id'] ?? item['id']}',
        ),
      );
      load();
    } catch (e) {
      if (mounted)
        ScaffoldMessenger.of(context)
            .showSnackBar(SnackBar(content: Text(friendlyError(e))));
    }
  }

  void detail(Map item) => showModalBottomSheet(
    context: context,
    isScrollControlled: true,
    builder: (_) => Padding(
      padding: const EdgeInsets.all(16),
      child: SingleChildScrollView(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(titleOf(item), style: Theme.of(context).textTheme.titleLarge),
            const SizedBox(height: 8),
            for (final e in item.entries)
              if (!['__v'].contains(e.key))
                ListTile(
                  dense: true,
                  title: Text(prettyLabel(e.key)),
                  subtitle: SelectableText(pretty(e.value)),
                ),
            Wrap(
              spacing: 8,
              children: [
                FilledButton.icon(
                  onPressed: () {
                    Navigator.pop(context);
                    form(item);
                  },
                  icon: const Icon(Icons.edit),
                  label: const Text('Edit'),
                ),
                OutlinedButton.icon(
                  onPressed: () {
                    Navigator.pop(context);
                    remove(item);
                  },
                  icon: const Icon(Icons.delete),
                  label: const Text('Delete'),
                ),
              ],
            ),
          ],
        ),
      ),
    ),
  );
  @override
  Widget build(BuildContext context) {
    final shown = items
        .where((i) => query.isEmpty || pretty(i).toLowerCase().contains(query))
        .toList();
    final cols = ((widget.module['columns'] as List?) ?? []);
    return Scaffold(
      appBar: AppBar(
        title: Text('${widget.module['title']}'),
        actions: [IconButton(icon: const Icon(Icons.refresh), onPressed: load)],
      ),
      floatingActionButton: FloatingActionButton.extended(
        onPressed: () => form(),
        icon: const Icon(Icons.add),
        label: const Text('Add'),
      ),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'Tap a record to edit, or Add to create a new one.',
                  style: Theme.of(context).textTheme.bodySmall,
                ),
                const SizedBox(height: 8),
                TextField(
                  decoration: const InputDecoration(
                    prefixIcon: Icon(Icons.search),
                    hintText: 'Search records',
                  ),
                  onChanged: (v) => setState(() => query = v.toLowerCase()),
                ),
              ],
            ),
          ),
          Expanded(
            child: loading
                ? const Center(child: CircularProgressIndicator())
                : error != null
                ? Center(
                    child: Padding(
                      padding: const EdgeInsets.all(20),
                      child: Column(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          Text(error!, textAlign: TextAlign.center),
                          const SizedBox(height: 12),
                          FilledButton(
                            onPressed: load,
                            child: const Text('Retry'),
                          ),
                        ],
                      ),
                    ),
                  )
                : shown.isEmpty
                ? const Center(
                    child: Text('No records found. Tap Add to create one.'),
                  )
                : RefreshIndicator(
                    onRefresh: load,
                    child: ListView.builder(
                      itemCount: shown.length,
                      itemBuilder: (_, i) {
                        final item = shown[i] is Map
                            ? shown[i] as Map
                            : {'value': shown[i]};
                        final sub = cols
                            .map((c) => item[c])
                            .where((v) => v != null && '$v'.isNotEmpty)
                            .join(' • ');
                        return Card(
                          margin: const EdgeInsets.symmetric(
                            horizontal: 16,
                            vertical: 4,
                          ),
                          child: ListTile(
                            leading: Icon(iconFor('${widget.module['title']}')),
                            title: Text(titleOf(item)),
                            subtitle: Text(
                              sub.isEmpty ? recordSub(item) : sub,
                              maxLines: 2,
                              overflow: TextOverflow.ellipsis,
                            ),
                            trailing: const Icon(Icons.chevron_right),
                            onTap: () => detail(item),
                          ),
                        );
                      },
                    ),
                  ),
          ),
        ],
      ),
    );
  }
}

class FeatureScreen extends StatelessWidget {
  const FeatureScreen({super.key, required this.session, required this.item});
  final Session session;
  final Map<String, dynamic> item;
  @override
  Widget build(BuildContext context) => Scaffold(
    appBar: AppBar(title: Text('${item['name']}')),
    body: ListView(
      padding: const EdgeInsets.all(20),
      children: [
        CircleAvatar(
          radius: 40,
          backgroundColor: brand.withValues(alpha: .12),
          child: Icon(iconFor('${item['name']}'), size: 40, color: brand),
        ),
        const SizedBox(height: 20),
        Text(
          '${item['name']}',
          textAlign: TextAlign.center,
          style: Theme.of(context).textTheme.headlineSmall,
        ),
        const SizedBox(height: 12),
        Text('${item['detail']}', textAlign: TextAlign.center),
        const SizedBox(height: 24),
        const Card(
          child: ListTile(
            leading: Icon(Icons.info_outline),
            title: Text('Available in your school app'),
            subtitle: Text(
              'Open the related service from Home or More to view and manage records.',
            ),
          ),
        ),
      ],
    ),
  );
}

// ---- End-user (Instikit-style) UI ----
const brand = Color(0xFF5B4DFF);

class LoginScreen extends StatefulWidget {
  const LoginScreen({super.key, required this.onLogin});
  final ValueChanged<Session> onLogin;
  @override
  State<LoginScreen> createState() => _Login2State();
}

class _Login2State extends State<LoginScreen> {
  int page = 0;
  String role = 'Admin';
  bool busy = false;
  String? error;
  final form = GlobalKey<FormState>();
  final email = TextEditingController(),
      password = TextEditingController(),
      roll = TextEditingController(),
      studentName = TextEditingController(),
      base = TextEditingController(text: defaultBase);
  Future<void> login() async {
    if (!form.currentState!.validate()) return;
    setState(() {
      busy = true;
      error = null;
    });
    try {
      final body = role == 'Student'
          ? {
              'rollNum': int.tryParse(roll.text.trim()) ?? roll.text.trim(),
              'studentName': studentName.text.trim(),
              'password': password.text,
            }
          : {'email': email.text.trim(), 'password': password.text};
      final data = await Api(
        base.text.trim(),
        null,
      ).call('POST', '/${role}Login', body);
      if (data is Map &&
          (data['message'] == 'User not found' ||
              data['message'] == 'Invalid password' ||
              '${data['message']}'.contains('not found')))
        throw Exception('${data['message']}');
      widget.onLogin(Session(role: role, base: base.text.trim(), raw: data));
    } catch (e) {
      if (mounted) setState(() => error = '$e'.replaceFirst('Exception: ', ''));
    }
    if (mounted) setState(() => busy = false);
  }

  @override
  Widget build(BuildContext context) {
    final slides = [
      (
        Icons.school,
        'Welcome to your school',
        'Attendance, timetable, homework, fees and notices — all in one app.',
      ),
      (
        Icons.family_restroom,
        'For parents, teachers & students',
        'Each role gets its own home, tasks, calendar and profile.',
      ),
      (
        Icons.campaign,
        'Never miss an update',
        'Announcements, exams, leave, transport and payments at a glance.',
      ),
    ];
    return Scaffold(
      body: SafeArea(
        child: page < 3
            ? Padding(
                padding: const EdgeInsets.all(28),
                child: Column(
                  children: [
                    Align(
                      alignment: Alignment.centerRight,
                      child: TextButton(
                        onPressed: () => setState(() => page = 3),
                        child: const Text('Skip'),
                      ),
                    ),
                    const Spacer(),
                    CircleAvatar(
                      radius: 56,
                      backgroundColor: brand.withValues(alpha: .12),
                      child: Icon(slides[page].$1, size: 56, color: brand),
                    ),
                    const SizedBox(height: 28),
                    Text(
                      slides[page].$2,
                      textAlign: TextAlign.center,
                      style: const TextStyle(
                        fontSize: 28,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                    const SizedBox(height: 12),
                    Text(
                      slides[page].$3,
                      textAlign: TextAlign.center,
                      style: const TextStyle(
                        fontSize: 16,
                        color: Colors.black54,
                      ),
                    ),
                    const Spacer(),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        for (int i = 0; i < 3; i++)
                          Container(
                            margin: const EdgeInsets.all(4),
                            width: i == page ? 24 : 8,
                            height: 8,
                            decoration: BoxDecoration(
                              color: i == page ? brand : Colors.black26,
                              borderRadius: BorderRadius.circular(8),
                            ),
                          ),
                      ],
                    ),
                    const SizedBox(height: 20),
                    SizedBox(
                      width: double.infinity,
                      child: FilledButton(
                        onPressed: () => setState(() => page++),
                        child: Text(page == 2 ? 'Get started' : 'Next'),
                      ),
                    ),
                  ],
                ),
              )
            : Center(
                child: SingleChildScrollView(
                  padding: const EdgeInsets.fromLTRB(20, 20, 20, 32),
                  child: ConstrainedBox(
                    constraints: const BoxConstraints(maxWidth: 460),
                    child: Form(
                      key: form,
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.stretch,
                        children: [
                          const CircleAvatar(
                            radius: 34,
                            backgroundColor: brand,
                            child: Text(
                              'S',
                              style: TextStyle(
                                color: Colors.white,
                                fontSize: 30,
                                fontWeight: FontWeight.bold,
                              ),
                            ),
                          ),
                          const SizedBox(height: 16),
                          authHeader(
                            'Welcome back',
                            'Sign in to continue to your school dashboard.',
                            Icons.school_rounded,
                          ),
                          const SizedBox(height: 22),
                          Text(
                            'Welcome Back',
                            textAlign: TextAlign.center,
                            style: TextStyle(
                              fontSize: 28,
                              fontWeight: FontWeight.bold,
                            ),
                          ),
                          const Text(
                            'Sign in to your account to continue',
                            textAlign: TextAlign.center,
                          ),
                          const SizedBox(height: 20),
                          roleGrid(role, (r) => setState(() => role = r)),
                          const SizedBox(height: 16),
                          if (role == 'Student') ...[
                            TextFormField(
                              controller: roll,
                              keyboardType: TextInputType.number,
                              decoration: const InputDecoration(
                                labelText: 'Roll number',
                              ),
                              validator: (v) => v == null || v.trim().isEmpty
                                  ? 'Required'
                                  : null,
                            ),
                            const SizedBox(height: 12),
                            TextFormField(
                              controller: studentName,
                              decoration: const InputDecoration(
                                labelText: 'Student name',
                              ),
                              validator: (v) => v == null || v.trim().isEmpty
                                  ? 'Required'
                                  : null,
                            ),
                            const SizedBox(height: 12),
                          ] else ...[
                            TextFormField(
                              controller: email,
                              keyboardType: TextInputType.emailAddress,
                              decoration: const InputDecoration(
                                labelText: 'Email or Username',
                              ),
                              validator: (v) => v == null || v.trim().isEmpty
                                  ? 'Required'
                                  : null,
                            ),
                            const SizedBox(height: 12),
                          ],
                          TextFormField(
                            controller: password,
                            obscureText: true,
                            onFieldSubmitted: (_) => login(),
                            decoration: const InputDecoration(
                              labelText: 'Password',
                            ),
                            validator: (v) =>
                                v == null || v.isEmpty ? 'Required' : null,
                          ),
                          if (error != null)
                            Padding(
                              padding: const EdgeInsets.symmetric(vertical: 8),
                              child: Text(
                                error!,
                                style: const TextStyle(color: Colors.red),
                              ),
                            ),
                          FilledButton(
                            onPressed: busy ? null : login,
                            child: busy
                                ? const SizedBox(
                                    height: 20,
                                    width: 20,
                                    child: CircularProgressIndicator(),
                                  )
                                : const Text('Sign In'),
                          ),
                          TextButton(
                            onPressed: () => Navigator.push(
                              context,
                              MaterialPageRoute(
                                builder: (_) =>
                                    RegisterScreen(base: base.text.trim()),
                              ),
                            ),
                            child: const Text('Register a school (Admin)'),
                          ),
                        ],
                      ),
                    ),
                  ),
                ),
              ),
      ),
    );
  }
}

Widget appDrawer(
  BuildContext context,
  Session session,
  void Function(Map) openFeature,
  void Function(String) openModule,
  void Function(int) goTab,
  VoidCallback onLogout,
) {
  final groups = (features[session.role] as List? ?? []);
  return Drawer(
    width: 300,
    child: SafeArea(
      child: Column(
        children: [
          Container(
            width: double.infinity,
            padding: const EdgeInsets.fromLTRB(20, 24, 20, 20),
            decoration: const BoxDecoration(
              gradient: LinearGradient(
                colors: [brand, Color(0xFF7C6CFF), Color(0xFF00B8A9)],
              ),
              borderRadius: BorderRadius.only(bottomRight: Radius.circular(28)),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                CircleAvatar(
                  radius: 28,
                  backgroundColor: Colors.white,
                  child: Text(
                    session.name.isEmpty ? 'S' : session.name[0].toUpperCase(),
                    style: const TextStyle(
                      fontSize: 24,
                      fontWeight: FontWeight.w800,
                      color: brand,
                    ),
                  ),
                ),
                const SizedBox(height: 12),
                Text(
                  session.name,
                  style: const TextStyle(
                    color: Colors.white,
                    fontSize: 19,
                    fontWeight: FontWeight.w800,
                  ),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                ),
                Text(
                  '${session.role} \u2022 ${session.raw['email'] ?? ''}',
                  style: const TextStyle(color: Colors.white70, fontSize: 12),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                ),
              ],
            ),
          ),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.symmetric(vertical: 8),
              children: [
                ListTile(
                  leading: const Icon(Icons.home_rounded, color: brand),
                  title: const Text('Dashboard'),
                  onTap: () {
                    Navigator.pop(context);
                    goTab(0);
                  },
                ),
                ListTile(
                  leading: const Icon(
                    Icons.calendar_month_rounded,
                    color: brand,
                  ),
                  title: const Text('Calendar'),
                  onTap: () {
                    Navigator.pop(context);
                    goTab(1);
                  },
                ),
                ListTile(
                  leading: const Icon(Icons.task_alt_rounded, color: brand),
                  title: const Text('Tasks'),
                  onTap: () {
                    Navigator.pop(context);
                    goTab(2);
                  },
                ),
                const Divider(),
                for (final g in groups) ...[
                  Padding(
                    padding: const EdgeInsets.fromLTRB(20, 14, 20, 6),
                    child: Text(
                      '${g['title']}'.toUpperCase(),
                      style: const TextStyle(
                        fontSize: 11,
                        fontWeight: FontWeight.w800,
                        letterSpacing: 1.2,
                        color: Colors.black45,
                      ),
                    ),
                  ),
                  for (final item in (g['items'] as List? ?? []))
                    ListTile(
                      dense: true,
                      leading: Icon(iconFor('${item['icon']}'), color: brand),
                      title: Text('${item['name']}'),
                      trailing: const Icon(
                        Icons.chevron_right,
                        size: 18,
                        color: Colors.black26,
                      ),
                      onTap: () {
                        Navigator.pop(context);
                        openFeature(Map.from(item));
                      },
                    ),
                ],
                const Divider(),
                ListTile(
                  leading: const Icon(Icons.person_rounded, color: brand),
                  title: const Text('Profile'),
                  onTap: () {
                    Navigator.pop(context);
                    goTab(4);
                  },
                ),
                ListTile(
                  leading: const Icon(Icons.logout_rounded, color: Colors.red),
                  title: const Text('Logout'),
                  onTap: () {
                    Navigator.pop(context);
                    onLogout();
                  },
                ),
              ],
            ),
          ),
        ],
      ),
    ),
  );
}

class HomeScreen extends StatefulWidget {
  const HomeScreen({
    super.key,
    required this.session,
    required this.onLogout,
    required this.onSession,
  });
  final Session session;
  final VoidCallback onLogout;
  final ValueChanged<Session> onSession;
  @override
  State<HomeScreen> createState() => _Home2State();
}

class _Home2State extends State<HomeScreen> {
  int tab = 0;
  String query = '';
  Map<String, int> counts = {};
  bool loadingCounts = true;
  @override
  void initState() {
    super.initState();
    _counts();
  }

  Future<void> _counts() async {
    for (final key in [
      'assignments',
      'leaves',
      'serviceRequests',
      'discussions',
      'events',
      'transport',
      'materials',
      'timetable',
    ]) {
      final m = modules[key];
      if (m == null) continue;
      try {
        final d = await widget.session.api.call(
          'GET',
          '/${m['api']}List/${widget.session.schoolId}',
        );
        counts[key] = extractList(d).length;
      } catch (_) {
        counts[key] = 0;
      }
    }
    if (mounted) setState(() => loadingCounts = false);
  }

  void openModule(String key) {
    final m = modules[key];
    if (m != null)
      Navigator.push(
        context,
        MaterialPageRoute(
          builder: (_) => ModuleScreen(
            session: widget.session,
            module: (m as Map).cast<String, dynamic>(),
          ),
        ),
      );
  }

  void openFeature(Map item) {
    final m = moduleFor('${item['path']} ${item['name']}');
    Navigator.push(
      context,
      MaterialPageRoute(
        builder: (_) => m != null
            ? ModuleScreen(session: widget.session, module: m)
            : FeatureScreen(
                session: widget.session,
                item: item.cast<String, dynamic>(),
              ),
      ),
    );
  }

  Widget quick(String label, IconData icon, String key, Color c) => InkWell(
    onTap: () => openModule(key),
    borderRadius: BorderRadius.circular(16),
    child: Card(
      child: Padding(
        padding: const EdgeInsets.all(10),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            CircleAvatar(
              backgroundColor: c.withValues(alpha: .15),
              child: Icon(icon, color: c),
            ),
            const SizedBox(height: 8),
            Text(
              label,
              textAlign: TextAlign.center,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: const TextStyle(fontWeight: FontWeight.w600, fontSize: 12),
            ),
            if (counts.containsKey(key))
              Text(
                loadingCounts ? '…' : '${counts[key]}',
                style: const TextStyle(color: Colors.black54),
              ),
          ],
        ),
      ),
    ),
  );
  Widget home() {
    final groups = ((features[widget.session.role] as List?) ?? []);
    return RefreshIndicator(
      onRefresh: _counts,
      child: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Container(
            padding: const EdgeInsets.all(20),
            decoration: BoxDecoration(
              gradient: const LinearGradient(
                colors: [brand, Color(0xFF5B4DFF)],
              ),
              borderRadius: BorderRadius.circular(20),
            ),
            child: Row(
              children: [
                CircleAvatar(
                  radius: 28,
                  backgroundColor: Colors.white24,
                  child: Text(
                    widget.session.name.isEmpty
                        ? 'S'
                        : widget.session.name[0].toUpperCase(),
                    style: const TextStyle(color: Colors.white, fontSize: 22),
                  ),
                ),
                const SizedBox(width: 14),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'Hello, ${widget.session.name}',
                        style: const TextStyle(
                          color: Colors.white,
                          fontSize: 20,
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                      Text(
                        '${widget.session.role}${widget.session.guest ? ' • Guest preview' : ''}',
                        style: const TextStyle(color: Colors.white70),
                      ),
                    ],
                  ),
                ),
                const Icon(Icons.notifications, color: Colors.white),
              ],
            ),
          ),
          const SizedBox(height: 16),
          TextField(
            decoration: const InputDecoration(
              prefixIcon: Icon(Icons.search),
              hintText: 'Search attendance, fees, homework…',
            ),
            onChanged: (v) => setState(() => query = v.toLowerCase()),
          ),
          const SizedBox(height: 16),
          const Text(
            'Quick actions',
            style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
          ),
          GridView.count(
            crossAxisCount: 4,
            shrinkWrap: true,
            physics: const NeverScrollableScrollPhysics(),
            childAspectRatio: .72,
            children: [
              quick(
                'Attend.',
                Icons.event_available,
                'attendance',
                Colors.green,
              ),
              quick('Time', Icons.calendar_month, 'timetable', Colors.blue),
              quick('Homew.', Icons.book, 'assignments', Colors.orange),
              quick(
                'Fees & Services',
                Icons.payments,
                'serviceRequests',
                Colors.purple,
              ),
              quick('Notice', Icons.campaign, 'notices', Colors.red),
              quick('Transp.', Icons.directions_bus, 'transport', Colors.teal),
              quick('Library', Icons.menu_book, 'materials', Colors.brown),
              quick('Leave', Icons.event_busy, 'leaves', Colors.indigo),
            ],
          ),
          for (final g in groups) ...[
            Padding(
              padding: const EdgeInsets.fromLTRB(4, 18, 4, 8),
              child: Text(
                '${g['title']}',
                style: const TextStyle(
                  fontSize: 18,
                  fontWeight: FontWeight.bold,
                ),
              ),
            ),
            for (final item in (g['items'] as List).where(
              (i) =>
                  query.isEmpty ||
                  '${i['name']} ${i['detail']}'.toLowerCase().contains(query),
            ))
              Card(
                child: ListTile(
                  leading: CircleAvatar(
                    backgroundColor: brand.withValues(alpha: .1),
                    child: Icon(iconFor('${item['name']}'), color: brand),
                  ),
                  title: Text('${item['name']}'),
                  subtitle: Text('${item['detail']}'),
                  trailing: const Icon(Icons.chevron_right),
                  onTap: () => openFeature(item),
                ),
              ),
          ],
        ],
      ),
    );
  }

  Widget simpleList(String title, List<String> keys) => ListView(
    padding: const EdgeInsets.all(16),
    children: [
      Text(
        title,
        style: const TextStyle(fontSize: 24, fontWeight: FontWeight.bold),
      ),
      const SizedBox(height: 12),
      for (final k in keys)
        if (modules[k] != null)
          Card(
            child: ListTile(
              leading: Icon(iconFor('${modules[k]['title']}'), color: brand),
              title: Text('${modules[k]['title']}'),
              subtitle: Text('${modules[k]['subtitle'] ?? ''}'),
              trailing: const Icon(Icons.chevron_right),
              onTap: () => openModule(k),
            ),
          ),
    ],
  );
  @override
  Widget build(BuildContext context) {
    final pages = [
      home(),
      simpleList('Calendar & exams', [
        'timetable',
        'leaves',
        'assignments',
        'events',
        'discussions',
      ]),
      simpleList('Tasks', [
        'assignments',
        'leaves',
        'serviceRequests',
        'materials',
      ]),
      simpleList('More services', modules.keys.map((e) => '$e').toList()),
      ProfileScreen(
        session: widget.session,
        onLogout: widget.onLogout,
        onSession: widget.onSession,
      ),
    ];
    return Scaffold(
      drawer: appDrawer(
        context,
        widget.session,
        openFeature,
        openModule,
        (i) => setState(() => tab = i),
        widget.onLogout,
      ),
      appBar: AppBar(
        title: Text('School • ${widget.session.role}'),
        actions: [
          IconButton(
            icon: const Icon(Icons.notifications),
            onPressed: () => openModule('notices'),
          ),
        ],
      ),
      body: pages[tab],
      bottomNavigationBar: NavigationBar(
        selectedIndex: tab,
        onDestinationSelected: (i) => setState(() => tab = i),
        destinations: const [
          NavigationDestination(icon: Icon(Icons.home), label: 'Home'),
          NavigationDestination(
            icon: Icon(Icons.calendar_month),
            label: 'Calendar',
          ),
          NavigationDestination(icon: Icon(Icons.task), label: 'Tasks'),
          NavigationDestination(icon: Icon(Icons.grid_view), label: 'More'),
          NavigationDestination(icon: Icon(Icons.person), label: 'Profile'),
        ],
      ),
    );
  }
}
