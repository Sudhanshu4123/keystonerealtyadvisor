package com.keystone.entity;

import com.fasterxml.jackson.annotation.JsonCreator;

public enum ProjectStatus {
    DRAFT,
    PUBLISHED,
    UNPUBLISHED,
    NEW_LAUNCH,
    UNDER_CONSTRUCTION,
    READY_TO_MOVE,
    COMPLETED,
    SOLD_OUT;

    /**
     * Backward-compatible JSON enum parser supporting UPCOMING/PRE_LAUNCH/ONGOING/DELIVERED aliases.
     */
    @JsonCreator
    public static ProjectStatus fromJson(String value) {
        if (value == null || value.isBlank()) {
            return null;
        }
        String normalized = value.trim().toUpperCase().replace('-', '_').replace(' ', '_');
        return switch (normalized) {
            case "UPCOMING", "PRE_LAUNCH" -> NEW_LAUNCH;
            case "ONGOING" -> UNDER_CONSTRUCTION;
            case "DELIVERED" -> READY_TO_MOVE;
            default -> ProjectStatus.valueOf(normalized);
        };
    }
}
