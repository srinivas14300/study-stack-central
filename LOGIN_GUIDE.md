# Login System Documentation

## Overview

A complete authentication system has been implemented for your LearnHub application with:
- Email validation (must end with `@iare.ac.in`)
- Password authentication
- Session persistence using localStorage
- Protected routes that redirect to login if not authenticated
- User profile display in the navbar
- Logout functionality

## Files Created/Modified

### New Files:
1. **`src/pages/Login.tsx`** - Login page component
   - Email and password input fields with validation
   - Show/hide password toggle
   - Real-time error messages
   - Beautiful UI with animations
   - Loading state during login

2. **`src/components/AuthProvider.tsx`** - Authentication context provider
   - Manages user login state globally
   - Persists auth state in localStorage
   - Provides `useAuth()` hook for accessing auth state

### Modified Files:
1. **`src/App.tsx`**
   - Wrapped with `AuthProvider`
   - Added `ProtectedRoute` component to guard pages
   - Login route added (`/login`)
   - Automatic redirect to login if not authenticated

2. **`src/components/layout/Navbar.tsx`**
   - Added user email display (desktop)
   - Added logout button
   - Mobile logout option in menu

## Email Validation

The system validates that emails follow the pattern: `*@iare.ac.in`

### Valid Examples:
- `john.doe@iare.ac.in` ✅
- `abc@iare.ac.in` ✅
- `student123@iare.ac.in` ✅

### Invalid Examples:
- `john@gmail.com` ❌
- `abc@iare.com` ❌
- `user@iare.ac` ❌

## Usage

### For Users:

1. **First Time:**
   - Navigate to `http://localhost:8081/`
   - Automatically redirected to `/login`
   - Enter your institute email (ending with `@iare.ac.in`)
   - Enter any password (minimum 6 characters)
   - Click "Sign In"

2. **Demo Login:**
   - Email: `student@iare.ac.in` (or any `@iare.ac.in` email)
   - Password: `password123` (or any 6+ character password)

3. **Logout:**
   - Click your username in the navbar (desktop)
   - Click the logout icon
   - Or use the mobile menu logout option

### For Developers:

**Access Auth State:**
```tsx
import { useAuth } from "@/components/AuthProvider";

export function MyComponent() {
  const { isLoggedIn, user, logout } = useAuth();
  
  if (!isLoggedIn) return <div>Not logged in</div>;
  
  return (
    <div>
      <p>Welcome, {user?.email}</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

**Protect Routes:**
Routes are already protected by the `ProtectedRoute` component. Unauthenticated users are automatically redirected to `/login`.

## Authentication Flow

```
User visits http://localhost:8081/
    ↓
Is user logged in?
    ├─ No → Redirect to /login
    └─ Yes → Show main app with navbar
    
User fills login form
    ↓
Validate email (@iare.ac.in) and password (6+ chars)
    ↓
Simulate API call (1.5 seconds)
    ↓
Store user data in localStorage
    ↓
Redirect to home page
```

## Data Storage

**localStorage Keys:**
- `isLoggedIn` - Boolean flag (true/false)
- `user` - JSON object with:
  - `email` - User's email
  - `loginTime` - ISO timestamp of login

**Example:**
```javascript
localStorage.getItem("user")
// Output: {"email":"student@iare.ac.in","loginTime":"2025-12-06T22:40:00.000Z"}
```

## Validation Rules

### Email:
- Required
- Must match format: `something@iare.ac.in`
- Shows error: "Email must end with @iare.ac.in"

### Password:
- Required
- Minimum 6 characters
- Shows error: "Password must be at least 6 characters"

## UI Features

✅ **Real-time Validation**
- Errors appear as user types
- Error messages disappear when corrected

✅ **Show/Hide Password**
- Toggle button to reveal password
- Eye icon changes to eye-off

✅ **Loading State**
- Button shows loading spinner
- Inputs disabled during submission
- 1.5 second simulated API delay

✅ **Responsive Design**
- Full desktop layout
- Mobile-optimized
- Touch-friendly buttons

✅ **Dark Mode Support**
- Login page respects theme setting
- Works with light and dark themes

✅ **Smooth Animations**
- Fade and slide animations
- Theme switcher available on login page

## Session Management

- Sessions persist on page refresh
- User stays logged in until logout
- No automatic session expiry (for demo purposes)

## Testing Scenarios

### Valid Login:
1. Email: `test@iare.ac.in`
2. Password: `password`
3. Result: Success → Redirected to home

### Invalid Email:
1. Email: `test@gmail.com`
2. Result: Shows error "Email must end with @iare.ac.in"

### Short Password:
1. Email: `test@iare.ac.in`
2. Password: `12345`
3. Result: Shows error "Password must be at least 6 characters"

### Empty Fields:
1. Click "Sign In" without entering anything
2. Result: Shows error messages for both fields

## Security Notes (For Production)

⚠️ **Current Implementation (Demo):**
- No actual password verification
- No backend API calls
- Credentials stored in localStorage (not secure)
- No token/JWT implementation

🔒 **For Production:**
- Implement proper backend authentication
- Use secure password hashing (bcrypt)
- Implement JWT or session tokens
- Add password reset functionality
- Implement rate limiting on login attempts
- Use HTTPS only
- Add CORS security headers
- Implement logout on all tabs/windows

## Troubleshooting

**Issue: Login page doesn't appear**
- Clear browser cache
- Check that you're not already logged in (check localStorage)
- Verify no errors in browser console

**Issue: Can't login with @iare.ac.in email**
- Verify email format (must be `text@iare.ac.in`)
- Check for typos in domain
- Ensure @ symbol is not duplicated

**Issue: Stuck on loading**
- Wait 1.5 seconds (simulated API delay)
- Check browser console for errors
- Try refreshing page

**Issue: Lost login after refresh**
- Check if `isLoggedIn` key exists in localStorage
- Check if `user` JSON is valid
- Try logging in again

## Next Steps

To enhance the login system:
1. Add "Forgot Password" functionality
2. Add "Sign Up" page for new users
3. Implement actual backend authentication
4. Add social login (Google, GitHub)
5. Add two-factor authentication
6. Implement account verification via email
7. Add user profile page with preferences
8. Add remember me checkbox
