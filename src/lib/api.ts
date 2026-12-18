import { apiRequest, tokenStore } from '@/lib/http';

export type UserRole = 'STUDENT' | 'INSTRUCTOR' | 'ORG_ADMIN' | 'SUPER_ADMIN';

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  verificationStatus?: 'UNVERIFIED' | 'EMAIL_VERIFIED' | 'PENDING_REVIEW' | 'VERIFIED' | 'REJECTED';
  organizationId: string;
  createdAt: string;
  organization?: { name: string; slug: string };
}

export interface AuthSessionResponse {
  accessToken: string;
  refreshToken: string;
  user: UserProfile;
}

export interface CourseLesson {
  id: string;
  title: string;
  type: 'VIDEO' | 'ARTICLE' | 'QUIZ' | 'ASSIGNMENT';
  durationMinutes?: number;
  orderIndex: number;
  isPreview?: boolean;
  summary?: string;
}

export interface CourseModule {
  id: string;
  title: string;
  orderIndex: number;
  lessons: CourseLesson[];
}

export interface Course {
  id: string;
  slug?: string;
  title: string;
  subtitle?: string;
  description?: string;
  category?: string;
  level?: string;
  priceNaira: number;
  durationLabel?: string;
  thumbnailUrl?: string;
  status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
  modules?: CourseModule[];
  outcomes?: string[];
  instructorName?: string;
  _count?: { enrollments?: number; modules?: number };
}

export interface Enrollment {
  id: string;
  courseId: string;
  status: 'ACTIVE' | 'COMPLETED' | 'CANCELLED';
  progressPercent: number;
  enrolledAt: string;
  completedAt?: string | null;
  course: Course;
  completedLessonIds?: string[];
}

export interface StudentDashboardData {
  activeEnrollments: number;
  completedCourses: number;
  averageProgress: number;
  certificatesEarned: number;
  enrollments: Enrollment[];
}

export interface Assessment {
  id: string;
  title: string;
  description?: string;
  type: 'QUIZ' | 'PRACTICAL' | 'PROJECT';
  dueDate?: string | null;
  maxScore: number;
  courseId: string;
  lessonId?: string;
}

export interface CommerceOrder {
  id: string;
  reference: string;
  amountNaira: number;
  status: 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED';
  createdAt: string;
  course?: { id: string; title: string };
}

export interface CertificateVerificationResult {
  valid: boolean;
  certificateHash: string;
  studentName?: string;
  courseTitle?: string;
  issuedAt?: string;
  organizationName?: string;
}

