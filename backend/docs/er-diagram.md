erDiagram
    USERS {
        ObjectId _id PK
        string name
        string email UK "stored lowercase"
        string passwordHash "BCrypt, never returned"
        string role "USER, SUPPORT"
        bool active
        date lastLoginAt
        date createdAt
        date updatedAt
    }
    COMPLAINTS {
        ObjectId _id PK
        string complaintNo UK "CMP-2026-000001"
        string title
        string description
        string category
        string priority "LOW, MEDIUM, HIGH"
        string status "OPEN ... CLOSED"
        object createdBy FK "embedded user_ref"
        object assignedTo FK "embedded user_ref"
        object resolution "embedded, null until resolved"
        array comments "embedded entries"
        array history "embedded entries"
        date resolvedAt
        date closedAt
        bool deleted "soft delete"
        date createdAt
        date updatedAt
    }
    COUNTERS {
        string _id PK "complaintNo-2026"
        long seq "last number used"
    }
    REVOKED_TOKENS {
        ObjectId _id PK
        string jti UK
        ObjectId userId FK
        date revokedAt
        date expiresAt "TTL index"
    }
    user_ref {
        ObjectId userId FK
        string name
    }
    complaint_comment {
        object by FK
        string message
        date at
    }
    complaint_history_entry {
        string action
        string fromStatus
        string toStatus
        object performedBy FK
        string remarks
        date at
    }
    complaint_resolution {
        object resolvedBy FK
        string note
        date at
    }

    USERS ||--o{ COMPLAINTS : "createdBy.userId"
    USERS |o--o{ COMPLAINTS : "assignedTo.userId"
    USERS ||--o{ REVOKED_TOKENS : "userId"
    COUNTERS ||--o{ COMPLAINTS : "seq gives complaintNo"
    COMPLAINTS ||--|| user_ref : "createdBy (embedded)"
    COMPLAINTS ||--o| user_ref : "assignedTo (embedded)"
    COMPLAINTS ||--o{ complaint_comment : "comments[] (embedded)"
    COMPLAINTS ||--o{ complaint_history_entry : "history[] (embedded)"
    COMPLAINTS ||--o| complaint_resolution : "resolution (embedded)"