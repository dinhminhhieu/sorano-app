# Sorano Mobile Application - API Module Specification

Tài liệu này cung cấp chi tiết đặc tả kỹ thuật toàn bộ các module API cần thiết để phát triển ứng dụng di động Sorano (dành cho lập trình viên hoặc AI bên Mobile). Nội dung được tổng hợp trực tiếp từ mã nguồn thực tế của dự án NestJS backend (`sorano-be`) và cơ sở dữ liệu Prisma.

Các component ui sẽ được sử dụng từ **react-native-paper**. Nếu không có mình có thể custom ui.

---

## 1. THÔNG TIN CHUNG VỀ API (BASE CONFIGURATION)

### 1.1. Cấu hình kết nối
* **Base URL:** `http://<domain_hoac_ip>:<port>/api/v1` (Prefix được định nghĩa bởi biến môi trường `API_PREFIX=api/v1`).
* **Swagger Documentation:** `http://<domain_hoac_ip>:<port>/api/v1/docs` (chỉ hiển thị ở môi trường non-production).
* **Định dạng dữ liệu:** `application/json` cho hầu hết các API, ngoại trừ các API upload file sử dụng `multipart/form-data`.

### 1.2. Xác thực (Authentication Header)
Tất cả các API được bảo vệ (không có decorator `@Public()`) đều yêu cầu đính kèm token xác thực JWT trong HTTP Header:
```http
Authorization: Bearer <access_token>
```

### 1.3. Cấu trúc Phân trang chung (Pagination DTO)
Đối với các endpoint danh sách trả về phân trang, dữ liệu phản hồi sẽ luôn tuân theo cấu trúc:
```json
{
  "items": [ ... ],
  "meta": {
    "totalItems": 100,
    "itemCount": 20,
    "itemsPerPage": 20,
    "totalPages": 5,
    "currentPage": 1
  }
}
```

### 1.4. Các Enum và Master Data quan trọng
Mobile Client cần khớp chính xác các giá trị Enum dưới đây từ cơ sở dữ liệu:
* **DevicePlatform:** `IOS` | `ANDROID` | `WEB`
* **AccentType (Listening):** `US` | `UK` | `AU` | `CA` | `IN` | `NZ` | `OTHER`
* **TestType:** `PLACEMENT` | `TOEIC` | `IELTS` | `TOEFL` | `CAMBRIDGE` | `CUSTOM` | `PRACTICE` | `MOCK`
* **AttemptStatus (Lượt làm bài/thi):** `IN_PROGRESS` | `SUBMITTED` | `GRADED` | `ABANDONED`
* **ProgressStatus (Tiến độ học):** `NOT_STARTED` | `IN_PROGRESS` | `COMPLETED`
* **PartOfSpeech (Từ loại từ vựng):** `noun` | `verb` | `adjective` | `adverb` | `pronoun` | `preposition` | `conjunction` | `interjection` | `idiom` | `phrasal_verb` | `prefix` | `suffix` | `other`

---

## 2. LUỒNG KHỞI TẠO & CẤU HÌNH HỆ THỐNG (APP INITIALIZATION)

Các API này phục vụ việc khởi động app, kiểm tra phiên bản bắt buộc cập nhật, hiển thị cấu hình động hoặc FAQ.

### 2.1. Kiểm tra phiên bản ứng dụng (App Version Check)
* **Endpoint:** `GET /app-versions/check` (Public)
* **Query Params:**
  * `platform` (Bắt buộc, enum `DevicePlatform`): `IOS` | `ANDROID` | `WEB`
  * `currentVersion` (Tuỳ chọn, string): Phiên bản app hiện tại dưới dạng SemVer (VD: `1.2.0`). Nếu bỏ trống, API chỉ trả về phiên bản mới nhất.
* **Response DTO (`AppVersionCheckDto`):**
  ```json
  {
    "latestVersion": "1.3.0",
    "forceUpdate": true,
    "updateUrl": "https://apps.apple.com/...",
    "features": "Sửa lỗi bảo mật và nâng cấp giao diện ôn tập",
    "hasNewVersion": true
  }
  ```

### 2.2. Lấy cấu hình hệ thống công khai (System Settings)
* **Endpoint:** `GET /system-settings/public` (Public)
* **Response DTO (`PublicSystemSettingDto[]`):** Trả về mảng các key-value động của hệ thống được phép hiển thị trên client (VD: cấu hình bật/tắt tính năng AI, link hỗ trợ, etc.).
  ```json
  [
    {
      "key": "SUPPORT_EMAIL",
      "value": "support@sorano.edu.vn",
      "description": "Email hỗ trợ học viên"
    }
  ]
  ```

