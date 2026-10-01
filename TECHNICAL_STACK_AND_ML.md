# UniPillar Technical Stack and Recommendation Algorithms

## 1. Project Overview

UniPillar is a college counselling and admission guidance platform for JEE aspirants. It combines a web application, a REST API, PostgreSQL data storage, and Python-based eligibility and recommendation engines.

The platform currently supports:

- User registration, OTP verification, login, and password recovery
- JWT-based authentication
- Student profile and JEE rank storage
- JoSAA and CSAB allocation history
- College and branch seat-matrix search
- College-fee lookup and fee calculation
- Admission prediction using predicted closing ranks
- Personalized college and branch preference generation
- Recommendation PDF export
- Razorpay premium payments

## 2. High-Level Architecture

```text
+---------------------------+
| Next.js frontend          |
| React pages and forms     |
+-------------+-------------+
              |
              | Axios REST requests
              | JWT Bearer token
              v
+---------------------------+
| NestJS backend API        |
| Controllers and services  |
+------+----------+---------+
       |          |
       |          +--------------------+
       |                               |
       v                               v
+-------------+              +----------------------+
| PostgreSQL  |              | Python engines       |
| Prisma ORM  |              | pandas and NumPy    |
+-------------+              +----------------------+
       |
       +--> users, profiles, fees, seats, cutoffs,
            recommendations, allocations, payments
```

### Main request flow

1. A user submits data through a Next.js page.
2. The frontend API client sends an Axios request to the NestJS server.
3. The backend validates and processes the request.
4. Prisma reads or writes PostgreSQL data.
5. Prediction and recommendation requests start a Python process when required.
6. JSON is passed to Python through standard input.
7. Python returns JSON through standard output.
8. NestJS returns the result to the frontend and persists recommendation history where applicable.

## 3. Technology Stack

### 3.1 Frontend

| Technology | Version or role | Usage |
| --- | --- | --- |
| Next.js | 16.2.6 | React framework and App Router |
| React | 19.2.4 | Component-based user interface |
| TypeScript | ^5 | Static typing for frontend code |
| Tailwind CSS | 4 | Utility-first styling through PostCSS |
| Axios | ^1.16.1 | HTTP client for backend requests |
| React Hook Form | ^7.76.0 | Form state and submission handling |
| Zod | ^4.4.3 | Runtime/schema validation through resolver integration |
| Zustand | ^5.0.13 | Authentication and profile state management |
| TanStack React Query | ^5.100.11 | Server-state and request management support |
| Lucide React | ^1.16.0 | Interface icons |
| js-cookie | ^3.0.7 | Browser cookie support |
| Netlify Next.js plugin | ^5.15.11 | Netlify deployment integration |

The frontend uses the Next.js App Router pages under `unipillar_frontend/src/app/`, including authentication, profile, predictor, preferences, fees, seat matrix, premium, and mentor-insights screens.

### 3.2 Backend

| Technology | Version or role | Usage |
| --- | --- | --- |
| Node.js | Runtime | Executes the NestJS API |
| NestJS | 11 | Modular REST API framework |
| TypeScript | ^5.9.3 | Backend language |
| Express adapter | NestJS platform package | HTTP server integration |
| Prisma | 6.19.3 | ORM and database client generation |
| PostgreSQL | Database provider | Persistent application data |
| Passport and passport-jwt | Authentication | JWT request authentication |
| `@nestjs/jwt` | JWT support | Token creation and verification |
| bcrypt | Password/OTP hashing | Secure credential and OTP hashing |
| `class-validator` | DTO validation support | Request validation structures |
| `class-transformer` | DTO transformation | Input transformation support |
| `@nestjs/throttler` | Rate limiting | Global and endpoint-specific throttling |
| Nodemailer | Email delivery | Signup and password-reset email OTPs |
| Razorpay SDK | Payments | Premium order creation and verification |
| PDFKit | PDF generation | Recommendation-list PDF downloads |
| RxJS | NestJS support | Reactive utilities used by the framework |

### 3.3 Python/data layer

| Technology | Usage |
| --- | --- |
| Python 3 | Executes prediction and ranking scripts |
| pandas | DataFrame construction, filtering, sorting, grouping, and JSON conversion |
| NumPy | Numerical/data-processing dependency used by the Python layer |
| JSON over stdin/stdout | Communication protocol between NestJS and Python |
| CSV datasets | Source and imported admission, fee, and cutoff data |

The Python dependencies are declared in `unipillar_backend/python/requirements.txt` and currently contain `pandas` and `numpy`.

### 3.4 Testing and developer tooling

