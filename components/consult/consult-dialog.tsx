'use client'

import { useState, type FormEvent, type KeyboardEvent, type Ref } from 'react'
import { ArrowLeft, ArrowRight, Check, X } from 'lucide-react'
import { availabilityOptions, contact, procedures, UNSURE_OPTION, whatsappLink } from '@/lib/site-data'
import { cn } from '@/lib/utils'

type Answers = {
  name: string
  age: string
  profession: string
  procedure: string
  availability: string
}

type Step = {
  key: keyof Answers
  title: string
  hint?: string
}

const steps: Step[] = [
  { key: 'name', title: 'Como podemos te chamar?' },
  { key: 'age', title: 'Qual a sua idade?' },
  { key: 'profession', title: 'Qual a sua profissão?' },
  { key: 'procedure', title: 'Qual procedimento te interessa?', hint: 'Se ainda não souber, tudo bem. A consulta existe para isso.' },
  {
    key: 'availability',
    title: 'Você tem disponibilidade de ir à clínica nas próximas semanas para uma consulta?',
    hint: `${contact.address}, ${contact.district} · ${contact.locationNote}`,
  },
]

const procedureOptions = [...procedures.map((item) => item.name), UNSURE_OPTION]

export function buildMessage(answers: Answers) {
  const availability = availabilityOptions.find((option) => option.value === answers.availability)
  const interest =
    answers.procedure === UNSURE_OPTION
      ? 'Ainda não sei qual procedimento é o ideal para mim e gostaria de uma orientação'
      : `Tenho interesse em ${answers.procedure}`
  return `Olá! Meu nome é ${answers.name.trim()}, tenho ${answers.age.trim()} anos, minha profissão é ${answers.profession.trim()}. ${interest}. Sobre ir à clínica para a consulta, ${availability?.phrase ?? ''}.`
}

function validate(key: keyof Answers, value: string) {
  const v = value.trim()
  if (key === 'name') return v.length >= 2 && v.length <= 60 ? '' : 'Informe seu nome.'
  if (key === 'age') {
    const n = Number(v)
    return Number.isInteger(n) && n >= 12 && n <= 100 ? '' : 'Informe uma idade válida.'
  }
  if (key === 'profession') return v.length >= 2 && v.length <= 60 ? '' : 'Informe sua profissão.'
  return v ? '' : 'Escolha uma opção.'
}

type ConsultDialogProps = {
  ref: Ref<HTMLDialogElement>
  initialProcedure?: string
  onClose: () => void
}

