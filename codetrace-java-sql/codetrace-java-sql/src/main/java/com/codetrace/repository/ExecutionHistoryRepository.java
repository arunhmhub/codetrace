package com.codetrace.repository;

import com.codetrace.model.ExecutionRecord;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.sql.Timestamp;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Repository
public class ExecutionHistoryRepository {

    private static final DateTimeFormatter FMT = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");
    private final JdbcTemplate jdbcTemplate;

    public ExecutionHistoryRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    private final RowMapper<ExecutionRecord> rowMapper = (rs, rowNum) -> {
        ExecutionRecord r = new ExecutionRecord();
        r.setId(rs.getLong("id"));
        r.setProblemId(rs.getString("problem_id"));
        r.setProblemTitle(rs.getString("problem_title"));
        r.setMode(rs.getString("mode"));
        r.setInputJson(rs.getString("input_json"));
        r.setInputSummary(rs.getString("input_summary"));
        r.setResultSummary(rs.getString("result_summary"));
        r.setTotalSteps(rs.getInt("total_steps"));
        Timestamp ts = rs.getTimestamp("executed_at");
        r.setExecutedAt(ts != null ? ts.toLocalDateTime().format(FMT) : "");
        return r;
    };

    public void save(String problemId, String problemTitle, String mode,
                     String inputJson, String inputSummary, String resultSummary, int totalSteps) {
        String sql = "INSERT INTO execution_history "
                   + "(problem_id, problem_title, mode, input_json, input_summary, result_summary, total_steps) "
                   + "VALUES (?, ?, ?, ?, ?, ?, ?)";
        jdbcTemplate.update(sql, problemId, problemTitle, mode, inputJson, inputSummary, resultSummary, totalSteps);
    }

    public List<ExecutionRecord> findRecent(int limit) {
        String sql = "SELECT id, problem_id, problem_title, mode, input_json, input_summary, "
                   + "result_summary, total_steps, executed_at "
                   + "FROM execution_history ORDER BY id DESC LIMIT ?";
        return jdbcTemplate.query(sql, rowMapper, limit);
    }

    public void deleteById(Long id) {
        jdbcTemplate.update("DELETE FROM execution_history WHERE id = ?", id);
    }

    public void deleteAll() {
        jdbcTemplate.update("DELETE FROM execution_history");
    }
}
