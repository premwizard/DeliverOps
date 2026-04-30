/**
 * Backend Functions Testing Suite
 * Tests all Firebase authentication and database functions
 * 
 * Run with: node src/tests/backend-test.js
 */

import { 
  signInWithEmailAndPassword,
  signOut,
  createUserWithEmailAndPassword,
  updateProfile,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/firebase.js';

// Color output for terminal
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};

const log = {
  success: (msg) => console.log(`${colors.green}✓${colors.reset} ${msg}`),
  error: (msg) => console.log(`${colors.red}✗${colors.reset} ${msg}`),
  info: (msg) => console.log(`${colors.blue}ℹ${colors.reset} ${msg}`),
  warn: (msg) => console.log(`${colors.yellow}⚠${colors.reset} ${msg}`),
  title: (msg) => console.log(`\n${colors.cyan}${msg}${colors.reset}\n`),
};

// Test data
const testUser = {
  email: 'test@example.com',
  password: 'Test@12345',
  displayName: 'Test User',
};

const testAdmin = {
  email: 'admin@example.com',
  password: 'Admin@12345',
  displayName: 'Admin User',
  role: 'Admin',
};

const testEmployee = {
  name: 'John Delivery',
  phone: '+1234567890',
  email: 'employee@example.com',
  password: 'Employee@12345',
};

/**
 * Test 1: Firebase Connection
 */
async function testFirebaseConnection() {
  log.title('Test 1: Firebase Connection');
  try {
    log.info(`Auth instance: ${auth ? 'Connected' : 'Failed'}`);
    log.info(`DB instance: ${db ? 'Connected' : 'Failed'}`);
    
    if (auth && db) {
      log.success('Firebase connection successful');
      return true;
    } else {
      log.error('Firebase connection failed');
      return false;
    }
  } catch (error) {
    log.error(`Connection error: ${error.message}`);
    return false;
  }
}

/**
 * Test 2: User Registration
 */
async function testUserRegistration() {
  log.title('Test 2: User Registration');
  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      testUser.email,
      testUser.password
    );
    
    await updateProfile(userCredential.user, {
      displayName: testUser.displayName,
    });

    log.success(`User registered: ${userCredential.user.uid}`);
    log.success(`Email: ${userCredential.user.email}`);
    log.success(`Display Name: ${userCredential.user.displayName}`);

    return userCredential.user.uid;
  } catch (error) {
    if (error.code === 'auth/email-already-in-use') {
      log.warn('User already exists, skipping registration');
      return null;
    }
    log.error(`Registration error: ${error.message}`);
    return null;
  }
}

/**
 * Test 3: User Login
 */
async function testUserLogin() {
  log.title('Test 3: User Login');
  try {
    const result = await signInWithEmailAndPassword(
      auth,
      testUser.email,
      testUser.password
    );

    log.success(`User logged in: ${result.user.uid}`);
    log.success(`Email: ${result.user.email}`);
    log.success(`Display Name: ${result.user.displayName}`);

    return result.user.uid;
  } catch (error) {
    log.error(`Login error: ${error.message}`);
    return null;
  }
}

/**
 * Test 4: Save User to Firestore
 */
async function testSaveUserToFirestore(userId) {
  log.title('Test 4: Save User to Firestore');
  try {
    await setDoc(doc(db, 'users', userId), {
      email: testUser.email,
      displayName: testUser.displayName,
      role: 'Team Leader',
      isActive: true,
      createdAt: new Date(),
    });

    log.success(`User document created in Firestore`);
    return true;
  } catch (error) {
    log.error(`Firestore save error: ${error.message}`);
    return false;
  }
}

/**
 * Test 5: Fetch User from Firestore
 */
async function testFetchUserFromFirestore(userId) {
  log.title('Test 5: Fetch User from Firestore');
  try {
    const docSnapshot = await getDoc(doc(db, 'users', userId));

    if (docSnapshot.exists()) {
      const userData = docSnapshot.data();
      log.success(`User document retrieved`);
      log.info(`Email: ${userData.email}`);
      log.info(`Role: ${userData.role}`);
      log.info(`Active: ${userData.isActive}`);
      return userData;
    } else {
      log.error(`User document not found`);
      return null;
    }
  } catch (error) {
    log.error(`Firestore fetch error: ${error.message}`);
    return null;
  }
}

/**
 * Test 6: Update User Role
 */
async function testUpdateUserRole(userId) {
  log.title('Test 6: Update User Role');
  try {
    await setDoc(
      doc(db, 'users', userId),
      {
        role: 'Manager',
      },
      { merge: true }
    );

    log.success(`User role updated to Manager`);
    return true;
  } catch (error) {
    log.error(`Update error: ${error.message}`);
    return false;
  }
}

/**
 * Test 7: Employee Account Creation
 */
