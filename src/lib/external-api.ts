/**
 * Simulated external integrations. Replace with real endpoints when available.
 */

export interface NotificationResult {
  sent: boolean;
  messageId: string;
  channel: "email";
}

export interface ApplicationReferenceResult {
  delivered: boolean;
  referenceId: string;
}

const FAKE_NOTIFICATION_URL =
  process.env.FAKE_NOTIFICATION_API_URL ??
  "https://api.fake-efda-notifications.local/v1/notify";

const FAKE_REFERENCE_URL =
  process.env.FAKE_APPLICATION_REFERENCE_API_URL ??
  "https://api.fake-efda-partner.local/v1/applications/reference";

async function simulateHttpCall(
  url: string,
  payload: Record<string, unknown>
): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 80));
  if (process.env.NODE_ENV !== "production") {
    console.info(`[Fake API] POST ${url}`, payload);
  }
}

export async function notifyApplicantOfDecision(params: {
  applicationId: string;
  applicantEmail: string;
  applicantName: string;
  status: "verified" | "rejected";
  reviewedBy?: string | null;
}): Promise<NotificationResult> {
  const payload = {
    applicationId: params.applicationId,
    to: params.applicantEmail,
    recipientName: params.applicantName,
    template:
      params.status === "verified"
        ? "application_verified"
        : "application_rejected",
    status: params.status,
    reviewedBy: params.reviewedBy ?? null,
    sentAt: new Date().toISOString(),
  };

  await simulateHttpCall(FAKE_NOTIFICATION_URL, payload);

  return {
    sent: true,
    messageId: `msg-${params.applicationId}-${Date.now()}`,
    channel: "email",
  };
}

export async function sendApplicationReferenceToPartner(params: {
  applicationId: string;
  applicantEmail: string;
  applicantName: string;
  entityType: string;
  applicationType: string;
}): Promise<ApplicationReferenceResult> {
  const payload = {
    applicationName: params.applicationId,
    applicationId: params.applicationId,
    applicantEmail: params.applicantEmail,
    applicantName: params.applicantName,
    entityType: params.entityType,
    applicationType: params.applicationType,
    submittedAt: new Date().toISOString(),
  };

  await simulateHttpCall(FAKE_REFERENCE_URL, payload);

  return {
    delivered: true,
    referenceId: `ref-${params.applicationId}`,
  };
}
