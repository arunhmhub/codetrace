package com.codetrace.model;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * Deterministic Step object representing a single frame of Java code execution.
 * Allows seamless forward, backward, and random-access scrubbing like a video player.
 */
public class Step {

    private int activeLine;
    private Map<String, Object> variables = new LinkedHashMap<>();
    private List<String> changedVariables = new ArrayList<>();
    private Map<String, Object> visualState = new LinkedHashMap<>();
    private String narration;
    private String phase;

    public Step() {
    }

    public Step(int activeLine,
                Map<String, Object> variables,
                List<String> changedVariables,
                Map<String, Object> visualState,
                String narration,
                String phase) {
        this.activeLine = activeLine;
        this.variables = new LinkedHashMap<>(variables);
        this.changedVariables = new ArrayList<>(changedVariables);
        this.visualState = new LinkedHashMap<>(visualState);
        this.narration = narration;
        this.phase = phase;
    }

    public int getActiveLine() {
        return activeLine;
    }

    public void setActiveLine(int activeLine) {
        this.activeLine = activeLine;
    }

    public Map<String, Object> getVariables() {
        return variables;
    }

    public void setVariables(Map<String, Object> variables) {
        this.variables = variables;
    }

    public List<String> getChangedVariables() {
        return changedVariables;
    }

    public void setChangedVariables(List<String> changedVariables) {
        this.changedVariables = changedVariables;
    }

    public Map<String, Object> getVisualState() {
        return visualState;
    }

    public void setVisualState(Map<String, Object> visualState) {
        this.visualState = visualState;
    }

    public String getNarration() {
        return narration;
    }

    public void setNarration(String narration) {
        this.narration = narration;
    }

    public String getPhase() {
        return phase;
    }

    public void setPhase(String phase) {
        this.phase = phase;
    }
}
