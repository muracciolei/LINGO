import { useEffect, useMemo, useState } from 'react';
import type { Exercise } from '../../types';
import { shuffle, type Answer } from '../../core/exercise-engine';
import { speak } from '../../services/audio';
import { useT } from '../../hooks/useT';

interface Props {
  exercise: Exercise;
  targetVoice: string; // código del idioma de destino (para TTS)
  baseVoice: string;
  targetTts?: boolean; // false si el idioma de destino no tiene voces fiables (p. ej. latín)
  onAnswer: (answer: Answer | null) => void;
}

function SpeakerButton({ text, voice, slowLabel }: { text: string; voice: string; slowLabel: string }) {
  const t = useT();
  return (
    <div className="row" style={{ gap: 12 }}>
      <button type="button" className="speaker-btn" onClick={() => speak(text, voice)} aria-label={t('lesson.listen')}>
        🔊
      </button>
      <button type="button" className="btn btn-secondary" onClick={() => speak(text, voice, true)}>
        🐢 {t('lesson.slow')}
      </button>
      <span className="text-muted" style={{ fontSize: '.85rem' }}>{slowLabel}</span>
    </div>
  );
}

/** Vista de un ejercicio. Reporta la respuesta actual (null si incompleta) vía onAnswer. */
export function ExerciseView({ exercise: ex, targetVoice, baseVoice, targetTts = true, onAnswer }: Props) {
  const t = useT();
  const [input, setInput] = useState('');
  const [selected, setSelected] = useState<number | null>(null);
  const [ordered, setOrdered] = useState<string[]>([]);
  const [matched, setMatched] = useState<Record<string, string>>({});
  const [selLeft, setSelLeft] = useState<string | null>(null);
  const [errorPick, setErrorPick] = useState<number | null>(null);
  const [picks, setPicks] = useState<number[]>([]);

  // Estado local por ejercicio (el padre monta con key = índice)
  useEffect(() => {
    setInput('');
    setSelected(null);
    setOrdered([]);
    setMatched({});
    setSelLeft(null);
    setErrorPick(null);
    setPicks([]);
  }, [ex.id]);

  const shuffledWords = useMemo(
    () => (ex.type === 'order-words' ? shuffle(ex.words) : []),
    [ex.id],
  );

  useEffect(() => {
    switch (ex.type) {
      case 'translate':
      case 'dictation':
        onAnswer(input.trim() ? input : null);
        break;
      case 'choice':
      case 'image-match':
      case 'listening':
      case 'reading':
      case 'verb-tense':
      case 'dialogue':
        onAnswer(selected);
        break;
      case 'fill-blank':
        onAnswer(ex.options ? selected : input.trim() ? input : null);
        break;
      case 'order-words':
        onAnswer(ordered.length === ex.words.length && ordered.length > 0 ? ordered : null);
        break;
      case 'match-pairs': {
        const done = ex.pairs.every((p) => matched[p.left]);
        onAnswer(done ? matched : null);
        break;
      }
      case 'error-spot':
        onAnswer(errorPick);
        break;
      case 'conversation': {
        const userSteps = ex.steps.filter((s) => s.options);
        onAnswer(picks.length === userSteps.length && picks.length > 0 ? picks : null);
        break;
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [input, selected, ordered, matched, errorPick, picks, ex]);

  const optionList = (options: string[], showImages = false) =>
    options.map((opt, i) => (
      <button
        key={i}
        type="button"
        className={`option-btn${selected === i ? ' selected' : ''}`}
        style={showImages ? { textAlign: 'center', fontSize: '2rem' } : undefined}
        onClick={() => setSelected(i)}
      >
        {opt}
      </button>
    ));

  switch (ex.type) {
    case 'translate':
      return (
        <div>
          <p style={{ fontSize: '1.25rem', fontWeight: 800 }} lang={ex.direction === 'to-target' ? baseVoice : targetVoice}>
            {ex.text}
          </p>
          {ex.direction === 'to-base' && targetTts && (
            <div className="mt-8">
              <SpeakerButton text={ex.text} voice={targetVoice} slowLabel={t('ex.listen')} />
            </div>
          )}
          <p className="text-muted mt-16" style={{ fontWeight: 700, fontSize: '.85rem' }}>{t('ex.writeTranslation')}</p>
          <input
            className="input mt-8"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t('ex.writeTranslation')}
            autoComplete="off"
            aria-label={t('ex.writeTranslation')}
          />
          {ex.hint && <p className="text-muted mt-8" style={{ fontSize: '.85rem' }}>💡 {ex.hint}</p>}
        </div>
      );

    case 'choice':
      return (
        <div>
          <p style={{ fontSize: '1.2rem', fontWeight: 800 }}>{ex.question}</p>
          <p className="text-muted mt-8" style={{ fontSize: '.85rem', fontWeight: 700 }}>{t('ex.choose')}</p>
          {optionList(ex.options)}
        </div>
      );

    case 'fill-blank': {
      const parts = ex.sentence.split('___');
      return (
        <div>
          <p style={{ fontSize: '1.2rem', fontWeight: 800 }}>
            {parts[0]}
            <span style={{ color: 'var(--primary-strong)', borderBottom: '3px dashed var(--primary)', padding: '0 6px' }}>
              {input || '…'}
            </span>
            {parts[1]}
          </p>
          {ex.options ? (
            <div className="mt-12">{optionList(ex.options)}</div>
          ) : (
            <>
              <p className="text-muted mt-16" style={{ fontSize: '.85rem', fontWeight: 700 }}>{t('ex.writeTranslation')}</p>
              <input
                className="input mt-8"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                autoComplete="off"
                aria-label={ex.prompt}
              />
            </>
          )}
        </div>
      );
    }

    case 'order-words':
      return (
        <div>
          <p className="text-muted" style={{ fontSize: '.85rem', fontWeight: 700 }}>{t('ex.tapWords')}</p>
          <div className="card mt-12" style={{ minHeight: 64 }}>
            {ordered.length === 0 && <span className="text-muted">…</span>}
            <div className="row wrap">
              {ordered.map((w, i) => (
                <button key={i} type="button" className="word-chip" onClick={() => setOrdered(ordered.filter((_, j) => j !== i))}>
                  {w}
                </button>
              ))}
            </div>
          </div>
          <p className="text-muted mt-8" style={{ fontSize: '.75rem' }}>{t('ex.tapToRemove')}</p>
          <div className="row wrap mt-12">
            {shuffledWords.map((w, i) => {
              const used = ordered.filter((o) => o === w).length >= shuffledWords.filter((s) => s === w).length;
              return (
                <button
                  key={i}
                  type="button"
                  className={`word-chip${used ? ' used' : ''}`}
                  disabled={used}
                  onClick={() => setOrdered([...ordered, w])}
                >
                  {w}
                </button>
              );
            })}
          </div>
        </div>
      );

    case 'match-pairs': {
      const lefts = useMemo(() => shuffle(ex.pairs.map((p) => p.left)), [ex.id]);
      const rights = useMemo(() => shuffle(ex.pairs.map((p) => p.right)), [ex.id]);
      return (
        <div>
          <p className="text-muted" style={{ fontSize: '.85rem', fontWeight: 700 }}>{t('ex.matchPairs')}</p>
          <div className="grid-2 mt-12">
            <div>
              {lefts.map((l) => (
                <button
                  key={l}
                  type="button"
                  className="option-btn"
                  style={matched[l] ? { opacity: .4 } : selLeft === l ? { borderColor: 'var(--secondary)', background: 'var(--secondary-soft)' } : undefined}
                  disabled={!!matched[l]}
                  onClick={() => setSelLeft(l)}
                >
                  {l}
                </button>
              ))}
            </div>
            <div>
              {rights.map((r) => {
                const isMatched = Object.values(matched).includes(r);
                return (
                  <button
                    key={r}
                    type="button"
                    className="option-btn"
                    style={isMatched ? { opacity: .4 } : undefined}
                    disabled={isMatched}
                    onClick={() => {
                      if (selLeft) {
                        setMatched({ ...matched, [selLeft]: r });
                        setSelLeft(null);
                      }
                    }}
                  >
                    {r}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      );
    }

    case 'image-match':
      return (
        <div className="text-center">
          <p style={{ fontSize: '1.4rem', fontWeight: 800 }} lang={targetVoice}>{ex.word}</p>
          <p className="text-muted mt-8" style={{ fontSize: '.85rem', fontWeight: 700 }}>{t('ex.pickImage')}</p>
          <div className="grid-2 mt-12">
            {ex.images.map((img, i) => (
              <button
                key={i}
                type="button"
                className={`option-btn${selected === i ? ' selected' : ''}`}
                style={{ fontSize: '2.6rem', textAlign: 'center', padding: '18px' }}
                onClick={() => setSelected(i)}
                aria-label={`imagen ${i + 1}`}
              >
                {img}
              </button>
            ))}
          </div>
        </div>
      );

    case 'error-spot': {
      const words = ex.sentence.split(' ');
      return (
        <div>
          <p className="text-muted" style={{ fontSize: '.85rem', fontWeight: 700 }}>{t('ex.findError')}</p>
          <div className="row wrap mt-12">
            {words.map((w, i) => (
              <button
                key={i}
                type="button"
                className={`word-chip tappable-error${errorPick === i ? ' picked-error' : ''}`}
                onClick={() => setErrorPick(i)}
              >
                {w}
              </button>
            ))}
          </div>
        </div>
      );
    }

    case 'listening':
      return (
        <div className="text-center">
          <p className="text-muted" style={{ fontWeight: 700 }}>{t('ex.listen')}</p>
          <div className="mt-12" style={{ display: 'flex', justifyContent: 'center' }}>
            {targetTts ? <SpeakerButton text={ex.audioText} voice={targetVoice} slowLabel={t('ex.slow')} /> : <p style={{ fontWeight: 800 }}>{ex.audioText}</p>}
          </div>
          {ex.translation && <p className="text-muted mt-8" style={{ fontSize: '.8rem' }}>({t('review.translation')}: {ex.translation})</p>}
          <div className="mt-16 text-left">{optionList(ex.options)}</div>
        </div>
      );

    case 'reading':
      return (
        <div>
          <div className="card" style={{ fontSize: '1.05rem', lineHeight: 1.6 }} lang={targetVoice}>
            {ex.passage}
          </div>
          <p style={{ fontSize: '1.1rem', fontWeight: 800 }} className="mt-16">{ex.question}</p>
          <p className="text-muted mt-8" style={{ fontSize: '.85rem', fontWeight: 700 }}>{t('ex.readAnswer')}</p>
          {optionList(ex.options)}
        </div>
      );

    case 'conversation': {
      return (
        <div>
          {ex.steps.map((step, i) => {
            if (step.speaker === 'tutor' || !step.options) {
              return <div key={i} className="chat-bubble tutor" lang={targetVoice}>{step.text}</div>;
            }
            const userStepIndex = ex.steps.slice(0, i + 1).filter((s) => s.options).length - 1;
            return (
              <div key={i}>
                <div className="chat-bubble user">{picks[userStepIndex] !== undefined ? step.options[picks[userStepIndex]]?.text : '…'}</div>
                <p className="text-muted mt-8" style={{ fontSize: '.85rem', fontWeight: 700 }}>{t('ex.chooseReply')}</p>
                {step.options.map((opt, oi) => (
                  <button
                    key={oi}
                    type="button"
                    className={`option-btn${picks[userStepIndex] === oi ? ' selected' : ''}`}
                    onClick={() => {
                      const next = [...picks];
                      next[userStepIndex] = oi;
                      setPicks(next);
                    }}
                  >
                    {opt.text}
                  </button>
                ))}
              </div>
            );
          })}
        </div>
      );
    }

    case 'dictation':
      return (
        <div>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            {targetTts ? <SpeakerButton text={ex.audioText} voice={targetVoice} slowLabel={t('ex.slow')} /> : <p style={{ fontWeight: 800 }}>{ex.audioText}</p>}
          </div>
          <p className="text-muted mt-16" style={{ fontSize: '.85rem', fontWeight: 700 }}>{t('ex.dictation')}</p>
          <input
            className="input mt-8"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            autoComplete="off"
            lang={targetVoice}
            aria-label={t('ex.dictation')}
          />
        </div>
      );

    case 'verb-tense': {
      const parts = ex.sentence.split(/\*\*/);
      return (
        <div>
          <p style={{ fontSize: '1.2rem', fontWeight: 700 }}>
            {parts.map((p, i) =>
              i % 2 === 1 ? (
                <strong key={i} style={{ color: 'var(--primary-strong)', textDecoration: 'underline' }}>{p}</strong>
              ) : (
                <span key={i}>{p}</span>
              ),
            )}
          </p>
          <p className="text-muted mt-12" style={{ fontSize: '.85rem', fontWeight: 700 }}>{t('ex.whichTense')}</p>
          {optionList(ex.options)}
        </div>
      );
    }

    case 'dialogue':
      return (
        <div>
          <p className="text-muted" style={{ fontSize: '.85rem', fontWeight: 700 }}>{t('ex.completeDialogue')}</p>
          {ex.lines.map((line, i) => (
            <div key={i} className={`chat-bubble ${i % 2 === 0 ? 'tutor' : 'user'}`}>
              <strong>{line.speaker}:</strong> {line.text ?? (i === ex.missingIndex ? '______' : line.text)}
            </div>
          ))}
          <div className="mt-12">{optionList(ex.options)}</div>
        </div>
      );

    default:
      return null;
  }
}
