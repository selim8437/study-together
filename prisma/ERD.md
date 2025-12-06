erDiagram
    User ||--o{ Post : "posts (student)"
    User ||--o{ Post : "helpedPosts (helper)"
    User ||--o{ ChatSession : "studentSessions"
    User ||--o{ ChatSession : "helperSessions"
    User ||--o{ Message : "messages"
    User ||--o{ Account : "accounts"
    User ||--o{ Session : "sessions"

    Post ||--o{ ChatSession : "chatSessions"
    Post }o--|| User : "student"
    Post }o--o| User : "helper"

    ChatSession ||--o{ Message : "messages"
    ChatSession }o--|| Post : "post"
    ChatSession }o--|| User : "student"
    ChatSession }o--|| User : "helper"

    Message }o--|| User : "sender"
    Message }o--|| ChatSession : "session"

    Account }o--|| User : "user"
    Session }o--|| User : "user"

    VerificationToken {
      string identifier
      string token
      datetime expires
    }

    Post {
      int id
      string title
      string content
      PostStatus status
      int studentId
      int helperId
      string subject
      string chapter
      datetime createdAt
      datetime updatedAt
    }
