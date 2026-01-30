# Manager Broadcast Message Feature - UI/UX PRD

## Overview
This feature allows property managers to send broadcast messages to their tenants. Messages appear in a carousel on the tenant dashboard and can be managed through dedicated screens.

---

## 1. Design System

### Priority Colors
| Priority | Primary Color | Background Color | Usage |
|----------|---------------|------------------|-------|
| INFO | `#3F87DC` (info) | `#ECF7FB` (infoBackground) | General announcements |
| WARNING | `#FFC800` (warning) | `#FFF9E8` (warningBackground) | Important notices |
| URGENT | `#DC2525` (error) | `#FFF0ED` (errorBackground) | Critical alerts |

### Status Indicators
| Status | Color | Description |
|--------|-------|-------------|
| Active | `#2CC86D` (success) | Message is live and visible |
| Expired | `#9FA1BA` (secondaryText) | Past expiration date |
| Unread | `#2F61D5` (primary) | Tenant hasn't read yet |
| Dismissed | `#9FA1BA` (secondaryText) | Tenant dismissed from view |

---

## 2. Tenant UI Components

### 2.1 Manager Messages Carousel (Dashboard)

**Location:** Tenant Dashboard, below Welcome component, above Payment Summary

**Component:** `ManagerMessagesCarousel.tsx`

**Behavior:**
- Only renders if there are active (non-dismissed, non-expired) messages
- Horizontal scrollable cards with snap-to-card behavior
- Pagination dots shown when multiple messages exist
- Tapping a card marks it as read and navigates to action URL if present

**Card Layout:**
```
┌────────────────────────────────────────────────┐
│ [PRIORITY BADGE]                          [X] │
│                                                │
│ ● Message Title (bold if unread)               │
│                                                │
│ Message content preview (2 lines max)...       │
│                                                │
│ ─────────────────────────────────────────────  │
│ [Avatar] Manager Name            2 hours ago   │
│                                                │
│                          Tap to view  >        │
└────────────────────────────────────────────────┘
```

**Visual Specs:**
- Card width: Screen width - 32px (16px margin each side)
- Border radius: 14px
- Left border: 4px (priority color)
- Shadow: `rgba(222, 227, 241, 0.1)` with offset (0, 2)
- Unread indicator: 8px blue dot next to title

**Priority Badge:**
- Rounded pill shape (12px radius)
- Icon + text layout
- Icons: `information-circle` (INFO), `alert` (WARNING), `alert-circle` (URGENT)

**Dismiss Button:**
- Top-right corner
- 18px close icon
- Subtle background on press

---

### 2.2 Broadcast History Screen

**Location:** `/(authenticated)/tenant/broadcast`

**Access:** "View All" button in carousel header

**Screen Layout:**
```
┌────────────────────────────────────────────────┐
│  ← Manager Messages                            │
├────────────────────────────────────────────────┤
│                                                │
│  ┌──────────────────────────────────────────┐  │
│  │ [PRIORITY]              [Unread] [Status]│  │
│  │                                          │  │
│  │ Message Title                            │  │
│  │                                          │  │
│  │ Full message content (3 lines)...        │  │
│  │                                          │  │
│  │ ──────────────────────────────────────── │  │
│  │ [Avatar] Manager    Jan 15, 2026 2:30 PM │  │
│  │                                          │  │
│  │ ──────────────────────────────────────── │  │
│  │ [✓ Mark as Read]  [✕ Dismiss]            │  │
│  └──────────────────────────────────────────┘  │
│                                                │
│  ┌──────────────────────────────────────────┐  │
│  │ (Next message card...)                   │  │
│  └──────────────────────────────────────────┘  │
│                                                │
└────────────────────────────────────────────────┘
```

**Features:**
- Pull-to-refresh functionality
- Shows ALL messages (including dismissed/expired)
- Inactive cards (dismissed/expired) shown at 60% opacity
- Action buttons only shown for active messages

**Status Badges:**
| Badge | Background | Text Color |
|-------|------------|------------|
| Unread | Primary | White |
| Dismissed | Subtle gray | Secondary text |
| Expired | Error background | Error color |

---

## 3. Manager UI Components

### 3.1 Broadcast List Screen

**Location:** `/(authenticated)/manager/broadcast`

**Access:** "Broadcast" quick action button on Manager Home

