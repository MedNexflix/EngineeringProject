# Design Document: Campus Tour Web Application

## Overview

The Campus Tour Web Application is a comprehensive React-based web solution that provides university students and visitors with interactive campus navigation, student services integration, and community features. The system leverages Supabase as the backend-as-a-service platform for data management and real-time functionality, while integrating with Microsoft Entra ID for enterprise authentication and existing university systems.

The application follows a modern React architecture with component-based design, state management using Redux Toolkit, and responsive design principles. This design ensures maintainability, testability, and scalability while providing a seamless cross-browser experience on desktop and mobile web browsers.

## Architecture

### High-Level Architecture

```mermaid
graph TB
    subgraph "Web Client (React)"
        UI[React Components]
        STATE[Redux Store]
        HOOKS[Custom Hooks]
        SERVICES[Service Layer]
    end
    
    subgraph "Authentication"
        ENTRA[Microsoft Entra ID]
        AUTH[Supabase Auth]
    end
    
    subgraph "Backend Services"
        SUPA[Supabase Backend]
        SIS[Student Information System]
        REALTIME[Real-time Services]
    end
    
    subgraph "External Services"
        MAPS[Google Maps API]
        PUSH[Browser Notifications]
    end
    
    UI --> STATE
    UI --> HOOKS
    HOOKS --> SERVICES
    SERVICES --> AUTH
    SERVICES --> SUPA
    SERVICES --> SIS
    AUTH --> ENTRA
    SUPA --> REALTIME
    UI --> MAPS
    UI --> PUSH
```

### Layer Responsibilities

**React Components (UI)**
- Functional React components with hooks
- Responsive design using CSS modules or styled-components
- User interaction handling and event management
- Routing using React Router
- Progressive Web App (PWA) capabilities

**State Management (Redux)**
- Global application state using Redux Toolkit
- Async actions with Redux Thunk or RTK Query
- Normalized state structure for complex data
- Optimistic updates for better UX

**Custom Hooks**
- Reusable business logic encapsulation
- API integration and data fetching
- Real-time subscription management
- Authentication state management

**Service Layer**
- API clients and HTTP request handling
- Local storage and caching strategies
- WebSocket connections for real-time features
- Error handling and retry logic

## Components and Interfaces

### Core Components

#### 1. Authentication Module

**AuthenticationService**
```typescript
interface AuthenticationService {
  signInWithMicrosoft(): Promise<AuthResult>;
  signOut(): Promise<void>;
  getCurrentUser(): User | null;
  onAuthStateChange(callback: (user: User | null) => void): () => void;
  getCurrentUserToken(): Promise<string | null>;
}
```

**Implementation Strategy:**
- Use `@azure/msal-browser` for Microsoft Entra ID integration
- Implement OIDC/OAuth 2.0 flow with PKCE for security
- Store tokens securely using browser's secure storage
- Handle token refresh automatically
- Integrate with Supabase Auth for session management

#### 2. Campus Tour Module

**TourService**
```typescript
interface TourService {
  getAvailableTours(): Promise<TourRoute[]>;
  getTourDetails(tourId: string): Promise<TourRoute>;
  startTour(tourId: string): Promise<void>;
  getCurrentLocation(): Promise<GeolocationPosition>;
  getNearbyPoints(location: LatLng): Promise<LocationPoint[]>;
}
```

**MapController**
```typescript
interface MapController {
  displayRoute(route: TourRoute): Promise<void>;
  showUserLocation(): Promise<void>;
  addLocationMarkers(points: LocationPoint[]): Promise<void>;
  watchLocationUpdates(callback: (location: LatLng) => void): () => void;
}
```

#### 3. Student Services Module

**StudentInfoService**
```typescript
interface StudentInfoService {
  getStudentProfile(): Promise<StudentProfile>;
  getCurrentCourses(): Promise<Course[]>;
  getNotifications(): Promise<Notification[]>;
  syncWithSIS(): Promise<void>;
}
```

**RequestService**
```typescript
interface RequestService {
  submitRequest(type: RequestType, data: Record<string, any>): Promise<string>;
  getUserRequests(): Promise<Request[]>;
  getRequestStatus(requestId: string): Promise<RequestStatus>;
  uploadAttachment(requestId: string, file: File): Promise<void>;
}
```