### 2.3. Lấy slide hướng dẫn ban đầu (Onboarding Slides)
* **Endpoint:** `GET /onboarding` (Public)
* **Response DTO (`OnboardingSlideDto[]`):** Trả về các slide hiển thị cho người dùng mới cài app.
  ```json
  [
    {
      "id": "uuid",
      "title": "Học Tiếng Anh Thông Minh",
      "description": "Lộ trình cá nhân hóa thiết lập bằng AI giúp bạn đạt mục tiêu nhanh hơn.",
      "imageUrl": "https://cdn.sorano.edu.vn/onboarding/slide1.png",
      "order": 1
    }
  ]
  ```

### 2.4. FAQ & Trợ giúp
* **Endpoint 1:** `GET /faqs` (Public)
  * **Query Params:** `category?` (lọc theo danh mục), `search?` (tìm kiếm FAQ).
  * **Response DTO (`FaqDto[]`):**
    ```json
    [
      {
        "id": "uuid",
        "question": "Làm thế nào để kích hoạt khóa học?",
        "answer": "Bạn có thể kích hoạt bằng cách nhập mã coupon...",
        "category": "Tài khoản",
        "order": 1,
        "views": 120
      }
    ]
    ```
* **Endpoint 2 (Track FAQ View):** `POST /faqs/:id/view` (Public) - Ghi nhận 1 lượt đọc câu hỏi trợ giúp.

### 2.5. Quảng cáo & Banner
* **Endpoint 1:** `GET /banners` (Public)
  * **Query Param:** `position?` (VD: `home_top`, `popup`, `sidebar`).
  * **Response DTO (`BannerDto[]`):** Danh sách banner active kèm link chuyển hướng và hình ảnh.
* **Endpoint 2 (Track Banner View):** `POST /banners/:id/view` (Public)
* **Endpoint 3 (Track Banner Click):** `POST /banners/:id/click` (Public)

---

## 3. XÁC THỰC & QUẢN LÝ TÀI KHOẢN (AUTH & USER PROFILE)

### 3.1. Đăng ký tài khoản mới (Register)
* **Endpoint:** `POST /auth/register` (Public)
* **Request Body (`RegisterDto`):**
  ```json
  {
    "email": "user@example.com",
    "password": "Password123", // Tối thiểu 8 ký tự, ít nhất 1 chữ hoa, 1 chữ số
    "displayName": "Nguyễn Văn A"
  }
  ```
* **Response DTO (`MessageDto`):** Trả về thông báo yêu cầu xác thực OTP qua email.

### 3.2. Đăng nhập (Login)
* **Endpoint:** `POST /auth/login` (Public)
* **Request Body (`LoginDto`):**
  ```json
  {
    "email": "user@example.com",
    "password": "Password123"
  }
  ```
* **Response DTO (`AuthTokensDto`):**
  ```json
  {
    "accessToken": "eyJhbG...",
    "refreshToken": "eyJhbG...",
    "expiresIn": 900,
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "displayName": "Nguyễn Văn A",
      "role": "USER",
      "avatarUrl": null
    }
  }
  ```

### 3.3. Làm mới token (Refresh Token)
* **Endpoint:** `POST /auth/refresh` (Public)
* **Request Body:** `{ "refreshToken": "string" }`
* **Response DTO:** Trả về `AuthTokensDto` mới.

### 3.4. Đăng xuất (Logout)
* **Endpoint:** `POST /auth/logout` (Public)
* **Request Body:** `{ "refreshToken": "string" }`

### 3.5. Xác thực OTP kích hoạt email
* **Endpoint 1 (Verify OTP):** `POST /auth/verify-otp` (Public)
  * **Request Body:** `{ "email": "user@example.com", "code": "123456" }`
  * **Response DTO:** `{ "message": "...", "emailVerified": true }`
* **Endpoint 2 (Resend OTP):** `POST /auth/resend-otp` (Public)
  * **Request Body:** `{ "email": "user@example.com" }`

### 3.6. Xem & cập nhật thông tin cá nhân (Profile)
* **Endpoint 1 (Get profile):** `GET /users/me` (Yêu cầu login)
  * **Response:** Trả về đối tượng `User` hiện tại từ Database.
* **Endpoint 2 (Update profile):** `PATCH /users/me` (Yêu cầu login)
  * **Request Body (`UpdateProfileDto`):**
    ```json
    {
      "displayName": "Tên mới",
      "avatarUrl": "https://image-url..."
    }
    ```