async function testEmployeeAccountCreation() {
  log.title('Test 7: Employee Account Creation');
  try {
    // Generate employee ID
    const timestamp = Math.floor(Date.now() / 1000);
    const random = Math.random().toString(36).substring(2, 11).toUpperCase();
    const employeeId = `EMP-${timestamp}-${random}`;

    // Create employee user
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      testEmployee.email,
      testEmployee.password
    );

    await updateProfile(userCredential.user, {
      displayName: testEmployee.name,
    });

    // Save to employees collection
    await setDoc(doc(db, 'employees', userCredential.user.uid), {
      employeeId,
      name: testEmployee.name,
      phone: testEmployee.phone,
      email: testEmployee.email,
      role: 'employee',
      isActive: true,
      createdAt: new Date(),
    });

    log.success(`Employee account created`);
    log.success(`Employee ID: ${employeeId}`);
    log.success(`Name: ${testEmployee.name}`);
    log.success(`Email: ${testEmployee.email}`);

    return userCredential.user.uid;
  } catch (error) {
    if (error.code === 'auth/email-already-in-use') {
      log.warn('Employee already exists, skipping creation');
      return null;
    }
    log.error(`Employee creation error: ${error.message}`);
    return null;
  }
}

/**
 * Test 8: User Logout
 */
async function testUserLogout() {
  log.title('Test 8: User Logout');
  try {
    await signOut(auth);
    log.success(`User logged out successfully`);
    return true;
  } catch (error) {
    log.error(`Logout error: ${error.message}`);
    return false;
  }
}

/**
 * Test 9: Error Handling
 */
async function testErrorHandling() {
  log.title('Test 9: Error Handling');
  
  // Test invalid login
  try {
    await signInWithEmailAndPassword(
      auth,
      'nonexistent@example.com',
      'wrongpassword'
    );
    log.error('Should have thrown error for invalid credentials');
    return false;
  } catch (error) {
    if (error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential') {
      log.success(`Error handled correctly: ${error.code}`);
    } else {
      log.info(`Error: ${error.code} - ${error.message}`);
    }
  }

  // Test invalid registration (weak password)
  try {
    await createUserWithEmailAndPassword(auth, 'test@test.com', 'weak');
    log.error('Should have thrown error for weak password');
    return false;
  } catch (error) {
    if (error.code === 'auth/weak-password') {
      log.success(`Error handled correctly: ${error.code}`);
      return true;
    }
  }
}

/**
 * Test 10: Auth State Listener
 */
async function testAuthStateListener() {
  log.title('Test 10: Auth State Listener');
  
  return new Promise((resolve) => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        log.success(`Auth state: User logged in (${user.uid})`);
      } else {
        log.success(`Auth state: No user logged in`);
      }
      unsubscribe();
      resolve(true);
    });

    // Timeout after 5 seconds
    setTimeout(() => {
      unsubscribe();
      log.warn(`Auth state listener timed out`);
      resolve(false);
    }, 5000);
  });
}

/**
 * Main test runner
 */
async function runAllTests() {
  console.log(
    `\n${colors.cyan}═══════════════════════════════════════════${colors.reset}`
  );
  console.log(
    `${colors.cyan}     FIREBASE BACKEND FUNCTIONS TEST SUITE${colors.reset}`
  );
  console.log(
    `${colors.cyan}═══════════════════════════════════════════${colors.reset}\n`
  );

  const results = {
    passed: 0,
    failed: 0,
    skipped: 0,
  };

  // Run tests
  const test1 = await testFirebaseConnection();
  if (test1) results.passed++;
  else results.failed++;

  const userId = await testUserRegistration();
  if (userId) results.passed++;
  else results.skipped++;

  const loggedInUserId = await testUserLogin();
  if (loggedInUserId) results.passed++;
  else results.failed++;

  if (loggedInUserId) {
    const saved = await testSaveUserToFirestore(loggedInUserId);
    if (saved) results.passed++;
    else results.failed++;

    const fetched = await testFetchUserFromFirestore(loggedInUserId);
    if (fetched) results.passed++;
    else results.failed++;

    const updated = await testUpdateUserRole(loggedInUserId);
    if (updated) results.passed++;
    else results.failed++;
  }

  const employeeId = await testEmployeeAccountCreation();
  if (employeeId) results.passed++;
  else results.skipped++;

  const loggedOut = await testUserLogout();
  if (loggedOut) results.passed++;
  else results.failed++;

  const errorHandled = await testErrorHandling();
  if (errorHandled) results.passed++;
  else results.failed++;

  const authState = await testAuthStateListener();
  if (authState) results.passed++;
  else results.failed++;

  // Summary
  console.log(
    `\n${colors.cyan}═══════════════════════════════════════════${colors.reset}`
  );
  console.log(`${colors.cyan}                   SUMMARY${colors.reset}`);
  console.log(
    `${colors.cyan}═══════════════════════════════════════════${colors.reset}\n`
  );

  console.log(`${colors.green}Passed:${colors.reset}  ${results.passed}`);
  console.log(`${colors.red}Failed:${colors.reset}  ${results.failed}`);
  console.log(`${colors.yellow}Skipped:${colors.reset} ${results.skipped}`);
  console.log(
    `\n${colors.cyan}═══════════════════════════════════════════${colors.reset}\n`
  );

  const totalTests = results.passed + results.failed + results.skipped;
  const passRate = ((results.passed / (totalTests - results.skipped)) * 100).toFixed(1);

  if (results.failed === 0) {
    log.success(`All tests passed! (${passRate}% pass rate)`);
  } else {
    log.error(`Some tests failed. (${passRate}% pass rate)`);
  }

  process.exit(results.failed > 0 ? 1 : 0);
}

// Run tests
runAllTests().catch((error) => {
  log.error(`Test suite error: ${error.message}`);
  process.exit(1);
});
