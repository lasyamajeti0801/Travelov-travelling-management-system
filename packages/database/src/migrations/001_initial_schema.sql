-- ==============================================================================
-- TRAVELOV ENTERPRISE DATABASE SCHEMA - INITIAL MIGRATION (V1)
-- 45+ TABLES WITH RELATIONAL CONSTRAINTS, FOREIGN KEYS, ENUMS & DEFAULTS
-- ==============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. AUTHENTICATION & IDENTITY
CREATE TABLE IF NOT EXISTS roles (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(64) UNIQUE NOT NULL,
    description TEXT,
    is_system_role BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS permissions (
    id VARCHAR(64) PRIMARY KEY,
    code VARCHAR(64) UNIQUE NOT NULL,
    module VARCHAR(64) NOT NULL,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS role_permissions (
    role_id VARCHAR(64) REFERENCES roles(id) ON DELETE CASCADE,
    permission_id VARCHAR(64) REFERENCES permissions(id) ON DELETE CASCADE,
    PRIMARY KEY (role_id, permission_id)
);

CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(64) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone_number VARCHAR(32),
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    display_name VARCHAR(200) NOT NULL,
    avatar_url TEXT,
    status VARCHAR(32) DEFAULT 'ACTIVE',
    is_email_verified BOOLEAN DEFAULT false,
    is_phone_verified BOOLEAN DEFAULT false,
    failed_login_attempts INT DEFAULT 0,
    locked_until TIMESTAMP WITH TIME ZONE,
    last_login_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP WITH TIME ZONE
);

CREATE TABLE IF NOT EXISTS user_roles (
    user_id VARCHAR(64) REFERENCES users(id) ON DELETE CASCADE,
    role_id VARCHAR(64) REFERENCES roles(id) ON DELETE CASCADE,
    assigned_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, role_id)
);

