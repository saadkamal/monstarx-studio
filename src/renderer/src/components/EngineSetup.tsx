/** First launch: installing the engine that runs models. */

import { t } from '@shared/i18n'
import type { EngineKind, EnvironmentState, InstallStep } from '@shared/types'
import clsx from 'clsx'
import { Check } from 'lucide-react'
import { useStudio } from '../state/store'
import { DisclaimerNote } from './AboutDialog'
import { Button, ErrorNote, Spinner } from './ui'

/**
 * The steps in the order they run: MLX installs Python and then the engine;
 * llama.cpp is one download. A copy from an app store ships its engine, so
 * it only checks it. Called during render, so the labels are in the app's
 * current language.
 */
function installSteps(
  engine: EngineKind | null,
  shipsEngine: boolean,
): { id: InstallStep; label: string }[] {
  if (shipsEngine) {
    return [
      {
        id: 'verify',
        label: engine === 'llama' ? t('engineSetup.stepGraphics') : t('engineSetup.stepVerify'),
      },
    ]
  }
  if (engine === 'llama') {
    return [
      { id: 'engine', label: t('engineSetup.stepDownload') },
      { id: 'verify', label: t('engineSetup.stepGraphics') },
    ]
  }
  return [
    { id: 'tools', label: t('engineSetup.stepTools') },
    { id: 'python', label: t('engineSetup.stepPython') },
    { id: 'engine', label: t('engineSetup.stepEngine') },
    { id: 'verify', label: t('engineSetup.stepVerify') },
  ]
}

export function EngineSetup() {
  const environment = useStudio((state) => state.environment)
  return (
    <div className="flex min-w-0 flex-1 overflow-y-auto">
      <div className="m-auto w-full max-w-[460px] animate-fade-in px-6 py-10">
        {environment.phase === 'installing' ? (
          <Installing environment={environment} />
        ) : (
          <Welcome environment={environment} />
        )}
      </div>
    </div>
  )
}

function Welcome({ environment }: { environment: EnvironmentState }) {
  const failed = environment.phase === 'failed'
  const runsLlama = useStudio((state) => state.app?.engine === 'llama')
  // A store's copy ships its engine: this screen only shows when checking it failed.
  const shipsEngine = useStudio((state) => state.app?.store != null)
  return (
    <div className="text-center">
      <h1 className="font-semibold text-[26px] tracking-[-0.02em]">{t('engineSetup.title')}</h1>
      {!shipsEngine && (
        <p className="mx-auto mt-2 max-w-sm text-[14px] text-soft">
          {runsLlama ? t('engineSetup.introLlama') : t('engineSetup.intro')}
        </p>
      )}
      {failed && <ErrorNote error={environment.error} className="mt-6 text-start" />}
      <div className="mt-6 flex flex-col items-center gap-3">
        <Button
          variant="primary"
          size="lg"
          onClick={() => void window.studio.environment.install()}
        >
          {failed ? t('engineSetup.tryAgain') : t('engineSetup.start')}
        </Button>
        {!runsLlama && !shipsEngine && (
          <button
            type="button"
            className="text-soft underline decoration-edge underline-offset-4 transition-colors hover:text-ink"
            onClick={() => void window.studio.environment.choosePython()}
          >
            {t('engineSetup.useOwnPython')}
          </button>
        )}
      </div>
      <DisclaimerNote />
    </div>
  )
}

function Installing({ environment }: { environment: EnvironmentState & { phase: 'installing' } }) {
  const engine = useStudio((state) => state.app?.engine ?? null)
  const shipsEngine = useStudio((state) => state.app?.store != null)
  const steps = installSteps(engine, shipsEngine)
  const current = steps.findIndex((step) => step.id === environment.step)
  return (
    <div>
      <h1 className="text-center font-semibold text-[26px] tracking-[-0.02em]">
        {t('engineSetup.installingTitle')}
      </h1>
      <p className="mt-2 text-center text-[14px] text-soft">
        {shipsEngine
          ? t('engineSetup.installingIntroShipped')
          : engine === 'llama'
            ? t('engineSetup.installingIntroLlama')
            : t('engineSetup.installingIntro')}
      </p>
      <ol className="mt-7 flex flex-col gap-1 rounded-2xl border border-edge bg-raised p-2">
        {steps.map((step, index) => (
          <li key={step.id} className="flex min-h-9 items-center gap-3 px-2.5 text-[14px]">
            <span className="flex size-4 items-center justify-center">
              {index < current ? (
                <Check size={15} className="text-ok" />
              ) : index === current ? (
                <Spinner />
              ) : (
                <span className="size-1.5 rounded-full bg-faint/60" />
              )}
            </span>
            <span className={clsx('shrink-0', index > current && 'text-faint')}>{step.label}</span>
            {index === current && environment.detail && (
              <span className="min-w-0 flex-1 truncate text-end font-mono text-[11.5px] text-faint">
                {environment.detail}
              </span>
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}