**Screen Layout:**
```
┌────────────────────────────────────────────────┐
│  ← Broadcasts                                  │
├────────────────────────────────────────────────┤
│                                                │
│  ┌──────────────────────────────────────────┐  │
│  │ [WARNING]                    ● Active    │  │
│  │                                          │  │
│  │ Rent Due Reminder                        │  │
│  │                                          │  │
│  │ Please remember that rent is due on...   │  │
│  │                                          │  │
│  │ 👥 All Tenants                           │  │
│  │                                          │  │
│  │ ┌────────┬────────┬────────┐             │  │
│  │ │   12   │   8    │   2    │             │  │
│  │ │  SENT  │  READ  │DISMISS │             │  │
│  │ └────────┴────────┴────────┘             │  │
│  │                                          │  │
│  │ Expires: Feb 15, 2026    [⏱] [🗑]       │  │
│  └──────────────────────────────────────────┘  │
│                                                │
└────────────────────────────────────────────────┘
                                          [+ FAB]
```

**Stats Section:**
- 3-column layout with dividers
- Large number (18px bold)
- Small uppercase label below

**Action Buttons:**
| Button | Icon | Color | Action |
|--------|------|-------|--------|
| Expire | `time-outline` | Warning | Shows confirmation, sets isActive=false |
| Delete | `trash-outline` | Error | Shows confirmation, permanently deletes |

**FAB (Floating Action Button):**
- Position: Bottom-right, 20px from edges
- Size: 56x56px
- Color: Primary
- Icon: Plus sign
- Shadow: Primary color with 0.4 opacity

**Empty State:**
```
┌────────────────────────────────────────────────┐
│                                                │
│              📢 (bullhorn icon)                │
│                                                │
│           No Broadcasts Yet                    │
│                                                │
│    Create your first broadcast message to      │
│    send announcements to your tenants.         │
│                                                │
│         [+ Create Broadcast]                   │
│                                                │
└────────────────────────────────────────────────┘
```

---

### 3.2 Create Broadcast Screen

**Location:** `/(authenticated)/manager/broadcast/create`

**Screen Layout:**
```
┌────────────────────────────────────────────────┐
│  ← Create Broadcast                            │
├────────────────────────────────────────────────┤
│                                                │
│  Title *                                       │
│  ┌──────────────────────────────────────────┐  │
│  │ Enter message title                      │  │
│  └──────────────────────────────────────────┘  │
│                                                │
│  Message *                                     │
│  ┌──────────────────────────────────────────┐  │
│  │                                          │  │
│  │ Enter your message...                    │  │
│  │                                          │  │
│  │                                          │  │
│  └──────────────────────────────────────────┘  │
│                                    1234/2000   │
│                                                │
│  Priority *                                    │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐          │
│  │ ● Info  │ │ ● Warn  │ │ ● Urgent│          │
│  └─────────┘ └─────────┘ └─────────┘          │
│                                                │
│  Send To *                                     │
│  ┌──────────────────────────────────────────┐  │
│  │ 👥 All Tenants                        ✓  │  │
│  └──────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────┐  │
│  │ 🏢 Specific Property                     │  │
│  └──────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────┐  │
│  │ 👤 Select Tenants                        │  │
│  └──────────────────────────────────────────┘  │
│                                                │
│  (Conditional: Property/Tenant selection)      │
│                                                │
│  Expires On *                                  │
│  ┌──────────────────────────────────────────┐  │
│  │ 📅 Wed, Feb 5, 2026                      │  │
│  └──────────────────────────────────────────┘  │
│                                                │
│  Action URL (Optional)                         │
│  ┌──────────────────────────────────────────┐  │
│  │ e.g., /(authenticated)/tenant/payments   │  │
│  └──────────────────────────────────────────┘  │
│  Deep link that opens when tenant taps...      │
│                                                │
│  ┌──────────────────────────────────────────┐  │
│  │           ✈ Send Broadcast               │  │
│  └──────────────────────────────────────────┘  │
│                                                │
└────────────────────────────────────────────────┘
```

**Form Fields:**

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| Title | TextInput | Yes | Max 255 chars |
| Message | TextArea | Yes | Max 2000 chars |
| Priority | Radio group | Yes | INFO/WARNING/URGENT |
| Target Type | Radio list | Yes | See options below |
| Property | Selection list | Conditional | When SPECIFIC_PROPERTY |
| Tenants | Multi-select list | Conditional | When SINGLE/MULTIPLE_TENANTS |
| Expires On | Date picker | Yes | Must be future date |
| Action URL | TextInput | No | Max 500 chars |

**Target Type Options:**
| Option | Icon | Description |
|--------|------|-------------|
| All Tenants | `people` | Send to all connected tenants |
| Specific Property | `business` | Send to all tenants in a property |
| Select Tenants | `person-add` | Choose individual tenants |

**Priority Selection:**
- Horizontal row of 3 options
- Each option shows colored dot + label
- Selected option has 2px colored border

**Conditional Sections:**
- Property list appears when "Specific Property" selected
- Tenant multi-select appears when "Select Tenants" selected
- Both show checkmark icon for selected items

---

## 4. Navigation Flow

