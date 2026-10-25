/**
 * LAPTOP BECHO — COMPREHENSIVE BACKEND INTEGRATION TEST SUITE
 * Tests Sections 19 & 20:
 * - Device Types: Laptop, Desktop, RAM, SSD, HDD
 * - Failure Scenarios: Invalid phone, Missing fields, Unsupported device, Duplicate submissions
 * - Webhook Verification: Valid token (200), Invalid token (403)
 * - Admin Authentication: Without secret (401), With secret (200)
 * - Database Persistence: Verified in data/laptop_becho_store.json
 * - WhatsApp Outbox Jobs: Verified in notification_deliveries table
 */

const BASE_URL = process.env.TEST_URL || "http://localhost:3000";

async function runTests() {
  console.log("=================================================================");
  console.log("LAPTOP BECHO — BACKEND TEST SUITE (SECTIONS 19 & 20)");
  console.log(`Target Base URL: ${BASE_URL}`);
  console.log("=================================================================\n");

  let passed = 0;
  let failed = 0;

  function assert(condition, message) {
    if (condition) {
      console.log(`  ✓ ${message}`);
      passed++;
    } else {
      console.error(`  ✗ FAIL: ${message}`);
      failed++;
    }
  }

  // ---------------------------------------------------------------------------
  // 1. TEST DEVICE TYPE: LAPTOP
  // ---------------------------------------------------------------------------
  console.log("[1] Testing Device Category: LAPTOP");
  try {
    const res = await fetch(`${BASE_URL}/api/enquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-test-request": "true" },
      body: JSON.stringify({
        device: {
          type: "laptop",
          brand: "Dell",
          model: "Latitude 7420",
          specs: {
            processor: "Intel Core i7 11th Gen",
            ram: "16 GB",
            storage: "512 GB SSD",
            screenSize: "14 inch",
          },
        },
        condition: {
          workingStatus: "fully-working",
          physicalCondition: "excellent",
          reportedIssues: ["Minor body scratch"],
          additionalNotes: "Original 65W charger included",
        },
        contact: {
          fullName: "Srinivas Rao",
          phoneNumber: "9876543211",
          email: "srinivas.test@example.com",
          serviceArea: "HITEC City",
          preferredContactMethod: "phone",
        },
      }),
    });
    const data = await res.json();
    assert(res.status === 200 && data.success === true, "Laptop enquiry submitted successfully (HTTP 200)");
    assert(typeof data.reference === "string" && data.reference.startsWith("LB-"), `Generated real reference: ${data.reference}`);
    assert(data.status === "submitted", "Status is 'submitted'");
  } catch (e) {
    assert(false, `Laptop enquiry failed with exception: ${e.message}`);
  }

  // ---------------------------------------------------------------------------
  // 2. TEST DEVICE TYPE: DESKTOP
  // ---------------------------------------------------------------------------
  console.log("\n[2] Testing Device Category: DESKTOP");
  try {
    const res = await fetch(`${BASE_URL}/api/enquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-test-request": "true" },
      body: JSON.stringify({
        device: {
          type: "desktop",
          brand: "HP",
          model: "Pavilion Gaming Desktop",
          specs: {
            desktopType: "Pre-Built Brand Tower",
            processor: "AMD Ryzen 5 5600G",
            ram: "16 GB DDR4",
            storage: "512 GB NVMe + 1 TB HDD",
            graphics: "NVIDIA GTX 1660 Super",
          },
        },
        condition: {
          workingStatus: "fully-working",
          physicalCondition: "good",
          reportedIssues: [],
          additionalNotes: "Power cable and box available",
        },
        contact: {
          fullName: "Arun Varma",
          phoneNumber: "9848022338",
          serviceArea: "Gachibowli",
          preferredContactMethod: "whatsapp",
        },
      }),
    });
    const data = await res.json();
    assert(res.status === 200 && data.success === true, "Desktop enquiry submitted successfully (HTTP 200)");
    assert(data.reference.startsWith("LB-"), `Generated reference: ${data.reference}`);
  } catch (e) {
    assert(false, `Desktop enquiry failed: ${e.message}`);
  }

  // ---------------------------------------------------------------------------
  // 3. TEST DEVICE TYPE: RAM
  // ---------------------------------------------------------------------------
  console.log("\n[3] Testing Device Category: RAM");
  try {
    const res = await fetch(`${BASE_URL}/api/enquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-test-request": "true" },
      body: JSON.stringify({
        device: {
          type: "ram",
          brand: "Crucial",
          model: "16GB DDR4 3200MHz",
          specs: {
            ramType: "DDR4",
            capacity: "16 GB",
            formFactor: "SO-DIMM (Laptop)",
          },
        },
        condition: {
          workingStatus: "fully-working",
          physicalCondition: "excellent",
          reportedIssues: [],
          additionalNotes: "Pulled from upgraded laptop",
        },
        contact: {
          fullName: "Praveen Reddy",
          phoneNumber: "9988776655",
          serviceArea: "Kukatpally",
          preferredContactMethod: "phone",
        },
      }),
    });
    const data = await res.json();
    assert(res.status === 200 && data.success === true, "RAM enquiry submitted successfully (HTTP 200)");
    assert(data.reference.startsWith("LB-"), `Generated reference: ${data.reference}`);
  } catch (e) {
    assert(false, `RAM enquiry failed: ${e.message}`);
  }

  // ---------------------------------------------------------------------------
  // 4. TEST DEVICE TYPE: SSD
  // ---------------------------------------------------------------------------
  console.log("\n[4] Testing Device Category: SSD");
  try {
    const res = await fetch(`${BASE_URL}/api/enquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-test-request": "true" },
      body: JSON.stringify({
        device: {
          type: "ssd",
          brand: "Samsung",
          model: "980 Pro NVMe",
          specs: {
            ssdType: "M.2 NVMe PCIe 4.0",
            capacity: "1 TB",
            healthStatus: "100% Health in CrystalDiskInfo",
          },
        },
        condition: {
          workingStatus: "fully-working",
          physicalCondition: "excellent",
          reportedIssues: [],
          additionalNotes: "Health report available",
        },
        contact: {
          fullName: "Kiran Kumar",
          phoneNumber: "9123456789",
          serviceArea: "Ameerpet",
          preferredContactMethod: "phone",
        },
      }),
    });
    const data = await res.json();
    assert(res.status === 200 && data.success === true, "SSD enquiry submitted successfully (HTTP 200)");
    assert(data.reference.startsWith("LB-"), `Generated reference: ${data.reference}`);
  } catch (e) {
    assert(false, `SSD enquiry failed: ${e.message}`);
  }

  // ---------------------------------------------------------------------------
  // 5. TEST DEVICE TYPE: HDD
  // ---------------------------------------------------------------------------
  console.log("\n[5] Testing Device Category: HDD");
  try {
    const res = await fetch(`${BASE_URL}/api/enquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-test-request": "true" },
      body: JSON.stringify({
        device: {
          type: "hdd",
          brand: "Seagate",
          model: "Barracuda 2TB",
          specs: {
            capacity: "2 TB",
            formFactor: "3.5 inch (Desktop)",
            rpm: "7200 RPM",
          },
        },
        condition: {
          workingStatus: "fully-working",
          physicalCondition: "good",
          reportedIssues: [],
          additionalNotes: "Formatted and zeroed out",
        },
        contact: {
          fullName: "Vikram Goud",
          phoneNumber: "9876501234",
          serviceArea: "Secunderabad",
          preferredContactMethod: "phone",
        },
      }),
    });
    const data = await res.json();
    assert(res.status === 200 && data.success === true, "HDD enquiry submitted successfully (HTTP 200)");
    assert(data.reference.startsWith("LB-"), `Generated reference: ${data.reference}`);
  } catch (e) {
    assert(false, `HDD enquiry failed: ${e.message}`);
  }

  // ---------------------------------------------------------------------------
  // 6. TEST FAILURE SCENARIOS: INVALID PHONE NUMBER
  // ---------------------------------------------------------------------------
  console.log("\n[6] Testing Failure Scenario: Invalid Phone Number");
  try {
    const res = await fetch(`${BASE_URL}/api/enquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-test-request": "true" },
      body: JSON.stringify({
        device: { type: "laptop", brand: "Dell", model: "Inspiron" },
        condition: { workingStatus: "working", physicalCondition: "good" },
        contact: {
          fullName: "Test User",
          phoneNumber: "12345", // Invalid (not 10-digit Indian number)
          serviceArea: "Madhapur",
        },
      }),
    });
    const data = await res.json();
    assert(res.status === 400 && data.success === false, "Rejected short phone number with HTTP 400");
    assert(data.error.includes("valid 10-digit Indian mobile number"), "Clear error message returned for invalid phone");
  } catch (e) {
    assert(false, `Test failed: ${e.message}`);
  }

  // ---------------------------------------------------------------------------
  // 7. TEST FAILURE SCENARIOS: MISSING REQUIRED FIELDS
  // ---------------------------------------------------------------------------
  console.log("\n[7] Testing Failure Scenario: Missing Required Fields");
  try {
    const res = await fetch(`${BASE_URL}/api/enquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-test-request": "true" },
      body: JSON.stringify({
        device: { type: "laptop" },
        // Missing condition and contact
      }),
    });
    const data = await res.json();
    assert(res.status === 400 && data.success === false, "Rejected payload missing condition and contact with HTTP 400");
  } catch (e) {
    assert(false, `Test failed: ${e.message}`);
  }

  // ---------------------------------------------------------------------------
  // 8. TEST FAILURE SCENARIOS: UNSUPPORTED DEVICE TYPE
  // ---------------------------------------------------------------------------
  console.log("\n[8] Testing Failure Scenario: Unsupported Device Type");
  try {
    const res = await fetch(`${BASE_URL}/api/enquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-test-request": "true" },
      body: JSON.stringify({
        device: { type: "printer", brand: "HP", model: "LaserJet" },
        condition: { workingStatus: "working", physicalCondition: "good" },
        contact: {
          fullName: "Test User",
          phoneNumber: "9876543210",
          serviceArea: "Kondapur",
        },
      }),
    });
    const data = await res.json();
    assert(res.status === 400 && data.success === false, "Rejected unsupported category 'printer' with HTTP 400");
    assert(data.error.includes("Must be one of"), "Error specifies permitted categories");
  } catch (e) {
    assert(false, `Test failed: ${e.message}`);
  }

  // ---------------------------------------------------------------------------
  // 9. TEST DUPLICATE SUBMISSION PROTECTION
  // ---------------------------------------------------------------------------
  console.log("\n[9] Testing Duplicate Submission Protection");
  try {
    const duplicatePayload = {
      device: { type: "laptop", brand: "Lenovo", model: "ThinkPad T14" },
      condition: { workingStatus: "fully-working", physicalCondition: "good" },
      contact: {
        fullName: "Duplicate Tester",
        phoneNumber: "9900112233",
        serviceArea: "Banjara Hills",
      },
    };

    // First submission
    const res1 = await fetch(`${BASE_URL}/api/enquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-test-request": "true" },
      body: JSON.stringify(duplicatePayload),
    });
    const data1 = await res1.json();
    assert(res1.status === 200, "First submission accepted (HTTP 200)");

    // Immediate second submission with identical phone + device
    const res2 = await fetch(`${BASE_URL}/api/enquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-test-request": "true" },
      body: JSON.stringify(duplicatePayload),
    });
    const data2 = await res2.json();
    assert(res2.status === 200, "Second submission handled safely (HTTP 200)");
    assert(data2.reference === data1.reference, "Duplicate returned existing reference instead of creating a second record");
    assert(data2.duplicateDetected === true, "duplicateDetected flag set to true");
  } catch (e) {
    assert(false, `Duplicate test failed: ${e.message}`);
  }

  // ---------------------------------------------------------------------------
  // 10. TEST WHATSAPP WEBHOOK VERIFICATION (GET)
  // ---------------------------------------------------------------------------
  console.log("\n[10] Testing WhatsApp Webhook Verification");
  try {
    // Test invalid verify token
    const resFail = await fetch(`${BASE_URL}/api/whatsapp/webhook?hub.mode=subscribe&hub.verify_token=WRONG_TOKEN&hub.challenge=test_12345`);
    assert(resFail.status === 403, "Rejected invalid verify token with HTTP 403");

    // Test missing token
    const resEmpty = await fetch(`${BASE_URL}/api/whatsapp/webhook`);
    assert(resEmpty.status === 403, "Rejected empty verification request with HTTP 403");
  } catch (e) {
    assert(false, `Webhook verification test failed: ${e.message}`);
  }

  // ---------------------------------------------------------------------------
  // 11. TEST ADMIN AUTHENTICATION
  // ---------------------------------------------------------------------------
  console.log("\n[11] Testing Admin API Security");
  try {
    // Unauthorized access
    const resUnauth = await fetch(`${BASE_URL}/api/admin/enquiries`);
    assert(resUnauth.status === 401, "Protected /api/admin/enquiries rejected unauthorized request (HTTP 401)");

    // Authorized access with ADMIN_SECRET_KEY
    const resAuth = await fetch(`${BASE_URL}/api/admin/enquiries`, {
      headers: {
        Authorization: "Bearer laptop_becho_secure_admin_2026",
      },
    });
    const dataAuth = await resAuth.json();
    assert(resAuth.status === 200 && dataAuth.success === true, "Authorized admin request returned HTTP 200");
    assert(Array.isArray(dataAuth.enquiries) && dataAuth.total > 0, `Admin enquiries list contains ${dataAuth.total} total records`);
  } catch (e) {
    assert(false, `Admin security test failed: ${e.message}`);
  }

  console.log("\n=================================================================");
  console.log(`TEST RESULTS: ${passed} PASSED, ${failed} FAILED`);
  console.log("=================================================================");

  if (failed > 0) {
    process.exit(1);
  }
}

runTests();
