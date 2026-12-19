# CodeTrace — Java DSA Visualizer (HTML + CSS + Tailwind + Java + SQL)

A clean, modular, multi-file web application that teaches **Java Data Structures & Algorithms** through step-by-step, video-like code animations.

- **Frontend:** Separate HTML (`index.html`), CSS (`styles.css`), Tailwind CSS, and modular Vanilla JavaScript (zero TypeScript, zero npm/Node required).
- **Backend:** Java 17 + Spring Boot 3 Deterministic Step Engine (`CountPrimesTracer`, `ReverseIntegerTracer`, `BinarySearchTracer`, `TwoSumTracer`).
- **Database:** SQL (`schema.sql` + `data.sql`) via Spring JDBC. Works **out of the box** using embedded H2 SQL, and includes a 1-minute switch to **MySQL 8+**.

---

## Project Folder Structure

```text
codetrace-java-sql/
├── pom.xml                                        # Maven dependencies (Spring Web, JDBC, H2, MySQL)
├── database/
│   └── mysql_schema.sql                           # Standalone MySQL script (optional)
└── src/main/
    ├── java/com/codetrace/
    │   ├── CodeTraceApplication.java              # Main Java entry point
    │   ├── model/
    │   │   ├── Step.java                          # Step frame model
    │   │   ├── ProblemInfo.java                   # Problem metadata model
    │   │   ├── TraceResponse.java                 # API response model
    │   │   └── ExecutionRecord.java               # SQL execution history entity
    │   ├── engine/
    │   │   ├── JavaCodeCatalog.java               # Java code lines & hover tooltips
    │   │   ├── CountPrimesTracer.java             # Sieve of Eratosthenes step engine
    │   │   ├── ReverseIntegerTracer.java          # Reverse Integer step engine
    │   │   ├── BinarySearchTracer.java            # Binary Search step engine
    │   │   └── TwoSumTracer.java                  # Two Sum (HashMap & Brute Force)
    │   ├── repository/
    │   │   ├── ProblemRepository.java             # SQL queries for `problems`
    │   │   └── ExecutionHistoryRepository.java    # SQL queries for `execution_history`
    │   └── controller/
    │       ├── ProblemController.java             # GET /api/problems
    │       ├── TraceController.java               # POST /api/trace/{problemId}
    │       └── HistoryController.java             # GET/DELETE /api/history
    └── resources/
        ├── application.properties                 # H2 (default) + MySQL config
        ├── schema.sql                             # SQL table creation
        ├── data.sql                               # SQL seed data for all 4 problems
        └── static/
            ├── index.html                         # Main HTML + Tailwind layout
            ├── css/styles.css                     # Custom animations & dark theme
            └── js/
                ├── api.js                         # REST calls to Java backend
                ├── code-viewer.js                 # Java syntax highlighter & tooltips
                ├── visualizers.js                 # Animated visualizers for all 4 problems
                ├── controls.js                    # Video playback bar & keyboard shortcuts
                ├── history.js                     # SQL Execution History drawer
                ├── fallback-data.js               # Offline fallback
                └── app.js                         # Main frontend controller
```

---

## How to Run on Your Laptop (VS Code)

### Prerequisites
1. **Java JDK 17 or higher** (check with `java -version`)
2. **VS Code** with **Extension Pack for Java** (by Microsoft) — OR **Maven** (`mvn -version`)

### Step 1: Extract & Open
1. Extract `codetrace-java-sql.zip`.
2. Open the extracted `codetrace-java-sql` folder in **VS Code**.

### Step 2: Run the Java + SQL Server
Choose either method:
- **Option 1 (VS Code button):** Open `src/main/java/com/codetrace/CodeTraceApplication.java` and click **Run** above `public static void main`.
- **Option 2 (Terminal):** Run:
  ```bash
  mvn spring-boot:run
  ```

### Step 3: Open in Browser
- **App URL:** `http://localhost:8080`
- **Live SQL Database Console:** `http://localhost:8080/h2-console`
  - JDBC URL: `jdbc:h2:file:./data/codetracedb`
  - User Name: `sa`
  - Password: *(leave blank)*

---

## Optional: Switching from H2 to MySQL Workbench
1. Open MySQL Workbench and execute `database/mysql_schema.sql`.
2. Open `src/main/resources/application.properties`.
3. Comment out the 4 H2 `spring.datasource.*` lines and uncomment the 4 MySQL lines, filling in your MySQL password.
4. Restart `CodeTraceApplication.java`.
