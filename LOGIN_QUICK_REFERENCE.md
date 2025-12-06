# 🔐 Login System Quick Reference

## 🚀 Quick Start

**URL:** `http://localhost:8081/`

You'll be automatically redirected to the login page if you're not logged in.

## 📝 Demo Credentials

| Field | Example |
|-------|---------|
| Email | `student@iare.ac.in` |
| Password | Any 6+ character password |

Or use ANY email ending with `@iare.ac.in`

## ✨ Features at a Glance

| Feature | Details |
|---------|---------|
| **Email Validation** | Must end with `@iare.ac.in` |
| **Password** | Minimum 6 characters |
| **Persistence** | Stays logged in after refresh |
| **Dark Mode** | Works with theme switcher |
| **Mobile Friendly** | Fully responsive |
| **Logout** | Click username in navbar |

## 📱 Login Page UI

```
┌─────────────────────────────────┐
│  🎓 Welcome Back               │
│  Sign in to your LearnHub     │
│                               │
│  Institute Email              │
│  [📧 your.name@iare.ac.in]   │
│                               │
│  Password                     │
│  [🔒 ••••••••] [👁️]          │
│                               │
│  [Sign In →]                  │
│                               │
│  Demo: Use @iare.ac.in emails │
└─────────────────────────────────┘
```

## 🔄 Login Flow

1. Visit app → Redirected to `/login` if not logged in
2. Enter `email@iare.ac.in` and password
3. Click "Sign In"
4. Data saved → Redirected to home page
5. User email shows in navbar
6. Click email/logout icon to logout

## 🛡️ Validation Errors

| Error | When It Appears | Fix |
|-------|-----------------|-----|
| "Email is required" | Empty email field | Enter an email |
| "Email must end with @iare.ac.in" | Wrong domain | Use `@iare.ac.in` |
| "Password is required" | Empty password | Enter a password |
| "Password must be at least 6 characters" | Too short | 6+ characters |

## 💾 Where Data Is Stored

- **Browser's localStorage** under keys:
  - `isLoggedIn` (true/false)
  - `user` (JSON with email and login time)

## 🔑 API Reference for Developers

### useAuth Hook

```tsx
import { useAuth } from "@/components/AuthProvider";

const { isLoggedIn, user, logout, isLoading } = useAuth();
```

**Properties:**
- `isLoggedIn` - Boolean, true if user is logged in
- `user` - Object with `{ email, loginTime }` or null
- `logout()` - Function to logout user
- `isLoading` - Boolean, true while checking session

## 🛣️ Routes

| Route | Status | Notes |
|-------|--------|-------|
| `/login` | Public | Anyone can access |
| `/` | Protected | Redirects to login if not authenticated |
| `/courses` | Protected | Requires login |
| `/instructor` | Protected | Requires login |
| `/quiz` | Protected | Requires login |
| `/certificate` | Protected | Requires login |

## 🎨 Theme Support

Login page automatically respects your theme choice:
- **Light Mode** - Clean, bright interface
- **Dark Mode** - Dark background with light text
- Theme switcher available on login page (top right)

## 🚪 Logout

**Desktop:** Click username in navbar → Click logout icon
**Mobile:** Tap menu → Tap "Logout"

## ⚙️ Browser Storage

**Check logged-in status:**
```javascript
console.log(localStorage.getItem("isLoggedIn"))
```

**View user data:**
```javascript
console.log(JSON.parse(localStorage.getItem("user")))
```

**Clear all auth data:**
```javascript
localStorage.removeItem("isLoggedIn")
localStorage.removeItem("user")
// Then refresh page
```

## 🐛 Common Issues

**Q: Why am I redirected to login?**
- A: You're not logged in or your session expired. Login again.

**Q: Can I use any email?**
- A: No, must end with `@iare.ac.in`

**Q: What's the password?**
- A: Any password with 6+ characters. No verification in demo.

**Q: Where's my data saved?**
- A: In your browser's localStorage. Clears when cache is cleared.

**Q: Can I stay logged in forever?**
- A: Yes, in this demo. In production, you'd add session expiry.

## 📚 Related Files

- `src/pages/Login.tsx` - Login page component
- `src/components/AuthProvider.tsx` - Auth context
- `src/App.tsx` - Route protection logic
- `src/components/layout/Navbar.tsx` - Logout button
- `LOGIN_GUIDE.md` - Full documentation

## 🎯 Next Time

Your next login will be faster because your session persists!

---

**Need help?** Check `LOGIN_GUIDE.md` for detailed documentation.