### 3.7. Đăng ký Token thông báo đẩy (Push Devices)
Khi người dùng cấp quyền thông báo trên điện thoại (FCM / APNs), Client cần gọi API này để lưu cấu hình đẩy tin.
* **Endpoint:** `POST /devices/register` (Yêu cầu login)
* **Request Body (`RegisterDeviceDto`):**
  ```json
  {
    "token": "fcm_or_apns_token_string...",
    "platform": "IOS", // "IOS" | "ANDROID" | "WEB"
    "deviceId": "unique-hardware-id-optional",
    "deviceName": "iPhone 15 Pro",
    "appVersion": "1.2.3",
    "osVersion": "iOS 17.5"
  }
  ```

---

## 4. LỘ TRÌNH HỌC CHÍNH (CORE LEARNING PATH)

Cấu trúc học tập trong Sorano sắp xếp theo thứ tự: `Course (Khóa học) → Unit (Chương học) → Lesson (Bài học)`.

```mermaid
graph TD
    Course[Course - Khóa học] --> Unit1[Unit 1]
    Course --> Unit2[Unit 2]
    Unit1 --> Lesson1[Lesson 1 - Video/Lý thuyết/Bài tập]
    Unit1 --> Lesson2[Lesson 2]
    Lesson1 --> Progress[Lesson Progress - Start / Update Position / Complete]
```

### 4.1. Tra cứu Master Data (Lọc khóa học)
Các API này trả về danh mục để cấu hình các bộ lọc phía Mobile:
* `GET /levels`: Danh sách level đang hoạt động (VD: CEFR A1, A2, B1, B2, C1, C2).
* `GET /topics`: Danh sách các chủ đề (VD: Kinh doanh, Du lịch, Công nghệ).
* `GET /skills`: Danh sách kỹ năng (VD: Nghe, Nói, Đọc, Viết).
* `GET /lesson-types`: Danh sách loại bài học.
* `GET /difficulties`: Danh sách độ khó.

### 4.2. Khám phá khóa học (Courses)
* **Endpoint 1 (Danh sách khóa học):** `GET /courses` (Yêu cầu login)
  * **Query Params:** `page?`, `limit?`, `levelId?`, `topicId?`, `skillId?`, `search?`
  * **Response:** Danh sách khóa học có phân trang (chứa metadata cơ bản như `rating`, `totalUnits`, `totalLessons`).
* **Endpoint 2 (Chi tiết khóa học):** `GET /courses/:id` (Yêu cầu login)
  * **Response:** Chi tiết khóa học kèm danh sách các chương học (`units`) và bài học (`lessons`) thuộc khóa học đó để vẽ sơ đồ học tập.

### 4.3. Đăng ký & Trạng thái Khóa học (Enrollments)
* **Endpoint 1 (Đăng ký học):** `POST /enrollments/:courseId` (Yêu cầu login)
  * Đăng ký người dùng vào khóa học cụ thể.
* **Endpoint 2 (Khóa học của tôi):** `GET /enrollments/me` (Yêu cầu login)
  * Trả về danh sách các khóa học người dùng đã đăng ký học cùng phần trăm tiến độ hoàn thành.
* **Endpoint 3 (Kiểm tra trạng thái):** `GET /enrollments/:courseId/status` (Yêu cầu login)
  * Trả về trạng thái đăng ký của user đối với khóa học này.

### 4.4. Chi tiết bài học & Tiến độ (Lessons & Progress)
* **Endpoint 1 (Chi tiết bài học):** `GET /lessons/:id` (Yêu cầu login)
  * Trả về chi tiết bài học: tiêu đề, loại bài học, thời lượng, URL video bài giảng (nếu có), nội dung bài học (hỗ trợ markdown) và danh mục tài nguyên đính kèm (`lessonResources` chứa PDF, audio,...).
* **Endpoint 2 (Bắt đầu học):** `POST /lesson-progress/:lessonId/start` (Yêu cầu login)
  * Báo cho hệ thống user bắt đầu bài học. Trả về `GrammarProgressDto` hay trạng thái tiến độ hiện tại.
* **Endpoint 3 (Lưu vị trí học video/thời gian):** `PATCH /lesson-progress/:lessonId/position` (Yêu cầu login)
  * **Request Body:**
    ```json
    {
      "lastPositionInSeconds": 125, // giây hiện tại của video bài học (nếu là bài học video)
      "durationSeconds": 30         // số giây đã học thêm trong phiên này
    }
    ```
* **Endpoint 4 (Hoàn thành bài học):** `POST /lesson-progress/:lessonId/complete` (Yêu cầu login)
  * Đánh dấu hoàn thành bài học. Hệ thống sẽ:
    1. Đánh dấu trạng thái `COMPLETED`.
    2. Cộng điểm kinh nghiệm XP (`xpReward`) cho người dùng.
    3. Cập nhật chuỗi ngày học liên tục (Streak).

---

