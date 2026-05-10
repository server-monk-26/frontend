import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCurrentUser } from '../auth/authSlice';
import { fetchLegalEntitiesApi } from '../legalentity/legalEntityService';
import { fetchAllDocumentConfigsApi } from '../documentconfig/documentConfigService';
import { fetchStorageUnitsApi } from '../storageunit/storageUnitService';
import StepLegalEntity  from './steps/StepLegalEntity';
import StepDocConfig    from './steps/StepDocConfig';
import StepStorageUnit  from './steps/StepStorageUnit';
import styles from './OnboardingPage.module.css';

const STEPS = [
  { number: 1, label: 'Legal Entity'    },
  { number: 2, label: 'Document Config' },
  { number: 3, label: 'Storage Unit'    },
];

const ONBOARDING_KEY = (tenantId) => `billflow-onboarding-${tenantId}`;

const OnboardingPage = () => {
  const navigate    = useNavigate();
  const currentUser = useSelector(selectCurrentUser);

  const [step,         setStep]         = useState(1);
  const [loading,      setLoading]      = useState(true);
  const [legalEntity,  setLegalEntity]  = useState(null);
  const [docConfigs,   setDocConfigs]   = useState([]);
  const [storageUnit,  setStorageUnit]  = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const [leRes, suRes] = await Promise.allSettled([
          fetchLegalEntitiesApi({ page: 0, size: 1 }),
          fetchStorageUnitsApi({ page: 0, size: 1 }),
        ]);

        let entity = null;
        if (leRes.status === 'fulfilled' && leRes.value.data.success) {
          const items = leRes.value.data.data.content;
          if (items.length > 0) {
            entity = items[0];
            setLegalEntity(entity);
            // Load doc configs for the first entity
            const dcRes = await fetchAllDocumentConfigsApi(entity.id);
            if (dcRes.data.success) setDocConfigs(dcRes.data.data);
          }
        }

        if (suRes.status === 'fulfilled' && suRes.value.data.success) {
          const items = suRes.value.data.data.content;
          if (items.length > 0) setStorageUnit(items[0]);
        }
      } catch (err) {
        if (import.meta.env.DEV) console.error('[OnboardingPage] load error', err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const completeOnboarding = () => {
    if (currentUser?.tenantId) {
      localStorage.setItem(ONBOARDING_KEY(currentUser.tenantId), 'true');
    }
    navigate('/app/dashboard', { replace: true });
  };

  if (loading) {
    return (
      <div className={styles.loadingScreen}>
        <div className={styles.spinner} />
        <p className={styles.loadingText}>Preparing your workspace…</p>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      {/* ── Brand header ────────────────────────────── */}
      <div className={styles.brand}>
        <span className={styles.brandMark}>BF</span>
        <span className={styles.brandName}>BillFlow</span>
      </div>

      <div className={styles.container}>
        {/* ── Heading ─────────────────────────────────── */}
        <div className={styles.heading}>
          <h1 className={styles.title}>Welcome! Let's set up your business.</h1>
          <p className={styles.subtitle}>
            Complete these 3 quick steps to configure your workspace. You can always update these details later.
          </p>
        </div>

        {/* ── Step indicator ──────────────────────────── */}
        <div className={styles.stepIndicator}>
          {STEPS.map((s, idx) => (
            <div key={s.number} className={styles.stepItem}>
              <div className={`${styles.stepDot} ${step === s.number ? styles.stepActive : ''} ${step > s.number ? styles.stepDone : ''}`}>
                {step > s.number ? '✓' : s.number}
              </div>
              <span className={`${styles.stepLabel} ${step === s.number ? styles.stepLabelActive : ''}`}>
                {s.label}
              </span>
              {idx < STEPS.length - 1 && (
                <div className={`${styles.stepLine} ${step > s.number ? styles.stepLineDone : ''}`} />
              )}
            </div>
          ))}
        </div>

        {/* ── Step content card ───────────────────────── */}
        <div className={styles.card}>
          {step === 1 && (
            <StepLegalEntity
              entity={legalEntity}
              onNext={(updated) => { if (updated) setLegalEntity(updated); setStep(2); }}
              onSkip={() => setStep(2)}
            />
          )}
          {step === 2 && (
            <StepDocConfig
              legalEntityId={legalEntity?.id}
              configs={docConfigs}
              onNext={() => setStep(3)}
              onSkip={() => setStep(3)}
              onBack={() => setStep(1)}
            />
          )}
          {step === 3 && (
            <StepStorageUnit
              unit={storageUnit}
              onComplete={completeOnboarding}
              onSkip={completeOnboarding}
              onBack={() => setStep(2)}
            />
          )}
        </div>

        <p className={styles.hint}>
          Step {step} of {STEPS.length}
        </p>
      </div>
    </div>
  );
};

export default OnboardingPage;
