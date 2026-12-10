export const id = 339;
export const ids = [339];
export const modules = {
  44993: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      default: () => WG
    });
    var us = Gs(67),
      ns = Gs(1294),
      cs = Gs.n(ns);
    const Es = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      Ks = 3e3;

    function bs(ss) {
      return ss.down && ss.inPlay && !ss.bound
    }

    function os(ss, ws) {
      let Gs = 0,
        us = ss.length;
      for (; Gs < us;) {
        const ns = Gs + us >> 1;
        ss[ns].atMs <= ws ? Gs = ns + 1 : us = ns
      }
      return Gs - 1
    }

    function Zs(ss) {
      let {
        code: ws,
        unbound: Gs
      } = ss;
      return `${ws}:${Gs}`
    }

    function Us(ss, ws) {
      return ws[1] - ss[1] || (ss[0] < ws[0] ? -1 : 1)
    }
    const Ps = {
      Mouse1: "Left click",
      Mouse2: "Middle click",
      Mouse3: "Right click",
      Mouse4: "Back button",
      Mouse5: "Forward button",
      Space: "Space",
      Escape: "Esc",
      ShiftLeft: "Shift",
      ShiftRight: "Right Shift",
      ControlLeft: "Ctrl",
      ControlRight: "Right Ctrl",
      AltLeft: "Alt",
      AltRight: "Right Alt",
      MetaLeft: "Meta",
      MetaRight: "Right Meta",
      ArrowUp: "\u2191",
      ArrowDown: "\u2193",
      ArrowLeft: "\u2190",
      ArrowRight: "\u2192",
      Minus: "-",
      Equal: "=",
      BracketLeft: "[",
      BracketRight: "]",
      Backslash: "\\",
      IntlBackslash: "\\",
      Semicolon: ";",
      Quote: "'",
      Backquote: "`",
      Comma: ",",
      Period: ".",
      Slash: "/",
      Unidentified: "Another key"
    };

    function xs(ss) {
      var ws;
      const Gs = Ps[ss];
      if (void 0 !== Gs) return Gs;
      const us = null !== (ws = /^(?:Key|Digit)(.)$/.exec(ss)) && void 0 !== ws ? ws : /^Numpad(.+)$/.exec(ss);
      return null !== us ? ss.startsWith("Numpad") ? `Num ${us[1]}` : us[1] : ss
    }
    const qs = 250,
      ks = 60;
    var Qs = Gs(1481);
    const Ms = 6;

    function ls(ss) {
      const ws = Math.max(0, Math.floor(ss / 1e3)),
        Gs = Math.floor(ws / 3600),
        us = Math.floor(ws % 3600 / 60),
        ns = String(ws % 60).padStart(2, "0");
      return Gs > 0 ? `${Gs}:${String(us).padStart(2,"0")}:${ns}` : `${us}:${ns}`
    }

    function Cs(ss, ws) {
      return getComputedStyle(ss).getPropertyValue(ws).trim()
    }

    function ms(ss, ws) {
      switch (ss.kind) {
        case "note":
          return ss.label;
        case "hidden":
          return ws.tabHidden;
        default:
          return ws[ss.kind]
      }
    }

    function gs(ss) {
      let {
        draw: ws,
        className: Gs
      } = ss;
      const ns = (0, us.useRef)(null);
      return (0, us.useEffect)((() => {
        const ss = ns.current,
          Gs = ss.getContext("2d");
        if (null === ws || null === Gs) return;
        const {
          clientWidth: us,
          clientHeight: cs
        } = ss, Es = window.devicePixelRatio;
        ss.width = Math.round(us * Es), ss.height = Math.round(cs * Es), Gs.setTransform(Es, 0, 0, Es, 0, 0), ws(Gs, us, cs, ss)
      }), [ws]), (0, Qs.jsx)("canvas", {
        ref: ns,
        className: Gs
      })
    }

    function rs(ss) {
      let {
        controller: ws,
        frames: Gs,
        input: ns,
        markers: cs,
        inactiveRanges: Es,
        videoGaps: os,
        labels: Zs
      } = ss;
      const {
        timeline: Ps
      } = ws, rs = (0, us.useRef)(null), [Ds, ys] = (0, us.useState)(0), [Fs, zs] = (0, us.useState)(null), Os = (0, us.useRef)(null), Is = Math.max(1, Ps.durationMs);
      ! function(ss, ws, Gs) {
        (0, us.useEffect)((() => {
          let us = 0,
            ns = NaN;
          const cs = () => {
            var Es;
            us = requestAnimationFrame(cs);
            const Ks = (null !== (Es = ws.current) && void 0 !== Es ? Es : ss.getPositionMs()) / Math.max(1, ss.timeline.durationMs) * 100;
            Ks !== ns && (ns = Ks, Gs.current.style.setProperty("--brv-position", `${Ks}%`))
          };
          return cs(), () => {
            cancelAnimationFrame(us)
          }
        }), [ss])
      }(ws, Os, rs), (0, us.useEffect)((() => {
        const ss = rs.current,
          ws = new ResizeObserver((() => {
            ys(ss.clientWidth)
          }));
        return ws.observe(ss), () => {
          ws.disconnect()
        }
      }), []);
      const es = (0, us.useMemo)((() => 0 === Ds ? null : function(ss, ws, Gs) {
          const us = Math.max(1, Math.min(Gs, Math.floor(ws.durationMs / qs))),
            ns = ws.durationMs / us,
            cs = new Array(us).fill(0);
          for (const Es of ss) ws.contains(Es.atMs) && cs[Math.min(us - 1, Math.floor(ws.toPosition(Es.atMs) / ns))]++;
          return {
            bucketMs: ns,
            fps: cs.map((ss => 0 === ss ? null : 1e3 * ss / ns))
          }
        }(Gs, Ps, Math.round(Ds))), [Gs, Ps, Ds]),
        Bs = ws.lowFps,
        Hs = (0, us.useMemo)((() => null === es ? null : (ss, ws, Gs, us) => {
          ! function(ss, ws, Gs, us, ns, cs) {
            ss.clearRect(0, 0, Gs, us);
            const Es = Gs / ws.fps.length;
            ws.fps.forEach(((ws, Gs) => {
              if (null === ws) return;
              const Ks = Math.max(1, Math.min(ws, ks) / ks * us);
              ss.fillStyle = ws < ns ? cs.lowFps : cs.fps, ss.fillRect(Gs * Es, us - Ks, Math.max(1, Es), Ks)
            }))
          }(ss, es, ws, Gs, Bs, {
            fps: Cs(us, "--brv-fps"),
            lowFps: Cs(us, "--brv-low-fps")
          })
        }), [es, Bs]),
        Ts = (0, us.useMemo)((() => {
          if (0 === Ds || !ns.inputRecorded) return null;
          const ss = function(ss, ws, Gs) {
            const us = Math.max(1, ws.durationMs) / Gs,
              ns = new Array(Gs).fill(0),
              cs = new Array(Gs).fill(0);
            for (const Es of ss) {
              if (!Es.down || !ws.contains(Es.atMs)) continue;
              const ss = Math.min(Gs - 1, Math.floor(ws.toPosition(Es.atMs) / us));
              ns[ss]++, bs(Es) && cs[ss]++
            }
            return {
              presses: ns,
              unbound: cs
            }
          }(ns.keys, Ps, Math.max(1, Math.round(Ds)));
          return (ws, Gs, us, ns) => {
            ! function(ss, ws, Gs, us, ns) {
              ss.clearRect(0, 0, Gs, us);
              const cs = Gs / ws.presses.length;
              ws.presses.forEach(((Gs, Es) => {
                if (0 === Gs) return;
                const Ks = ws.unbound[Es] > 0;
                ss.globalAlpha = Ks ? 1 : Math.min(1, .35 + .15 * Gs), ss.fillStyle = Ks ? ns.unbound : ns.presses, ss.fillRect(Es * cs, 0, Math.max(Ks ? 2 : 1, cs), us)
              })), ss.globalAlpha = 1
            }(ws, ss, Gs, us, {
              presses: Cs(ns, "--brv-key-press"),
              unbound: Cs(ns, "--brv-key-unbound")
            })
          }
        }), [ns, Ps, Ds]),
        hs = (0, us.useMemo)((() => function(ss) {
          const ws = [];
          for (const us of ss) {
            var Gs;
            if (!bs(us)) continue;
            let ss = ws.at(-1);
            (void 0 === ss || us.atMs - ss.endMs > Ks) && (ss = {
              startMs: us.atMs,
              endMs: us.atMs,
              counts: new Map
            }, ws.push(ss)), ss.endMs = us.atMs, ss.counts.set(us.code, (null !== (Gs = ss.counts.get(us.code)) && void 0 !== Gs ? Gs : 0) + 1)
          }
          return ws.map((ss => {
            let {
              startMs: ws,
              endMs: Gs,
              counts: us
            } = ss;
            return {
              startMs: ws,
              endMs: Gs,
              keys: [...us].sort(Us)
            }
          }))
        }(ns.keys.filter((ss => Ps.contains(ss.atMs))))), [ns.keys, Ps]),
        Ss = ss => Ps.toPosition(ss) / Is * 100,
        ts = ss => Ss(ss) / 100 * Ds,
        Rs = ss => {
          const ws = rs.current.getBoundingClientRect();
          return {
            px: ss - ws.left,
            positionMs: Math.max(0, Math.min(ws.width, ss - ws.left)) / ws.width * Is
          }
        },
        Ws = null === Fs || 0 === Ds ? null : {
          px: Fs,
          positionMs: Math.max(0, Math.min(Ds, Fs)) / Ds * Is
        },
        Vs = null === Ws || null === es ? null : function(ss, ws) {
          const Gs = Math.max(0, Math.min(ss.fps.length - 1, Math.floor(ws / ss.bucketMs))),
            us = ss.fps[Gs];
          return null === us ? null : Math.round(us)
        }(es, Ws.positionMs),
        Ls = null !== Ws && os.some((ss => Ws.px >= ts(ss.startMs) && Ws.px < ts(ss.endMs))),
        ps = null === Ws ? void 0 : cs.find((ss => {
          var ws;
          return Ws.px >= ts(ss.atMs) - Ms && Ws.px <= ts(null !== (ws = ss.endMs) && void 0 !== ws ? ws : ss.atMs) + Ms
        })),
        vs = null === Ws ? void 0 : hs.find((ss => Ws.px >= ts(ss.startMs) - Ms && Ws.px <= ts(ss.endMs) + Ms));
      return (0, Qs.jsxs)("div", {
        ref: rs,
        className: ns.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: ss => {
          ss.currentTarget.setPointerCapture(ss.pointerId);
          const ws = Rs(ss.clientX);
          zs(ws.px), Os.current = ws.positionMs
        },
        onPointerMove: ss => {
          const ws = Rs(ss.clientX);
          zs(ws.px), null !== Os.current && (Os.current = ws.positionMs)
        },
        onPointerUp: ss => {
          null !== Os.current && (ws.seekToPosition(Rs(ss.clientX).positionMs), Os.current = null)
        },
        onPointerCancel: () => {
          Os.current = null, zs(null)
        },
        onPointerLeave: () => {
          zs(null)
        },
        children: [(0, Qs.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, Qs.jsx)(gs, {
            draw: Hs,
            className: "brv-seekbar-canvas"
          }), Es.map((ss => {
            const ws = Ss(ss.startMs);
            return (0, Qs.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${ws}%`,
                width: Ss(ss.endMs) - ws + "%"
              }
            }, ss.startMs)
          })), os.map((ss => {
            const ws = Ss(ss.startMs);
            return (0, Qs.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${ws}%`,
                width: Ss(ss.endMs) - ws + "%"
              }
            }, ss.startMs)
          })), (0, Qs.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== Ws && (0, Qs.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: Ws.px
            }
          })]
        }), ns.inputRecorded && (0, Qs.jsx)(gs, {
          draw: Ts,
          className: "brv-seekbar-input"
        }), (0, Qs.jsx)("div", {
          className: "brv-seekbar-markers",
          children: cs.map(((ss, ws) => {
            var Gs;
            const us = Ss(ss.atMs),
              ns = void 0 !== ss.endMs;
            return (0, Qs.jsx)("div", {
              className: `brv-marker brv-marker-${ss.kind}${ns?" brv-marker-range":""}`,
              style: {
                left: `${us}%`,
                width: ns ? Ss(null !== (Gs = ss.endMs) && void 0 !== Gs ? Gs : ss.atMs) - us + "%" : void 0
              }
            }, ws)
          }))
        }), (0, Qs.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== Ws && (0, Qs.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: Ws.px
          },
          children: [ls(Ws.positionMs), null !== Vs && ` \xb7 ${Zs.fps(Vs)}`, void 0 !== ps && ` \xb7 ${ms(ps,Zs)}`, Ls && ` \xb7 ${Zs.videoGap}`, void 0 !== vs && ` \xb7 ${Zs.unboundKeys((Ys=vs.keys,Ys.map((ss=>{let[ws,Gs]=ss;return Gs>1?`${xs(ws)} \xd7${Gs}`:xs(ws)})).join(", ")))}`]
        })]
      });
      var Ys
    }
    var Ds = Gs(6554),
      ys = Gs(1389),
      Fs = Gs(6382),
      zs = Gs(1749),
      Os = Gs(1733),
      Is = Gs(1656),
      es = Gs(8745),
      Bs = Gs(7346),
      Hs = Gs(7338);
    const Ts = [.5, 1, 2, 4, 8, 16];
    var hs = Gs(44999);

    function Ss(ss) {
      const ws = ss.filter((ss => ss.endMs > ss.startMs)).sort(((ss, ws) => ss.startMs - ws.startMs)),
        Gs = [];
      for (const us of ws) {
        const ss = Gs.at(-1);
        void 0 !== ss && us.startMs <= ss.endMs ? ss.endMs = Math.max(ss.endMs, us.endMs) : Gs.push({
          ...us
        })
      }
      return Gs
    }
    class ts {
      constructor(ss) {
        this.Sq = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.Sq = Ss(ss), this.positionStarts = [];
        let ws = 0;
        for (const Gs of this.Sq) this.positionStarts.push(ws), ws += Gs.endMs - Gs.startMs;
        this.durationMs = ws
      }
      get startMs() {
        var ss, ws;
        return null !== (ss = null === (ws = this.Sq[0]) || void 0 === ws ? void 0 : ws.startMs) && void 0 !== ss ? ss : 0
      }
      get endMs() {
        var ss, ws;
        return null !== (ss = null === (ws = this.Sq.at(-1)) || void 0 === ws ? void 0 : ws.endMs) && void 0 !== ss ? ss : 0
      }
      toPosition(ss) {
        for (let ws = 0; ws < this.Sq.length; ws++) {
          const Gs = this.Sq[ws];
          if (ss < Gs.endMs) return this.positionStarts[ws] + Math.max(0, ss - Gs.startMs)
        }
        return this.durationMs
      }
      toTime(ss) {
        const ws = Math.max(0, Math.min(this.durationMs, ss));
        for (let Gs = this.Sq.length - 1; Gs >= 0; Gs--)
          if (ws >= this.positionStarts[Gs]) return this.Sq[Gs].startMs + (ws - this.positionStarts[Gs]);
        return this.startMs
      }
      contains(ss) {
        return this.Sq.some((ws => ss >= ws.startMs && ss < ws.endMs))
      }
      nextPlayableTime(ss) {
        for (const ws of this.Sq) {
          if (ss < ws.startMs) return ws.startMs;
          if (ss < ws.endMs) return ss
        }
        return null
      }
    }

    function Rs(ss) {
      return [...ss].sort(((ss, ws) => ss.startMs - ws.startMs))
    }

    function Ws(ss, ws) {
      let Gs = 1 / 0,
        us = -1 / 0;
      const ns = ss => {
        Gs = Math.min(Gs, ss), us = Math.max(us, ss)
      };
      for (const cs of [...ss.videoSegments, ...ss.telemetryChunks]) ns(cs.startMs), ns(cs.endMs);
      for (const cs of ss.domEvents) ns(ws.toEpoch(cs.timestamp));
      return Gs < us ? {
        startMs: Gs,
        endMs: us
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class Vs {
      constructor(ss, ws) {
        this.wallNowMs = ws, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = ss, this.anchorWallMs = ws()
      }
      get playing() {
        return this.playingState
      }
      get speed() {
        return this.speedState
      }
      timeMs() {
        return this.timeAtWall(this.wallNowMs())
      }
      timeAtWall(ss) {
        return this.playingState ? this.anchorTimeMs + (ss - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(ss) {
        this.anchorTimeMs = ss, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(ss) {
        this.reanchor(), this.speedState = ss
      }
      reanchor() {
        const ss = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(ss), this.anchorWallMs = ss
      }
    }
    const Ls = "bloxd-clock";
    class ps {
      constructor(ss) {
        this.samples = void 0, this.samples = [];
        for (const Gs of ss) {
          var ws;
          const ss = Gs.data;
          Gs.type === hs.b.Custom && (null === ss || void 0 === ss ? void 0 : ss.tag) === Ls && "number" === typeof(null === (ws = ss.payload) || void 0 === ws ? void 0 : ws.epochMs) && this.samples.push({
            domMs: Gs.timestamp,
            offsetMs: ss.payload.epochMs - Gs.timestamp
          })
        }
        this.samples.sort(((ss, ws) => ss.domMs - ws.domMs))
      }
      toEpoch(ss) {
        return ss + this.offsetAtDom(ss)
      }
      toDom(ss) {
        return ss - this.offsetAtDom(ss)
      }
      offsetAtDom(ss) {
        var ws, Gs;
        let us = 0,
          ns = this.samples.length - 1;
        for (; us < ns;) {
          const ws = Math.ceil((us + ns) / 2);
          this.samples[ws].domMs <= ss ? us = ws : ns = ws - 1
        }
        return null !== (ws = null === (Gs = this.samples[us]) || void 0 === Gs ? void 0 : Gs.offsetMs) && void 0 !== ws ? ws : 0
      }
    }
    const vs = new Set([hs.c.MouseMove, hs.c.MouseInteraction, hs.c.Scroll, hs.c.Input, hs.c.TouchMove, hs.c.Drag]),
      Ys = "bloxd-active",
      as = "player_death",
      fs = "error",
      Ns = {
        $exception: "error",
        [fs]: "error",
        death: "death",
        [as]: "death"
      };

    function Xs(ss, ws, Gs) {
      return function(ss, ws) {
        const Gs = [];
        for (const us of ss) {
          let ss = us.startMs;
          for (const ns of ws) ns.endMs <= ss || ns.startMs >= us.endMs || (ns.startMs > ss && Gs.push({
            startMs: ss,
            endMs: ns.startMs
          }), ss = Math.max(ss, ns.endMs));
          ss < us.endMs && Gs.push({
            startMs: ss,
            endMs: us.endMs
          })
        }
        return Gs
      }(function(ss) {
        const ws = [];
        for (const Gs of ss) {
          const ss = ws.at(-1);
          void 0 !== ss && Gs.atMs - ss.endMs <= 5e3 ? ss.endMs = Gs.atMs : ws.push({
            startMs: Gs.atMs,
            endMs: Gs.atMs
          })
        }
        return ws
      }(ss), Ss([...ws, ...Gs])).filter((ss => ss.endMs - ss.startMs >= 1e3))
    }

    function As(ss) {
      var ws, Gs, us;
      return ss.type === hs.b.IncrementalSnapshot ? vs.has(null !== (Gs = null === (us = ss.data) || void 0 === us ? void 0 : us.source) && void 0 !== Gs ? Gs : -1) : ss.type === hs.b.Custom && (null === (ws = ss.data) || void 0 === ws ? void 0 : ws.tag) === Ys
    }
    const ds = {
        [hs.f.MouseDown]: "mouse",
        [hs.f.TouchStart]: "touch"
      },
      is = {
        [hs.f.MouseUp]: "mouse",
        [hs.f.TouchEnd]: "touch",
        [hs.f.TouchCancel]: "touch"
      };

    function sw(ss) {
      var ws, Gs;
      const us = ss.data;
      if (ss.type !== hs.b.IncrementalSnapshot || (null === us || void 0 === us ? void 0 : us.source) !== hs.c.MouseInteraction) return null;
      const ns = ds[null !== (ws = us.type) && void 0 !== ws ? ws : -1],
        cs = null !== ns && void 0 !== ns ? ns : is[null !== (Gs = us.type) && void 0 !== Gs ? Gs : -1];
      return void 0 === cs ? null : {
        kind: 1 === us.pointerType ? "touch" : cs,
        change: void 0 === ns ? -1 : 1
      }
    }

    function ww(ss) {
      var ws;
      return ss.type === hs.b.IncrementalSnapshot && (null === (ws = ss.data) || void 0 === ws ? void 0 : ws.source) === hs.c.Scroll
    }

    function Gw(ss, ws, Gs) {
      const us = [],
        ns = {},
        cs = (ss, ws) => {
          const Gs = ns[ss];
          void 0 !== Gs && (us.push({
            startMs: Gs.sinceMs,
            endMs: Math.min(ws, Gs.sinceMs + 6e4)
          }), delete ns[ss])
        };
      let Es = 0;
      const Ks = ss => {
        for (; Es < Gs.length && Gs[Es].startMs <= ss; Es++) cs("mouse", Gs[Es].startMs), cs("touch", Gs[Es].startMs)
      };
      for (const bs of ss) {
        const ss = ws.toEpoch(bs.timestamp);
        Ks(ss);
        for (const ws of ["mouse", "touch"]) void 0 !== ns[ws] && ss - ns[ws].sinceMs > 6e4 && cs(ws, ss);
        if (ww(bs)) cs("touch", ss);
        else {
          const ws = sw(bs),
            Gs = null === ws ? void 0 : ns[ws.kind];
          1 === (null === ws || void 0 === ws ? void 0 : ws.change) && void 0 === Gs ? ns[ws.kind] = {
            count: 1,
            sinceMs: ss
          } : null !== ws && void 0 !== Gs && (Gs.count += ws.change, 0 === Gs.count && cs(ws.kind, ss))
        }
        As(bs) && us.push({
          startMs: ss,
          endMs: ss
        })
      }
      return Ks(1 / 0), cs("mouse", 1 / 0), cs("touch", 1 / 0), us.sort(((ss, ws) => ss.startMs - ws.startMs))
    }

    function uw(ss, ws) {
      const Gs = [];
      for (const Es of ss)
        if (Es.type === hs.b.Custom) {
          var us;
          const ss = null === (us = Es.data) || void 0 === us ? void 0 : us.tag,
            ns = void 0 === ss ? void 0 : Ns[ss];
          void 0 !== ns && Gs.push({
            kind: ns,
            atMs: ws.toEpoch(Es.timestamp)
          })
        } else if (Es.type === hs.b.Plugin) {
        var ns, cs;
        const ss = Es.data;
        "rrweb/console@1" !== (null === ss || void 0 === ss ? void 0 : ss.plugin) || "error" !== (null === (ns = ss.payload) || void 0 === ns ? void 0 : ns.level) && "assert" !== (null === (cs = ss.payload) || void 0 === cs ? void 0 : cs.level) || Gs.push({
          kind: "error",
          atMs: ws.toEpoch(Es.timestamp)
        })
      }
      return Gs
    }
    const nw = 3e6;
    class Ew {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : nw;
        this.fetchUrls = ss, this.onUrls = ws, this.wallNowMs = Gs, this.refreshableAfterMs = us, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = Gs()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const ss = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        ss > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), ss) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(ss) {
        this.inFlight = !0;
        const ws = this.wallNowMs();
        this.lastRefreshWallMs = ws;
        let Gs = !1;
        ss().then((ss => {
          this.destroyed || (this.urlsFetchedAtWallMs = ws, this.onUrls(ss))
        })).catch((ss => {
          console.error("Failed to refresh the replay's URLs.", ss), Gs = !0
        })).finally((() => {
          this.inFlight = !1, Gs && this.request()
        }))
      }
    }
    class Jw {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : nw;
        this.source = ss, this.description = ws, this.wallNowMs = Gs, this.refreshableAfterMs = us, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(ss) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const ws = this.wallNowMs();
        for (const Gs of ss) this.entries.set(Gs.sequence, {
          urls: Gs,
          fetchedAtWallMs: ws
        })
      }
      get(ss) {
        const ws = this.getFresh(ss);
        return null !== ws ? ws : null === this.source || this.unavailable.has(ss) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(ss) {
        return null === this.getFresh(ss) && !this.unavailable.has(ss)
      }
      request(ss) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const ws = ss.filter((ss => this.needs(ss)));
        ws.length > 0 && this.fetch(this.source, ws.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(ss) {
        const ws = this.entries.get(ss);
        return void 0 === ws ? null : null === this.source || this.wallNowMs() - ws.fetchedAtWallMs < this.refreshableAfterMs ? ws.urls : null
      }
      fetch(ss, ws) {
        this.inFlight = !0;
        const Gs = this.wallNowMs();
        ss.load(ws).then((ss => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const us = new Set;
          for (const ws of ss) this.entries.set(ws.sequence, {
            urls: ws,
            fetchedAtWallMs: Gs
          }), us.add(ws.sequence);
          for (const Gs of ws) us.has(Gs) || (console.warn(`Replay sequence ${Gs} has no ${this.description}.`), this.unavailable.add(Gs))
        })).catch((ss => {
          console.error(`Failed to fetch the replay's ${this.description}.`, ss), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class Kw {
      constructor(ss, ws, Gs, us) {
        let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          Es = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : nw;
        this.load = ws, this.onLoaded = Gs, this.onFailed = us, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = jw([]), this.hidden = [], this.destroyed = !1, this.chunks = [...ss].sort(((ss, ws) => ss.startMs - ws.startMs)).map((ss => ({
          chunk: ss,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new Jw(ns, "telemetry URLs", cs, Es), this.urls.reset(Zw(ss))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((ss => "loaded" === ss.status)).length
      }
      update(ss, ws, Gs) {
        if (null === this.load || this.destroyed) return;
        const us = ws.toPosition(ss),
          ns = ws.toTime(us - 1e4),
          cs = ws.toTime(us + 6e4 * Math.max(1, Gs)),
          Es = ws.toTime(us + 12e4 * Math.max(1, Gs)),
          Ks = this.chunks.filter((ss => "idle" === ss.status && ss.chunk.endMs >= ns && ss.chunk.startMs <= Es)).sort(((ws, Gs) => Uw(ss, ws.chunk) - Uw(ss, Gs.chunk)));
        this.urls.request(Ks.flatMap((ss => {
          var ws;
          let {
            chunk: Gs
          } = ss;
          return null !== (ws = Gs.sequence) && void 0 !== ws ? ws : []
        })));
        for (const bs of Ks) {
          if (this.loading >= 3) return;
          const ss = bs.chunk.startMs <= cs ? this.getUrl(bs.chunk) : null;
          null !== ss && this.startLoad(bs, ss, this.load)
        }
      }
      replaceUrls(ss) {
        this.urls.reset(Zw(ss));
        for (const ws of this.chunks) {
          const Gs = ss.find((ss => ss.startMs === ws.chunk.startMs && ss.endMs === ws.chunk.endMs));
          void 0 !== Gs && (ws.chunk = Gs, "failed" === ws.status && (ws.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(ss) {
        var ws;
        if (void 0 === ss.sequence) return null !== (ws = ss.url) && void 0 !== ws ? ws : null;
        const Gs = this.urls.get(ss.sequence);
        return "string" === typeof Gs ? null : Gs.url
      }
      startLoad(ss, ws, Gs) {
        ss.status = "loading", ss.attempts++, this.loading++, Gs(ws).then((ws => {
          this.destroyed || (ss.status = "loaded", ss.telemetry = ws, this.merge(), this.onLoaded())
        })).catch((ws => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${ss.chunk.startMs}-${ss.chunk.endMs}.`, ws), ss.status = ss.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const ss = function(ss) {
          const ws = [];
          let Gs = !1;
          for (const us of ss) {
            const ss = ws.at(-1);
            if (null === us.telemetry) {
              Gs = !1;
              continue
            }
            const ns = bw(us.telemetry, us.chunk);
            void 0 !== ss && Gs && us.chunk.startMs <= ss.endMs + 1e3 ? (ss.telemetry.push(ns), ss.endMs = us.chunk.endMs) : (ws.push({
              telemetry: [ns],
              endMs: us.chunk.endMs
            }), Gs = !0)
          }
          return ws.map((ss => ({
            telemetry: ow(jw(ss.telemetry), ss.endMs),
            endMs: ss.endMs
          })))
        }(this.chunks);
        this.merged = jw(ss.map((ss => ss.telemetry))), this.hidden = ss.flatMap((ss => function(ss, ws) {
          const Gs = [];
          let us = null;
          for (const {
              atMs: ns,
              event: cs
            }
            of ss.events) "hidden" === cs && null === us ? us = ns : "visible" === cs && null !== us && (Gs.push({
            startMs: us,
            endMs: ns
          }), us = null);
          return null !== us && Gs.push({
            startMs: us,
            endMs: ws
          }), Ss(Gs)
        }(ss.telemetry, ss.endMs)))
      }
    }

    function jw(ss) {
      return {
        inputRecorded: ss.some((ss => ss.keys.length > 0)),
        frames: ss.flatMap((ss => ss.frames)),
        states: ss.flatMap((ss => ss.states)),
        events: ss.flatMap((ss => ss.events)),
        actions: ss.flatMap((ss => ss.actions)),
        keys: ss.flatMap((ss => ss.keys))
      }
    }

    function bw(ss, ws) {
      const {
        actions: Gs
      } = ss;
      return !ss.inputRecorded || Gs.length > 0 && Gs[0].atMs <= ws.startMs + 1 ? ss : {
        ...ss,
        actions: [{
          atMs: ws.startMs,
          bits: 0
        }, ...Gs]
      }
    }

    function ow(ss, ws) {
      const Gs = ss.actions.at(-1);
      return void 0 === Gs || 0 === Gs.bits ? ss : {
        ...ss,
        actions: [...ss.actions, {
          atMs: ws,
          bits: 0
        }]
      }
    }

    function Zw(ss) {
      return ss.flatMap((ss => {
        let {
          sequence: ws,
          url: Gs
        } = ss;
        return void 0 === ws || void 0 === Gs ? [] : [{
          sequence: ws,
          url: Gs
        }]
      }))
    }

    function Uw(ss, ws) {
      return ss < ws.startMs ? ws.startMs - ss : ss > ws.endMs ? 2 * (ss - ws.endMs) : 0
    }
    class Pw {
      constructor(ss, ws, Gs, us) {
        this.data = ss, this.domClock = ws, this.timeline = Gs, this.options = us, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new Kw(ss.telemetryChunks, us.loadTelemetryChunk, (() => {
          this.rebuild()
        }), us.onTelemetryFailed, us.telemetryUrls), this.rebuild()
      }
      get markers() {
        return this.markerList
      }
      get inactiveRanges() {
        return this.inactiveRangeList
      }
      get videoGaps() {
        return this.videoGapRanges
      }
      get frames() {
        return this.telemetry.telemetry.frames
      }
      get input() {
        return this.telemetry.telemetry
      }
      get telemetryChunksLoaded() {
        return this.telemetry.loadedCount
      }
      update(ss, ws) {
        this.telemetry.update(ss, this.timeline, ws)
      }
      replaceTelemetryUrls(ss) {
        this.telemetry.replaceUrls(ss)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(ss) {
        return this.telemetry.hiddenRanges.some(xw(ss))
      }
      isVideoGapAt(ss) {
        return this.videoGapRanges.some(xw(ss))
      }
      rebuild() {
        const ss = this.telemetry.telemetry,
          ws = this.telemetry.hiddenRanges;
        var Gs, us;
        this.videoGapRanges = Xs(ss.frames, this.data.videoSegments, ws), null !== this.activity && (Gs = this.activity.hidden, us = ws, Gs.length === us.length && Gs.every(((ss, ws) => ss.startMs === us[ws].startMs && ss.endMs === us[ws].endMs))) || (this.activity = {
          hidden: ws,
          Sq: Gw(this.data.domEvents, this.domClock, ws)
        }), this.inactiveRangeList = function(ss, ws, Gs, us) {
          const ns = [...ws];
          if (ss.length > 0) {
            let ws = Gs.startMs;
            for (const cs of [...ss, {
                startMs: Gs.endMs,
                endMs: Gs.endMs
              }]) {
              const ss = cs.startMs - 1e3;
              ss - ws >= us && ns.push({
                startMs: ws,
                endMs: ss
              }), ws = Math.max(ws, cs.endMs)
            }
          }
          return Ss(ns).filter((ss => ss.endMs - ss.startMs >= us))
        }(this.activity.Sq, ws, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(ss) {
          const {
            timeline: ws
          } = ss;
          return [...uw(ss.domEvents, ss.domClock), ...ss.telemetry.events.filter((ss => {
            let {
              event: ws
            } = ss;
            return "contextLost" === ws
          })).map((ss => {
            let {
              atMs: ws
            } = ss;
            return {
              kind: "graphicsCrash",
              atMs: ws
            }
          })), ...ss.hidden.map((ss => ({
            kind: "hidden",
            atMs: ss.startMs,
            endMs: ss.endMs
          }))), ...ss.extraMarkers].filter((ss => ss.atMs >= ws.startMs && ss.atMs <= ws.endMs && (ws.contains(ss.atMs) || ws.contains(ss.atMs - 1)))).sort(((ss, ws) => ss.atMs - ws.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: ss,
          extraMarkers: this.data.markers,
          hidden: ws,
          timeline: this.timeline
        })
      }
    }

    function xw(ss) {
      return ws => ss >= ws.startMs && ss < ws.endMs
    }
    class qw {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (ss, ws, Gs) => {
            let {
              replayer: us
            } = Gs;
            this.record(ss), ws && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(us)
            })))
          }
        }
      }
      settle(ss) {
        const ws = ss.iframe.contentDocument;
        if (null === ws || void 0 === ws || !ws.documentElement.classList.contains("rrweb-paused")) return;
        const Gs = ss.getMetaData().startTime + ss.getCurrentTime();
        ! function(ss, ws, Gs, us) {
          for (const ns of ss) {
            const ss = ns.effect,
              cs = Gs.get(ws.getId(ss.target)),
              Es = void 0 === cs ? 1 / 0 : us - cs,
              Ks = Math.min(Math.max(Es, Number(ns.currentTime)), Number(ss.getComputedTiming().endTime));
            Number.isFinite(Ks) && (ns.currentTime = Ks)
          }
        }(ws.getAnimations(), ss.getMirror(), this.addedAt, Gs)
      }
      record(ss) {
        if (ss.type === hs.b.FullSnapshot) this.addedAt.clear();
        else if (ss.type === hs.b.IncrementalSnapshot && ss.data.source === hs.c.Mutation) {
          for (const {
              id: ws
            }
            of ss.data.removes) this.addedAt.delete(ws);
          for (const {
              node: ws
            }
            of ss.data.adds) this.addedAt.set(ws.id, ss.timestamp)
        }
      }
    }
    const kw = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      Qw = new Set(["srcset", "imagesrcset"]),
      Mw = new Set(["to", "from", "by", "values"]),
      lw = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      Cw = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      mw = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      gw = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      rw = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      Dw = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      yw = /^data:image\/(?!svg)/i,
      Fw = "about:invalid";

    function zw(ss, ws) {
      let {
        hosts: Gs
      } = ws, us = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const ns = ss.trim();
      if (/[\\\u0000-\u001f]/.test(ns)) return !1;
      if (!Dw.test(ns)) return !0;
      let cs;
      try {
        cs = new URL(ns.startsWith("//") ? `https:${ns}` : ns)
      } catch {
        return !1
      }
      return "data:" === cs.protocol ? us ? "text/css" !== ns.slice(5).split(/[,;]/)[0].trim().toLowerCase() : yw.test(ns) : "blob:" === cs.protocol || ("http:" === cs.protocol || "https:" === cs.protocol) && Gs.some((ss => cs.hostname === ss || cs.hostname.endsWith(`.${ss}`)))
    }

    function Ow(ss, ws) {
      return ss.replace(Cw, (function(ss) {
        for (var Gs = arguments.length, us = new Array(Gs > 1 ? Gs - 1 : 0), ns = 1; ns < Gs; ns++) us[ns - 1] = arguments[ns];
        if (zw(us.slice(0, 7).find((ss => "string" === typeof ss)), ws, !0)) return ss;
        const cs = ss.slice(0, 4).toLowerCase();
        return "url(" === cs ? `url("${Fw}")` : "@imp" === cs ? `@import "${Fw}"` : `"${Fw}"`
      }))
    }

    function Iw(ss) {
      return rw.test(ss.replace(Cw, '""'))
    }

    function ew(ss) {
      let ws = "between";
      for (let Gs = 0; Gs < ss.length; Gs++) {
        const us = ss[Gs];
        if ("/" === us && "*" === ss[Gs + 1]) {
          if (Gs = ss.indexOf("*/", Gs + 2), -1 === Gs) return "open";
          Gs++, ws = "between"
        } else if ('"' === us || "'" === us) {
          for (Gs++; Gs < ss.length && ss[Gs] !== us && !/[\n\r\f]/.test(ss[Gs]); Gs++) "\\" === ss[Gs] && Gs++;
          if (Gs >= ss.length) return "open";
          ws = "token"
        } else "\\" === us ? (Gs++, ws = "token") : ";" === us || "{" === us || "}" === us ? ws = "between" : /\s/.test(us) || (ws = "token")
      }
      return ws
    }

    function Bw(ss, ws) {
      const Gs = Ow(ss, ws);
      if (Iw(Gs) || "open" === ew(Gs)) return "";
      if (!Gs.includes("\\")) return Gs;
      const us = function(ss) {
        return ss.replace(gw, ((ss, ws, Gs) => void 0 !== ws ? String.fromCodePoint(Math.min(parseInt(ws, 16), 1114111)) : null !== Gs && void 0 !== Gs ? Gs : ""))
      }(Gs);
      return Ow(us, ws) !== us || Iw(us) ? "" : Gs
    }

    function Hw(ss, ws) {
      const Gs = mw.test(ss) ? Bw(ss, ws) : ss;
      return Gs.split("/* rr_split */").every((ss => "between" === ew(ss))) ? Gs : ""
    }

    function Tw(ss, ws, Gs) {
      if ("string" === typeof ws) {
        const us = ss.toLowerCase();
        if (lw.has(us)) return null;
        if (Qw.has(us)) return function(ss, ws) {
          return ss.split(",").every((ss => {
            const Gs = ss.trim().split(/\s+/)[0];
            return void 0 === Gs || "" === Gs || zw(Gs, ws)
          }))
        }(ws, Gs) ? ws : null;
        if (Mw.has(us)) {
          return ws.split(";").every((ss => zw(ss, Gs))) ? Tw("", ws, Gs) : null
        }
        return kw.has(us) ? zw(ws, Gs) ? ws : null : "_csstext" === us ? Hw(ws, Gs) : mw.test(ws) ? Bw(ws, Gs) : ws
      }
      if (Array.isArray(ws)) return ws.map((ss => Tw("", ss, Gs)));
      if (null !== ws && "object" === typeof ws) {
        const us = "style" === ss.toLowerCase(),
          ns = {};
        for (const [ss, Es] of Object.entries(ws)) ns[ss] = Tw(us ? "" : ss, Es, Gs);
        const {
          id: cs
        } = ns;
        if ("number" === typeof cs && Gs.styleTextIds.has(cs))
          for (const ss of ["textContent", "value"]) {
            const ws = ns[ss];
            "string" === typeof ws && (ns[ss] = Hw(ws, Gs))
          }
        return ns
      }
      return ws
    }

    function hw(ss, ws) {
      const Gs = (ss, us) => {
        if (null === ss || "object" !== typeof ss) return;
        const ns = ss;
        if (ws(ns, us), Array.isArray(ns.childNodes))
          for (const ws of ns.childNodes) Gs(ws, ns.id)
      };
      for (const us of ss) {
        const ss = us.data;
        if (us.type === hs.b.FullSnapshot) Gs(null === ss || void 0 === ss ? void 0 : ss.node, null);
        else if (us.type === hs.b.IncrementalSnapshot && Array.isArray(null === ss || void 0 === ss ? void 0 : ss.adds))
          for (const ws of ss.adds) Gs(null === ws || void 0 === ws ? void 0 : ws.node, null === ws || void 0 === ws ? void 0 : ws.parentId)
      }
    }

    function Sw(ss) {
      const ws = new Set,
        Gs = [];
      hw(ss, ((ss, us) => {
        let {
          id: ns,
          tagName: cs
        } = ss;
        "number" === typeof ns && ("string" === typeof cs && "style" === cs.toLowerCase() && ws.add(ns), Gs.push({
          id: ns,
          parentId: us
        }))
      }));
      const us = new Set;
      for (const {
          id: ns,
          parentId: cs
        }
        of Gs) "number" === typeof cs && ws.has(cs) && us.add(ns);
      return us
    }
    const tw = {
        coarse: {
          pointer: "coarse",
          "any-pointer": "coarse",
          hover: "none",
          "any-hover": "none"
        },
        fine: {
          pointer: "fine",
          "any-pointer": "fine",
          hover: "hover",
          "any-hover": "hover"
        }
      },
      Rw = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      Ww = "(min-width: 0px)",
      Vw = "(not (min-width: 0px))",
      Lw = /@media\b[^{;]*/gi,
      pw = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      vw = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      Yw = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function aw(ss) {
      const ws = ss.attributes,
        Gs = null === ws || void 0 === ws ? void 0 : ws.rel,
        us = null === ws || void 0 === ws ? void 0 : ws.href;
      return "link" === ss.tagName && "string" === typeof Gs && Gs.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof us ? us : null
    }

    function fw(ss) {
      const ws = new Map;
      hw(ss, (ss => {
        const Gs = aw(ss);
        null !== Gs && ws.set(ss.id, Gs)
      }));
      const Gs = new Map;
      for (const ns of ss) {
        const ss = ns.data;
        if (ns.type === hs.b.IncrementalSnapshot && (null === ss || void 0 === ss ? void 0 : ss.source) === hs.c.Mutation)
          for (const ns of null !== (us = ss.attributes) && void 0 !== us ? us : []) {
            var us;
            const ss = ns.attributes._cssText,
              cs = ws.get(ns.id);
            "string" !== typeof ss || void 0 === cs || Gs.has(cs) || Gs.set(cs, ss)
          }
      }
      return Gs
    }

    function Nw(ss, ws, Gs) {
      var us;
      if ("string" === typeof ss) {
        if (!ws) return ss;
        const us = function(ss) {
          return ss.replace(vw, "$1-webkit-mask-clip: $3; $2")
        }(ss);
        return null === Gs.pointer ? us : function(ss, ws) {
          return ss.replace(Lw, (ss => ss.replace(pw, ((ss, Gs, us) => {
            const ns = Gs.toLowerCase(),
              cs = tw[ws][ns];
            if (void 0 === us) return "none" === cs ? Vw : Ww;
            const Es = us.toLowerCase();
            return Rw[ns].includes(Es) ? Es === cs ? Ww : Vw : ss
          }))))
        }(us, Gs.pointer)
      }
      if (Array.isArray(ss)) {
        let ws = !1;
        const us = ss.map((ss => {
          const us = Nw(ss, !1, Gs);
          return ws ||= us !== ss, us
        }));
        return ws ? us : ss
      }
      if (null === ss || "object" !== typeof ss) return ss;
      const ns = function(ss, ws) {
          const Gs = ss.attributes,
            us = aw(ss),
            ns = null !== us && void 0 === (null === Gs || void 0 === Gs ? void 0 : Gs._cssText) ? ws.sheets.get(us) : void 0;
          return void 0 === ns ? ss : {
            ...ss,
            attributes: {
              ...Gs,
              _cssText: ns
            }
          }
        }(ss, Gs),
        {
          id: cs
        } = ns,
        Es = "number" === typeof cs && Gs.styleTextIds.has(cs);
      let Ks = null;
      for (const [bs, os] of Object.entries(ns)) {
        const ss = Nw(os, Yw.has(bs) || Es && ("textContent" === bs || "value" === bs), Gs);
        ss !== os && (Ks ??= {
          ...ns
        }, Ks[bs] = ss)
      }
      return null !== (us = Ks) && void 0 !== us ? us : ns
    }
    const Xw = "brv-styles",
      Aw = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      dw = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${Aw.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class iw {
      static create(ss, ws, Gs, us, ns, cs, Es, Ks) {
        if (!ws.some((ss => ss.type === hs.b.FullSnapshot))) return null;
        const bs = function(ss, ws) {
          const Gs = {
            sheets: fw(ss),
            styleTextIds: Sw(ss),
            pointer: ws
          };
          return ss.map((ss => {
            if (ss.type !== hs.b.FullSnapshot && ss.type !== hs.b.IncrementalSnapshot) return ss;
            const ws = Nw(ss.data, !1, Gs);
            return ws === ss.data ? ss : {
              ...ss,
              data: ws
            }
          }))
        }(function(ss, ws) {
          const Gs = {
            hosts: ws,
            styleTextIds: Sw(ss)
          };
          return ss.map((ss => ss.type === hs.b.Meta ? ss : {
            ...ss,
            data: Tw("data", ss.data, Gs)
          }))
        }(ws, cs), Gs);
        return new iw(ss, bs, us, ns, Es, Ks)
      }
      constructor(ss, ws, Gs, us, ns, cs) {
        var Es, Ks, bs, os;
        this.domClock = Gs, this.canvasSelectors = us, this.videoLayer = ns, this.replayer = void 0, this.pausedAnimations = new qw, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (Es = null === (Ks = ws[0]) || void 0 === Ks ? void 0 : Ks.timestamp) && void 0 !== Es ? Es : 0, this.lastDomMs = null !== (bs = null === (os = ws.at(-1)) || void 0 === os ? void 0 : os.timestamp) && void 0 !== bs ? bs : 0, this.replayer = new hs.i(ws, {
          root: ss,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: Aw
        }), this.replayer.on("resize", (ss => {
          const {
            width: ws,
            height: Gs
          } = ss;
          cs({
            width: ws,
            height: Gs
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(ss, ws) {
        const Gs = this.domOffsetAt(ss);
        ws ? this.replayer.play(Gs) : this.replayer.pause(Gs), this.lastDomCheckMs = performance.now()
      }
      update(ss, ws, Gs) {
        Gs - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = Gs, this.placeVideoOverCanvas()), ws && Gs - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = Gs, this.checkDrift(ss))
      }
      setSpeed(ss) {
        this.replayer.setConfig({
          speed: ss
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(ss) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(ss)) - this.firstDomMs)
      }
      checkDrift(ss) {
        const ws = this.domOffsetAt(ss);
        ws >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - ws) > 400 && this.replayer.play(ws)
      }
      placeVideoOverCanvas() {
        const ss = this.replayer.iframe.contentDocument,
          ws = null === ss ? null : function(ss, ws) {
            for (const Gs of ws) {
              const ws = ss.querySelector(Gs);
              if (null !== ws) return ws
            }
            return null
          }(ss, this.canvasSelectors),
          Gs = this.videoLayer.element;
        null !== ws ? (Gs.previousSibling !== ws && ws.after(Gs), Gs.style.display = "", Gs.style.left = `${ws.offsetLeft}px`, Gs.style.top = `${ws.offsetTop}px`, Gs.style.width = `${ws.offsetWidth}px`, Gs.style.height = `${ws.offsetHeight}px`) : Gs.style.display = "none"
      }
    }
    const sG = {
      width: 1280,
      height: 720
    };
    class wG {
      constructor(ss, ws) {
        this.root = ss, this.onViewportChanged = ws, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", ss.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(ss)
      }
      setViewport(ss) {
        var ws;
        null === ss || ss.width <= 0 || ss.height <= 0 || ss.width === (null === (ws = this.viewport) || void 0 === ws ? void 0 : ws.width) && ss.height === this.viewport.height || (this.viewport = ss, this.element.style.width = `${ss.width}px`, this.element.style.height = `${ss.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var ss;
        const ws = null !== (ss = this.viewport) && void 0 !== ss ? ss : sG,
          Gs = this.root.getBoundingClientRect(),
          us = Math.min(Gs.width / ws.width, Gs.height / ws.height),
          ns = (Gs.width - ws.width * us) / 2,
          cs = (Gs.height - ws.height * us) / 2;
        this.element.style.transform = `translate(${ns}px, ${cs}px) scale(${us})`
      }
    }
    class GG {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nw;
        this.urls = void 0, this.urls = new Jw(ss, "video URLs", ws, Gs)
      }
      reset(ss) {
        this.urls.reset(ss.flatMap((ss => {
          var ws;
          return null !== (ws = function(ss) {
            return "url" in ss ? null === ss.url ? null : {
              sequence: ss.sequence,
              url: ss.url
            } : void 0 === ss.partUrls ? null : {
              sequence: ss.sequence,
              partUrls: ss.partUrls
            }
          }(ss)) && void 0 !== ws ? ws : []
        })))
      }
      get(ss) {
        return this.urls.get(ss)
      }
      update(ss, ws, Gs) {
        this.urls.request(function(ss, ws, Gs, us) {
          return ss.filter((ss => ss.endMs > ws && ss.startMs < ws + Gs && us(ss.sequence))).map((ss => ss.sequence))
        }(ss, ws, 12e4 * Math.max(1, Gs), (ss => this.urls.needs(ss))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function uG(ss, ws, Gs) {
      const us = [];
      let ns = ss.length,
        cs = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, ss.length)
      }, (() => (async () => {
        for (; cs < ns;) {
          const Ks = cs++;
          try {
            us[Ks] = await ws(ss[Ks], Gs)
          } catch (Es) {
            if (Gs.aborted) throw Es;
            console.warn(`Replay video part ${Ks} failed to load; playing the parts before it.`, Es), ns = Math.min(ns, Ks)
          }
        }
      })()))), us.slice(0, ns)
    }

    function nG(ss) {
      const ws = [];
      let Gs = 0;
      for (const Zs of ss) ws.push(Gs), Gs += Zs.byteLength;
      let us = 0;
      const ns = Gs => {
          for (; ws[us] > Gs;) us--;
          for (; us + 1 < ws.length && ws[us + 1] <= Gs;) us++;
          return ss[us][Gs - ws[us]]
        },
        cs = ss => ns(ss) * 2 ** 24 + 65536 * ns(ss + 1) + 256 * ns(ss + 2) + ns(ss + 3);
      let Es = 0,
        Ks = !1,
        bs = !1,
        os = 0;
      for (; Es + 8 <= Gs;) {
        const ss = String.fromCharCode(ns(Es + 4), ns(Es + 5), ns(Es + 6), ns(Es + 7));
        let ws = cs(Es);
        if (1 === ws) {
          if (Es + 16 > Gs) break;
          ws = cs(Es + 8) * 2 ** 32 + cs(Es + 12)
        } else 0 === ws && (ws = Gs - Es);
        if (ws < 8 || Es + ws > Gs) break;
        Es += ws, "moov" === ss ? Ks = !0 : "moof" === ss ? bs = !0 : "mdat" === ss && bs ? (bs = !1, os = Es) : !bs && os > 0 && (os = Es)
      }
      return Ks && os > 0 ? os : null
    }
    async function cG(ss, ws) {
      const Gs = await fetch(ss, {
        signal: ws
      });
      if (!Gs.ok) throw new Error(`HTTP ${Gs.status}`);
      return Gs.arrayBuffer()
    }
    class EG {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cG,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = ss, this.capacity = ws, this.blobs = new Map
      }
      get(ss, ws) {
        const Gs = JG(ss, ws),
          us = this.blobs.get(Gs);
        return void 0 === us ? null : (this.remember(Gs, us), us)
      }
      async load(ss, ws, Gs) {
        const us = await uG(ws, this.fetchPart, Gs),
          ns = function(ss) {
            const ws = ss.map((ss => new Uint8Array(ss))),
              Gs = nG(ws);
            return null === Gs ? null : new Blob(function(ss, ws) {
              const Gs = [];
              let us = ws;
              for (const ns of ss) {
                if (us <= 0) break;
                Gs.push(ns.byteLength <= us ? ns : ns.subarray(0, us)), us -= ns.byteLength
              }
              return Gs
            }(ws, Gs), {
              type: "video/mp4"
            })
          }(us);
        return null !== ns && us.length === ws.length && this.remember(JG(ss, ws.length), ns), ns
      }
      remember(ss, ws) {
        this.blobs.delete(ss), this.blobs.set(ss, ws), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function JG(ss, ws) {
      return `${ss}/${ws}`
    }

    function KG(ss) {
      const ws = function(ss) {
        return ss.map(((ws, Gs) => {
          const us = ss[Gs + 1];
          return void 0 === us ? ws.endMs : Math.min(ws.endMs, us.startMs)
        }))
      }(ss);
      return ss.map(((ss, Gs) => ({
        ...ss,
        endMs: ws[Gs]
      }))).filter((ss => ss.endMs > ss.startMs))
    }

    function jG(ss, ws) {
      let Gs = 0,
        us = ss.length - 1;
      for (; Gs <= us;) {
        const ns = Gs + us >> 1,
          cs = ss[ns];
        if (ws < cs.startMs) us = ns - 1;
        else {
          if (!(ws >= cs.endMs)) return cs;
          Gs = ns + 1
        }
      }
      return null
    }

    function bG(ss, ws) {
      return (ws - ss.startMs) / 1e3
    }

    function oG(ss) {
      return Math.max(.4, .1 * ss)
    }

    function ZG(ss) {
      return Math.max(.0625, Math.min(16, ss))
    }
    class UG {
      constructor(ss, ws, Gs, us, ns, cs, Es) {
        this.still = ws, this.clock = Gs, this.frameDurationS = us, this.wallNowMs = ns, this.onLoadFailed = Es, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new EG, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = KG(ss), this.segmentUrls = new GG(cs), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(ss) {
        var ws, Gs;
        const us = null !== (ws = null !== (Gs = jG(this.segments, ss)) && void 0 !== Gs ? Gs : this.segments.find((ws => ws.startMs > ss))) && void 0 !== ws ? ws : this.segments.at(-1);
        return void 0 === us ? null : {
          width: us.width,
          height: us.height
        }
      }
      failedAt(ss) {
        const ws = jG(this.segments, ss);
        return null !== ws && this.failed.has(ws.sequence)
      }
      replaceSegments(ss, ws) {
        for (const Gs of this.slots.values()) this.release(Gs);
        this.slots.clear(), this.failed.clear(), this.segments = KG(ss), this.segmentUrls.reset(this.segments), this.still = ws
      }
      update(ss) {
        var ws, Gs;
        this.segmentUrls.update(this.segments, ss, this.clock.speed);
        const us = jG(this.segments, ss),
          ns = function(ss, ws) {
            const Gs = ss.find((ss => ss.startMs > ws));
            return void 0 === Gs ? null : Gs.startMs - ws <= ("parts" in Gs ? 15e3 : 8e3) ? Gs : null
          }(this.segments, ss);
        this.evictExcept([us, ns, null !== (ws = null === (Gs = this.shown) || void 0 === Gs ? void 0 : Gs.segment) && void 0 !== ws ? ws : null]), null !== ns && this.getSlot(ns), this.showStill(null === us ? function(ss, ws, Gs) {
          if (null === ws) return null;
          const us = ss.at(-1);
          return void 0 === us ? Gs >= ws.atMs - 1e4 ? ws : null : Gs >= us.endMs && Math.abs(ws.atMs - us.endMs) <= 1e4 ? ws : null
        }(this.segments, this.still, ss) : null);
        const cs = null === us ? null : this.getSlot(us);
        if (null !== cs) {
          this.sync(cs, bG(cs.segment, ss)), cs.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !cs.video.seeking && this.show(cs);
          for (const ss of this.slots.values()) ss === cs || ss.video.paused || ss.video.pause()
        } else {
          null === us && this.show(null);
          for (const ss of this.slots.values()) ss.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: ss,
          sumAbsDriftMs: ws,
          maxAbsDriftMs: Gs,
          withinOneFrame: us,
          seeks: ns
        } = this.stats;
        return {
          frames: ss,
          meanAbsDriftMs: 0 === ss ? 0 : ws / ss,
          maxAbsDriftMs: Gs,
          withinOneFrame: 0 === ss ? 1 : us / ss,
          seeks: ns
        }
      }
      resetSyncStats() {
        this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }
      }
      noteClockJump() {
        this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
      }
      destroy() {
        for (const ss of this.slots.values()) this.release(ss);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(ss, ws) {
        const {
          video: Gs
        } = ss;
        if (Gs.seeking) return;
        const {
          playing: us,
          speed: ns
        } = this.clock, cs = us && ns < 16, Es = function(ss) {
          let {
            targetS: ws,
            currentS: Gs,
            playing: us,
            speed: ns,
            frameDurationS: cs
          } = ss;
          const Es = Gs - ws;
          if (!us) return Math.abs(Es) > cs / 2 ? {
            kind: "seek",
            mediaTimeS: ws
          } : {
            kind: "none"
          };
          if (Math.abs(Es) > oG(ns)) return {
            kind: "seek",
            mediaTimeS: ws
          };
          if (Math.abs(Es) < cs / 4) return {
            kind: "rate",
            playbackRate: ZG(ns)
          };
          const Ks = ns - Es / .5;
          return {
            kind: "rate",
            playbackRate: ZG(Math.max(.5 * ns, Math.min(1.5 * ns, Ks)))
          }
        }({
          targetS: ws,
          currentS: Gs.currentTime,
          playing: cs,
          speed: ns,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === Es.kind) {
          const ws = this.seekLatencyS * ns,
            Ks = us ? cs ? Math.min(ws, oG(ns) / 2) : ws : 0;
          ss.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, cs && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), Gs.currentTime = Math.max(0, Es.mediaTimeS + Ks)
        } else "rate" === Es.kind && Math.abs(Gs.playbackRate - Es.playbackRate) > .001 && (Gs.playbackRate = Es.playbackRate);
        cs && Gs.paused && Gs.currentTime < Gs.duration ? (Gs.playbackRate = ZG(ns), Gs.play().catch((ss => {
          console.warn("Replay video refused to play.", ss)
        }))) : cs || Gs.paused || Gs.pause()
      }
      getSlot(ss) {
        const ws = this.slots.get(ss.sequence);
        if (void 0 !== ws) return ws;
        const Gs = "parts" in ss ? this.blobs.get(ss.sequence, ss.parts) : null,
          us = null === Gs ? this.segmentUrls.get(ss.sequence) : null;
        if ("pending" === us) return null;
        if ("failed" === us) return this.failed.has(ss.sequence) || (console.error(`Replay video segment ${ss.sequence} has no URLs to load.`), this.markFailed(ss)), null;
        const ns = document.createElement("video");
        ns.className = "brv-video", ns.muted = !0, ns.playsInline = !0, ns.preload = "auto", ns.disablePictureInPicture = !0;
        const cs = {
          segment: ss,
          video: ns,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== Gs ? this.playBlob(cs, Gs) : null !== us && ("url" in us ? ns.src = us.url : this.loadParts(cs, us.partUrls)), ns.addEventListener("seeked", (() => {
          if (null !== cs.seekStartedWallMs) {
            const ss = (this.wallNowMs() - cs.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, ss), cs.seekStartedWallMs = null
          }
        })), ns.addEventListener("loadeddata", (() => {
          this.slots.get(ss.sequence) === cs && this.failed.delete(ss.sequence)
        })), ns.addEventListener("error", (() => {
          this.slots.get(ss.sequence) === cs && (console.error(`Replay video segment ${ss.sequence} failed to load.`, ns.error), this.markFailed(ss))
        })), this.watchFrames(cs), this.element.appendChild(ns), this.slots.set(ss.sequence, cs), cs
      }
      loadParts(ss, ws) {
        this.blobs.load(ss.segment.sequence, ws, ss.abort.signal).then((ws => {
          if (this.slots.get(ss.segment.sequence) === ss) return null === ws ? (console.error(`Replay video segment ${ss.segment.sequence} has no playable parts.`), void this.markFailed(ss.segment)) : void this.playBlob(ss, ws)
        }), (ws => {
          this.slots.get(ss.segment.sequence) === ss && (console.error(`Replay video segment ${ss.segment.sequence} failed to load.`, ws), this.markFailed(ss.segment))
        }))
      }
      playBlob(ss, ws) {
        ss.objectUrl = URL.createObjectURL(ws), ss.video.src = ss.objectUrl
      }
      markFailed(ss) {
        this.failed.add(ss.sequence), this.onLoadFailed()
      }
      showStill(ss) {
        const ws = null !== ss && ss.url !== this.failedStillUrl ? ss : null;
        null !== ws && this.stillImage.getAttribute("src") !== ws.url && (this.stillImage.src = ws.url);
        const Gs = null !== ws && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        Gs !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", Gs), this.stillShown = Gs)
      }
      show(ss) {
        var ws;
        this.shown !== ss && (null === (ws = this.shown) || void 0 === ws || ws.video.classList.remove("brv-video-shown"), null === ss || void 0 === ss || ss.video.classList.add("brv-video-shown"), this.shown = ss)
      }
      evictExcept(ss) {
        for (const [ws, Gs] of this.slots) ss.includes(Gs.segment) || (this.release(Gs), this.slots.delete(ws))
      }
      release(ss) {
        this.shown === ss && (this.shown = null), ss.abort.abort(), ss.video.pause(), ss.video.removeAttribute("src"), ss.video.load(), ss.video.remove(), null !== ss.objectUrl && URL.revokeObjectURL(ss.objectUrl)
      }
      watchFrames(ss) {
        const {
          video: ws
        } = ss;
        if ("function" !== typeof ws.requestVideoFrameCallback) return;
        const Gs = (us, ns) => {
          if (!this.slots.has(ss.segment.sequence)) return;
          const cs = ws.ownerDocument.defaultView,
            Es = null === cs ? 0 : cs.performance.timeOrigin - performance.timeOrigin,
            Ks = bG(ss.segment, this.clock.timeAtWall(ns.expectedDisplayTime + Es)),
            bs = this.lastPresented,
            os = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== bs && bs.slot === ss && os && this.clock.playing && ns.mediaTime > bs.mediaTimeS) {
            const ss = Math.abs(function(ss, ws, Gs) {
              return Gs < ss ? 1e3 * (Gs - ss) : 1e3 * Math.max(0, Gs - ws)
            }(bs.mediaTimeS, ns.mediaTime, bs.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += ss, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, ss), ss <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: ss,
            mediaTimeS: ns.mediaTime,
            clockMediaTimeS: Ks
          }, ws.requestVideoFrameCallback(Gs)
        };
        ws.requestVideoFrameCallback(Gs)
      }
    }
    const PG = 1 / 30,
      xG = ["#noa-canvas", "#noa-container"];
    class qG {
      constructor(ss, ws) {
        var Gs, us, ns, cs, Es, Ks, bs, os;
        let Zs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.vo = () => {
          this.frame = requestAnimationFrame(this.vo);
          const ss = performance.now();
          this.applySkips();
          const ws = this.clock.timeMs();
          this.annotations.update(ws, this.clock.speed), this.videoLayer.update(ws), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(ws)) : this.domLayer.update(ws, this.clock.playing, ss);
          const Gs = this.getState();
          (null === this.lastState || function(ss, ws) {
            return Object.keys(ss).some((Gs => "positionMs" === Gs ? Math.floor(ss.positionMs / 1e3) !== Math.floor(ws.positionMs / 1e3) : ss[Gs] !== ws[Gs]))
          }(Gs, this.lastState)) && this.emitState(Gs)
        };
        const Us = () => performance.now();
        this.lowFps = null !== (Gs = Zs.lowFps) && void 0 !== Gs ? Gs : 25;
        const Ps = new ps(ws.domEvents);
        this.timeline = new ts(ws.windows.length > 0 ? ws.windows : [Ws(ws, Ps)]), this.chapters = [...ws.chapters].sort(((ss, ws) => ss.startMs - ws.startMs)), this.annotations = new Pw(ws, Ps, this.timeline, {
          inactivityThresholdMs: null !== (us = Zs.inactivityThresholdMs) && void 0 !== us ? us : 1e4,
          loadTelemetryChunk: null !== (ns = Zs.loadTelemetryChunk) && void 0 !== ns ? ns : null,
          telemetryUrls: null !== (cs = Zs.telemetryUrls) && void 0 !== cs ? cs : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new Ew(null !== (Es = Zs.refreshUrls) && void 0 !== Es ? Es : null, (ss => {
          this.videoLayer.replaceSegments(Rs(ss.videoSegments), ss.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(ss.telemetryChunks)
        })), this.clock = new Vs(this.timeline.startMs, Us), this.stage = new wG(ss, (() => {
          var ss;
          null === (ss = this.domLayer) || void 0 === ss || ss.invalidateCanvasRect()
        })), this.videoLayer = new UG(Rs(ws.videoSegments), ws.still, this.clock, PG, Us, null !== (Ks = Zs.segmentUrls) && void 0 !== Ks ? Ks : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = iw.create(this.stage.element, ws.domEvents, ws.recordedPointer, Ps, null !== (bs = Zs.canvasSelectors) && void 0 !== bs ? bs : xG, null !== (os = Zs.resourceHosts) && void 0 !== os ? os : [], this.videoLayer, (ss => {
          this.stage.setViewport(ss)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.vo()
      }
      get markers() {
        return this.annotations.markers
      }
      get inactiveRanges() {
        return this.annotations.inactiveRanges
      }
      get videoGaps() {
        return this.annotations.videoGaps
      }
      get frames() {
        return this.annotations.frames
      }
      get input() {
        return this.annotations.input
      }
      subscribe(ss) {
        return this.listeners.add(ss), ss(this.getState()), () => {
          this.listeners.delete(ss)
        }
      }
      getState() {
        const ss = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(ss),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(ss),
          telemetryChunksLoaded: this.annotations.telemetryChunksLoaded
        }
      }
      getPositionMs() {
        return this.timeline.toPosition(this.clock.timeMs())
      }
      getSyncStats() {
        return this.videoLayer.getSyncStats()
      }
      resetSyncStats() {
        this.videoLayer.resetSyncStats()
      }
      play() {
        this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
      }
      pause() {
        this.clock.pause(), this.syncDom(), this.emit()
      }
      togglePlay() {
        this.clock.playing ? this.pause() : this.play()
      }
      seekToPosition(ss) {
        this.seekToTime(this.timeline.toTime(ss))
      }
      seekBy(ss) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + ss)
      }
      stepFrame(ss) {
        this.clock.pause(), this.seekBy(ss * PG * 1e3)
      }
      setSpeed(ss) {
        var ws;
        this.clock.setSpeed(ss), null === (ws = this.domLayer) || void 0 === ws || ws.setSpeed(ss), this.emit()
      }
      setSkipInactive(ss) {
        this.skipInactive = ss, this.emit()
      }
      goToChapter(ss) {
        const ws = this.clock.timeMs(),
          Gs = 1 === ss ? this.chapters.find((ss => ss.startMs > ws + 500)) : this.chapters.findLast((ss => ss.startMs < ws - 2e3));
        void 0 !== Gs && this.seekToTime(Gs.startMs)
      }
      destroy() {
        var ss;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (ss = this.domLayer) || void 0 === ss || ss.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(ss) {
        return this.annotations.isHiddenAt(ss) ? "tabHidden" : this.videoLayer.failedAt(ss) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(ss) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var ss;
        if (!this.clock.playing) return;
        const ws = this.clock.timeMs(),
          Gs = this.timeline.nextPlayableTime(ws);
        if (null === Gs) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const us = this.skipInactive ? this.annotations.inactiveRanges.find((ss => Gs >= ss.startMs && Gs < ss.endMs - 500)) : void 0,
          ns = null !== (ss = null === us || void 0 === us ? void 0 : us.endMs) && void 0 !== ss ? ss : Gs;
        ns !== ws && this.seekToTime(ns)
      }
      seekToTime(ss) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, ss))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var ss;
        null === (ss = this.domLayer) || void 0 === ss || ss.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(ss) {
        this.lastState = ss;
        for (const ws of this.listeners) ws(ss)
      }
    }
    const kG = 2500,
      QG = 5;

    function MG(ss) {
      let {
        label: ws,
        held: Gs,
        wide: us = !1
      } = ss;
      return (0, Qs.jsx)("span", {
        className: `brv-key${Gs?" brv-key-held":""}${us?" brv-key-wide":""}`,
        children: ws
      })
    }
    const lG = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function CG(ss) {
      const [ws, Gs] = (0, us.useState)({
        bits: 0,
        presses: []
      });
      return (0, us.useEffect)((() => {
        let ws = 0,
          us = "";
        const ns = () => {
          ws = requestAnimationFrame(ns);
          const cs = ss.timeline.toTime(ss.getPositionMs()),
            {
              actions: Es,
              keys: Ks
            } = ss.input,
            Ps = function(ss, ws) {
              const Gs = os(ss, ws);
              return Gs < 0 ? 0 : ss[Gs].bits
            }(Es, cs),
            xs = function(ss, ws, Gs, us) {
              const ns = Math.floor(ws / Gs) * Gs,
                cs = new Map;
              for (let Es = os(ss, ns + Gs); Es >= 0 && ss[Es].atMs >= ns; Es--) {
                const ws = ss[Es];
                if (!ws.down || !ws.inPlay || ws.atMs === ns + Gs) continue;
                const us = {
                    code: ws.code,
                    unbound: bs(ws)
                  },
                  Ks = Zs(us),
                  os = cs.get(Ks);
                void 0 === os ? cs.set(Ks, {
                  key: us,
                  presses: 1
                }) : os.presses++
              }
              return [...cs].sort(((ss, ws) => Us([ss[0], ss[1].presses], [ws[0], ws[1].presses]))).slice(0, us).map((ss => {
                let [, {
                  key: ws
                }] = ss;
                return ws
              }))
            }(Ks, cs, kG, QG),
            qs = `${Ps};${xs.map((ss=>Zs(ss))).join(",")}`;
          qs !== us && (us = qs, Gs({
            bits: Ps,
            presses: xs
          }))
        };
        return ns(), () => {
          cancelAnimationFrame(ws)
        }
      }), [ss]), ws
    }

    function mG(ss) {
      let {
        controller: ws,
        labels: Gs
      } = ss;
      const {
        bits: us,
        presses: ns
      } = CG(ws), cs = ss => function(ss, ws) {
        return 0 !== (ss & 1 << Es.indexOf(ws))
      }(us, ss);
      return (0, Qs.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, Qs.jsx)("div", {
          className: "brv-input-slot",
          children: ns.map((ss => {
            const ws = xs(ss.code);
            return (0, Qs.jsx)("span", {
              className: ss.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: ss.unbound ? Gs.unboundKey(ws) : ws
            }, Zs(ss))
          }))
        }), (0, Qs.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, Qs.jsxs)("div", {
            className: "brv-keys",
            children: [(0, Qs.jsx)("div", {
              className: "brv-keys-row",
              children: (0, Qs.jsx)(MG, {
                label: "W",
                held: cs("forward")
              })
            }), (0, Qs.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, Qs.jsx)(MG, {
                label: "A",
                held: cs("left")
              }), (0, Qs.jsx)(MG, {
                label: "S",
                held: cs("backward")
              }), (0, Qs.jsx)(MG, {
                label: "D",
                held: cs("right")
              })]
            }), (0, Qs.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, Qs.jsx)(MG, {
                label: "Shift",
                held: cs("sprint")
              }), (0, Qs.jsx)(MG, {
                label: "Ctrl",
                held: cs("crouch")
              }), (0, Qs.jsx)(MG, {
                label: "Space",
                held: cs("jump"),
                wide: !0
              })]
            })]
          }), (0, Qs.jsx)("div", {
            className: "brv-mouse",
            children: lG.map((ss => {
              let {
                action: ws,
                className: Gs
              } = ss;
              return (0, Qs.jsx)("span", {
                className: `${Gs}${cs(ws)?" brv-key-held":""}`
              }, ws)
            }))
          })]
        })]
      })
    }
    const gG = {
      play: "Play (space)",
      pause: "Pause (space)",
      speed: "Playback speed",
      skipInactive: "Skip idle",
      fullscreen: "Fullscreen (F)",
      tabHidden: "They switched to another tab.",
      videoFailed: "The video couldn't load.",
      nothingToShow: "Nothing was recorded here.",
      videoGap: "The game's video wasn't recorded here.",
      error: "Error",
      graphicsCrash: "The game's graphics crashed",
      death: "Died",
      fps: ss => `${ss} FPS`,
      keys: "Keys",
      unboundKey: ss => `${ss} does nothing here`,
      unboundKeys: ss => `${ss} did nothing`
    };

    function rG(ss) {
      let {
        path: ws
      } = ss;
      return (0, Qs.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, Qs.jsx)("path", {
          d: ws
        })
      })
    }
    const DG = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function yG(ss) {
      let {
        label: ws,
        onClick: Gs,
        children: us
      } = ss;
      return (0, Qs.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: ws,
        "aria-label": ws,
        onClick: Gs,
        children: us
      })
    }

    function FG(ss) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === ss ? document.exitFullscreen() : ss.requestFullscreen()).catch((ss => {
        console.warn("Couldn't toggle fullscreen.", ss)
      }))
    }

    function zG(ss) {
      let {
        data: ws,
        className: Gs,
        autoPlay: ns = !1,
        options: cs,
        labels: Es = gG,
        onController: Ks
      } = ss;
      const bs = (0, us.useRef)(null),
        os = (0, us.useRef)(null),
        Zs = (0, us.useRef)(cs);
      Zs.current = cs;
      const Us = (0, us.useRef)(ns);
      Us.current = ns;
      const Ps = (0, us.useRef)(Ks);
      Ps.current = Ks;
      const [xs, qs] = (0, us.useState)(null), [ks, Ms] = (0, us.useState)(null), [Cs, ms] = (0, us.useState)(!0), gs = () => {
        ms((ss => !ss))
      };
      (0, us.useEffect)((() => {
        var ss;
        ! function(ss) {
          if (null !== ss.getElementById(Xw)) return;
          const ws = ss.createElement("style");
          ws.id = Xw, ws.textContent = dw, ss.head.appendChild(ws)
        }(document);
        const Gs = new qG(bs.current, ws, Zs.current),
          us = Gs.subscribe(Ms);
        return qs(Gs), null === (ss = Ps.current) || void 0 === ss || ss.call(Ps, Gs), Us.current && Gs.play(), os.current.focus({
          preventScroll: !0
        }), () => {
          var ss;
          us(), Gs.destroy(), null === (ss = Ps.current) || void 0 === ss || ss.call(Ps, null)
        }
      }), [ws]);
      const Ds = null !== xs && xs.input.inputRecorded,
        ys = null === xs || null === ks ? void 0 : xs.chapters.findLast((ss => xs.timeline.toPosition(ss.startMs) <= ks.positionMs));
      return (0, Qs.jsxs)("div", {
        ref: os,
        className: void 0 === Gs ? "brv-player" : `brv-player ${Gs}`,
        tabIndex: 0,
        onKeyDown: ss => {
          if (ss.target instanceof HTMLSelectElement) return;
          if (" " === ss.key && ss.target !== ss.currentTarget && ss.target instanceof HTMLButtonElement) return;
          const ws = function(ss) {
            let {
              key: ws,
              shiftKey: Gs,
              ctrlKey: us,
              metaKey: ns,
              altKey: cs
            } = ss;
            if (us || ns || cs) return null;
            const Es = Number(ws) - 1;
            if (/^[1-9]$/.test(ws) && Es < Ts.length) return {
              type: "setSpeed",
              speed: Ts[Es]
            };
            switch (ws.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: Gs ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: Gs ? 1e3 : 5e3
                };
              case "j":
                return {
                  type: "seekBy", deltaMs: -1e4
                };
              case "l":
                return {
                  type: "seekBy", deltaMs: 1e4
                };
              case ",":
                return {
                  type: "stepFrame", direction: -1
                };
              case ".":
                return {
                  type: "stepFrame", direction: 1
                };
              case "n":
                return {
                  type: "chapter", direction: Gs ? -1 : 1
                };
              case "s":
                return {
                  type: "toggleSkipInactive"
                };
              case "f":
                return {
                  type: "toggleFullscreen"
                };
              case "i":
                return {
                  type: "toggleKeys"
                };
              default:
                return null
            }
          }(ss);
          null !== ws && null !== xs && null !== ks && (ss.preventDefault(), function(ss, ws, Gs, us) {
            switch (ws.type) {
              case "togglePlay":
                ss.togglePlay();
                break;
              case "seekBy":
                ss.seekBy(ws.deltaMs);
                break;
              case "stepFrame":
                ss.stepFrame(ws.direction);
                break;
              case "setSpeed":
                ss.setSpeed(ws.speed);
                break;
              case "chapter":
                ss.goToChapter(ws.direction);
                break;
              case "toggleSkipInactive":
                ss.setSkipInactive(!Gs.skipInactive);
                break;
              case "toggleFullscreen":
                FG(us.root);
                break;
              case "toggleKeys":
                us.toggleKeys()
            }
          }(xs, ws, ks, {
            root: ss.currentTarget,
            toggleKeys: gs
          }))
        },
        children: [(0, Qs.jsxs)("div", {
          ref: bs,
          className: "brv-viewport",
          onClick: () => {
            null === xs || void 0 === xs || xs.togglePlay()
          },
          children: [null !== ks && null !== ks.notice && (0, Qs.jsx)("div", {
            className: "brv-overlay",
            children: Es[ks.notice]
          }), null !== xs && Cs && Ds && (0, Qs.jsx)(mG, {
            controller: xs,
            labels: Es
          })]
        }), null !== xs && null !== ks && (0, Qs.jsxs)(Qs.Fragment, {
          children: [(0, Qs.jsx)(rs, {
            controller: xs,
            frames: xs.frames,
            input: xs.input,
            markers: xs.markers,
            inactiveRanges: xs.inactiveRanges,
            videoGaps: xs.videoGaps,
            labels: Es
          }), xs.chapters.length > 1 && (0, Qs.jsx)("div", {
            className: "brv-chapters",
            children: xs.chapters.map((ss => (0, Qs.jsxs)("button", {
              type: "button",
              className: ss === ys ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                xs.seekToPosition(xs.timeline.toPosition(ss.startMs))
              },
              children: [ss.label, " \xb7 ", ls(ss.endMs - ss.startMs)]
            }, ss.startMs)))
          }), (0, Qs.jsxs)("div", {
            className: "brv-controls",
            children: [(0, Qs.jsx)(yG, {
              label: ks.playing ? Es.pause : Es.play,
              onClick: () => {
                xs.togglePlay()
              },
              children: (0, Qs.jsx)(rG, {
                path: ks.playing ? DG.pause : DG.play
              })
            }), (0, Qs.jsxs)("span", {
              className: "brv-time",
              children: [ls(ks.positionMs), " / ", ls(ks.durationMs)]
            }), (0, Qs.jsx)("select", {
              className: "brv-speed",
              value: ks.speed,
              title: `${Es.speed} (1-${Ts.length})`,
              "aria-label": Es.speed,
              onChange: ss => {
                xs.setSpeed(Number(ss.target.value))
              },
              children: Ts.map((ss => (0, Qs.jsxs)("option", {
                value: ss,
                children: [ss, "x"]
              }, ss)))
            }), (0, Qs.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": ks.skipInactive,
              title: `${Es.skipInactive} (S)`,
              onClick: () => {
                xs.setSkipInactive(!ks.skipInactive)
              },
              children: [(0, Qs.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), Es.skipInactive]
            }), Ds && (0, Qs.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": Cs,
              title: `${Es.keys} (I)`,
              onClick: gs,
              children: [(0, Qs.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), Es.keys]
            }), document.fullscreenEnabled && (0, Qs.jsx)(yG, {
              label: Es.fullscreen,
              onClick: () => {
                FG(os.current)
              },
              children: (0, Qs.jsx)(rG, {
                path: DG.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var OG = Gs(7335);
    const IG = ["bloxd.io", window.location.hostname];

    function eG(ss) {
      let {
        gameAnalyticsId: ws,
        recordingId: Gs,
        userContext: ns,
        autoPlay: cs
      } = ss;
      const {
        t: Es
      } = (0, ys.B)(), [Ks, bs] = (0, us.useState)({
        status: "loading"
      }), [os, Zs] = (0, us.useState)(0), Us = (0, us.useMemo)((() => function(ss) {
        return {
          play: ss("studio:replayPlay"),
          pause: ss("studio:replayPause"),
          speed: ss("studio:replaySpeed"),
          skipInactive: ss("studio:replaySkipIdle"),
          fullscreen: ss("studio:replayFullscreen"),
          tabHidden: ss("studio:replayTabHidden"),
          videoFailed: ss("studio:replayVideoFailed"),
          nothingToShow: ss("studio:replayNothingToShow"),
          videoGap: ss("studio:replayVideoGap"),
          error: ss("general:error"),
          graphicsCrash: ss("studio:replayMarkerGraphicsCrash"),
          death: ss("studio:replayMarkerDeath"),
          fps: ws => ss("studio:replayFps", {
            fps: ws
          }),
          keys: ss("studio:replayKeys"),
          unboundKey: ws => ss("studio:replayUnboundKey", {
            key: ws
          }),
          unboundKeys: ws => ss("studio:replayUnboundKeys", {
            keys: ws
          })
        }
      }(Es)), [Es]), Ps = (0, us.useMemo)((() => ({
        resourceHosts: IG,
        loadTelemetryChunk: es.E,
        refreshUrls: async () => (0, es.z)(await OG.c.getReplay(ns, ws, Gs)),
        segmentUrls: {
          load: async ss => (await OG.c.getReplaySegmentUrls(ns, ws, Gs, ss, [])).videoSegments,
          maxSequences: Hs.c
        },
        telemetryUrls: {
          load: async ss => (await OG.c.getReplaySegmentUrls(ns, ws, Gs, [], ss)).telemetrySegments,
          maxSequences: Hs.e
        }
      })), [ws, Gs]);
      return (0, us.useEffect)((() => {
        let ss = !1;
        return bs({
          status: "loading"
        }), (0, es.I)({
          getReplay: () => OG.c.getReplay(ns, ws, Gs),
          loadDomEvents: es.D,
          onPreparing: () => {
            bs({
              status: "preparing"
            })
          },
          wait: ss => new Promise((ws => {
            setTimeout(ws, ss)
          })),
          isCancelled: () => ss
        }).then((ws => {
          if (!ss && null !== ws) {
            const ss = (0, es.A)(ws.replay, ws.domEvents, (ss => Es("studio:replayVisit", {
              number: ss
            })));
            bs({
              status: "loaded",
              value: ss
            })
          }
        })).catch((ws => {
          console.error("Failed to load studio replay", ws), ss || bs({
            status: "error",
            message: (0, es.r)(ws, Es("studio:replayLoadFailed"))
          })
        })), () => {
          ss = !0
        }
      }), [ws, Gs, os]), "loading" === Ks.status ? (0, Qs.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, Qs.jsx)(zs.d, {})
      }) : "preparing" === Ks.status ? (0, Qs.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, Qs.jsx)(zs.d, {}), Es("studio:replayPreparing")]
      }) : "error" === Ks.status ? (0, Qs.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [Ks.message, (0, Qs.jsx)(Os.cb, {
          onClick: () => {
            Zs((ss => ss + 1))
          },
          children: Es("general:tryAgain")
        })]
      }) : (0, Qs.jsx)(zG, {
        className: "StudioReplayPlayer",
        data: Ks.value,
        labels: Us,
        options: Ps,
        autoPlay: cs || os > 0
      })
    }

    function BG(ss) {
      let {
        onPlay: ws
      } = ss;
      const {
        t: Gs
      } = (0, ys.B)();
      return (0, Qs.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": Gs("general:play"),
        onClick: ws,
        children: (0, Qs.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, Qs.jsx)(Is.e, {
            name: "play"
          })
        })
      })
    }
    const HG = es.T.replay,
      TG = es.T.filters,
      hG = es.T.endedAt,
      SG = {
        newPlayers: "studio:replaysFilterNewPlayers",
        quickQuits: "studio:replaysFilterQuickQuits",
        neverMoved: "studio:replaysFilterNeverMoved",
        leftAfterDying: "studio:replaysFilterLeftAfterDying",
        unboundKeys: "studio:replaysFilterUnboundKeys",
        lowFps: "studio:replaysFilterLowFps",
        mobile: "studio:replaysFilterMobile",
        chromebooks: "studio:replaysFilterChromebooks",
        errors: "studio:replaysFilterErrors"
      },
      tG = {
        mobile: "studio:replayTagMobile",
        tablet: "studio:replayTagTablet",
        chromebook: "studio:replayTagChromebook",
        newPlayer: "studio:replayTagNewPlayer",
        quickQuit: "studio:replayTagQuickQuit",
        neverMoved: "studio:replayTagNeverMoved",
        leftAfterDying: "studio:replayTagLeftAfterDying",
        unboundKeys: "studio:replayTagUnboundKeys",
        lowFps: "studio:replayTagLowFps",
        error: "studio:replayTagError"
      };

    function RG(ss) {
      let {
        item: ws,
        selected: Gs,
        onSelect: us
      } = ss;
      const {
        t: ns
      } = (0, ys.B)(), Es = (0, es.v)(ws);
      return (0, Qs.jsxs)("button", {
        type: "button",
        className: cs()("StudioReplayListItem", {
          StudioReplayListItemSelected: Gs
        }),
        onClick: us,
        children: [(0, Qs.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, Qs.jsx)("span", {
            children: (0, es.n)(ws.startedAtMs)
          }), (0, Qs.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: ls(ws.inGameDurationMs)
          })]
        }), Es.length > 0 && (0, Qs.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: Es.map((ss => (0, Qs.jsx)("span", {
            className: cs()("StudioReplayTag", `StudioReplayTag-${ss}`),
            children: ns(tG[ss])
          }, ss)))
        })]
      })
    }

    function WG(ss) {
      let {
        gameAnalyticsId: ws,
        userContext: Gs,
        availability: us
      } = ss;
      const {
        t: ns
      } = (0, ys.B)();
      return "on" === us ? (0, Qs.jsx)(VG, {
        gameAnalyticsId: ws,
        userContext: Gs
      }) : "failed" === us ? (0, Qs.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Qs.jsx)(Is.e, {
          name: "face-dizzy"
        }), ns("studio:replaysStartFailed"), (0, Qs.jsx)(Os.cb, {
          onClick: () => {
            Ds.e.startNow()
          },
          children: ns("general:tryAgain")
        })]
      }) : (0, Qs.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, Qs.jsx)(zs.d, {})
      })
    }

    function VG(ss) {
      var ws, Gs;
      let {
        gameAnalyticsId: ns,
        userContext: Es
      } = ss;
      const {
        t: Ks
      } = (0, ys.B)(), bs = function(ss, ws) {
        const {
          t: Gs
        } = (0, ys.B)(), [ns, cs] = (0, us.useState)({
          status: "loading"
        });
        return (0, us.useEffect)((() => {
          let us = !1;
          return cs({
            status: "loading"
          }), OG.c.listReplays(ws, ss).then((ss => {
            us || cs({
              status: "loaded",
              value: ss
            })
          })).catch((ss => {
            console.error("Failed to list studio replays", ss), us || cs({
              status: "error",
              message: (0, es.r)(ss, Gs("studio:replaysLoadFailed"))
            })
          })), () => {
            us = !0
          }
        }), [ss]), ns
      }(ns, Es), [os, Zs] = (0, Fs.m)(), Us = (0, es.N)(os.get(TG)), Ps = (0, es.M)(os.get(hG)), xs = os.get(HG), qs = "loaded" === bs.status ? (0, es.e)(bs.value.recordings, Us, Ps) : [], ks = "loaded" === bs.status ? (0, es.W)(bs.value.recordings, qs, xs) : [], Ms = null !== (ws = null !== xs && void 0 !== xs ? xs : null === (Gs = ks[0]) || void 0 === Gs ? void 0 : Gs.recordingId) && void 0 !== ws ? ws : null, [ls, Cs] = (0, us.useState)(xs), [ms, gs] = (0, us.useState)(!1), rs = (0, us.useRef)(null), Ds = (0, us.useRef)(null !== xs), Hs = (0, us.useRef)(null);

      function Ts(ss) {
        ss === ls && ss === Ms || (Hs.current = null, Ds.current = !0, gs(!0), Cs(ss), Zs((ws => {
          (0, Fs.h)(ws, HG, ss)
        }), {
          push: !0
        }))
      }

      function hs(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        Ms !== ls && (Hs.current = Ms), Zs((Gs => {
          (0, Fs.h)(Gs, HG, Ms), (0, Fs.h)(Gs, TG, (0, es.m)(ss)), ws && (0, Fs.h)(Gs, hG, null)
        }))
      }
      if ((0, us.useEffect)((() => {
          null !== xs && xs !== Hs.current && Cs(xs)
        }), [xs]), (0, us.useEffect)((() => {
          Ds.current && null !== rs.current && (Ds.current = !1, rs.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [ls, bs.status]), "loading" === bs.status) return (0, Qs.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, Qs.jsx)(zs.d, {})
      });
      if ("error" === bs.status) return (0, Qs.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Qs.jsx)(Is.e, {
          name: "face-dizzy"
        }), bs.message]
      });
      const {
        recordings: Ss,
        dailyQuota: ts
      } = bs.value;
      if (0 === Ss.length) return (0, Qs.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Qs.jsx)(Is.e, {
          name: "video"
        }), Ks(0 === ts ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const Rs = es.R.filter((ss => Ss.some((ws => (0, es.L)(ws, ss))))),
        Ws = Ms !== ls;
      return (0, Qs.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, Qs.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== Ps && (0, Qs.jsxs)(Os.cb, {
            active: !0,
            onClick: () => {
              hs(Us, !0)
            },
            children: [Ks("studio:replaysFilterEndedAt", {
              minutes: (0, Bs.z)(Ps.minute, Ps.orLonger ? Ps.minute : 1 / 0)
            }), (0, Qs.jsx)(Is.e, {
              name: "xmark"
            })]
          }), Rs.map((ss => (0, Qs.jsx)(Os.cb, {
            active: Us.includes(ss),
            onClick: () => {
              ! function(ss) {
                hs(Us.includes(ss) ? Us.filter((ws => ws !== ss)) : [...Us, ss])
              }(ss)
            },
            children: Ks(SG[ss])
          }, ss))), ts > 0 && (0, Qs.jsx)("span", {
            className: "StudioReplaysQuota",
            children: Ks("studio:replaysQuota", {
              count: ts
            })
          })]
        }), (0, Qs.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, Qs.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === qs.length && (0, Qs.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [Ks("studio:replaysNoMatch"), (0, Qs.jsx)(Os.cb, {
                onClick: () => {
                  hs([], !0)
                },
                children: Ks("studio:replaysClearFilters")
              })]
            }), ks.map((ss => (0, Qs.jsx)(RG, {
              item: ss,
              selected: ss.recordingId === Ms,
              onSelect: () => {
                Ts(ss.recordingId)
              }
            }, ss.recordingId)))]
          }), null !== Ms && (0, Qs.jsxs)("div", {
            ref: rs,
            className: cs()("StudioReplayViewer", {
              StudioReplayViewerWaiting: Ws
            }),
            children: [!Ws && (0, Qs.jsx)(eG, {
              gameAnalyticsId: ns,
              recordingId: Ms,
              userContext: Es,
              autoPlay: ms
            }, Ms), Ws && (0, Qs.jsx)(BG, {
              onPlay: () => {
                Ts(Ms)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);