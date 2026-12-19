package com.codetrace.repository;

import com.codetrace.engine.JavaCodeCatalog;
import com.codetrace.model.ProblemInfo;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

@Repository
public class ProblemRepository {

    private final JdbcTemplate jdbcTemplate;

    public ProblemRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    private final RowMapper<ProblemInfo> rowMapper = (rs, rowNum) -> {
        ProblemInfo p = new ProblemInfo();
        String id = rs.getString("id");
        p.setId(id);
        p.setTitle(rs.getString("title"));
        p.setCategory(rs.getString("category"));
        p.setDifficulty(rs.getString("difficulty"));
        p.setTimeComplexity(rs.getString("time_complexity"));
        p.setSpaceComplexity(rs.getString("space_complexity"));
        p.setAnalogyTitle(rs.getString("analogy_title"));
        p.setAnalogyText(rs.getString("analogy_text"));
        String stepsRaw = rs.getString("real_world_steps");
        p.setRealWorldSteps(stepsRaw != null ? Arrays.asList(stepsRaw.split("\\|")) : List.of());
        p.setCodeVariants(JavaCodeCatalog.getCodeVariants(id));
        p.setLineTooltips(JavaCodeCatalog.getTooltips(id));
        return p;
    };

    public List<ProblemInfo> findAll() {
        String sql = "SELECT id, title, category, difficulty, time_complexity, space_complexity, "
                   + "analogy_title, analogy_text, real_world_steps FROM problems";
        return jdbcTemplate.query(sql, rowMapper);
    }

    public Optional<ProblemInfo> findById(String id) {
        String sql = "SELECT id, title, category, difficulty, time_complexity, space_complexity, "
                   + "analogy_title, analogy_text, real_world_steps FROM problems WHERE id = ?";
        List<ProblemInfo> list = jdbcTemplate.query(sql, rowMapper, id);
        return list.isEmpty() ? Optional.empty() : Optional.of(list.get(0));
    }
}