## 5. HỌC NGỮ PHÁP (GRAMMAR MODULE)

Chức năng học ngữ pháp độc lập với các khóa học chính, được gom theo danh mục chủ đề ngữ pháp.

### 5.1. Danh mục & Bài học Ngữ pháp
* **Endpoint 1 (Danh sách danh mục):** `GET /grammar-categories`
* **Endpoint 2 (Chi tiết danh mục theo slug):** `GET /grammar-categories/slug/:slug`
* **Endpoint 3 (Danh sách bài học ngữ pháp):** `GET /grammar-lessons`
  * **Query Params:** `categoryId?`, `levelId?`
* **Endpoint 4 (Chi tiết bài học theo slug):** `GET /grammar-lessons/slug/:slug`
* **Endpoint 5 (Chi tiết bài học theo ID):** `GET /grammar-lessons/:id`

### 5.2. Tiến độ ngữ pháp (Grammar Progress)
* **Endpoint 1 (Xem các bài đã/đang học):** `GET /grammar-progress`
  * **Query Params:** `status?` (`NOT_STARTED` | `IN_PROGRESS` | `COMPLETED`)
* **Endpoint 2 (Xem tiến độ bài cụ thể):** `GET /grammar-progress/:lessonId`
* **Endpoint 3 (Bắt đầu học ngữ pháp):** `POST /grammar-progress/:lessonId/start`
* **Endpoint 4 (Hoàn thành học ngữ pháp):** `POST /grammar-progress/:lessonId/complete`
  * **Request Body (`CompleteGrammarProgressDto`):**
    ```json
    {
      "timeSpent": 240 // số giây làm bài/đọc lý thuyết
    }
    ```
  * Trả về điểm XP nhận được và cập nhật trạng thái học.

---

## 6. HỌC TỪ VỰNG & TRA CỨU TỪ ĐIỂN (VOCABULARY MODULE)

### 6.1. Tra cứu & Tìm kiếm từ vựng
* **Endpoint 1 (Danh sách từ vựng):** `GET /vocabularies` (Yêu cầu login)
  * **Query Params:** `page?` (mặc định 1), `limit?` (mặc định 20), `topicId?` (lọc theo chủ đề), `cefrLevel?` (lọc theo CEFR `A1`..`C2`), `search?` (tìm kiếm theo từ hoặc nghĩa tiếng Việt).
  * *Lưu ý:* API danh sách này được thiết kế tối giản, **KHÔNG** trả về danh sách nghĩa (`meanings`) và định nghĩa (`definitions`) để giảm tải.
* **Endpoint 2 (Chi tiết từ vựng):** `GET /vocabularies/:id` (Yêu cầu login)
  * Trả về đầy đủ cấu trúc chi tiết: `Vocabulary → Meanings (Phần loại từ, từ đồng/trái nghĩa) → Definitions (Định nghĩa, ví dụ mẫu và âm thanh ví dụ)`.

```mermaid
classDiagram
    class Vocabulary {
        String id
        String word
        String phonetic
        String imageUrl
        String audioUrlUs
        String audioUrlUk
        String cefrLevel
    }
    class Meaning {
        String id
        PartOfSpeech partOfSpeech
        String[] synonyms
        String[] antonyms
    }
    class Definition {
        String id
        String definition
        String translation
        String example
        String exampleTranslation
        String exampleAudioUrl
    }
    Vocabulary --> Meaning : has many
    Meaning --> Definition : has many
```

> [!WARNING]
> **Về Spaced Repetition (SRS) & Flashcards:**
> Mặc dù các bảng dữ liệu `UserVocabulary` (quản lý lịch ôn tập SRS), `FlashcardDeck` và `FlashcardCard` đã được thiết kế sẵn trong Database Prisma Schema, nhưng **hiện tại backend chưa phát triển các API Controller/Service cho Client** để thao tác với Flashcard và SRS.
>
> **Khuyến nghị cho Mobile:** Phía Client có thể tạm thời xây dựng dữ liệu mock lưu trữ local (SQLite/WatermelonDB/Realm) mô phỏng thuật toán SuperMemo-2 (SM2) để ôn tập flashcard, trước khi tích hợp API đồng bộ từ backend trong tương lai.

---

## 7. BÀI TẬP RÈN LUYỆN (EXERCISE LIFE-CYCLE)

Bài tập rèn luyện xuất hiện trong các bài học của khóa học, bài học ngữ pháp, hoặc bài rèn luyện kỹ năng độc lập.