- Jest and `@nestjs/testing` for backend unit tests
- Supertest for HTTP/e2e testing
- `ts-jest` for TypeScript test execution
- ESLint and Prettier for code quality and formatting
- Prisma migrations and seed/import scripts for database setup
- Next.js build and ESLint commands for frontend validation

## 4. Data Model and Storage

The Prisma schema uses PostgreSQL and contains the following main entities:

| Model | Purpose |
| --- | --- |
| `User` | Account, password hash, premium state, and relationships |
| `UserProfile` | Category, gender, PwD status, home state, and JEE ranks |
| `PendingSignup` | Temporary signup data and OTP expiry |
| `JosaaAllocation` | Saved JoSAA allocation records |
| `CsabAllocation` | Saved CSAB allocation records |
| `SeatRecord` | Historical seat-matrix opening/closing ranks |
| `CollegeFeeV2` | College fee components and totals |
| `CutoffPrediction` | Predicted 2026 closing ranks plus institute/branch metadata |
| `PreferenceProfile` | User preferences and scoring weights |
| `GeneratedList` | Generated recommendation results |
| `RecommendationHistory` | History and PDF reference for generated lists |
| `Payment` | Razorpay order, payment, plan, and status information |

The cutoff model stores the features used by the algorithms:

- Institute name and type
- Branch shortcut and degree type
- Quota
- Seat category/type
- Gender eligibility
- College state
- Predicted 2026 closing rank
- Global prestige index
- Global branch popularity

## 5. Machine Learning Status

### Important clarification

The current repository does **not** contain a trained machine-learning model. There is no implementation using scikit-learn, TensorFlow, PyTorch, XGBoost, LightGBM, Keras, or an external hosted AI model.

The prediction layer is a **deterministic, rule-based scoring and filtering engine**. It uses predicted cutoff values already stored in the database and applies domain rules and mathematical scoring formulas to produce results.

This is still a data-driven recommendation system, but it should not be described as supervised machine learning unless a future version adds model training, feature fitting, evaluation data, and persisted model artifacts.

### What is used instead of a trained ML model?

1. Historical and predicted admission datasets
2. Rule-based eligibility filtering
3. Rank-to-cutoff probability bands
4. Weighted multi-factor ranking
5. Exponential preference decay
6. Geographic proximity multipliers
7. Normalized prestige scoring
8. Deterministic admission classifications

## 6. JoSAA Admission Prediction Engine

Implementation: `unipillar_backend/python/josaa_predictor.py`

The NestJS `PredictorService` loads all `CutoffPrediction` rows from PostgreSQL, maps database field names to the Python input schema, and invokes the script. The Python process receives one JSON payload through stdin.

### 6.1 Input features

The user payload contains:

- User rank
- Category
- Gender
- Home state
- Exam type: JEE Main or JEE Advanced
- Target branch
- Target college

The dataset contains institute, branch, quota, category, gender, state, predicted cutoff, prestige, and popularity fields.

### 6.2 Exam and institute filtering

The engine applies the following high-level rule:

- JEE Advanced requests are limited to IIT records.
- Other requests are limited to NIT, IIIT, and GFTI records.

### 6.3 Quota filtering

For non-JEE Advanced requests:

- `HS` records are accepted when the college state equals the user's home state.
- `OS` records are accepted when the college state differs from the user's home state.
- `AI` records are accepted for all states.

### 6.4 Gender filtering

- Female users can be matched with gender-neutral and female-only records.
- Male and gender-neutral profiles are matched with gender-neutral records only.
- Female-only records are never returned to non-female profiles.

### 6.5 Category normalization

The engine normalizes common category aliases, including:

- Open/general/gen
- EWS/gen-EWS
- OBC/OBC-NCL
- PwD variants of the above categories

This allows different frontend labels to map to the category values stored in the cutoff dataset.

### 6.6 Probability bands

For each eligible record, the engine compares the user's rank with the predicted closing rank.

The current deterministic mapping is:

| Rank condition | Displayed probability |
| --- | ---: |
| User rank <= 70% of closing rank | 99% |
| User rank <= 90% of closing rank | 85% |
| User rank <= closing rank | 65% |
| User rank <= 110% of closing rank | 40% |
| User rank above 110% of closing rank | 10% |

In mathematical form, where $r$ is the user rank and $c$ is the predicted closing rank:

$$
P(r,c) =
\begin{cases}
99, & r \le 0.70c \\
85, & 0.70c < r \le 0.90c \\
65, & 0.90c < r \le c \\
40, & c < r \le 1.10c \\
10, & r > 1.10c
\end{cases}
$$

This is a heuristic probability label, not a statistically calibrated probability. It does not currently learn from historical prediction errors.

### 6.7 Duplicate handling

Results are sorted by displayed probability in descending order. Duplicate combinations of institute, branch, and degree are removed while retaining the best probability record.

