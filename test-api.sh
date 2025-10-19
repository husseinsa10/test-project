#!/bin/bash

# Test script for Custom Services API
# Make sure the application is running on localhost:3000

BASE_URL="http://localhost:3000"

echo "Testing Custom Services API..."
echo "================================"

# Test 1: Login with seeded admin user
echo "1. Logging in with admin user..."
LOGIN_RESPONSE=$(curl -s -X POST $BASE_URL/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "admin123"
  }')

echo "Login Response: $LOGIN_RESPONSE"
TOKEN=$(echo $LOGIN_RESPONSE | grep -o '"access_token":"[^"]*"' | cut -d'"' -f4)
echo "Token: $TOKEN"
echo ""

# Test 2: Register a new user
echo "2. Registering a new user..."
REGISTER_RESPONSE=$(curl -s -X POST $BASE_URL/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "firstName": "Test",
    "lastName": "User"
  }')

echo "Register Response: $REGISTER_RESPONSE"
echo ""

# Test 3: Get all items (seeded data)
echo "3. Getting all items..."
ITEMS_RESPONSE=$(curl -s -X GET $BASE_URL/items \
  -H "Authorization: Bearer $TOKEN")

echo "Items Response: $ITEMS_RESPONSE"
# Extract the first item ID from the response
ITEM_ID=$(echo $ITEMS_RESPONSE | grep -o '"id":"[^"]*"' | head -1 | cut -d'"' -f4)
echo "Using Item ID: $ITEM_ID"
echo ""

# Test 4: Create an order with seeded item
echo "4. Creating an order..."
ORDER_RESPONSE=$(curl -s -X POST $BASE_URL/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d "{
    \"itemId\": \"$ITEM_ID\",
    \"quantity\": 2
  }")

echo "Order Response: $ORDER_RESPONSE"
echo ""

# Test 5: Get user's orders
echo "5. Getting user orders..."
ORDERS_RESPONSE=$(curl -s -X GET $BASE_URL/orders \
  -H "Authorization: Bearer $TOKEN")

echo "Orders Response: $ORDERS_RESPONSE"
echo ""

# Test 6: Get all users
echo "6. Getting all users..."
USERS_RESPONSE=$(curl -s -X GET $BASE_URL/users \
  -H "Authorization: Bearer $TOKEN")

echo "Users Response: $USERS_RESPONSE"
echo ""

echo "API testing completed!"
