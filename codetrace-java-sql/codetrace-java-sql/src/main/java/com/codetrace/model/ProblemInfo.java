package com.codetrace.model;

import java.util.List;
import java.util.Map;

public class ProblemInfo {

    private String id;
    private String title;
    private String category;
    private String difficulty;
    private String timeComplexity;
    private String spaceComplexity;
    private String analogyTitle;
    private String analogyText;
    private List<String> realWorldSteps;
    private Map<String, List<String>> codeVariants;
    private Map<String, Map<Integer, String>> lineTooltips;

    public ProblemInfo() {
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getDifficulty() { return difficulty; }
    public void setDifficulty(String difficulty) { this.difficulty = difficulty; }

    public String getTimeComplexity() { return timeComplexity; }
    public void setTimeComplexity(String timeComplexity) { this.timeComplexity = timeComplexity; }

    public String getSpaceComplexity() { return spaceComplexity; }
    public void setSpaceComplexity(String spaceComplexity) { this.spaceComplexity = spaceComplexity; }

    public String getAnalogyTitle() { return analogyTitle; }
    public void setAnalogyTitle(String analogyTitle) { this.analogyTitle = analogyTitle; }

    public String getAnalogyText() { return analogyText; }
    public void setAnalogyText(String analogyText) { this.analogyText = analogyText; }

    public List<String> getRealWorldSteps() { return realWorldSteps; }
    public void setRealWorldSteps(List<String> realWorldSteps) { this.realWorldSteps = realWorldSteps; }

    public Map<String, List<String>> getCodeVariants() { return codeVariants; }
    public void setCodeVariants(Map<String, List<String>> codeVariants) { this.codeVariants = codeVariants; }

    public Map<String, Map<Integer, String>> getLineTooltips() { return lineTooltips; }
    public void setLineTooltips(Map<String, Map<Integer, String>> lineTooltips) { this.lineTooltips = lineTooltips; }
}