#### 4. Chat Module

**ChatService**
```typescript
interface ChatService {
  getMessages(chatId: string): AsyncGenerator<Message[]>;
  sendMessage(chatId: string, content: string): Promise<void>;
  createGroupChat(participants: string[]): Promise<string>;
  getUserChats(): Promise<Chat[]>;
  subscribeToChatEvents(callback: (event: ChatEvent) => void): () => void;
}
```

#### 5. Application Module

**ApplicationService**
```typescript
interface ApplicationService {
  getAvailableApplications(): Promise<ApplicationOpportunity[]>;
  submitApplication(appId: string, data: ApplicationData): Promise<void>;
  getUserApplications(): Promise<UserApplication[]>;
  watchApplicationStatus(appId: string, callback: (status: ApplicationStatus) => void): () => void;
}
```

### Data Models

#### Core Models

```typescript
interface LocationPoint {
  id: string;
  name: string;
  description: string;
  coordinates: LatLng;
  imageUrls: string[];
  services: Record<string, string>;
  accessibility: AccessibilityInfo;
  hours: OperatingHours;
}

interface TourRoute {
  id: string;
  name: string;
  description: string;
  waypoints: LocationPoint[];
  estimatedDuration: number; // in minutes
  distance: number; // in meters
  difficulty: DifficultyLevel;
}

interface StudentProfile {
  studentId: string;
  name: string;
  email: string;
  program: string;
  gpa: number;
  currentCourses: Course[];
  status: EnrollmentStatus;
}

interface Message {
  id: string;
  senderId: string;
  content: string;
  timestamp: Date;
  type: MessageType;
  attachments: string[];
}

interface Request {
  id: string;
  type: RequestType;
  title: string;
  description: string;
  status: RequestStatus;
  createdAt: Date;
  attachments: string[];
}
```

### React Component Architecture

```typescript
// Custom Hook for API integration
function useSupabaseQuery<T>(
  query: () => Promise<T>,
  dependencies: any[] = []
): { data: T | null; loading: boolean; error: Error | null } {
  // Implementation with caching and error handling
}

// Service Layer Pattern
class SupabaseService<T> {
  constructor(
    private client: SupabaseClient,
    private tableName: string
  ) {}
  
  async getAll(): Promise<T[]> { /* Implementation */ }
  async getById(id: string): Promise<T | null> { /* Implementation */ }
  async create(item: Omit<T, 'id'>): Promise<T> { /* Implementation */ }
  async update(id: string, updates: Partial<T>): Promise<T> { /* Implementation */ }
  async delete(id: string): Promise<void> { /* Implementation */ }
  
  subscribe(callback: (data: T[]) => void): () => void {
    // Real-time subscription implementation
  }
}
```

## Data Models

### Database Schema (Supabase/PostgreSQL)

#### Core Tables

**users**
- id (uuid, primary key)
- student_id (text, unique)
- email (text, unique)
- name (text)
- program (text)
- enrollment_status (enum)
- created_at (timestamp)
- updated_at (timestamp)

**location_points**
- id (uuid, primary key)
- name (text)
- description (text)
- coordinates (point)
- images (text[])
- services (jsonb)
- accessibility_info (jsonb)
- operating_hours (jsonb)
- created_at (timestamp)

**tour_routes**
- id (uuid, primary key)
- name (text)
- description (text)
- waypoint_ids (uuid[])
- estimated_duration (interval)
- distance (numeric)
- difficulty (enum)
- is_active (boolean)

**chats**
- id (uuid, primary key)
- name (text)
- type (enum: direct, group)
- participants (uuid[])
- created_by (uuid, foreign key)
- created_at (timestamp)

**messages**
- id (uuid, primary key)
- chat_id (uuid, foreign key)
- sender_id (uuid, foreign key)
- content (text)
- message_type (enum)
- attachments (text[])
- created_at (timestamp)

**requests**
- id (uuid, primary key)
- user_id (uuid, foreign key)
- type (enum)
- title (text)
- description (text)
- status (enum)
- attachments (text[])
- created_at (timestamp)
- updated_at (timestamp)

