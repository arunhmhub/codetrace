package com.codetrace.model;

import java.util.List;

public class TraceResponse {

    private String problemId;
    private String mode;
    private String inputSummary;
    private String resultSummary;
    private int totalSteps;
    private List<Step> steps;

    public TraceResponse() {
    }

    public TraceResponse(String problemId, String mode, String inputSummary, String resultSummary, List<Step> steps) {
        this.problemId = problemId;
        this.mode = mode;
        this.inputSummary = inputSummary;
        this.resultSummary = resultSummary;
        this.totalSteps = steps.size();
        this.steps = steps;
    }

    public String getProblemId() { return problemId; }
    public void setProblemId(String problemId) { this.problemId = problemId; }

    public String getMode() { return mode; }
    public void setMode(String mode) { this.mode = mode; }

    public String getInputSummary() { return inputSummary; }
    public void setInputSummary(String inputSummary) { this.inputSummary = inputSummary; }

    public String getResultSummary() { return resultSummary; }
    public void setResultSummary(String resultSummary) { this.resultSummary = resultSummary; }

    public int getTotalSteps() { return totalSteps; }
    public void setTotalSteps(int totalSteps) { this.totalSteps = totalSteps; }

    public List<Step> getSteps() { return steps; }
    public void setSteps(List<Step> steps) { this.steps = steps; }
}
