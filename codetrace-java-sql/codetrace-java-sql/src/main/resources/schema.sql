-- CodeTrace SQL Schema (Compatible with H2 and MySQL 8+)

CREATE TABLE IF NOT EXISTS problems (
    id VARCHAR(50) PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    category VARCHAR(60) NOT NULL,
    difficulty VARCHAR(30) NOT NULL,
    time_complexity VARCHAR(60) NOT NULL,
    space_complexity VARCHAR(60) NOT NULL,
    analogy_title VARCHAR(120) NOT NULL,
    analogy_text TEXT NOT NULL,
    real_world_steps TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS execution_history (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    problem_id VARCHAR(50) NOT NULL,
    problem_title VARCHAR(100) NOT NULL,
    mode VARCHAR(40) NOT NULL,
    input_json TEXT NOT NULL,
    input_summary VARCHAR(200) NOT NULL,
    result_summary VARCHAR(200) NOT NULL,
    total_steps INT NOT NULL,
    executed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_history_problem FOREIGN KEY (problem_id) REFERENCES problems(id)
);
