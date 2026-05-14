"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "signal", label: "01", title: "SIGNAL" },
  { id: "airspace", label: "02", title: "AIRSPACE" },
  { id: "race", label: "03", title: "RACE" },
  { id: "workshop", label: "04", title: "WORKSHOP" },
  { id: "members", label: "05", title: "MEMBERS" },
  { id: "join", label: "06", title: "JOIN" }
];

const timeline = [
  ["00:00", "ARM", "accent"],
  ["00:18", "GATE 02", "red"],
  ["00:36", "SPLIT-S", "accent"],
  ["00:52", "FINAL", "red"]
];

const pilots = [
  {
    className: "pilot-ak",
    image: "/images/member-ak.png",
    osd: "VOLT 22.4V  ARM 03:17",
    name: "阿K",
    joined: "JOINED / 2 YEARS",
    note: "第三次穿桥终于成了。电调温度略高，下次调 D 值。"
  },
  {
    className: "pilot-l",
    image: "/images/member-l.png",
    osd: "RSSI 91  LAP 00:42",
    name: "L酱",
    joined: "JOINED / 8 MONTHS",
    note: "在 MUMU 飞场完成了人生第一条完整赛道。"
  },
  {
    className: "pilot-zhang",
    image: "/images/member-zhang.png",
    osd: "ALT 12M  THR 47%",
    name: "老张",
    joined: "JOINED / 3 YEARS",
    note: "帮新人调了台 5 寸机，他的首飞比我当年稳多了。"
  },
  {
    className: "pilot-ono",
    image: "/images/member-ono.png",
    osd: "MODE ACRO  REC ON",
    name: "小野",
    joined: "JOINED / 1.5 YEARS",
    note: "花飞动作包练了三个月，感谢 MUMU 的指导。"
  }
];

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const assetPath = (path) => `${basePath}${path}`;

function useStageScale() {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const resize = () => {
      setScale(Math.min(window.innerWidth / 1440, window.innerHeight / 900, 1));
    };

    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  return scale;
}

