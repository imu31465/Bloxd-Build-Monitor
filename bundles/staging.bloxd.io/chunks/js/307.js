export const id = 307;
export const ids = [307];
export const modules = {
  42878: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      default: () => uf
    });
    var Ts = fs(53),
      ws = fs(1165),
      Ds = fs.n(ws);
    const Ks = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      ls = 3e3;

    function Fs(ss) {
      return ss.down && ss.inPlay && !ss.bound
    }

    function vs(ss, Qs) {
      let fs = 0,
        Ts = ss.length;
      for (; fs < Ts;) {
        const ws = fs + Ts >> 1;
        ss[ws].atMs <= Qs ? fs = ws + 1 : Ts = ws
      }
      return fs - 1
    }

    function Us(ss) {
      let {
        code: Qs,
        unbound: fs
      } = ss;
      return `${Qs}:${fs}`
    }

    function Hs(ss, Qs) {
      return Qs[1] - ss[1] || (ss[0] < Qs[0] ? -1 : 1)
    }
    const as = {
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

    function Bs(ss) {
      var Qs;
      const fs = as[ss];
      if (void 0 !== fs) return fs;
      const Ts = null !== (Qs = /^(?:Key|Digit)(.)$/.exec(ss)) && void 0 !== Qs ? Qs : /^Numpad(.+)$/.exec(ss);
      return null !== Ts ? ss.startsWith("Numpad") ? `Num ${Ts[1]}` : Ts[1] : ss
    }
    const Os = 250,
      As = 60;
    var Ms = fs(1357);
    const ys = 6;

    function es(ss) {
      const Qs = Math.max(0, Math.floor(ss / 1e3)),
        fs = Math.floor(Qs / 3600),
        Ts = Math.floor(Qs % 3600 / 60),
        ws = String(Qs % 60).padStart(2, "0");
      return fs > 0 ? `${fs}:${String(Ts).padStart(2,"0")}:${ws}` : `${Ts}:${ws}`
    }

    function ns(ss, Qs) {
      return getComputedStyle(ss).getPropertyValue(Qs).trim()
    }

    function Ns(ss, Qs) {
      switch (ss.kind) {
        case "note":
          return ss.label;
        case "hidden":
          return Qs.tabHidden;
        default:
          return Qs[ss.kind]
      }
    }

    function cs(ss) {
      let {
        draw: Qs,
        className: fs
      } = ss;
      const ws = (0, Ts.useRef)(null);
      return (0, Ts.useEffect)((() => {
        const ss = ws.current,
          fs = ss.getContext("2d");
        if (null === Qs || null === fs) return;
        const {
          clientWidth: Ts,
          clientHeight: Ds
        } = ss, Ks = window.devicePixelRatio;
        ss.width = Math.round(Ts * Ks), ss.height = Math.round(Ds * Ks), fs.setTransform(Ks, 0, 0, Ks, 0, 0), Qs(fs, Ts, Ds, ss)
      }), [Qs]), (0, Ms.jsx)("canvas", {
        ref: ws,
        className: fs
      })
    }

    function Gs(ss) {
      let {
        controller: Qs,
        frames: fs,
        input: ws,
        markers: Ds,
        inactiveRanges: Ks,
        videoGaps: vs,
        labels: Us
      } = ss;
      const {
        timeline: as
      } = Qs, Gs = (0, Ts.useRef)(null), [Cs, ks] = (0, Ts.useState)(0), [hs, Zs] = (0, Ts.useState)(null), Ls = (0, Ts.useRef)(null), ds = Math.max(1, as.durationMs);
      ! function(ss, Qs, fs) {
        (0, Ts.useEffect)((() => {
          let Ts = 0,
            ws = NaN;
          const Ds = () => {
            var Ks;
            Ts = requestAnimationFrame(Ds);
            const ls = (null !== (Ks = Qs.current) && void 0 !== Ks ? Ks : ss.getPositionMs()) / Math.max(1, ss.timeline.durationMs) * 100;
            ls !== ws && (ws = ls, fs.current.style.setProperty("--brv-position", `${ls}%`))
          };
          return Ds(), () => {
            cancelAnimationFrame(Ts)
          }
        }), [ss])
      }(Qs, Ls, Gs), (0, Ts.useEffect)((() => {
        const ss = Gs.current,
          Qs = new ResizeObserver((() => {
            ks(ss.clientWidth)
          }));
        return Qs.observe(ss), () => {
          Qs.disconnect()
        }
      }), []);
      const ts = (0, Ts.useMemo)((() => 0 === Cs ? null : function(ss, Qs, fs) {
          const Ts = Math.max(1, Math.min(fs, Math.floor(Qs.durationMs / Os))),
            ws = Qs.durationMs / Ts,
            Ds = new Array(Ts).fill(0);
          for (const Ks of ss) Qs.contains(Ks.atMs) && Ds[Math.min(Ts - 1, Math.floor(Qs.toPosition(Ks.atMs) / ws))]++;
          return {
            bucketMs: ws,
            fps: Ds.map((ss => 0 === ss ? null : 1e3 * ss / ws))
          }
        }(fs, as, Math.round(Cs))), [fs, as, Cs]),
        rs = Qs.lowFps,
        us = (0, Ts.useMemo)((() => null === ts ? null : (ss, Qs, fs, Ts) => {
          ! function(ss, Qs, fs, Ts, ws, Ds) {
            ss.clearRect(0, 0, fs, Ts);
            const Ks = fs / Qs.fps.length;
            Qs.fps.forEach(((Qs, fs) => {
              if (null === Qs) return;
              const ls = Math.max(1, Math.min(Qs, As) / As * Ts);
              ss.fillStyle = Qs < ws ? Ds.lowFps : Ds.fps, ss.fillRect(fs * Ks, Ts - ls, Math.max(1, Ks), ls)
            }))
          }(ss, ts, Qs, fs, rs, {
            fps: ns(Ts, "--brv-fps"),
            lowFps: ns(Ts, "--brv-low-fps")
          })
        }), [ts, rs]),
        Is = (0, Ts.useMemo)((() => {
          if (0 === Cs || !ws.inputRecorded) return null;
          const ss = function(ss, Qs, fs) {
            const Ts = Math.max(1, Qs.durationMs) / fs,
              ws = new Array(fs).fill(0),
              Ds = new Array(fs).fill(0);
            for (const Ks of ss) {
              if (!Ks.down || !Qs.contains(Ks.atMs)) continue;
              const ss = Math.min(fs - 1, Math.floor(Qs.toPosition(Ks.atMs) / Ts));
              ws[ss]++, Fs(Ks) && Ds[ss]++
            }
            return {
              presses: ws,
              unbound: Ds
            }
          }(ws.keys, as, Math.max(1, Math.round(Cs)));
          return (Qs, fs, Ts, ws) => {
            ! function(ss, Qs, fs, Ts, ws) {
              ss.clearRect(0, 0, fs, Ts);
              const Ds = fs / Qs.presses.length;
              Qs.presses.forEach(((fs, Ks) => {
                if (0 === fs) return;
                const ls = Qs.unbound[Ks] > 0;
                ss.globalAlpha = ls ? 1 : Math.min(1, .35 + .15 * fs), ss.fillStyle = ls ? ws.unbound : ws.presses, ss.fillRect(Ks * Ds, 0, Math.max(ls ? 2 : 1, Ds), Ts)
              })), ss.globalAlpha = 1
            }(Qs, ss, fs, Ts, {
              presses: ns(ws, "--brv-key-press"),
              unbound: ns(ws, "--brv-key-unbound")
            })
          }
        }), [ws, as, Cs]),
        ps = (0, Ts.useMemo)((() => function(ss) {
          const Qs = [];
          for (const Ts of ss) {
            var fs;
            if (!Fs(Ts)) continue;
            let ss = Qs.at(-1);
            (void 0 === ss || Ts.atMs - ss.endMs > ls) && (ss = {
              startMs: Ts.atMs,
              endMs: Ts.atMs,
              counts: new Map
            }, Qs.push(ss)), ss.endMs = Ts.atMs, ss.counts.set(Ts.code, (null !== (fs = ss.counts.get(Ts.code)) && void 0 !== fs ? fs : 0) + 1)
          }
          return Qs.map((ss => {
            let {
              startMs: Qs,
              endMs: fs,
              counts: Ts
            } = ss;
            return {
              startMs: Qs,
              endMs: fs,
              keys: [...Ts].sort(Hs)
            }
          }))
        }(ws.keys.filter((ss => as.contains(ss.atMs))))), [ws.keys, as]),
        xs = ss => as.toPosition(ss) / ds * 100,
        qs = ss => xs(ss) / 100 * Cs,
        ms = ss => {
          const Qs = Gs.current.getBoundingClientRect();
          return {
            px: ss - Qs.left,
            positionMs: Math.max(0, Math.min(Qs.width, ss - Qs.left)) / Qs.width * ds
          }
        },
        is = null === hs || 0 === Cs ? null : {
          px: hs,
          positionMs: Math.max(0, Math.min(Cs, hs)) / Cs * ds
        },
        Vs = null === is || null === ts ? null : function(ss, Qs) {
          const fs = Math.max(0, Math.min(ss.fps.length - 1, Math.floor(Qs / ss.bucketMs))),
            Ts = ss.fps[fs];
          return null === Ts ? null : Math.round(Ts)
        }(ts, is.positionMs),
        Es = null !== is && vs.some((ss => is.px >= qs(ss.startMs) && is.px < qs(ss.endMs))),
        zs = null === is ? void 0 : Ds.find((ss => {
          var Qs;
          return is.px >= qs(ss.atMs) - ys && is.px <= qs(null !== (Qs = ss.endMs) && void 0 !== Qs ? Qs : ss.atMs) + ys
        })),
        Ys = null === is ? void 0 : ps.find((ss => is.px >= qs(ss.startMs) - ys && is.px <= qs(ss.endMs) + ys));
      return (0, Ms.jsxs)("div", {
        ref: Gs,
        className: ws.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: ss => {
          ss.currentTarget.setPointerCapture(ss.pointerId);
          const Qs = ms(ss.clientX);
          Zs(Qs.px), Ls.current = Qs.positionMs
        },
        onPointerMove: ss => {
          const Qs = ms(ss.clientX);
          Zs(Qs.px), null !== Ls.current && (Ls.current = Qs.positionMs)
        },
        onPointerUp: ss => {
          null !== Ls.current && (Qs.seekToPosition(ms(ss.clientX).positionMs), Ls.current = null)
        },
        onPointerCancel: () => {
          Ls.current = null, Zs(null)
        },
        onPointerLeave: () => {
          Zs(null)
        },
        children: [(0, Ms.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, Ms.jsx)(cs, {
            draw: us,
            className: "brv-seekbar-canvas"
          }), Ks.map((ss => {
            const Qs = xs(ss.startMs);
            return (0, Ms.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${Qs}%`,
                width: xs(ss.endMs) - Qs + "%"
              }
            }, ss.startMs)
          })), vs.map((ss => {
            const Qs = xs(ss.startMs);
            return (0, Ms.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${Qs}%`,
                width: xs(ss.endMs) - Qs + "%"
              }
            }, ss.startMs)
          })), (0, Ms.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== is && (0, Ms.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: is.px
            }
          })]
        }), ws.inputRecorded && (0, Ms.jsx)(cs, {
          draw: Is,
          className: "brv-seekbar-input"
        }), (0, Ms.jsx)("div", {
          className: "brv-seekbar-markers",
          children: Ds.map(((ss, Qs) => {
            var fs;
            const Ts = xs(ss.atMs),
              ws = void 0 !== ss.endMs;
            return (0, Ms.jsx)("div", {
              className: `brv-marker brv-marker-${ss.kind}${ws?" brv-marker-range":""}`,
              style: {
                left: `${Ts}%`,
                width: ws ? xs(null !== (fs = ss.endMs) && void 0 !== fs ? fs : ss.atMs) - Ts + "%" : void 0
              }
            }, Qs)
          }))
        }), (0, Ms.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== is && (0, Ms.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: is.px
          },
          children: [es(is.positionMs), null !== Vs && ` \xb7 ${Us.fps(Vs)}`, void 0 !== zs && ` \xb7 ${Ns(zs,Us)}`, Es && ` \xb7 ${Us.videoGap}`, void 0 !== Ys && ` \xb7 ${Us.unboundKeys((gs=Ys.keys,gs.map((ss=>{let[Qs,fs]=ss;return fs>1?`${Bs(Qs)} \xd7${fs}`:Bs(Qs)})).join(", ")))}`]
        })]
      });
      var gs
    }
    var Cs = fs(5752),
      ks = fs(1260),
      hs = fs(5610),
      Zs = fs(1491),
      Ls = fs(1602),
      ds = fs(1500),
      ts = fs(7655),
      rs = fs(6204),
      us = fs(6197);
    const Is = [.5, 1, 2, 4, 8, 16];
    var ps = fs(42880);

    function xs(ss) {
      const Qs = ss.filter((ss => ss.endMs > ss.startMs)).sort(((ss, Qs) => ss.startMs - Qs.startMs)),
        fs = [];
      for (const Ts of Qs) {
        const ss = fs.at(-1);
        void 0 !== ss && Ts.startMs <= ss.endMs ? ss.endMs = Math.max(ss.endMs, Ts.endMs) : fs.push({
          ...Ts
        })
      }
      return fs
    }
    class qs {
      constructor(ss) {
        this.DM = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.DM = xs(ss), this.positionStarts = [];
        let Qs = 0;
        for (const fs of this.DM) this.positionStarts.push(Qs), Qs += fs.endMs - fs.startMs;
        this.durationMs = Qs
      }
      get startMs() {
        var ss, Qs;
        return null !== (ss = null === (Qs = this.DM[0]) || void 0 === Qs ? void 0 : Qs.startMs) && void 0 !== ss ? ss : 0
      }
      get endMs() {
        var ss, Qs;
        return null !== (ss = null === (Qs = this.DM.at(-1)) || void 0 === Qs ? void 0 : Qs.endMs) && void 0 !== ss ? ss : 0
      }
      toPosition(ss) {
        for (let Qs = 0; Qs < this.DM.length; Qs++) {
          const fs = this.DM[Qs];
          if (ss < fs.endMs) return this.positionStarts[Qs] + Math.max(0, ss - fs.startMs)
        }
        return this.durationMs
      }
      toTime(ss) {
        const Qs = Math.max(0, Math.min(this.durationMs, ss));
        for (let fs = this.DM.length - 1; fs >= 0; fs--)
          if (Qs >= this.positionStarts[fs]) return this.DM[fs].startMs + (Qs - this.positionStarts[fs]);
        return this.startMs
      }
      contains(ss) {
        return this.DM.some((Qs => ss >= Qs.startMs && ss < Qs.endMs))
      }
      nextPlayableTime(ss) {
        for (const Qs of this.DM) {
          if (ss < Qs.startMs) return Qs.startMs;
          if (ss < Qs.endMs) return ss
        }
        return null
      }
    }

    function ms(ss) {
      return [...ss].sort(((ss, Qs) => ss.startMs - Qs.startMs))
    }

    function is(ss, Qs) {
      let fs = 1 / 0,
        Ts = -1 / 0;
      const ws = ss => {
        fs = Math.min(fs, ss), Ts = Math.max(Ts, ss)
      };
      for (const Ds of [...ss.videoSegments, ...ss.telemetryChunks]) ws(Ds.startMs), ws(Ds.endMs);
      for (const Ds of ss.domEvents) ws(Qs.toEpoch(Ds.timestamp));
      return fs < Ts ? {
        startMs: fs,
        endMs: Ts
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class Vs {
      constructor(ss, Qs) {
        this.wallNowMs = Qs, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = ss, this.anchorWallMs = Qs()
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
    const Es = "bloxd-clock";
    class zs {
      constructor(ss) {
        this.samples = void 0, this.samples = [];
        for (const fs of ss) {
          var Qs;
          const ss = fs.data;
          fs.type === ps.c.Custom && (null === ss || void 0 === ss ? void 0 : ss.tag) === Es && "number" === typeof(null === (Qs = ss.payload) || void 0 === Qs ? void 0 : Qs.epochMs) && this.samples.push({
            domMs: fs.timestamp,
            offsetMs: ss.payload.epochMs - fs.timestamp
          })
        }
        this.samples.sort(((ss, Qs) => ss.domMs - Qs.domMs))
      }
      toEpoch(ss) {
        return ss + this.offsetAtDom(ss)
      }
      toDom(ss) {
        return ss - this.offsetAtDom(ss)
      }
      offsetAtDom(ss) {
        var Qs, fs;
        let Ts = 0,
          ws = this.samples.length - 1;
        for (; Ts < ws;) {
          const Qs = Math.ceil((Ts + ws) / 2);
          this.samples[Qs].domMs <= ss ? Ts = Qs : ws = Qs - 1
        }
        return null !== (Qs = null === (fs = this.samples[Ts]) || void 0 === fs ? void 0 : fs.offsetMs) && void 0 !== Qs ? Qs : 0
      }
    }
    const Ys = new Set([ps.g.MouseMove, ps.g.MouseInteraction, ps.g.Scroll, ps.g.Input, ps.g.TouchMove, ps.g.Drag]),
      gs = "bloxd-active",
      bs = "player_death",
      Ws = "error",
      Xs = {
        $exception: "error",
        [Ws]: "error",
        death: "death",
        [bs]: "death"
      };

    function Rs(ss, Qs, fs) {
      return function(ss, Qs) {
        const fs = [];
        for (const Ts of ss) {
          let ss = Ts.startMs;
          for (const ws of Qs) ws.endMs <= ss || ws.startMs >= Ts.endMs || (ws.startMs > ss && fs.push({
            startMs: ss,
            endMs: ws.startMs
          }), ss = Math.max(ss, ws.endMs));
          ss < Ts.endMs && fs.push({
            startMs: ss,
            endMs: Ts.endMs
          })
        }
        return fs
      }(function(ss) {
        const Qs = [];
        for (const fs of ss) {
          const ss = Qs.at(-1);
          void 0 !== ss && fs.atMs - ss.endMs <= 5e3 ? ss.endMs = fs.atMs : Qs.push({
            startMs: fs.atMs,
            endMs: fs.atMs
          })
        }
        return Qs
      }(ss), xs([...Qs, ...fs])).filter((ss => ss.endMs - ss.startMs >= 1e3))
    }

    function Ps(ss) {
      var Qs, fs, Ts;
      return ss.type === ps.c.IncrementalSnapshot ? Ys.has(null !== (fs = null === (Ts = ss.data) || void 0 === Ts ? void 0 : Ts.source) && void 0 !== fs ? fs : -1) : ss.type === ps.c.Custom && (null === (Qs = ss.data) || void 0 === Qs ? void 0 : Qs.tag) === gs
    }

    function os(ss, Qs) {
      const fs = [];
      for (const Ks of ss)
        if (Ks.type === ps.c.Custom) {
          var Ts;
          const ss = null === (Ts = Ks.data) || void 0 === Ts ? void 0 : Ts.tag,
            ws = void 0 === ss ? void 0 : Xs[ss];
          void 0 !== ws && fs.push({
            kind: ws,
            atMs: Qs.toEpoch(Ks.timestamp)
          })
        } else if (Ks.type === ps.c.Plugin) {
        var ws, Ds;
        const ss = Ks.data;
        "rrweb/console@1" !== (null === ss || void 0 === ss ? void 0 : ss.plugin) || "error" !== (null === (ws = ss.payload) || void 0 === ws ? void 0 : ws.level) && "assert" !== (null === (Ds = ss.payload) || void 0 === Ds ? void 0 : Ds.level) || fs.push({
          kind: "error",
          atMs: Qs.toEpoch(Ks.timestamp)
        })
      }
      return fs
    }
    const Ss = 3e6;
    class sQ {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ss;
        this.fetchUrls = ss, this.onUrls = Qs, this.wallNowMs = fs, this.refreshableAfterMs = Ts, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = fs()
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
        const Qs = this.wallNowMs();
        this.lastRefreshWallMs = Qs;
        let fs = !1;
        ss().then((ss => {
          this.destroyed || (this.urlsFetchedAtWallMs = Qs, this.onUrls(ss))
        })).catch((ss => {
          console.error("Failed to refresh the replay's URLs.", ss), fs = !0
        })).finally((() => {
          this.inFlight = !1, fs && this.request()
        }))
      }
    }
    class QQ {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ss;
        this.source = ss, this.description = Qs, this.wallNowMs = fs, this.refreshableAfterMs = Ts, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(ss) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const Qs = this.wallNowMs();
        for (const fs of ss) this.entries.set(fs.sequence, {
          urls: fs,
          fetchedAtWallMs: Qs
        })
      }
      get(ss) {
        const Qs = this.getFresh(ss);
        return null !== Qs ? Qs : null === this.source || this.unavailable.has(ss) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(ss) {
        return null === this.getFresh(ss) && !this.unavailable.has(ss)
      }
      request(ss) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const Qs = ss.filter((ss => this.needs(ss)));
        Qs.length > 0 && this.fetch(this.source, Qs.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(ss) {
        const Qs = this.entries.get(ss);
        return void 0 === Qs ? null : null === this.source || this.wallNowMs() - Qs.fetchedAtWallMs < this.refreshableAfterMs ? Qs.urls : null
      }
      fetch(ss, Qs) {
        this.inFlight = !0;
        const fs = this.wallNowMs();
        ss.load(Qs).then((ss => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const Ts = new Set;
          for (const Qs of ss) this.entries.set(Qs.sequence, {
            urls: Qs,
            fetchedAtWallMs: fs
          }), Ts.add(Qs.sequence);
          for (const fs of Qs) Ts.has(fs) || (console.warn(`Replay sequence ${fs} has no ${this.description}.`), this.unavailable.add(fs))
        })).catch((ss => {
          console.error(`Failed to fetch the replay's ${this.description}.`, ss), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class fQ {
      constructor(ss, Qs, fs, Ts) {
        let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          Ks = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Ss;
        this.load = Qs, this.onLoaded = fs, this.onFailed = Ts, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = TQ([]), this.hidden = [], this.destroyed = !1, this.chunks = [...ss].sort(((ss, Qs) => ss.startMs - Qs.startMs)).map((ss => ({
          chunk: ss,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new QQ(ws, "telemetry URLs", Ds, Ks), this.urls.reset(DQ(ss))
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
      update(ss, Qs, fs) {
        if (null === this.load || this.destroyed) return;
        const Ts = Qs.toPosition(ss),
          ws = Qs.toTime(Ts - 1e4),
          Ds = Qs.toTime(Ts + 6e4 * Math.max(1, fs)),
          Ks = Qs.toTime(Ts + 12e4 * Math.max(1, fs)),
          ls = this.chunks.filter((ss => "idle" === ss.status && ss.chunk.endMs >= ws && ss.chunk.startMs <= Ks)).sort(((Qs, fs) => KQ(ss, Qs.chunk) - KQ(ss, fs.chunk)));
        this.urls.request(ls.flatMap((ss => {
          var Qs;
          let {
            chunk: fs
          } = ss;
          return null !== (Qs = fs.sequence) && void 0 !== Qs ? Qs : []
        })));
        for (const Fs of ls) {
          if (this.loading >= 3) return;
          const ss = Fs.chunk.startMs <= Ds ? this.getUrl(Fs.chunk) : null;
          null !== ss && this.startLoad(Fs, ss, this.load)
        }
      }
      replaceUrls(ss) {
        this.urls.reset(DQ(ss));
        for (const Qs of this.chunks) {
          const fs = ss.find((ss => ss.startMs === Qs.chunk.startMs && ss.endMs === Qs.chunk.endMs));
          void 0 !== fs && (Qs.chunk = fs, "failed" === Qs.status && (Qs.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(ss) {
        var Qs;
        if (void 0 === ss.sequence) return null !== (Qs = ss.url) && void 0 !== Qs ? Qs : null;
        const fs = this.urls.get(ss.sequence);
        return "string" === typeof fs ? null : fs.url
      }
      startLoad(ss, Qs, fs) {
        ss.status = "loading", ss.attempts++, this.loading++, fs(Qs).then((Qs => {
          this.destroyed || (ss.status = "loaded", ss.telemetry = Qs, this.merge(), this.onLoaded())
        })).catch((Qs => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${ss.chunk.startMs}-${ss.chunk.endMs}.`, Qs), ss.status = ss.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const ss = [];
        let Qs = !1;
        for (const Ts of this.chunks) {
          const fs = ss.at(-1);
          if (null === Ts.telemetry) {
            Qs = !1;
            continue
          }
          const ws = wQ(Ts.telemetry, Ts.chunk);
          void 0 !== fs && Qs && Ts.chunk.startMs <= fs.endMs + 1e3 ? (fs.telemetry.push(ws), fs.endMs = Ts.chunk.endMs) : (ss.push({
            telemetry: [ws],
            endMs: Ts.chunk.endMs
          }), Qs = !0)
        }
        const fs = ss.map((ss => function(ss, Qs) {
          const fs = ss.actions.at(-1);
          if (void 0 === fs || 0 === fs.bits) return ss;
          return {
            ...ss,
            actions: [...ss.actions, {
              atMs: Qs,
              bits: 0
            }]
          }
        }(TQ(ss.telemetry), ss.endMs)));
        this.merged = TQ(fs), this.hidden = fs.flatMap(((Qs, fs) => function(ss, Qs) {
          const fs = [];
          let Ts = null;
          for (const {
              atMs: ws,
              event: Ds
            }
            of ss.events) "hidden" === Ds && null === Ts ? Ts = ws : "visible" === Ds && null !== Ts && (fs.push({
            startMs: Ts,
            endMs: ws
          }), Ts = null);
          return null !== Ts && fs.push({
            startMs: Ts,
            endMs: Qs
          }), xs(fs)
        }(Qs, ss[fs].endMs)))
      }
    }

    function TQ(ss) {
      return {
        inputRecorded: ss.some((ss => ss.keys.length > 0)),
        frames: ss.flatMap((ss => ss.frames)),
        states: ss.flatMap((ss => ss.states)),
        events: ss.flatMap((ss => ss.events)),
        actions: ss.flatMap((ss => ss.actions)),
        keys: ss.flatMap((ss => ss.keys))
      }
    }

    function wQ(ss, Qs) {
      const {
        actions: fs
      } = ss;
      return !ss.inputRecorded || fs.length > 0 && fs[0].atMs <= Qs.startMs + 1 ? ss : {
        ...ss,
        actions: [{
          atMs: Qs.startMs,
          bits: 0
        }, ...fs]
      }
    }

    function DQ(ss) {
      return ss.flatMap((ss => {
        let {
          sequence: Qs,
          url: fs
        } = ss;
        return void 0 === Qs || void 0 === fs ? [] : [{
          sequence: Qs,
          url: fs
        }]
      }))
    }

    function KQ(ss, Qs) {
      return ss < Qs.startMs ? Qs.startMs - ss : ss > Qs.endMs ? 2 * (ss - Qs.endMs) : 0
    }
    class lQ {
      constructor(ss, Qs, fs, Ts) {
        this.data = ss, this.domClock = Qs, this.timeline = fs, this.options = Ts, this.telemetry = void 0, this.activityTimes = void 0, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.activityTimes = function(ss, Qs) {
          return ss.filter(Ps).map((ss => Qs.toEpoch(ss.timestamp)))
        }(ss.domEvents, Qs), this.telemetry = new fQ(ss.telemetryChunks, Ts.loadTelemetryChunk, (() => {
          this.rebuild()
        }), Ts.onTelemetryFailed, Ts.telemetryUrls), this.rebuild()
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
      update(ss, Qs) {
        this.telemetry.update(ss, this.timeline, Qs)
      }
      replaceTelemetryUrls(ss) {
        this.telemetry.replaceUrls(ss)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(ss) {
        return this.telemetry.hiddenRanges.some(FQ(ss))
      }
      isVideoGapAt(ss) {
        return this.videoGapRanges.some(FQ(ss))
      }
      rebuild() {
        const ss = this.telemetry.telemetry,
          Qs = this.telemetry.hiddenRanges;
        this.videoGapRanges = Rs(ss.frames, this.data.videoSegments, Qs), this.inactiveRangeList = function(ss, Qs, fs, Ts) {
          const ws = [...Qs];
          if (ss.length > 0) {
            const Qs = [fs.startMs, ...ss, fs.endMs];
            for (let ss = 1; ss < Qs.length; ss++) {
              const fs = Qs[ss - 1],
                Ds = Qs[ss] - 1e3;
              Ds - fs >= Ts && ws.push({
                startMs: fs,
                endMs: Ds
              })
            }
          }
          return xs(ws).filter((ss => ss.endMs - ss.startMs >= Ts))
        }(this.activityTimes, Qs, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(ss) {
          const {
            timeline: Qs
          } = ss;
          return [...os(ss.domEvents, ss.domClock), ...ss.telemetry.events.filter((ss => {
            let {
              event: Qs
            } = ss;
            return "contextLost" === Qs
          })).map((ss => {
            let {
              atMs: Qs
            } = ss;
            return {
              kind: "graphicsCrash",
              atMs: Qs
            }
          })), ...ss.hidden.map((ss => ({
            kind: "hidden",
            atMs: ss.startMs,
            endMs: ss.endMs
          }))), ...ss.extraMarkers].filter((ss => ss.atMs >= Qs.startMs && ss.atMs <= Qs.endMs && (Qs.contains(ss.atMs) || Qs.contains(ss.atMs - 1)))).sort(((ss, Qs) => ss.atMs - Qs.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: ss,
          extraMarkers: this.data.markers,
          hidden: Qs,
          timeline: this.timeline
        })
      }
    }

    function FQ(ss) {
      return Qs => ss >= Qs.startMs && ss < Qs.endMs
    }
    class vQ {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (ss, Qs, fs) => {
            let {
              replayer: Ts
            } = fs;
            this.record(ss), Qs && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(Ts)
            })))
          }
        }
      }
      settle(ss) {
        const Qs = ss.iframe.contentDocument;
        if (null === Qs || void 0 === Qs || !Qs.documentElement.classList.contains("rrweb-paused")) return;
        const fs = ss.getMetaData().startTime + ss.getCurrentTime();
        ! function(ss, Qs, fs, Ts) {
          for (const ws of ss) {
            const ss = ws.effect,
              Ds = fs.get(Qs.getId(ss.target)),
              Ks = void 0 === Ds ? 1 / 0 : Ts - Ds,
              ls = Math.min(Math.max(Ks, Number(ws.currentTime)), Number(ss.getComputedTiming().endTime));
            Number.isFinite(ls) && (ws.currentTime = ls)
          }
        }(Qs.getAnimations(), ss.getMirror(), this.addedAt, fs)
      }
      record(ss) {
        if (ss.type === ps.c.FullSnapshot) this.addedAt.clear();
        else if (ss.type === ps.c.IncrementalSnapshot && ss.data.source === ps.g.Mutation) {
          for (const {
              id: Qs
            }
            of ss.data.removes) this.addedAt.delete(Qs);
          for (const {
              node: Qs
            }
            of ss.data.adds) this.addedAt.set(Qs.id, ss.timestamp)
        }
      }
    }
    const UQ = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      HQ = new Set(["srcset", "imagesrcset"]),
      aQ = new Set(["to", "from", "by", "values"]),
      BQ = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      OQ = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      AQ = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      MQ = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      yQ = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      eQ = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      nQ = /^data:image\/(?!svg)/i,
      NQ = "about:invalid";

    function cQ(ss, Qs) {
      let {
        hosts: fs
      } = Qs, Ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const ws = ss.trim();
      if (/[\\\u0000-\u001f]/.test(ws)) return !1;
      if (!eQ.test(ws)) return !0;
      let Ds;
      try {
        Ds = new URL(ws.startsWith("//") ? `https:${ws}` : ws)
      } catch {
        return !1
      }
      return "data:" === Ds.protocol ? Ts ? "text/css" !== ws.slice(5).split(/[,;]/)[0].trim().toLowerCase() : nQ.test(ws) : "blob:" === Ds.protocol || ("http:" === Ds.protocol || "https:" === Ds.protocol) && fs.some((ss => Ds.hostname === ss || Ds.hostname.endsWith(`.${ss}`)))
    }

    function GQ(ss, Qs) {
      return ss.replace(OQ, (function(ss) {
        for (var fs = arguments.length, Ts = new Array(fs > 1 ? fs - 1 : 0), ws = 1; ws < fs; ws++) Ts[ws - 1] = arguments[ws];
        if (cQ(Ts.slice(0, 7).find((ss => "string" === typeof ss)), Qs, !0)) return ss;
        const Ds = ss.slice(0, 4).toLowerCase();
        return "url(" === Ds ? `url("${NQ}")` : "@imp" === Ds ? `@import "${NQ}"` : `"${NQ}"`
      }))
    }

    function jQ(ss) {
      return yQ.test(ss.replace(OQ, '""'))
    }

    function CQ(ss) {
      let Qs = "between";
      for (let fs = 0; fs < ss.length; fs++) {
        const Ts = ss[fs];
        if ("/" === Ts && "*" === ss[fs + 1]) {
          if (fs = ss.indexOf("*/", fs + 2), -1 === fs) return "open";
          fs++, Qs = "between"
        } else if ('"' === Ts || "'" === Ts) {
          for (fs++; fs < ss.length && ss[fs] !== Ts && !/[\n\r\f]/.test(ss[fs]); fs++) "\\" === ss[fs] && fs++;
          if (fs >= ss.length) return "open";
          Qs = "token"
        } else "\\" === Ts ? (fs++, Qs = "token") : ";" === Ts || "{" === Ts || "}" === Ts ? Qs = "between" : /\s/.test(Ts) || (Qs = "token")
      }
      return Qs
    }

    function kQ(ss, Qs) {
      const fs = GQ(ss, Qs);
      if (jQ(fs) || "open" === CQ(fs)) return "";
      if (!fs.includes("\\")) return fs;
      const Ts = function(ss) {
        return ss.replace(MQ, ((ss, Qs, fs) => void 0 !== Qs ? String.fromCodePoint(Math.min(parseInt(Qs, 16), 1114111)) : null !== fs && void 0 !== fs ? fs : ""))
      }(fs);
      return GQ(Ts, Qs) !== Ts || jQ(Ts) ? "" : fs
    }

    function hQ(ss, Qs) {
      const fs = AQ.test(ss) ? kQ(ss, Qs) : ss;
      return fs.split("/* rr_split */").every((ss => "between" === CQ(ss))) ? fs : ""
    }

    function ZQ(ss, Qs, fs) {
      if ("string" === typeof Qs) {
        const Ts = ss.toLowerCase();
        if (BQ.has(Ts)) return null;
        if (HQ.has(Ts)) return function(ss, Qs) {
          return ss.split(",").every((ss => {
            const fs = ss.trim().split(/\s+/)[0];
            return void 0 === fs || "" === fs || cQ(fs, Qs)
          }))
        }(Qs, fs) ? Qs : null;
        if (aQ.has(Ts)) {
          return Qs.split(";").every((ss => cQ(ss, fs))) ? ZQ("", Qs, fs) : null
        }
        return UQ.has(Ts) ? cQ(Qs, fs) ? Qs : null : "_csstext" === Ts ? hQ(Qs, fs) : AQ.test(Qs) ? kQ(Qs, fs) : Qs
      }
      if (Array.isArray(Qs)) return Qs.map((ss => ZQ("", ss, fs)));
      if (null !== Qs && "object" === typeof Qs) {
        const Ts = "style" === ss.toLowerCase(),
          ws = {};
        for (const [ss, Ks] of Object.entries(Qs)) ws[ss] = ZQ(Ts ? "" : ss, Ks, fs);
        const {
          id: Ds
        } = ws;
        if ("number" === typeof Ds && fs.styleTextIds.has(Ds))
          for (const ss of ["textContent", "value"]) {
            const Qs = ws[ss];
            "string" === typeof Qs && (ws[ss] = hQ(Qs, fs))
          }
        return ws
      }
      return Qs
    }

    function LQ(ss, Qs) {
      const fs = (ss, Ts) => {
        if (null === ss || "object" !== typeof ss) return;
        const ws = ss;
        if (Qs(ws, Ts), Array.isArray(ws.childNodes))
          for (const Qs of ws.childNodes) fs(Qs, ws.id)
      };
      for (const Ts of ss) {
        const ss = Ts.data;
        if (Ts.type === ps.c.FullSnapshot) fs(null === ss || void 0 === ss ? void 0 : ss.node, null);
        else if (Ts.type === ps.c.IncrementalSnapshot && Array.isArray(null === ss || void 0 === ss ? void 0 : ss.adds))
          for (const Qs of ss.adds) fs(null === Qs || void 0 === Qs ? void 0 : Qs.node, null === Qs || void 0 === Qs ? void 0 : Qs.parentId)
      }
    }

    function dQ(ss) {
      const Qs = new Set,
        fs = [];
      LQ(ss, ((ss, Ts) => {
        let {
          id: ws,
          tagName: Ds
        } = ss;
        "number" === typeof ws && ("string" === typeof Ds && "style" === Ds.toLowerCase() && Qs.add(ws), fs.push({
          id: ws,
          parentId: Ts
        }))
      }));
      const Ts = new Set;
      for (const {
          id: ws,
          parentId: Ds
        }
        of fs) "number" === typeof Ds && Qs.has(Ds) && Ts.add(ws);
      return Ts
    }
    const tQ = {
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
      JQ = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      rQ = "(min-width: 0px)",
      uQ = "(not (min-width: 0px))",
      IQ = /@media\b[^{;]*/gi,
      pQ = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      xQ = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function qQ(ss, Qs) {
      return ss.replace(IQ, (ss => ss.replace(pQ, ((ss, fs, Ts) => {
        const ws = fs.toLowerCase(),
          Ds = tQ[Qs][ws];
        if (void 0 === Ts) return "none" === Ds ? uQ : rQ;
        const Ks = Ts.toLowerCase();
        return JQ[ws].includes(Ks) ? Ks === Ds ? rQ : uQ : ss
      }))))
    }

    function mQ(ss) {
      const Qs = ss.attributes,
        fs = null === Qs || void 0 === Qs ? void 0 : Qs.rel,
        Ts = null === Qs || void 0 === Qs ? void 0 : Qs.href;
      return "link" === ss.tagName && "string" === typeof fs && fs.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof Ts ? Ts : null
    }

    function iQ(ss) {
      const Qs = new Map;
      LQ(ss, (ss => {
        const fs = mQ(ss);
        null !== fs && Qs.set(ss.id, fs)
      }));
      const fs = new Map;
      for (const ws of ss) {
        const ss = ws.data;
        if (ws.type === ps.c.IncrementalSnapshot && (null === ss || void 0 === ss ? void 0 : ss.source) === ps.g.Mutation)
          for (const ws of null !== (Ts = ss.attributes) && void 0 !== Ts ? Ts : []) {
            var Ts;
            const ss = ws.attributes._cssText,
              Ds = Qs.get(ws.id);
            "string" !== typeof ss || void 0 === Ds || fs.has(Ds) || fs.set(Ds, ss)
          }
      }
      return fs
    }

    function VQ(ss, Qs, fs) {
      var Ts;
      if ("string" === typeof ss) return null !== fs.pointer && xQ.has(Qs) ? qQ(ss, fs.pointer) : ss;
      if (Array.isArray(ss)) {
        let Qs = !1;
        const Ts = ss.map((ss => {
          const Ts = VQ(ss, "", fs);
          return Qs ||= Ts !== ss, Ts
        }));
        return Qs ? Ts : ss
      }
      if (null === ss || "object" !== typeof ss) return ss;
      const ws = function(ss, Qs) {
        const fs = ss.attributes,
          Ts = mQ(ss),
          ws = null !== Ts && void 0 === (null === fs || void 0 === fs ? void 0 : fs._cssText) ? Qs.sheets.get(Ts) : void 0;
        return void 0 === ws ? ss : {
          ...ss,
          attributes: {
            ...fs,
            _cssText: ws
          }
        }
      }(ss, fs);
      let Ds = null;
      for (const [ls, Fs] of Object.entries(ws)) {
        const ss = VQ(Fs, ls, fs);
        ss !== Fs && (Ds ??= {
          ...ws
        }, Ds[ls] = ss)
      }
      const {
        id: Ks
      } = ws;
      if (null !== fs.pointer && "number" === typeof Ks && fs.styleTextIds.has(Ks))
        for (const ls of ["textContent", "value"]) {
          const ss = ws[ls],
            Qs = "string" === typeof ss ? qQ(ss, fs.pointer) : ss;
          Qs !== ss && (Ds ??= {
            ...ws
          }, Ds[ls] = Qs)
        }
      return null !== (Ts = Ds) && void 0 !== Ts ? Ts : ws
    }
    const EQ = "brv-styles",
      zQ = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      YQ = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${zQ.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class gQ {
      static create(ss, Qs, fs, Ts, ws, Ds, Ks, ls) {
        if (!Qs.some((ss => ss.type === ps.c.FullSnapshot))) return null;
        const Fs = function(ss, Qs) {
          const fs = {
            sheets: iQ(ss),
            styleTextIds: dQ(ss),
            pointer: Qs
          };
          return ss.map((ss => {
            if (ss.type !== ps.c.FullSnapshot && ss.type !== ps.c.IncrementalSnapshot) return ss;
            const Qs = VQ(ss.data, "data", fs);
            return Qs === ss.data ? ss : {
              ...ss,
              data: Qs
            }
          }))
        }(function(ss, Qs) {
          const fs = {
            hosts: Qs,
            styleTextIds: dQ(ss)
          };
          return ss.map((ss => ss.type === ps.c.Meta ? ss : {
            ...ss,
            data: ZQ("data", ss.data, fs)
          }))
        }(Qs, Ds), fs);
        return new gQ(ss, Fs, Ts, ws, Ks, ls)
      }
      constructor(ss, Qs, fs, Ts, ws, Ds) {
        var Ks, ls, Fs, vs;
        this.domClock = fs, this.canvasSelectors = Ts, this.videoLayer = ws, this.replayer = void 0, this.pausedAnimations = new vQ, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (Ks = null === (ls = Qs[0]) || void 0 === ls ? void 0 : ls.timestamp) && void 0 !== Ks ? Ks : 0, this.lastDomMs = null !== (Fs = null === (vs = Qs.at(-1)) || void 0 === vs ? void 0 : vs.timestamp) && void 0 !== Fs ? Fs : 0, this.replayer = new ps.k(Qs, {
          root: ss,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: zQ
        }), this.replayer.on("resize", (ss => {
          const {
            width: Qs,
            height: fs
          } = ss;
          Ds({
            width: Qs,
            height: fs
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(ss, Qs) {
        const fs = this.domOffsetAt(ss);
        Qs ? this.replayer.play(fs) : this.replayer.pause(fs), this.lastDomCheckMs = performance.now()
      }
      update(ss, Qs, fs) {
        fs - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = fs, this.placeVideoOverCanvas()), Qs && fs - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = fs, this.checkDrift(ss))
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
        const Qs = this.domOffsetAt(ss);
        Qs >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - Qs) > 400 && this.replayer.play(Qs)
      }
      placeVideoOverCanvas() {
        const ss = this.replayer.iframe.contentDocument,
          Qs = null === ss ? null : function(ss, Qs) {
            for (const fs of Qs) {
              const Qs = ss.querySelector(fs);
              if (null !== Qs) return Qs
            }
            return null
          }(ss, this.canvasSelectors),
          fs = this.videoLayer.element;
        null !== Qs ? (fs.previousSibling !== Qs && Qs.after(fs), fs.style.display = "", fs.style.left = `${Qs.offsetLeft}px`, fs.style.top = `${Qs.offsetTop}px`, fs.style.width = `${Qs.offsetWidth}px`, fs.style.height = `${Qs.offsetHeight}px`) : fs.style.display = "none"
      }
    }
    const bQ = {
      width: 1280,
      height: 720
    };
    class WQ {
      constructor(ss, Qs) {
        this.root = ss, this.onViewportChanged = Qs, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", ss.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(ss)
      }
      setViewport(ss) {
        var Qs;
        null === ss || ss.width <= 0 || ss.height <= 0 || ss.width === (null === (Qs = this.viewport) || void 0 === Qs ? void 0 : Qs.width) && ss.height === this.viewport.height || (this.viewport = ss, this.element.style.width = `${ss.width}px`, this.element.style.height = `${ss.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var ss;
        const Qs = null !== (ss = this.viewport) && void 0 !== ss ? ss : bQ,
          fs = this.root.getBoundingClientRect(),
          Ts = Math.min(fs.width / Qs.width, fs.height / Qs.height),
          ws = (fs.width - Qs.width * Ts) / 2,
          Ds = (fs.height - Qs.height * Ts) / 2;
        this.element.style.transform = `translate(${ws}px, ${Ds}px) scale(${Ts})`
      }
    }
    class XQ {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ss;
        this.urls = void 0, this.urls = new QQ(ss, "video URLs", Qs, fs)
      }
      reset(ss) {
        this.urls.reset(ss.flatMap((ss => {
          var Qs;
          return null !== (Qs = function(ss) {
            return "url" in ss ? null === ss.url ? null : {
              sequence: ss.sequence,
              url: ss.url
            } : void 0 === ss.partUrls ? null : {
              sequence: ss.sequence,
              partUrls: ss.partUrls
            }
          }(ss)) && void 0 !== Qs ? Qs : []
        })))
      }
      get(ss) {
        return this.urls.get(ss)
      }
      update(ss, Qs, fs) {
        this.urls.request(function(ss, Qs, fs, Ts) {
          return ss.filter((ss => ss.endMs > Qs && ss.startMs < Qs + fs && Ts(ss.sequence))).map((ss => ss.sequence))
        }(ss, Qs, 12e4 * Math.max(1, fs), (ss => this.urls.needs(ss))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function RQ(ss, Qs, fs) {
      const Ts = [];
      let ws = ss.length,
        Ds = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, ss.length)
      }, (() => (async () => {
        for (; Ds < ws;) {
          const ls = Ds++;
          try {
            Ts[ls] = await Qs(ss[ls], fs)
          } catch (Ks) {
            if (fs.aborted) throw Ks;
            console.warn(`Replay video part ${ls} failed to load; playing the parts before it.`, Ks), ws = Math.min(ws, ls)
          }
        }
      })()))), Ts.slice(0, ws)
    }

    function PQ(ss) {
      const Qs = [];
      let fs = 0;
      for (const Us of ss) Qs.push(fs), fs += Us.byteLength;
      let Ts = 0;
      const ws = fs => {
          for (; Qs[Ts] > fs;) Ts--;
          for (; Ts + 1 < Qs.length && Qs[Ts + 1] <= fs;) Ts++;
          return ss[Ts][fs - Qs[Ts]]
        },
        Ds = ss => ws(ss) * 2 ** 24 + 65536 * ws(ss + 1) + 256 * ws(ss + 2) + ws(ss + 3);
      let Ks = 0,
        ls = !1,
        Fs = !1,
        vs = 0;
      for (; Ks + 8 <= fs;) {
        const ss = String.fromCharCode(ws(Ks + 4), ws(Ks + 5), ws(Ks + 6), ws(Ks + 7));
        let Qs = Ds(Ks);
        if (1 === Qs) {
          if (Ks + 16 > fs) break;
          Qs = Ds(Ks + 8) * 2 ** 32 + Ds(Ks + 12)
        } else 0 === Qs && (Qs = fs - Ks);
        if (Qs < 8 || Ks + Qs > fs) break;
        Ks += Qs, "moov" === ss ? ls = !0 : "moof" === ss ? Fs = !0 : "mdat" === ss && Fs ? (Fs = !1, vs = Ks) : !Fs && vs > 0 && (vs = Ks)
      }
      return ls && vs > 0 ? vs : null
    }
    async function oQ(ss, Qs) {
      const fs = await fetch(ss, {
        signal: Qs
      });
      if (!fs.ok) throw new Error(`HTTP ${fs.status}`);
      return fs.arrayBuffer()
    }
    class SQ {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : oQ,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = ss, this.gH = Qs, this.blobs = new Map
      }
      get(ss, Qs) {
        const fs = sf(ss, Qs),
          Ts = this.blobs.get(fs);
        return void 0 === Ts ? null : (this.remember(fs, Ts), Ts)
      }
      async load(ss, Qs, fs) {
        const Ts = await RQ(Qs, this.fetchPart, fs),
          ws = function(ss) {
            const Qs = ss.map((ss => new Uint8Array(ss))),
              fs = PQ(Qs);
            return null === fs ? null : new Blob(function(ss, Qs) {
              const fs = [];
              let Ts = Qs;
              for (const ws of ss) {
                if (Ts <= 0) break;
                fs.push(ws.byteLength <= Ts ? ws : ws.subarray(0, Ts)), Ts -= ws.byteLength
              }
              return fs
            }(Qs, fs), {
              type: "video/mp4"
            })
          }(Ts);
        return null !== ws && Ts.length === Qs.length && this.remember(sf(ss, Qs.length), ws), ws
      }
      remember(ss, Qs) {
        this.blobs.delete(ss), this.blobs.set(ss, Qs), this.blobs.size > this.gH && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function sf(ss, Qs) {
      return `${ss}/${Qs}`
    }

    function Qf(ss) {
      const Qs = function(ss) {
        return ss.map(((Qs, fs) => {
          const Ts = ss[fs + 1];
          return void 0 === Ts ? Qs.endMs : Math.min(Qs.endMs, Ts.startMs)
        }))
      }(ss);
      return ss.map(((ss, fs) => ({
        ...ss,
        endMs: Qs[fs]
      }))).filter((ss => ss.endMs > ss.startMs))
    }

    function ff(ss, Qs) {
      let fs = 0,
        Ts = ss.length - 1;
      for (; fs <= Ts;) {
        const ws = fs + Ts >> 1,
          Ds = ss[ws];
        if (Qs < Ds.startMs) Ts = ws - 1;
        else {
          if (!(Qs >= Ds.endMs)) return Ds;
          fs = ws + 1
        }
      }
      return null
    }

    function Tf(ss, Qs) {
      return (Qs - ss.startMs) / 1e3
    }

    function wf(ss) {
      return Math.max(.4, .1 * ss)
    }

    function Df(ss) {
      return Math.max(.0625, Math.min(16, ss))
    }
    class Kf {
      constructor(ss, Qs, fs, Ts, ws, Ds, Ks) {
        this.still = Qs, this.clock = fs, this.frameDurationS = Ts, this.wallNowMs = ws, this.onLoadFailed = Ks, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new SQ, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = Qf(ss), this.segmentUrls = new XQ(Ds), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(ss) {
        var Qs, fs;
        const Ts = null !== (Qs = null !== (fs = ff(this.segments, ss)) && void 0 !== fs ? fs : this.segments.find((Qs => Qs.startMs > ss))) && void 0 !== Qs ? Qs : this.segments.at(-1);
        return void 0 === Ts ? null : {
          width: Ts.width,
          height: Ts.height
        }
      }
      failedAt(ss) {
        const Qs = ff(this.segments, ss);
        return null !== Qs && this.failed.has(Qs.sequence)
      }
      replaceSegments(ss, Qs) {
        for (const fs of this.slots.values()) this.release(fs);
        this.slots.clear(), this.failed.clear(), this.segments = Qf(ss), this.segmentUrls.reset(this.segments), this.still = Qs
      }
      update(ss) {
        var Qs, fs;
        this.segmentUrls.update(this.segments, ss, this.clock.speed);
        const Ts = ff(this.segments, ss),
          ws = function(ss, Qs) {
            const fs = ss.find((ss => ss.startMs > Qs));
            return void 0 === fs ? null : fs.startMs - Qs <= ("parts" in fs ? 15e3 : 8e3) ? fs : null
          }(this.segments, ss);
        this.evictExcept([Ts, ws, null !== (Qs = null === (fs = this.shown) || void 0 === fs ? void 0 : fs.segment) && void 0 !== Qs ? Qs : null]), null !== ws && this.getSlot(ws), this.showStill(null === Ts ? function(ss, Qs, fs) {
          if (null === Qs) return null;
          const Ts = ss.at(-1);
          return void 0 === Ts ? fs >= Qs.atMs - 1e4 ? Qs : null : fs >= Ts.endMs && Math.abs(Qs.atMs - Ts.endMs) <= 1e4 ? Qs : null
        }(this.segments, this.still, ss) : null);
        const Ds = null === Ts ? null : this.getSlot(Ts);
        if (null !== Ds) {
          this.sync(Ds, Tf(Ds.segment, ss)), Ds.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !Ds.video.seeking && this.show(Ds);
          for (const ss of this.slots.values()) ss === Ds || ss.video.paused || ss.video.pause()
        } else {
          null === Ts && this.show(null);
          for (const ss of this.slots.values()) ss.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: ss,
          sumAbsDriftMs: Qs,
          maxAbsDriftMs: fs,
          withinOneFrame: Ts,
          seeks: ws
        } = this.stats;
        return {
          frames: ss,
          meanAbsDriftMs: 0 === ss ? 0 : Qs / ss,
          maxAbsDriftMs: fs,
          withinOneFrame: 0 === ss ? 1 : Ts / ss,
          seeks: ws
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
      sync(ss, Qs) {
        const {
          video: fs
        } = ss;
        if (fs.seeking) return;
        const {
          playing: Ts,
          speed: ws
        } = this.clock, Ds = Ts && ws < 16, Ks = function(ss) {
          let {
            targetS: Qs,
            currentS: fs,
            playing: Ts,
            speed: ws,
            frameDurationS: Ds
          } = ss;
          const Ks = fs - Qs;
          if (!Ts) return Math.abs(Ks) > Ds / 2 ? {
            kind: "seek",
            mediaTimeS: Qs
          } : {
            kind: "none"
          };
          if (Math.abs(Ks) > wf(ws)) return {
            kind: "seek",
            mediaTimeS: Qs
          };
          if (Math.abs(Ks) < Ds / 4) return {
            kind: "rate",
            playbackRate: Df(ws)
          };
          const ls = ws - Ks / .5;
          return {
            kind: "rate",
            playbackRate: Df(Math.max(.5 * ws, Math.min(1.5 * ws, ls)))
          }
        }({
          targetS: Qs,
          currentS: fs.currentTime,
          playing: Ds,
          speed: ws,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === Ks.kind) {
          const Qs = this.seekLatencyS * ws,
            ls = Ts ? Ds ? Math.min(Qs, wf(ws) / 2) : Qs : 0;
          ss.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, Ds && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), fs.currentTime = Math.max(0, Ks.mediaTimeS + ls)
        } else "rate" === Ks.kind && Math.abs(fs.playbackRate - Ks.playbackRate) > .001 && (fs.playbackRate = Ks.playbackRate);
        Ds && fs.paused && fs.currentTime < fs.duration ? (fs.playbackRate = Df(ws), fs.play().catch((ss => {
          console.warn("Replay video refused to play.", ss)
        }))) : Ds || fs.paused || fs.pause()
      }
      getSlot(ss) {
        const Qs = this.slots.get(ss.sequence);
        if (void 0 !== Qs) return Qs;
        const fs = "parts" in ss ? this.blobs.get(ss.sequence, ss.parts) : null,
          Ts = null === fs ? this.segmentUrls.get(ss.sequence) : null;
        if ("pending" === Ts) return null;
        if ("failed" === Ts) return this.failed.has(ss.sequence) || (console.error(`Replay video segment ${ss.sequence} has no URLs to load.`), this.markFailed(ss)), null;
        const ws = document.createElement("video");
        ws.className = "brv-video", ws.muted = !0, ws.playsInline = !0, ws.preload = "auto", ws.disablePictureInPicture = !0;
        const Ds = {
          segment: ss,
          video: ws,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== fs ? this.playBlob(Ds, fs) : null !== Ts && ("url" in Ts ? ws.src = Ts.url : this.loadParts(Ds, Ts.partUrls)), ws.addEventListener("seeked", (() => {
          if (null !== Ds.seekStartedWallMs) {
            const ss = (this.wallNowMs() - Ds.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, ss), Ds.seekStartedWallMs = null
          }
        })), ws.addEventListener("loadeddata", (() => {
          this.slots.get(ss.sequence) === Ds && this.failed.delete(ss.sequence)
        })), ws.addEventListener("error", (() => {
          this.slots.get(ss.sequence) === Ds && (console.error(`Replay video segment ${ss.sequence} failed to load.`, ws.error), this.markFailed(ss))
        })), this.watchFrames(Ds), this.element.appendChild(ws), this.slots.set(ss.sequence, Ds), Ds
      }
      loadParts(ss, Qs) {
        this.blobs.load(ss.segment.sequence, Qs, ss.abort.signal).then((Qs => {
          if (this.slots.get(ss.segment.sequence) === ss) return null === Qs ? (console.error(`Replay video segment ${ss.segment.sequence} has no playable parts.`), void this.markFailed(ss.segment)) : void this.playBlob(ss, Qs)
        }), (Qs => {
          this.slots.get(ss.segment.sequence) === ss && (console.error(`Replay video segment ${ss.segment.sequence} failed to load.`, Qs), this.markFailed(ss.segment))
        }))
      }
      playBlob(ss, Qs) {
        ss.objectUrl = URL.createObjectURL(Qs), ss.video.src = ss.objectUrl
      }
      markFailed(ss) {
        this.failed.add(ss.sequence), this.onLoadFailed()
      }
      showStill(ss) {
        const Qs = null !== ss && ss.url !== this.failedStillUrl ? ss : null;
        null !== Qs && this.stillImage.getAttribute("src") !== Qs.url && (this.stillImage.src = Qs.url);
        const fs = null !== Qs && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        fs !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", fs), this.stillShown = fs)
      }
      show(ss) {
        var Qs;
        this.shown !== ss && (null === (Qs = this.shown) || void 0 === Qs || Qs.video.classList.remove("brv-video-shown"), null === ss || void 0 === ss || ss.video.classList.add("brv-video-shown"), this.shown = ss)
      }
      evictExcept(ss) {
        for (const [Qs, fs] of this.slots) ss.includes(fs.segment) || (this.release(fs), this.slots.delete(Qs))
      }
      release(ss) {
        this.shown === ss && (this.shown = null), ss.abort.abort(), ss.video.pause(), ss.video.removeAttribute("src"), ss.video.load(), ss.video.remove(), null !== ss.objectUrl && URL.revokeObjectURL(ss.objectUrl)
      }
      watchFrames(ss) {
        const {
          video: Qs
        } = ss;
        if ("function" !== typeof Qs.requestVideoFrameCallback) return;
        const fs = (Ts, ws) => {
          if (!this.slots.has(ss.segment.sequence)) return;
          const Ds = Qs.ownerDocument.defaultView,
            Ks = null === Ds ? 0 : Ds.performance.timeOrigin - performance.timeOrigin,
            ls = Tf(ss.segment, this.clock.timeAtWall(ws.expectedDisplayTime + Ks)),
            Fs = this.lastPresented,
            vs = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== Fs && Fs.slot === ss && vs && this.clock.playing && ws.mediaTime > Fs.mediaTimeS) {
            const ss = Math.abs(function(ss, Qs, fs) {
              return fs < ss ? 1e3 * (fs - ss) : 1e3 * Math.max(0, fs - Qs)
            }(Fs.mediaTimeS, ws.mediaTime, Fs.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += ss, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, ss), ss <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: ss,
            mediaTimeS: ws.mediaTime,
            clockMediaTimeS: ls
          }, Qs.requestVideoFrameCallback(fs)
        };
        Qs.requestVideoFrameCallback(fs)
      }
    }
    const lf = 1 / 30,
      Ff = ["#noa-canvas", "#noa-container"];
    class vf {
      constructor(ss, Qs) {
        var fs, Ts, ws, Ds, Ks, ls, Fs, vs;
        let Us = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.kH = () => {
          this.frame = requestAnimationFrame(this.kH);
          const ss = performance.now();
          this.applySkips();
          const Qs = this.clock.timeMs();
          this.annotations.update(Qs, this.clock.speed), this.videoLayer.update(Qs), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(Qs)) : this.domLayer.update(Qs, this.clock.playing, ss);
          const fs = this.getState();
          (null === this.lastState || function(ss, Qs) {
            return Object.keys(ss).some((fs => "positionMs" === fs ? Math.floor(ss.positionMs / 1e3) !== Math.floor(Qs.positionMs / 1e3) : ss[fs] !== Qs[fs]))
          }(fs, this.lastState)) && this.emitState(fs)
        };
        const Hs = () => performance.now();
        this.lowFps = null !== (fs = Us.lowFps) && void 0 !== fs ? fs : 25;
        const as = new zs(Qs.domEvents);
        this.timeline = new qs(Qs.windows.length > 0 ? Qs.windows : [is(Qs, as)]), this.chapters = [...Qs.chapters].sort(((ss, Qs) => ss.startMs - Qs.startMs)), this.annotations = new lQ(Qs, as, this.timeline, {
          inactivityThresholdMs: null !== (Ts = Us.inactivityThresholdMs) && void 0 !== Ts ? Ts : 1e4,
          loadTelemetryChunk: null !== (ws = Us.loadTelemetryChunk) && void 0 !== ws ? ws : null,
          telemetryUrls: null !== (Ds = Us.telemetryUrls) && void 0 !== Ds ? Ds : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new sQ(null !== (Ks = Us.refreshUrls) && void 0 !== Ks ? Ks : null, (ss => {
          this.videoLayer.replaceSegments(ms(ss.videoSegments), ss.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(ss.telemetryChunks)
        })), this.clock = new Vs(this.timeline.startMs, Hs), this.stage = new WQ(ss, (() => {
          var ss;
          null === (ss = this.domLayer) || void 0 === ss || ss.invalidateCanvasRect()
        })), this.videoLayer = new Kf(ms(Qs.videoSegments), Qs.still, this.clock, lf, Hs, null !== (ls = Us.segmentUrls) && void 0 !== ls ? ls : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = gQ.create(this.stage.element, Qs.domEvents, Qs.recordedPointer, as, null !== (Fs = Us.canvasSelectors) && void 0 !== Fs ? Fs : Ff, null !== (vs = Us.resourceHosts) && void 0 !== vs ? vs : [], this.videoLayer, (ss => {
          this.stage.setViewport(ss)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.kH()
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
        this.clock.pause(), this.seekBy(ss * lf * 1e3)
      }
      setSpeed(ss) {
        var Qs;
        this.clock.setSpeed(ss), null === (Qs = this.domLayer) || void 0 === Qs || Qs.setSpeed(ss), this.emit()
      }
      setSkipInactive(ss) {
        this.skipInactive = ss, this.emit()
      }
      goToChapter(ss) {
        const Qs = this.clock.timeMs(),
          fs = 1 === ss ? this.chapters.find((ss => ss.startMs > Qs + 500)) : this.chapters.findLast((ss => ss.startMs < Qs - 2e3));
        void 0 !== fs && this.seekToTime(fs.startMs)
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
        const Qs = this.clock.timeMs(),
          fs = this.timeline.nextPlayableTime(Qs);
        if (null === fs) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const Ts = this.skipInactive ? this.annotations.inactiveRanges.find((ss => fs >= ss.startMs && fs < ss.endMs - 500)) : void 0,
          ws = null !== (ss = null === Ts || void 0 === Ts ? void 0 : Ts.endMs) && void 0 !== ss ? ss : fs;
        ws !== Qs && this.seekToTime(ws)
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
        for (const Qs of this.listeners) Qs(ss)
      }
    }
    const Uf = 2500,
      Hf = 5;

    function af(ss) {
      let {
        label: Qs,
        Vl: fs,
        wide: Ts = !1
      } = ss;
      return (0, Ms.jsx)("span", {
        className: `brv-key${fs?" brv-key-held":""}${Ts?" brv-key-wide":""}`,
        children: Qs
      })
    }
    const Bf = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function Of(ss) {
      const [Qs, fs] = (0, Ts.useState)({
        bits: 0,
        presses: []
      });
      return (0, Ts.useEffect)((() => {
        let Qs = 0,
          Ts = "";
        const ws = () => {
          Qs = requestAnimationFrame(ws);
          const Ds = ss.timeline.toTime(ss.getPositionMs()),
            {
              actions: Ks,
              keys: ls
            } = ss.input,
            as = function(ss, Qs) {
              const fs = vs(ss, Qs);
              return fs < 0 ? 0 : ss[fs].bits
            }(Ks, Ds),
            Bs = function(ss, Qs, fs, Ts) {
              const ws = Math.floor(Qs / fs) * fs,
                Ds = new Map;
              for (let Ks = vs(ss, ws + fs); Ks >= 0 && ss[Ks].atMs >= ws; Ks--) {
                const Qs = ss[Ks];
                if (!Qs.down || !Qs.inPlay || Qs.atMs === ws + fs) continue;
                const Ts = {
                    code: Qs.code,
                    unbound: Fs(Qs)
                  },
                  ls = Us(Ts),
                  vs = Ds.get(ls);
                void 0 === vs ? Ds.set(ls, {
                  key: Ts,
                  presses: 1
                }) : vs.presses++
              }
              return [...Ds].sort(((ss, Qs) => Hs([ss[0], ss[1].presses], [Qs[0], Qs[1].presses]))).slice(0, Ts).map((ss => {
                let [, {
                  key: Qs
                }] = ss;
                return Qs
              }))
            }(ls, Ds, Uf, Hf),
            Os = `${as};${Bs.map((ss=>Us(ss))).join(",")}`;
          Os !== Ts && (Ts = Os, fs({
            bits: as,
            presses: Bs
          }))
        };
        return ws(), () => {
          cancelAnimationFrame(Qs)
        }
      }), [ss]), Qs
    }

    function Af(ss) {
      let {
        controller: Qs,
        labels: fs
      } = ss;
      const {
        bits: Ts,
        presses: ws
      } = Of(Qs), Ds = ss => function(ss, Qs) {
        return 0 !== (ss & 1 << Ks.indexOf(Qs))
      }(Ts, ss);
      return (0, Ms.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, Ms.jsx)("div", {
          className: "brv-input-slot",
          children: ws.map((ss => {
            const Qs = Bs(ss.code);
            return (0, Ms.jsx)("span", {
              className: ss.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: ss.unbound ? fs.unboundKey(Qs) : Qs
            }, Us(ss))
          }))
        }), (0, Ms.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, Ms.jsxs)("div", {
            className: "brv-keys",
            children: [(0, Ms.jsx)("div", {
              className: "brv-keys-row",
              children: (0, Ms.jsx)(af, {
                label: "W",
                Vl: Ds("forward")
              })
            }), (0, Ms.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, Ms.jsx)(af, {
                label: "A",
                Vl: Ds("left")
              }), (0, Ms.jsx)(af, {
                label: "S",
                Vl: Ds("backward")
              }), (0, Ms.jsx)(af, {
                label: "D",
                Vl: Ds("right")
              })]
            }), (0, Ms.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, Ms.jsx)(af, {
                label: "Shift",
                Vl: Ds("sprint")
              }), (0, Ms.jsx)(af, {
                label: "Ctrl",
                Vl: Ds("crouch")
              }), (0, Ms.jsx)(af, {
                label: "Space",
                Vl: Ds("jump"),
                wide: !0
              })]
            })]
          }), (0, Ms.jsx)("div", {
            className: "brv-mouse",
            children: Bf.map((ss => {
              let {
                action: Qs,
                className: fs
              } = ss;
              return (0, Ms.jsx)("span", {
                className: `${fs}${Ds(Qs)?" brv-key-held":""}`
              }, Qs)
            }))
          })]
        })]
      })
    }
    const Mf = {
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

    function yf(ss) {
      let {
        path: Qs
      } = ss;
      return (0, Ms.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, Ms.jsx)("path", {
          d: Qs
        })
      })
    }
    const ef = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function nf(ss) {
      let {
        label: Qs,
        onClick: fs,
        children: Ts
      } = ss;
      return (0, Ms.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: Qs,
        "aria-label": Qs,
        onClick: fs,
        children: Ts
      })
    }

    function Nf(ss) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === ss ? document.exitFullscreen() : ss.requestFullscreen()).catch((ss => {
        console.warn("Couldn't toggle fullscreen.", ss)
      }))
    }

    function Gf(ss) {
      let {
        data: Qs,
        className: fs,
        autoPlay: ws = !1,
        options: Ds,
        labels: Ks = Mf,
        onController: ls
      } = ss;
      const Fs = (0, Ts.useRef)(null),
        vs = (0, Ts.useRef)(null),
        Us = (0, Ts.useRef)(Ds);
      Us.current = Ds;
      const Hs = (0, Ts.useRef)(ws);
      Hs.current = ws;
      const as = (0, Ts.useRef)(ls);
      as.current = ls;
      const [Bs, Os] = (0, Ts.useState)(null), [As, ys] = (0, Ts.useState)(null), [ns, Ns] = (0, Ts.useState)(!0), cs = () => {
        Ns((ss => !ss))
      };
      (0, Ts.useEffect)((() => {
        var ss;
        ! function(ss) {
          if (null !== ss.getElementById(EQ)) return;
          const Qs = ss.createElement("style");
          Qs.id = EQ, Qs.textContent = YQ, ss.head.appendChild(Qs)
        }(document);
        const fs = new vf(Fs.current, Qs, Us.current),
          Ts = fs.subscribe(ys);
        return Os(fs), null === (ss = as.current) || void 0 === ss || ss.call(as, fs), Hs.current && fs.play(), vs.current.focus({
          preventScroll: !0
        }), () => {
          var ss;
          Ts(), fs.destroy(), null === (ss = as.current) || void 0 === ss || ss.call(as, null)
        }
      }), [Qs]);
      const Cs = null !== Bs && Bs.input.inputRecorded,
        ks = null === Bs || null === As ? void 0 : Bs.chapters.findLast((ss => Bs.timeline.toPosition(ss.startMs) <= As.positionMs));
      return (0, Ms.jsxs)("div", {
        ref: vs,
        className: void 0 === fs ? "brv-player" : `brv-player ${fs}`,
        tabIndex: 0,
        onKeyDown: ss => {
          if (ss.target instanceof HTMLSelectElement) return;
          if (" " === ss.key && ss.target !== ss.currentTarget && ss.target instanceof HTMLButtonElement) return;
          const Qs = function(ss) {
            let {
              key: Qs,
              shiftKey: fs,
              ctrlKey: Ts,
              metaKey: ws,
              altKey: Ds
            } = ss;
            if (Ts || ws || Ds) return null;
            const Ks = Number(Qs) - 1;
            if (/^[1-9]$/.test(Qs) && Ks < Is.length) return {
              type: "setSpeed",
              speed: Is[Ks]
            };
            switch (Qs.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: fs ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: fs ? 1e3 : 5e3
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
                  type: "chapter", direction: fs ? -1 : 1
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
          null !== Qs && null !== Bs && null !== As && (ss.preventDefault(), function(ss, Qs, fs, Ts) {
            switch (Qs.type) {
              case "togglePlay":
                ss.togglePlay();
                break;
              case "seekBy":
                ss.seekBy(Qs.deltaMs);
                break;
              case "stepFrame":
                ss.stepFrame(Qs.direction);
                break;
              case "setSpeed":
                ss.setSpeed(Qs.speed);
                break;
              case "chapter":
                ss.goToChapter(Qs.direction);
                break;
              case "toggleSkipInactive":
                ss.setSkipInactive(!fs.skipInactive);
                break;
              case "toggleFullscreen":
                Nf(Ts.root);
                break;
              case "toggleKeys":
                Ts.toggleKeys()
            }
          }(Bs, Qs, As, {
            root: ss.currentTarget,
            toggleKeys: cs
          }))
        },
        children: [(0, Ms.jsxs)("div", {
          ref: Fs,
          className: "brv-viewport",
          onClick: () => {
            null === Bs || void 0 === Bs || Bs.togglePlay()
          },
          children: [null !== As && null !== As.notice && (0, Ms.jsx)("div", {
            className: "brv-overlay",
            children: Ks[As.notice]
          }), null !== Bs && ns && Cs && (0, Ms.jsx)(Af, {
            controller: Bs,
            labels: Ks
          })]
        }), null !== Bs && null !== As && (0, Ms.jsxs)(Ms.Fragment, {
          children: [(0, Ms.jsx)(Gs, {
            controller: Bs,
            frames: Bs.frames,
            input: Bs.input,
            markers: Bs.markers,
            inactiveRanges: Bs.inactiveRanges,
            videoGaps: Bs.videoGaps,
            labels: Ks
          }), Bs.chapters.length > 1 && (0, Ms.jsx)("div", {
            className: "brv-chapters",
            children: Bs.chapters.map((ss => (0, Ms.jsxs)("button", {
              type: "button",
              className: ss === ks ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                Bs.seekToPosition(Bs.timeline.toPosition(ss.startMs))
              },
              children: [ss.label, " \xb7 ", es(ss.endMs - ss.startMs)]
            }, ss.startMs)))
          }), (0, Ms.jsxs)("div", {
            className: "brv-controls",
            children: [(0, Ms.jsx)(nf, {
              label: As.playing ? Ks.pause : Ks.play,
              onClick: () => {
                Bs.togglePlay()
              },
              children: (0, Ms.jsx)(yf, {
                path: As.playing ? ef.pause : ef.play
              })
            }), (0, Ms.jsxs)("span", {
              className: "brv-time",
              children: [es(As.positionMs), " / ", es(As.durationMs)]
            }), (0, Ms.jsx)("select", {
              className: "brv-speed",
              value: As.speed,
              title: `${Ks.speed} (1-${Is.length})`,
              "aria-label": Ks.speed,
              onChange: ss => {
                Bs.setSpeed(Number(ss.target.value))
              },
              children: Is.map((ss => (0, Ms.jsxs)("option", {
                value: ss,
                children: [ss, "x"]
              }, ss)))
            }), (0, Ms.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": As.skipInactive,
              title: `${Ks.skipInactive} (S)`,
              onClick: () => {
                Bs.setSkipInactive(!As.skipInactive)
              },
              children: [(0, Ms.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), Ks.skipInactive]
            }), Cs && (0, Ms.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": ns,
              title: `${Ks.keys} (I)`,
              onClick: cs,
              children: [(0, Ms.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), Ks.keys]
            }), document.fullscreenEnabled && (0, Ms.jsx)(nf, {
              label: Ks.fullscreen,
              onClick: () => {
                Nf(vs.current)
              },
              children: (0, Ms.jsx)(yf, {
                path: ef.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var jf = fs(6193);
    const Cf = ["bloxd.io", window.location.hostname];

    function kf(ss) {
      let {
        gameAnalyticsId: Qs,
        recordingId: fs,
        userContext: ws,
        autoPlay: Ds
      } = ss;
      const {
        t: Ks
      } = (0, ks.D)(), [ls, Fs] = (0, Ts.useState)({
        status: "loading"
      }), [vs, Us] = (0, Ts.useState)(0), Hs = (0, Ts.useMemo)((() => function(ss) {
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
          fps: Qs => ss("studio:replayFps", {
            fps: Qs
          }),
          keys: ss("studio:replayKeys"),
          unboundKey: Qs => ss("studio:replayUnboundKey", {
            key: Qs
          }),
          unboundKeys: Qs => ss("studio:replayUnboundKeys", {
            keys: Qs
          })
        }
      }(Ks)), [Ks]), as = (0, Ts.useMemo)((() => ({
        resourceHosts: Cf,
        loadTelemetryChunk: ts.C,
        refreshUrls: async () => (0, ts.u)(await jf.b.getReplay(ws, Qs, fs)),
        segmentUrls: {
          load: async ss => (await jf.b.getReplaySegmentUrls(ws, Qs, fs, ss, [])).videoSegments,
          maxSequences: us.b
        },
        telemetryUrls: {
          load: async ss => (await jf.b.getReplaySegmentUrls(ws, Qs, fs, [], ss)).telemetrySegments,
          maxSequences: us.g
        }
      })), [Qs, fs]);
      return (0, Ts.useEffect)((() => {
        let ss = !1;
        return Fs({
          status: "loading"
        }), (0, ts.G)({
          getReplay: () => jf.b.getReplay(ws, Qs, fs),
          loadDomEvents: ts.z,
          onPreparing: () => {
            Fs({
              status: "preparing"
            })
          },
          wait: ss => new Promise((Qs => {
            setTimeout(Qs, ss)
          })),
          isCancelled: () => ss
        }).then((Qs => {
          if (!ss && null !== Qs) {
            const ss = (0, ts.v)(Qs.replay, Qs.domEvents, (ss => Ks("studio:replayVisit", {
              number: ss
            })));
            Fs({
              status: "loaded",
              value: ss
            })
          }
        })).catch((Qs => {
          console.error("Failed to load studio replay", Qs), ss || Fs({
            status: "error",
            message: (0, ts.o)(Qs, Ks("studio:replayLoadFailed"))
          })
        })), () => {
          ss = !0
        }
      }), [Qs, fs, vs]), "loading" === ls.status ? (0, Ms.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, Ms.jsx)(Zs.c, {})
      }) : "preparing" === ls.status ? (0, Ms.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, Ms.jsx)(Zs.c, {}), Ks("studio:replayPreparing")]
      }) : "error" === ls.status ? (0, Ms.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [ls.message, (0, Ms.jsx)(Ls.P, {
          onClick: () => {
            Us((ss => ss + 1))
          },
          children: Ks("general:tryAgain")
        })]
      }) : (0, Ms.jsx)(Gf, {
        className: "StudioReplayPlayer",
        data: ls.value,
        labels: Hs,
        options: as,
        autoPlay: Ds || vs > 0
      })
    }

    function hf(ss) {
      let {
        onPlay: Qs
      } = ss;
      const {
        t: fs
      } = (0, ks.D)();
      return (0, Ms.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": fs("general:play"),
        onClick: Qs,
        children: (0, Ms.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, Ms.jsx)(ds.e, {
            name: "play"
          })
        })
      })
    }
    const Zf = ts.S.replay,
      Lf = ts.S.filters,
      df = ts.S.endedAt,
      tf = {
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
      Jf = {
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

    function rf(ss) {
      let {
        item: Qs,
        selected: fs,
        onSelect: Ts
      } = ss;
      const {
        t: ws
      } = (0, ks.D)(), Ks = (0, ts.r)(Qs);
      return (0, Ms.jsxs)("button", {
        type: "button",
        className: Ds()("StudioReplayListItem", {
          StudioReplayListItemSelected: fs
        }),
        onClick: Ts,
        children: [(0, Ms.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, Ms.jsx)("span", {
            children: (0, ts.k)(Qs.startedAtMs)
          }), (0, Ms.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: es(Qs.inGameDurationMs)
          })]
        }), Ks.length > 0 && (0, Ms.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: Ks.map((ss => (0, Ms.jsx)("span", {
            className: Ds()("StudioReplayTag", `StudioReplayTag-${ss}`),
            children: ws(Jf[ss])
          }, ss)))
        })]
      })
    }

    function uf(ss) {
      let {
        gameAnalyticsId: Qs,
        userContext: fs,
        availability: Ts
      } = ss;
      const {
        t: ws
      } = (0, ks.D)();
      return "on" === Ts ? (0, Ms.jsx)(If, {
        gameAnalyticsId: Qs,
        userContext: fs
      }) : "failed" === Ts ? (0, Ms.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Ms.jsx)(ds.e, {
          name: "face-dizzy"
        }), ws("studio:replaysStartFailed"), (0, Ms.jsx)(Ls.P, {
          onClick: () => {
            Cs.e.startNow()
          },
          children: ws("general:tryAgain")
        })]
      }) : (0, Ms.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, Ms.jsx)(Zs.c, {})
      })
    }

    function If(ss) {
      var Qs, fs;
      let {
        gameAnalyticsId: ws,
        userContext: Ks
      } = ss;
      const {
        t: ls
      } = (0, ks.D)(), Fs = function(ss, Qs) {
        const {
          t: fs
        } = (0, ks.D)(), [ws, Ds] = (0, Ts.useState)({
          status: "loading"
        });
        return (0, Ts.useEffect)((() => {
          let Ts = !1;
          return Ds({
            status: "loading"
          }), jf.b.listReplays(Qs, ss).then((ss => {
            Ts || Ds({
              status: "loaded",
              value: ss
            })
          })).catch((ss => {
            console.error("Failed to list studio replays", ss), Ts || Ds({
              status: "error",
              message: (0, ts.o)(ss, fs("studio:replaysLoadFailed"))
            })
          })), () => {
            Ts = !0
          }
        }), [ss]), ws
      }(ws, Ks), [vs, Us] = (0, hs.l)(), Hs = (0, ts.N)(vs.get(Lf)), as = (0, ts.K)(vs.get(df)), Bs = vs.get(Zf), Os = "loaded" === Fs.status ? (0, ts.e)(Fs.value.recordings, Hs, as) : [], As = "loaded" === Fs.status ? (0, ts.U)(Fs.value.recordings, Os, Bs) : [], ys = null !== (Qs = null !== Bs && void 0 !== Bs ? Bs : null === (fs = As[0]) || void 0 === fs ? void 0 : fs.recordingId) && void 0 !== Qs ? Qs : null, [es, ns] = (0, Ts.useState)(Bs), [Ns, cs] = (0, Ts.useState)(!1), Gs = (0, Ts.useRef)(null), Cs = (0, Ts.useRef)(null !== Bs), us = (0, Ts.useRef)(null);

      function Is(ss) {
        ss === es && ss === ys || (us.current = null, Cs.current = !0, cs(!0), ns(ss), Us((Qs => {
          (0, hs.h)(Qs, Zf, ss)
        }), {
          push: !0
        }))
      }

      function ps(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        ys !== es && (us.current = ys), Us((fs => {
          (0, hs.h)(fs, Zf, ys), (0, hs.h)(fs, Lf, (0, ts.h)(ss)), Qs && (0, hs.h)(fs, df, null)
        }))
      }
      if ((0, Ts.useEffect)((() => {
          null !== Bs && Bs !== us.current && ns(Bs)
        }), [Bs]), (0, Ts.useEffect)((() => {
          Cs.current && null !== Gs.current && (Cs.current = !1, Gs.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [es, Fs.status]), "loading" === Fs.status) return (0, Ms.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, Ms.jsx)(Zs.c, {})
      });
      if ("error" === Fs.status) return (0, Ms.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Ms.jsx)(ds.e, {
          name: "face-dizzy"
        }), Fs.message]
      });
      const {
        recordings: xs,
        dailyQuota: qs
      } = Fs.value;
      if (0 === xs.length) return (0, Ms.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Ms.jsx)(ds.e, {
          name: "video"
        }), ls(0 === qs ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const ms = ts.P.filter((ss => xs.some((Qs => (0, ts.J)(Qs, ss))))),
        is = ys !== es;
      return (0, Ms.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, Ms.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== as && (0, Ms.jsxs)(Ls.P, {
            active: !0,
            onClick: () => {
              ps(Hs, !0)
            },
            children: [ls("studio:replaysFilterEndedAt", {
              minutes: (0, rs.x)(as.minute, as.orLonger ? as.minute : 1 / 0)
            }), (0, Ms.jsx)(ds.e, {
              name: "xmark"
            })]
          }), ms.map((ss => (0, Ms.jsx)(Ls.P, {
            active: Hs.includes(ss),
            onClick: () => {
              ! function(ss) {
                ps(Hs.includes(ss) ? Hs.filter((Qs => Qs !== ss)) : [...Hs, ss])
              }(ss)
            },
            children: ls(tf[ss])
          }, ss))), qs > 0 && (0, Ms.jsx)("span", {
            className: "StudioReplaysQuota",
            children: ls("studio:replaysQuota", {
              count: qs
            })
          })]
        }), (0, Ms.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, Ms.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === Os.length && (0, Ms.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [ls("studio:replaysNoMatch"), (0, Ms.jsx)(Ls.P, {
                onClick: () => {
                  ps([], !0)
                },
                children: ls("studio:replaysClearFilters")
              })]
            }), As.map((ss => (0, Ms.jsx)(rf, {
              item: ss,
              selected: ss.recordingId === ys,
              onSelect: () => {
                Is(ss.recordingId)
              }
            }, ss.recordingId)))]
          }), null !== ys && (0, Ms.jsxs)("div", {
            ref: Gs,
            className: Ds()("StudioReplayViewer", {
              StudioReplayViewerWaiting: is
            }),
            children: [!is && (0, Ms.jsx)(kf, {
              gameAnalyticsId: ws,
              recordingId: ys,
              userContext: Ks,
              autoPlay: Ns
            }, ys), is && (0, Ms.jsx)(hf, {
              onPlay: () => {
                Is(ys)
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