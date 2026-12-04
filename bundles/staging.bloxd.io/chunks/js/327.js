export const id = 327;
export const ids = [327];
export const modules = {
  44233: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      default: () => ld
    });
    var fs = xs(66),
      Bs = xs(1311),
      Gs = xs.n(Bs);
    const Ys = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      Xs = 3e3;

    function rs(ss) {
      return ss.down && ss.inPlay && !ss.bound
    }

    function Es(ss, ds) {
      let xs = 0,
        fs = ss.length;
      for (; xs < fs;) {
        const Bs = xs + fs >> 1;
        ss[Bs].atMs <= ds ? xs = Bs + 1 : fs = Bs
      }
      return xs - 1
    }

    function qs(ss) {
      let {
        code: ds,
        unbound: xs
      } = ss;
      return `${ds}:${xs}`
    }

    function Ns(ss, ds) {
      return ds[1] - ss[1] || (ss[0] < ds[0] ? -1 : 1)
    }
    const Ks = {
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

    function ws(ss) {
      var ds;
      const xs = Ks[ss];
      if (void 0 !== xs) return xs;
      const fs = null !== (ds = /^(?:Key|Digit)(.)$/.exec(ss)) && void 0 !== ds ? ds : /^Numpad(.+)$/.exec(ss);
      return null !== fs ? ss.startsWith("Numpad") ? `Num ${fs[1]}` : fs[1] : ss
    }
    const Ls = 250,
      Vs = 60;
    var Fs = xs(1518);
    const is = 6;

    function Os(ss) {
      const ds = Math.max(0, Math.floor(ss / 1e3)),
        xs = Math.floor(ds / 3600),
        fs = Math.floor(ds % 3600 / 60),
        Bs = String(ds % 60).padStart(2, "0");
      return xs > 0 ? `${xs}:${String(fs).padStart(2,"0")}:${Bs}` : `${fs}:${Bs}`
    }

    function ps(ss, ds) {
      return getComputedStyle(ss).getPropertyValue(ds).trim()
    }

    function us(ss, ds) {
      switch (ss.kind) {
        case "note":
          return ss.label;
        case "hidden":
          return ds.tabHidden;
        default:
          return ds[ss.kind]
      }
    }

    function gs(ss) {
      let {
        draw: ds,
        className: xs
      } = ss;
      const Bs = (0, fs.useRef)(null);
      return (0, fs.useEffect)((() => {
        const ss = Bs.current,
          xs = ss.getContext("2d");
        if (null === ds || null === xs) return;
        const {
          clientWidth: fs,
          clientHeight: Gs
        } = ss, Ys = window.devicePixelRatio;
        ss.width = Math.round(fs * Ys), ss.height = Math.round(Gs * Ys), xs.setTransform(Ys, 0, 0, Ys, 0, 0), ds(xs, fs, Gs, ss)
      }), [ds]), (0, Fs.jsx)("canvas", {
        ref: Bs,
        className: xs
      })
    }

    function es(ss) {
      let {
        controller: ds,
        frames: xs,
        input: Bs,
        markers: Gs,
        inactiveRanges: Ys,
        videoGaps: Es,
        labels: qs
      } = ss;
      const {
        timeline: Ks
      } = ds, es = (0, fs.useRef)(null), [Rs, Ss] = (0, fs.useState)(0), [bs, Ws] = (0, fs.useState)(null), cs = (0, fs.useRef)(null), Hs = Math.max(1, Ks.durationMs);
      ! function(ss, ds, xs) {
        (0, fs.useEffect)((() => {
          let fs = 0,
            Bs = NaN;
          const Gs = () => {
            var Ys;
            fs = requestAnimationFrame(Gs);
            const Xs = (null !== (Ys = ds.current) && void 0 !== Ys ? Ys : ss.getPositionMs()) / Math.max(1, ss.timeline.durationMs) * 100;
            Xs !== Bs && (Bs = Xs, xs.current.style.setProperty("--brv-position", `${Xs}%`))
          };
          return Gs(), () => {
            cancelAnimationFrame(fs)
          }
        }), [ss])
      }(ds, cs, es), (0, fs.useEffect)((() => {
        const ss = es.current,
          ds = new ResizeObserver((() => {
            Ss(ss.clientWidth)
          }));
        return ds.observe(ss), () => {
          ds.disconnect()
        }
      }), []);
      const vs = (0, fs.useMemo)((() => 0 === Rs ? null : function(ss, ds, xs) {
          const fs = Math.max(1, Math.min(xs, Math.floor(ds.durationMs / Ls))),
            Bs = ds.durationMs / fs,
            Gs = new Array(fs).fill(0);
          for (const Ys of ss) ds.contains(Ys.atMs) && Gs[Math.min(fs - 1, Math.floor(ds.toPosition(Ys.atMs) / Bs))]++;
          return {
            bucketMs: Bs,
            fps: Gs.map((ss => 0 === ss ? null : 1e3 * ss / Bs))
          }
        }(xs, Ks, Math.round(Rs))), [xs, Ks, Rs]),
        Us = ds.lowFps,
        Ts = (0, fs.useMemo)((() => null === vs ? null : (ss, ds, xs, fs) => {
          ! function(ss, ds, xs, fs, Bs, Gs) {
            ss.clearRect(0, 0, xs, fs);
            const Ys = xs / ds.fps.length;
            ds.fps.forEach(((ds, xs) => {
              if (null === ds) return;
              const Xs = Math.max(1, Math.min(ds, Vs) / Vs * fs);
              ss.fillStyle = ds < Bs ? Gs.lowFps : Gs.fps, ss.fillRect(xs * Ys, fs - Xs, Math.max(1, Ys), Xs)
            }))
          }(ss, vs, ds, xs, Us, {
            fps: ps(fs, "--brv-fps"),
            lowFps: ps(fs, "--brv-low-fps")
          })
        }), [vs, Us]),
        ys = (0, fs.useMemo)((() => {
          if (0 === Rs || !Bs.inputRecorded) return null;
          const ss = function(ss, ds, xs) {
            const fs = Math.max(1, ds.durationMs) / xs,
              Bs = new Array(xs).fill(0),
              Gs = new Array(xs).fill(0);
            for (const Ys of ss) {
              if (!Ys.down || !ds.contains(Ys.atMs)) continue;
              const ss = Math.min(xs - 1, Math.floor(ds.toPosition(Ys.atMs) / fs));
              Bs[ss]++, rs(Ys) && Gs[ss]++
            }
            return {
              presses: Bs,
              unbound: Gs
            }
          }(Bs.keys, Ks, Math.max(1, Math.round(Rs)));
          return (ds, xs, fs, Bs) => {
            ! function(ss, ds, xs, fs, Bs) {
              ss.clearRect(0, 0, xs, fs);
              const Gs = xs / ds.presses.length;
              ds.presses.forEach(((xs, Ys) => {
                if (0 === xs) return;
                const Xs = ds.unbound[Ys] > 0;
                ss.globalAlpha = Xs ? 1 : Math.min(1, .35 + .15 * xs), ss.fillStyle = Xs ? Bs.unbound : Bs.presses, ss.fillRect(Ys * Gs, 0, Math.max(Xs ? 2 : 1, Gs), fs)
              })), ss.globalAlpha = 1
            }(ds, ss, xs, fs, {
              presses: ps(Bs, "--brv-key-press"),
              unbound: ps(Bs, "--brv-key-unbound")
            })
          }
        }), [Bs, Ks, Rs]),
        Zs = (0, fs.useMemo)((() => function(ss) {
          const ds = [];
          for (const fs of ss) {
            var xs;
            if (!rs(fs)) continue;
            let ss = ds.at(-1);
            (void 0 === ss || fs.atMs - ss.endMs > Xs) && (ss = {
              startMs: fs.atMs,
              endMs: fs.atMs,
              counts: new Map
            }, ds.push(ss)), ss.endMs = fs.atMs, ss.counts.set(fs.code, (null !== (xs = ss.counts.get(fs.code)) && void 0 !== xs ? xs : 0) + 1)
          }
          return ds.map((ss => {
            let {
              startMs: ds,
              endMs: xs,
              counts: fs
            } = ss;
            return {
              startMs: ds,
              endMs: xs,
              keys: [...fs].sort(Ns)
            }
          }))
        }(Bs.keys.filter((ss => Ks.contains(ss.atMs))))), [Bs.keys, Ks]),
        Cs = ss => Ks.toPosition(ss) / Hs * 100,
        As = ss => Cs(ss) / 100 * Rs,
        zs = ss => {
          const ds = es.current.getBoundingClientRect();
          return {
            px: ss - ds.left,
            positionMs: Math.max(0, Math.min(ds.width, ss - ds.left)) / ds.width * Hs
          }
        },
        as = null === bs || 0 === Rs ? null : {
          px: bs,
          positionMs: Math.max(0, Math.min(Rs, bs)) / Rs * Hs
        },
        ls = null === as || null === vs ? null : function(ss, ds) {
          const xs = Math.max(0, Math.min(ss.fps.length - 1, Math.floor(ds / ss.bucketMs))),
            fs = ss.fps[xs];
          return null === fs ? null : Math.round(fs)
        }(vs, as.positionMs),
        os = null !== as && Es.some((ss => as.px >= As(ss.startMs) && as.px < As(ss.endMs))),
        ms = null === as ? void 0 : Gs.find((ss => {
          var ds;
          return as.px >= As(ss.atMs) - is && as.px <= As(null !== (ds = ss.endMs) && void 0 !== ds ? ds : ss.atMs) + is
        })),
        Is = null === as ? void 0 : Zs.find((ss => as.px >= As(ss.startMs) - is && as.px <= As(ss.endMs) + is));
      return (0, Fs.jsxs)("div", {
        ref: es,
        className: Bs.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: ss => {
          ss.currentTarget.setPointerCapture(ss.pointerId);
          const ds = zs(ss.clientX);
          Ws(ds.px), cs.current = ds.positionMs
        },
        onPointerMove: ss => {
          const ds = zs(ss.clientX);
          Ws(ds.px), null !== cs.current && (cs.current = ds.positionMs)
        },
        onPointerUp: ss => {
          null !== cs.current && (ds.seekToPosition(zs(ss.clientX).positionMs), cs.current = null)
        },
        onPointerCancel: () => {
          cs.current = null, Ws(null)
        },
        onPointerLeave: () => {
          Ws(null)
        },
        children: [(0, Fs.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, Fs.jsx)(gs, {
            draw: Ts,
            className: "brv-seekbar-canvas"
          }), Ys.map((ss => {
            const ds = Cs(ss.startMs);
            return (0, Fs.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${ds}%`,
                width: Cs(ss.endMs) - ds + "%"
              }
            }, ss.startMs)
          })), Es.map((ss => {
            const ds = Cs(ss.startMs);
            return (0, Fs.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${ds}%`,
                width: Cs(ss.endMs) - ds + "%"
              }
            }, ss.startMs)
          })), (0, Fs.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== as && (0, Fs.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: as.px
            }
          })]
        }), Bs.inputRecorded && (0, Fs.jsx)(gs, {
          draw: ys,
          className: "brv-seekbar-input"
        }), (0, Fs.jsx)("div", {
          className: "brv-seekbar-markers",
          children: Gs.map(((ss, ds) => {
            var xs;
            const fs = Cs(ss.atMs),
              Bs = void 0 !== ss.endMs;
            return (0, Fs.jsx)("div", {
              className: `brv-marker brv-marker-${ss.kind}${Bs?" brv-marker-range":""}`,
              style: {
                left: `${fs}%`,
                width: Bs ? Cs(null !== (xs = ss.endMs) && void 0 !== xs ? xs : ss.atMs) - fs + "%" : void 0
              }
            }, ds)
          }))
        }), (0, Fs.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== as && (0, Fs.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: as.px
          },
          children: [Os(as.positionMs), null !== ls && ` \xb7 ${qs.fps(ls)}`, void 0 !== ms && ` \xb7 ${us(ms,qs)}`, os && ` \xb7 ${qs.videoGap}`, void 0 !== Is && ` \xb7 ${qs.unboundKeys((Qs=Is.keys,Qs.map((ss=>{let[ds,xs]=ss;return xs>1?`${ws(ds)} \xd7${xs}`:ws(ds)})).join(", ")))}`]
        })]
      });
      var Qs
    }
    var Rs = xs(6131),
      Ss = xs(1418),
      bs = xs(5963),
      Ws = xs(1787),
      cs = xs(1774),
      Hs = xs(1676),
      vs = xs(8267),
      Us = xs(6872),
      Ts = xs(6869);
    const ys = [.5, 1, 2, 4, 8, 16];
    var Zs = xs(44239);

    function Cs(ss) {
      const ds = ss.filter((ss => ss.endMs > ss.startMs)).sort(((ss, ds) => ss.startMs - ds.startMs)),
        xs = [];
      for (const fs of ds) {
        const ss = xs.at(-1);
        void 0 !== ss && fs.startMs <= ss.endMs ? ss.endMs = Math.max(ss.endMs, fs.endMs) : xs.push({
          ...fs
        })
      }
      return xs
    }
    class As {
      constructor(ss) {
        this.pL = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.pL = Cs(ss), this.positionStarts = [];
        let ds = 0;
        for (const xs of this.pL) this.positionStarts.push(ds), ds += xs.endMs - xs.startMs;
        this.durationMs = ds
      }
      get startMs() {
        var ss, ds;
        return null !== (ss = null === (ds = this.pL[0]) || void 0 === ds ? void 0 : ds.startMs) && void 0 !== ss ? ss : 0
      }
      get endMs() {
        var ss, ds;
        return null !== (ss = null === (ds = this.pL.at(-1)) || void 0 === ds ? void 0 : ds.endMs) && void 0 !== ss ? ss : 0
      }
      toPosition(ss) {
        for (let ds = 0; ds < this.pL.length; ds++) {
          const xs = this.pL[ds];
          if (ss < xs.endMs) return this.positionStarts[ds] + Math.max(0, ss - xs.startMs)
        }
        return this.durationMs
      }
      toTime(ss) {
        const ds = Math.max(0, Math.min(this.durationMs, ss));
        for (let xs = this.pL.length - 1; xs >= 0; xs--)
          if (ds >= this.positionStarts[xs]) return this.pL[xs].startMs + (ds - this.positionStarts[xs]);
        return this.startMs
      }
      contains(ss) {
        return this.pL.some((ds => ss >= ds.startMs && ss < ds.endMs))
      }
      nextPlayableTime(ss) {
        for (const ds of this.pL) {
          if (ss < ds.startMs) return ds.startMs;
          if (ss < ds.endMs) return ss
        }
        return null
      }
    }

    function zs(ss) {
      return [...ss].sort(((ss, ds) => ss.startMs - ds.startMs))
    }

    function as(ss, ds) {
      let xs = 1 / 0,
        fs = -1 / 0;
      const Bs = ss => {
        xs = Math.min(xs, ss), fs = Math.max(fs, ss)
      };
      for (const Gs of [...ss.videoSegments, ...ss.telemetryChunks]) Bs(Gs.startMs), Bs(Gs.endMs);
      for (const Gs of ss.domEvents) Bs(ds.toEpoch(Gs.timestamp));
      return xs < fs ? {
        startMs: xs,
        endMs: fs
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class ls {
      constructor(ss, ds) {
        this.wallNowMs = ds, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = ss, this.anchorWallMs = ds()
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
    const os = "bloxd-clock";
    class ms {
      constructor(ss) {
        this.samples = void 0, this.samples = [];
        for (const xs of ss) {
          var ds;
          const ss = xs.data;
          xs.type === Zs.b.Custom && (null === ss || void 0 === ss ? void 0 : ss.tag) === os && "number" === typeof(null === (ds = ss.payload) || void 0 === ds ? void 0 : ds.epochMs) && this.samples.push({
            domMs: xs.timestamp,
            offsetMs: ss.payload.epochMs - xs.timestamp
          })
        }
        this.samples.sort(((ss, ds) => ss.domMs - ds.domMs))
      }
      toEpoch(ss) {
        return ss + this.offsetAtDom(ss)
      }
      toDom(ss) {
        return ss - this.offsetAtDom(ss)
      }
      offsetAtDom(ss) {
        var ds, xs;
        let fs = 0,
          Bs = this.samples.length - 1;
        for (; fs < Bs;) {
          const ds = Math.ceil((fs + Bs) / 2);
          this.samples[ds].domMs <= ss ? fs = ds : Bs = ds - 1
        }
        return null !== (ds = null === (xs = this.samples[fs]) || void 0 === xs ? void 0 : xs.offsetMs) && void 0 !== ds ? ds : 0
      }
    }
    const Is = new Set([Zs.c.MouseMove, Zs.c.MouseInteraction, Zs.c.Scroll, Zs.c.Input, Zs.c.TouchMove, Zs.c.Drag]),
      Qs = "bloxd-active",
      ks = "player_death",
      Ps = "error",
      ns = {
        $exception: "error",
        [Ps]: "error",
        death: "death",
        [ks]: "death"
      };

    function Ms(ss, ds, xs) {
      return function(ss, ds) {
        const xs = [];
        for (const fs of ss) {
          let ss = fs.startMs;
          for (const Bs of ds) Bs.endMs <= ss || Bs.startMs >= fs.endMs || (Bs.startMs > ss && xs.push({
            startMs: ss,
            endMs: Bs.startMs
          }), ss = Math.max(ss, Bs.endMs));
          ss < fs.endMs && xs.push({
            startMs: ss,
            endMs: fs.endMs
          })
        }
        return xs
      }(function(ss) {
        const ds = [];
        for (const xs of ss) {
          const ss = ds.at(-1);
          void 0 !== ss && xs.atMs - ss.endMs <= 5e3 ? ss.endMs = xs.atMs : ds.push({
            startMs: xs.atMs,
            endMs: xs.atMs
          })
        }
        return ds
      }(ss), Cs([...ds, ...xs])).filter((ss => ss.endMs - ss.startMs >= 1e3))
    }

    function ts(ss) {
      var ds, xs, fs;
      return ss.type === Zs.b.IncrementalSnapshot ? Is.has(null !== (xs = null === (fs = ss.data) || void 0 === fs ? void 0 : fs.source) && void 0 !== xs ? xs : -1) : ss.type === Zs.b.Custom && (null === (ds = ss.data) || void 0 === ds ? void 0 : ds.tag) === Qs
    }
    const hs = {
        [Zs.e.MouseDown]: "mouse",
        [Zs.e.TouchStart]: "touch"
      },
      Ds = {
        [Zs.e.MouseUp]: "mouse",
        [Zs.e.TouchEnd]: "touch",
        [Zs.e.TouchCancel]: "touch"
      };

    function sj(ss) {
      var ds, xs;
      const fs = ss.data;
      if (ss.type !== Zs.b.IncrementalSnapshot || (null === fs || void 0 === fs ? void 0 : fs.source) !== Zs.c.MouseInteraction) return null;
      const Bs = hs[null !== (ds = fs.type) && void 0 !== ds ? ds : -1],
        Gs = null !== Bs && void 0 !== Bs ? Bs : Ds[null !== (xs = fs.type) && void 0 !== xs ? xs : -1];
      return void 0 === Gs ? null : {
        kind: 1 === fs.pointerType ? "touch" : Gs,
        change: void 0 === Bs ? -1 : 1
      }
    }

    function jj(ss) {
      var ds;
      return ss.type === Zs.b.IncrementalSnapshot && (null === (ds = ss.data) || void 0 === ds ? void 0 : ds.source) === Zs.c.Scroll
    }

    function dj(ss, ds, xs) {
      const fs = [],
        Bs = {},
        Gs = (ss, ds) => {
          const xs = Bs[ss];
          void 0 !== xs && (fs.push({
            startMs: xs.sinceMs,
            endMs: Math.min(ds, xs.sinceMs + 6e4)
          }), delete Bs[ss])
        };
      let Ys = 0;
      const Xs = ss => {
        for (; Ys < xs.length && xs[Ys].startMs <= ss; Ys++) Gs("mouse", xs[Ys].startMs), Gs("touch", xs[Ys].startMs)
      };
      for (const rs of ss) {
        const ss = ds.toEpoch(rs.timestamp);
        Xs(ss);
        for (const ds of ["mouse", "touch"]) void 0 !== Bs[ds] && ss - Bs[ds].sinceMs > 6e4 && Gs(ds, ss);
        if (jj(rs)) Gs("touch", ss);
        else {
          const ds = sj(rs),
            xs = null === ds ? void 0 : Bs[ds.kind];
          1 === (null === ds || void 0 === ds ? void 0 : ds.change) && void 0 === xs ? Bs[ds.kind] = {
            count: 1,
            sinceMs: ss
          } : null !== ds && void 0 !== xs && (xs.count += ds.change, 0 === xs.count && Gs(ds.kind, ss))
        }
        ts(rs) && fs.push({
          startMs: ss,
          endMs: ss
        })
      }
      return Xs(1 / 0), Gs("mouse", 1 / 0), Gs("touch", 1 / 0), fs.sort(((ss, ds) => ss.startMs - ds.startMs))
    }

    function xj(ss, ds) {
      const xs = [];
      for (const Ys of ss)
        if (Ys.type === Zs.b.Custom) {
          var fs;
          const ss = null === (fs = Ys.data) || void 0 === fs ? void 0 : fs.tag,
            Bs = void 0 === ss ? void 0 : ns[ss];
          void 0 !== Bs && xs.push({
            kind: Bs,
            atMs: ds.toEpoch(Ys.timestamp)
          })
        } else if (Ys.type === Zs.b.Plugin) {
        var Bs, Gs;
        const ss = Ys.data;
        "rrweb/console@1" !== (null === ss || void 0 === ss ? void 0 : ss.plugin) || "error" !== (null === (Bs = ss.payload) || void 0 === Bs ? void 0 : Bs.level) && "assert" !== (null === (Gs = ss.payload) || void 0 === Gs ? void 0 : Gs.level) || xs.push({
          kind: "error",
          atMs: ds.toEpoch(Ys.timestamp)
        })
      }
      return xs
    }
    const fj = 3e6;
    class Jj {
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : fj;
        this.fetchUrls = ss, this.onUrls = ds, this.wallNowMs = xs, this.refreshableAfterMs = fs, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = xs()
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
        const ds = this.wallNowMs();
        this.lastRefreshWallMs = ds;
        let xs = !1;
        ss().then((ss => {
          this.destroyed || (this.urlsFetchedAtWallMs = ds, this.onUrls(ss))
        })).catch((ss => {
          console.error("Failed to refresh the replay's URLs.", ss), xs = !0
        })).finally((() => {
          this.inFlight = !1, xs && this.request()
        }))
      }
    }
    class Bj {
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : fj;
        this.source = ss, this.description = ds, this.wallNowMs = xs, this.refreshableAfterMs = fs, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(ss) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const ds = this.wallNowMs();
        for (const xs of ss) this.entries.set(xs.sequence, {
          urls: xs,
          fetchedAtWallMs: ds
        })
      }
      get(ss) {
        const ds = this.getFresh(ss);
        return null !== ds ? ds : null === this.source || this.unavailable.has(ss) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(ss) {
        return null === this.getFresh(ss) && !this.unavailable.has(ss)
      }
      request(ss) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const ds = ss.filter((ss => this.needs(ss)));
        ds.length > 0 && this.fetch(this.source, ds.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(ss) {
        const ds = this.entries.get(ss);
        return void 0 === ds ? null : null === this.source || this.wallNowMs() - ds.fetchedAtWallMs < this.refreshableAfterMs ? ds.urls : null
      }
      fetch(ss, ds) {
        this.inFlight = !0;
        const xs = this.wallNowMs();
        ss.load(ds).then((ss => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const fs = new Set;
          for (const ds of ss) this.entries.set(ds.sequence, {
            urls: ds,
            fetchedAtWallMs: xs
          }), fs.add(ds.sequence);
          for (const xs of ds) fs.has(xs) || (console.warn(`Replay sequence ${xs} has no ${this.description}.`), this.unavailable.add(xs))
        })).catch((ss => {
          console.error(`Failed to fetch the replay's ${this.description}.`, ss), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class Gj {
      constructor(ss, ds, xs, fs) {
        let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          Ys = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : fj;
        this.load = ds, this.onLoaded = xs, this.onFailed = fs, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = Yj([]), this.hidden = [], this.destroyed = !1, this.chunks = [...ss].sort(((ss, ds) => ss.startMs - ds.startMs)).map((ss => ({
          chunk: ss,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new Bj(Bs, "telemetry URLs", Gs, Ys), this.urls.reset(Ej(ss))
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
      update(ss, ds, xs) {
        if (null === this.load || this.destroyed) return;
        const fs = ds.toPosition(ss),
          Bs = ds.toTime(fs - 1e4),
          Gs = ds.toTime(fs + 6e4 * Math.max(1, xs)),
          Ys = ds.toTime(fs + 12e4 * Math.max(1, xs)),
          Xs = this.chunks.filter((ss => "idle" === ss.status && ss.chunk.endMs >= Bs && ss.chunk.startMs <= Ys)).sort(((ds, xs) => qj(ss, ds.chunk) - qj(ss, xs.chunk)));
        this.urls.request(Xs.flatMap((ss => {
          var ds;
          let {
            chunk: xs
          } = ss;
          return null !== (ds = xs.sequence) && void 0 !== ds ? ds : []
        })));
        for (const rs of Xs) {
          if (this.loading >= 3) return;
          const ss = rs.chunk.startMs <= Gs ? this.getUrl(rs.chunk) : null;
          null !== ss && this.startLoad(rs, ss, this.load)
        }
      }
      replaceUrls(ss) {
        this.urls.reset(Ej(ss));
        for (const ds of this.chunks) {
          const xs = ss.find((ss => ss.startMs === ds.chunk.startMs && ss.endMs === ds.chunk.endMs));
          void 0 !== xs && (ds.chunk = xs, "failed" === ds.status && (ds.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(ss) {
        var ds;
        if (void 0 === ss.sequence) return null !== (ds = ss.url) && void 0 !== ds ? ds : null;
        const xs = this.urls.get(ss.sequence);
        return "string" === typeof xs ? null : xs.url
      }
      startLoad(ss, ds, xs) {
        ss.status = "loading", ss.attempts++, this.loading++, xs(ds).then((ds => {
          this.destroyed || (ss.status = "loaded", ss.telemetry = ds, this.merge(), this.onLoaded())
        })).catch((ds => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${ss.chunk.startMs}-${ss.chunk.endMs}.`, ds), ss.status = ss.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const ss = function(ss) {
          const ds = [];
          let xs = !1;
          for (const fs of ss) {
            const ss = ds.at(-1);
            if (null === fs.telemetry) {
              xs = !1;
              continue
            }
            const Bs = Xj(fs.telemetry, fs.chunk);
            void 0 !== ss && xs && fs.chunk.startMs <= ss.endMs + 1e3 ? (ss.telemetry.push(Bs), ss.endMs = fs.chunk.endMs) : (ds.push({
              telemetry: [Bs],
              endMs: fs.chunk.endMs
            }), xs = !0)
          }
          return ds.map((ss => ({
            telemetry: rj(Yj(ss.telemetry), ss.endMs),
            endMs: ss.endMs
          })))
        }(this.chunks);
        this.merged = Yj(ss.map((ss => ss.telemetry))), this.hidden = ss.flatMap((ss => function(ss, ds) {
          const xs = [];
          let fs = null;
          for (const {
              atMs: Bs,
              event: Gs
            }
            of ss.events) "hidden" === Gs && null === fs ? fs = Bs : "visible" === Gs && null !== fs && (xs.push({
            startMs: fs,
            endMs: Bs
          }), fs = null);
          return null !== fs && xs.push({
            startMs: fs,
            endMs: ds
          }), Cs(xs)
        }(ss.telemetry, ss.endMs)))
      }
    }

    function Yj(ss) {
      return {
        inputRecorded: ss.some((ss => ss.keys.length > 0)),
        frames: ss.flatMap((ss => ss.frames)),
        states: ss.flatMap((ss => ss.states)),
        events: ss.flatMap((ss => ss.events)),
        actions: ss.flatMap((ss => ss.actions)),
        keys: ss.flatMap((ss => ss.keys))
      }
    }

    function Xj(ss, ds) {
      const {
        actions: xs
      } = ss;
      return !ss.inputRecorded || xs.length > 0 && xs[0].atMs <= ds.startMs + 1 ? ss : {
        ...ss,
        actions: [{
          atMs: ds.startMs,
          bits: 0
        }, ...xs]
      }
    }

    function rj(ss, ds) {
      const xs = ss.actions.at(-1);
      return void 0 === xs || 0 === xs.bits ? ss : {
        ...ss,
        actions: [...ss.actions, {
          atMs: ds,
          bits: 0
        }]
      }
    }

    function Ej(ss) {
      return ss.flatMap((ss => {
        let {
          sequence: ds,
          url: xs
        } = ss;
        return void 0 === ds || void 0 === xs ? [] : [{
          sequence: ds,
          url: xs
        }]
      }))
    }

    function qj(ss, ds) {
      return ss < ds.startMs ? ds.startMs - ss : ss > ds.endMs ? 2 * (ss - ds.endMs) : 0
    }
    class Nj {
      constructor(ss, ds, xs, fs) {
        this.data = ss, this.domClock = ds, this.timeline = xs, this.options = fs, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new Gj(ss.telemetryChunks, fs.loadTelemetryChunk, (() => {
          this.rebuild()
        }), fs.onTelemetryFailed, fs.telemetryUrls), this.rebuild()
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
      update(ss, ds) {
        this.telemetry.update(ss, this.timeline, ds)
      }
      replaceTelemetryUrls(ss) {
        this.telemetry.replaceUrls(ss)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(ss) {
        return this.telemetry.hiddenRanges.some(Kj(ss))
      }
      isVideoGapAt(ss) {
        return this.videoGapRanges.some(Kj(ss))
      }
      rebuild() {
        const ss = this.telemetry.telemetry,
          ds = this.telemetry.hiddenRanges;
        var xs, fs;
        this.videoGapRanges = Ms(ss.frames, this.data.videoSegments, ds), null !== this.activity && (xs = this.activity.hidden, fs = ds, xs.length === fs.length && xs.every(((ss, ds) => ss.startMs === fs[ds].startMs && ss.endMs === fs[ds].endMs))) || (this.activity = {
          hidden: ds,
          pL: dj(this.data.domEvents, this.domClock, ds)
        }), this.inactiveRangeList = function(ss, ds, xs, fs) {
          const Bs = [...ds];
          if (ss.length > 0) {
            let ds = xs.startMs;
            for (const Gs of [...ss, {
                startMs: xs.endMs,
                endMs: xs.endMs
              }]) {
              const ss = Gs.startMs - 1e3;
              ss - ds >= fs && Bs.push({
                startMs: ds,
                endMs: ss
              }), ds = Math.max(ds, Gs.endMs)
            }
          }
          return Cs(Bs).filter((ss => ss.endMs - ss.startMs >= fs))
        }(this.activity.pL, ds, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(ss) {
          const {
            timeline: ds
          } = ss;
          return [...xj(ss.domEvents, ss.domClock), ...ss.telemetry.events.filter((ss => {
            let {
              event: ds
            } = ss;
            return "contextLost" === ds
          })).map((ss => {
            let {
              atMs: ds
            } = ss;
            return {
              kind: "graphicsCrash",
              atMs: ds
            }
          })), ...ss.hidden.map((ss => ({
            kind: "hidden",
            atMs: ss.startMs,
            endMs: ss.endMs
          }))), ...ss.extraMarkers].filter((ss => ss.atMs >= ds.startMs && ss.atMs <= ds.endMs && (ds.contains(ss.atMs) || ds.contains(ss.atMs - 1)))).sort(((ss, ds) => ss.atMs - ds.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: ss,
          extraMarkers: this.data.markers,
          hidden: ds,
          timeline: this.timeline
        })
      }
    }

    function Kj(ss) {
      return ds => ss >= ds.startMs && ss < ds.endMs
    }
    class wj {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (ss, ds, xs) => {
            let {
              replayer: fs
            } = xs;
            this.record(ss), ds && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(fs)
            })))
          }
        }
      }
      settle(ss) {
        const ds = ss.iframe.contentDocument;
        if (null === ds || void 0 === ds || !ds.documentElement.classList.contains("rrweb-paused")) return;
        const xs = ss.getMetaData().startTime + ss.getCurrentTime();
        ! function(ss, ds, xs, fs) {
          for (const Bs of ss) {
            const ss = Bs.effect,
              Gs = xs.get(ds.getId(ss.target)),
              Ys = void 0 === Gs ? 1 / 0 : fs - Gs,
              Xs = Math.min(Math.max(Ys, Number(Bs.currentTime)), Number(ss.getComputedTiming().endTime));
            Number.isFinite(Xs) && (Bs.currentTime = Xs)
          }
        }(ds.getAnimations(), ss.getMirror(), this.addedAt, xs)
      }
      record(ss) {
        if (ss.type === Zs.b.FullSnapshot) this.addedAt.clear();
        else if (ss.type === Zs.b.IncrementalSnapshot && ss.data.source === Zs.c.Mutation) {
          for (const {
              id: ds
            }
            of ss.data.removes) this.addedAt.delete(ds);
          for (const {
              node: ds
            }
            of ss.data.adds) this.addedAt.set(ds.id, ss.timestamp)
        }
      }
    }
    const Lj = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      Vj = new Set(["srcset", "imagesrcset"]),
      Fj = new Set(["to", "from", "by", "values"]),
      ij = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      Oj = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      pj = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      uj = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      gj = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      ej = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      Rj = /^data:image\/(?!svg)/i,
      Sj = "about:invalid";

    function bj(ss, ds) {
      let {
        hosts: xs
      } = ds, fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Bs = ss.trim();
      if (/[\\\u0000-\u001f]/.test(Bs)) return !1;
      if (!ej.test(Bs)) return !0;
      let Gs;
      try {
        Gs = new URL(Bs.startsWith("//") ? `https:${Bs}` : Bs)
      } catch {
        return !1
      }
      return "data:" === Gs.protocol ? fs ? "text/css" !== Bs.slice(5).split(/[,;]/)[0].trim().toLowerCase() : Rj.test(Bs) : "blob:" === Gs.protocol || ("http:" === Gs.protocol || "https:" === Gs.protocol) && xs.some((ss => Gs.hostname === ss || Gs.hostname.endsWith(`.${ss}`)))
    }

    function Wj(ss, ds) {
      return ss.replace(Oj, (function(ss) {
        for (var xs = arguments.length, fs = new Array(xs > 1 ? xs - 1 : 0), Bs = 1; Bs < xs; Bs++) fs[Bs - 1] = arguments[Bs];
        if (bj(fs.slice(0, 7).find((ss => "string" === typeof ss)), ds, !0)) return ss;
        const Gs = ss.slice(0, 4).toLowerCase();
        return "url(" === Gs ? `url("${Sj}")` : "@imp" === Gs ? `@import "${Sj}"` : `"${Sj}"`
      }))
    }

    function cj(ss) {
      return gj.test(ss.replace(Oj, '""'))
    }

    function Hj(ss) {
      let ds = "between";
      for (let xs = 0; xs < ss.length; xs++) {
        const fs = ss[xs];
        if ("/" === fs && "*" === ss[xs + 1]) {
          if (xs = ss.indexOf("*/", xs + 2), -1 === xs) return "open";
          xs++, ds = "between"
        } else if ('"' === fs || "'" === fs) {
          for (xs++; xs < ss.length && ss[xs] !== fs && !/[\n\r\f]/.test(ss[xs]); xs++) "\\" === ss[xs] && xs++;
          if (xs >= ss.length) return "open";
          ds = "token"
        } else "\\" === fs ? (xs++, ds = "token") : ";" === fs || "{" === fs || "}" === fs ? ds = "between" : /\s/.test(fs) || (ds = "token")
      }
      return ds
    }

    function vj(ss, ds) {
      const xs = Wj(ss, ds);
      if (cj(xs) || "open" === Hj(xs)) return "";
      if (!xs.includes("\\")) return xs;
      const fs = function(ss) {
        return ss.replace(uj, ((ss, ds, xs) => void 0 !== ds ? String.fromCodePoint(Math.min(parseInt(ds, 16), 1114111)) : null !== xs && void 0 !== xs ? xs : ""))
      }(xs);
      return Wj(fs, ds) !== fs || cj(fs) ? "" : xs
    }

    function Uj(ss, ds) {
      const xs = pj.test(ss) ? vj(ss, ds) : ss;
      return xs.split("/* rr_split */").every((ss => "between" === Hj(ss))) ? xs : ""
    }

    function Tj(ss, ds, xs) {
      if ("string" === typeof ds) {
        const fs = ss.toLowerCase();
        if (ij.has(fs)) return null;
        if (Vj.has(fs)) return function(ss, ds) {
          return ss.split(",").every((ss => {
            const xs = ss.trim().split(/\s+/)[0];
            return void 0 === xs || "" === xs || bj(xs, ds)
          }))
        }(ds, xs) ? ds : null;
        if (Fj.has(fs)) {
          return ds.split(";").every((ss => bj(ss, xs))) ? Tj("", ds, xs) : null
        }
        return Lj.has(fs) ? bj(ds, xs) ? ds : null : "_csstext" === fs ? Uj(ds, xs) : pj.test(ds) ? vj(ds, xs) : ds
      }
      if (Array.isArray(ds)) return ds.map((ss => Tj("", ss, xs)));
      if (null !== ds && "object" === typeof ds) {
        const fs = "style" === ss.toLowerCase(),
          Bs = {};
        for (const [ss, Ys] of Object.entries(ds)) Bs[ss] = Tj(fs ? "" : ss, Ys, xs);
        const {
          id: Gs
        } = Bs;
        if ("number" === typeof Gs && xs.styleTextIds.has(Gs))
          for (const ss of ["textContent", "value"]) {
            const ds = Bs[ss];
            "string" === typeof ds && (Bs[ss] = Uj(ds, xs))
          }
        return Bs
      }
      return ds
    }

    function yj(ss, ds) {
      const xs = (ss, fs) => {
        if (null === ss || "object" !== typeof ss) return;
        const Bs = ss;
        if (ds(Bs, fs), Array.isArray(Bs.childNodes))
          for (const ds of Bs.childNodes) xs(ds, Bs.id)
      };
      for (const fs of ss) {
        const ss = fs.data;
        if (fs.type === Zs.b.FullSnapshot) xs(null === ss || void 0 === ss ? void 0 : ss.node, null);
        else if (fs.type === Zs.b.IncrementalSnapshot && Array.isArray(null === ss || void 0 === ss ? void 0 : ss.adds))
          for (const ds of ss.adds) xs(null === ds || void 0 === ds ? void 0 : ds.node, null === ds || void 0 === ds ? void 0 : ds.parentId)
      }
    }

    function Zj(ss) {
      const ds = new Set,
        xs = [];
      yj(ss, ((ss, fs) => {
        let {
          id: Bs,
          tagName: Gs
        } = ss;
        "number" === typeof Bs && ("string" === typeof Gs && "style" === Gs.toLowerCase() && ds.add(Bs), xs.push({
          id: Bs,
          parentId: fs
        }))
      }));
      const fs = new Set;
      for (const {
          id: Bs,
          parentId: Gs
        }
        of xs) "number" === typeof Gs && ds.has(Gs) && fs.add(Bs);
      return fs
    }
    const Cj = {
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
      Aj = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      zj = "(min-width: 0px)",
      aj = "(not (min-width: 0px))",
      lj = /@media\b[^{;]*/gi,
      oj = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      mj = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      Ij = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function Qj(ss) {
      const ds = ss.attributes,
        xs = null === ds || void 0 === ds ? void 0 : ds.rel,
        fs = null === ds || void 0 === ds ? void 0 : ds.href;
      return "link" === ss.tagName && "string" === typeof xs && xs.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof fs ? fs : null
    }

    function kj(ss) {
      const ds = new Map;
      yj(ss, (ss => {
        const xs = Qj(ss);
        null !== xs && ds.set(ss.id, xs)
      }));
      const xs = new Map;
      for (const Bs of ss) {
        const ss = Bs.data;
        if (Bs.type === Zs.b.IncrementalSnapshot && (null === ss || void 0 === ss ? void 0 : ss.source) === Zs.c.Mutation)
          for (const Bs of null !== (fs = ss.attributes) && void 0 !== fs ? fs : []) {
            var fs;
            const ss = Bs.attributes._cssText,
              Gs = ds.get(Bs.id);
            "string" !== typeof ss || void 0 === Gs || xs.has(Gs) || xs.set(Gs, ss)
          }
      }
      return xs
    }

    function Pj(ss, ds, xs) {
      var fs;
      if ("string" === typeof ss) {
        if (!ds) return ss;
        const fs = function(ss) {
          return ss.replace(mj, "$1-webkit-mask-clip: $3; $2")
        }(ss);
        return null === xs.pointer ? fs : function(ss, ds) {
          return ss.replace(lj, (ss => ss.replace(oj, ((ss, xs, fs) => {
            const Bs = xs.toLowerCase(),
              Gs = Cj[ds][Bs];
            if (void 0 === fs) return "none" === Gs ? aj : zj;
            const Ys = fs.toLowerCase();
            return Aj[Bs].includes(Ys) ? Ys === Gs ? zj : aj : ss
          }))))
        }(fs, xs.pointer)
      }
      if (Array.isArray(ss)) {
        let ds = !1;
        const fs = ss.map((ss => {
          const fs = Pj(ss, !1, xs);
          return ds ||= fs !== ss, fs
        }));
        return ds ? fs : ss
      }
      if (null === ss || "object" !== typeof ss) return ss;
      const Bs = function(ss, ds) {
          const xs = ss.attributes,
            fs = Qj(ss),
            Bs = null !== fs && void 0 === (null === xs || void 0 === xs ? void 0 : xs._cssText) ? ds.sheets.get(fs) : void 0;
          return void 0 === Bs ? ss : {
            ...ss,
            attributes: {
              ...xs,
              _cssText: Bs
            }
          }
        }(ss, xs),
        {
          id: Gs
        } = Bs,
        Ys = "number" === typeof Gs && xs.styleTextIds.has(Gs);
      let Xs = null;
      for (const [rs, Es] of Object.entries(Bs)) {
        const ss = Pj(Es, Ij.has(rs) || Ys && ("textContent" === rs || "value" === rs), xs);
        ss !== Es && (Xs ??= {
          ...Bs
        }, Xs[rs] = ss)
      }
      return null !== (fs = Xs) && void 0 !== fs ? fs : Bs
    }
    const nj = "brv-styles",
      Mj = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      tj = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${Mj.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class hj {
      static create(ss, ds, xs, fs, Bs, Gs, Ys, Xs) {
        if (!ds.some((ss => ss.type === Zs.b.FullSnapshot))) return null;
        const rs = function(ss, ds) {
          const xs = {
            sheets: kj(ss),
            styleTextIds: Zj(ss),
            pointer: ds
          };
          return ss.map((ss => {
            if (ss.type !== Zs.b.FullSnapshot && ss.type !== Zs.b.IncrementalSnapshot) return ss;
            const ds = Pj(ss.data, !1, xs);
            return ds === ss.data ? ss : {
              ...ss,
              data: ds
            }
          }))
        }(function(ss, ds) {
          const xs = {
            hosts: ds,
            styleTextIds: Zj(ss)
          };
          return ss.map((ss => ss.type === Zs.b.Meta ? ss : {
            ...ss,
            data: Tj("data", ss.data, xs)
          }))
        }(ds, Gs), xs);
        return new hj(ss, rs, fs, Bs, Ys, Xs)
      }
      constructor(ss, ds, xs, fs, Bs, Gs) {
        var Ys, Xs, rs, Es;
        this.domClock = xs, this.canvasSelectors = fs, this.videoLayer = Bs, this.replayer = void 0, this.pausedAnimations = new wj, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (Ys = null === (Xs = ds[0]) || void 0 === Xs ? void 0 : Xs.timestamp) && void 0 !== Ys ? Ys : 0, this.lastDomMs = null !== (rs = null === (Es = ds.at(-1)) || void 0 === Es ? void 0 : Es.timestamp) && void 0 !== rs ? rs : 0, this.replayer = new Zs.f(ds, {
          root: ss,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: Mj
        }), this.replayer.on("resize", (ss => {
          const {
            width: ds,
            height: xs
          } = ss;
          Gs({
            width: ds,
            height: xs
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(ss, ds) {
        const xs = this.domOffsetAt(ss);
        ds ? this.replayer.play(xs) : this.replayer.pause(xs), this.lastDomCheckMs = performance.now()
      }
      update(ss, ds, xs) {
        xs - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = xs, this.placeVideoOverCanvas()), ds && xs - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = xs, this.checkDrift(ss))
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
        const ds = this.domOffsetAt(ss);
        ds >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - ds) > 400 && this.replayer.play(ds)
      }
      placeVideoOverCanvas() {
        const ss = this.replayer.iframe.contentDocument,
          ds = null === ss ? null : function(ss, ds) {
            for (const xs of ds) {
              const ds = ss.querySelector(xs);
              if (null !== ds) return ds
            }
            return null
          }(ss, this.canvasSelectors),
          xs = this.videoLayer.element;
        null !== ds ? (xs.previousSibling !== ds && ds.after(xs), xs.style.display = "", xs.style.left = `${ds.offsetLeft}px`, xs.style.top = `${ds.offsetTop}px`, xs.style.width = `${ds.offsetWidth}px`, xs.style.height = `${ds.offsetHeight}px`) : xs.style.display = "none"
      }
    }
    const Dj = {
      width: 1280,
      height: 720
    };
    class sd {
      constructor(ss, ds) {
        this.root = ss, this.onViewportChanged = ds, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", ss.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(ss)
      }
      setViewport(ss) {
        var ds;
        null === ss || ss.width <= 0 || ss.height <= 0 || ss.width === (null === (ds = this.viewport) || void 0 === ds ? void 0 : ds.width) && ss.height === this.viewport.height || (this.viewport = ss, this.element.style.width = `${ss.width}px`, this.element.style.height = `${ss.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var ss;
        const ds = null !== (ss = this.viewport) && void 0 !== ss ? ss : Dj,
          xs = this.root.getBoundingClientRect(),
          fs = Math.min(xs.width / ds.width, xs.height / ds.height),
          Bs = (xs.width - ds.width * fs) / 2,
          Gs = (xs.height - ds.height * fs) / 2;
        this.element.style.transform = `translate(${Bs}px, ${Gs}px) scale(${fs})`
      }
    }
    class jd {
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fj;
        this.urls = void 0, this.urls = new Bj(ss, "video URLs", ds, xs)
      }
      reset(ss) {
        this.urls.reset(ss.flatMap((ss => {
          var ds;
          return null !== (ds = function(ss) {
            return "url" in ss ? null === ss.url ? null : {
              sequence: ss.sequence,
              url: ss.url
            } : void 0 === ss.partUrls ? null : {
              sequence: ss.sequence,
              partUrls: ss.partUrls
            }
          }(ss)) && void 0 !== ds ? ds : []
        })))
      }
      get(ss) {
        return this.urls.get(ss)
      }
      update(ss, ds, xs) {
        this.urls.request(function(ss, ds, xs, fs) {
          return ss.filter((ss => ss.endMs > ds && ss.startMs < ds + xs && fs(ss.sequence))).map((ss => ss.sequence))
        }(ss, ds, 12e4 * Math.max(1, xs), (ss => this.urls.needs(ss))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function dd(ss, ds, xs) {
      const fs = [];
      let Bs = ss.length,
        Gs = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, ss.length)
      }, (() => (async () => {
        for (; Gs < Bs;) {
          const Xs = Gs++;
          try {
            fs[Xs] = await ds(ss[Xs], xs)
          } catch (Ys) {
            if (xs.aborted) throw Ys;
            console.warn(`Replay video part ${Xs} failed to load; playing the parts before it.`, Ys), Bs = Math.min(Bs, Xs)
          }
        }
      })()))), fs.slice(0, Bs)
    }

    function xd(ss) {
      const ds = [];
      let xs = 0;
      for (const qs of ss) ds.push(xs), xs += qs.byteLength;
      let fs = 0;
      const Bs = xs => {
          for (; ds[fs] > xs;) fs--;
          for (; fs + 1 < ds.length && ds[fs + 1] <= xs;) fs++;
          return ss[fs][xs - ds[fs]]
        },
        Gs = ss => Bs(ss) * 2 ** 24 + 65536 * Bs(ss + 1) + 256 * Bs(ss + 2) + Bs(ss + 3);
      let Ys = 0,
        Xs = !1,
        rs = !1,
        Es = 0;
      for (; Ys + 8 <= xs;) {
        const ss = String.fromCharCode(Bs(Ys + 4), Bs(Ys + 5), Bs(Ys + 6), Bs(Ys + 7));
        let ds = Gs(Ys);
        if (1 === ds) {
          if (Ys + 16 > xs) break;
          ds = Gs(Ys + 8) * 2 ** 32 + Gs(Ys + 12)
        } else 0 === ds && (ds = xs - Ys);
        if (ds < 8 || Ys + ds > xs) break;
        Ys += ds, "moov" === ss ? Xs = !0 : "moof" === ss ? rs = !0 : "mdat" === ss && rs ? (rs = !1, Es = Ys) : !rs && Es > 0 && (Es = Ys)
      }
      return Xs && Es > 0 ? Es : null
    }
    async function fd(ss, ds) {
      const xs = await fetch(ss, {
        signal: ds
      });
      if (!xs.ok) throw new Error(`HTTP ${xs.status}`);
      return xs.arrayBuffer()
    }
    class Jd {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fd,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = ss, this.capacity = ds, this.blobs = new Map
      }
      get(ss, ds) {
        const xs = Bd(ss, ds),
          fs = this.blobs.get(xs);
        return void 0 === fs ? null : (this.remember(xs, fs), fs)
      }
      async load(ss, ds, xs) {
        const fs = await dd(ds, this.fetchPart, xs),
          Bs = function(ss) {
            const ds = ss.map((ss => new Uint8Array(ss))),
              xs = xd(ds);
            return null === xs ? null : new Blob(function(ss, ds) {
              const xs = [];
              let fs = ds;
              for (const Bs of ss) {
                if (fs <= 0) break;
                xs.push(Bs.byteLength <= fs ? Bs : Bs.subarray(0, fs)), fs -= Bs.byteLength
              }
              return xs
            }(ds, xs), {
              type: "video/mp4"
            })
          }(fs);
        return null !== Bs && fs.length === ds.length && this.remember(Bd(ss, ds.length), Bs), Bs
      }
      remember(ss, ds) {
        this.blobs.delete(ss), this.blobs.set(ss, ds), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function Bd(ss, ds) {
      return `${ss}/${ds}`
    }

    function Gd(ss) {
      const ds = function(ss) {
        return ss.map(((ds, xs) => {
          const fs = ss[xs + 1];
          return void 0 === fs ? ds.endMs : Math.min(ds.endMs, fs.startMs)
        }))
      }(ss);
      return ss.map(((ss, xs) => ({
        ...ss,
        endMs: ds[xs]
      }))).filter((ss => ss.endMs > ss.startMs))
    }

    function Yd(ss, ds) {
      let xs = 0,
        fs = ss.length - 1;
      for (; xs <= fs;) {
        const Bs = xs + fs >> 1,
          Gs = ss[Bs];
        if (ds < Gs.startMs) fs = Bs - 1;
        else {
          if (!(ds >= Gs.endMs)) return Gs;
          xs = Bs + 1
        }
      }
      return null
    }

    function Xd(ss, ds) {
      return (ds - ss.startMs) / 1e3
    }

    function rd(ss) {
      return Math.max(.4, .1 * ss)
    }

    function Ed(ss) {
      return Math.max(.0625, Math.min(16, ss))
    }
    class qd {
      constructor(ss, ds, xs, fs, Bs, Gs, Ys) {
        this.still = ds, this.clock = xs, this.frameDurationS = fs, this.wallNowMs = Bs, this.onLoadFailed = Ys, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new Jd, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = Gd(ss), this.segmentUrls = new jd(Gs), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(ss) {
        var ds, xs;
        const fs = null !== (ds = null !== (xs = Yd(this.segments, ss)) && void 0 !== xs ? xs : this.segments.find((ds => ds.startMs > ss))) && void 0 !== ds ? ds : this.segments.at(-1);
        return void 0 === fs ? null : {
          width: fs.width,
          height: fs.height
        }
      }
      failedAt(ss) {
        const ds = Yd(this.segments, ss);
        return null !== ds && this.failed.has(ds.sequence)
      }
      replaceSegments(ss, ds) {
        for (const xs of this.slots.values()) this.release(xs);
        this.slots.clear(), this.failed.clear(), this.segments = Gd(ss), this.segmentUrls.reset(this.segments), this.still = ds
      }
      update(ss) {
        var ds, xs;
        this.segmentUrls.update(this.segments, ss, this.clock.speed);
        const fs = Yd(this.segments, ss),
          Bs = function(ss, ds) {
            const xs = ss.find((ss => ss.startMs > ds));
            return void 0 === xs ? null : xs.startMs - ds <= ("parts" in xs ? 15e3 : 8e3) ? xs : null
          }(this.segments, ss);
        this.evictExcept([fs, Bs, null !== (ds = null === (xs = this.shown) || void 0 === xs ? void 0 : xs.segment) && void 0 !== ds ? ds : null]), null !== Bs && this.getSlot(Bs), this.showStill(null === fs ? function(ss, ds, xs) {
          if (null === ds) return null;
          const fs = ss.at(-1);
          return void 0 === fs ? xs >= ds.atMs - 1e4 ? ds : null : xs >= fs.endMs && Math.abs(ds.atMs - fs.endMs) <= 1e4 ? ds : null
        }(this.segments, this.still, ss) : null);
        const Gs = null === fs ? null : this.getSlot(fs);
        if (null !== Gs) {
          this.sync(Gs, Xd(Gs.segment, ss)), Gs.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !Gs.video.seeking && this.show(Gs);
          for (const ss of this.slots.values()) ss === Gs || ss.video.paused || ss.video.pause()
        } else {
          null === fs && this.show(null);
          for (const ss of this.slots.values()) ss.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: ss,
          sumAbsDriftMs: ds,
          maxAbsDriftMs: xs,
          withinOneFrame: fs,
          seeks: Bs
        } = this.stats;
        return {
          frames: ss,
          meanAbsDriftMs: 0 === ss ? 0 : ds / ss,
          maxAbsDriftMs: xs,
          withinOneFrame: 0 === ss ? 1 : fs / ss,
          seeks: Bs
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
      sync(ss, ds) {
        const {
          video: xs
        } = ss;
        if (xs.seeking) return;
        const {
          playing: fs,
          speed: Bs
        } = this.clock, Gs = fs && Bs < 16, Ys = function(ss) {
          let {
            targetS: ds,
            currentS: xs,
            playing: fs,
            speed: Bs,
            frameDurationS: Gs
          } = ss;
          const Ys = xs - ds;
          if (!fs) return Math.abs(Ys) > Gs / 2 ? {
            kind: "seek",
            mediaTimeS: ds
          } : {
            kind: "none"
          };
          if (Math.abs(Ys) > rd(Bs)) return {
            kind: "seek",
            mediaTimeS: ds
          };
          if (Math.abs(Ys) < Gs / 4) return {
            kind: "rate",
            playbackRate: Ed(Bs)
          };
          const Xs = Bs - Ys / .5;
          return {
            kind: "rate",
            playbackRate: Ed(Math.max(.5 * Bs, Math.min(1.5 * Bs, Xs)))
          }
        }({
          targetS: ds,
          currentS: xs.currentTime,
          playing: Gs,
          speed: Bs,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === Ys.kind) {
          const ds = this.seekLatencyS * Bs,
            Xs = fs ? Gs ? Math.min(ds, rd(Bs) / 2) : ds : 0;
          ss.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, Gs && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), xs.currentTime = Math.max(0, Ys.mediaTimeS + Xs)
        } else "rate" === Ys.kind && Math.abs(xs.playbackRate - Ys.playbackRate) > .001 && (xs.playbackRate = Ys.playbackRate);
        Gs && xs.paused && xs.currentTime < xs.duration ? (xs.playbackRate = Ed(Bs), xs.play().catch((ss => {
          console.warn("Replay video refused to play.", ss)
        }))) : Gs || xs.paused || xs.pause()
      }
      getSlot(ss) {
        const ds = this.slots.get(ss.sequence);
        if (void 0 !== ds) return ds;
        const xs = "parts" in ss ? this.blobs.get(ss.sequence, ss.parts) : null,
          fs = null === xs ? this.segmentUrls.get(ss.sequence) : null;
        if ("pending" === fs) return null;
        if ("failed" === fs) return this.failed.has(ss.sequence) || (console.error(`Replay video segment ${ss.sequence} has no URLs to load.`), this.markFailed(ss)), null;
        const Bs = document.createElement("video");
        Bs.className = "brv-video", Bs.muted = !0, Bs.playsInline = !0, Bs.preload = "auto", Bs.disablePictureInPicture = !0;
        const Gs = {
          segment: ss,
          video: Bs,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== xs ? this.playBlob(Gs, xs) : null !== fs && ("url" in fs ? Bs.src = fs.url : this.loadParts(Gs, fs.partUrls)), Bs.addEventListener("seeked", (() => {
          if (null !== Gs.seekStartedWallMs) {
            const ss = (this.wallNowMs() - Gs.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, ss), Gs.seekStartedWallMs = null
          }
        })), Bs.addEventListener("loadeddata", (() => {
          this.slots.get(ss.sequence) === Gs && this.failed.delete(ss.sequence)
        })), Bs.addEventListener("error", (() => {
          this.slots.get(ss.sequence) === Gs && (console.error(`Replay video segment ${ss.sequence} failed to load.`, Bs.error), this.markFailed(ss))
        })), this.watchFrames(Gs), this.element.appendChild(Bs), this.slots.set(ss.sequence, Gs), Gs
      }
      loadParts(ss, ds) {
        this.blobs.load(ss.segment.sequence, ds, ss.abort.signal).then((ds => {
          if (this.slots.get(ss.segment.sequence) === ss) return null === ds ? (console.error(`Replay video segment ${ss.segment.sequence} has no playable parts.`), void this.markFailed(ss.segment)) : void this.playBlob(ss, ds)
        }), (ds => {
          this.slots.get(ss.segment.sequence) === ss && (console.error(`Replay video segment ${ss.segment.sequence} failed to load.`, ds), this.markFailed(ss.segment))
        }))
      }
      playBlob(ss, ds) {
        ss.objectUrl = URL.createObjectURL(ds), ss.video.src = ss.objectUrl
      }
      markFailed(ss) {
        this.failed.add(ss.sequence), this.onLoadFailed()
      }
      showStill(ss) {
        const ds = null !== ss && ss.url !== this.failedStillUrl ? ss : null;
        null !== ds && this.stillImage.getAttribute("src") !== ds.url && (this.stillImage.src = ds.url);
        const xs = null !== ds && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        xs !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", xs), this.stillShown = xs)
      }
      show(ss) {
        var ds;
        this.shown !== ss && (null === (ds = this.shown) || void 0 === ds || ds.video.classList.remove("brv-video-shown"), null === ss || void 0 === ss || ss.video.classList.add("brv-video-shown"), this.shown = ss)
      }
      evictExcept(ss) {
        for (const [ds, xs] of this.slots) ss.includes(xs.segment) || (this.release(xs), this.slots.delete(ds))
      }
      release(ss) {
        this.shown === ss && (this.shown = null), ss.abort.abort(), ss.video.pause(), ss.video.removeAttribute("src"), ss.video.load(), ss.video.remove(), null !== ss.objectUrl && URL.revokeObjectURL(ss.objectUrl)
      }
      watchFrames(ss) {
        const {
          video: ds
        } = ss;
        if ("function" !== typeof ds.requestVideoFrameCallback) return;
        const xs = (fs, Bs) => {
          if (!this.slots.has(ss.segment.sequence)) return;
          const Gs = ds.ownerDocument.defaultView,
            Ys = null === Gs ? 0 : Gs.performance.timeOrigin - performance.timeOrigin,
            Xs = Xd(ss.segment, this.clock.timeAtWall(Bs.expectedDisplayTime + Ys)),
            rs = this.lastPresented,
            Es = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== rs && rs.slot === ss && Es && this.clock.playing && Bs.mediaTime > rs.mediaTimeS) {
            const ss = Math.abs(function(ss, ds, xs) {
              return xs < ss ? 1e3 * (xs - ss) : 1e3 * Math.max(0, xs - ds)
            }(rs.mediaTimeS, Bs.mediaTime, rs.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += ss, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, ss), ss <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: ss,
            mediaTimeS: Bs.mediaTime,
            clockMediaTimeS: Xs
          }, ds.requestVideoFrameCallback(xs)
        };
        ds.requestVideoFrameCallback(xs)
      }
    }
    const Nd = 1 / 30,
      Kd = ["#noa-canvas", "#noa-container"];
    class wd {
      constructor(ss, ds) {
        var xs, fs, Bs, Gs, Ys, Xs, rs, Es;
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.zE = () => {
          this.frame = requestAnimationFrame(this.zE);
          const ss = performance.now();
          this.applySkips();
          const ds = this.clock.timeMs();
          this.annotations.update(ds, this.clock.speed), this.videoLayer.update(ds), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(ds)) : this.domLayer.update(ds, this.clock.playing, ss);
          const xs = this.getState();
          (null === this.lastState || function(ss, ds) {
            return Object.keys(ss).some((xs => "positionMs" === xs ? Math.floor(ss.positionMs / 1e3) !== Math.floor(ds.positionMs / 1e3) : ss[xs] !== ds[xs]))
          }(xs, this.lastState)) && this.emitState(xs)
        };
        const Ns = () => performance.now();
        this.lowFps = null !== (xs = qs.lowFps) && void 0 !== xs ? xs : 25;
        const Ks = new ms(ds.domEvents);
        this.timeline = new As(ds.windows.length > 0 ? ds.windows : [as(ds, Ks)]), this.chapters = [...ds.chapters].sort(((ss, ds) => ss.startMs - ds.startMs)), this.annotations = new Nj(ds, Ks, this.timeline, {
          inactivityThresholdMs: null !== (fs = qs.inactivityThresholdMs) && void 0 !== fs ? fs : 1e4,
          loadTelemetryChunk: null !== (Bs = qs.loadTelemetryChunk) && void 0 !== Bs ? Bs : null,
          telemetryUrls: null !== (Gs = qs.telemetryUrls) && void 0 !== Gs ? Gs : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new Jj(null !== (Ys = qs.refreshUrls) && void 0 !== Ys ? Ys : null, (ss => {
          this.videoLayer.replaceSegments(zs(ss.videoSegments), ss.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(ss.telemetryChunks)
        })), this.clock = new ls(this.timeline.startMs, Ns), this.stage = new sd(ss, (() => {
          var ss;
          null === (ss = this.domLayer) || void 0 === ss || ss.invalidateCanvasRect()
        })), this.videoLayer = new qd(zs(ds.videoSegments), ds.still, this.clock, Nd, Ns, null !== (Xs = qs.segmentUrls) && void 0 !== Xs ? Xs : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = hj.create(this.stage.element, ds.domEvents, ds.recordedPointer, Ks, null !== (rs = qs.canvasSelectors) && void 0 !== rs ? rs : Kd, null !== (Es = qs.resourceHosts) && void 0 !== Es ? Es : [], this.videoLayer, (ss => {
          this.stage.setViewport(ss)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.zE()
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
        this.clock.pause(), this.seekBy(ss * Nd * 1e3)
      }
      setSpeed(ss) {
        var ds;
        this.clock.setSpeed(ss), null === (ds = this.domLayer) || void 0 === ds || ds.setSpeed(ss), this.emit()
      }
      setSkipInactive(ss) {
        this.skipInactive = ss, this.emit()
      }
      goToChapter(ss) {
        const ds = this.clock.timeMs(),
          xs = 1 === ss ? this.chapters.find((ss => ss.startMs > ds + 500)) : this.chapters.findLast((ss => ss.startMs < ds - 2e3));
        void 0 !== xs && this.seekToTime(xs.startMs)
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
        const ds = this.clock.timeMs(),
          xs = this.timeline.nextPlayableTime(ds);
        if (null === xs) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const fs = this.skipInactive ? this.annotations.inactiveRanges.find((ss => xs >= ss.startMs && xs < ss.endMs - 500)) : void 0,
          Bs = null !== (ss = null === fs || void 0 === fs ? void 0 : fs.endMs) && void 0 !== ss ? ss : xs;
        Bs !== ds && this.seekToTime(Bs)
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
        for (const ds of this.listeners) ds(ss)
      }
    }
    const Ld = 2500,
      Vd = 5;

    function Fd(ss) {
      let {
        label: ds,
        er: xs,
        wide: fs = !1
      } = ss;
      return (0, Fs.jsx)("span", {
        className: `brv-key${xs?" brv-key-held":""}${fs?" brv-key-wide":""}`,
        children: ds
      })
    }
    const Od = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function pd(ss) {
      const [ds, xs] = (0, fs.useState)({
        bits: 0,
        presses: []
      });
      return (0, fs.useEffect)((() => {
        let ds = 0,
          fs = "";
        const Bs = () => {
          ds = requestAnimationFrame(Bs);
          const Gs = ss.timeline.toTime(ss.getPositionMs()),
            {
              actions: Ys,
              keys: Xs
            } = ss.input,
            Ks = function(ss, ds) {
              const xs = Es(ss, ds);
              return xs < 0 ? 0 : ss[xs].bits
            }(Ys, Gs),
            ws = function(ss, ds, xs, fs) {
              const Bs = Math.floor(ds / xs) * xs,
                Gs = new Map;
              for (let Ys = Es(ss, Bs + xs); Ys >= 0 && ss[Ys].atMs >= Bs; Ys--) {
                const ds = ss[Ys];
                if (!ds.down || !ds.inPlay || ds.atMs === Bs + xs) continue;
                const fs = {
                    code: ds.code,
                    unbound: rs(ds)
                  },
                  Xs = qs(fs),
                  Es = Gs.get(Xs);
                void 0 === Es ? Gs.set(Xs, {
                  key: fs,
                  presses: 1
                }) : Es.presses++
              }
              return [...Gs].sort(((ss, ds) => Ns([ss[0], ss[1].presses], [ds[0], ds[1].presses]))).slice(0, fs).map((ss => {
                let [, {
                  key: ds
                }] = ss;
                return ds
              }))
            }(Xs, Gs, Ld, Vd),
            Ls = `${Ks};${ws.map((ss=>qs(ss))).join(",")}`;
          Ls !== fs && (fs = Ls, xs({
            bits: Ks,
            presses: ws
          }))
        };
        return Bs(), () => {
          cancelAnimationFrame(ds)
        }
      }), [ss]), ds
    }

    function ud(ss) {
      let {
        controller: ds,
        labels: xs
      } = ss;
      const {
        bits: fs,
        presses: Bs
      } = pd(ds), Gs = ss => function(ss, ds) {
        return 0 !== (ss & 1 << Ys.indexOf(ds))
      }(fs, ss);
      return (0, Fs.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, Fs.jsx)("div", {
          className: "brv-input-slot",
          children: Bs.map((ss => {
            const ds = ws(ss.code);
            return (0, Fs.jsx)("span", {
              className: ss.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: ss.unbound ? xs.unboundKey(ds) : ds
            }, qs(ss))
          }))
        }), (0, Fs.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, Fs.jsxs)("div", {
            className: "brv-keys",
            children: [(0, Fs.jsx)("div", {
              className: "brv-keys-row",
              children: (0, Fs.jsx)(Fd, {
                label: "W",
                er: Gs("forward")
              })
            }), (0, Fs.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, Fs.jsx)(Fd, {
                label: "A",
                er: Gs("left")
              }), (0, Fs.jsx)(Fd, {
                label: "S",
                er: Gs("backward")
              }), (0, Fs.jsx)(Fd, {
                label: "D",
                er: Gs("right")
              })]
            }), (0, Fs.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, Fs.jsx)(Fd, {
                label: "Shift",
                er: Gs("sprint")
              }), (0, Fs.jsx)(Fd, {
                label: "Ctrl",
                er: Gs("crouch")
              }), (0, Fs.jsx)(Fd, {
                label: "Space",
                er: Gs("jump"),
                wide: !0
              })]
            })]
          }), (0, Fs.jsx)("div", {
            className: "brv-mouse",
            children: Od.map((ss => {
              let {
                action: ds,
                className: xs
              } = ss;
              return (0, Fs.jsx)("span", {
                className: `${xs}${Gs(ds)?" brv-key-held":""}`
              }, ds)
            }))
          })]
        })]
      })
    }
    const gd = {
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

    function ed(ss) {
      let {
        path: ds
      } = ss;
      return (0, Fs.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, Fs.jsx)("path", {
          d: ds
        })
      })
    }
    const Rd = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function Sd(ss) {
      let {
        label: ds,
        onClick: xs,
        children: fs
      } = ss;
      return (0, Fs.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: ds,
        "aria-label": ds,
        onClick: xs,
        children: fs
      })
    }

    function bd(ss) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === ss ? document.exitFullscreen() : ss.requestFullscreen()).catch((ss => {
        console.warn("Couldn't toggle fullscreen.", ss)
      }))
    }

    function Wd(ss) {
      let {
        data: ds,
        className: xs,
        autoPlay: Bs = !1,
        options: Gs,
        labels: Ys = gd,
        onController: Xs
      } = ss;
      const rs = (0, fs.useRef)(null),
        Es = (0, fs.useRef)(null),
        qs = (0, fs.useRef)(Gs);
      qs.current = Gs;
      const Ns = (0, fs.useRef)(Bs);
      Ns.current = Bs;
      const Ks = (0, fs.useRef)(Xs);
      Ks.current = Xs;
      const [ws, Ls] = (0, fs.useState)(null), [Vs, is] = (0, fs.useState)(null), [ps, us] = (0, fs.useState)(!0), gs = () => {
        us((ss => !ss))
      };
      (0, fs.useEffect)((() => {
        var ss;
        ! function(ss) {
          if (null !== ss.getElementById(nj)) return;
          const ds = ss.createElement("style");
          ds.id = nj, ds.textContent = tj, ss.head.appendChild(ds)
        }(document);
        const xs = new wd(rs.current, ds, qs.current),
          fs = xs.subscribe(is);
        return Ls(xs), null === (ss = Ks.current) || void 0 === ss || ss.call(Ks, xs), Ns.current && xs.play(), Es.current.focus({
          preventScroll: !0
        }), () => {
          var ss;
          fs(), xs.destroy(), null === (ss = Ks.current) || void 0 === ss || ss.call(Ks, null)
        }
      }), [ds]);
      const Rs = null !== ws && ws.input.inputRecorded,
        Ss = null === ws || null === Vs ? void 0 : ws.chapters.findLast((ss => ws.timeline.toPosition(ss.startMs) <= Vs.positionMs));
      return (0, Fs.jsxs)("div", {
        ref: Es,
        className: void 0 === xs ? "brv-player" : `brv-player ${xs}`,
        tabIndex: 0,
        onKeyDown: ss => {
          if (ss.target instanceof HTMLSelectElement) return;
          if (" " === ss.key && ss.target !== ss.currentTarget && ss.target instanceof HTMLButtonElement) return;
          const ds = function(ss) {
            let {
              key: ds,
              shiftKey: xs,
              ctrlKey: fs,
              metaKey: Bs,
              altKey: Gs
            } = ss;
            if (fs || Bs || Gs) return null;
            const Ys = Number(ds) - 1;
            if (/^[1-9]$/.test(ds) && Ys < ys.length) return {
              type: "setSpeed",
              speed: ys[Ys]
            };
            switch (ds.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: xs ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: xs ? 1e3 : 5e3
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
                  type: "chapter", direction: xs ? -1 : 1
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
          null !== ds && null !== ws && null !== Vs && (ss.preventDefault(), function(ss, ds, xs, fs) {
            switch (ds.type) {
              case "togglePlay":
                ss.togglePlay();
                break;
              case "seekBy":
                ss.seekBy(ds.deltaMs);
                break;
              case "stepFrame":
                ss.stepFrame(ds.direction);
                break;
              case "setSpeed":
                ss.setSpeed(ds.speed);
                break;
              case "chapter":
                ss.goToChapter(ds.direction);
                break;
              case "toggleSkipInactive":
                ss.setSkipInactive(!xs.skipInactive);
                break;
              case "toggleFullscreen":
                bd(fs.root);
                break;
              case "toggleKeys":
                fs.toggleKeys()
            }
          }(ws, ds, Vs, {
            root: ss.currentTarget,
            toggleKeys: gs
          }))
        },
        children: [(0, Fs.jsxs)("div", {
          ref: rs,
          className: "brv-viewport",
          onClick: () => {
            null === ws || void 0 === ws || ws.togglePlay()
          },
          children: [null !== Vs && null !== Vs.notice && (0, Fs.jsx)("div", {
            className: "brv-overlay",
            children: Ys[Vs.notice]
          }), null !== ws && ps && Rs && (0, Fs.jsx)(ud, {
            controller: ws,
            labels: Ys
          })]
        }), null !== ws && null !== Vs && (0, Fs.jsxs)(Fs.Fragment, {
          children: [(0, Fs.jsx)(es, {
            controller: ws,
            frames: ws.frames,
            input: ws.input,
            markers: ws.markers,
            inactiveRanges: ws.inactiveRanges,
            videoGaps: ws.videoGaps,
            labels: Ys
          }), ws.chapters.length > 1 && (0, Fs.jsx)("div", {
            className: "brv-chapters",
            children: ws.chapters.map((ss => (0, Fs.jsxs)("button", {
              type: "button",
              className: ss === Ss ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                ws.seekToPosition(ws.timeline.toPosition(ss.startMs))
              },
              children: [ss.label, " \xb7 ", Os(ss.endMs - ss.startMs)]
            }, ss.startMs)))
          }), (0, Fs.jsxs)("div", {
            className: "brv-controls",
            children: [(0, Fs.jsx)(Sd, {
              label: Vs.playing ? Ys.pause : Ys.play,
              onClick: () => {
                ws.togglePlay()
              },
              children: (0, Fs.jsx)(ed, {
                path: Vs.playing ? Rd.pause : Rd.play
              })
            }), (0, Fs.jsxs)("span", {
              className: "brv-time",
              children: [Os(Vs.positionMs), " / ", Os(Vs.durationMs)]
            }), (0, Fs.jsx)("select", {
              className: "brv-speed",
              value: Vs.speed,
              title: `${Ys.speed} (1-${ys.length})`,
              "aria-label": Ys.speed,
              onChange: ss => {
                ws.setSpeed(Number(ss.target.value))
              },
              children: ys.map((ss => (0, Fs.jsxs)("option", {
                value: ss,
                children: [ss, "x"]
              }, ss)))
            }), (0, Fs.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": Vs.skipInactive,
              title: `${Ys.skipInactive} (S)`,
              onClick: () => {
                ws.setSkipInactive(!Vs.skipInactive)
              },
              children: [(0, Fs.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), Ys.skipInactive]
            }), Rs && (0, Fs.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": ps,
              title: `${Ys.keys} (I)`,
              onClick: gs,
              children: [(0, Fs.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), Ys.keys]
            }), document.fullscreenEnabled && (0, Fs.jsx)(Sd, {
              label: Ys.fullscreen,
              onClick: () => {
                bd(Es.current)
              },
              children: (0, Fs.jsx)(ed, {
                path: Rd.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var cd = xs(6864);
    const Hd = ["bloxd.io", window.location.hostname];

    function vd(ss) {
      let {
        gameAnalyticsId: ds,
        recordingId: xs,
        userContext: Bs,
        autoPlay: Gs
      } = ss;
      const {
        t: Ys
      } = (0, Ss.I)(), [Xs, rs] = (0, fs.useState)({
        status: "loading"
      }), [Es, qs] = (0, fs.useState)(0), Ns = (0, fs.useMemo)((() => function(ss) {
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
          fps: ds => ss("studio:replayFps", {
            fps: ds
          }),
          keys: ss("studio:replayKeys"),
          unboundKey: ds => ss("studio:replayUnboundKey", {
            key: ds
          }),
          unboundKeys: ds => ss("studio:replayUnboundKeys", {
            keys: ds
          })
        }
      }(Ys)), [Ys]), Ks = (0, fs.useMemo)((() => ({
        resourceHosts: Hd,
        loadTelemetryChunk: vs.u,
        refreshUrls: async () => (0, vs.q)(await cd.b.getReplay(Bs, ds, xs)),
        segmentUrls: {
          load: async ss => (await cd.b.getReplaySegmentUrls(Bs, ds, xs, ss, [])).videoSegments,
          maxSequences: Ts.d
        },
        telemetryUrls: {
          load: async ss => (await cd.b.getReplaySegmentUrls(Bs, ds, xs, [], ss)).telemetrySegments,
          maxSequences: Ts.j
        }
      })), [ds, xs]);
      return (0, fs.useEffect)((() => {
        let ss = !1;
        return rs({
          status: "loading"
        }), (0, vs.y)({
          getReplay: () => cd.b.getReplay(Bs, ds, xs),
          loadDomEvents: vs.s,
          onPreparing: () => {
            rs({
              status: "preparing"
            })
          },
          wait: ss => new Promise((ds => {
            setTimeout(ds, ss)
          })),
          isCancelled: () => ss
        }).then((ds => {
          if (!ss && null !== ds) {
            const ss = (0, vs.r)(ds.replay, ds.domEvents, (ss => Ys("studio:replayVisit", {
              number: ss
            })));
            rs({
              status: "loaded",
              value: ss
            })
          }
        })).catch((ds => {
          console.error("Failed to load studio replay", ds), ss || rs({
            status: "error",
            message: (0, vs.m)(ds, Ys("studio:replayLoadFailed"))
          })
        })), () => {
          ss = !0
        }
      }), [ds, xs, Es]), "loading" === Xs.status ? (0, Fs.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, Fs.jsx)(Ws.d, {})
      }) : "preparing" === Xs.status ? (0, Fs.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, Fs.jsx)(Ws.d, {}), Ys("studio:replayPreparing")]
      }) : "error" === Xs.status ? (0, Fs.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [Xs.message, (0, Fs.jsx)(cs.Z, {
          onClick: () => {
            qs((ss => ss + 1))
          },
          children: Ys("general:tryAgain")
        })]
      }) : (0, Fs.jsx)(Wd, {
        className: "StudioReplayPlayer",
        data: Xs.value,
        labels: Ns,
        options: Ks,
        autoPlay: Gs || Es > 0
      })
    }

    function Ud(ss) {
      let {
        onPlay: ds
      } = ss;
      const {
        t: xs
      } = (0, Ss.I)();
      return (0, Fs.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": xs("general:play"),
        onClick: ds,
        children: (0, Fs.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, Fs.jsx)(Hs.e, {
            name: "play"
          })
        })
      })
    }
    const Td = vs.I.replay,
      yd = vs.I.filters,
      Zd = vs.I.endedAt,
      Cd = {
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
      Ad = {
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

    function zd(ss) {
      let {
        item: ds,
        selected: xs,
        onSelect: fs
      } = ss;
      const {
        t: Bs
      } = (0, Ss.I)(), Ys = (0, vs.p)(ds);
      return (0, Fs.jsxs)("button", {
        type: "button",
        className: Gs()("StudioReplayListItem", {
          StudioReplayListItemSelected: xs
        }),
        onClick: fs,
        children: [(0, Fs.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, Fs.jsx)("span", {
            children: (0, vs.k)(ds.startedAtMs)
          }), (0, Fs.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: Os(ds.inGameDurationMs)
          })]
        }), Ys.length > 0 && (0, Fs.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: Ys.map((ss => (0, Fs.jsx)("span", {
            className: Gs()("StudioReplayTag", `StudioReplayTag-${ss}`),
            children: Bs(Ad[ss])
          }, ss)))
        })]
      })
    }

    function ld(ss) {
      let {
        gameAnalyticsId: ds,
        userContext: xs,
        availability: fs
      } = ss;
      const {
        t: Bs
      } = (0, Ss.I)();
      return "on" === fs ? (0, Fs.jsx)(od, {
        gameAnalyticsId: ds,
        userContext: xs
      }) : "failed" === fs ? (0, Fs.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Fs.jsx)(Hs.e, {
          name: "face-dizzy"
        }), Bs("studio:replaysStartFailed"), (0, Fs.jsx)(cs.Z, {
          onClick: () => {
            Rs.b.startNow()
          },
          children: Bs("general:tryAgain")
        })]
      }) : (0, Fs.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, Fs.jsx)(Ws.d, {})
      })
    }

    function od(ss) {
      var ds, xs;
      let {
        gameAnalyticsId: Bs,
        userContext: Ys
      } = ss;
      const {
        t: Xs
      } = (0, Ss.I)(), rs = function(ss, ds) {
        const {
          t: xs
        } = (0, Ss.I)(), [Bs, Gs] = (0, fs.useState)({
          status: "loading"
        });
        return (0, fs.useEffect)((() => {
          let fs = !1;
          return Gs({
            status: "loading"
          }), cd.b.listReplays(ds, ss).then((ss => {
            fs || Gs({
              status: "loaded",
              value: ss
            })
          })).catch((ss => {
            console.error("Failed to list studio replays", ss), fs || Gs({
              status: "error",
              message: (0, vs.m)(ss, xs("studio:replaysLoadFailed"))
            })
          })), () => {
            fs = !0
          }
        }), [ss]), Bs
      }(Bs, Ys), [Es, qs] = (0, bs.m)(), Ns = (0, vs.D)(Es.get(yd)), Ks = (0, vs.C)(Es.get(Zd)), ws = Es.get(Td), Ls = "loaded" === rs.status ? (0, vs.d)(rs.value.recordings, Ns, Ks) : [], Vs = "loaded" === rs.status ? (0, vs.J)(rs.value.recordings, Ls, ws) : [], is = null !== (ds = null !== ws && void 0 !== ws ? ws : null === (xs = Vs[0]) || void 0 === xs ? void 0 : xs.recordingId) && void 0 !== ds ? ds : null, [Os, ps] = (0, fs.useState)(ws), [us, gs] = (0, fs.useState)(!1), es = (0, fs.useRef)(null), Rs = (0, fs.useRef)(null !== ws), Ts = (0, fs.useRef)(null);

      function ys(ss) {
        ss === Os && ss === is || (Ts.current = null, Rs.current = !0, gs(!0), ps(ss), qs((ds => {
          (0, bs.f)(ds, Td, ss)
        }), {
          push: !0
        }))
      }

      function Zs(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        is !== Os && (Ts.current = is), qs((xs => {
          (0, bs.f)(xs, Td, is), (0, bs.f)(xs, yd, (0, vs.g)(ss)), ds && (0, bs.f)(xs, Zd, null)
        }))
      }
      if ((0, fs.useEffect)((() => {
          null !== ws && ws !== Ts.current && ps(ws)
        }), [ws]), (0, fs.useEffect)((() => {
          Rs.current && null !== es.current && (Rs.current = !1, es.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [Os, rs.status]), "loading" === rs.status) return (0, Fs.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, Fs.jsx)(Ws.d, {})
      });
      if ("error" === rs.status) return (0, Fs.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Fs.jsx)(Hs.e, {
          name: "face-dizzy"
        }), rs.message]
      });
      const {
        recordings: Cs,
        dailyQuota: As
      } = rs.value;
      if (0 === Cs.length) return (0, Fs.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Fs.jsx)(Hs.e, {
          name: "video"
        }), Xs(0 === As ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const zs = vs.G.filter((ss => Cs.some((ds => (0, vs.A)(ds, ss))))),
        as = is !== Os;
      return (0, Fs.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, Fs.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== Ks && (0, Fs.jsxs)(cs.Z, {
            active: !0,
            onClick: () => {
              Zs(Ns, !0)
            },
            children: [Xs("studio:replaysFilterEndedAt", {
              minutes: (0, Us.A)(Ks.minute, Ks.orLonger ? Ks.minute : 1 / 0)
            }), (0, Fs.jsx)(Hs.e, {
              name: "xmark"
            })]
          }), zs.map((ss => (0, Fs.jsx)(cs.Z, {
            active: Ns.includes(ss),
            onClick: () => {
              ! function(ss) {
                Zs(Ns.includes(ss) ? Ns.filter((ds => ds !== ss)) : [...Ns, ss])
              }(ss)
            },
            children: Xs(Cd[ss])
          }, ss))), As > 0 && (0, Fs.jsx)("span", {
            className: "StudioReplaysQuota",
            children: Xs("studio:replaysQuota", {
              count: As
            })
          })]
        }), (0, Fs.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, Fs.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === Ls.length && (0, Fs.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [Xs("studio:replaysNoMatch"), (0, Fs.jsx)(cs.Z, {
                onClick: () => {
                  Zs([], !0)
                },
                children: Xs("studio:replaysClearFilters")
              })]
            }), Vs.map((ss => (0, Fs.jsx)(zd, {
              item: ss,
              selected: ss.recordingId === is,
              onSelect: () => {
                ys(ss.recordingId)
              }
            }, ss.recordingId)))]
          }), null !== is && (0, Fs.jsxs)("div", {
            ref: es,
            className: Gs()("StudioReplayViewer", {
              StudioReplayViewerWaiting: as
            }),
            children: [!as && (0, Fs.jsx)(vd, {
              gameAnalyticsId: Bs,
              recordingId: is,
              userContext: Ys,
              autoPlay: us
            }, is), as && (0, Fs.jsx)(Ud, {
              onPlay: () => {
                ys(is)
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