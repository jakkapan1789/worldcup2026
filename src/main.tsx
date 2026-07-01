import React from "react";
import ReactDOM from "react-dom/client";
import { Check, Crown, LogOut, RotateCcw, Trophy, UserRound } from "lucide-react";
import "./styles.css";

type Team = {
  id: string;
  name: string;
  group: string;
  confederation: string;
  flag?: string;
};

type Match = {
  id: string;
  label: string;
  left: string;
  right: string;
};

type RoundKey = "r16" | "qf" | "sf" | "final";
type Picks = Record<string, string>;

const teams: Team[] = [
  { id: "mexico", name: "Mexico", group: "A", confederation: "CONCACAF", flag: "🇲🇽" },
  { id: "south-africa", name: "South Africa", group: "A", confederation: "CAF", flag: "🇿🇦" },
  { id: "canada", name: "Canada", group: "B", confederation: "CONCACAF", flag: "🇨🇦" },
  { id: "switzerland", name: "Switzerland", group: "B", confederation: "UEFA", flag: "🇨🇭" },
  { id: "brazil", name: "Brazil", group: "C", confederation: "CONMEBOL", flag: "🇧🇷" },
  { id: "germany", name: "Germany", group: "E", confederation: "UEFA", flag: "🇩🇪" },
  { id: "netherlands", name: "Netherlands", group: "F", confederation: "UEFA", flag: "🇳🇱" },
  { id: "morocco", name: "Morocco", group: "F", confederation: "CAF", flag: "🇲🇦" },
  { id: "usa", name: "USA", group: "D", confederation: "CONCACAF", flag: "🇺🇸" },
  { id: "bosnia", name: "Bosnia & Herzegovina", group: "D", confederation: "UEFA", flag: "🇧🇦" },
  { id: "belgium", name: "Belgium", group: "G", confederation: "UEFA", flag: "🇧🇪" },
  { id: "france", name: "France", group: "I", confederation: "UEFA", flag: "🇫🇷" },
  { id: "sweden", name: "Sweden", group: "I", confederation: "UEFA", flag: "🇸🇪" },
  { id: "argentina", name: "Argentina", group: "J", confederation: "CONMEBOL", flag: "🇦🇷" },
  { id: "cape-verde", name: "Cape Verde", group: "J", confederation: "CAF", flag: "🇨🇻" },
  { id: "spain", name: "Spain", group: "H", confederation: "UEFA", flag: "🇪🇸" },
  { id: "australia", name: "Australia", group: "K", confederation: "AFC", flag: "🇦🇺" },
  { id: "egypt", name: "Egypt", group: "K", confederation: "CAF", flag: "🇪🇬" },
  { id: "ivory-coast", name: "Ivory Coast", group: "C", confederation: "CAF", flag: "🇨🇮" },
  { id: "norway", name: "Norway", group: "C", confederation: "UEFA", flag: "🇳🇴" },
  { id: "japan", name: "Japan", group: "C", confederation: "AFC", flag: "🇯🇵" },
  { id: "paraguay", name: "Paraguay", group: "E", confederation: "CONMEBOL", flag: "🇵🇾" },
  { id: "colombia", name: "Colombia", group: "K", confederation: "CONMEBOL", flag: "🇨🇴" },
  { id: "england", name: "England", group: "L", confederation: "UEFA", flag: "🏴" },
  { id: "portugal", name: "Portugal", group: "L", confederation: "UEFA", flag: "🇵🇹" },
  { id: "croatia", name: "Croatia", group: "L", confederation: "UEFA", flag: "🇭🇷" },
  { id: "austria", name: "Austria", group: "J", confederation: "UEFA", flag: "🇦🇹" },
  { id: "algeria", name: "Algeria", group: "J", confederation: "CAF", flag: "🇩🇿" },
  { id: "dr-congo", name: "DR Congo", group: "L", confederation: "CAF", flag: "🇨🇩" },
  { id: "ghana", name: "Ghana", group: "H", confederation: "CAF", flag: "🇬🇭" },
  { id: "senegal", name: "Senegal", group: "K", confederation: "CAF", flag: "🇸🇳" },
  { id: "ecuador", name: "Ecuador", group: "A", confederation: "CONMEBOL", flag: "🇪🇨" },
  { id: "new-zealand", name: "New Zealand", group: "TBD", confederation: "OFC", flag: "🇳🇿" },
  { id: "iran", name: "Iran", group: "J", confederation: "AFC", flag: "🇮🇷" },
  { id: "jordan", name: "Jordan", group: "J", confederation: "AFC", flag: "🇯🇴" },
  { id: "uzbekistan", name: "Uzbekistan", group: "L", confederation: "AFC", flag: "🇺🇿" },
  { id: "qatar", name: "Qatar", group: "TBD", confederation: "AFC", flag: "🇶🇦" },
  { id: "saudi-arabia", name: "Saudi Arabia", group: "TBD", confederation: "AFC", flag: "🇸🇦" },
  { id: "iraq", name: "Iraq", group: "TBD", confederation: "AFC", flag: "🇮🇶" },
  { id: "curacao", name: "Curacao", group: "TBD", confederation: "CONCACAF", flag: "🇨🇼" },
  { id: "haiti", name: "Haiti", group: "TBD", confederation: "CONCACAF", flag: "🇭🇹" },
  { id: "panama", name: "Panama", group: "L", confederation: "CONCACAF", flag: "🇵🇦" },
  { id: "czech-republic", name: "Czech Republic", group: "TBD", confederation: "UEFA", flag: "🇨🇿" },
  { id: "scotland", name: "Scotland", group: "TBD", confederation: "UEFA", flag: "🏴" },
  { id: "turkey", name: "Turkey", group: "TBD", confederation: "UEFA", flag: "🇹🇷" },
  { id: "uruguay", name: "Uruguay", group: "TBD", confederation: "CONMEBOL", flag: "🇺🇾" },
  { id: "chile", name: "Chile", group: "TBD", confederation: "CONMEBOL", flag: "🇨🇱" },
  { id: "bolivia", name: "Bolivia", group: "TBD", confederation: "CONMEBOL", flag: "🇧🇴" },
];

