# 🧪 Login System Test Cases

## Test Scenario 1: Valid Login

**Objective:** User can successfully login with valid credentials

**Steps:**
1. Navigate to `http://localhost:8081/`
2. Automatically redirected to `/login`
3. Enter email: `student@iare.ac.in`
4. Enter password: `password123`
5. Click "Sign In"

**Expected Result:**
- ✅ No validation errors
- ✅ Loading spinner appears
- ✅ After ~1.5 seconds, redirected to home page
- ✅ User email appears in navbar
- ✅ Success toast notification appears
- ✅ User data saved to localStorage

---

## Test Scenario 2: Invalid Email Domain

**Objective:** User cannot login with non-@iare.ac.in email

**Steps:**
1. Go to login page
2. Enter email: `student@gmail.com`
3. Enter password: `password123`
4. Click "Sign In"

**Expected Result:**
- ✅ Error message: "Email must end with @iare.ac.in"
- ✅ Form not submitted
- ✅ No redirect
- ✅ Email field highlighted

---

## Test Scenario 3: Missing Email

**Objective:** User must provide an email

**Steps:**
1. Go to login page
2. Leave email empty
3. Enter password: `password123`
4. Click "Sign In"

**Expected Result:**
- ✅ Error message: "Email is required"
- ✅ Form not submitted
- ✅ Focus on email field

---

## Test Scenario 4: Short Password

**Objective:** Password must be at least 6 characters

**Steps:**
1. Go to login page
2. Enter email: `student@iare.ac.in`
3. Enter password: `12345`
4. Click "Sign In"

**Expected Result:**
- ✅ Error message: "Password must be at least 6 characters"
- ✅ Form not submitted
- ✅ Password field highlighted

---

## Test Scenario 5: Missing Password

**Objective:** User must provide a password

**Steps:**
1. Go to login page
2. Enter email: `student@iare.ac.in`
3. Leave password empty
4. Click "Sign In"

**Expected Result:**
- ✅ Error message: "Password is required"
- ✅ Form not submitted

---

## Test Scenario 6: Show/Hide Password

**Objective:** User can toggle password visibility

**Steps:**
1. Go to login page
2. Enter password: `password123`
3. Click eye icon

**Expected Result:**
- ✅ Password becomes visible as plain text
- ✅ Eye icon changes to eye-off icon
- ✅ Click again to hide password
- ✅ Icon changes back to eye

---

## Test Scenario 7: Clear Error on Type

**Objective:** Validation errors disappear when user corrects input

**Steps:**
1. Go to login page
2. Try to submit empty form (see errors)
3. Start typing in email field
4. Password error stays, email error disappears

**Expected Result:**
- ✅ Errors clear as user types
- ✅ Only relevant errors remain

---

## Test Scenario 8: Session Persistence

**Objective:** User stays logged in after page refresh

**Steps:**
1. Login successfully (see user in navbar)
2. Refresh page (Cmd+R or F5)
3. Wait for page to load

**Expected Result:**
- ✅ Still on home page
- ✅ User email still shows in navbar
- ✅ Not redirected to login page

---

## Test Scenario 9: Logout on Desktop

**Objective:** User can logout from navbar (desktop)

**Steps:**
1. Login successfully
2. Look at top-right of navbar
3. See user email with logout icon
4. Click logout icon

**Expected Result:**
- ✅ User data cleared
- ✅ Redirected to login page
- ✅ Navbar disappeared
- ✅ Cannot go back to previous page (redirect to login)

---

## Test Scenario 10: Logout on Mobile

**Objective:** User can logout from mobile menu

**Steps:**
1. Login successfully
2. Resize browser to mobile view
3. Click menu icon (hamburger)
4. Scroll to bottom of menu
5. Click "Logout"

**Expected Result:**
- ✅ Menu closes
- ✅ User data cleared
- ✅ Redirected to login page

---

## Test Scenario 11: Protected Routes

**Objective:** Unauthenticated users cannot access protected routes

**Steps:**
1. Logout or clear localStorage
2. Try to access `http://localhost:8081/courses`
3. Try to access `http://localhost:8081/instructor`
4. Try to access `http://localhost:8081/certificate`

**Expected Result:**
- ✅ All routes redirect to `/login`
- ✅ No content from protected routes visible

---

## Test Scenario 12: Direct URL Access After Logout

**Objective:** Logging out prevents direct URL access to protected pages

**Steps:**
1. Login and note URL (e.g., `http://localhost:8081/courses`)
2. Logout
3. Manually type same URL in address bar
4. Press Enter

**Expected Result:**
- ✅ Redirected to login page
- ✅ Cannot access the course page

