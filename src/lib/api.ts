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
  type?: 'VIDEO' | 'ARTICLE' | 'QUIZ' | 'ASSIGNMENT';
  durationSeconds: number;
  sortOrder: number;
  isPreview?: boolean;
  summary?: string;
}

export interface CourseModule {
  id: string;
  title: string;
  sortOrder: number;
  unlockAfter?: number;
  lessons: CourseLesson[];
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  description?: string;
  category?: string;
  level?: string;
  priceCents: number;
  currency: string;
  durationLabel?: string;
  thumbnailUrl?: string | null;
  status: 'DRAFT' | 'COMING_SOON' | 'PUBLISHED' | 'ARCHIVED';
  modules?: CourseModule[];
  outcomes?: string[];
  instructorName?: string;
  instructor?: { id: string; fullName: string };
  _count?: { enrollments?: number; modules?: number };
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface Enrollment {
  id: string;
  courseId: string;
  status: 'ENROLLED' | 'ACTIVE' | 'COMPLETED' | 'CANCELLED';
  progressPercent: number;
  enrolledAt?: string;
  lastActivityAt?: string;
  completedAt?: string | null;
  course: Course;
  completedLessonIds?: string[];
  certificate?: { verificationHash: string; issuedAt: string } | null;
}

export interface StudentDashboardData {
  user?: {
    id: string;
    fullName: string;
    email: string;
    verificationStatus?: string;
  } | null;
  requiresVerification?: boolean;
  activeEnrollmentsCount: number;
  completedCount: number;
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
  providerRef?: string | null;
  reference?: string;
  amountCents: number;
  currency: string;
  status: 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED';
  createdAt: string;
  course?: { id: string; title: string; slug?: string };
}

export interface CertificateVerificationResult {
  valid: boolean;
  certificateHash: string;
  studentName?: string;
  courseTitle?: string;
  issuedAt?: string;
  organizationName?: string;
}

export interface SiteConfigData {
  promo: {
    enabled: boolean;
    badge: string;
    message: string;
    ctaLabel: string;
    ctaHref: string;
  };
  hero: {
    eyebrow: string;
    quickSearchTopics: string[];
    disciplines: Array<{
      label: string;
      badge: string;
      outcome: string;
      description: string;
      courseId?: string;
    }>;
  };
  merp500: {
    eyebrow: string;
    headlinePrefix: string;
    headlineAccent: string;
    headlineSuffix: string;
    description: string;
    ctaLabel: string;
    sprintWeeks: Array<{
      id: string;
      label: string;
      title: string;
      detail: string;
      deliverable: string;
    }>;
  };
  testimonials: Array<{
    name: string;
    role: string;
    track: string;
    quote: string;
    avatarUrl?: string;
    rating?: number;
    cohort?: string;
    featured?: boolean;
  }>;
  faqs: Array<{
    question: string;
    answer: string;
  }>;
  sections: {
    showPromoBanner: boolean;
    showToolsStrip: boolean;
    showMerp500Band: boolean;
    showTeamsSection: boolean;
    showAlumniSection: boolean;
    showFaqSection: boolean;
  };
  categories?: Array<{
    slug: string;
    name: string;
    category: string;
    description: string;
  }>;
  about?: {
    eyebrow: string;
    headlinePrefix: string;
    headlineAccent: string;
    description: string;
    audienceEyebrow: string;
    audienceTitle: string;
    audienceAccent: string;
    audienceDescription: string;
  };
  contact?: {
    eyebrow: string;
    headlinePrefix: string;
    headlineAccent: string;
    description: string;
    admissionsEmail: string;
    teamsEmail: string;
    studioHours: string;
    slaNote: string;
    topics: Array<{
      id: string;
      label: string;
      placeholder: string;
    }>;
  };
  version?: number;
  updatedAt?: string;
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
  async list(params?: { page?: number; limit?: number; category?: string }): Promise<Course[]> {
    const query = new URLSearchParams();
    if (params?.page) query.set('page', String(params.page));
    if (params?.limit) query.set('limit', String(params.limit));
    const qs = query.toString();
    const res = await apiRequest<PaginatedResponse<Course> | Course[]>(
      `/public/courses${qs ? `?${qs}` : ''}`,
      { skipAuth: true },
    );
    const items = Array.isArray(res) ? res : res.items ?? [];
    if (params?.category && params.category !== 'All') {
      return items.filter((c) => c.category === params.category);
    }
    return items;
  },

  search(q: string): Promise<Course[]> {
    return apiRequest<Course[]>(`/public/courses/search?q=${encodeURIComponent(q)}`, {
      skipAuth: true,
    });
  },

  getById(idOrSlug: string): Promise<Course> {
    return apiRequest<Course>(`/public/courses/${encodeURIComponent(idOrSlug)}`, {
      skipAuth: true,
    });
  },

  getLessonPlayback(
    lessonId: string,
  ): Promise<{
    url: string | null;
    hlsManifestUrl?: string | null;
    vttUrl?: string | null;
    status?: string;
  }> {
    return apiRequest(
      `/courses/lessons/${encodeURIComponent(lessonId)}/playback`,
    );
  },