const teamMap = new Map(teams.map((team) => [team.id, team]));

// Last 16: eight ties between qualified teams, seeded so favourites meet late.
const r16Matches: Match[] = [
  { id: "r16-1", label: "Round of 16", left: "brazil", right: "morocco" },
  { id: "r16-2", label: "Round of 16", left: "france", right: "japan" },
  { id: "r16-3", label: "Round of 16", left: "argentina", right: "colombia" },
  { id: "r16-4", label: "Round of 16", left: "spain", right: "usa" },
  { id: "r16-5", label: "Round of 16", left: "england", right: "uruguay" },
  { id: "r16-6", label: "Round of 16", left: "germany", right: "mexico" },
  { id: "r16-7", label: "Round of 16", left: "portugal", right: "croatia" },
  { id: "r16-8", label: "Round of 16", left: "netherlands", right: "belgium" },
];

const nextRounds: Record<Exclude<RoundKey, "r16">, Match[]> = {
  qf: pairMatches("qf", 4, "Quarter-finals"),
  sf: pairMatches("sf", 2, "Semi-finals"),
  final: [{ id: "final-1", label: "Final", left: "sf-1", right: "sf-2" }],
};

function pairMatches(prefix: string, count: number, label: string): Match[] {
  return Array.from({ length: count }, (_, index) => ({
    id: `${prefix}-${index + 1}`,
    label,
    left: previousMatchId(prefix, index * 2 + 1),
    right: previousMatchId(prefix, index * 2 + 2),
  }));
}

function previousMatchId(prefix: string, number: number) {
  if (prefix === "qf") return `r16-${number}`;
  if (prefix === "sf") return `qf-${number}`;
  return `sf-${number}`;
}