### 6.8 Dashboard grouping

The output is grouped into:

- Exact target college plus target branch match
- Results from the target institute
- Results for the target branch across institutes
- High, moderate, and low probability groups

The dashboard thresholds are:

- High: probability >= 75
- Moderate: probability >= 40 and < 75
- Low: probability < 40

Up to ten records are returned in each group.

## 7. Eligibility Filtering Engine

Implementation: `unipillar_backend/python/fetch_eligible.py`

This module is a separate rule-based eligibility layer for recommendation workflows.

### 7.1 Category and PwD rules

When PwD is selected, the engine expands supported categories to include their PwD variants. For example, an Open category can match Open and Open (PwD) seats. Non-PwD profiles are restricted to non-PwD seats.

### 7.2 Gender rules

Gender-neutral records are accepted for every profile. Female-only records are additionally accepted for female profiles and are excluded for male and gender-neutral profiles.

### 7.3 Quota rules

The same home-state logic is applied:

- All India quota records are accepted.
- Home State records require a state match.
- Other State records require a state mismatch.

### 7.4 Rank threshold

A record is considered eligible when the relevant user rank is at most 1.25 times the predicted closing rank:

$$
\text{eligible}(r,c) = (r \le 1.25c)
$$

The engine supports separate rank inputs for:

- Main CRL rank and category rank for non-IIT records
- Advanced CRL rank and category rank for IIT records

The preference form currently supplies category ranks, so the preference pipeline uses the Main category rank for non-IIT records and the Advanced category rank for IIT records. It does not invent a CRL rank when one was not supplied.

Open-seat and category-seat matches are combined, deduplicated, and sorted by predicted closing rank.

## 8. Personalized Preference Ranking Engine

Implementation: `unipillar_backend/python/ranking_engine.py`

This engine generates a ranked list of up to 50 colleges and branches from the eligible subset of the predicted-cutoff dataset. Eligibility filtering runs before preference scoring.

### 8.1 User-controlled factors

The frontend supplies three weights:

- Branch preference weight
- College/prestige weight
- Home-state/location weight

The weights are normalized to add up to 100, even if the incoming values do not already total 100.

For raw weights $b$, $p$, and $l$:

$$
W_i = \frac{w_i}{b+p+l} \times 100
$$

If the total is zero or invalid, the implementation falls back to a total of 100.

### 8.2 Branch preference multiplier

Preferred branches receive a position-sensitive score using exponential decay.

For a preferred branch at index $i$ in a list of $n$ branches:

$$
M_{branch} = e^{-2.3 \cdot \frac{i}{n-1}}
$$

A single preferred branch receives a multiplier of 1.0.

Branches outside the preferred list receive a much smaller fallback score based on global branch popularity, with a minimum of 0.01.

### 8.3 Location multiplier

The engine uses a static state adjacency map rather than geographic coordinates or a distance API:

| Location relationship | Multiplier |
| --- | ---: |
| Same state | 1.00 |
| Neighboring state | 0.85 |
| Other state | 0.60 |

This is a policy score representing location preference; it is not a measured travel distance.

### 8.4 Prestige multiplier

The global prestige index is min-max normalized so that higher prestige receives a higher score:

$$
M_{prestige} = 0.2 + 0.8 \cdot \frac{x-x_{min}}{x_{max}-x_{min}}
$$

When all prestige values are equal, the multiplier is set to 1.0.

### 8.5 Final ranking score

The weighted score is:

$$
S = W_{branch}M_{branch} + W_{prestige}M_{prestige} + W_{location}M_{location}
$$

A small closing-rank tie-break adjustment is then added:

$$
S_{final} = S + \left(1 - \frac{closing\_rank}{1{,}000{,}000}\right) \times 0.01
$$

The result is sorted in descending order by `final_score`, duplicate institute/branch combinations are removed, and only the top 50 rows are returned.

## 9. Admission Classification

Each personalized result receives a classification based on the user's profile rank and the predicted closing rank:

| Rank condition | Classification |
| --- | --- |
| User rank <= 60% of cutoff | SAFE |
| User rank <= 90% of cutoff | TARGET |
| Otherwise | DREAM |

This is a deterministic counselling label. It is not a confidence interval or a trained classification model.

## 10. Python Integration Contract

### Prediction request

NestJS sends a JSON object shaped like:

```json
{
  "dataset": [],
  "user": {
    "user_rank": 12345,
    "category": "OPEN",
    "gender": "Gender-Neutral",
    "home_state": "Maharashtra",
    "exam_type": "JEE Main",
    "target_branch": "CSE",
    "target_college": "Example Institute"
  }
}
```

