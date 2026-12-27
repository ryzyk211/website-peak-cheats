"use client";

import { Eye, EyeOff, GripVertical, Maximize2, Minimize2 } from "lucide-react";
import { Geist } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import { useCursorDepth } from "../../lib/use-cursor-depth";
import GameMenu from "./GameMenu";
import { GAMES } from "./game-menus";
import styles from "./MenuShowcase.module.css";

// The font of the real menu.
const geist = Geist({ subsets: ["latin"] });

/** What the crosshair options of a menu look like, in the middle of the picture. */
function Crosshair({ values }) {
  const { crosshairType: type = "Cross", crosshairLength: length, crosshairWidth: width, crosshairGap: gap } = values;
  const outline = (values.crosshairOutlineWidth ?? 1) * 2;
  const outlineColor = values.crosshairOutlineColor0 ?? "#000000";
  const hasDot = values.crosshairDot || type.includes("Dot");
  const dotSize = values.crosshairDotSize ?? Math.max(width / 2, 0.75);
  const arm = `M0 ${gap}V${gap + length}`;
  const turns = type === "T-Shape" || values.crosshairT ? [0, 90, 270] : [0, 90, 180, 270];
  let shape = null;
  if (type === "Circle") shape = <circle r={gap + length} />;
  else if (type !== "Dot") shape = turns.map((turn) => <path key={turn} d={arm} transform={`rotate(${turn})`} />);
  return (
    <svg className={styles.crosshair} viewBox="-70 -70 140 140" style={{ opacity: values.crosshairAlpha ?? 1 }} aria-hidden="true">
      {values.crosshairOutline ? (
        <g stroke={outlineColor} strokeWidth={width + outline}>
          {shape}
          {hasDot ? <circle r={dotSize + outline / 2} fill={outlineColor} stroke="none" /> : null}
        </g>
      ) : null}
      <g stroke={values.crosshairColor0} strokeWidth={width}>
        {shape}
        {hasDot ? <circle r={dotSize} fill={values.crosshairDotColor0 ?? values.crosshairColor0} stroke="none" /> : null}
      </g>
    </svg>
  );
}

/** Draws the aim circle and the crosshair. Most pictures already show the first settings, so there only once these change. */
function Overlay({ values, game }) {
  const { start, isBare, fovUnit = 1 } = game;
  const isChanged = (word) => isBare || Object.keys(values).some((key) => key.toLowerCase().includes(word) && values[key] !== start[key]);
  return (
    <>
      {isChanged("fov") && (values.showFov || values.fillFov) ? (
        <i
          className={styles.fov}
          style={{
            "--size": values.fovSize * fovUnit,
            "--ring": values.showFov ? values.showFovColor0 : "transparent",
            "--fill": values.fillFov ? values.fillFovColor0 : "transparent",
          }}
        />
      ) : null}
      {isChanged("crosshair") && values.crosshair ? <Crosshair values={values} /> : null}
    </>
  );
}