function App() {
  const [userName, setUserName] = React.useState(() => localStorage.getItem("wc2026-user") || "");
  const [draftName, setDraftName] = React.useState("");
  const storageKey = userName ? `wc2026-picks-${userName.toLowerCase().replace(/\s+/g, "-")}` : "";
  const [picks, setPicks] = React.useState<Picks>({});

  React.useEffect(() => {
    if (!storageKey) return;
    setPicks(JSON.parse(localStorage.getItem(storageKey) || "{}"));
  }, [storageKey]);

  React.useEffect(() => {
    if (!storageKey) return;
    localStorage.setItem(storageKey, JSON.stringify(picks));
  }, [picks, storageKey]);

  function login(event: React.FormEvent) {
    event.preventDefault();
    const name = draftName.trim();
    if (!name) return;
    localStorage.setItem("wc2026-user", name);
    setUserName(name);
  }

  function logout() {
    localStorage.removeItem("wc2026-user");
    setUserName("");
    setDraftName("");
    setPicks({});
  }

  if (!userName) {
    return (
      <main className="login-shell">
        <section className="login-panel">
          <div className="brand-mark"><Trophy size={28} /> WC26</div>
          <h1>รอบน็อกเอาต์</h1>
          <p>ใส่ชื่อของคุณเพื่อเริ่มทายผลแบบ bracket จนถึงแชมป์อันดับ 1</p>
          <form onSubmit={login} className="login-form">
            <label htmlFor="name">ชื่อผู้เล่น</label>
            <input id="name" value={draftName} onChange={(event) => setDraftName(event.target.value)} placeholder="เช่น Team Marketing" />
            <button type="submit"><Check size={18} /> Login</button>
          </form>
        </section>
      </main>
    );
  }

  const champion = getWinner("final-1", picks);
  const totalPicks = allMatches().length;
  const donePicks = allMatches().filter((match) => picks[match.id]).length;

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="ribbon">
          <Trophy size={20} />
          <span>รอบน็อกเอาต์</span>
        </div>
        <div className="top-actions">
          <span className="user-chip"><UserRound size={15} /> {userName}</span>
          <button type="button" className="ghost" onClick={() => setPicks({})} aria-label="Reset picks"><RotateCcw size={15} /> <span className="ghost-label">Reset</span></button>
          <button type="button" className="ghost" onClick={logout} aria-label="Logout"><LogOut size={15} /> <span className="ghost-label">Logout</span></button>
        </div>
      </header>

      <section className="winner-strip">
        <span className="winner-label"><Crown size={16} /> แชมป์ที่คุณทาย</span>
        <strong>{champion ? renderName(champion) : "ยังไม่ได้เลือกแชมป์"}</strong>
        <div className="progress">
          <div className="progress-bar" style={{ width: `${(donePicks / totalPicks) * 100}%` }} />
          <span className="progress-text">ทายแล้ว {donePicks}/{totalPicks}</span>
        </div>
      </section>

      <span className="scroll-hint" aria-hidden="true">← เลื่อนเพื่อดูทั้งสาย →</span>

      <div className="bracket-scroll">
        <section className="bracket-board" aria-label="World Cup knockout bracket">
          <BracketLines />
          <div className="bracket-grid">
            <RoundColumn title="Round of 16" matches={r16Matches.slice(0, 4)} picks={picks} setPicks={setPicks} />
            <RoundColumn title="Quarter-finals" matches={nextRounds.qf.slice(0, 2)} picks={picks} setPicks={setPicks} />
            <RoundColumn title="Semi-finals" matches={nextRounds.sf.slice(0, 1)} picks={picks} setPicks={setPicks} />
            <div className="final-stack">
              <span className="final-crown"><Trophy size={26} /></span>
              <MatchCard match={nextRounds.final[0]} picks={picks} setPicks={setPicks} featured />
            </div>
            <RoundColumn title="Semi-finals" matches={nextRounds.sf.slice(1, 2)} picks={picks} setPicks={setPicks} />
            <RoundColumn title="Quarter-finals" matches={nextRounds.qf.slice(2, 4)} picks={picks} setPicks={setPicks} />
            <RoundColumn title="Round of 16" matches={r16Matches.slice(4, 8)} picks={picks} setPicks={setPicks} />
          </div>
        </section>
      </div>
    </main>
  );
}

function RoundColumn({ title, matches, picks, setPicks }: { title: string; matches: Match[]; picks: Picks; setPicks: React.Dispatch<React.SetStateAction<Picks>> }) {
  return (
    <div className="round-column">
      <h3>{title}</h3>
      <div className="match-list">
        {matches.map((match) => <MatchCard key={match.id} match={match} picks={picks} setPicks={setPicks} />)}
      </div>
    </div>
  );
}

function MatchCard({ match, picks, setPicks, featured = false }: { match: Match; picks: Picks; setPicks: React.Dispatch<React.SetStateAction<Picks>>; featured?: boolean }) {
  const left = resolveSlot(match.left, picks);
  const right = resolveSlot(match.right, picks);
  const selected = picks[match.id];

  function choose(teamId: string) {
    setPicks((current) => pruneDependentPicks({ ...current, [match.id]: teamId }, match.id));
  }

  return (
    <article className={`match-card ${featured ? "featured" : ""}`} data-match-id={match.id}>
      <span className="match-label">{match.label}</span>
      <PickRow teamId={left} selected={selected === left} onPick={() => left && choose(left)} />
      <PickRow teamId={right} selected={selected === right} onPick={() => right && choose(right)} />
    </article>
  );
}

type BracketLine = {
  id: string;
  path: string;
  side: "left" | "right";
};