### 7.1. Định dạng câu hỏi (Question Polymorphic Schema)
Phản hồi danh sách câu hỏi trong bài tập hoặc bài thi trả về dạng đa hình, Client cần phân loại dựa vào thuộc tính `Question.type` để hiển thị UI phù hợp:
* **MCQ:** Trắc nghiệm chọn 1 đáp án đúng trong danh sách `options`.
* **MULTIPLE_SELECT:** Trắc nghiệm chọn nhiều đáp án đúng.
* **TRUE_FALSE:** Trả lời Đúng hoặc Sai.
* **FILL_BLANK:** Điền từ vào chỗ trống trong đoạn văn.
* **SHORT_ANSWER:** Trả lời ngắn bằng nhập text.
* **WORD_ARRANGEMENT:** Kéo thả/sắp xếp các từ thành câu hoàn chỉnh.
* **MATCHING:** Nối các cặp từ/câu ở 2 cột.
* **DRAG_DROP:** Kéo thả các từ vào các vùng trống được định vị trước.
* **SPEAKING_REPEAT / SPEAKING_FREE / PRONUNCIATION:** Câu hỏi nói/phát âm cần thu âm.
* **ESSAY:** Viết luận ngắn hoặc bài viết dài.

### 7.2. Luồng thực hiện bài tập (Exercise Attempt State Machine)
```mermaid
stateDiagram-v2
    [*] --> StartAttempt : POST /exercise-attempts/start
    note right of StartAttempt: Nhận danh sách câu hỏi\n(đáp án đúng đã bị ẩn)
    
    StartAttempt --> Playing : User làm bài trên giao diện
    Playing --> SubmitAttempt : POST /exercise-attempts/:id/submit
    note right of SubmitAttempt: Payload chứa đáp án user\nChấm điểm tự động các câu trắc nghiệm
    
    SubmitAttempt --> Completed : GET /exercise-attempts/:id
    note right of Completed: Mở khóa đáp án đúng,\ngiải thích chi tiết
```

* **Bước 1: Bắt đầu làm bài**
  * **Endpoint:** `POST /exercise-attempts/start` (Yêu cầu login)
  * **Request Body:** `{ "exerciseId": "uuid" }`
  * **Response DTO (`ExercisePlayDto`):** Trả về ID của lượt làm (`attemptId`) cùng danh sách các câu hỏi của bài tập. Các trường chứa đáp án đúng hoặc giải thích sẽ bị backend gỡ bỏ để chống gian lận.

* **Bước 2: Nộp bài làm**
  * **Endpoint:** `POST /exercise-attempts/:id/submit` (Yêu cầu login)
  * **Request Body (`SubmitExerciseAttemptDto`):**
    ```json
    {
      "timeSpent": 120, // tổng số giây làm bài tập
      "answers": [
        {
          "questionId": "uuid-câu-hỏi-1",
          "selectedOptionIds": ["uuid-option-được-chọn"], // Dùng cho MCQ, MULTIPLE_SELECT, TRUE_FALSE
          "answerText": "nhập text",                   // Dùng cho FILL_BLANK, SHORT_ANSWER
          "metadata": {},                               // Metadata cấu trúc cho MATCHING / DRAG_DROP
          "timeSpent": 15                               // Số giây dành riêng cho câu hỏi này
        }
      ]
    }
    ```
  * **Response DTO (`ExerciseAttemptResultDto`):** Kết quả chấm điểm tự động tức thì cho các câu hỏi khách quan (trắc nghiệm, điền khuyết...). Trả về tỷ lệ làm đúng, số câu đúng và trạng thái `GRADED`.

* **Bước 3: Xem lại lịch sử & đáp án giải thích**
  * **Endpoint 1 (Lịch sử làm bài):** `GET /exercise-attempts`
    * **Query Params:** `exerciseId?`, `status?` (lọc theo bài tập hoặc trạng thái).
  * **Endpoint 2 (Chi tiết đáp án đúng):** `GET /exercise-attempts/:id`
    * Trả về kết quả kèm **đáp án đúng** và phần **giải thích chi tiết** (`explanation`) cho từng câu để hiển thị chế độ sửa sai.

---

## 8. THI THỬ & ĐÁNH GIÁ NĂNG LỰC (TEST & EXAM LIFE-CYCLE)

Áp dụng cho các bài thi chính thức (IELTS, TOEIC, Placement Test đầu vào). Điểm cốt lõi là sự kết hợp giữa **Tự động chấm (Auto-Grading)** cho trắc nghiệm và **Chấm thủ công/AI theo tiêu chí (Rubric-based Grading)** cho Speaking/Writing.

