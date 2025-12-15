package com.highload.service.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@JsonIgnoreProperties(ignoreUnknown = true, value = {"instant"})
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Metric {
    @JsonProperty("timestamp")
    private long timestamp;

    @JsonProperty("cpu")
    private double cpu;

    @JsonProperty("rps")
    private double rps;
}