CREATE TABLE IF NOT EXISTS user_sessions (
    id VARCHAR(64) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    user_id VARCHAR(64) REFERENCES users(id) ON DELETE CASCADE,
    token_hash VARCHAR(128) NOT NULL,
    refresh_token_hash VARCHAR(128) NOT NULL,
    ip_address VARCHAR(45) NOT NULL,
    user_agent TEXT NOT NULL,
    is_valid BOOLEAN DEFAULT true,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    last_activity_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS login_history (
    id VARCHAR(64) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    user_id VARCHAR(64) REFERENCES users(id) ON DELETE CASCADE,
    ip_address VARCHAR(45) NOT NULL,
    user_agent TEXT NOT NULL,
    is_successful BOOLEAN NOT NULL,
    failure_reason VARCHAR(255),
    location VARCHAR(128),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. USER PROFILES & PREFERENCES
CREATE TABLE IF NOT EXISTS user_profiles (
    id VARCHAR(64) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    user_id VARCHAR(64) UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    bio TEXT,
    date_of_birth DATE,
    nationality VARCHAR(64),
    passport_number VARCHAR(64),
    city VARCHAR(100),
    state VARCHAR(100),
    country VARCHAR(100) DEFAULT 'India',
    preferred_currency VARCHAR(8) DEFAULT 'INR',
    preferred_language VARCHAR(32) DEFAULT 'English',
    emergency_contact_name VARCHAR(100),
    emergency_contact_phone VARCHAR(32),
    emergency_contact_relation VARCHAR(64),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS user_travel_preferences (
    id VARCHAR(64) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    user_id VARCHAR(64) UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    travel_style VARCHAR(32) DEFAULT 'STANDARD',
    dietary_restrictions TEXT[],
    cuisine_preferences TEXT[],
    preferred_transport_modes TEXT[],
    hotel_preference_stars INT DEFAULT 3,
    activity_interests TEXT[],
    accessibility_requirements TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS user_saved_wishlists (
    id VARCHAR(64) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    user_id VARCHAR(64) REFERENCES users(id) ON DELETE CASCADE,
    target_type VARCHAR(32) NOT NULL, -- 'DESTINATION', 'HOTEL', 'PLACE', 'ACTIVITY'
    target_id VARCHAR(64) NOT NULL,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. DESTINATIONS & GEOGRAPHY
CREATE TABLE IF NOT EXISTS destinations (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    state VARCHAR(100) NOT NULL,
    country VARCHAR(100) DEFAULT 'India',
    category VARCHAR(64) NOT NULL,
    tagline VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    latitude DECIMAL(10, 6) NOT NULL,
    longitude DECIMAL(10, 6) NOT NULL,
    altitude_meters INT,
    popular_for TEXT[],
    best_time_to_visit VARCHAR(128) NOT NULL,
    recommended_duration_days INT DEFAULT 4,
    ideal_budget_tier VARCHAR(32) DEFAULT 'MID_RANGE',
    average_daily_cost_per_person DECIMAL(12, 2) NOT NULL,
    airport_code VARCHAR(16),
    nearest_railway_station VARCHAR(100),
    cover_image_url TEXT NOT NULL,
    gallery_urls TEXT[],
    is_active BOOLEAN DEFAULT true,
    search_tags TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS destination_weather_profiles (
    id VARCHAR(64) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    destination_id VARCHAR(64) REFERENCES destinations(id) ON DELETE CASCADE,
    month INT NOT NULL CHECK (month BETWEEN 1 AND 12),
    avg_temp_min DECIMAL(4, 1) NOT NULL,
    avg_temp_max DECIMAL(4, 1) NOT NULL,
    rainfall_mm INT NOT NULL,
    season_name VARCHAR(32) NOT NULL,
    is_peak_season BOOLEAN DEFAULT false,
    UNIQUE (destination_id, month)
);

CREATE TABLE IF NOT EXISTS geographic_zones (
    id VARCHAR(64) PRIMARY KEY,
    destination_id VARCHAR(64) REFERENCES destinations(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    center_latitude DECIMAL(10, 6) NOT NULL,
    center_longitude DECIMAL(10, 6) NOT NULL,
    radius_meters INT NOT NULL
);

-- 4. TRIPS & DAY-WISE ITINERARIES
CREATE TABLE IF NOT EXISTS trips (
    id VARCHAR(64) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    organizer_id VARCHAR(64) REFERENCES users(id) ON DELETE RESTRICT,
    origin_city VARCHAR(100) NOT NULL,
    destination_city VARCHAR(100) NOT NULL,
    destination_id VARCHAR(64) REFERENCES destinations(id) ON DELETE SET NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    duration_days INT NOT NULL CHECK (duration_days >= 1),
    traveler_count INT NOT NULL DEFAULT 1 CHECK (traveler_count >= 1),
    total_budget DECIMAL(12, 2) NOT NULL CHECK (total_budget >= 0),
    estimated_total_cost DECIMAL(12, 2) DEFAULT 0,
    actual_spent DECIMAL(12, 2) DEFAULT 0,
    currency VARCHAR(8) DEFAULT 'INR',
    trip_type VARCHAR(32) NOT NULL,
    status VARCHAR(32) DEFAULT 'PLANNING',
    cover_image_url TEXT,
    is_public BOOLEAN DEFAULT false,
    share_token VARCHAR(64) UNIQUE,
    tags TEXT[],
    metadata JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP WITH TIME ZONE
);

CREATE TABLE IF NOT EXISTS trip_members (
    id VARCHAR(64) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    trip_id VARCHAR(64) REFERENCES trips(id) ON DELETE CASCADE,
    user_id VARCHAR(64) REFERENCES users(id) ON DELETE CASCADE,
    role VARCHAR(32) DEFAULT 'MEMBER',
    joined_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    invited_by VARCHAR(64) REFERENCES users(id) ON DELETE SET NULL,
    has_confirmed_attendance BOOLEAN DEFAULT true,
    notes TEXT,
    custom_preferences JSONB,
    UNIQUE (trip_id, user_id)
);

CREATE TABLE IF NOT EXISTS trip_invitations (
    id VARCHAR(64) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    trip_id VARCHAR(64) REFERENCES trips(id) ON DELETE CASCADE,
    inviter_id VARCHAR(64) REFERENCES users(id) ON DELETE CASCADE,
    invitee_email VARCHAR(255) NOT NULL,
    invitee_user_id VARCHAR(64) REFERENCES users(id) ON DELETE SET NULL,
    invite_code VARCHAR(64) UNIQUE NOT NULL,
    role VARCHAR(32) DEFAULT 'MEMBER',
    status VARCHAR(32) DEFAULT 'PENDING',
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    responded_at TIMESTAMP WITH TIME ZONE
);

CREATE TABLE IF NOT EXISTS itineraries (
    id VARCHAR(64) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    trip_id VARCHAR(64) REFERENCES trips(id) ON DELETE CASCADE,
    version INT DEFAULT 1,
    is_current BOOLEAN DEFAULT true,
    total_days INT NOT NULL,
    total_estimated_cost DECIMAL(12, 2) DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS itinerary_items (
    id VARCHAR(64) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    itinerary_id VARCHAR(64) REFERENCES itineraries(id) ON DELETE CASCADE,
    day_number INT NOT NULL CHECK (day_number >= 1),
    period VARCHAR(32) NOT NULL,
    sort_order INT NOT NULL,
    category VARCHAR(64) NOT NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    reference_id VARCHAR(64),
    reference_type VARCHAR(32),
    start_time VARCHAR(8) NOT NULL,
    end_time VARCHAR(8) NOT NULL,
    duration_minutes INT NOT NULL,
    location_name VARCHAR(200) NOT NULL,
    latitude DECIMAL(10, 6) NOT NULL,
    longitude DECIMAL(10, 6) NOT NULL,
    estimated_cost DECIMAL(12, 2) DEFAULT 0,
    actual_cost DECIMAL(12, 2),
    currency VARCHAR(8) DEFAULT 'INR',
    transit_method_from_previous VARCHAR(32),
    transit_distance_meters INT,
    transit_duration_minutes INT,
    is_locked BOOLEAN DEFAULT false,
    booking_id VARCHAR(64),
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. HOSPITALITY & RESTAURANTS
CREATE TABLE IF NOT EXISTS hotels (
    id VARCHAR(64) PRIMARY KEY,
    destination_id VARCHAR(64) REFERENCES destinations(id) ON DELETE CASCADE,
    partner_id VARCHAR(64),
    name VARCHAR(200) NOT NULL,
    property_type VARCHAR(64) NOT NULL,
    star_rating INT NOT NULL CHECK (star_rating BETWEEN 1 AND 5),
    rating_average DECIMAL(3, 2) DEFAULT 4.0,
    rating_count INT DEFAULT 0,
    address TEXT NOT NULL,
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100) NOT NULL,
    postal_code VARCHAR(16),
    latitude DECIMAL(10, 6) NOT NULL,
    longitude DECIMAL(10, 6) NOT NULL,
    description TEXT NOT NULL,
    check_in_time VARCHAR(8) DEFAULT '14:00',
    check_out_time VARCHAR(8) DEFAULT '11:00',
    min_price_per_night DECIMAL(12, 2) NOT NULL,
    max_price_per_night DECIMAL(12, 2) NOT NULL,
    hero_image_url TEXT NOT NULL,
    gallery_urls TEXT[],
    amenities JSONB,
    policies TEXT[],
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS hotel_rooms (
    id VARCHAR(64) PRIMARY KEY,
    hotel_id VARCHAR(64) REFERENCES hotels(id) ON DELETE CASCADE,
    name VARCHAR(150) NOT NULL,
    room_type VARCHAR(64) NOT NULL,
    max_occupancy_adults INT NOT NULL DEFAULT 2,
    max_occupancy_children INT DEFAULT 1,
    bed_configuration VARCHAR(100) NOT NULL,
    base_price_per_night DECIMAL(12, 2) NOT NULL,
    tax_percentage DECIMAL(4, 2) DEFAULT 12.0,
    has_free_breakfast BOOLEAN DEFAULT false,
    has_free_cancellation BOOLEAN DEFAULT true,
    cancellation_deadline_hours INT DEFAULT 24,
    amenity_names TEXT[],
    total_inventory INT NOT NULL DEFAULT 10,
    available_inventory INT NOT NULL DEFAULT 10,
    photo_urls TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS restaurants (
    id VARCHAR(64) PRIMARY KEY,
    destination_id VARCHAR(64) REFERENCES destinations(id) ON DELETE CASCADE,
    partner_id VARCHAR(64),
    name VARCHAR(200) NOT NULL,
    tagline VARCHAR(255),
    cuisines TEXT[] NOT NULL,
    price_tier VARCHAR(16) NOT NULL,
    average_cost_for_two DECIMAL(10, 2) NOT NULL,
    rating_average DECIMAL(3, 2) DEFAULT 4.0,
    rating_count INT DEFAULT 0,
    address TEXT NOT NULL,
    city VARCHAR(100) NOT NULL,
    latitude DECIMAL(10, 6) NOT NULL,
    longitude DECIMAL(10, 6) NOT NULL,
    opening_time VARCHAR(8) NOT NULL,
    closing_time VARCHAR(8) NOT NULL,
    peak_meal_types TEXT[],
    features TEXT[],
    hero_image_url TEXT NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS restaurant_menus (
    id VARCHAR(64) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    restaurant_id VARCHAR(64) REFERENCES restaurants(id) ON DELETE CASCADE,
    category VARCHAR(64) NOT NULL,
    name VARCHAR(150) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    is_vegetarian BOOLEAN DEFAULT false,
    is_vegan BOOLEAN DEFAULT false,
    is_halal BOOLEAN DEFAULT false,
    is_jain_friendly BOOLEAN DEFAULT false,
    is_gluten_free BOOLEAN DEFAULT false,
    is_chef_special BOOLEAN DEFAULT false,
    spiciness_level INT DEFAULT 1 CHECK (spiciness_level BETWEEN 0 AND 3)
);

-- 6. ATTRACTIONS & ACTIVITIES
CREATE TABLE IF NOT EXISTS tourist_places (
    id VARCHAR(64) PRIMARY KEY,
    destination_id VARCHAR(64) REFERENCES destinations(id) ON DELETE CASCADE,
    name VARCHAR(200) NOT NULL,
    category VARCHAR(64) NOT NULL,
    description TEXT NOT NULL,
    historical_significance TEXT,
    latitude DECIMAL(10, 6) NOT NULL,
    longitude DECIMAL(10, 6) NOT NULL,
    address TEXT NOT NULL,
    entry_fee_domestic DECIMAL(10, 2) DEFAULT 0,
    entry_fee_foreigner DECIMAL(10, 2) DEFAULT 0,
    entry_fee_camera DECIMAL(10, 2) DEFAULT 0,
    estimated_duration_minutes INT NOT NULL DEFAULT 90,
    rating_average DECIMAL(3, 2) DEFAULT 4.2,
    rating_count INT DEFAULT 0,
    popularity_score INT DEFAULT 80 CHECK (popularity_score BETWEEN 0 AND 100),
    best_time_to_visit_day_period VARCHAR(32) DEFAULT 'MORNING',
    photography_allowed BOOLEAN DEFAULT true,
    guided_tours_available BOOLEAN DEFAULT false,
    hero_image_url TEXT NOT NULL,
    gallery_urls TEXT[],
    operating_hours JSONB,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS activities (
    id VARCHAR(64) PRIMARY KEY,
    destination_id VARCHAR(64) REFERENCES destinations(id) ON DELETE CASCADE,
    partner_id VARCHAR(64),
    name VARCHAR(200) NOT NULL,
    category VARCHAR(64) NOT NULL,
    description TEXT NOT NULL,
    duration_minutes INT NOT NULL,
    price_per_person DECIMAL(10, 2) NOT NULL,
    rating_average DECIMAL(3, 2) DEFAULT 4.5,
    rating_count INT DEFAULT 0,
    minimum_age INT DEFAULT 5,
    difficulty_level VARCHAR(32) DEFAULT 'EASY',
    included_items TEXT[],
    excluded_items TEXT[],
    safety_guidelines TEXT[],
    meeting_point_address TEXT NOT NULL,
    latitude DECIMAL(10, 6) NOT NULL,
    longitude DECIMAL(10, 6) NOT NULL,
    max_participants_per_slot INT DEFAULT 20,
    available_slot_times TEXT[],
    hero_image_url TEXT NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 7. TRANSPORTATION & INTERNAL ROUTING
CREATE TABLE IF NOT EXISTS transport_providers (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    code VARCHAR(32) UNIQUE NOT NULL,
    mode VARCHAR(32) NOT NULL,
    logo_url TEXT,
    support_phone VARCHAR(32),
    is_active BOOLEAN DEFAULT true
);

CREATE TABLE IF NOT EXISTS transit_schedules (
    id VARCHAR(64) PRIMARY KEY,
    provider_id VARCHAR(64) REFERENCES transport_providers(id) ON DELETE CASCADE,
    provider_name VARCHAR(150) NOT NULL,
    service_number VARCHAR(64) NOT NULL,
    mode VARCHAR(32) NOT NULL,
    origin_city VARCHAR(100) NOT NULL,
    origin_station_code VARCHAR(32) NOT NULL,
    origin_station_name VARCHAR(150) NOT NULL,
    destination_city VARCHAR(100) NOT NULL,
    destination_station_code VARCHAR(32) NOT NULL,
    destination_station_name VARCHAR(150) NOT NULL,
    departure_time VARCHAR(8) NOT NULL,
    arrival_time VARCHAR(8) NOT NULL,
    duration_minutes INT NOT NULL,
    operating_days INT[],
    travel_class VARCHAR(32) NOT NULL,
    fare_amount DECIMAL(10, 2) NOT NULL,
    tax_amount DECIMAL(10, 2) DEFAULT 0,
    total_seats INT NOT NULL DEFAULT 100,
    available_seats INT NOT NULL DEFAULT 100,
    amenities TEXT[],
    cancellation_refund_percentage INT DEFAULT 80,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS internal_map_edges (
    id VARCHAR(64) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    from_node_id VARCHAR(64) NOT NULL,
    to_node_id VARCHAR(64) NOT NULL,
    distance_meters INT NOT NULL,
    average_speed_kmph DECIMAL(4, 1) NOT NULL,
    estimated_duration_seconds INT NOT NULL,
    road_type VARCHAR(32) DEFAULT 'URBAN',
    is_one_way BOOLEAN DEFAULT false,
    toll_cost_inr DECIMAL(8, 2) DEFAULT 0
);

-- 8. BOOKINGS & SIMULATED TRANSACTIONS
CREATE TABLE IF NOT EXISTS bookings (
    id VARCHAR(64) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    booking_reference_code VARCHAR(32) UNIQUE NOT NULL,
    user_id VARCHAR(64) REFERENCES users(id) ON DELETE RESTRICT,
    trip_id VARCHAR(64) REFERENCES trips(id) ON DELETE SET NULL,
    status VARCHAR(32) DEFAULT 'PENDING',
    guest_details JSONB NOT NULL,
    subtotal_amount DECIMAL(12, 2) NOT NULL,
    tax_amount DECIMAL(12, 2) NOT NULL,
    discount_amount DECIMAL(12, 2) DEFAULT 0,
    total_amount DECIMAL(12, 2) NOT NULL,
    currency VARCHAR(8) DEFAULT 'INR',
    payment_transaction_id VARCHAR(64),
    cancellation_reason TEXT,
    cancelled_at TIMESTAMP WITH TIME ZONE,
    refund_amount DECIMAL(12, 2) DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS booking_items (
    id VARCHAR(64) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    booking_id VARCHAR(64) REFERENCES bookings(id) ON DELETE CASCADE,
    service_type VARCHAR(32) NOT NULL,
    reference_id VARCHAR(64) NOT NULL,
    service_title VARCHAR(200) NOT NULL,
    provider_name VARCHAR(150) NOT NULL,
    check_in_or_start_time TIMESTAMP WITH TIME ZONE NOT NULL,
    check_out_or_end_time TIMESTAMP WITH TIME ZONE,
    quantity INT NOT NULL DEFAULT 1,
    unit_price DECIMAL(12, 2) NOT NULL,
    tax_amount DECIMAL(12, 2) NOT NULL,
    total_price DECIMAL(12, 2) NOT NULL,
    currency VARCHAR(8) DEFAULT 'INR',
    metadata JSONB
);

CREATE TABLE IF NOT EXISTS payment_transactions (
    id VARCHAR(64) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    transaction_reference VARCHAR(64) UNIQUE NOT NULL,
    booking_id VARCHAR(64) REFERENCES bookings(id) ON DELETE RESTRICT,
    user_id VARCHAR(64) REFERENCES users(id) ON DELETE RESTRICT,
    amount DECIMAL(12, 2) NOT NULL,
    currency VARCHAR(8) DEFAULT 'INR',
    payment_method VARCHAR(64) NOT NULL,
    payment_method_details JSONB,
    status VARCHAR(32) DEFAULT 'PROCESSING',
    gateway_response_code VARCHAR(64) DEFAULT 'SIM_SUCCESS_200',
    gateway_message TEXT,
    failure_reason TEXT,
    is_simulated BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP WITH TIME ZONE
);

CREATE TABLE IF NOT EXISTS user_wallets (
    id VARCHAR(64) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    user_id VARCHAR(64) UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    balance DECIMAL(12, 2) DEFAULT 0 CHECK (balance >= 0),
    currency VARCHAR(8) DEFAULT 'INR',
    locked_amount DECIMAL(12, 2) DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS wallet_ledger (
    id VARCHAR(64) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    wallet_id VARCHAR(64) REFERENCES user_wallets(id) ON DELETE CASCADE,
    transaction_type VARCHAR(32) NOT NULL,
    amount DECIMAL(12, 2) NOT NULL,
    balance_before DECIMAL(12, 2) NOT NULL,
    balance_after DECIMAL(12, 2) NOT NULL,
    reference_id VARCHAR(64),
    description TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS coupons (
    id VARCHAR(64) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    code VARCHAR(32) UNIQUE NOT NULL,
    discount_type VARCHAR(32) NOT NULL,
    discount_value DECIMAL(10, 2) NOT NULL,
    max_discount_amount DECIMAL(10, 2),
    min_booking_amount DECIMAL(10, 2) DEFAULT 0,
    valid_from TIMESTAMP WITH TIME ZONE NOT NULL,
    valid_until TIMESTAMP WITH TIME ZONE NOT NULL,
    usage_limit_per_user INT DEFAULT 1,
    total_usage_count INT DEFAULT 0,
    is_active BOOLEAN DEFAULT true
);

-- 9. BUDGET, EXPENSES & GROUP SETTLEMENTS
CREATE TABLE IF NOT EXISTS trip_budgets (
    id VARCHAR(64) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    trip_id VARCHAR(64) UNIQUE REFERENCES trips(id) ON DELETE CASCADE,
    total_allocated DECIMAL(12, 2) NOT NULL,
    transport_budget DECIMAL(12, 2) NOT NULL,
    hotel_budget DECIMAL(12, 2) NOT NULL,
    food_budget DECIMAL(12, 2) NOT NULL,
    activity_budget DECIMAL(12, 2) NOT NULL,
    local_transport_budget DECIMAL(12, 2) NOT NULL,
    emergency_budget DECIMAL(12, 2) NOT NULL,
    misc_budget DECIMAL(12, 2) NOT NULL,
    currency VARCHAR(8) DEFAULT 'INR',
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS expenses (
    id VARCHAR(64) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    trip_id VARCHAR(64) REFERENCES trips(id) ON DELETE CASCADE,
    payer_user_id VARCHAR(64) REFERENCES users(id) ON DELETE RESTRICT,
    title VARCHAR(200) NOT NULL,
    category VARCHAR(64) NOT NULL,
    amount DECIMAL(12, 2) NOT NULL CHECK (amount > 0),
    currency VARCHAR(8) DEFAULT 'INR',
    expense_date DATE NOT NULL,
    split_method VARCHAR(32) NOT NULL,
    receipt_url TEXT,
    notes TEXT,
    is_settled BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS expense_splits (
    id VARCHAR(64) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    expense_id VARCHAR(64) REFERENCES expenses(id) ON DELETE CASCADE,
    user_id VARCHAR(64) REFERENCES users(id) ON DELETE RESTRICT,
    allocated_amount DECIMAL(12, 2) NOT NULL,
    percentage DECIMAL(5, 2),
    shares INT,
    is_paid BOOLEAN DEFAULT false,
    settled_at TIMESTAMP WITH TIME ZONE,
    UNIQUE (expense_id, user_id)
);

-- 10. GROUP POLLS, VOTING & REAL-TIME CHAT
CREATE TABLE IF NOT EXISTS group_polls (
    id VARCHAR(64) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    trip_id VARCHAR(64) REFERENCES trips(id) ON DELETE CASCADE,
    creator_user_id VARCHAR(64) REFERENCES users(id) ON DELETE RESTRICT,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    is_multi_choice BOOLEAN DEFAULT false,
    is_anonymous BOOLEAN DEFAULT false,
    expires_at TIMESTAMP WITH TIME ZONE,
    is_closed BOOLEAN DEFAULT false,
    winning_option_id VARCHAR(64),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS poll_options (
    id VARCHAR(64) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    poll_id VARCHAR(64) REFERENCES group_polls(id) ON DELETE CASCADE,
    text VARCHAR(255) NOT NULL,
    reference_id VARCHAR(64),
    reference_type VARCHAR(32),
    vote_count INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS poll_votes (
    id VARCHAR(64) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    poll_id VARCHAR(64) REFERENCES group_polls(id) ON DELETE CASCADE,
    option_id VARCHAR(64) REFERENCES poll_options(id) ON DELETE CASCADE,
    user_id VARCHAR(64) REFERENCES users(id) ON DELETE CASCADE,
    voted_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (poll_id, option_id, user_id)
);

CREATE TABLE IF NOT EXISTS chat_messages (
    id VARCHAR(64) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    trip_id VARCHAR(64) REFERENCES trips(id) ON DELETE CASCADE,
    sender_user_id VARCHAR(64) REFERENCES users(id) ON DELETE RESTRICT,
    sender_display_name VARCHAR(200) NOT NULL,
    sender_avatar_url TEXT,
    content TEXT NOT NULL,
    message_type VARCHAR(32) DEFAULT 'TEXT',
    metadata JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 11. REVIEWS, NOTIFICATIONS, PARTNERS & AUDIT LOGS
CREATE TABLE IF NOT EXISTS reviews (
    id VARCHAR(64) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    user_id VARCHAR(64) REFERENCES users(id) ON DELETE RESTRICT,
    user_name VARCHAR(200) NOT NULL,
    user_avatar_url TEXT,
    target_type VARCHAR(32) NOT NULL,
    target_id VARCHAR(64) NOT NULL,
    rating_overall INT NOT NULL CHECK (rating_overall BETWEEN 1 AND 5),
    rating_cleanliness INT CHECK (rating_cleanliness BETWEEN 1 AND 5),
    rating_service INT CHECK (rating_service BETWEEN 1 AND 5),
    rating_value_for_money INT CHECK (rating_value_for_money BETWEEN 1 AND 5),
    rating_location INT CHECK (rating_location BETWEEN 1 AND 5),
    title VARCHAR(200) NOT NULL,
    content TEXT NOT NULL,
    traveler_type VARCHAR(32) DEFAULT 'SOLO',
    visit_month_year VARCHAR(32) NOT NULL,
    photo_urls TEXT[],
    helpful_votes_count INT DEFAULT 0,
    moderation_status VARCHAR(32) DEFAULT 'APPROVED',
    moderation_notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS review_helpful_votes (
    review_id VARCHAR(64) REFERENCES reviews(id) ON DELETE CASCADE,
    user_id VARCHAR(64) REFERENCES users(id) ON DELETE CASCADE,
    voted_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (review_id, user_id)
);

CREATE TABLE IF NOT EXISTS notifications (
    id VARCHAR(64) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    user_id VARCHAR(64) REFERENCES users(id) ON DELETE CASCADE,
    type VARCHAR(64) NOT NULL,
    channel VARCHAR(32) DEFAULT 'IN_APP',
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    action_url TEXT,
    is_read BOOLEAN DEFAULT false,
    metadata JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS partners (
    id VARCHAR(64) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    user_id VARCHAR(64) REFERENCES users(id) ON DELETE CASCADE,
    company_name VARCHAR(200) NOT NULL,
    partner_type VARCHAR(64) NOT NULL,
    business_registration_number VARCHAR(100) NOT NULL,
    tax_identification_number VARCHAR(100) NOT NULL,
    contact_phone VARCHAR(32) NOT NULL,
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100) NOT NULL,
    is_verified BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS system_configs (
    key VARCHAR(128) PRIMARY KEY,
    value TEXT NOT NULL,
    category VARCHAR(64) NOT NULL,
    description TEXT,
    is_editable BOOLEAN DEFAULT true,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_by VARCHAR(64)
);

CREATE TABLE IF NOT EXISTS audit_logs (
    id VARCHAR(64) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    actor_user_id VARCHAR(64),
    actor_email VARCHAR(255),
    actor_role VARCHAR(64),
    action VARCHAR(100) NOT NULL,
    module VARCHAR(64) NOT NULL,
    target_id VARCHAR(64),
    ip_address VARCHAR(45) NOT NULL,
    user_agent TEXT NOT NULL,
    previous_state JSONB,
    new_state JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