### 8.1. Luồng trạng thái Bài thi (Test Attempt State Machine)
```mermaid
stateDiagram-v2
    [*] --> IN_PROGRESS : POST /test-attempts/start
    note right of IN_PROGRESS: Trả về câu hỏi ẩn đáp án\nSet expiresAt = now + duration

    IN_PROGRESS --> SUBMITTED : POST /test-attempts/:id/submit
    note right of SUBMITTED: Có câu tự luận tự động tạo\nAudio/Writing Submission chờ chấm

    IN_PROGRESS --> GRADED : Nộp bài chỉ có trắc nghiệm
    note right of GRADED: Chấm điểm tự động tức thì\nQuy đổi thang điểm TOEIC/IELTS

    SUBMITTED --> GRADED : Lazy Finalize (khi gọi GET /test-attempts/:id)
    note right of GRADED: Khi tất cả bài Nói/Viết đã có\nGradingSession primary được chấm
```

### 8.2. Các bước tích hợp API thi thử
* **Bước 1: Bắt đầu làm bài thi**
  * **Endpoint:** `POST /test-attempts/start` (Yêu cầu login)
  * **Request Body:** `{ "testId": "uuid" }`
  * **Response DTO (`TestPlayDto`):** Trả về chi tiết bài thi, các phần thi (`sections`), danh sách câu hỏi đã được ẩn đáp án và thời gian làm bài tối đa. Hệ thống ghi nhận trạng thái `IN_PROGRESS` và tính giờ đếm ngược.

* **Bước 2: Gửi bài thi**
  * **Endpoint:** `POST /test-attempts/:id/submit` (Yêu cầu login)
  * **Request Body (`SubmitTestAttemptDto`):**
    ```json
    {
      "timeSpent": 3600, // tổng số giây thực tế làm bài
      "answers": [
        {
          "questionId": "uuid-câu-trắc-nghiệm",
          "selectedOptionIds": ["uuid-option"],
          "timeSpent": 30
        },
        {
          "questionId": "uuid-câu-tự-luận-essay",
          "answerText": "Nội dung bài luận essay do học viên viết...",
          "timeSpent": 1200
        },
        {
          "questionId": "uuid-câu-speaking-phát-âm",
          "audioUrl": "https://res.cloudinary.com/sorano/speaking/abc.mp3", // Link file âm thanh đã tải lên Cloudinary
          "duration": 45, // Độ dài file ghi âm (giây)
          "transcript": "nội dung học viên nói (nếu có công cụ speech-to-text nhận diện trước)",
          "timeSpent": 60
        }
      ]
    }
    ```
  * **Cơ chế xử lý tại Backend:**
    1. **Khách quan (Auto conversion):** Backend tự động chấm và quy đổi điểm ngay dựa trên bảng quy đổi điểm (`SectionConversionTable`). Trả về kết quả thang điểm quy chuẩn (Ví dụ: Listening TOEIC 450/495, IELTS Band 7.0).
    2. **Chủ quan (Rubric-based):** Đối với câu Essay và Speaking, backend tự động tạo các bản ghi `WritingSubmission` và `AudioSubmission` tương ứng gắn kết với `testAttemptId` và đặt trạng thái bài thi là `SUBMITTED`.

* **Bước 3: Xem kết quả thi (Cơ chế Lazy Finalize)**
  * **Endpoint:** `GET /test-attempts/:id` (Yêu cầu login)
  * **Cơ chế Lazy Finalize:** Khi Client gọi API xem chi tiết bài thi này, nếu bài thi đang ở trạng thái `SUBMITTED`, backend sẽ kiểm tra xem tất cả các bài Nói/Viết tự luận đính kèm đã được chấm điểm chưa (có `GradingSession` mà `isPrimary = true`).
    * Nếu **đã chấm xong**: Backend tự động cập nhật trạng thái bài thi thành `GRADED`, thực hiện tính toán điểm tổng hợp (Overall Score) dựa trên quy tắc cấu hình (`SUM` cho TOEIC, `AVG_ROUND_IELTS` cho IELTS, hoặc `CEFR_FROM_RAW` cho bài thi xếp lớp Placement Test) và trả về kết quả cuối cùng cho Client hiển thị.
    * Nếu **chưa chấm xong**: Trả về trạng thái `SUBMITTED` kèm điểm của các phần trắc nghiệm đã có.

---

## 9. RÈN LUYỆN 4 KỸ NĂNG & GỬI BÀI TỰ LUẬN (4 SKILLS MODULE)

Dành cho các bài luyện tập kỹ năng đơn lẻ, không nằm trong bài thi tổng hợp.

### 9.1. Lấy dữ liệu nội dung luyện tập
* **Đọc hiểu (Reading Passage):** `GET /reading-passages` (lọc theo `levelId`, `topicId`).
* **Nghe hiểu (Listening Track):** `GET /listening-tracks` (lọc theo `levelId`, `topicId`, `accent`).
* **Nói (Speaking Prompt):** `GET /speaking-prompts` (lọc theo độ khó `difficultyId`).
* **Viết (Writing Prompt):** `GET /writing-prompts` (lọc theo thể loại `type`, độ khó `difficultyId`).

