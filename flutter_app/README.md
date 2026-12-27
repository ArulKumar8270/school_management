# School Management — Flutter app

Complete mobile app (Android/iOS/Web) replacing the old Expo `App/`.

- Role login: Admin / Teacher / Student / Parent (`/{Role}Login`), Admin registration (`/AdminReg`), guest preview.
- Dashboard with every inventoried function per role (see `INVENTORY.md`): Admin, Parent, Teacher and Student feature groups generated from the old Expo catalogue.
- 17 school modules with list / search / detail / create / edit / delete wired to `GET /{api}List/{schoolId}`, `POST /{api}Create`, `PUT|DELETE /{api}/{id}`.
- API explorer covering all backend routes, with method/path/JSON body tester.
- Loading, error/retry and empty states; session persisted with shared_preferences.

## Run

```bash
export PATH=$HOME/flutter/bin:$PATH
cd flutter_app
flutter pub get
flutter run -d chrome --dart-define=API_BASE_URL=https://nicknameinfo.net/SchoolManagement
# Android/iOS: flutter run --dart-define=API_BASE_URL=https://nicknameinfo.net/SchoolManagement
```

API base is configurable at build time (`--dart-define=API_BASE_URL=...`, no trailing slash needed) and at runtime in Login > API settings / Profile.