export function ConsultDialog({ ref, initialProcedure, onClose }: ConsultDialogProps) {
  const preset = procedures.find((item) => item.slug === initialProcedure)?.name ?? ''
  const [answers, setAnswers] = useState<Answers>({
    name: '',
    age: '',
    profession: '',
    procedure: preset,
    availability: '',
  })
  const [index, setIndex] = useState(0)
  const [error, setError] = useState('')
  const isReview = index === steps.length
  const step = steps[index]

  const setValue = (key: keyof Answers, value: string) => {
    setAnswers((prev) => ({ ...prev, [key]: value }))
    setError('')
  }

  const next = (event?: FormEvent) => {
    event?.preventDefault()
    if (isReview) return
    const message = validate(step.key, answers[step.key])
    if (message) {
      setError(message)
      return
    }
    setIndex((value) => value + 1)
  }

  const choose = (key: keyof Answers, value: string) => {
    setValue(key, value)
    setTimeout(() => setIndex((current) => current + 1), 260)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter' && (event.nativeEvent.isComposing || event.keyCode === 229)) {
      event.preventDefault()
    }
  }

  const message = buildMessage(answers)
  const progress = ((isReview ? steps.length : index) / steps.length) * 100

  return (
    <dialog
      ref={ref}
      aria-labelledby="consult-title"
      className="sheet m-0 h-dvh w-full bg-background p-0 text-foreground sm:m-auto sm:h-auto sm:max-h-[92dvh] sm:max-w-xl sm:rounded-sm sm:border sm:border-border sm:shadow-2xl"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="flex h-full flex-col">
        <header className="flex items-start justify-between gap-6 border-b border-border px-6 pb-5 pt-6 sm:px-8">
          <div className="flex flex-col gap-2">
            <h2 id="consult-title" className="font-serif text-2xl font-normal leading-tight sm:text-3xl">
              Consulta com o Dr. Luís Fernando
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Responda rápido para entendermos seu caso antes do contato.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="-mr-2 flex size-10 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-card hover:text-foreground"
            aria-label="Fechar questionário"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </header>

        <div className="h-px w-full bg-border" aria-hidden="true">
          <div
            className="h-px bg-gold transition-[width] duration-700 ease-[var(--ease-silk)]"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex flex-1 flex-col overflow-y-auto px-6 py-8 sm:px-8">
          {!isReview ? (
            <form key={step.key} onSubmit={next} className="animate-rise flex flex-1 flex-col gap-6" noValidate>
              <p className="text-xs uppercase tracking-[0.24em] text-gold-deep">
                {`Pergunta ${index + 1} de ${steps.length}`}
              </p>
              <fieldset className="flex flex-col gap-5">
                <legend className="mb-5 font-serif text-2xl leading-snug text-balance sm:text-[1.75rem]">
                  {step.title}
                </legend>
                {step.hint && <p className="-mt-2 text-sm leading-relaxed text-muted-foreground">{step.hint}</p>}

                {(step.key === 'name' || step.key === 'age' || step.key === 'profession') && (
                  <label className="flex flex-col gap-2">
                    <span className="sr-only">{step.title}</span>
                    <input
                      autoFocus
                      type={step.key === 'age' ? 'number' : 'text'}
                      inputMode={step.key === 'age' ? 'numeric' : 'text'}
                      autoComplete={step.key === 'name' ? 'given-name' : step.key === 'profession' ? 'organization-title' : 'off'}
                      min={step.key === 'age' ? 12 : undefined}
                      max={step.key === 'age' ? 100 : undefined}
                      maxLength={60}
                      value={answers[step.key]}
                      onChange={(event) => setValue(step.key, event.target.value)}
                      onKeyDown={onKeyDown}
                      aria-invalid={Boolean(error)}
                      aria-describedby={error ? 'consult-error' : undefined}
                      placeholder={step.key === 'name' ? 'Seu nome' : step.key === 'age' ? 'Ex.: 34' : 'Ex.: Advogada'}
                      className="w-full border-0 border-b border-input bg-transparent pb-3 font-serif text-2xl outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-gold"
                    />
                  </label>
                )}

                {step.key === 'procedure' && (
                  <div className="grid gap-2 sm:grid-cols-2">
                    {procedureOptions.map((option) => (
                      <OptionButton
                        key={option}
                        label={option}
                        selected={answers.procedure === option}
                        onClick={() => choose('procedure', option)}
                      />
                    ))}
                  </div>
                )}

                {step.key === 'availability' && (
                  <div className="flex flex-col gap-2">
                    {availabilityOptions.map((option) => (
                      <OptionButton
                        key={option.value}
                        label={option.label}
                        selected={answers.availability === option.value}
                        onClick={() => choose('availability', option.value)}
                      />
                    ))}
                  </div>
                )}
              </fieldset>

              <p id="consult-error" role="alert" className="min-h-5 text-sm text-destructive">
                {error}
              </p>

              <div className="mt-auto flex items-center justify-between gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setError('')
                    setIndex((value) => Math.max(0, value - 1))
                  }}
                  disabled={index === 0}
                  className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground disabled:invisible"
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                  Voltar
                </button>
                <button
                  type="submit"
                  className="group flex h-12 items-center gap-3 rounded-full bg-primary px-7 text-sm tracking-wide text-primary-foreground transition-colors hover:bg-gold-deep"
                >
                  Continuar
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </button>
              </div>
            </form>
          ) : (
            <div className="animate-rise flex flex-1 flex-col gap-6">
              <p className="text-xs uppercase tracking-[0.24em] text-gold-deep">Sua mensagem</p>
              <h3 className="font-serif text-2xl leading-snug sm:text-[1.75rem]">
                Revise e envie pelo WhatsApp.
              </h3>
              <blockquote className="rounded-sm border border-border bg-card p-5 text-[15px] leading-relaxed">
                {message}
              </blockquote>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Privacidade: suas respostas não são armazenadas neste site. Elas apenas preenchem uma mensagem no seu
                WhatsApp, que você revisa e decide se envia para a equipe do Dr. Luís Fernando. Os dados enviados são
                tratados conforme a LGPD, apenas para o agendamento.
              </p>
              <div className="mt-auto flex flex-col-reverse items-stretch gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={() => setIndex(0)}
                  className="flex items-center justify-center gap-2 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                  Editar respostas
                </button>
                <a
                  href={whatsappLink(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setTimeout(onClose, 300)}
                  className="flex h-12 items-center justify-center gap-3 rounded-full bg-primary px-7 text-sm tracking-wide text-primary-foreground transition-colors hover:bg-gold-deep"
                >
                  Abrir WhatsApp
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </dialog>
  )
}

function OptionButton({ label, selected, onClick }: { label: string; selected: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        'flex min-h-14 items-center justify-between gap-3 rounded-sm border px-5 py-3 text-left text-[15px] transition-all duration-300',
        selected
          ? 'border-gold bg-accent text-foreground'
          : 'border-border bg-background hover:border-gold/60 hover:bg-card',
      )}
    >
      {label}
      <span
        className={cn(
          'flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors',
          selected ? 'border-gold bg-gold text-background' : 'border-input',
        )}
        aria-hidden="true"
      >
        {selected && <Check className="size-3" />}
      </span>
    </button>
  )
}