### 9.2. Nộp bài ghi âm Nói đơn lẻ (Audio Submission)
* **Endpoint 1 (Nộp bài):** `POST /audio-submissions` (Yêu cầu login)
  * **Request Body (`CreateAudioSubmissionDto`):**
    ```json
    {
      "speakingPromptId": "uuid-nếu-luyện-tập-lẻ", // Hoặc "questionId" nếu nằm trong bài thi
      "audioUrl": "https://cdn.sorano.edu.vn/audio/...",
      "duration": 35,
      "transcript": "Học viên nói..."
    }
    ```
* **Endpoint 2 (Lịch sử bài nói của tôi):** `GET /audio-submissions/me` (Phân trang)
* **Endpoint 3 (Chi tiết bài nộp Nói):** `GET /audio-submissions/:id`

### 9.3. Nộp bài viết đơn lẻ (Writing Submission)
* **Endpoint 1 (Nộp bài):** `POST /writing-submissions` (Yêu cầu login)
  * **Request Body (`CreateWritingSubmissionDto`):**
    ```json
    {
      "promptId": "uuid-nếu-luyện-lẻ", // Hoặc "questionId" nếu nằm trong bài thi
      "content": "Nội dung bài viết...",
      "isDraft": false,
      "timeSpent": 600
    }
    ```
* **Endpoint 2 (Lịch sử bài viết của tôi):** `GET /writing-submissions/me`
* **Endpoint 3 (Chi tiết bài nộp Viết):** `GET /writing-submissions/:id`

### 9.4. Xem kết quả chấm điểm chi tiết (Grading Sessions)
Khi bài tự luận được chấm (bởi giáo viên hoặc AI), kết quả chấm sẽ được lưu thành một phiên chấm điểm (`GradingSession`).
* **Endpoint:** `GET /grading-sessions/:id` (Yêu cầu login)
* **Response DTO (`GradingSessionDto`):**
  ```json
  {
    "id": "uuid",
    "graderType": "AI", // "AI" | "TEACHER"
    "overallScore": 8.0,
    "generalFeedback": "Bài viết tốt, sử dụng cấu trúc ngữ pháp phong phú.",
    "correctionsJson": { // Các điểm sửa lỗi chính tả/ngữ pháp chi tiết trong bài
      "originalText": "...",
      "corrections": [
        { "start": 10, "end": 15, "error": "thinked", "suggestion": "thought", "reason": "Irregular verb" }
      ]
    },
    "criterionScores": [ // Điểm theo từng tiêu chí chấm thi (Vocabulary, Grammar, Fluency, Pronunciation...)
      {
        "criterionName": "Vocabulary",
        "score": 8.0,
        "feedback": "Từ vựng đa dạng, học thuật tốt."
      }
    ]
  }
  ```

---

## 10. THÔNG BÁO VÀ BẢN TIN HỆ THỐNG (NOTIFICATIONS & ANNOUNCEMENTS)

### 10.1. Bản tin hệ thống (Announcements)
Bản tin phát sóng chung của hệ thống được pin lên đầu bảng tin, có kiểm soát trạng thái đã đọc của từng tài khoản.
* **Endpoint 1 (Danh sách bản tin):** `GET /announcements` (Yêu cầu login)
  * Trả về danh sách bản tin của người dùng kèm cờ `isRead` để hiển thị chấm đỏ chưa đọc.
* **Endpoint 2 (Đếm bản tin chưa đọc):** `GET /announcements/unread-count`
* **Endpoint 3 (Xem chi tiết bản tin):** `GET /announcements/:id`
* **Endpoint 4 (Đánh dấu đã đọc):** `PATCH /announcements/:id/read`

### 10.2. Hộp thư thông báo cá nhân (Notifications Feed)
* **Endpoint 1 (Danh sách thông báo):** `GET /notifications` (Yêu cầu login)
  * **Query Params:** `page?`, `limit?`, `isRead?` (lọc thông báo chưa đọc).
* **Endpoint 2 (Số lượng thông báo chưa đọc):** `GET /notifications/unread-count`
* **Endpoint 3 (Đọc tất cả thông báo):** `PATCH /notifications/read-all`
* **Endpoint 4 (Đọc thông báo cụ thể):** `PATCH /notifications/:id/read`