/** A picture of the chosen game with a working copy of its menu on top. The menu can be hidden, moved and played with. */
export default function MenuShowcase() {
  const [gameId, setGameId] = useState(GAMES[0].id);
  const [opened, setOpened] = useState([GAMES[0].id]); // Games that were chosen or are about to be; each keeps its menu and picture.
  const [allValues, setAllValues] = useState(() => Object.fromEntries(GAMES.map(({ id, start }) => [id, start])));
  const [isOpen, setIsOpen] = useState(true);
  const [isLarge, setIsLarge] = useState(false);
  const [place, setPlace] = useState({ x: 0, y: 0 }); // 0 to 1 of the free space around the menu
  const stageRef = useCursorDepth("[data-menu]");
  const boxRef = useRef(null);

  const game = GAMES.find(({ id }) => id === gameId);
  const openGame = (id) => setOpened((current) => (current.includes(id) ? current : [...current, id]));
  const setValues = (id, next) =>
    setAllValues((current) => ({ ...current, [id]: typeof next === "function" ? next(current[id]) : next }));

  // On a phone the menu covers the whole picture, so it starts hidden there.
  useEffect(() => {
    if (window.matchMedia("(max-width: 700px)").matches) setIsOpen(false);
  }, []);

  const move = (from, dx, dy) => {
    const area = boxRef.current.parentElement;
    const clamp = (value) => Math.max(0, Math.min(1, value));
    const freeX = area.clientWidth - boxRef.current.offsetWidth;
    const freeY = area.clientHeight - boxRef.current.offsetHeight;
    setPlace({ x: freeX > 0 ? clamp(from.x + dx / freeX) : 0, y: freeY > 0 ? clamp(from.y + dy / freeY) : 0 });
  };

  function handlePointerDown(event) {
    const handle = event.target.closest("[data-drag]");
    if (!handle || event.button !== 0 || event.target.closest("header button")) return;
    const start = { x: event.clientX, y: event.clientY };
    const from = place;
    handle.setPointerCapture(event.pointerId);
    const handleMove = (next) => move(from, next.clientX - start.x, next.clientY - start.y);
    const stop = () => {
      handle.removeEventListener("pointermove", handleMove);
      handle.removeEventListener("pointerup", stop);
      handle.removeEventListener("pointercancel", stop);
    };
    handle.addEventListener("pointermove", handleMove);
    handle.addEventListener("pointerup", stop);
    handle.addEventListener("pointercancel", stop);
  }

  function handleGripKey(event) {
    const step = { ArrowLeft: [-24, 0], ArrowRight: [24, 0], ArrowUp: [0, -24], ArrowDown: [0, 24] }[event.key];
    if (!step) return;
    event.preventDefault();
    move(place, ...step);
  }

  return (
    <section className={styles.showcase} aria-label="Menu preview" data-reveal>
      <div className={styles.stage} ref={stageRef}>
        <div className={styles.screen}>
          {GAMES.filter(({ id }) => opened.includes(id)).map(({ id, name, picture }) => (
            <img key={id} className={styles.picture} src={picture} alt={`${name} with the overlay on`} hidden={id !== gameId} draggable={false} />
          ))}
          <Overlay key={gameId} values={allValues[gameId]} game={game} />
          <div className={styles.area}>
            <div
              ref={boxRef}
              className={`${geist.className} ${styles.box}`}
              data-menu
              data-large={isLarge || undefined}
              style={{ "--left": place.x, "--top": place.y }}
              onPointerDown={handlePointerDown}
            >
              <div className={styles.toolbars}>
                <div className={styles.toolbar}>
                  <button type="button" data-drag aria-label="Move the menu" onKeyDown={handleGripKey}>
                    <GripVertical size={16} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className={styles.resize}
                    aria-label={isLarge ? "Make the menu smaller" : "Make the menu larger"}
                    title={isLarge ? "Smaller" : "Larger"}
                    onClick={() => {
                      setIsLarge(!isLarge);
                      setIsOpen(true);
                    }}
                  >
                    {isLarge ? <Minimize2 size={14} aria-hidden="true" /> : <Maximize2 size={14} aria-hidden="true" />}
                  </button>
                  <button type="button" aria-expanded={isOpen} aria-controls="menu-showcase" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <Eye size={17} aria-hidden="true" /> : <EyeOff size={17} aria-hidden="true" />}
                    In-game menu
                  </button>
                </div>
                <div className={`${styles.toolbar} ${styles.games}`} role="group" aria-label="Game">
                  {GAMES.map(({ id, name, icon }) => (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={id === gameId}
                      aria-label={name}
                      title={name}
                      onPointerEnter={() => openGame(id)}
                      onFocus={() => openGame(id)}
                      onClick={() => {
                        openGame(id);
                        setGameId(id);
                      }}
                    >
                      <img src={icon} alt="" width={20} height={20} draggable={false} />
                      <span aria-hidden="true">{name}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div id="menu-showcase" className={styles.panel} data-open={isOpen || undefined} inert={!isOpen}>
                {GAMES.filter(({ id }) => opened.includes(id)).map((item) => (
                  <div key={item.id} hidden={item.id !== gameId}>
                    <GameMenu
                      game={item}
                      values={allValues[item.id]}
                      setValues={(next) => setValues(item.id, next)}
                      onUnload={() => setIsOpen(false)}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