  askTutor(
    courseId: string,
    question: string,
  ): Promise<{ answer: string; citations?: Array<{ lessonId?: string; content?: string }> }> {
    return apiRequest(`/courses/${encodeURIComponent(courseId)}/tutor/ask`, {
      method: 'POST',
      body: JSON.stringify({ question }),
    });
  },
};

export const siteCmsApi = {
  getSiteConfig(): Promise<SiteConfigData> {
    return apiRequest<SiteConfigData>('/public/site-config', { skipAuth: true });
  },

  subscribeNewsletter(payload: {
    email: string;
    interest?: string;
    source?: string;
  }): Promise<{ id: string; email: string; status: string }> {
    return apiRequest('/public/newsletter', {
      method: 'POST',
      skipAuth: true,
      body: JSON.stringify(payload),
    });
  },

  registerWaitlist(payload: {
    courseId?: string;
    courseTitle: string;
    category?: string;
    name: string;
    email: string;
  }): Promise<{ id: string; courseTitle: string; status: string }> {
    return apiRequest('/public/courses/waitlist', {
      method: 'POST',
      skipAuth: true,
      body: JSON.stringify(payload),
    });
  },

  submitFeedback(payload: {
    name: string;
    role?: string;
    track?: string;
    rating?: number;
    quote: string;
    avatarUrl?: string;
    source?: string;
  }): Promise<{ id: string; status: string; createdAt: string }> {
    return apiRequest('/public/feedback', {
      method: 'POST',
      skipAuth: true,
      body: JSON.stringify(payload),
    });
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
    return apiRequest<Assessment[]>(
      `/assessments/courses/${encodeURIComponent(courseId)}/student`,
    );
  },

  submit(
    assessmentId: string,
    enrollmentId: string,
    payload: {
      answers?: Record<string, string>;
      contentText?: string;
      submissionUrl?: string;
    },
  ): Promise<{ id?: string; status?: string }> {
    const answers: Record<string, string> = payload.answers ? { ...payload.answers } : {};
    if (payload.submissionUrl) answers.submissionUrl = payload.submissionUrl;
    if (payload.contentText) answers.contentText = payload.contentText;
    return apiRequest<{ id?: string; status?: string }>(
      `/assessments/${encodeURIComponent(assessmentId)}/enrollments/${encodeURIComponent(enrollmentId)}/submit`,
      {
        method: 'POST',
        body: JSON.stringify({ answers }),
      },
    );
  },
};

export const commerceApi = {
  checkout(payload: {
    courseId: string;
    couponCode?: string;
    provider?: 'PAYSTACK' | 'STRIPE';
    callbackUrl?: string;
  }): Promise<{
    authorizationUrl?: string | null;
    providerRef?: string;
    provider?: string;
    id?: string;
  }> {
    return apiRequest('/commerce/checkout', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  verifyOrder(orderId: string): Promise<{
    id: string;
    status: string;
    courseId: string;
  }> {
    return apiRequest(`/commerce/orders/${encodeURIComponent(orderId)}/verify`);
  },

  getPlans(): Promise<{
    plans: Array<{
      planType: string;
      label: string;
      ngnKobo: number;
      usdCents: number;
      durationDays: number;
    }>;
    b2bSeatPricing: { ngnKobo: number; usdCents: number; minSeats: number; maxSeats: number };
  }> {
    return apiRequest('/commerce/plans', { skipAuth: true });
  },

  checkoutSubscription(payload: {
    planType: 'MONTHLY_ALL_ACCESS' | 'ANNUAL_ALL_ACCESS' | 'MERP_500_COHORT';
    currency?: string;
    provider?: 'PAYSTACK' | 'STRIPE';
    callbackUrl?: string;
  }): Promise<{ id: string; authorizationUrl?: string | null; reference?: string }> {
    return apiRequest('/commerce/subscriptions/checkout', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  checkoutTeamLicense(payload: {
    companyName: string;
    totalSeats: number;
    courseId?: string;
    currency?: string;
    provider?: 'PAYSTACK' | 'STRIPE';
    callbackUrl?: string;
  }): Promise<{ id: string; authorizationUrl?: string | null; reference?: string }> {
    return apiRequest('/commerce/team-licenses/checkout', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  listMyTeamLicenses(): Promise<
    Array<{
      id: string;
      companyName: string;
      totalSeats: number;
      usedSeats: number;
      status: string;
      course?: { id: string; title: string } | null;
      invites: Array<{ id: string; email: string; token: string; status: string }>;
    }>
  > {
    return apiRequest('/commerce/team-licenses/my');
  },

  inviteTeamSeat(licenseId: string, email: string) {
    return apiRequest(`/commerce/team-licenses/${encodeURIComponent(licenseId)}/invite`, {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  },

  getMyReferral(): Promise<{ code: string; creditCents: number; totalReferrals: number }> {
    return apiRequest('/commerce/referral/my');
  },

  async orders(): Promise<CommerceOrder[]> {
    const res = await apiRequest<PaginatedResponse<CommerceOrder> | CommerceOrder[]>(
      '/commerce/orders/my',
    );
    return Array.isArray(res) ? res : res.items ?? [];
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
  messages?: SupportMessage[];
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
    source?: string;
    phone?: string;
    organization?: string;
  }): Promise<SupportSession> {
    return apiRequest<SupportSession>('/public/support/sessions', {
      method: 'POST',
      skipAuth: true,
      body: JSON.stringify(payload),
    });
  },

  listMessages(sessionId: string): Promise<SupportMessage[]> {
    return apiRequest<SupportMessage[]>(
      `/public/support/sessions/${encodeURIComponent(sessionId)}/messages`,
      { skipAuth: true },
    );
  },

  sendMessage(sessionId: string, text: string): Promise<SupportMessage> {
    return apiRequest<SupportMessage>(
      `/public/support/sessions/${encodeURIComponent(sessionId)}/messages`,
      {
        method: 'POST',
        skipAuth: true,
        body: JSON.stringify({ text }),
      },
    );
  },
};
