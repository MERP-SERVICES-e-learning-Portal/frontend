import { useState, type FormEvent } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Award, CheckCircle2, Search, XCircle } from 'lucide-react';
import { Badge, Button, Card, TextInput } from '@/components/ui';
import { PageHeroBanner } from '@/components/shared/PageHeroBanner';
import { certificatesApi } from '@/lib/api';
import { formatDate } from '@/lib/format';

export default function VerifyCertificatePage() {
  const { hash = '' } = useParams();
  const navigate = useNavigate();
  const [inputHash, setInputHash] = useState(hash);

  const { data, isLoading, isError } = useQuery({
    queryKey: ['verify-cert', hash],
    queryFn: () => certificatesApi.verify(hash),
    enabled: Boolean(hash),
    retry: false,
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = inputHash.trim();
    if (!trimmed) return;
    navigate(`/verify/${encodeURIComponent(trimmed)}`);
  };

  return (
    <div>
      <PageHeroBanner
        eyebrow="Credential Verification"
        title="Verify a MERP Academy"
        accent="certificate"
        description="Enter a certificate ID or verification hash to confirm authenticity and graduate details."
      />

      <section className="bg-canvas py-14 sm:py-20">
        <div className="max-w-[760px] mx-auto px-4 sm:px-6 space-y-6">
          <Card>
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-end">
              <div className="flex-1 w-full">
                <TextInput
                  label="Certificate Hash / ID"
                  placeholder="e.g. cert_9f8a2b..."
                  value={inputHash}
                  onChange={(e) => setInputHash(e.target.value)}
                />
              </div>
              <Button type="submit" variant="primary" icon={Search} loading={isLoading} className="w-full sm:w-auto">
                Verify
              </Button>
            </form>
          </Card>

          {hash && !isLoading && (
            <Card className="space-y-4">
              {isError || !data?.valid ? (
                <div className="flex items-start gap-3">
                  <XCircle className="w-6 h-6 text-fg-danger shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h2 className="font-display text-h3 text-fg">Certificate not found or invalid</h2>
                    <p className="text-body-md text-fg-secondary">
                      No verified credential matched <code className="font-mono">{hash}</code>. Double-check the hash and try again.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2 text-fg-success">
                      <CheckCircle2 className="w-5 h-5" />
                      <span className="text-title-lg font-semibold">Verified Credential</span>
                    </div>
                    <Badge tone="success" icon={Award}>Authentic</Badge>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-line-subtle text-body-md">
                    <div>
                      <p className="text-caption text-fg-tertiary">Recipient</p>
                      <p className="text-title-md text-fg">{data.studentName ?? 'MERP Graduate'}</p>
                    </div>
                    <div>
                      <p className="text-caption text-fg-tertiary">Course Completed</p>
                      <p className="text-title-md text-fg">{data.courseTitle ?? 'MERP Track'}</p>
                    </div>
                    <div>
                      <p className="text-caption text-fg-tertiary">Issued Date</p>
                      <p className="text-title-md text-fg">{data.issuedAt ? formatDate(data.issuedAt) : 'Verified'}</p>
                    </div>
                    <div>
                      <p className="text-caption text-fg-tertiary">Certificate Hash</p>
                      <p className="text-mono text-fg-secondary truncate">{data.certificateHash}</p>
                    </div>
                  </div>
                </div>
              )}
            </Card>
          )}
        </div>
      </section>
    </div>
  );
}