function BracketLines() {
  const [lines, setLines] = React.useState<BracketLine[]>([]);

  React.useLayoutEffect(() => {
    const boardElement = document.querySelector<HTMLElement>(".bracket-board");
    if (!boardElement) return;
    const board = boardElement;

    let frame = 0;

    function updateLines() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const boardRect = board.getBoundingClientRect();
        const nextLines = bracketEdges().flatMap(({ from, to }) => {
          const fromElement = board.querySelector<HTMLElement>(`[data-match-id="${from}"]`);
          const toElement = board.querySelector<HTMLElement>(`[data-match-id="${to}"]`);
          if (!fromElement || !toElement) return [];

          const fromRect = fromElement.getBoundingClientRect();
          const toRect = toElement.getBoundingClientRect();
          const fromCenterX = fromRect.left + fromRect.width / 2 - boardRect.left;
          const fromCenterY = fromRect.top + fromRect.height / 2 - boardRect.top;
          const toCenterX = toRect.left + toRect.width / 2 - boardRect.left;
          const toCenterY = toRect.top + toRect.height / 2 - boardRect.top;
          const side: BracketLine["side"] = fromCenterX < toCenterX ? "left" : "right";
          const startX = side === "left" ? fromRect.right - boardRect.left : fromRect.left - boardRect.left;
          const endX = side === "left" ? toRect.left - boardRect.left : toRect.right - boardRect.left;
          const elbowX = startX + (endX - startX) / 2;
          const path = `M ${startX} ${fromCenterY} H ${elbowX} V ${toCenterY} H ${endX}`;

          return [{ id: `${from}-${to}`, path, side }];
        });

        setLines(nextLines);
      });
    }

    updateLines();

    const resizeObserver = new ResizeObserver(updateLines);
    resizeObserver.observe(board);
    board.querySelectorAll(".match-card").forEach((element) => resizeObserver.observe(element));
    window.addEventListener("resize", updateLines);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateLines);
    };
  }, []);

  return (
    <svg className="bracket-lines" aria-hidden="true">
      {lines.map((line) => (
        <path key={line.id} className={`bracket-line ${line.side}`} d={line.path} />
      ))}
    </svg>
  );
}

function bracketEdges() {
  return [...nextRounds.qf, ...nextRounds.sf, ...nextRounds.final].flatMap((match) => [
    { from: match.left, to: match.id },
    { from: match.right, to: match.id },
  ]);
}

function PickRow({ teamId, selected, onPick }: { teamId: string; selected: boolean; onPick: () => void }) {
  const team = teamId ? teamMap.get(teamId) : undefined;

  return (
    <button
      type="button"
      className={`pick-row ${selected ? "selected" : ""}`}
      disabled={!teamId}
      onClick={onPick}
      title={team?.name || "Awaiting winner"}
      aria-label={team ? `Pick ${team.name}` : "Awaiting winner"}
    >
      {teamId ? <TeamLine id={teamId} /> : <span className="empty-slot">...</span>}
    </button>
  );
}

function TeamLine({ id }: { id: string }) {
  const team = teamMap.get(id);
  if (!team) return <span className="empty-slot">Awaiting winner</span>;
  return (
    <span className="team-line">
      <span className="flag">{team.flag || "□"}</span>
      <span>{shortName(team.name)}</span>
    </span>
  );
}

function shortName(name: string) {
  if (name === "Bosnia & Herzegovina") return "Bosnia";
  if (name === "South Africa") return "S. Africa";
  if (name === "Ivory Coast") return "Ivory";
  if (name === "Cape Verde") return "C. Verde";
  return name;
}

function resolveSlot(slot: string, picks: Picks): string {
  if (teamMap.has(slot)) return slot;
  if (slot.startsWith("empty")) return "";
  return picks[slot] || "";
}

function getWinner(matchId: string, picks: Picks) {
  return picks[matchId] || "";
}

function renderName(id: string) {
  const team = teamMap.get(id);
  return team ? `${team.flag || ""} ${team.name}` : "TBD";
}

function pruneDependentPicks(next: Picks, changedMatch: string) {
  const dependencies = allMatches().filter((match) => match.left === changedMatch || match.right === changedMatch).map((match) => match.id);
  const stack = [...dependencies];
  while (stack.length) {
    const matchId = stack.pop() as string;
    delete next[matchId];
    allMatches().forEach((match) => {
      if (match.left === matchId || match.right === matchId) stack.push(match.id);
    });
  }
  return next;
}

function allMatches() {
  return [...r16Matches, ...nextRounds.qf, ...nextRounds.sf, ...nextRounds.final];
}

ReactDOM.createRoot(document.getElementById("root")!).render(<App />);