**applications**
- id (uuid, primary key)
- user_id (uuid, foreign key)
- opportunity_id (uuid, foreign key)
- form_data (jsonb)
- status (enum)
- submitted_at (timestamp)

### Row Level Security (RLS) Policies

```sql
-- Users can only access their own data
CREATE POLICY "Users can view own profile" ON users
  FOR SELECT USING (auth.uid() = id);

-- Chat participants can access chat messages
CREATE POLICY "Chat participants can view messages" ON messages
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM chats 
      WHERE chats.id = messages.chat_id 
      AND auth.uid() = ANY(chats.participants)
    )
  );

-- Students can only view their own requests
CREATE POLICY "Students can view own requests" ON requests
  FOR SELECT USING (auth.uid() = user_id);
```

### Real-time Subscriptions

```typescript
// Chat message updates
const { data: messages } = useSupabaseSubscription(
  supabase
    .from('messages')
    .select('*')
    .eq('chat_id', chatId)
    .order('created_at', { ascending: true })
);

// Request status updates
const { data: requests } = useSupabaseSubscription(
  supabase
    .from('requests')
    .select('*')
    .eq('user_id', userId)
);
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Authentication Session Management
*For any* successful authentication, the system should securely store the user session and clear all session data completely upon logout, returning to the login interface.
**Validates: Requirements 1.2, 1.4, 1.5**

### Property 2: Invalid Credential Error Handling  
*For any* invalid credential combination, the system should display appropriate error messages without granting access.
**Validates: Requirements 1.3**

### Property 3: Map Location Display Consistency
*For any* available GPS location, the system should display the user's current position on the map and allow proper zoom and pan interactions.
**Validates: Requirements 2.2, 2.5**

### Property 4: Location Marker Information Display
*For any* location point with available data, tapping its marker should display all available information including name, description, hours, services, and accessibility features when they exist.
**Validates: Requirements 2.4, 4.2, 4.3, 4.4, 4.5**

### Property 5: Tour Route Management
*For any* selected tour route, the system should highlight the path on the map, provide navigation guidance during the tour, track progress, and automatically display location information when waypoints are reached.
**Validates: Requirements 3.2, 3.3, 3.4, 3.5**

### Property 6: Offline Data Synchronization
*For any* offline period followed by connectivity restoration, the system should use cached data during offline mode and synchronize user progress when connection is restored, with server data taking precedence in conflicts.
**Validates: Requirements 5.2, 5.4, 6.5**

### Property 7: Real-time Message Delivery
*For any* message sent to online recipients, the system should deliver it in real-time, and for offline scenarios, queue messages for delivery when connectivity is restored.
**Validates: Requirements 10.2, 10.5**

### Property 8: Chat Content Moderation
*For any* message containing inappropriate content, the chat service should moderate it according to university policies.
**Validates: Requirements 10.4**

### Property 9: Request Tracking and Notification
*For any* submitted request, the system should generate a tracking number with confirmation, and notify the student of any status changes or administrator responses.
**Validates: Requirements 11.2, 11.3, 11.4**

### Property 10: File Attachment Capability
*For any* file up to 10MB, the system should allow it to be attached to requests that require documentation.
**Validates: Requirements 11.5**

### Property 11: Application Deadline Management
*For any* application with deadlines, the system should display countdown timers and send appropriate reminders.
**Validates: Requirements 12.3**

### Property 12: Cross-Browser Functionality Consistency
*For any* core feature, it should work identically across Chrome, Firefox, Safari, and Edge browsers while adapting browser-specific features to their respective capabilities.
**Validates: Requirements 7.1, 7.2**

### Property 13: Browser Permission Handling
*For any* required permission (location, notifications), the system should request access appropriately for the web browser environment.
**Validates: Requirements 7.4**

### Property 14: GPS Update Frequency
*For any* active GPS navigation session, the system should update location every 5 seconds or less.
**Validates: Requirements 8.4**

### Property 15: Student Information Display
*For any* logged-in student, the system should retrieve and display their profile data including enrollment, GPA, and course schedule.
**Validates: Requirements 9.1, 9.2**

### Property 16: University Services Access
*For any* student accessing university services, the system should provide links to registration, financial aid, and academic resources.
**Validates: Requirements 9.4**

## Error Handling

### Error Categories and Strategies

**Network Errors**
- Implement exponential backoff for API retries
- Graceful degradation to cached data when offline
- User-friendly error messages for connectivity issues
- Automatic retry mechanisms for transient failures

**Authentication Errors**
- Clear error messages for invalid credentials
- Automatic token refresh handling
- Secure logout on authentication failures
- Redirect to login screen for expired sessions

**Data Validation Errors**
- Client-side validation before API calls
- Server-side validation with detailed error responses
- Form field highlighting for validation failures
- Progressive disclosure of validation rules

**Permission Errors**
- Clear explanations for required permissions
- Graceful feature degradation when permissions denied
- Settings deep-links for permission management
- Alternative workflows for restricted features

**File Upload Errors**
- File size and type validation
- Progress indicators with cancel capability
- Retry mechanisms for failed uploads
- Clear error messages for unsupported formats

### Error Recovery Patterns

```typescript
class ErrorHandler {
  static async withRetry<T>(
    operation: () => Promise<T>,
    options: { maxRetries?: number; delay?: number } = {}
  ): Promise<T> {
    const { maxRetries = 3, delay = 1000 } = options;
    
    for (let attempt = 0; attempt < maxRetries; attempt++) {
      try {
        return await operation();
      } catch (error) {
        if (attempt === maxRetries - 1) throw error;
        await new Promise(resolve => setTimeout(resolve, delay * (attempt + 1)));
      }
    }
    throw new Error('Max retries exceeded');
  }
}
```

## Testing Strategy

### Dual Testing Approach

The testing strategy employs both unit testing and property-based testing to ensure comprehensive coverage:

**Unit Tests**: Verify specific examples, edge cases, and error conditions
- Authentication flow with valid/invalid credentials
- UI component rendering and interactions  
- API integration points and error scenarios
- Offline/online state transitions
- File upload validation and limits

**Property Tests**: Verify universal properties across all inputs
- Authentication session management across all credential types
- Map interactions work consistently across all location data
- Tour navigation functions properly for all route configurations
- Message delivery works for all message types and network conditions
- Data synchronization maintains consistency across all sync scenarios

### Property-Based Testing Configuration

**Framework**: Use `@fast-check/jest` for property-based testing with React Testing Library for component testing
**Test Configuration**: Minimum 100 iterations per property test to ensure comprehensive input coverage
**Test Tagging**: Each property test references its design document property using the format:
`// Feature: campus-tour, Property {number}: {property_text}`

