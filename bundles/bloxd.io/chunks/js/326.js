export const id = 326;
export const ids = [326];
export const modules = {
  44049: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      default: () => Wt
    });
    var ks = ts(49),
      os = ts(1325),
      Es = ts.n(os);
    const Ps = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      Os = 3e3;

    function zs(ss) {
      return ss.down && ss.inPlay && !ss.bound
    }

    function hs(ss, Cs) {
      let ts = 0,
        ks = ss.length;
      for (; ts < ks;) {
        const os = ts + ks >> 1;
        ss[os].atMs <= Cs ? ts = os + 1 : ks = os
      }
      return ts - 1
    }

    function ps(ss) {
      let {
        code: Cs,
        unbound: ts
      } = ss;
      return `${Cs}:${ts}`
    }

    function xs(ss, Cs) {
      return Cs[1] - ss[1] || (ss[0] < Cs[0] ? -1 : 1)
    }
    const Ds = {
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

    function qs(ss) {
      var Cs;
      const ts = Ds[ss];
      if (void 0 !== ts) return ts;
      const ks = null !== (Cs = /^(?:Key|Digit)(.)$/.exec(ss)) && void 0 !== Cs ? Cs : /^Numpad(.+)$/.exec(ss);
      return null !== ks ? ss.startsWith("Numpad") ? `Num ${ks[1]}` : ks[1] : ss
    }
    const fs = 250,
      Hs = 60;
    var Ts = ts(1516);
    const Ms = 6;

    function ws(ss) {
      const Cs = Math.max(0, Math.floor(ss / 1e3)),
        ts = Math.floor(Cs / 3600),
        ks = Math.floor(Cs % 3600 / 60),
        os = String(Cs % 60).padStart(2, "0");
      return ts > 0 ? `${ts}:${String(ks).padStart(2,"0")}:${os}` : `${ks}:${os}`
    }

    function Xs(ss, Cs) {
      return getComputedStyle(ss).getPropertyValue(Cs).trim()
    }

    function As(ss, Cs) {
      switch (ss.kind) {
        case "note":
          return ss.label;
        case "hidden":
          return Cs.tabHidden;
        default:
          return Cs[ss.kind]
      }
    }

    function Ss(ss) {
      let {
        draw: Cs,
        className: ts
      } = ss;
      const os = (0, ks.useRef)(null);
      return (0, ks.useEffect)((() => {
        const ss = os.current,
          ts = ss.getContext("2d");
        if (null === Cs || null === ts) return;
        const {
          clientWidth: ks,
          clientHeight: Es
        } = ss, Ps = window.devicePixelRatio;
        ss.width = Math.round(ks * Ps), ss.height = Math.round(Es * Ps), ts.setTransform(Ps, 0, 0, Ps, 0, 0), Cs(ts, ks, Es, ss)
      }), [Cs]), (0, Ts.jsx)("canvas", {
        ref: os,
        className: ts
      })
    }

    function us(ss) {
      let {
        controller: Cs,
        frames: ts,
        input: os,
        markers: Es,
        inactiveRanges: Ps,
        videoGaps: hs,
        labels: ps
      } = ss;
      const {
        timeline: Ds
      } = Cs, us = (0, ks.useRef)(null), [ns, vs] = (0, ks.useState)(0), [ls, Vs] = (0, ks.useState)(null), Gs = (0, ks.useRef)(null), as = Math.max(1, Ds.durationMs);
      ! function(ss, Cs, ts) {
        (0, ks.useEffect)((() => {
          let ks = 0,
            os = NaN;
          const Es = () => {
            var Ps;
            ks = requestAnimationFrame(Es);
            const Os = (null !== (Ps = Cs.current) && void 0 !== Ps ? Ps : ss.getPositionMs()) / Math.max(1, ss.timeline.durationMs) * 100;
            Os !== os && (os = Os, ts.current.style.setProperty("--brv-position", `${Os}%`))
          };
          return Es(), () => {
            cancelAnimationFrame(ks)
          }
        }), [ss])
      }(Cs, Gs, us), (0, ks.useEffect)((() => {
        const ss = us.current,
          Cs = new ResizeObserver((() => {
            vs(ss.clientWidth)
          }));
        return Cs.observe(ss), () => {
          Cs.disconnect()
        }
      }), []);
      const Fs = (0, ks.useMemo)((() => 0 === ns ? null : function(ss, Cs, ts) {
          const ks = Math.max(1, Math.min(ts, Math.floor(Cs.durationMs / fs))),
            os = Cs.durationMs / ks,
            Es = new Array(ks).fill(0);
          for (const Ps of ss) Cs.contains(Ps.atMs) && Es[Math.min(ks - 1, Math.floor(Cs.toPosition(Ps.atMs) / os))]++;
          return {
            bucketMs: os,
            fps: Es.map((ss => 0 === ss ? null : 1e3 * ss / os))
          }
        }(ts, Ds, Math.round(ns))), [ts, Ds, ns]),
        Bs = Cs.lowFps,
        bs = (0, ks.useMemo)((() => null === Fs ? null : (ss, Cs, ts, ks) => {
          ! function(ss, Cs, ts, ks, os, Es) {
            ss.clearRect(0, 0, ts, ks);
            const Ps = ts / Cs.fps.length;
            Cs.fps.forEach(((Cs, ts) => {
              if (null === Cs) return;
              const Os = Math.max(1, Math.min(Cs, Hs) / Hs * ks);
              ss.fillStyle = Cs < os ? Es.lowFps : Es.fps, ss.fillRect(ts * Ps, ks - Os, Math.max(1, Ps), Os)
            }))
          }(ss, Fs, Cs, ts, Bs, {
            fps: Xs(ks, "--brv-fps"),
            lowFps: Xs(ks, "--brv-low-fps")
          })
        }), [Fs, Bs]),
        cs = (0, ks.useMemo)((() => {
          if (0 === ns || !os.inputRecorded) return null;
          const ss = function(ss, Cs, ts) {
            const ks = Math.max(1, Cs.durationMs) / ts,
              os = new Array(ts).fill(0),
              Es = new Array(ts).fill(0);
            for (const Ps of ss) {
              if (!Ps.down || !Cs.contains(Ps.atMs)) continue;
              const ss = Math.min(ts - 1, Math.floor(Cs.toPosition(Ps.atMs) / ks));
              os[ss]++, zs(Ps) && Es[ss]++
            }
            return {
              presses: os,
              unbound: Es
            }
          }(os.keys, Ds, Math.max(1, Math.round(ns)));
          return (Cs, ts, ks, os) => {
            ! function(ss, Cs, ts, ks, os) {
              ss.clearRect(0, 0, ts, ks);
              const Es = ts / Cs.presses.length;
              Cs.presses.forEach(((ts, Ps) => {
                if (0 === ts) return;
                const Os = Cs.unbound[Ps] > 0;
                ss.globalAlpha = Os ? 1 : Math.min(1, .35 + .15 * ts), ss.fillStyle = Os ? os.unbound : os.presses, ss.fillRect(Ps * Es, 0, Math.max(Os ? 2 : 1, Es), ks)
              })), ss.globalAlpha = 1
            }(Cs, ss, ts, ks, {
              presses: Xs(os, "--brv-key-press"),
              unbound: Xs(os, "--brv-key-unbound")
            })
          }
        }), [os, Ds, ns]),
        Ks = (0, ks.useMemo)((() => function(ss) {
          const Cs = [];
          for (const ks of ss) {
            var ts;
            if (!zs(ks)) continue;
            let ss = Cs.at(-1);
            (void 0 === ss || ks.atMs - ss.endMs > Os) && (ss = {
              startMs: ks.atMs,
              endMs: ks.atMs,
              counts: new Map
            }, Cs.push(ss)), ss.endMs = ks.atMs, ss.counts.set(ks.code, (null !== (ts = ss.counts.get(ks.code)) && void 0 !== ts ? ts : 0) + 1)
          }
          return Cs.map((ss => {
            let {
              startMs: Cs,
              endMs: ts,
              counts: ks
            } = ss;
            return {
              startMs: Cs,
              endMs: ts,
              keys: [...ks].sort(xs)
            }
          }))
        }(os.keys.filter((ss => Ds.contains(ss.atMs))))), [os.keys, Ds]),
        Rs = ss => Ds.toPosition(ss) / as * 100,
        Ls = ss => Rs(ss) / 100 * ns,
        gs = ss => {
          const Cs = us.current.getBoundingClientRect();
          return {
            px: ss - Cs.left,
            positionMs: Math.max(0, Math.min(Cs.width, ss - Cs.left)) / Cs.width * as
          }
        },
        Us = null === ls || 0 === ns ? null : {
          px: ls,
          positionMs: Math.max(0, Math.min(ns, ls)) / ns * as
        },
        ys = null === Us || null === Fs ? null : function(ss, Cs) {
          const ts = Math.max(0, Math.min(ss.fps.length - 1, Math.floor(Cs / ss.bucketMs))),
            ks = ss.fps[ts];
          return null === ks ? null : Math.round(ks)
        }(Fs, Us.positionMs),
        Ws = null !== Us && hs.some((ss => Us.px >= Ls(ss.startMs) && Us.px < Ls(ss.endMs))),
        is = null === Us ? void 0 : Es.find((ss => {
          var Cs;
          return Us.px >= Ls(ss.atMs) - Ms && Us.px <= Ls(null !== (Cs = ss.endMs) && void 0 !== Cs ? Cs : ss.atMs) + Ms
        })),
        rs = null === Us ? void 0 : Ks.find((ss => Us.px >= Ls(ss.startMs) - Ms && Us.px <= Ls(ss.endMs) + Ms));
      return (0, Ts.jsxs)("div", {
        ref: us,
        className: os.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: ss => {
          ss.currentTarget.setPointerCapture(ss.pointerId);
          const Cs = gs(ss.clientX);
          Vs(Cs.px), Gs.current = Cs.positionMs
        },
        onPointerMove: ss => {
          const Cs = gs(ss.clientX);
          Vs(Cs.px), null !== Gs.current && (Gs.current = Cs.positionMs)
        },
        onPointerUp: ss => {
          null !== Gs.current && (Cs.seekToPosition(gs(ss.clientX).positionMs), Gs.current = null)
        },
        onPointerCancel: () => {
          Gs.current = null, Vs(null)
        },
        onPointerLeave: () => {
          Vs(null)
        },
        children: [(0, Ts.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, Ts.jsx)(Ss, {
            draw: bs,
            className: "brv-seekbar-canvas"
          }), Ps.map((ss => {
            const Cs = Rs(ss.startMs);
            return (0, Ts.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${Cs}%`,
                width: Rs(ss.endMs) - Cs + "%"
              }
            }, ss.startMs)
          })), hs.map((ss => {
            const Cs = Rs(ss.startMs);
            return (0, Ts.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${Cs}%`,
                width: Rs(ss.endMs) - Cs + "%"
              }
            }, ss.startMs)
          })), (0, Ts.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== Us && (0, Ts.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: Us.px
            }
          })]
        }), os.inputRecorded && (0, Ts.jsx)(Ss, {
          draw: cs,
          className: "brv-seekbar-input"
        }), (0, Ts.jsx)("div", {
          className: "brv-seekbar-markers",
          children: Es.map(((ss, Cs) => {
            var ts;
            const ks = Rs(ss.atMs),
              os = void 0 !== ss.endMs;
            return (0, Ts.jsx)("div", {
              className: `brv-marker brv-marker-${ss.kind}${os?" brv-marker-range":""}`,
              style: {
                left: `${ks}%`,
                width: os ? Rs(null !== (ts = ss.endMs) && void 0 !== ts ? ts : ss.atMs) - ks + "%" : void 0
              }
            }, Cs)
          }))
        }), (0, Ts.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== Us && (0, Ts.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: Us.px
          },
          children: [ws(Us.positionMs), null !== ys && ` \xb7 ${ps.fps(ys)}`, void 0 !== is && ` \xb7 ${As(is,ps)}`, Ws && ` \xb7 ${ps.videoGap}`, void 0 !== rs && ` \xb7 ${ps.unboundKeys((Zs=rs.keys,Zs.map((ss=>{let[Cs,ts]=ss;return ts>1?`${qs(Cs)} \xd7${ts}`:qs(Cs)})).join(", ")))}`]
        })]
      });
      var Zs
    }
    var ns = ts(6168),
      vs = ts(1428),
      ls = ts(6004),
      Vs = ts(1778),
      Gs = ts(1766),
      as = ts(1679),
      Fs = ts(8420),
      Bs = ts(6950),
      bs = ts(6944);
    const cs = [.5, 1, 2, 4, 8, 16];
    var Ks = ts(44054);

    function Rs(ss) {
      const Cs = ss.filter((ss => ss.endMs > ss.startMs)).sort(((ss, Cs) => ss.startMs - Cs.startMs)),
        ts = [];
      for (const ks of Cs) {
        const ss = ts.at(-1);
        void 0 !== ss && ks.startMs <= ss.endMs ? ss.endMs = Math.max(ss.endMs, ks.endMs) : ts.push({
          ...ks
        })
      }
      return ts
    }
    class Ls {
      constructor(ss) {
        this.LT = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.LT = Rs(ss), this.positionStarts = [];
        let Cs = 0;
        for (const ts of this.LT) this.positionStarts.push(Cs), Cs += ts.endMs - ts.startMs;
        this.durationMs = Cs
      }
      get startMs() {
        var ss, Cs;
        return null !== (ss = null === (Cs = this.LT[0]) || void 0 === Cs ? void 0 : Cs.startMs) && void 0 !== ss ? ss : 0
      }
      get endMs() {
        var ss, Cs;
        return null !== (ss = null === (Cs = this.LT.at(-1)) || void 0 === Cs ? void 0 : Cs.endMs) && void 0 !== ss ? ss : 0
      }
      toPosition(ss) {
        for (let Cs = 0; Cs < this.LT.length; Cs++) {
          const ts = this.LT[Cs];
          if (ss < ts.endMs) return this.positionStarts[Cs] + Math.max(0, ss - ts.startMs)
        }
        return this.durationMs
      }
      toTime(ss) {
        const Cs = Math.max(0, Math.min(this.durationMs, ss));
        for (let ts = this.LT.length - 1; ts >= 0; ts--)
          if (Cs >= this.positionStarts[ts]) return this.LT[ts].startMs + (Cs - this.positionStarts[ts]);
        return this.startMs
      }
      contains(ss) {
        return this.LT.some((Cs => ss >= Cs.startMs && ss < Cs.endMs))
      }
      nextPlayableTime(ss) {
        for (const Cs of this.LT) {
          if (ss < Cs.startMs) return Cs.startMs;
          if (ss < Cs.endMs) return ss
        }
        return null
      }
    }

    function gs(ss) {
      return [...ss].sort(((ss, Cs) => ss.startMs - Cs.startMs))
    }

    function Us(ss, Cs) {
      let ts = 1 / 0,
        ks = -1 / 0;
      const os = ss => {
        ts = Math.min(ts, ss), ks = Math.max(ks, ss)
      };
      for (const Es of [...ss.videoSegments, ...ss.telemetryChunks]) os(Es.startMs), os(Es.endMs);
      for (const Es of ss.domEvents) os(Cs.toEpoch(Es.timestamp));
      return ts < ks ? {
        startMs: ts,
        endMs: ks
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class ys {
      constructor(ss, Cs) {
        this.wallNowMs = Cs, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = ss, this.anchorWallMs = Cs()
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
    const Ws = "bloxd-clock";
    class is {
      constructor(ss) {
        this.samples = void 0, this.samples = [];
        for (const ts of ss) {
          var Cs;
          const ss = ts.data;
          ts.type === Ks.e.Custom && (null === ss || void 0 === ss ? void 0 : ss.tag) === Ws && "number" === typeof(null === (Cs = ss.payload) || void 0 === Cs ? void 0 : Cs.epochMs) && this.samples.push({
            domMs: ts.timestamp,
            offsetMs: ss.payload.epochMs - ts.timestamp
          })
        }
        this.samples.sort(((ss, Cs) => ss.domMs - Cs.domMs))
      }
      toEpoch(ss) {
        return ss + this.offsetAtDom(ss)
      }
      toDom(ss) {
        return ss - this.offsetAtDom(ss)
      }
      offsetAtDom(ss) {
        var Cs, ts;
        let ks = 0,
          os = this.samples.length - 1;
        for (; ks < os;) {
          const Cs = Math.ceil((ks + os) / 2);
          this.samples[Cs].domMs <= ss ? ks = Cs : os = Cs - 1
        }
        return null !== (Cs = null === (ts = this.samples[ks]) || void 0 === ts ? void 0 : ts.offsetMs) && void 0 !== Cs ? Cs : 0
      }
    }
    const rs = new Set([Ks.g.MouseMove, Ks.g.MouseInteraction, Ks.g.Scroll, Ks.g.Input, Ks.g.TouchMove, Ks.g.Drag]),
      Zs = "bloxd-active",
      Qs = "player_death",
      Is = "error",
      Ys = {
        $exception: "error",
        [Is]: "error",
        death: "death",
        [Qs]: "death"
      };

    function ds(ss, Cs, ts) {
      return function(ss, Cs) {
        const ts = [];
        for (const ks of ss) {
          let ss = ks.startMs;
          for (const os of Cs) os.endMs <= ss || os.startMs >= ks.endMs || (os.startMs > ss && ts.push({
            startMs: ss,
            endMs: os.startMs
          }), ss = Math.max(ss, os.endMs));
          ss < ks.endMs && ts.push({
            startMs: ss,
            endMs: ks.endMs
          })
        }
        return ts
      }(function(ss) {
        const Cs = [];
        for (const ts of ss) {
          const ss = Cs.at(-1);
          void 0 !== ss && ts.atMs - ss.endMs <= 5e3 ? ss.endMs = ts.atMs : Cs.push({
            startMs: ts.atMs,
            endMs: ts.atMs
          })
        }
        return Cs
      }(ss), Rs([...Cs, ...ts])).filter((ss => ss.endMs - ss.startMs >= 1e3))
    }

    function es(ss) {
      var Cs, ts, ks;
      return ss.type === Ks.e.IncrementalSnapshot ? rs.has(null !== (ts = null === (ks = ss.data) || void 0 === ks ? void 0 : ks.source) && void 0 !== ts ? ts : -1) : ss.type === Ks.e.Custom && (null === (Cs = ss.data) || void 0 === Cs ? void 0 : Cs.tag) === Zs
    }
    const Ns = {
        [Ks.j.MouseDown]: "mouse",
        [Ks.j.TouchStart]: "touch"
      },
      ms = {
        [Ks.j.MouseUp]: "mouse",
        [Ks.j.TouchEnd]: "touch",
        [Ks.j.TouchCancel]: "touch"
      };

    function sC(ss) {
      var Cs, ts;
      const ks = ss.data;
      if (ss.type !== Ks.e.IncrementalSnapshot || (null === ks || void 0 === ks ? void 0 : ks.source) !== Ks.g.MouseInteraction) return null;
      const os = Ns[null !== (Cs = ks.type) && void 0 !== Cs ? Cs : -1],
        Es = null !== os && void 0 !== os ? os : ms[null !== (ts = ks.type) && void 0 !== ts ? ts : -1];
      return void 0 === Es ? null : {
        kind: 1 === ks.pointerType ? "touch" : Es,
        change: void 0 === os ? -1 : 1
      }
    }

    function CC(ss) {
      var Cs;
      return ss.type === Ks.e.IncrementalSnapshot && (null === (Cs = ss.data) || void 0 === Cs ? void 0 : Cs.source) === Ks.g.Scroll
    }

    function tC(ss, Cs, ts) {
      const ks = [],
        os = {},
        Es = (ss, Cs) => {
          const ts = os[ss];
          void 0 !== ts && (ks.push({
            startMs: ts.sinceMs,
            endMs: Math.min(Cs, ts.sinceMs + 6e4)
          }), delete os[ss])
        };
      let Ps = 0;
      const Os = ss => {
        for (; Ps < ts.length && ts[Ps].startMs <= ss; Ps++) Es("mouse", ts[Ps].startMs), Es("touch", ts[Ps].startMs)
      };
      for (const zs of ss) {
        const ss = Cs.toEpoch(zs.timestamp);
        Os(ss);
        for (const Cs of ["mouse", "touch"]) void 0 !== os[Cs] && ss - os[Cs].sinceMs > 6e4 && Es(Cs, ss);
        if (CC(zs)) Es("touch", ss);
        else {
          const Cs = sC(zs),
            ts = null === Cs ? void 0 : os[Cs.kind];
          1 === (null === Cs || void 0 === Cs ? void 0 : Cs.change) && void 0 === ts ? os[Cs.kind] = {
            count: 1,
            sinceMs: ss
          } : null !== Cs && void 0 !== ts && (ts.count += Cs.change, 0 === ts.count && Es(Cs.kind, ss))
        }
        es(zs) && ks.push({
          startMs: ss,
          endMs: ss
        })
      }
      return Os(1 / 0), Es("mouse", 1 / 0), Es("touch", 1 / 0), ks.sort(((ss, Cs) => ss.startMs - Cs.startMs))
    }

    function kC(ss, Cs) {
      const ts = [];
      for (const Ps of ss)
        if (Ps.type === Ks.e.Custom) {
          var ks;
          const ss = null === (ks = Ps.data) || void 0 === ks ? void 0 : ks.tag,
            os = void 0 === ss ? void 0 : Ys[ss];
          void 0 !== os && ts.push({
            kind: os,
            atMs: Cs.toEpoch(Ps.timestamp)
          })
        } else if (Ps.type === Ks.e.Plugin) {
        var os, Es;
        const ss = Ps.data;
        "rrweb/console@1" !== (null === ss || void 0 === ss ? void 0 : ss.plugin) || "error" !== (null === (os = ss.payload) || void 0 === os ? void 0 : os.level) && "assert" !== (null === (Es = ss.payload) || void 0 === Es ? void 0 : Es.level) || ts.push({
          kind: "error",
          atMs: Cs.toEpoch(Ps.timestamp)
        })
      }
      return ts
    }
    const oC = 3e6;
    class EC {
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : oC;
        this.fetchUrls = ss, this.onUrls = Cs, this.wallNowMs = ts, this.refreshableAfterMs = ks, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = ts()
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
        const Cs = this.wallNowMs();
        this.lastRefreshWallMs = Cs;
        let ts = !1;
        ss().then((ss => {
          this.destroyed || (this.urlsFetchedAtWallMs = Cs, this.onUrls(ss))
        })).catch((ss => {
          console.error("Failed to refresh the replay's URLs.", ss), ts = !0
        })).finally((() => {
          this.inFlight = !1, ts && this.request()
        }))
      }
    }
    class PC {
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : oC;
        this.source = ss, this.description = Cs, this.wallNowMs = ts, this.refreshableAfterMs = ks, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(ss) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const Cs = this.wallNowMs();
        for (const ts of ss) this.entries.set(ts.sequence, {
          urls: ts,
          fetchedAtWallMs: Cs
        })
      }
      get(ss) {
        const Cs = this.getFresh(ss);
        return null !== Cs ? Cs : null === this.source || this.unavailable.has(ss) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(ss) {
        return null === this.getFresh(ss) && !this.unavailable.has(ss)
      }
      request(ss) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const Cs = ss.filter((ss => this.needs(ss)));
        Cs.length > 0 && this.fetch(this.source, Cs.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(ss) {
        const Cs = this.entries.get(ss);
        return void 0 === Cs ? null : null === this.source || this.wallNowMs() - Cs.fetchedAtWallMs < this.refreshableAfterMs ? Cs.urls : null
      }
      fetch(ss, Cs) {
        this.inFlight = !0;
        const ts = this.wallNowMs();
        ss.load(Cs).then((ss => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const ks = new Set;
          for (const Cs of ss) this.entries.set(Cs.sequence, {
            urls: Cs,
            fetchedAtWallMs: ts
          }), ks.add(Cs.sequence);
          for (const ts of Cs) ks.has(ts) || (console.warn(`Replay sequence ${ts} has no ${this.description}.`), this.unavailable.add(ts))
        })).catch((ss => {
          console.error(`Failed to fetch the replay's ${this.description}.`, ss), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class OC {
      constructor(ss, Cs, ts, ks) {
        let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          Ps = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : oC;
        this.load = Cs, this.onLoaded = ts, this.onFailed = ks, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = zC([]), this.hidden = [], this.destroyed = !1, this.chunks = [...ss].sort(((ss, Cs) => ss.startMs - Cs.startMs)).map((ss => ({
          chunk: ss,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new PC(os, "telemetry URLs", Es, Ps), this.urls.reset(xC(ss))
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
      update(ss, Cs, ts) {
        if (null === this.load || this.destroyed) return;
        const ks = Cs.toPosition(ss),
          os = Cs.toTime(ks - 1e4),
          Es = Cs.toTime(ks + 6e4 * Math.max(1, ts)),
          Ps = Cs.toTime(ks + 12e4 * Math.max(1, ts)),
          Os = this.chunks.filter((ss => "idle" === ss.status && ss.chunk.endMs >= os && ss.chunk.startMs <= Ps)).sort(((Cs, ts) => DC(ss, Cs.chunk) - DC(ss, ts.chunk)));
        this.urls.request(Os.flatMap((ss => {
          var Cs;
          let {
            chunk: ts
          } = ss;
          return null !== (Cs = ts.sequence) && void 0 !== Cs ? Cs : []
        })));
        for (const zs of Os) {
          if (this.loading >= 3) return;
          const ss = zs.chunk.startMs <= Es ? this.getUrl(zs.chunk) : null;
          null !== ss && this.startLoad(zs, ss, this.load)
        }
      }
      replaceUrls(ss) {
        this.urls.reset(xC(ss));
        for (const Cs of this.chunks) {
          const ts = ss.find((ss => ss.startMs === Cs.chunk.startMs && ss.endMs === Cs.chunk.endMs));
          void 0 !== ts && (Cs.chunk = ts, "failed" === Cs.status && (Cs.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(ss) {
        var Cs;
        if (void 0 === ss.sequence) return null !== (Cs = ss.url) && void 0 !== Cs ? Cs : null;
        const ts = this.urls.get(ss.sequence);
        return "string" === typeof ts ? null : ts.url
      }
      startLoad(ss, Cs, ts) {
        ss.status = "loading", ss.attempts++, this.loading++, ts(Cs).then((Cs => {
          this.destroyed || (ss.status = "loaded", ss.telemetry = Cs, this.merge(), this.onLoaded())
        })).catch((Cs => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${ss.chunk.startMs}-${ss.chunk.endMs}.`, Cs), ss.status = ss.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const ss = function(ss) {
          const Cs = [];
          let ts = !1;
          for (const ks of ss) {
            const ss = Cs.at(-1);
            if (null === ks.telemetry) {
              ts = !1;
              continue
            }
            const os = hC(ks.telemetry, ks.chunk);
            void 0 !== ss && ts && ks.chunk.startMs <= ss.endMs + 1e3 ? (ss.telemetry.push(os), ss.endMs = ks.chunk.endMs) : (Cs.push({
              telemetry: [os],
              endMs: ks.chunk.endMs
            }), ts = !0)
          }
          return Cs.map((ss => ({
            telemetry: pC(zC(ss.telemetry), ss.endMs),
            endMs: ss.endMs
          })))
        }(this.chunks);
        this.merged = zC(ss.map((ss => ss.telemetry))), this.hidden = ss.flatMap((ss => function(ss, Cs) {
          const ts = [];
          let ks = null;
          for (const {
              atMs: os,
              event: Es
            }
            of ss.events) "hidden" === Es && null === ks ? ks = os : "visible" === Es && null !== ks && (ts.push({
            startMs: ks,
            endMs: os
          }), ks = null);
          return null !== ks && ts.push({
            startMs: ks,
            endMs: Cs
          }), Rs(ts)
        }(ss.telemetry, ss.endMs)))
      }
    }

    function zC(ss) {
      return {
        inputRecorded: ss.some((ss => ss.keys.length > 0)),
        frames: ss.flatMap((ss => ss.frames)),
        states: ss.flatMap((ss => ss.states)),
        events: ss.flatMap((ss => ss.events)),
        actions: ss.flatMap((ss => ss.actions)),
        keys: ss.flatMap((ss => ss.keys))
      }
    }

    function hC(ss, Cs) {
      const {
        actions: ts
      } = ss;
      return !ss.inputRecorded || ts.length > 0 && ts[0].atMs <= Cs.startMs + 1 ? ss : {
        ...ss,
        actions: [{
          atMs: Cs.startMs,
          bits: 0
        }, ...ts]
      }
    }

    function pC(ss, Cs) {
      const ts = ss.actions.at(-1);
      return void 0 === ts || 0 === ts.bits ? ss : {
        ...ss,
        actions: [...ss.actions, {
          atMs: Cs,
          bits: 0
        }]
      }
    }

    function xC(ss) {
      return ss.flatMap((ss => {
        let {
          sequence: Cs,
          url: ts
        } = ss;
        return void 0 === Cs || void 0 === ts ? [] : [{
          sequence: Cs,
          url: ts
        }]
      }))
    }

    function DC(ss, Cs) {
      return ss < Cs.startMs ? Cs.startMs - ss : ss > Cs.endMs ? 2 * (ss - Cs.endMs) : 0
    }
    class qC {
      constructor(ss, Cs, ts, ks) {
        this.data = ss, this.domClock = Cs, this.timeline = ts, this.options = ks, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new OC(ss.telemetryChunks, ks.loadTelemetryChunk, (() => {
          this.rebuild()
        }), ks.onTelemetryFailed, ks.telemetryUrls), this.rebuild()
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
      update(ss, Cs) {
        this.telemetry.update(ss, this.timeline, Cs)
      }
      replaceTelemetryUrls(ss) {
        this.telemetry.replaceUrls(ss)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(ss) {
        return this.telemetry.hiddenRanges.some(fC(ss))
      }
      isVideoGapAt(ss) {
        return this.videoGapRanges.some(fC(ss))
      }
      rebuild() {
        const ss = this.telemetry.telemetry,
          Cs = this.telemetry.hiddenRanges;
        var ts, ks;
        this.videoGapRanges = ds(ss.frames, this.data.videoSegments, Cs), null !== this.activity && (ts = this.activity.hidden, ks = Cs, ts.length === ks.length && ts.every(((ss, Cs) => ss.startMs === ks[Cs].startMs && ss.endMs === ks[Cs].endMs))) || (this.activity = {
          hidden: Cs,
          LT: tC(this.data.domEvents, this.domClock, Cs)
        }), this.inactiveRangeList = function(ss, Cs, ts, ks) {
          const os = [...Cs];
          if (ss.length > 0) {
            let Cs = ts.startMs;
            for (const Es of [...ss, {
                startMs: ts.endMs,
                endMs: ts.endMs
              }]) {
              const ss = Es.startMs - 1e3;
              ss - Cs >= ks && os.push({
                startMs: Cs,
                endMs: ss
              }), Cs = Math.max(Cs, Es.endMs)
            }
          }
          return Rs(os).filter((ss => ss.endMs - ss.startMs >= ks))
        }(this.activity.LT, Cs, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(ss) {
          const {
            timeline: Cs
          } = ss;
          return [...kC(ss.domEvents, ss.domClock), ...ss.telemetry.events.filter((ss => {
            let {
              event: Cs
            } = ss;
            return "contextLost" === Cs
          })).map((ss => {
            let {
              atMs: Cs
            } = ss;
            return {
              kind: "graphicsCrash",
              atMs: Cs
            }
          })), ...ss.hidden.map((ss => ({
            kind: "hidden",
            atMs: ss.startMs,
            endMs: ss.endMs
          }))), ...ss.extraMarkers].filter((ss => ss.atMs >= Cs.startMs && ss.atMs <= Cs.endMs && (Cs.contains(ss.atMs) || Cs.contains(ss.atMs - 1)))).sort(((ss, Cs) => ss.atMs - Cs.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: ss,
          extraMarkers: this.data.markers,
          hidden: Cs,
          timeline: this.timeline
        })
      }
    }

    function fC(ss) {
      return Cs => ss >= Cs.startMs && ss < Cs.endMs
    }
    class HC {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (ss, Cs, ts) => {
            let {
              replayer: ks
            } = ts;
            this.record(ss), Cs && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(ks)
            })))
          }
        }
      }
      settle(ss) {
        const Cs = ss.iframe.contentDocument;
        if (null === Cs || void 0 === Cs || !Cs.documentElement.classList.contains("rrweb-paused")) return;
        const ts = ss.getMetaData().startTime + ss.getCurrentTime();
        ! function(ss, Cs, ts, ks) {
          for (const os of ss) {
            const ss = os.effect,
              Es = ts.get(Cs.getId(ss.target)),
              Ps = void 0 === Es ? 1 / 0 : ks - Es,
              Os = Math.min(Math.max(Ps, Number(os.currentTime)), Number(ss.getComputedTiming().endTime));
            Number.isFinite(Os) && (os.currentTime = Os)
          }
        }(Cs.getAnimations(), ss.getMirror(), this.addedAt, ts)
      }
      record(ss) {
        if (ss.type === Ks.e.FullSnapshot) this.addedAt.clear();
        else if (ss.type === Ks.e.IncrementalSnapshot && ss.data.source === Ks.g.Mutation) {
          for (const {
              id: Cs
            }
            of ss.data.removes) this.addedAt.delete(Cs);
          for (const {
              node: Cs
            }
            of ss.data.adds) this.addedAt.set(Cs.id, ss.timestamp)
        }
      }
    }
    const TC = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      MC = new Set(["srcset", "imagesrcset"]),
      wC = new Set(["to", "from", "by", "values"]),
      XC = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      AC = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      SC = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      uC = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      nC = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      vC = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      lC = /^data:image\/(?!svg)/i,
      VC = "about:invalid";

    function GC(ss, Cs) {
      let {
        hosts: ts
      } = Cs, ks = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const os = ss.trim();
      if (/[\\\u0000-\u001f]/.test(os)) return !1;
      if (!vC.test(os)) return !0;
      let Es;
      try {
        Es = new URL(os.startsWith("//") ? `https:${os}` : os)
      } catch {
        return !1
      }
      return "data:" === Es.protocol ? ks ? "text/css" !== os.slice(5).split(/[,;]/)[0].trim().toLowerCase() : lC.test(os) : "blob:" === Es.protocol || ("http:" === Es.protocol || "https:" === Es.protocol) && ts.some((ss => Es.hostname === ss || Es.hostname.endsWith(`.${ss}`)))
    }

    function aC(ss, Cs) {
      return ss.replace(AC, (function(ss) {
        for (var ts = arguments.length, ks = new Array(ts > 1 ? ts - 1 : 0), os = 1; os < ts; os++) ks[os - 1] = arguments[os];
        if (GC(ks.slice(0, 7).find((ss => "string" === typeof ss)), Cs, !0)) return ss;
        const Es = ss.slice(0, 4).toLowerCase();
        return "url(" === Es ? `url("${VC}")` : "@imp" === Es ? `@import "${VC}"` : `"${VC}"`
      }))
    }

    function FC(ss) {
      return nC.test(ss.replace(AC, '""'))
    }

    function BC(ss) {
      let Cs = "between";
      for (let ts = 0; ts < ss.length; ts++) {
        const ks = ss[ts];
        if ("/" === ks && "*" === ss[ts + 1]) {
          if (ts = ss.indexOf("*/", ts + 2), -1 === ts) return "open";
          ts++, Cs = "between"
        } else if ('"' === ks || "'" === ks) {
          for (ts++; ts < ss.length && ss[ts] !== ks && !/[\n\r\f]/.test(ss[ts]); ts++) "\\" === ss[ts] && ts++;
          if (ts >= ss.length) return "open";
          Cs = "token"
        } else "\\" === ks ? (ts++, Cs = "token") : ";" === ks || "{" === ks || "}" === ks ? Cs = "between" : /\s/.test(ks) || (Cs = "token")
      }
      return Cs
    }

    function bC(ss, Cs) {
      const ts = aC(ss, Cs);
      if (FC(ts) || "open" === BC(ts)) return "";
      if (!ts.includes("\\")) return ts;
      const ks = function(ss) {
        return ss.replace(uC, ((ss, Cs, ts) => void 0 !== Cs ? String.fromCodePoint(Math.min(parseInt(Cs, 16), 1114111)) : null !== ts && void 0 !== ts ? ts : ""))
      }(ts);
      return aC(ks, Cs) !== ks || FC(ks) ? "" : ts
    }

    function cC(ss, Cs) {
      const ts = SC.test(ss) ? bC(ss, Cs) : ss;
      return ts.split("/* rr_split */").every((ss => "between" === BC(ss))) ? ts : ""
    }

    function KC(ss, Cs, ts) {
      if ("string" === typeof Cs) {
        const ks = ss.toLowerCase();
        if (XC.has(ks)) return null;
        if (MC.has(ks)) return function(ss, Cs) {
          return ss.split(",").every((ss => {
            const ts = ss.trim().split(/\s+/)[0];
            return void 0 === ts || "" === ts || GC(ts, Cs)
          }))
        }(Cs, ts) ? Cs : null;
        if (wC.has(ks)) {
          return Cs.split(";").every((ss => GC(ss, ts))) ? KC("", Cs, ts) : null
        }
        return TC.has(ks) ? GC(Cs, ts) ? Cs : null : "_csstext" === ks ? cC(Cs, ts) : SC.test(Cs) ? bC(Cs, ts) : Cs
      }
      if (Array.isArray(Cs)) return Cs.map((ss => KC("", ss, ts)));
      if (null !== Cs && "object" === typeof Cs) {
        const ks = "style" === ss.toLowerCase(),
          os = {};
        for (const [ss, Ps] of Object.entries(Cs)) os[ss] = KC(ks ? "" : ss, Ps, ts);
        const {
          id: Es
        } = os;
        if ("number" === typeof Es && ts.styleTextIds.has(Es))
          for (const ss of ["textContent", "value"]) {
            const Cs = os[ss];
            "string" === typeof Cs && (os[ss] = cC(Cs, ts))
          }
        return os
      }
      return Cs
    }

    function RC(ss, Cs) {
      const ts = (ss, ks) => {
        if (null === ss || "object" !== typeof ss) return;
        const os = ss;
        if (Cs(os, ks), Array.isArray(os.childNodes))
          for (const Cs of os.childNodes) ts(Cs, os.id)
      };
      for (const ks of ss) {
        const ss = ks.data;
        if (ks.type === Ks.e.FullSnapshot) ts(null === ss || void 0 === ss ? void 0 : ss.node, null);
        else if (ks.type === Ks.e.IncrementalSnapshot && Array.isArray(null === ss || void 0 === ss ? void 0 : ss.adds))
          for (const Cs of ss.adds) ts(null === Cs || void 0 === Cs ? void 0 : Cs.node, null === Cs || void 0 === Cs ? void 0 : Cs.parentId)
      }
    }

    function LC(ss) {
      const Cs = new Set,
        ts = [];
      RC(ss, ((ss, ks) => {
        let {
          id: os,
          tagName: Es
        } = ss;
        "number" === typeof os && ("string" === typeof Es && "style" === Es.toLowerCase() && Cs.add(os), ts.push({
          id: os,
          parentId: ks
        }))
      }));
      const ks = new Set;
      for (const {
          id: os,
          parentId: Es
        }
        of ts) "number" === typeof Es && Cs.has(Es) && ks.add(os);
      return ks
    }
    const gC = {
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
      UC = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      yC = "(min-width: 0px)",
      WC = "(not (min-width: 0px))",
      iC = /@media\b[^{;]*/gi,
      rC = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      ZC = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      QC = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function JC(ss) {
      const Cs = ss.attributes,
        ts = null === Cs || void 0 === Cs ? void 0 : Cs.rel,
        ks = null === Cs || void 0 === Cs ? void 0 : Cs.href;
      return "link" === ss.tagName && "string" === typeof ts && ts.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof ks ? ks : null
    }

    function IC(ss) {
      const Cs = new Map;
      RC(ss, (ss => {
        const ts = JC(ss);
        null !== ts && Cs.set(ss.id, ts)
      }));
      const ts = new Map;
      for (const os of ss) {
        const ss = os.data;
        if (os.type === Ks.e.IncrementalSnapshot && (null === ss || void 0 === ss ? void 0 : ss.source) === Ks.g.Mutation)
          for (const os of null !== (ks = ss.attributes) && void 0 !== ks ? ks : []) {
            var ks;
            const ss = os.attributes._cssText,
              Es = Cs.get(os.id);
            "string" !== typeof ss || void 0 === Es || ts.has(Es) || ts.set(Es, ss)
          }
      }
      return ts
    }

    function YC(ss, Cs, ts) {
      var ks;
      if ("string" === typeof ss) {
        if (!Cs) return ss;
        const ks = function(ss) {
          return ss.replace(ZC, "$1-webkit-mask-clip: $3; $2")
        }(ss);
        return null === ts.pointer ? ks : function(ss, Cs) {
          return ss.replace(iC, (ss => ss.replace(rC, ((ss, ts, ks) => {
            const os = ts.toLowerCase(),
              Es = gC[Cs][os];
            if (void 0 === ks) return "none" === Es ? WC : yC;
            const Ps = ks.toLowerCase();
            return UC[os].includes(Ps) ? Ps === Es ? yC : WC : ss
          }))))
        }(ks, ts.pointer)
      }
      if (Array.isArray(ss)) {
        let Cs = !1;
        const ks = ss.map((ss => {
          const ks = YC(ss, !1, ts);
          return Cs ||= ks !== ss, ks
        }));
        return Cs ? ks : ss
      }
      if (null === ss || "object" !== typeof ss) return ss;
      const os = function(ss, Cs) {
          const ts = ss.attributes,
            ks = JC(ss),
            os = null !== ks && void 0 === (null === ts || void 0 === ts ? void 0 : ts._cssText) ? Cs.sheets.get(ks) : void 0;
          return void 0 === os ? ss : {
            ...ss,
            attributes: {
              ...ts,
              _cssText: os
            }
          }
        }(ss, ts),
        {
          id: Es
        } = os,
        Ps = "number" === typeof Es && ts.styleTextIds.has(Es);
      let Os = null;
      for (const [zs, hs] of Object.entries(os)) {
        const ss = YC(hs, QC.has(zs) || Ps && ("textContent" === zs || "value" === zs), ts);
        ss !== hs && (Os ??= {
          ...os
        }, Os[zs] = ss)
      }
      return null !== (ks = Os) && void 0 !== ks ? ks : os
    }
    const dC = "brv-styles",
      eC = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      NC = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${eC.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class mC {
      static create(ss, Cs, ts, ks, os, Es, Ps, Os) {
        if (!Cs.some((ss => ss.type === Ks.e.FullSnapshot))) return null;
        const zs = function(ss, Cs) {
          const ts = {
            sheets: IC(ss),
            styleTextIds: LC(ss),
            pointer: Cs
          };
          return ss.map((ss => {
            if (ss.type !== Ks.e.FullSnapshot && ss.type !== Ks.e.IncrementalSnapshot) return ss;
            const Cs = YC(ss.data, !1, ts);
            return Cs === ss.data ? ss : {
              ...ss,
              data: Cs
            }
          }))
        }(function(ss, Cs) {
          const ts = {
            hosts: Cs,
            styleTextIds: LC(ss)
          };
          return ss.map((ss => ss.type === Ks.e.Meta ? ss : {
            ...ss,
            data: KC("data", ss.data, ts)
          }))
        }(Cs, Es), ts);
        return new mC(ss, zs, ks, os, Ps, Os)
      }
      constructor(ss, Cs, ts, ks, os, Es) {
        var Ps, Os, zs, hs;
        this.domClock = ts, this.canvasSelectors = ks, this.videoLayer = os, this.replayer = void 0, this.pausedAnimations = new HC, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (Ps = null === (Os = Cs[0]) || void 0 === Os ? void 0 : Os.timestamp) && void 0 !== Ps ? Ps : 0, this.lastDomMs = null !== (zs = null === (hs = Cs.at(-1)) || void 0 === hs ? void 0 : hs.timestamp) && void 0 !== zs ? zs : 0, this.replayer = new Ks.m(Cs, {
          root: ss,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: eC
        }), this.replayer.on("resize", (ss => {
          const {
            width: Cs,
            height: ts
          } = ss;
          Es({
            width: Cs,
            height: ts
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(ss, Cs) {
        const ts = this.domOffsetAt(ss);
        Cs ? this.replayer.play(ts) : this.replayer.pause(ts), this.lastDomCheckMs = performance.now()
      }
      update(ss, Cs, ts) {
        ts - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = ts, this.placeVideoOverCanvas()), Cs && ts - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = ts, this.checkDrift(ss))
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
        const Cs = this.domOffsetAt(ss);
        Cs >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - Cs) > 400 && this.replayer.play(Cs)
      }
      placeVideoOverCanvas() {
        const ss = this.replayer.iframe.contentDocument,
          Cs = null === ss ? null : function(ss, Cs) {
            for (const ts of Cs) {
              const Cs = ss.querySelector(ts);
              if (null !== Cs) return Cs
            }
            return null
          }(ss, this.canvasSelectors),
          ts = this.videoLayer.element;
        null !== Cs ? (ts.previousSibling !== Cs && Cs.after(ts), ts.style.display = "", ts.style.left = `${Cs.offsetLeft}px`, ts.style.top = `${Cs.offsetTop}px`, ts.style.width = `${Cs.offsetWidth}px`, ts.style.height = `${Cs.offsetHeight}px`) : ts.style.display = "none"
      }
    }
    const jC = {
      width: 1280,
      height: 720
    };
    class st {
      constructor(ss, Cs) {
        this.root = ss, this.onViewportChanged = Cs, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", ss.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(ss)
      }
      setViewport(ss) {
        var Cs;
        null === ss || ss.width <= 0 || ss.height <= 0 || ss.width === (null === (Cs = this.viewport) || void 0 === Cs ? void 0 : Cs.width) && ss.height === this.viewport.height || (this.viewport = ss, this.element.style.width = `${ss.width}px`, this.element.style.height = `${ss.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var ss;
        const Cs = null !== (ss = this.viewport) && void 0 !== ss ? ss : jC,
          ts = this.root.getBoundingClientRect(),
          ks = Math.min(ts.width / Cs.width, ts.height / Cs.height),
          os = (ts.width - Cs.width * ks) / 2,
          Es = (ts.height - Cs.height * ks) / 2;
        this.element.style.transform = `translate(${os}px, ${Es}px) scale(${ks})`
      }
    }
    class Ct {
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oC;
        this.urls = void 0, this.urls = new PC(ss, "video URLs", Cs, ts)
      }
      reset(ss) {
        this.urls.reset(ss.flatMap((ss => {
          var Cs;
          return null !== (Cs = function(ss) {
            return "url" in ss ? null === ss.url ? null : {
              sequence: ss.sequence,
              url: ss.url
            } : void 0 === ss.partUrls ? null : {
              sequence: ss.sequence,
              partUrls: ss.partUrls
            }
          }(ss)) && void 0 !== Cs ? Cs : []
        })))
      }
      get(ss) {
        return this.urls.get(ss)
      }
      update(ss, Cs, ts) {
        this.urls.request(function(ss, Cs, ts, ks) {
          return ss.filter((ss => ss.endMs > Cs && ss.startMs < Cs + ts && ks(ss.sequence))).map((ss => ss.sequence))
        }(ss, Cs, 12e4 * Math.max(1, ts), (ss => this.urls.needs(ss))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function tt(ss, Cs, ts) {
      const ks = [];
      let os = ss.length,
        Es = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, ss.length)
      }, (() => (async () => {
        for (; Es < os;) {
          const Os = Es++;
          try {
            ks[Os] = await Cs(ss[Os], ts)
          } catch (Ps) {
            if (ts.aborted) throw Ps;
            console.warn(`Replay video part ${Os} failed to load; playing the parts before it.`, Ps), os = Math.min(os, Os)
          }
        }
      })()))), ks.slice(0, os)
    }

    function kt(ss) {
      const Cs = [];
      let ts = 0;
      for (const ps of ss) Cs.push(ts), ts += ps.byteLength;
      let ks = 0;
      const os = ts => {
          for (; Cs[ks] > ts;) ks--;
          for (; ks + 1 < Cs.length && Cs[ks + 1] <= ts;) ks++;
          return ss[ks][ts - Cs[ks]]
        },
        Es = ss => os(ss) * 2 ** 24 + 65536 * os(ss + 1) + 256 * os(ss + 2) + os(ss + 3);
      let Ps = 0,
        Os = !1,
        zs = !1,
        hs = 0;
      for (; Ps + 8 <= ts;) {
        const ss = String.fromCharCode(os(Ps + 4), os(Ps + 5), os(Ps + 6), os(Ps + 7));
        let Cs = Es(Ps);
        if (1 === Cs) {
          if (Ps + 16 > ts) break;
          Cs = Es(Ps + 8) * 2 ** 32 + Es(Ps + 12)
        } else 0 === Cs && (Cs = ts - Ps);
        if (Cs < 8 || Ps + Cs > ts) break;
        Ps += Cs, "moov" === ss ? Os = !0 : "moof" === ss ? zs = !0 : "mdat" === ss && zs ? (zs = !1, hs = Ps) : !zs && hs > 0 && (hs = Ps)
      }
      return Os && hs > 0 ? hs : null
    }
    async function ot(ss, Cs) {
      const ts = await fetch(ss, {
        signal: Cs
      });
      if (!ts.ok) throw new Error(`HTTP ${ts.status}`);
      return ts.arrayBuffer()
    }
    class Et {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ot,
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = ss, this.capacity = Cs, this.blobs = new Map
      }
      get(ss, Cs) {
        const ts = Pt(ss, Cs),
          ks = this.blobs.get(ts);
        return void 0 === ks ? null : (this.remember(ts, ks), ks)
      }
      async load(ss, Cs, ts) {
        const ks = await tt(Cs, this.fetchPart, ts),
          os = function(ss) {
            const Cs = ss.map((ss => new Uint8Array(ss))),
              ts = kt(Cs);
            return null === ts ? null : new Blob(function(ss, Cs) {
              const ts = [];
              let ks = Cs;
              for (const os of ss) {
                if (ks <= 0) break;
                ts.push(os.byteLength <= ks ? os : os.subarray(0, ks)), ks -= os.byteLength
              }
              return ts
            }(Cs, ts), {
              type: "video/mp4"
            })
          }(ks);
        return null !== os && ks.length === Cs.length && this.remember(Pt(ss, Cs.length), os), os
      }
      remember(ss, Cs) {
        this.blobs.delete(ss), this.blobs.set(ss, Cs), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function Pt(ss, Cs) {
      return `${ss}/${Cs}`
    }

    function Ot(ss) {
      const Cs = function(ss) {
        return ss.map(((Cs, ts) => {
          const ks = ss[ts + 1];
          return void 0 === ks ? Cs.endMs : Math.min(Cs.endMs, ks.startMs)
        }))
      }(ss);
      return ss.map(((ss, ts) => ({
        ...ss,
        endMs: Cs[ts]
      }))).filter((ss => ss.endMs > ss.startMs))
    }

    function zt(ss, Cs) {
      let ts = 0,
        ks = ss.length - 1;
      for (; ts <= ks;) {
        const os = ts + ks >> 1,
          Es = ss[os];
        if (Cs < Es.startMs) ks = os - 1;
        else {
          if (!(Cs >= Es.endMs)) return Es;
          ts = os + 1
        }
      }
      return null
    }

    function ht(ss, Cs) {
      return (Cs - ss.startMs) / 1e3
    }

    function pt(ss) {
      return Math.max(.4, .1 * ss)
    }

    function xt(ss) {
      return Math.max(.0625, Math.min(16, ss))
    }
    class Dt {
      constructor(ss, Cs, ts, ks, os, Es, Ps) {
        this.still = Cs, this.clock = ts, this.frameDurationS = ks, this.wallNowMs = os, this.onLoadFailed = Ps, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new Et, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = Ot(ss), this.segmentUrls = new Ct(Es), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(ss) {
        var Cs, ts;
        const ks = null !== (Cs = null !== (ts = zt(this.segments, ss)) && void 0 !== ts ? ts : this.segments.find((Cs => Cs.startMs > ss))) && void 0 !== Cs ? Cs : this.segments.at(-1);
        return void 0 === ks ? null : {
          width: ks.width,
          height: ks.height
        }
      }
      failedAt(ss) {
        const Cs = zt(this.segments, ss);
        return null !== Cs && this.failed.has(Cs.sequence)
      }
      replaceSegments(ss, Cs) {
        for (const ts of this.slots.values()) this.release(ts);
        this.slots.clear(), this.failed.clear(), this.segments = Ot(ss), this.segmentUrls.reset(this.segments), this.still = Cs
      }
      update(ss) {
        var Cs, ts;
        this.segmentUrls.update(this.segments, ss, this.clock.speed);
        const ks = zt(this.segments, ss),
          os = function(ss, Cs) {
            const ts = ss.find((ss => ss.startMs > Cs));
            return void 0 === ts ? null : ts.startMs - Cs <= ("parts" in ts ? 15e3 : 8e3) ? ts : null
          }(this.segments, ss);
        this.evictExcept([ks, os, null !== (Cs = null === (ts = this.shown) || void 0 === ts ? void 0 : ts.segment) && void 0 !== Cs ? Cs : null]), null !== os && this.getSlot(os), this.showStill(null === ks ? function(ss, Cs, ts) {
          if (null === Cs) return null;
          const ks = ss.at(-1);
          return void 0 === ks ? ts >= Cs.atMs - 1e4 ? Cs : null : ts >= ks.endMs && Math.abs(Cs.atMs - ks.endMs) <= 1e4 ? Cs : null
        }(this.segments, this.still, ss) : null);
        const Es = null === ks ? null : this.getSlot(ks);
        if (null !== Es) {
          this.sync(Es, ht(Es.segment, ss)), Es.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !Es.video.seeking && this.show(Es);
          for (const ss of this.slots.values()) ss === Es || ss.video.paused || ss.video.pause()
        } else {
          null === ks && this.show(null);
          for (const ss of this.slots.values()) ss.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: ss,
          sumAbsDriftMs: Cs,
          maxAbsDriftMs: ts,
          withinOneFrame: ks,
          seeks: os
        } = this.stats;
        return {
          frames: ss,
          meanAbsDriftMs: 0 === ss ? 0 : Cs / ss,
          maxAbsDriftMs: ts,
          withinOneFrame: 0 === ss ? 1 : ks / ss,
          seeks: os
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
      sync(ss, Cs) {
        const {
          video: ts
        } = ss;
        if (ts.seeking) return;
        const {
          playing: ks,
          speed: os
        } = this.clock, Es = ks && os < 16, Ps = function(ss) {
          let {
            targetS: Cs,
            currentS: ts,
            playing: ks,
            speed: os,
            frameDurationS: Es
          } = ss;
          const Ps = ts - Cs;
          if (!ks) return Math.abs(Ps) > Es / 2 ? {
            kind: "seek",
            mediaTimeS: Cs
          } : {
            kind: "none"
          };
          if (Math.abs(Ps) > pt(os)) return {
            kind: "seek",
            mediaTimeS: Cs
          };
          if (Math.abs(Ps) < Es / 4) return {
            kind: "rate",
            playbackRate: xt(os)
          };
          const Os = os - Ps / .5;
          return {
            kind: "rate",
            playbackRate: xt(Math.max(.5 * os, Math.min(1.5 * os, Os)))
          }
        }({
          targetS: Cs,
          currentS: ts.currentTime,
          playing: Es,
          speed: os,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === Ps.kind) {
          const Cs = this.seekLatencyS * os,
            Os = ks ? Es ? Math.min(Cs, pt(os) / 2) : Cs : 0;
          ss.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, Es && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), ts.currentTime = Math.max(0, Ps.mediaTimeS + Os)
        } else "rate" === Ps.kind && Math.abs(ts.playbackRate - Ps.playbackRate) > .001 && (ts.playbackRate = Ps.playbackRate);
        Es && ts.paused && ts.currentTime < ts.duration ? (ts.playbackRate = xt(os), ts.play().catch((ss => {
          console.warn("Replay video refused to play.", ss)
        }))) : Es || ts.paused || ts.pause()
      }
      getSlot(ss) {
        const Cs = this.slots.get(ss.sequence);
        if (void 0 !== Cs) return Cs;
        const ts = "parts" in ss ? this.blobs.get(ss.sequence, ss.parts) : null,
          ks = null === ts ? this.segmentUrls.get(ss.sequence) : null;
        if ("pending" === ks) return null;
        if ("failed" === ks) return this.failed.has(ss.sequence) || (console.error(`Replay video segment ${ss.sequence} has no URLs to load.`), this.markFailed(ss)), null;
        const os = document.createElement("video");
        os.className = "brv-video", os.muted = !0, os.playsInline = !0, os.preload = "auto", os.disablePictureInPicture = !0;
        const Es = {
          segment: ss,
          video: os,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== ts ? this.playBlob(Es, ts) : null !== ks && ("url" in ks ? os.src = ks.url : this.loadParts(Es, ks.partUrls)), os.addEventListener("seeked", (() => {
          if (null !== Es.seekStartedWallMs) {
            const ss = (this.wallNowMs() - Es.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, ss), Es.seekStartedWallMs = null
          }
        })), os.addEventListener("loadeddata", (() => {
          this.slots.get(ss.sequence) === Es && this.failed.delete(ss.sequence)
        })), os.addEventListener("error", (() => {
          this.slots.get(ss.sequence) === Es && (console.error(`Replay video segment ${ss.sequence} failed to load.`, os.error), this.markFailed(ss))
        })), this.watchFrames(Es), this.element.appendChild(os), this.slots.set(ss.sequence, Es), Es
      }
      loadParts(ss, Cs) {
        this.blobs.load(ss.segment.sequence, Cs, ss.abort.signal).then((Cs => {
          if (this.slots.get(ss.segment.sequence) === ss) return null === Cs ? (console.error(`Replay video segment ${ss.segment.sequence} has no playable parts.`), void this.markFailed(ss.segment)) : void this.playBlob(ss, Cs)
        }), (Cs => {
          this.slots.get(ss.segment.sequence) === ss && (console.error(`Replay video segment ${ss.segment.sequence} failed to load.`, Cs), this.markFailed(ss.segment))
        }))
      }
      playBlob(ss, Cs) {
        ss.objectUrl = URL.createObjectURL(Cs), ss.video.src = ss.objectUrl
      }
      markFailed(ss) {
        this.failed.add(ss.sequence), this.onLoadFailed()
      }
      showStill(ss) {
        const Cs = null !== ss && ss.url !== this.failedStillUrl ? ss : null;
        null !== Cs && this.stillImage.getAttribute("src") !== Cs.url && (this.stillImage.src = Cs.url);
        const ts = null !== Cs && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        ts !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", ts), this.stillShown = ts)
      }
      show(ss) {
        var Cs;
        this.shown !== ss && (null === (Cs = this.shown) || void 0 === Cs || Cs.video.classList.remove("brv-video-shown"), null === ss || void 0 === ss || ss.video.classList.add("brv-video-shown"), this.shown = ss)
      }
      evictExcept(ss) {
        for (const [Cs, ts] of this.slots) ss.includes(ts.segment) || (this.release(ts), this.slots.delete(Cs))
      }
      release(ss) {
        this.shown === ss && (this.shown = null), ss.abort.abort(), ss.video.pause(), ss.video.removeAttribute("src"), ss.video.load(), ss.video.remove(), null !== ss.objectUrl && URL.revokeObjectURL(ss.objectUrl)
      }
      watchFrames(ss) {
        const {
          video: Cs
        } = ss;
        if ("function" !== typeof Cs.requestVideoFrameCallback) return;
        const ts = (ks, os) => {
          if (!this.slots.has(ss.segment.sequence)) return;
          const Es = Cs.ownerDocument.defaultView,
            Ps = null === Es ? 0 : Es.performance.timeOrigin - performance.timeOrigin,
            Os = ht(ss.segment, this.clock.timeAtWall(os.expectedDisplayTime + Ps)),
            zs = this.lastPresented,
            hs = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== zs && zs.slot === ss && hs && this.clock.playing && os.mediaTime > zs.mediaTimeS) {
            const ss = Math.abs(function(ss, Cs, ts) {
              return ts < ss ? 1e3 * (ts - ss) : 1e3 * Math.max(0, ts - Cs)
            }(zs.mediaTimeS, os.mediaTime, zs.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += ss, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, ss), ss <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: ss,
            mediaTimeS: os.mediaTime,
            clockMediaTimeS: Os
          }, Cs.requestVideoFrameCallback(ts)
        };
        Cs.requestVideoFrameCallback(ts)
      }
    }
    const qt = 1 / 30,
      ft = ["#noa-canvas", "#noa-container"];
    class Ht {
      constructor(ss, Cs) {
        var ts, ks, os, Es, Ps, Os, zs, hs;
        let ps = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.kD = () => {
          this.frame = requestAnimationFrame(this.kD);
          const ss = performance.now();
          this.applySkips();
          const Cs = this.clock.timeMs();
          this.annotations.update(Cs, this.clock.speed), this.videoLayer.update(Cs), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(Cs)) : this.domLayer.update(Cs, this.clock.playing, ss);
          const ts = this.getState();
          (null === this.lastState || function(ss, Cs) {
            return Object.keys(ss).some((ts => "positionMs" === ts ? Math.floor(ss.positionMs / 1e3) !== Math.floor(Cs.positionMs / 1e3) : ss[ts] !== Cs[ts]))
          }(ts, this.lastState)) && this.emitState(ts)
        };
        const xs = () => performance.now();
        this.lowFps = null !== (ts = ps.lowFps) && void 0 !== ts ? ts : 25;
        const Ds = new is(Cs.domEvents);
        this.timeline = new Ls(Cs.windows.length > 0 ? Cs.windows : [Us(Cs, Ds)]), this.chapters = [...Cs.chapters].sort(((ss, Cs) => ss.startMs - Cs.startMs)), this.annotations = new qC(Cs, Ds, this.timeline, {
          inactivityThresholdMs: null !== (ks = ps.inactivityThresholdMs) && void 0 !== ks ? ks : 1e4,
          loadTelemetryChunk: null !== (os = ps.loadTelemetryChunk) && void 0 !== os ? os : null,
          telemetryUrls: null !== (Es = ps.telemetryUrls) && void 0 !== Es ? Es : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new EC(null !== (Ps = ps.refreshUrls) && void 0 !== Ps ? Ps : null, (ss => {
          this.videoLayer.replaceSegments(gs(ss.videoSegments), ss.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(ss.telemetryChunks)
        })), this.clock = new ys(this.timeline.startMs, xs), this.stage = new st(ss, (() => {
          var ss;
          null === (ss = this.domLayer) || void 0 === ss || ss.invalidateCanvasRect()
        })), this.videoLayer = new Dt(gs(Cs.videoSegments), Cs.still, this.clock, qt, xs, null !== (Os = ps.segmentUrls) && void 0 !== Os ? Os : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = mC.create(this.stage.element, Cs.domEvents, Cs.recordedPointer, Ds, null !== (zs = ps.canvasSelectors) && void 0 !== zs ? zs : ft, null !== (hs = ps.resourceHosts) && void 0 !== hs ? hs : [], this.videoLayer, (ss => {
          this.stage.setViewport(ss)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.kD()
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
        this.clock.pause(), this.seekBy(ss * qt * 1e3)
      }
      setSpeed(ss) {
        var Cs;
        this.clock.setSpeed(ss), null === (Cs = this.domLayer) || void 0 === Cs || Cs.setSpeed(ss), this.emit()
      }
      setSkipInactive(ss) {
        this.skipInactive = ss, this.emit()
      }
      goToChapter(ss) {
        const Cs = this.clock.timeMs(),
          ts = 1 === ss ? this.chapters.find((ss => ss.startMs > Cs + 500)) : this.chapters.findLast((ss => ss.startMs < Cs - 2e3));
        void 0 !== ts && this.seekToTime(ts.startMs)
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
        const Cs = this.clock.timeMs(),
          ts = this.timeline.nextPlayableTime(Cs);
        if (null === ts) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const ks = this.skipInactive ? this.annotations.inactiveRanges.find((ss => ts >= ss.startMs && ts < ss.endMs - 500)) : void 0,
          os = null !== (ss = null === ks || void 0 === ks ? void 0 : ks.endMs) && void 0 !== ss ? ss : ts;
        os !== Cs && this.seekToTime(os)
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
        for (const Cs of this.listeners) Cs(ss)
      }
    }
    const Tt = 2500,
      Mt = 5;

    function wt(ss) {
      let {
        label: Cs,
        hO: ts,
        wide: ks = !1
      } = ss;
      return (0, Ts.jsx)("span", {
        className: `brv-key${ts?" brv-key-held":""}${ks?" brv-key-wide":""}`,
        children: Cs
      })
    }
    const Xt = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function At(ss) {
      const [Cs, ts] = (0, ks.useState)({
        bits: 0,
        presses: []
      });
      return (0, ks.useEffect)((() => {
        let Cs = 0,
          ks = "";
        const os = () => {
          Cs = requestAnimationFrame(os);
          const Es = ss.timeline.toTime(ss.getPositionMs()),
            {
              actions: Ps,
              keys: Os
            } = ss.input,
            Ds = function(ss, Cs) {
              const ts = hs(ss, Cs);
              return ts < 0 ? 0 : ss[ts].bits
            }(Ps, Es),
            qs = function(ss, Cs, ts, ks) {
              const os = Math.floor(Cs / ts) * ts,
                Es = new Map;
              for (let Ps = hs(ss, os + ts); Ps >= 0 && ss[Ps].atMs >= os; Ps--) {
                const Cs = ss[Ps];
                if (!Cs.down || !Cs.inPlay || Cs.atMs === os + ts) continue;
                const ks = {
                    code: Cs.code,
                    unbound: zs(Cs)
                  },
                  Os = ps(ks),
                  hs = Es.get(Os);
                void 0 === hs ? Es.set(Os, {
                  key: ks,
                  presses: 1
                }) : hs.presses++
              }
              return [...Es].sort(((ss, Cs) => xs([ss[0], ss[1].presses], [Cs[0], Cs[1].presses]))).slice(0, ks).map((ss => {
                let [, {
                  key: Cs
                }] = ss;
                return Cs
              }))
            }(Os, Es, Tt, Mt),
            fs = `${Ds};${qs.map((ss=>ps(ss))).join(",")}`;
          fs !== ks && (ks = fs, ts({
            bits: Ds,
            presses: qs
          }))
        };
        return os(), () => {
          cancelAnimationFrame(Cs)
        }
      }), [ss]), Cs
    }

    function St(ss) {
      let {
        controller: Cs,
        labels: ts
      } = ss;
      const {
        bits: ks,
        presses: os
      } = At(Cs), Es = ss => function(ss, Cs) {
        return 0 !== (ss & 1 << Ps.indexOf(Cs))
      }(ks, ss);
      return (0, Ts.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, Ts.jsx)("div", {
          className: "brv-input-slot",
          children: os.map((ss => {
            const Cs = qs(ss.code);
            return (0, Ts.jsx)("span", {
              className: ss.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: ss.unbound ? ts.unboundKey(Cs) : Cs
            }, ps(ss))
          }))
        }), (0, Ts.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, Ts.jsxs)("div", {
            className: "brv-keys",
            children: [(0, Ts.jsx)("div", {
              className: "brv-keys-row",
              children: (0, Ts.jsx)(wt, {
                label: "W",
                hO: Es("forward")
              })
            }), (0, Ts.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, Ts.jsx)(wt, {
                label: "A",
                hO: Es("left")
              }), (0, Ts.jsx)(wt, {
                label: "S",
                hO: Es("backward")
              }), (0, Ts.jsx)(wt, {
                label: "D",
                hO: Es("right")
              })]
            }), (0, Ts.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, Ts.jsx)(wt, {
                label: "Shift",
                hO: Es("sprint")
              }), (0, Ts.jsx)(wt, {
                label: "Ctrl",
                hO: Es("crouch")
              }), (0, Ts.jsx)(wt, {
                label: "Space",
                hO: Es("jump"),
                wide: !0
              })]
            })]
          }), (0, Ts.jsx)("div", {
            className: "brv-mouse",
            children: Xt.map((ss => {
              let {
                action: Cs,
                className: ts
              } = ss;
              return (0, Ts.jsx)("span", {
                className: `${ts}${Es(Cs)?" brv-key-held":""}`
              }, Cs)
            }))
          })]
        })]
      })
    }
    const ut = {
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

    function nt(ss) {
      let {
        path: Cs
      } = ss;
      return (0, Ts.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, Ts.jsx)("path", {
          d: Cs
        })
      })
    }
    const vt = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function lt(ss) {
      let {
        label: Cs,
        onClick: ts,
        children: ks
      } = ss;
      return (0, Ts.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: Cs,
        "aria-label": Cs,
        onClick: ts,
        children: ks
      })
    }

    function Vt(ss) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === ss ? document.exitFullscreen() : ss.requestFullscreen()).catch((ss => {
        console.warn("Couldn't toggle fullscreen.", ss)
      }))
    }

    function Gt(ss) {
      let {
        data: Cs,
        className: ts,
        autoPlay: os = !1,
        options: Es,
        labels: Ps = ut,
        onController: Os
      } = ss;
      const zs = (0, ks.useRef)(null),
        hs = (0, ks.useRef)(null),
        ps = (0, ks.useRef)(Es);
      ps.current = Es;
      const xs = (0, ks.useRef)(os);
      xs.current = os;
      const Ds = (0, ks.useRef)(Os);
      Ds.current = Os;
      const [qs, fs] = (0, ks.useState)(null), [Hs, Ms] = (0, ks.useState)(null), [Xs, As] = (0, ks.useState)(!0), Ss = () => {
        As((ss => !ss))
      };
      (0, ks.useEffect)((() => {
        var ss;
        ! function(ss) {
          if (null !== ss.getElementById(dC)) return;
          const Cs = ss.createElement("style");
          Cs.id = dC, Cs.textContent = NC, ss.head.appendChild(Cs)
        }(document);
        const ts = new Ht(zs.current, Cs, ps.current),
          ks = ts.subscribe(Ms);
        return fs(ts), null === (ss = Ds.current) || void 0 === ss || ss.call(Ds, ts), xs.current && ts.play(), hs.current.focus({
          preventScroll: !0
        }), () => {
          var ss;
          ks(), ts.destroy(), null === (ss = Ds.current) || void 0 === ss || ss.call(Ds, null)
        }
      }), [Cs]);
      const ns = null !== qs && qs.input.inputRecorded,
        vs = null === qs || null === Hs ? void 0 : qs.chapters.findLast((ss => qs.timeline.toPosition(ss.startMs) <= Hs.positionMs));
      return (0, Ts.jsxs)("div", {
        ref: hs,
        className: void 0 === ts ? "brv-player" : `brv-player ${ts}`,
        tabIndex: 0,
        onKeyDown: ss => {
          if (ss.target instanceof HTMLSelectElement) return;
          if (" " === ss.key && ss.target !== ss.currentTarget && ss.target instanceof HTMLButtonElement) return;
          const Cs = function(ss) {
            let {
              key: Cs,
              shiftKey: ts,
              ctrlKey: ks,
              metaKey: os,
              altKey: Es
            } = ss;
            if (ks || os || Es) return null;
            const Ps = Number(Cs) - 1;
            if (/^[1-9]$/.test(Cs) && Ps < cs.length) return {
              type: "setSpeed",
              speed: cs[Ps]
            };
            switch (Cs.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: ts ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: ts ? 1e3 : 5e3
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
                  type: "chapter", direction: ts ? -1 : 1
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
          null !== Cs && null !== qs && null !== Hs && (ss.preventDefault(), function(ss, Cs, ts, ks) {
            switch (Cs.type) {
              case "togglePlay":
                ss.togglePlay();
                break;
              case "seekBy":
                ss.seekBy(Cs.deltaMs);
                break;
              case "stepFrame":
                ss.stepFrame(Cs.direction);
                break;
              case "setSpeed":
                ss.setSpeed(Cs.speed);
                break;
              case "chapter":
                ss.goToChapter(Cs.direction);
                break;
              case "toggleSkipInactive":
                ss.setSkipInactive(!ts.skipInactive);
                break;
              case "toggleFullscreen":
                Vt(ks.root);
                break;
              case "toggleKeys":
                ks.toggleKeys()
            }
          }(qs, Cs, Hs, {
            root: ss.currentTarget,
            toggleKeys: Ss
          }))
        },
        children: [(0, Ts.jsxs)("div", {
          ref: zs,
          className: "brv-viewport",
          onClick: () => {
            null === qs || void 0 === qs || qs.togglePlay()
          },
          children: [null !== Hs && null !== Hs.notice && (0, Ts.jsx)("div", {
            className: "brv-overlay",
            children: Ps[Hs.notice]
          }), null !== qs && Xs && ns && (0, Ts.jsx)(St, {
            controller: qs,
            labels: Ps
          })]
        }), null !== qs && null !== Hs && (0, Ts.jsxs)(Ts.Fragment, {
          children: [(0, Ts.jsx)(us, {
            controller: qs,
            frames: qs.frames,
            input: qs.input,
            markers: qs.markers,
            inactiveRanges: qs.inactiveRanges,
            videoGaps: qs.videoGaps,
            labels: Ps
          }), qs.chapters.length > 1 && (0, Ts.jsx)("div", {
            className: "brv-chapters",
            children: qs.chapters.map((ss => (0, Ts.jsxs)("button", {
              type: "button",
              className: ss === vs ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                qs.seekToPosition(qs.timeline.toPosition(ss.startMs))
              },
              children: [ss.label, " \xb7 ", ws(ss.endMs - ss.startMs)]
            }, ss.startMs)))
          }), (0, Ts.jsxs)("div", {
            className: "brv-controls",
            children: [(0, Ts.jsx)(lt, {
              label: Hs.playing ? Ps.pause : Ps.play,
              onClick: () => {
                qs.togglePlay()
              },
              children: (0, Ts.jsx)(nt, {
                path: Hs.playing ? vt.pause : vt.play
              })
            }), (0, Ts.jsxs)("span", {
              className: "brv-time",
              children: [ws(Hs.positionMs), " / ", ws(Hs.durationMs)]
            }), (0, Ts.jsx)("select", {
              className: "brv-speed",
              value: Hs.speed,
              title: `${Ps.speed} (1-${cs.length})`,
              "aria-label": Ps.speed,
              onChange: ss => {
                qs.setSpeed(Number(ss.target.value))
              },
              children: cs.map((ss => (0, Ts.jsxs)("option", {
                value: ss,
                children: [ss, "x"]
              }, ss)))
            }), (0, Ts.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": Hs.skipInactive,
              title: `${Ps.skipInactive} (S)`,
              onClick: () => {
                qs.setSkipInactive(!Hs.skipInactive)
              },
              children: [(0, Ts.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), Ps.skipInactive]
            }), ns && (0, Ts.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": Xs,
              title: `${Ps.keys} (I)`,
              onClick: Ss,
              children: [(0, Ts.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), Ps.keys]
            }), document.fullscreenEnabled && (0, Ts.jsx)(lt, {
              label: Ps.fullscreen,
              onClick: () => {
                Vt(hs.current)
              },
              children: (0, Ts.jsx)(nt, {
                path: vt.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var Ft = ts(6937);
    const Bt = ["bloxd.io", window.location.hostname];

    function bt(ss) {
      let {
        gameAnalyticsId: Cs,
        recordingId: ts,
        userContext: os,
        autoPlay: Es
      } = ss;
      const {
        t: Ps
      } = (0, vs.F)(), [Os, zs] = (0, ks.useState)({
        status: "loading"
      }), [hs, ps] = (0, ks.useState)(0), xs = (0, ks.useMemo)((() => function(ss) {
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
          fps: Cs => ss("studio:replayFps", {
            fps: Cs
          }),
          keys: ss("studio:replayKeys"),
          unboundKey: Cs => ss("studio:replayUnboundKey", {
            key: Cs
          }),
          unboundKeys: Cs => ss("studio:replayUnboundKeys", {
            keys: Cs
          })
        }
      }(Ps)), [Ps]), Ds = (0, ks.useMemo)((() => ({
        resourceHosts: Bt,
        loadTelemetryChunk: Fs.A,
        refreshUrls: async () => (0, Fs.t)(await Ft.b.getReplay(os, Cs, ts)),
        segmentUrls: {
          load: async ss => (await Ft.b.getReplaySegmentUrls(os, Cs, ts, ss, [])).videoSegments,
          maxSequences: bs.e
        },
        telemetryUrls: {
          load: async ss => (await Ft.b.getReplaySegmentUrls(os, Cs, ts, [], ss)).telemetrySegments,
          maxSequences: bs.h
        }
      })), [Cs, ts]);
      return (0, ks.useEffect)((() => {
        let ss = !1;
        return zs({
          status: "loading"
        }), (0, Fs.B)({
          getReplay: () => Ft.b.getReplay(os, Cs, ts),
          loadDomEvents: Fs.w,
          onPreparing: () => {
            zs({
              status: "preparing"
            })
          },
          wait: ss => new Promise((Cs => {
            setTimeout(Cs, ss)
          })),
          isCancelled: () => ss
        }).then((Cs => {
          if (!ss && null !== Cs) {
            const ss = (0, Fs.v)(Cs.replay, Cs.domEvents, (ss => Ps("studio:replayVisit", {
              number: ss
            })));
            zs({
              status: "loaded",
              value: ss
            })
          }
        })).catch((Cs => {
          console.error("Failed to load studio replay", Cs), ss || zs({
            status: "error",
            message: (0, Fs.l)(Cs, Ps("studio:replayLoadFailed"))
          })
        })), () => {
          ss = !0
        }
      }), [Cs, ts, hs]), "loading" === Os.status ? (0, Ts.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, Ts.jsx)(Vs.b, {})
      }) : "preparing" === Os.status ? (0, Ts.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, Ts.jsx)(Vs.b, {}), Ps("studio:replayPreparing")]
      }) : "error" === Os.status ? (0, Ts.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [Os.message, (0, Ts.jsx)(Gs.P, {
          onClick: () => {
            ps((ss => ss + 1))
          },
          children: Ps("general:tryAgain")
        })]
      }) : (0, Ts.jsx)(Gt, {
        className: "StudioReplayPlayer",
        data: Os.value,
        labels: xs,
        options: Ds,
        autoPlay: Es || hs > 0
      })
    }

    function ct(ss) {
      let {
        onPlay: Cs
      } = ss;
      const {
        t: ts
      } = (0, vs.F)();
      return (0, Ts.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": ts("general:play"),
        onClick: Cs,
        children: (0, Ts.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, Ts.jsx)(as.c, {
            name: "play"
          })
        })
      })
    }
    const Kt = Fs.I.replay,
      Rt = Fs.I.filters,
      Lt = Fs.I.endedAt,
      gt = {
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
      Ut = {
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

    function yt(ss) {
      let {
        item: Cs,
        selected: ts,
        onSelect: ks
      } = ss;
      const {
        t: os
      } = (0, vs.F)(), Ps = (0, Fs.p)(Cs);
      return (0, Ts.jsxs)("button", {
        type: "button",
        className: Es()("StudioReplayListItem", {
          StudioReplayListItemSelected: ts
        }),
        onClick: ks,
        children: [(0, Ts.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, Ts.jsx)("span", {
            children: (0, Fs.k)(Cs.startedAtMs)
          }), (0, Ts.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: ws(Cs.inGameDurationMs)
          })]
        }), Ps.length > 0 && (0, Ts.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: Ps.map((ss => (0, Ts.jsx)("span", {
            className: Es()("StudioReplayTag", `StudioReplayTag-${ss}`),
            children: os(Ut[ss])
          }, ss)))
        })]
      })
    }

    function Wt(ss) {
      let {
        gameAnalyticsId: Cs,
        userContext: ts,
        availability: ks
      } = ss;
      const {
        t: os
      } = (0, vs.F)();
      return "on" === ks ? (0, Ts.jsx)(it, {
        gameAnalyticsId: Cs,
        userContext: ts
      }) : "failed" === ks ? (0, Ts.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Ts.jsx)(as.c, {
          name: "face-dizzy"
        }), os("studio:replaysStartFailed"), (0, Ts.jsx)(Gs.P, {
          onClick: () => {
            ns.b.startNow()
          },
          children: os("general:tryAgain")
        })]
      }) : (0, Ts.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, Ts.jsx)(Vs.b, {})
      })
    }

    function it(ss) {
      var Cs, ts;
      let {
        gameAnalyticsId: os,
        userContext: Ps
      } = ss;
      const {
        t: Os
      } = (0, vs.F)(), zs = function(ss, Cs) {
        const {
          t: ts
        } = (0, vs.F)(), [os, Es] = (0, ks.useState)({
          status: "loading"
        });
        return (0, ks.useEffect)((() => {
          let ks = !1;
          return Es({
            status: "loading"
          }), Ft.b.listReplays(Cs, ss).then((ss => {
            ks || Es({
              status: "loaded",
              value: ss
            })
          })).catch((ss => {
            console.error("Failed to list studio replays", ss), ks || Es({
              status: "error",
              message: (0, Fs.l)(ss, ts("studio:replaysLoadFailed"))
            })
          })), () => {
            ks = !0
          }
        }), [ss]), os
      }(os, Ps), [hs, ps] = (0, ls.m)(), xs = (0, Fs.G)(hs.get(Rt)), Ds = (0, Fs.D)(hs.get(Lt)), qs = hs.get(Kt), fs = "loaded" === zs.status ? (0, Fs.c)(zs.value.recordings, xs, Ds) : [], Hs = "loaded" === zs.status ? (0, Fs.L)(zs.value.recordings, fs, qs) : [], Ms = null !== (Cs = null !== qs && void 0 !== qs ? qs : null === (ts = Hs[0]) || void 0 === ts ? void 0 : ts.recordingId) && void 0 !== Cs ? Cs : null, [ws, Xs] = (0, ks.useState)(qs), [As, Ss] = (0, ks.useState)(!1), us = (0, ks.useRef)(null), ns = (0, ks.useRef)(null !== qs), bs = (0, ks.useRef)(null);

      function cs(ss) {
        ss === ws && ss === Ms || (bs.current = null, ns.current = !0, Ss(!0), Xs(ss), ps((Cs => {
          (0, ls.g)(Cs, Kt, ss)
        }), {
          push: !0
        }))
      }

      function Ks(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        Ms !== ws && (bs.current = Ms), ps((ts => {
          (0, ls.g)(ts, Kt, Ms), (0, ls.g)(ts, Rt, (0, Fs.g)(ss)), Cs && (0, ls.g)(ts, Lt, null)
        }))
      }
      if ((0, ks.useEffect)((() => {
          null !== qs && qs !== bs.current && Xs(qs)
        }), [qs]), (0, ks.useEffect)((() => {
          ns.current && null !== us.current && (ns.current = !1, us.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [ws, zs.status]), "loading" === zs.status) return (0, Ts.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, Ts.jsx)(Vs.b, {})
      });
      if ("error" === zs.status) return (0, Ts.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Ts.jsx)(as.c, {
          name: "face-dizzy"
        }), zs.message]
      });
      const {
        recordings: Rs,
        dailyQuota: Ls
      } = zs.value;
      if (0 === Rs.length) return (0, Ts.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Ts.jsx)(as.c, {
          name: "video"
        }), Os(0 === Ls ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const gs = Fs.H.filter((ss => Rs.some((Cs => (0, Fs.C)(Cs, ss))))),
        Us = Ms !== ws;
      return (0, Ts.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, Ts.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== Ds && (0, Ts.jsxs)(Gs.P, {
            active: !0,
            onClick: () => {
              Ks(xs, !0)
            },
            children: [Os("studio:replaysFilterEndedAt", {
              minutes: (0, Bs.q)(Ds.minute, Ds.orLonger ? Ds.minute : 1 / 0)
            }), (0, Ts.jsx)(as.c, {
              name: "xmark"
            })]
          }), gs.map((ss => (0, Ts.jsx)(Gs.P, {
            active: xs.includes(ss),
            onClick: () => {
              ! function(ss) {
                Ks(xs.includes(ss) ? xs.filter((Cs => Cs !== ss)) : [...xs, ss])
              }(ss)
            },
            children: Os(gt[ss])
          }, ss))), Ls > 0 && (0, Ts.jsx)("span", {
            className: "StudioReplaysQuota",
            children: Os("studio:replaysQuota", {
              count: Ls
            })
          })]
        }), (0, Ts.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, Ts.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === fs.length && (0, Ts.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [Os("studio:replaysNoMatch"), (0, Ts.jsx)(Gs.P, {
                onClick: () => {
                  Ks([], !0)
                },
                children: Os("studio:replaysClearFilters")
              })]
            }), Hs.map((ss => (0, Ts.jsx)(yt, {
              item: ss,
              selected: ss.recordingId === Ms,
              onSelect: () => {
                cs(ss.recordingId)
              }
            }, ss.recordingId)))]
          }), null !== Ms && (0, Ts.jsxs)("div", {
            ref: us,
            className: Es()("StudioReplayViewer", {
              StudioReplayViewerWaiting: Us
            }),
            children: [!Us && (0, Ts.jsx)(bt, {
              gameAnalyticsId: os,
              recordingId: Ms,
              userContext: Ps,
              autoPlay: As
            }, Ms), Us && (0, Ts.jsx)(ct, {
              onPlay: () => {
                cs(Ms)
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