The predictor returns JSON containing status, exact matches, institute-based groups, and branch-based groups.

### Preference request

NestJS sends:

```json
{
  "profile": {
    "mainCategoryRank": 12345,
    "advCategoryRank": null,
    "category": "OPEN",
    "homeState": "Maharashtra",
    "gender": "Gender-Neutral"
  },
  "weights": {
    "branch": 40,
    "college": 35,
    "hometown": 25
  },
  "branches": ["CSE", "ECE", "EE"],
  "dataset": []
}
```

The preference engine first applies category, gender, PwD, quota, institute-type, and rank eligibility rules. It then returns a JSON array. NestJS persists that array in `GeneratedList` and records its profile/history references.

## 11. Backend API Modules

| Module | Responsibility |
| --- | --- |
| `auth` | Signup, OTP, login, password recovery, password hashing |
| `jwt` | JWT service configuration and token operations |
| `user` | User profile and saved allocation data |
| `seat-records` | Seat-matrix search and filtering |
| `fees` | College fee queries |
| `predictor` | Database-to-Python admission prediction bridge |
| `preferences` | Python recommendation bridge and PDF export |
| `payments` | Razorpay order, signature, and webhook processing |
| `prisma` | Shared Prisma database service |

The application also configures global request throttling with a default limit of 10 requests per 60 seconds, with stricter endpoint-specific limits for authentication operations.

## 12. Security and Operational Controls

- Passwords and OTP values are hashed with bcrypt before persistence.
- JWTs protect authenticated user and payment operations.
- Razorpay payment signatures and webhook signatures are verified using HMAC SHA-256.
- Razorpay webhooks use the raw HTTP request body for signature verification.
- CORS is explicitly restricted to configured local/private-network origins and the deployment IP in `src/main.ts`.
- Authentication endpoints have stricter throttling to reduce OTP and login abuse.
- Python child processes have a 30-second timeout for preference generation.
- Python script paths are resolved from the backend service location rather than the process working directory.
- Environment variables are used for database, JWT, Python executable, email, SMS, and Razorpay configuration.

## 13. Regression Tests

The recommendation engines have focused Python tests covering the corrected rules:

```bash
cd unipillar_backend
python -m unittest python.test_recommendation_engines -v
```

The tests verify that higher prestige ranks higher, male profiles do not receive female-only or PwD seats, female profiles can receive valid female-only seats, and preference generation filters ineligible records before ranking.

## 14. What Is Not Currently Implemented

The following should not be claimed as current functionality unless separately added:

- Training a model from historical admission data
- Cross-validation, accuracy, precision, recall, ROC-AUC, or calibration metrics
- Neural networks, regression models, decision trees, random forests, or gradient boosting
- Personalized learning from user feedback
- Real-time cutoff model retraining
- Geographic distance calculated from coordinates
- R programming or an R-based analytics pipeline
- A statistically calibrated admission probability

## 15. Future ML Upgrade Path

If UniPillar later adds a trained model, a defensible workflow would be:

1. Build a historical dataset with year, institute, branch, category, quota, gender, ranks, and outcome labels.
2. Define a target such as admission/seat-allocation outcome or next-year closing rank.
3. Split data by admission year to prevent future information leaking into training.
4. Create a baseline model, such as logistic regression for eligibility or gradient-boosted regression for closing rank.
5. Compare the model against the current rule-based baseline.
6. Evaluate with appropriate metrics such as MAE for rank prediction and precision/recall or calibration for admission likelihood.
7. Version the model, features, training data, and evaluation report.
8. Expose inference through a stable Python service or model artifact rather than spawning an unbounded process per request.

Until that work is completed, the current deterministic engine is the correct technical description of UniPillar's recommendation system.

## 16. Local Execution

### Backend

```bash
cd unipillar_backend
npm install
npx prisma generate
npx prisma migrate deploy
npm run start:dev
```

### Python dependencies

```bash
cd unipillar_backend
python -m pip install -r python/requirements.txt
```

### Frontend

```bash
cd unipillar_frontend
npm install
npm run dev
```

The backend defaults to `http://localhost:3001` and the frontend defaults to `http://localhost:3000`.

## 17. Summary

UniPillar is a full-stack counselling platform with a deterministic, data-driven recommendation engine. Its core technical approach is:

- Next.js and React for the student-facing experience
- NestJS and TypeScript for the API
- Prisma and PostgreSQL for structured data
- Python, pandas, and NumPy for filtering and ranking
- Mathematical scoring and domain rules for admission guidance
- Razorpay, Nodemailer, PDFKit, and JWT for supporting platform workflows

The platform currently uses algorithmic decision logic rather than trained machine learning. That distinction should be preserved in project documentation, presentations, and technical claims.
