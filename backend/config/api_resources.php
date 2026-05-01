<?php

use App\Models\Tour;
use App\Models\TourDeparture;
use App\Models\TourVariant;
use App\Models\TourVariantPrice;

return [
    'tours' => [
        'model' => Tour::class,
        'filters' => ['status', 'base_currency', 'slug'],
        'create_rules' => [
            'slug' => ['required', 'string', 'max:255', 'unique:tours,slug'],
            'status' => ['sometimes', 'string', 'in:draft,active,inactive,archived'],
            'title' => ['required', 'string', 'max:500'],
            'summary' => ['nullable', 'string', 'max:5000'],
            'description' => ['nullable', 'string', 'max:50000'],
            'base_currency' => ['required', 'string', 'size:3'],
        ],
        'update_rules' => [
            'slug' => ['sometimes', 'string', 'max:255'],
            'status' => ['sometimes', 'string', 'in:draft,active,inactive,archived'],
            'title' => ['sometimes', 'string', 'max:500'],
            'summary' => ['nullable', 'string', 'max:5000'],
            'description' => ['nullable', 'string', 'max:50000'],
            'base_currency' => ['sometimes', 'string', 'size:3'],
        ],
    ],

    'tour-variants' => [
        'model' => TourVariant::class,
        'filters' => ['tour_id', 'code'],
        'create_rules' => [
            'tour_id' => ['required', 'uuid', 'exists:tours,id'],
            'code' => ['nullable', 'string', 'max:255'],
            'name' => ['required', 'string', 'max:500'],
        ],
        'update_rules' => [
            'tour_id' => ['sometimes', 'uuid', 'exists:tours,id'],
            'code' => ['nullable', 'string', 'max:255'],
            'name' => ['sometimes', 'string', 'max:500'],
        ],
    ],

    'tour-departures' => [
        'model' => TourDeparture::class,
        'filters' => ['tour_id', 'tour_variant_id', 'status'],
        'create_rules' => [
            'tour_id' => ['required', 'uuid', 'exists:tours,id'],
            'tour_variant_id' => ['nullable', 'uuid', 'exists:tour_variants,id'],
            'starts_at' => ['required', 'date'],
            'ends_at' => ['nullable', 'date', 'after_or_equal:starts_at'],
            'timezone' => ['nullable', 'string', 'max:100'],
            'capacity' => ['required', 'integer', 'min:0'],
            'booked_count' => ['sometimes', 'integer', 'min:0'],
            'status' => ['sometimes', 'string', 'in:scheduled,closed,cancelled,completed'],
        ],
        'update_rules' => [
            'tour_id' => ['sometimes', 'uuid', 'exists:tours,id'],
            'tour_variant_id' => ['nullable', 'uuid', 'exists:tour_variants,id'],
            'starts_at' => ['sometimes', 'date'],
            'ends_at' => ['nullable', 'date'],
            'timezone' => ['nullable', 'string', 'max:100'],
            'capacity' => ['sometimes', 'integer', 'min:0'],
            'booked_count' => ['sometimes', 'integer', 'min:0'],
            'status' => ['sometimes', 'string', 'in:scheduled,closed,cancelled,completed'],
        ],
    ],

    'tour-variant-prices' => [
        'model' => TourVariantPrice::class,
        'filters' => ['tour_variant_id', 'departure_id', 'currency'],
        'create_rules' => [
            'tour_variant_id' => ['required', 'uuid', 'exists:tour_variants,id'],
            'departure_id' => ['nullable', 'uuid', 'exists:tour_departures,id'],
            'currency' => ['required', 'string', 'size:3'],
            'amount' => ['required', 'numeric', 'min:0'],
            'effective_from' => ['nullable', 'date'],
            'effective_to' => ['nullable', 'date', 'after_or_equal:effective_from'],
        ],
        'update_rules' => [
            'tour_variant_id' => ['sometimes', 'uuid', 'exists:tour_variants,id'],
            'departure_id' => ['nullable', 'uuid', 'exists:tour_departures,id'],
            'currency' => ['sometimes', 'string', 'size:3'],
            'amount' => ['sometimes', 'numeric', 'min:0'],
            'effective_from' => ['nullable', 'date'],
            'effective_to' => ['nullable', 'date'],
        ],
    ],
];