function useActiveSection() {
  const [active, setActive] = useState(sections[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (current?.target?.id) {
          setActive(current.target.id);
        }
      },
      { threshold: [0.42, 0.58, 0.72] }
    );

    sections.forEach((section) => {
      const node = document.getElementById(section.id);
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);

  return active;
}

function SectionNav({ active }) {
  return (
    <nav className="section-nav" aria-label="章节导航">
      {sections.map((section) => (
        <a
          key={section.id}
          className={active === section.id ? "active" : ""}
          href={`#${section.id}`}
          aria-label={`${section.label} ${section.title}`}
        >
          <span>{section.label}</span>
        </a>
      ))}
    </nav>
  );
}

function Kicker({ children, red = false }) {
  return <p className={red ? "kicker red" : "kicker"}>{children}</p>;
}

function Stage({ children, scale }) {
  return (
    <div className="stage" style={{ "--stage-scale": scale }}>
      {children}
    </div>
  );
}

function SignalSection({ scale }) {
  return (
    <section className="screen screen-signal" id="signal">
      <Stage scale={scale}>
        <div className="glow hero-glow" />
        <div className="streak streak-s1-a" />
        <div className="streak streak-s1-b" />
        <div className="scan-grid pin" style={{ left: 120, top: 120, width: 1200, height: 670 }}>
          <div className="scan-line" />
        </div>

        <div className="pin top-status" style={{ left: 120, top: 40, width: 1200, height: 44 }}>
          <span>MUMU FPV CLUB</span>
          <span>RSSI 99  ·  LINK ARMED  ·  CH 05</span>
        </div>

        <div className="pin brand-intro" style={{ left: 270, top: 96, width: 900 }}>
          <img className="brand-logo breath" src={assetPath("/logo.png")} alt="MUMU FPV俱乐部标识" />
          <h1>MUMU FPV俱乐部</h1>
          <p>在同一个频率里起飞：穿越机训练、竞速航拍、维修调参和城市空域探索。</p>
          <div className="hero-actions">
            <a className="btn primary" href="#join">进入频率</a>
            <a className="btn secondary" href="#airspace">等待信号</a>
          </div>
        </div>

        <div className="pin receiver-console" style={{ left: 210, top: 526, width: 1020, height: 270 }}>
          <div className="receiver-header">
            <span>FPV RECEIVER / SIGNAL LOCK</span>
            <span>RSSI 91 · LINK ARMED</span>
          </div>
          <div className="receiver-params">
            <span>BAND:A CH:F-1</span>
            <span>FREQ:5800 MHz</span>
            <span>NOISE FLOOR -92dB</span>
          </div>
          <div className="carrier-field">
            <svg className="receiver-wave" width="455" height="116" viewBox="0 0 455 116" role="img" aria-label="接收机载波锁定波形">
              <path d="M4 58 H54 C66 58 66 28 80 28 C96 28 96 88 112 88 C128 88 128 42 144 42 C160 42 160 58 178 58 H214 C229 58 229 16 246 16 C264 16 264 100 282 100 C300 100 300 48 318 48 C336 48 336 58 354 58 H451" />
            </svg>
            <i className="lock-point" />
          </div>
          <div className="rssi-readout">
            <strong>91</strong>
            <span>RSSI</span>
            <em>RSSI / LOCKED</em>
            <small>latency 18ms · hdop 0.7</small>
          </div>
          <div className="osd-strip">
            <span>ARM: READY</span>
            <span>SAT 18</span>
            <span>VTX 25MW</span>
            <span>HOME VECTOR +12°</span>
            <span>MUMU FIELD ONLINE</span>
          </div>
        </div>
      </Stage>
    </section>
  );
}

function AirspaceSection({ scale, isActive }) {
  return (
    <section className={isActive ? "screen screen-airspace is-active" : "screen screen-airspace"} id="airspace">
      <Stage scale={scale}>
        <div className="streak streak-s2-a" />
        <div className="streak streak-s2-b red" />
        <div className="pin centered-copy" style={{ left: 120, top: 70, width: 1200 }}>
          <Kicker>02 / AIRFIELD DARK SATELLITE MAP</Kicker>
          <h2>我们的低空练习场</h2>
          <p>把每一次起降、穿门、返航和围观都标进同一张空域图。</p>
        </div>

        <div className="pin media-panel map-panel" style={{ left: 120, top: 238, width: 1200, height: 570 }}>
          <img src={assetPath("/images/airspace-map.png")} alt="暗黑航拍低空练习场地图" />
          <svg className="airspace-boundary" width="1200" height="570" viewBox="0 0 1200 570" aria-hidden="true">
            <path d="M98 330 L218 92 L438 82 L676 52 L1016 30 L1128 132 L1002 456 L230 526 Z" />
          </svg>
          <div className="map-scan-line" />
          <div className="osd-frame">
            <span className="top-left">OSD: MUMU_FIELD_03  LAT 31.22  LONG 121.48</span>
            <span className="bottom-left">HOME 000m  ·  SAT 18  ·  HDOP 0.7  ·  VTX 25MW</span>
          </div>
          <i className="map-lock map-lock-a" />
          <i className="map-lock map-lock-b" />
          <div className="hotspot hotspot-a" style={{ left: 260, top: 92, width: 178 }}>
            <strong>TAKEOFF PAD</strong>
            <span>wind 2.4m/s  NE</span>
          </div>
          <div className="hotspot hotspot-b" style={{ left: 822, top: 304, width: 190 }}>
            <strong className="accent">SPLIT-S CORRIDOR</strong>
            <span>alt cap 35m</span>
          </div>
        </div>
      </Stage>
    </section>
  );
}

function RaceSection({ scale, isActive }) {
  return (
    <section className={isActive ? "screen screen-race is-active" : "screen screen-race"} id="race">
      <Stage scale={scale}>
        <div className="streak streak-s3-a red" />
        <div className="streak streak-s3-b" />
        <div className="pin centered-copy" style={{ left: 120, top: 62, width: 1200 }}>
          <Kicker red>03 / RACE TRACK BULLET TIME</Kicker>
          <h2>速度基因，在门框之间显影</h2>
          <p>从第一圈试线到决赛压弯，把每一个油门点都拆成可复盘的时间轴。</p>
        </div>

        <div className="pin media-panel race-panel" style={{ left: 120, top: 224, width: 1200, height: 465 }}>
          <img src={assetPath("/images/race-bullet-time.png")} alt="FPV 子弹时间竞速穿越画面" />
          <div className="race-speed-sweep race-speed-cyan" />
          <div className="race-speed-sweep race-speed-red" />
          <i className="race-reticle" />
          <div className="hud-chip race-chip" style={{ left: 770, top: 312, width: 218 }}>
            <strong>LAP DELTA  -00.42</strong>
            <span>throttle spike at gate 02</span>
          </div>
        </div>

        <div className="pin race-timeline" style={{ left: 180, top: 735, width: 1080, height: 96 }}>
          <span className="timeline-cursor" />
          {timeline.map(([time, label, color]) => (
            <div className="timeline-item" key={label}>
              <span>{time}</span>
              <i className={color} />
              <strong>{label}</strong>
            </div>
          ))}
        </div>
      </Stage>
    </section>
  );
}

function WorkshopSection({ scale, isActive }) {
  return (
    <section className={isActive ? "screen screen-workshop is-active" : "screen screen-workshop"} id="workshop">
      <Stage scale={scale}>
        <div className="streak streak-s4-a" />
        <div className="streak streak-s4-b red" />
        <div className="pin workshop-copy" style={{ left: 80, top: 68, width: 520 }}>
          <Kicker>WORKSHOP / 04</Kicker>
          <h2>工坊 · 极客之心</h2>
          <p>爆炸图不是炫技，是俱乐部对每一颗螺丝、每一次调参和每一架首飞的共同语言。</p>
        </div>

        <div className="pin exploded-drone" style={{ left: 230, top: 228, width: 780, height: 500 }}>
          <img src={assetPath("/images/workshop-exploded.png")} alt="穿越机爆炸结构图" />
          <span className="part-reticle" />
        </div>
        <svg className="pin workshop-traces" style={{ left: 500, top: 260 }} width="620" height="285" viewBox="0 0 620 285" aria-hidden="true">
          <path className="trace trace-a" d="M48 188 C138 150 220 128 318 96 S468 52 592 42" />
          <path className="trace trace-b" d="M6 112 C116 124 218 118 316 142 S478 174 592 124" />
          <path className="trace trace-c" d="M96 242 C186 232 252 206 330 190 S488 174 592 212" />
        </svg>

        <div className="pin note-card" style={{ left: 1030, top: 210, width: 300 }}>
          <strong>T-MOTOR F60 PRO V</strong>
          <p>经 3 轮对比测试后选定。响应线性，温控优秀，适合本地多风环境。</p>
          <span>CLICK PARTS TO READ FLIGHT NOTES</span>
        </div>

        <a className="pin tune-link" href="#join" style={{ left: 1150, top: 800 }}>
          &gt; 调参笔记
        </a>
      </Stage>
    </section>
  );
}

function MembersSection({ scale }) {
  return (
    <section className="screen screen-members" id="members">
      <Stage scale={scale}>
        <div className="streak streak-s5-a" />
        <div className="pin workshop-copy" style={{ left: 80, top: 68, width: 560 }}>
          <Kicker>MEMBERS / 05</Kicker>
          <h2>成员 · 频率相同的人</h2>
          <p>这里的身份不是观众，而是飞手、调参师、维修员和下一次穿越的见证者。</p>
        </div>

        {pilots.map((pilot) => (
          <article className={`pilot-card ${pilot.className}`} key={pilot.name}>
            <div className="pilot-photo">
              <img src={assetPath(pilot.image)} alt={`${pilot.name} 的 FPV 黑白肖像`} />
              <span>{pilot.osd}</span>
            </div>
            <div className="pilot-info">
              <h3>{pilot.name}</h3>
              <time>{pilot.joined}</time>
              <p>{pilot.note}</p>
            </div>
          </article>
        ))}
      </Stage>
    </section>
  );
}

function QRModule() {
  return (
    <div className="qr-module">
      <div className="qr-bg">
        {Array.from({ length: 81 }).map((_, index) => (
          <i key={index} />
        ))}
        <b className="blade blade-x" />
        <b className="blade blade-y" />
      </div>
      <span>扫码，加入飞行预备队</span>
    </div>
  );
}

function Lever({ label, sub, side }) {
  return (
    <a className="lever-card" href={side === "left" ? "mailto:join@mumu-fpv.club" : "mailto:partner@mumu-fpv.club"}>
      <div className="lever-track">
        <i className={side === "left" ? "knob top" : "knob bottom"} />
      </div>
      <strong>{label}</strong>
      <span>{sub}</span>
    </a>
  );
}

function JoinSection({ scale }) {
  return (
    <section className="screen screen-join" id="join">
      <Stage scale={scale}>
        <div className="join-glow" />
        <div className="pin calibration-copy" style={{ left: 420, top: 145, width: 600 }}>
          <Kicker>FREQUENCY CALIBRATION / 06</Kicker>
          <h2>对准 MUMU 的频率</h2>
        </div>

        <svg className="pin signal-wave" style={{ left: 310, top: 255 }} width="820" height="150" viewBox="0 0 820 150" role="img" aria-label="荧光青信号波形">
          <path d="M0 75c60 0 60-57 120-57 60 0 60 114 120 114 60 0 60-114 120-114 60 0 60 114 120 114 60 0 60-114 120-114 60 0 60 114 120 114 60 0 60-57 100-57" />
        </svg>

        <div className="pin frequency-controls" style={{ left: 295, top: 440, width: 850, height: 205 }}>
          <Lever label="探索者通道" sub="NEW PILOT ACCESS" side="left" />
          <QRModule />
          <Lever label="合作频率" sub="PARTNER CHANNEL" side="right" />
        </div>

        <div className="pin carrier-data" style={{ left: 92, top: 740, width: 280 }}>
          <strong>CARRIER LOCKED</strong>
          <span>BAND:A  FREQ:5800  RSSI:91</span>
        </div>

        <div className="pin footer-lockup" style={{ left: 585, top: 811 }}>
          <img src={assetPath("/logo.png")} alt="" />
          <span>© 2026 MUMU FPV CLUB</span>
        </div>
      </Stage>
    </section>
  );
}

export default function Home() {
  const scale = useStageScale();
  const active = useActiveSection();

  return (
    <>
      <SectionNav active={active} />
      <main>
        <SignalSection scale={scale} />
        <AirspaceSection scale={scale} isActive={active === "airspace"} />
        <RaceSection scale={scale} isActive={active === "race"} />
        <WorkshopSection scale={scale} isActive={active === "workshop"} />
        <MembersSection scale={scale} />
        <JoinSection scale={scale} />
      </main>
    </>
  );
}
