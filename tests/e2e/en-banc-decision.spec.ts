import { test, expect } from '@playwright/test';

const DUMMY_JWT =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJycGR1LTEiLCJleHAiOjk5OTk5OTk5OTksInJvbGUiOiJhdXRoZW50aWNhdGVkIiwiYXVkIjoiYXV0aGVudGljYXRlZCJ9.dummy';

const MOCK_USER = {
  id: 'rpdu-1',
  aud: 'authenticated',
  role: 'authenticated',
  email: 'rpdu.staff@example.test',
  app_metadata: { provider: 'email', providers: ['email'] },
  user_metadata: {},
  created_at: '2025-01-01T00:00:00.000Z',
};

const BASE_CONCEPT = {
  callId: 'call-1',
  callTitle: '2025 Call for Proposals',
  invitation: null,
  attendance: null,
  canManageInvitation: false,
  canInviteProponent: false,
  verdictBlockedReason: null,
  qualificationNotice: null,
  id: 'concept-1',
  title: 'Community Flood Resilience Study',
  researchAgenda: 'Disaster Risk Reduction',
  proposedBudget: 250000,
  proponent: {
    id: 'prop-1',
    name: 'Dr. Maria Santos',
    email: 'maria.santos@example.test',
    department: 'College of Engineering',
  },
  submittedAt: '2025-10-01T08:00:00.000Z',
  screenedAt: '2025-10-15T08:00:00.000Z',
  stage: 'QUEUED_FOR_EN_BANC',
  aihr: {
    verdict: 'CONDITIONALLY_APPROVED',
    score: 88,
    presentedOn: '2025-11-10',
    remarks: 'Proceed to en banc deliberation.',
    scoresheetFileUrl: 'https://example.test/scoresheet.pdf',
    loggedBy: 'RPDU Staff',
    loggedAt: '2025-11-10T09:00:00.000Z',
    updatedAt: '2025-11-10T09:00:00.000Z',
  },
  enBanc: null,
  detailedProposal: null,
  fundingClassification: null,
  canLogVerdict: false,
  canDeliberate: true,
};

test('en banc deliberation modal accepts a past deliberation date', async ({ page }) => {
  let capturedBody: Record<string, unknown> | null = null;

  await page.route('**/api/**', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ success: true, data: [] }),
    });
  });

  await page.route('**/auth/v1/**', async (route) => {
    const isUserLookup = route.request().url().includes('/user');
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(
        isUserLookup
          ? MOCK_USER
          : {
              access_token: DUMMY_JWT,
              refresh_token: 'dummy-refresh',
              token_type: 'bearer',
              expires_in: 3600,
              expires_at: 9999999999,
              user: MOCK_USER,
            },
      ),
    });
  });

  await page.route('**/api/profile', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        success: true,
        data: {
          id: 'rpdu-1',
          role: 'RPDU',
          first_name: 'Test',
          last_name: 'Staff',
          email: 'rpdu.staff@example.test',
          portal_access: {
            allowed: true,
            role: 'RPDU',
            accessibleCallIds: [],
            submissionCallId: null,
          },
        },
      }),
    });
  });

  await page.route('**/api/notifications', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ success: true, data: { items: [], unreadCount: 0 } }),
    });
  });

  await page.route('**/api/aihr/concepts', async (route) => {
    if (route.request().method() !== 'GET') return route.fallback();
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ success: true, data: [BASE_CONCEPT] }),
    });
  });

  await page.route('**/api/aihr/concepts/*/deliberation', async (route) => {
    if (route.request().method() !== 'PUT') return route.fallback();
    capturedBody = route.request().postDataJSON() as Record<string, unknown>;
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        success: true,
        data: {
          ...BASE_CONCEPT,
          stage: 'CLEARED',
          enBanc: {
            outcome: capturedBody.outcome,
            note: capturedBody.note ?? '',
            deliberatedOn: capturedBody.deliberatedOn ?? null,
            decidedBy: 'Test Staff',
            decidedAt: '2026-12-20T00:00:00.000Z',
            notice: null,
          },
        },
      }),
    });
  });

  await page.goto('/login');
  await page.getByPlaceholder('Enter your email').fill('rpdu.staff@example.test');
  await page.getByPlaceholder('Enter your password').fill('password123');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForURL(/\/rpdu/);

  await page.goto('/rpdu/aihr');
  await page.getByRole('button', { name: 'Record en banc decision' }).click();

  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();

  await dialog.locator('input[value="APPROVED_FOR_IMPLEMENTATION"]').check();
  await dialog.getByLabel(/Deliberation date/i).fill('2025-12-10');
  await dialog.getByRole('button', { name: 'Record decision' }).click();

  await expect.poll(() => capturedBody).toMatchObject({
    outcome: 'APPROVED_FOR_IMPLEMENTATION',
    deliberatedOn: '2025-12-10',
  });
  await expect(dialog).toBeHidden();
});