export const authApi = {
  async login(email: string, password: string): Promise<AuthSessionResponse> {
    const data = await apiRequest<AuthSessionResponse>('/auth/login', {
      method: 'POST',
      skipAuth: true,
      body: JSON.stringify({ email, password }),
    });
    tokenStore.setTokens(data.accessToken, data.refreshToken);
    return data;
  },

  async register(payload: {
    fullName: string;
    email: string;
    password: string;
    organizationSlug?: string;
  }): Promise<AuthSessionResponse> {
    const data = await apiRequest<AuthSessionResponse>('/auth/register', {
      method: 'POST',
      skipAuth: true,
      body: JSON.stringify({
        ...payload,
        organizationSlug: payload.organizationSlug ?? 'merp-academy',
      }),
    });
    tokenStore.setTokens(data.accessToken, data.refreshToken);
    return data;
  },

  me(): Promise<UserProfile> {
    return apiRequest<UserProfile>('/auth/me');
  },

  updateProfile(payload: { fullName: string }): Promise<UserProfile> {
    return apiRequest<UserProfile>('/auth/me', {
      method: 'PATCH',
      body: JSON.stringify(payload),
    });
  },

  changePassword(payload: { currentPassword: string; newPassword: string }): Promise<{ message: string }> {
    return apiRequest<{ message: string }>('/auth/change-password', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async logout(): Promise<void> {
    try {
      await apiRequest('/auth/logout', { method: 'POST' });
    } finally {
      tokenStore.clear();
    }
  },
};

export const coursesApi = {
  list(params?: { category?: string; status?: string }): Promise<Course[]> {
    const query = new URLSearchParams();
    if (params?.category) query.set('category', params.category);
    if (params?.status) query.set('status', params.status);
    const qs = query.toString();
    return apiRequest<Course[]>(`/courses${qs ? `?${qs}` : ''}`, { skipAuth: true });
  },

  search(q: string): Promise<Course[]> {
    return apiRequest<Course[]>(`/courses/search?q=${encodeURIComponent(q)}`, { skipAuth: true });
  },

  getById(courseId: string): Promise<Course> {
    return apiRequest<Course>(`/courses/${encodeURIComponent(courseId)}`, { skipAuth: true });
  },

  getLessonPlayback(lessonId: string): Promise<{ url: string; mimeType?: string }> {
    return apiRequest<{ url: string; mimeType?: string }>(
      `/courses/lessons/${encodeURIComponent(lessonId)}/playback`,
    );
  },
};

export const studentApi = {
  dashboard(): Promise<StudentDashboardData> {
    return apiRequest<StudentDashboardData>('/student/dashboard');
  },

  myEnrollments(): Promise<Enrollment[]> {
    return apiRequest<Enrollment[]>('/enrollments/my');
  },

  getEnrollment(enrollmentId: string): Promise<Enrollment> {
    return apiRequest<Enrollment>(`/enrollments/${encodeURIComponent(enrollmentId)}`);
  },

  enrollInCourse(courseId: string): Promise<Enrollment> {
    return apiRequest<Enrollment>(`/enrollments/courses/${encodeURIComponent(courseId)}`, {
      method: 'POST',
    });
  },

  sendLessonHeartbeat(
    enrollmentId: string,
    lessonId: string,
    payload: { watchedSeconds: number; completed?: boolean },
  ): Promise<{ progressPercent: number }> {
    return apiRequest<{ progressPercent: number }>(
      `/enrollments/${encodeURIComponent(enrollmentId)}/lessons/${encodeURIComponent(lessonId)}/heartbeat`,
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
    );
  },
};

export const assessmentsApi = {
  listByCourse(courseId: string): Promise<Assessment[]> {
    return apiRequest<Assessment[]>(`/assessments/courses/${encodeURIComponent(courseId)}`);
  },

  submit(
    assessmentId: string,
    enrollmentId: string,
    payload: { contentText?: string; submissionUrl?: string },
  ): Promise<{ id: string; status: string }> {
    return apiRequest<{ id: string; status: string }>(
      `/assessments/${encodeURIComponent(assessmentId)}/enrollments/${encodeURIComponent(enrollmentId)}/submit`,
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
    );
  },
};

export const commerceApi = {
  checkout(payload: { courseId: string; couponCode?: string }): Promise<{
    authorizationUrl?: string;
    reference: string;
    orderId: string;
  }> {
    return apiRequest('/commerce/checkout', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  orders(): Promise<CommerceOrder[]> {
    return apiRequest<CommerceOrder[]>('/commerce/orders');
  },
};

export const certificatesApi = {
  verify(hash: string): Promise<CertificateVerificationResult> {
    return apiRequest<CertificateVerificationResult>(
      `/certificates/verify/${encodeURIComponent(hash)}`,
      { skipAuth: true },
    );
  },
};

export const verificationApi = {
  status(): Promise<{ status: string; emailVerified: boolean }> {
    return apiRequest('/verification/status');
  },

  requestEmailVerification(): Promise<{ message: string }> {
    return apiRequest('/verification/email/request', { method: 'POST' });
  },

  confirmEmailVerification(token: string): Promise<{ message: string }> {
    return apiRequest('/verification/email/confirm', {
      method: 'POST',
      body: JSON.stringify({ token }),
    });
  },
};

export interface SupportSession {
  id: string;
  ticketNumber: string;
  status: 'QUEUED' | 'ACTIVE' | 'RESOLVED';
  agentName?: string;
}

export interface SupportMessage {
  id: string;
  sender: 'USER' | 'AGENT' | 'SYSTEM';
  senderName?: string;
  text: string;
  createdAt: string;
}

export const supportApi = {
  createSession(payload: {
    name: string;
    email: string;
    topic: string;
    message: string;
  }): Promise<SupportSession> {
    return apiRequest<SupportSession>('/support/sessions', {
      method: 'POST',
      skipAuth: true,
      body: JSON.stringify(payload),
    });
  },

  listMessages(sessionId: string): Promise<SupportMessage[]> {
    return apiRequest<SupportMessage[]>(
      `/support/sessions/${encodeURIComponent(sessionId)}/messages`,
      { skipAuth: true },
    );
  },

  sendMessage(sessionId: string, text: string): Promise<SupportMessage> {
    return apiRequest<SupportMessage>(
      `/support/sessions/${encodeURIComponent(sessionId)}/messages`,
      {
        method: 'POST',
        skipAuth: true,
        body: JSON.stringify({ text }),
      },
    );
  },
};
