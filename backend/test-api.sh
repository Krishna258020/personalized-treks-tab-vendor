#!/bin/bash

# Trek Vendor Backend API Testing Script
# This script tests all API endpoints to verify functionality

BASE_URL="http://localhost:8002/api"
GREEN='\033[0;32m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}================================${NC}"
echo -e "${BLUE}Trek Vendor API Testing${NC}"
echo -e "${BLUE}================================${NC}\n"

# Test 1: Health Check
echo -e "${BLUE}1. Testing Health Check...${NC}"
RESPONSE=$(curl -s ${BASE_URL}/health)
if echo $RESPONSE | grep -q "success"; then
    echo -e "${GREEN}✓ Health check passed${NC}\n"
else
    echo -e "${RED}✗ Health check failed${NC}\n"
fi

# Test 2: Get All Vendors
echo -e "${BLUE}2. Testing Get All Vendors...${NC}"
RESPONSE=$(curl -s ${BASE_URL}/vendors)
if echo $RESPONSE | grep -q "Hyderabad Treks"; then
    echo -e "${GREEN}✓ Vendors fetched successfully${NC}"
    echo "$RESPONSE" | python3 -m json.tool | head -15
    echo ""
else
    echo -e "${RED}✗ Failed to fetch vendors${NC}\n"
fi

# Test 3: Get Vendor by ID
echo -e "${BLUE}3. Testing Get Vendor by ID (v1)...${NC}"
RESPONSE=$(curl -s ${BASE_URL}/vendors/v1)
if echo $RESPONSE | grep -q "Hyderabad Treks"; then
    echo -e "${GREEN}✓ Vendor details fetched${NC}"
    echo "$RESPONSE" | python3 -m json.tool
    echo ""
else
    echo -e "${RED}✗ Failed to fetch vendor${NC}\n"
fi

# Test 4: Get All Submissions
echo -e "${BLUE}4. Testing Get All Trek Submissions...${NC}"
RESPONSE=$(curl -s ${BASE_URL}/submissions)
if echo $RESPONSE | grep -q "success"; then
    COUNT=$(echo $RESPONSE | python3 -c "import sys, json; print(len(json.load(sys.stdin)['data']))")
    echo -e "${GREEN}✓ Fetched $COUNT submissions${NC}\n"
else
    echo -e "${RED}✗ Failed to fetch submissions${NC}\n"
fi

# Test 5: Get Submissions with Vendor Filter
echo -e "${BLUE}5. Testing Submissions Filter (vendorId=v1)...${NC}"
RESPONSE=$(curl -s "${BASE_URL}/submissions?vendorId=v1")
if echo $RESPONSE | grep -q "success"; then
    COUNT=$(echo $RESPONSE | python3 -c "import sys, json; print(len(json.load(sys.stdin)['data']))")
    echo -e "${GREEN}✓ Fetched $COUNT submissions for Hyderabad Treks${NC}\n"
else
    echo -e "${RED}✗ Failed to fetch filtered submissions${NC}\n"
fi

# Test 6: Get Submissions with Gender Filter
echo -e "${BLUE}6. Testing Submissions Gender Filter (Female)...${NC}"
RESPONSE=$(curl -s "${BASE_URL}/submissions?gender=Female")
if echo $RESPONSE | grep -q "success"; then
    echo -e "${GREEN}✓ Gender filter working${NC}\n"
else
    echo -e "${RED}✗ Gender filter failed${NC}\n"
fi

# Test 7: Search Submissions
echo -e "${BLUE}7. Testing Submissions Search (keyword: Bangalore)...${NC}"
RESPONSE=$(curl -s "${BASE_URL}/submissions?search=Bangalore")
if echo $RESPONSE | grep -q "success"; then
    echo -e "${GREEN}✓ Search functionality working${NC}\n"
else
    echo -e "${RED}✗ Search failed${NC}\n"
fi

# Test 8: Get Submission by ID
echo -e "${BLUE}8. Testing Get Submission by ID (id=1)...${NC}"
RESPONSE=$(curl -s ${BASE_URL}/submissions/1)
if echo $RESPONSE | grep -q "Aditi Rao"; then
    echo -e "${GREEN}✓ Submission details fetched${NC}\n"
else
    echo -e "${RED}✗ Failed to fetch submission${NC}\n"
fi

# Test 9: Get All Deals
echo -e "${BLUE}9. Testing Get All Deals...${NC}"
RESPONSE=$(curl -s ${BASE_URL}/deals)
if echo $RESPONSE | grep -q "success"; then
    COUNT=$(echo $RESPONSE | python3 -c "import sys, json; print(len(json.load(sys.stdin)['data']))")
    echo -e "${GREEN}✓ Fetched $COUNT deals${NC}\n"
else
    echo -e "${RED}✗ Failed to fetch deals${NC}\n"
fi

# Test 10: Create Deal (POST)
echo -e "${BLUE}10. Testing Create Deal (POST)...${NC}"
DEAL_DATA='{
  "submissionId": 1,
  "submittedAt": "13 Nov 2025, 11:20 am",
  "trekId": "PTI240801",
  "submitterDetails": {
    "name": "Aditi Rao",
    "age": 42,
    "gender": "Female",
    "id": "CUST008",
    "phone": "7766554433",
    "email": "aditi.r@example.com"
  },
  "dealFor": {
    "type": "self",
    "name": "For Self",
    "details": {}
  },
  "from": "Bangalore",
  "to": "Coorg",
  "pickupLocation": "MG Road, Bangalore",
  "departureDate": "27 Dec 2025, 08:00",
  "arrivalDate": "29 Dec 2025, 18:00",
  "duration": "3d / 2n",
  "passengers": 1,
  "invoiceAmount": 15000,
  "dealClosed": "2 Jan 2026, 6:30 am",
  "vendorId": "v2"
}'

RESPONSE=$(curl -s -X POST ${BASE_URL}/deals \
  -H "Content-Type: application/json" \
  -d "$DEAL_DATA")

if echo $RESPONSE | grep -q "success"; then
    echo -e "${GREEN}✓ Deal created successfully${NC}"
    echo "$RESPONSE" | python3 -m json.tool
    echo ""
else
    echo -e "${RED}✗ Failed to create deal${NC}"
    echo "$RESPONSE"
    echo ""
fi

# Test 11: Get Deals by Vendor
echo -e "${BLUE}11. Testing Get Deals by Vendor (v2)...${NC}"
RESPONSE=$(curl -s "${BASE_URL}/deals?vendorId=v2")
if echo $RESPONSE | grep -q "success"; then
    COUNT=$(echo $RESPONSE | python3 -c "import sys, json; print(len(json.load(sys.stdin)['data']))")
    echo -e "${GREEN}✓ Fetched $COUNT deals for Bangalore Adventures${NC}\n"
else
    echo -e "${RED}✗ Failed to fetch vendor deals${NC}\n"
fi

echo -e "${BLUE}================================${NC}"
echo -e "${BLUE}Testing Complete!${NC}"
echo -e "${BLUE}================================${NC}"
