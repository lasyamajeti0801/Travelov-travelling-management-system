-- ==============================================================================
-- TRAVELOV ENTERPRISE DATABASE SCHEMA - INDEXES & PERFORMANCE OPTIMIZATION (V2)
-- B-TREE, COMPOUND INDEXES, AND FULL-TEXT SEARCH VECTORS
-- ==============================================================================

-- 1. AUTHENTICATION & SESSIONS
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_status ON users(status);
CREATE INDEX IF NOT EXISTS idx_user_sessions_user_id ON user_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_user_sessions_token_hash ON user_sessions(token_hash);
CREATE INDEX IF NOT EXISTS idx_user_sessions_refresh_hash ON user_sessions(refresh_token_hash);
CREATE INDEX IF NOT EXISTS idx_login_history_user_id ON login_history(user_id);
CREATE INDEX IF NOT EXISTS idx_login_history_created_at ON login_history(created_at DESC);

-- 2. DESTINATIONS & GEOGRAPHY
CREATE INDEX IF NOT EXISTS idx_destinations_category ON destinations(category);
CREATE INDEX IF NOT EXISTS idx_destinations_state ON destinations(state);
CREATE INDEX IF NOT EXISTS idx_destinations_lat_lng ON destinations(latitude, longitude);
CREATE INDEX IF NOT EXISTS idx_destinations_budget_tier ON destinations(ideal_budget_tier);
CREATE INDEX IF NOT EXISTS idx_dest_weather_dest_month ON destination_weather_profiles(destination_id, month);

-- 3. TRIPS & ITINERARIES
CREATE INDEX IF NOT EXISTS idx_trips_organizer_id ON trips(organizer_id);
CREATE INDEX IF NOT EXISTS idx_trips_status ON trips(status);
CREATE INDEX IF NOT EXISTS idx_trips_dates ON trips(start_date, end_date);
CREATE INDEX IF NOT EXISTS idx_trips_destination_city ON trips(destination_city);
CREATE INDEX IF NOT EXISTS idx_trip_members_trip_id ON trip_members(trip_id);
CREATE INDEX IF NOT EXISTS idx_trip_members_user_id ON trip_members(user_id);
CREATE INDEX IF NOT EXISTS idx_trip_invitations_code ON trip_invitations(invite_code);
CREATE INDEX IF NOT EXISTS idx_itineraries_trip_id ON itineraries(trip_id);
CREATE INDEX IF NOT EXISTS idx_itinerary_items_itinerary_day ON itinerary_items(itinerary_id, day_number, sort_order);
CREATE INDEX IF NOT EXISTS idx_itinerary_items_category ON itinerary_items(category);

-- 4. HOTELS & RESTAURANTS
CREATE INDEX IF NOT EXISTS idx_hotels_destination_id ON hotels(destination_id);
CREATE INDEX IF NOT EXISTS idx_hotels_city ON hotels(city);
CREATE INDEX IF NOT EXISTS idx_hotels_star_rating ON hotels(star_rating);
CREATE INDEX IF NOT EXISTS idx_hotels_pricing ON hotels(min_price_per_night, max_price_per_night);
CREATE INDEX IF NOT EXISTS idx_hotel_rooms_hotel_id ON hotel_rooms(hotel_id);
CREATE INDEX IF NOT EXISTS idx_restaurants_destination_id ON restaurants(destination_id);
CREATE INDEX IF NOT EXISTS idx_restaurants_city ON restaurants(city);
CREATE INDEX IF NOT EXISTS idx_restaurants_price_tier ON restaurants(price_tier);
CREATE INDEX IF NOT EXISTS idx_restaurant_menus_restaurant_id ON restaurant_menus(restaurant_id);

-- 5. ATTRACTIONS & ACTIVITIES
CREATE INDEX IF NOT EXISTS idx_tourist_places_destination_id ON tourist_places(destination_id);
CREATE INDEX IF NOT EXISTS idx_tourist_places_category ON tourist_places(category);
CREATE INDEX IF NOT EXISTS idx_tourist_places_popularity ON tourist_places(popularity_score DESC);
CREATE INDEX IF NOT EXISTS idx_activities_destination_id ON activities(destination_id);
CREATE INDEX IF NOT EXISTS idx_activities_category ON activities(category);
CREATE INDEX IF NOT EXISTS idx_activities_price ON activities(price_per_person);

-- 6. TRANSPORTATION & GRAPH
CREATE INDEX IF NOT EXISTS idx_transit_schedules_origin_dest ON transit_schedules(origin_city, destination_city, mode);
CREATE INDEX IF NOT EXISTS idx_transit_schedules_provider ON transit_schedules(provider_id);
CREATE INDEX IF NOT EXISTS idx_transit_schedules_departure ON transit_schedules(departure_time);
CREATE INDEX IF NOT EXISTS idx_internal_map_edges_from_to ON internal_map_edges(from_node_id, to_node_id);

-- 7. BOOKINGS & PAYMENTS
CREATE INDEX IF NOT EXISTS idx_bookings_user_id ON bookings(user_id);
CREATE INDEX IF NOT EXISTS idx_bookings_trip_id ON bookings(trip_id);
CREATE INDEX IF NOT EXISTS idx_bookings_ref_code ON bookings(booking_reference_code);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status);
CREATE INDEX IF NOT EXISTS idx_booking_items_booking_id ON booking_items(booking_id);
CREATE INDEX IF NOT EXISTS idx_payment_transactions_booking ON payment_transactions(booking_id);
CREATE INDEX IF NOT EXISTS idx_payment_transactions_user ON payment_transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_user_wallets_user_id ON user_wallets(user_id);
CREATE INDEX IF NOT EXISTS idx_wallet_ledger_wallet_id ON wallet_ledger(wallet_id);
CREATE INDEX IF NOT EXISTS idx_coupons_code ON coupons(code);

-- 8. EXPENSES & COLLABORATION
CREATE INDEX IF NOT EXISTS idx_expenses_trip_id ON expenses(trip_id);
CREATE INDEX IF NOT EXISTS idx_expenses_payer ON expenses(payer_user_id);
CREATE INDEX IF NOT EXISTS idx_expense_splits_expense_id ON expense_splits(expense_id);
CREATE INDEX IF NOT EXISTS idx_expense_splits_user_id ON expense_splits(user_id);
CREATE INDEX IF NOT EXISTS idx_group_polls_trip_id ON group_polls(trip_id);
CREATE INDEX IF NOT EXISTS idx_chat_messages_trip_created ON chat_messages(trip_id, created_at ASC);

-- 9. REVIEWS, NOTIFICATIONS & AUDIT
CREATE INDEX IF NOT EXISTS idx_reviews_target ON reviews(target_type, target_id);
CREATE INDEX IF NOT EXISTS idx_reviews_user_id ON reviews(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_user_unread ON notifications(user_id, is_read);
CREATE INDEX IF NOT EXISTS idx_audit_logs_actor ON audit_logs(actor_user_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_module ON audit_logs(module);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created_at ON audit_logs(created_at DESC);