### 10.3. Cài đặt tùy chỉnh nhận thông báo (Notification Settings)
Cho phép người dùng cấu hình loại thông báo muốn nhận và đặt khung giờ tắt tiếng (Quiet Hours).
* **Endpoint 1 (Lấy cấu hình hiện tại):** `GET /notification-settings` (Tự động khởi tạo cấu hình mặc định nếu người dùng chưa từng thiết lập).
* **Endpoint 2 (Cập nhật cấu hình):** `PATCH /notification-settings` (Yêu cầu login)
  * **Request Body (`UpdateNotificationSettingDto`):**
    ```json
    {
      "pushEnabled": true,
      "emailEnabled": false,
      "reminderEnabled": true,
      "reminderTime": "20:00", // Định dạng HH:MM gửi nhắc nhở học hàng ngày
      "streakAlert": true,
      "achievementAlert": true,
      "quietHoursStart": "22:00", // Giờ bắt đầu không làm phiền
      "quietHoursEnd": "07:00"    // Giờ kết thúc không làm phiền
    }
    ```

---

## 11. GAMIFICATION & SOCIAL (TRẠNG THÁI PHÁT TRIỂN & KHUYẾN NGHỊ)

Các thành phần xã hội và cơ chế trò chơi hóa (Gamification) giúp duy trì tương tác cao của người học trên ứng dụng.

| Tên Module | DB Tables (Prisma) | Trạng thái API Backend hiện tại | Giải pháp triển khai phía Mobile |
| :--- | :--- | :--- | :--- |
| **Gamification** | `UserStats`, `XPTransaction`, `CoinTransaction`, `StreakLog`, `StudySession` | **Chưa triển khai API Client** (Có service cộng XP nội bộ khi complete bài học/ngữ pháp). | **1.** Đọc XP/Level tạm thời thông qua API `GET /users/me` nếu backend cập nhật thông tin UserStats lồng ghép vào.<br>**2.** Tự quản lý và đếm thời gian phiên học (`StudySession`) local và đồng bộ sau. |
| **Thành tựu (Achievements)** | `Achievement`, `UserAchievement` | **Chưa có API** | Mock danh sách huy hiệu và điều kiện đạt được trên Mobile UI để chờ API backend. |
| **Mở khóa bài học bằng Coins** | `TestUnlock` | **Chưa có API client mua/mở khóa** (Mới có service admin cấp quyền mở khóa). | Thiết kế màn hình "Cửa hàng" hoặc popup dùng tiền (Coins) để mở khóa bài thi, nhưng tạm thời ẩn nút bấm mua hoặc gọi API mock cho đến khi backend bổ sung. |
| **Cộng đồng (Social Forums)** | `Post`, `Comment`, `Reaction`, `Follow` | **Chưa triển khai** | Mock giao diện Bảng tin (Feed), bình luận bài học hoặc nút Like dưới dạng local-only để đảm bảo trải nghiệm người dùng, thiết lập API sau. |

---

## 12. LUỒNG TỔNG HỢP PHỐI HỢP TRÊN CLIENT (MOBILE UX FLOW CHART)

Sơ đồ dưới đây hướng dẫn Mobile Client cách phối hợp các API khi thực hiện một buổi học tập thông thường:

```mermaid
sequenceDiagram
    autonumber
    actor User as Người dùng Mobile
    participant App as Mobile App Client
    participant API as Sorano API Backend
    participant Storage as Cloudinary / Media API

    User->>App: Mở ứng dụng
    App->>API: GET /app-versions/check
    API-->>App: Trả về thông tin cập nhật (Force Update check)
    App->>API: GET /system-settings/public & /banners
    API-->>App: Tải cấu hình & banner trang chủ
    User->>App: Chọn Khóa học -> Bắt đầu bài học
    App->>API: POST /lesson-progress/:lessonId/start
    API-->>App: Khởi tạo tiến trình học
    User->>App: Học và làm bài tập tích hợp
    App->>API: POST /exercise-attempts/start
    API-->>App: Danh sách câu hỏi (đáp án ẩn)
    User->>App: Ghi âm câu trả lời Speaking
    App->>Storage: Upload file .mp3 / .wav (Multipart)
    Storage-->>App: Trả về URL file âm thanh công khai
    App->>API: POST /exercise-attempts/:id/submit (Kèm audioUrl)
    API-->>App: Chấm điểm tự động các câu trắc nghiệm
    User->>App: Hoàn thành toàn bộ bài học
    App->>API: POST /lesson-progress/:lessonId/complete
    API-->>App: Trả về XP được cộng & Cập nhật chuỗi Streak ngày học
    App->>User: Hiển thị màn hình chúc mừng (XP + Streak bay lên)
```

Tài liệu này đóng vai trò là kim chỉ nam giúp việc thiết lập giao tiếp mạng trên ứng dụng di động Sorano được nhanh chóng và chính xác với cấu trúc thiết kế của backend.
