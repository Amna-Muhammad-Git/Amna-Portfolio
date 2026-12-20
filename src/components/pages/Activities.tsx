import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { PortfolioData, RiddleItem } from '../../types/portfolio';
import { ASSETS } from '../../utils/assets';
import { storybookAudio } from '../../utils/audio';

interface ActivitiesProps {
  meta: PortfolioData['activities'];
  riddles: RiddleItem[];
  reducedMotion: boolean;
  onGlitterBurst: (clientX: number, clientY: number) => void;
}

type TabKey = 'puzzle' | 'riddles';

interface PuzzlePiece {
  id: number; // 0..8
  dataUrl: string;
}

const PRE_PLACED = [0, 4]; // Start with 2 pieces already placed (top-left & center)

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function drawGoldStarCanvas(canvas: HTMLCanvasElement, riddleTitle: string) {
  const w = 520;
  const h = 420;
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Soft cream card backdrop for crisp downloadable PNG
  ctx.fillStyle = '#fff6ef';
  ctx.fillRect(0, 0, w, h);

  // Subtle lavender frame
  ctx.strokeStyle = '#d9c2f0';
  ctx.lineWidth = 6;
  ctx.strokeRect(12, 12, w - 24, h - 24);

  // Soft gold aura behind the star
  const cx = w / 2;
  const cy = 200;
  const aura = ctx.createRadialGradient(cx, cy, 20, cx, cy, 130);
  aura.addColorStop(0, 'rgba(255, 217, 138, 0.72)');
  aura.addColorStop(0.55, 'rgba(247, 182, 210, 0.25)');
  aura.addColorStop(1, 'rgba(255, 246, 239, 0)');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(cx, cy, 130, 0, Math.PI * 2);
  ctx.fill();

  // Small sparkle dots around the star
  const dots = [
    [130, 130, 4], [390, 125, 4.5], [105, 225, 3.5], [415, 230, 4],
    [165, 290, 3.5], [358, 285, 4], [200, 96, 3], [322, 98, 3.5],
  ];
  ctx.fillStyle = '#d9a441';
  dots.forEach(([x, y, r]) => {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  });

  // Five-point gold star
  ctx.save();
  ctx.translate(cx, cy);
  ctx.beginPath();
  const outerR = 96;
  const innerR = 44;
  for (let i = 0; i < 10; i++) {
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 === 0 ? outerR : innerR;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();

  const grad = ctx.createLinearGradient(0, -outerR, 0, outerR);
  grad.addColorStop(0, '#ffd98a');
  grad.addColorStop(0.55, '#d9a441');
  grad.addColorStop(1, '#ffd98a');
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#7d3a66';
  ctx.stroke();
  ctx.restore();

  // Top text
  ctx.fillStyle = '#4a2a4a';
  ctx.font = '700 22px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('You got the answer right!', cx, 58);

  // Middle text inside star
  ctx.fillStyle = '#4a2a4a';
  ctx.font = '700 18px Georgia, serif';
  ctx.fillText('You are intelligent.', cx, cy + 6);

  // Bottom text: riddle title
  ctx.fillStyle = '#7d3a66';
  ctx.font = '600 19px Georgia, serif';
  ctx.fillText(riddleTitle, cx, 358);
}

function StarPreview({
  riddleId,
  riddleTitle,
  reducedMotion,
}: {
  riddleId: string;
  riddleTitle: string;
  reducedMotion: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (canvasRef.current) {
      drawGoldStarCanvas(canvasRef.current, riddleTitle);
    }
  }, [riddleTitle]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `star-${riddleId}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="riddle-star-panel">
      <p className="riddle-star-label">Your star</p>
      <canvas
        ref={canvasRef}
        className={`riddle-star-canvas ${reducedMotion ? '' : 'riddle-star-canvas--glow'}`}
        aria-label={`Gold star earned for ${riddleTitle}`}
      />
      <button
        type="button"
        className="storybook-btn"
        onClick={handleDownload}
      >
        Download my star
      </button>
    </div>
  );
}

export function Activities({
  meta,
  riddles,
  reducedMotion,
  onGlitterBurst,
}: ActivitiesProps) {
  const [activeTab, setActiveTab] = useState<TabKey>('puzzle');
  const [announcement, setAnnouncement] = useState('');

  // ---- Puzzle State ----
  const [pieces, setPieces] = useState<PuzzlePiece[]>([]);
  const [placed, setPlaced] = useState<number[]>(PRE_PLACED);
  const [trayOrder, setTrayOrder] = useState<number[]>(() =>
    shuffleArray([1, 2, 3, 5, 6, 7, 8])
  );
  const [draggingId, setDraggingId] = useState<number | null>(null);
  const [dragOffset, setDragOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragOriginRef = useRef<{ startX: number; startY: number } | null>(null);
  const boardRef = useRef<HTMLDivElement | null>(null);
  const puzzleCelebratedRef = useRef(false);

  // Build 3×3 square puzzle tiles on a canvas from image-14
  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const side = Math.min(img.naturalWidth, img.naturalHeight);
      const sx = (img.naturalWidth - side) / 2;
      const sy = (img.naturalHeight - side) / 2;
      const tileSize = Math.floor(side / 3);
      const generated: PuzzlePiece[] = [];

      const tileCanvas = document.createElement('canvas');
      tileCanvas.width = 240;
      tileCanvas.height = 240;
      const ctx = tileCanvas.getContext('2d');
      if (!ctx) return;

      for (let i = 0; i < 9; i++) {
        const col = i % 3;
        const row = Math.floor(i / 3);
        ctx.clearRect(0, 0, 240, 240);
        ctx.drawImage(
          img,
          sx + col * tileSize,
          sy + row * tileSize,
          tileSize,
          tileSize,
          0,
          0,
          240,
          240
        );
        generated.push({ id: i, dataUrl: tileCanvas.toDataURL('image/jpeg', 0.9) });
      }
      setPieces(generated);
    };
    img.src = ASSETS.socialBg;
  }, []);

  const puzzleComplete = placed.length === 9;

  useEffect(() => {
    if (puzzleComplete && !puzzleCelebratedRef.current) {
      puzzleCelebratedRef.current = true;
      storybookAudio.play('chime');
      const rect = boardRef.current?.getBoundingClientRect();
      if (rect && !reducedMotion) {
        onGlitterBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
      }
      setAnnouncement('You found the whole picture.');
    }
  }, [puzzleComplete, reducedMotion, onGlitterBurst]);

  const handleShuffleTray = () => {
    const unplaced = [0, 1, 2, 3, 4, 5, 6, 7, 8].filter((id) => !placed.includes(id));
    setTrayOrder(shuffleArray(unplaced));
    storybookAudio.play('pageFlip');
  };

  const handlePlayAgainPuzzle = () => {
    puzzleCelebratedRef.current = false;
    setPlaced(PRE_PLACED);
    setTrayOrder(shuffleArray([1, 2, 3, 5, 6, 7, 8]));
    storybookAudio.play('pageFlip');
  };

  const handlePiecePointerDown = (id: number, e: PointerEvent<HTMLDivElement>) => {
    if (placed.includes(id)) return;
    e.stopPropagation();
    storybookAudio.unlock();
    storybookAudio.preloadAllAfterUnlock();
    e.currentTarget.setPointerCapture(e.pointerId);
    setDraggingId(id);
    setDragOffset({ x: 0, y: 0 });
    dragOriginRef.current = { startX: e.clientX, startY: e.clientY };
  };

  const handlePiecePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (draggingId === null || !dragOriginRef.current) return;
    e.stopPropagation();
    setDragOffset({
      x: e.clientX - dragOriginRef.current.startX,
      y: e.clientY - dragOriginRef.current.startY,
    });
  };

  const handlePiecePointerUp = (id: number, e: PointerEvent<HTMLDivElement>) => {
    if (draggingId !== id) return;
    e.stopPropagation();
    const board = boardRef.current;
    if (board) {
      const cellEl = board.querySelector(`[data-cell-id="${id}"]`);
      if (cellEl) {
        const rect = cellEl.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
        if (dist <= 48) {
          setPlaced((prev) => (prev.includes(id) ? prev : [...prev, id]));
          setTrayOrder((prev) => prev.filter((item) => item !== id));
          storybookAudio.play('shimmer');
          if (!reducedMotion) {
            onGlitterBurst(cx, cy);
          }
          setAnnouncement(`Placed piece ${placed.length + 1} of 9.`);
        }
      }
    }
    setDraggingId(null);
    setDragOffset({ x: 0, y: 0 });
    dragOriginRef.current = null;
  };

  // ---- Riddles State ----
  const [riddleIdx, setRiddleIdx] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [earnedIds, setEarnedIds] = useState<Record<string, boolean>>({});
  const [showSummary, setShowSummary] = useState(false);

  // Shuffle choices once per riddle visit so answers aren't always in the same slot
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const currentRiddle = riddles[riddleIdx];
  const shuffledChoices = useMemo(() => {
    if (!currentRiddle) return [];
    return shuffleArray(currentRiddle.choices);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [riddleIdx, shuffleSeed, currentRiddle?.id]);

  const earnedCount = Math.min(3, Object.values(earnedIds).filter(Boolean).length);
  const isCorrectReveal = revealed && selectedChoice === currentRiddle?.answer;

  const handleSelectChoice = (choice: string) => {
    if (revealed) return;
    storybookAudio.unlock();
    storybookAudio.preloadAllAfterUnlock();
    storybookAudio.play('shimmer');
    setSelectedChoice(choice);
  };

  const handleReveal = () => {
    if (!selectedChoice || revealed || !currentRiddle) return;
    setRevealed(true);
    if (selectedChoice === currentRiddle.answer) {
      setEarnedIds((prev) => ({ ...prev, [currentRiddle.id]: true }));
      storybookAudio.play('chime');
      if (!reducedMotion) {
        onGlitterBurst(window.innerWidth * 0.5, window.innerHeight * 0.42);
      }
      setAnnouncement('Correct answer! You earned a star.');
    } else {
      setAnnouncement(`Correct answer: ${currentRiddle.answer}.`);
    }
  };

  const handleNextRiddle = () => {
    if (riddleIdx < riddles.length - 1) {
      setRiddleIdx((i) => i + 1);
      setSelectedChoice(null);
      setRevealed(false);
    } else {
      setShowSummary(true);
    }
  };

  const handleRestartRiddles = () => {
    setRiddleIdx(0);
    setSelectedChoice(null);
    setRevealed(false);
    setShowSummary(false);
    setShuffleSeed((s) => s + 1);
    storybookAudio.play('pageFlip');
  };

  const handleTabKeyDown = useCallback((e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveTab((prev) => (prev === 'puzzle' ? 'riddles' : 'puzzle'));
    }
  }, []);

  const pieceById = (id: number) => pieces.find((p) => p.id === id)?.dataUrl;

  return (
    <article className="story-card activities-card">
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      <h2 className="story-heading">{meta.heading}</h2>

      {/* Tab bar */}
      <div
        className="activities-tabs"
        role="tablist"
        aria-label="Activities tabs"
        onKeyDown={handleTabKeyDown}
      >
        <button
          id="tab-puzzle"
          type="button"
          role="tab"
          aria-selected={activeTab === 'puzzle'}
          aria-controls="panel-puzzle"
          className={`activity-tab-btn ${activeTab === 'puzzle' ? 'is-active' : ''}`}
          onClick={() => setActiveTab('puzzle')}
        >
          {meta.puzzleTab}
        </button>
        <button
          id="tab-riddles"
          type="button"
          role="tab"
          aria-selected={activeTab === 'riddles'}
          aria-controls="panel-riddles"
          className={`activity-tab-btn ${activeTab === 'riddles' ? 'is-active' : ''}`}
          onClick={() => setActiveTab('riddles')}
        >
          {meta.riddlesTab}
        </button>
      </div>

      {/* Tab Panels */}
      <div className="activities-panel-wrap">
        <AnimatePresence mode="wait">
          {activeTab === 'puzzle' ? (
            <motion.div
              key="panel-puzzle"
              id="panel-puzzle"
              role="tabpanel"
              aria-labelledby="tab-puzzle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="puzzle-panel"
            >
              <p className="activities-subtitle">{meta.puzzleSubtitle}</p>

              <div className="puzzle-layout" data-no-swipe="true">
                {/* 3x3 Puzzle Board */}
                <div className="puzzle-board-col">
                  <div ref={boardRef} className="puzzle-board">
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((cellId) => {
                      const isPlaced = placed.includes(cellId);
                      const isStarter = PRE_PLACED.includes(cellId);
                      const src = pieceById(cellId);
                      return (
                        <div
                          key={cellId}
                          data-cell-id={cellId}
                          className={`puzzle-cell ${isPlaced ? 'puzzle-cell--placed' : ''} ${
                            isStarter ? 'puzzle-cell--starter' : ''
                          }`}
                        >
                          {isPlaced && src && (
                            <img
                              src={src}
                              alt={`Puzzle piece ${cellId + 1}`}
                              className="puzzle-tile-img"
                              draggable={false}
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <p className="puzzle-progress" aria-live="polite">
                    Placed {placed.length} of 9
                  </p>
                </div>

                {/* Unplaced Pieces Tray */}
                <div className="puzzle-tray-col">
                  {!puzzleComplete ? (
                    <>
                      <div className="puzzle-tray" aria-label="Puzzle pieces tray">
                        {trayOrder.map((id) => {
                          const src = pieceById(id);
                          const isDragging = draggingId === id;
                          return (
                            <div
                              key={id}
                              className={`puzzle-tray-piece ${isDragging ? 'is-dragging' : ''}`}
                              style={
                                isDragging
                                  ? {
                                      transform: `translate(${dragOffset.x}px, ${dragOffset.y}px) scale(1.05)`,
                                      zIndex: 50,
                                    }
                                  : undefined
                              }
                              onPointerDown={(e) => handlePiecePointerDown(id, e)}
                              onPointerMove={handlePiecePointerMove}
                              onPointerUp={(e) => handlePiecePointerUp(id, e)}
                              onPointerCancel={(e) => handlePiecePointerUp(id, e)}
                            >
                              {src && (
                                <img
                                  src={src}
                                  alt={`Draggable puzzle piece ${id + 1}`}
                                  className="puzzle-tile-img"
                                  draggable={false}
                                />
                              )}
                            </div>
                          );
                        })}
                      </div>

                      <button
                        type="button"
                        className="storybook-btn storybook-btn--secondary"
                        onClick={handleShuffleTray}
                      >
                        {meta.shuffleLabel}
                      </button>
                    </>
                  ) : (
                    <div className="puzzle-complete-box">
                      <p className="puzzle-complete-title">{meta.puzzleCompleteTitle}</p>
                      <p className="puzzle-complete-caption">{meta.puzzleCompleteCaption}</p>
                      <button
                        type="button"
                        className="storybook-btn"
                        onClick={handlePlayAgainPuzzle}
                      >
                        {meta.playAgainLabel}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="panel-riddles"
              id="panel-riddles"
              role="tabpanel"
              aria-labelledby="tab-riddles"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="riddles-panel"
            >
              <p className="activities-subtitle">{meta.riddlesSubtitle}</p>

              {!showSummary && currentRiddle ? (
                <div className="riddle-box">
                  <p className="riddle-progress">
                    Riddle {riddleIdx + 1} of {riddles.length}
                  </p>
                  <h3 className="riddle-title">{currentRiddle.title}</h3>
                  <p className="riddle-question">{currentRiddle.question}</p>

                  <div
                    className="riddle-choices"
                    role="radiogroup"
                    aria-label={currentRiddle.title}
                  >
                    {shuffledChoices.map((choice) => {
                      const isSelected = selectedChoice === choice;
                      const isCorrect = choice === currentRiddle.answer;
                      const highlightCorrect = revealed && isCorrect;
                      return (
                        <button
                          key={choice}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          className={`riddle-choice-btn ${
                            isSelected && !revealed ? 'is-selected' : ''
                          } ${highlightCorrect ? 'is-correct' : ''}`}
                          onClick={() => handleSelectChoice(choice)}
                          disabled={revealed}
                        >
                          <span>{choice}</span>
                          {highlightCorrect && (
                            <span className="riddle-check" aria-hidden="true">
                              ✓
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {!revealed ? (
                    <div className="riddle-actions">
                      <button
                        type="button"
                        className="storybook-btn"
                        disabled={!selectedChoice}
                        onClick={handleReveal}
                      >
                        {meta.revealLabel}
                      </button>
                    </div>
                  ) : (
                    <>
                      {isCorrectReveal && (
                        <StarPreview
                          riddleId={currentRiddle.id}
                          riddleTitle={currentRiddle.title}
                          reducedMotion={reducedMotion}
                        />
                      )}
                      <div className="riddle-actions">
                        <button
                          type="button"
                          className="storybook-btn"
                          onClick={handleNextRiddle}
                        >
                          {riddleIdx < riddles.length - 1
                            ? meta.nextRiddleLabel
                            : meta.seeStarsLabel}
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <div className="riddles-summary">
                  <h3 className="riddle-summary-title">Your stars</h3>
                  <p className="riddle-summary-text">
                    You earned {earnedCount} of {riddles.length} stars
                  </p>
                  <button
                    type="button"
                    className="storybook-btn"
                    onClick={handleRestartRiddles}
                  >
                    {meta.startAgainLabel}
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </article>
  );
}