---

## Test Scenario 13: Theme on Login Page

**Objective:** Login page respects theme settings

**Steps:**
1. Go to login page
2. Click theme switcher (Sun/Moon icon)
3. Select "Dark"
4. Verify dark theme applied
5. Select "Light"

**Expected Result:**
- ✅ Login page background changes
- ✅ Text colors adjust
- ✅ Theme persists on refresh
- ✅ All form elements visible in both themes

---

## Test Scenario 14: Multiple Email Formats

**Objective:** Any email format with @iare.ac.in domain works

**Steps:**
Test each email:
1. `a@iare.ac.in`
2. `john.doe@iare.ac.in`
3. `student.2024@iare.ac.in`
4. `first.last.middle@iare.ac.in`

**Expected Result:**
- ✅ All emails are accepted
- ✅ No validation error for any of them
- ✅ Can login successfully

---

## Test Scenario 15: Invalid Email Formats (iare.ac.in)

**Objective:** Email domain typos are rejected

**Steps:**
Test each email:
1. `student@iare.ac` (missing .in)
2. `student@iare.ac.com` (wrong domain)
3. `student@ire.ac.in` (missing 'a')
4. `student@iare.in` (missing .ac)

**Expected Result:**
- ✅ All show error: "Email must end with @iare.ac.in"
- ✅ Form not submitted

---

## Test Scenario 16: Simultaneous Form Errors

**Objective:** Multiple validation errors shown together

**Steps:**
1. Go to login page
2. Leave both fields empty
3. Click "Sign In"

**Expected Result:**
- ✅ Error on email: "Email is required"
- ✅ Error on password: "Password is required"
- ✅ Both show at the same time

---

## Test Scenario 17: Loading State

**Objective:** UI shows loading state during login

**Steps:**
1. Enter valid credentials
2. Click "Sign In"
3. Immediately observe the button

**Expected Result:**
- ✅ Button shows "Signing in..."
- ✅ Spinner animation plays
- ✅ Button disabled (cannot click again)
- ✅ Input fields disabled
- ✅ Eye toggle disabled

---

## Test Scenario 18: Toast Notification

**Objective:** Success message appears after login

**Steps:**
1. Login successfully
2. Look at bottom-right corner

**Expected Result:**
- ✅ Toast notification appears
- ✅ Shows "Login Successful"
- ✅ Shows welcome message with username
- ✅ Auto-dismisses after few seconds

---

## Test Scenario 19: User Email in Navbar

**Objective:** Logged-in user's email shows in navbar

**Steps:**
1. Login with email: `john.smith@iare.ac.in`
2. Look at top-right navbar on desktop

**Expected Result:**
- ✅ Shows "john.smith" (part before @)
- ✅ Shows in a styled box
- ✅ Has logout button next to it

---

## Test Scenario 20: Cross-Tab Logout

**Objective:** Verify behavior across multiple browser tabs

**Steps:**
1. Login in Tab 1
2. Open same URL in Tab 2 (should see logged-in content)
3. Logout in Tab 1
4. Go to Tab 2 and try to navigate

**Expected Result:**
- ✅ Tab 1: Successfully logged out, redirected to login
- ✅ Tab 2: Still shows logged-in content (in same session)
- ⚠️ Note: Real-time sync between tabs would require additional implementation

---

## Edge Cases

### Test Case E1: Rapid Form Submission
- Click submit multiple times quickly
- **Expected:** Only one request processes

### Test Case E2: Browser Back Button After Logout
- Logout, then click browser back button
- **Expected:** Redirected to login (not previous page)

### Test Case E3: Email Case Sensitivity
- Try `Student@iare.ac.in` vs `student@iare.ac.in`
- **Expected:** Both should work (emails are case-insensitive)

### Test Case E4: Spaces in Input
- Enter email with leading/trailing spaces: `  student@iare.ac.in  `
- **Expected:** Should be trimmed and work

### Test Case E5: Special Characters in Password
- Password: `P@ssw0rd!`
- **Expected:** Should be accepted

---

## Performance Tests

### PT1: Login Response Time
- Measure time from "Sign In" click to redirect
- **Expected:** ~1.5 seconds (simulated)

### PT2: Page Load After Login
- Measure time to load home page after login
- **Expected:** <2 seconds

### PT3: Logout Response Time
- Measure time from logout click to login page
- **Expected:** <500ms

---

## Browser Compatibility

Test on:
- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## Notes for Testing

- Use browser DevTools Console to check localStorage
- Clear cache between test scenarios if needed
- Test with different screen sizes (responsive design)
- Check theme transition (light ↔ dark)
- Verify no console errors during login flow