```
Manager Home
    │
    └── [Broadcast Button] ──→ Broadcast List
                                    │
                                    ├── [FAB / Create Button] ──→ Create Broadcast
                                    │                                    │
                                    │                                    └── [Send] ──→ Back to List
                                    │
                                    ├── [Expire Button] ──→ Confirmation ──→ Update Card
                                    │
                                    └── [Delete Button] ──→ Confirmation ──→ Remove Card


Tenant Dashboard
    │
    └── Carousel ──→ [Tap Card] ──→ Action URL (if set)
           │                    └── Mark as Read
           │
           ├── [Dismiss X] ──→ Remove from Carousel
           │
           └── [View All] ──→ Broadcast History
                                    │
                                    ├── [Mark as Read] ──→ Update Status
                                    │
                                    └── [Dismiss] ──→ Update Status
```

---

## 5. API Integration

### Tenant APIs
```typescript
// Get active messages for carousel
GET /api/v1/broadcast/tenant/messages

// Get all messages for history
GET /api/v1/broadcast/tenant/messages/all

// Mark as read
PUT /api/v1/broadcast/tenant/messages/{id}/read

// Dismiss message
PUT /api/v1/broadcast/tenant/messages/{id}/dismiss

// Get unread count (for badge)
GET /api/v1/broadcast/tenant/messages/unread-count
```

### Manager APIs
```typescript
// Create broadcast
POST /api/v1/broadcast/messages
Body: CreateBroadcastRequest

// List all broadcasts
GET /api/v1/broadcast/messages

// Get broadcast details
GET /api/v1/broadcast/messages/{id}

// Expire broadcast early
PUT /api/v1/broadcast/messages/{id}/expire

// Delete broadcast
DELETE /api/v1/broadcast/messages/{id}
```

---

## 6. TypeScript Types

```typescript
// api/broadcast/types.ts

enum BroadcastPriority {
  INFO = "INFO",
  WARNING = "WARNING",
  URGENT = "URGENT"
}

enum BroadcastTargetType {
  SINGLE_TENANT = "SINGLE_TENANT",
  MULTIPLE_TENANTS = "MULTIPLE_TENANTS",
  SPECIFIC_PROPERTY = "SPECIFIC_PROPERTY",
  ALL_TENANTS = "ALL_TENANTS"
}

interface CreateBroadcastRequest {
  title: string;
  content: string;
  priority: BroadcastPriority;
  targetType: BroadcastTargetType;
  targetPropertyId?: string;
  targetTenantIds?: string[];
  actionUrl?: string;
  expiresAt: string; // ISO date
}

interface BroadcastMessage {
  id: string;
  title: string;
  content: string;
  priority: string;
  targetType: string;
  targetPropertyId: string | null;
  targetPropertyName: string | null;
  actionUrl: string | null;
  expiresAt: string;
  isActive: boolean;
  isExpired: boolean;
  createdAt: string;
  updatedAt: string;
  managerId: string;
  managerName: string;
  totalRecipients: number;
  readCount: number;
  dismissedCount: number;
}

interface TenantBroadcastMessage {
  id: string;
  messageId: string;
  title: string;
  content: string;
  priority: string;
  actionUrl: string | null;
  expiresAt: string;
  createdAt: string;
  managerId: string;
  managerName: string;
  managerPhoto: string | null;
  isRead: boolean;
  readAt: string | null;
  isDismissed: boolean;
  dismissedAt: string | null;
}
```

---

## 7. Component Files Reference

| Component | File Path |
|-----------|-----------|
| API Functions | `api/broadcast/index.ts` |
| Types | `api/broadcast/types.ts` |
| Tenant Carousel | `components/authenticated/tenant/ManagerMessagesCarousel.tsx` |
| Tenant History | `app/(authenticated)/tenant/broadcast/index.tsx` |
| Manager List | `app/(authenticated)/manager/broadcast/index.tsx` |
| Manager Create | `app/(authenticated)/manager/broadcast/create.tsx` |

---

## 8. Accessibility Notes

- All interactive elements have minimum 44x44px touch targets
- Priority colors have sufficient contrast ratios
- Icons paired with text labels for screen readers
- Form inputs have proper labels
- Loading and error states clearly communicated

---

## 9. Testing Scenarios

1. **Manager creates broadcast to all tenants** - Verify all tenants see it
2. **Manager creates broadcast to specific property** - Only property tenants receive
3. **Tenant marks message as read** - Read timestamp updated, visual changes
4. **Tenant dismisses message** - Removed from carousel, visible in history
5. **Manager expires broadcast early** - Disappears from tenant carousel
6. **Message expires naturally** - Auto-hidden after expiration date
7. **Empty states** - Proper UI when no messages exist
8. **Pull-to-refresh** - Data refreshes on both screens