**Example Property Test Structure**:
```typescript
describe('Property 1: Authentication Session Management', () => {
  // Feature: campus-tour, Property 1: Authentication Session Management
  it('should manage sessions correctly for all credential types', () => {
    fc.assert(fc.property(
      fc.record({
        username: fc.emailAddress(),
        password: fc.string({ minLength: 8 })
      }),
      async (credentials) => {
        // Test authentication, session storage, and logout behavior
      }
    ), { numRuns: 100 });
  });
});
```

### Integration Testing

**End-to-End Scenarios**
- Complete user journey from login to tour completion
- Chat message flow between multiple users in different browser tabs
- Request submission and status tracking workflow
- Application submission and deadline management

**Browser Testing**
- Chrome, Firefox, Safari, and Edge compatibility validation
- Responsive design across different screen sizes
- Browser-specific permission handling
- Performance benchmarks across browsers

### Testing Tools and Frameworks

**React Testing**
- `@testing-library/react` for component testing
- `@testing-library/jest-dom` for DOM assertions
- `@fast-check/jest` for property-based testing
- `msw` (Mock Service Worker) for API mocking
- `cypress` or `playwright` for end-to-end testing

**Backend Testing**
- Supabase local development environment
- Database migration and seed data testing
- API endpoint validation and performance testing
- Real-time subscription behavior verification

Now I need to use the prework tool to analyze the acceptance criteria before writing the correctness properties:

<function_calls>
<invoke name="prework">
<parameter name="featureName">campus-tour