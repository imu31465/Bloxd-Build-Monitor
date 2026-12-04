export const id = 326;
export const ids = [326];
export const modules = {
  44020: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => Aq
    });
    var Ps = qs(60),
      as = qs(1345),
      Ys = qs.n(as);
    const bs = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      gs = 3e3;

    function vs(ss) {
      return ss.down && ss.inPlay && !ss.bound
    }

    function Fs(ss, Ms) {
      let qs = 0,
        Ps = ss.length;
      for (; qs < Ps;) {
        const as = qs + Ps >> 1;
        ss[as].atMs <= Ms ? qs = as + 1 : Ps = as
      }
      return qs - 1
    }

    function zs(ss) {
      let {
        code: Ms,
        unbound: qs
      } = ss;
      return `${Ms}:${qs}`
    }

    function Xs(ss, Ms) {
      return Ms[1] - ss[1] || (ss[0] < Ms[0] ? -1 : 1)
    }
    const ds = {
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

    function os(ss) {
      var Ms;
      const qs = ds[ss];
      if (void 0 !== qs) return qs;
      const Ps = null !== (Ms = /^(?:Key|Digit)(.)$/.exec(ss)) && void 0 !== Ms ? Ms : /^Numpad(.+)$/.exec(ss);
      return null !== Ps ? ss.startsWith("Numpad") ? `Num ${Ps[1]}` : Ps[1] : ss
    }
    const Bs = 250,
      Os = 60;
    var is = qs(1552);
    const Ds = 6;

    function ts(ss) {
      const Ms = Math.max(0, Math.floor(ss / 1e3)),
        qs = Math.floor(Ms / 3600),
        Ps = Math.floor(Ms % 3600 / 60),
        as = String(Ms % 60).padStart(2, "0");
      return qs > 0 ? `${qs}:${String(Ps).padStart(2,"0")}:${as}` : `${Ps}:${as}`
    }

    function Gs(ss, Ms) {
      return getComputedStyle(ss).getPropertyValue(Ms).trim()
    }

    function Zs(ss, Ms) {
      switch (ss.kind) {
        case "note":
          return ss.label;
        case "hidden":
          return Ms.tabHidden;
        default:
          return Ms[ss.kind]
      }
    }

    function Us(ss) {
      let {
        draw: Ms,
        className: qs
      } = ss;
      const as = (0, Ps.useRef)(null);
      return (0, Ps.useEffect)((() => {
        const ss = as.current,
          qs = ss.getContext("2d");
        if (null === Ms || null === qs) return;
        const {
          clientWidth: Ps,
          clientHeight: Ys
        } = ss, bs = window.devicePixelRatio;
        ss.width = Math.round(Ps * bs), ss.height = Math.round(Ys * bs), qs.setTransform(bs, 0, 0, bs, 0, 0), Ms(qs, Ps, Ys, ss)
      }), [Ms]), (0, is.jsx)("canvas", {
        ref: as,
        className: qs
      })
    }

    function Qs(ss) {
      let {
        controller: Ms,
        frames: qs,
        input: as,
        markers: Ys,
        inactiveRanges: bs,
        videoGaps: Fs,
        labels: zs
      } = ss;
      const {
        timeline: ds
      } = Ms, Qs = (0, Ps.useRef)(null), [Ws, Es] = (0, Ps.useState)(0), [cs, Ss] = (0, Ps.useState)(null), ps = (0, Ps.useRef)(null), Hs = Math.max(1, ds.durationMs);
      ! function(ss, Ms, qs) {
        (0, Ps.useEffect)((() => {
          let Ps = 0,
            as = NaN;
          const Ys = () => {
            var bs;
            Ps = requestAnimationFrame(Ys);
            const gs = (null !== (bs = Ms.current) && void 0 !== bs ? bs : ss.getPositionMs()) / Math.max(1, ss.timeline.durationMs) * 100;
            gs !== as && (as = gs, qs.current.style.setProperty("--brv-position", `${gs}%`))
          };
          return Ys(), () => {
            cancelAnimationFrame(Ps)
          }
        }), [ss])
      }(Ms, ps, Qs), (0, Ps.useEffect)((() => {
        const ss = Qs.current,
          Ms = new ResizeObserver((() => {
            Es(ss.clientWidth)
          }));
        return Ms.observe(ss), () => {
          Ms.disconnect()
        }
      }), []);
      const Ks = (0, Ps.useMemo)((() => 0 === Ws ? null : function(ss, Ms, qs) {
          const Ps = Math.max(1, Math.min(qs, Math.floor(Ms.durationMs / Bs))),
            as = Ms.durationMs / Ps,
            Ys = new Array(Ps).fill(0);
          for (const bs of ss) Ms.contains(bs.atMs) && Ys[Math.min(Ps - 1, Math.floor(Ms.toPosition(bs.atMs) / as))]++;
          return {
            bucketMs: as,
            fps: Ys.map((ss => 0 === ss ? null : 1e3 * ss / as))
          }
        }(qs, ds, Math.round(Ws))), [qs, ds, Ws]),
        ns = Ms.lowFps,
        Is = (0, Ps.useMemo)((() => null === Ks ? null : (ss, Ms, qs, Ps) => {
          ! function(ss, Ms, qs, Ps, as, Ys) {
            ss.clearRect(0, 0, qs, Ps);
            const bs = qs / Ms.fps.length;
            Ms.fps.forEach(((Ms, qs) => {
              if (null === Ms) return;
              const gs = Math.max(1, Math.min(Ms, Os) / Os * Ps);
              ss.fillStyle = Ms < as ? Ys.lowFps : Ys.fps, ss.fillRect(qs * bs, Ps - gs, Math.max(1, bs), gs)
            }))
          }(ss, Ks, Ms, qs, ns, {
            fps: Gs(Ps, "--brv-fps"),
            lowFps: Gs(Ps, "--brv-low-fps")
          })
        }), [Ks, ns]),
        ks = (0, Ps.useMemo)((() => {
          if (0 === Ws || !as.inputRecorded) return null;
          const ss = function(ss, Ms, qs) {
            const Ps = Math.max(1, Ms.durationMs) / qs,
              as = new Array(qs).fill(0),
              Ys = new Array(qs).fill(0);
            for (const bs of ss) {
              if (!bs.down || !Ms.contains(bs.atMs)) continue;
              const ss = Math.min(qs - 1, Math.floor(Ms.toPosition(bs.atMs) / Ps));
              as[ss]++, vs(bs) && Ys[ss]++
            }
            return {
              presses: as,
              unbound: Ys
            }
          }(as.keys, ds, Math.max(1, Math.round(Ws)));
          return (Ms, qs, Ps, as) => {
            ! function(ss, Ms, qs, Ps, as) {
              ss.clearRect(0, 0, qs, Ps);
              const Ys = qs / Ms.presses.length;
              Ms.presses.forEach(((qs, bs) => {
                if (0 === qs) return;
                const gs = Ms.unbound[bs] > 0;
                ss.globalAlpha = gs ? 1 : Math.min(1, .35 + .15 * qs), ss.fillStyle = gs ? as.unbound : as.presses, ss.fillRect(bs * Ys, 0, Math.max(gs ? 2 : 1, Ys), Ps)
              })), ss.globalAlpha = 1
            }(Ms, ss, qs, Ps, {
              presses: Gs(as, "--brv-key-press"),
              unbound: Gs(as, "--brv-key-unbound")
            })
          }
        }), [as, ds, Ws]),
        xs = (0, Ps.useMemo)((() => function(ss) {
          const Ms = [];
          for (const Ps of ss) {
            var qs;
            if (!vs(Ps)) continue;
            let ss = Ms.at(-1);
            (void 0 === ss || Ps.atMs - ss.endMs > gs) && (ss = {
              startMs: Ps.atMs,
              endMs: Ps.atMs,
              counts: new Map
            }, Ms.push(ss)), ss.endMs = Ps.atMs, ss.counts.set(Ps.code, (null !== (qs = ss.counts.get(Ps.code)) && void 0 !== qs ? qs : 0) + 1)
          }
          return Ms.map((ss => {
            let {
              startMs: Ms,
              endMs: qs,
              counts: Ps
            } = ss;
            return {
              startMs: Ms,
              endMs: qs,
              keys: [...Ps].sort(Xs)
            }
          }))
        }(as.keys.filter((ss => ds.contains(ss.atMs))))), [as.keys, ds]),
        Ls = ss => ds.toPosition(ss) / Hs * 100,
        Ts = ss => Ls(ss) / 100 * Ws,
        ls = ss => {
          const Ms = Qs.current.getBoundingClientRect();
          return {
            px: ss - Ms.left,
            positionMs: Math.max(0, Math.min(Ms.width, ss - Ms.left)) / Ms.width * Hs
          }
        },
        As = null === cs || 0 === Ws ? null : {
          px: cs,
          positionMs: Math.max(0, Math.min(Ws, cs)) / Ws * Hs
        },
        fs = null === As || null === Ks ? null : function(ss, Ms) {
          const qs = Math.max(0, Math.min(ss.fps.length - 1, Math.floor(Ms / ss.bucketMs))),
            Ps = ss.fps[qs];
          return null === Ps ? null : Math.round(Ps)
        }(Ks, As.positionMs),
        Rs = null !== As && Fs.some((ss => As.px >= Ts(ss.startMs) && As.px < Ts(ss.endMs))),
        ys = null === As ? void 0 : Ys.find((ss => {
          var Ms;
          return As.px >= Ts(ss.atMs) - Ds && As.px <= Ts(null !== (Ms = ss.endMs) && void 0 !== Ms ? Ms : ss.atMs) + Ds
        })),
        Cs = null === As ? void 0 : xs.find((ss => As.px >= Ts(ss.startMs) - Ds && As.px <= Ts(ss.endMs) + Ds));
      return (0, is.jsxs)("div", {
        ref: Qs,
        className: as.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: ss => {
          ss.currentTarget.setPointerCapture(ss.pointerId);
          const Ms = ls(ss.clientX);
          Ss(Ms.px), ps.current = Ms.positionMs
        },
        onPointerMove: ss => {
          const Ms = ls(ss.clientX);
          Ss(Ms.px), null !== ps.current && (ps.current = Ms.positionMs)
        },
        onPointerUp: ss => {
          null !== ps.current && (Ms.seekToPosition(ls(ss.clientX).positionMs), ps.current = null)
        },
        onPointerCancel: () => {
          ps.current = null, Ss(null)
        },
        onPointerLeave: () => {
          Ss(null)
        },
        children: [(0, is.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, is.jsx)(Us, {
            draw: Is,
            className: "brv-seekbar-canvas"
          }), bs.map((ss => {
            const Ms = Ls(ss.startMs);
            return (0, is.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${Ms}%`,
                width: Ls(ss.endMs) - Ms + "%"
              }
            }, ss.startMs)
          })), Fs.map((ss => {
            const Ms = Ls(ss.startMs);
            return (0, is.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${Ms}%`,
                width: Ls(ss.endMs) - Ms + "%"
              }
            }, ss.startMs)
          })), (0, is.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== As && (0, is.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: As.px
            }
          })]
        }), as.inputRecorded && (0, is.jsx)(Us, {
          draw: ks,
          className: "brv-seekbar-input"
        }), (0, is.jsx)("div", {
          className: "brv-seekbar-markers",
          children: Ys.map(((ss, Ms) => {
            var qs;
            const Ps = Ls(ss.atMs),
              as = void 0 !== ss.endMs;
            return (0, is.jsx)("div", {
              className: `brv-marker brv-marker-${ss.kind}${as?" brv-marker-range":""}`,
              style: {
                left: `${Ps}%`,
                width: as ? Ls(null !== (qs = ss.endMs) && void 0 !== qs ? qs : ss.atMs) - Ps + "%" : void 0
              }
            }, Ms)
          }))
        }), (0, is.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== As && (0, is.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: As.px
          },
          children: [ts(As.positionMs), null !== fs && ` \xb7 ${zs.fps(fs)}`, void 0 !== ys && ` \xb7 ${Zs(ys,zs)}`, Rs && ` \xb7 ${zs.videoGap}`, void 0 !== Cs && ` \xb7 ${zs.unboundKeys((es=Cs.keys,es.map((ss=>{let[Ms,qs]=ss;return qs>1?`${os(Ms)} \xd7${qs}`:os(Ms)})).join(", ")))}`]
        })]
      });
      var es
    }
    var Ws = qs(6048),
      Es = qs(1467),
      cs = qs(5900),
      Ss = qs(1796),
      ps = qs(1785),
      Hs = qs(1713),
      Ks = qs(8207),
      ns = qs(6793),
      Is = qs(6788);
    const ks = [.5, 1, 2, 4, 8, 16];
    var xs = qs(44027);

    function Ls(ss) {
      const Ms = ss.filter((ss => ss.endMs > ss.startMs)).sort(((ss, Ms) => ss.startMs - Ms.startMs)),
        qs = [];
      for (const Ps of Ms) {
        const ss = qs.at(-1);
        void 0 !== ss && Ps.startMs <= ss.endMs ? ss.endMs = Math.max(ss.endMs, Ps.endMs) : qs.push({
          ...Ps
        })
      }
      return qs
    }
    class Ts {
      constructor(ss) {
        this.GJ = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.GJ = Ls(ss), this.positionStarts = [];
        let Ms = 0;
        for (const qs of this.GJ) this.positionStarts.push(Ms), Ms += qs.endMs - qs.startMs;
        this.durationMs = Ms
      }
      get startMs() {
        var ss, Ms;
        return null !== (ss = null === (Ms = this.GJ[0]) || void 0 === Ms ? void 0 : Ms.startMs) && void 0 !== ss ? ss : 0
      }
      get endMs() {
        var ss, Ms;
        return null !== (ss = null === (Ms = this.GJ.at(-1)) || void 0 === Ms ? void 0 : Ms.endMs) && void 0 !== ss ? ss : 0
      }
      toPosition(ss) {
        for (let Ms = 0; Ms < this.GJ.length; Ms++) {
          const qs = this.GJ[Ms];
          if (ss < qs.endMs) return this.positionStarts[Ms] + Math.max(0, ss - qs.startMs)
        }
        return this.durationMs
      }
      toTime(ss) {
        const Ms = Math.max(0, Math.min(this.durationMs, ss));
        for (let qs = this.GJ.length - 1; qs >= 0; qs--)
          if (Ms >= this.positionStarts[qs]) return this.GJ[qs].startMs + (Ms - this.positionStarts[qs]);
        return this.startMs
      }
      contains(ss) {
        return this.GJ.some((Ms => ss >= Ms.startMs && ss < Ms.endMs))
      }
      nextPlayableTime(ss) {
        for (const Ms of this.GJ) {
          if (ss < Ms.startMs) return Ms.startMs;
          if (ss < Ms.endMs) return ss
        }
        return null
      }
    }

    function ls(ss) {
      return [...ss].sort(((ss, Ms) => ss.startMs - Ms.startMs))
    }

    function As(ss, Ms) {
      let qs = 1 / 0,
        Ps = -1 / 0;
      const as = ss => {
        qs = Math.min(qs, ss), Ps = Math.max(Ps, ss)
      };
      for (const Ys of [...ss.videoSegments, ...ss.telemetryChunks]) as(Ys.startMs), as(Ys.endMs);
      for (const Ys of ss.domEvents) as(Ms.toEpoch(Ys.timestamp));
      return qs < Ps ? {
        startMs: qs,
        endMs: Ps
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class fs {
      constructor(ss, Ms) {
        this.wallNowMs = Ms, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = ss, this.anchorWallMs = Ms()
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
    const Rs = "bloxd-clock";
    class ys {
      constructor(ss) {
        this.samples = void 0, this.samples = [];
        for (const qs of ss) {
          var Ms;
          const ss = qs.data;
          qs.type === xs.e.Custom && (null === ss || void 0 === ss ? void 0 : ss.tag) === Rs && "number" === typeof(null === (Ms = ss.payload) || void 0 === Ms ? void 0 : Ms.epochMs) && this.samples.push({
            domMs: qs.timestamp,
            offsetMs: ss.payload.epochMs - qs.timestamp
          })
        }
        this.samples.sort(((ss, Ms) => ss.domMs - Ms.domMs))
      }
      toEpoch(ss) {
        return ss + this.offsetAtDom(ss)
      }
      toDom(ss) {
        return ss - this.offsetAtDom(ss)
      }
      offsetAtDom(ss) {
        var Ms, qs;
        let Ps = 0,
          as = this.samples.length - 1;
        for (; Ps < as;) {
          const Ms = Math.ceil((Ps + as) / 2);
          this.samples[Ms].domMs <= ss ? Ps = Ms : as = Ms - 1
        }
        return null !== (Ms = null === (qs = this.samples[Ps]) || void 0 === qs ? void 0 : qs.offsetMs) && void 0 !== Ms ? Ms : 0
      }
    }
    const Cs = new Set([xs.i.MouseMove, xs.i.MouseInteraction, xs.i.Scroll, xs.i.Input, xs.i.TouchMove, xs.i.Drag]),
      es = "bloxd-active",
      hs = "player_death",
      Ns = "error",
      us = {
        $exception: "error",
        [Ns]: "error",
        death: "death",
        [hs]: "death"
      };

    function Vs(ss, Ms, qs) {
      return function(ss, Ms) {
        const qs = [];
        for (const Ps of ss) {
          let ss = Ps.startMs;
          for (const as of Ms) as.endMs <= ss || as.startMs >= Ps.endMs || (as.startMs > ss && qs.push({
            startMs: ss,
            endMs: as.startMs
          }), ss = Math.max(ss, as.endMs));
          ss < Ps.endMs && qs.push({
            startMs: ss,
            endMs: Ps.endMs
          })
        }
        return qs
      }(function(ss) {
        const Ms = [];
        for (const qs of ss) {
          const ss = Ms.at(-1);
          void 0 !== ss && qs.atMs - ss.endMs <= 5e3 ? ss.endMs = qs.atMs : Ms.push({
            startMs: qs.atMs,
            endMs: qs.atMs
          })
        }
        return Ms
      }(ss), Ls([...Ms, ...qs])).filter((ss => ss.endMs - ss.startMs >= 1e3))
    }

    function ws(ss) {
      var Ms, qs, Ps;
      return ss.type === xs.e.IncrementalSnapshot ? Cs.has(null !== (qs = null === (Ps = ss.data) || void 0 === Ps ? void 0 : Ps.source) && void 0 !== qs ? qs : -1) : ss.type === xs.e.Custom && (null === (Ms = ss.data) || void 0 === Ms ? void 0 : Ms.tag) === es
    }
    const rs = {
        [xs.m.MouseDown]: "mouse",
        [xs.m.TouchStart]: "touch"
      },
      ms = {
        [xs.m.MouseUp]: "mouse",
        [xs.m.TouchEnd]: "touch",
        [xs.m.TouchCancel]: "touch"
      };

    function sM(ss) {
      var Ms, qs;
      const Ps = ss.data;
      if (ss.type !== xs.e.IncrementalSnapshot || (null === Ps || void 0 === Ps ? void 0 : Ps.source) !== xs.i.MouseInteraction) return null;
      const as = rs[null !== (Ms = Ps.type) && void 0 !== Ms ? Ms : -1],
        Ys = null !== as && void 0 !== as ? as : ms[null !== (qs = Ps.type) && void 0 !== qs ? qs : -1];
      return void 0 === Ys ? null : {
        kind: 1 === Ps.pointerType ? "touch" : Ys,
        change: void 0 === as ? -1 : 1
      }
    }

    function MM(ss) {
      var Ms;
      return ss.type === xs.e.IncrementalSnapshot && (null === (Ms = ss.data) || void 0 === Ms ? void 0 : Ms.source) === xs.i.Scroll
    }

    function qM(ss, Ms, qs) {
      const Ps = [],
        as = {},
        Ys = (ss, Ms) => {
          const qs = as[ss];
          void 0 !== qs && (Ps.push({
            startMs: qs.sinceMs,
            endMs: Math.min(Ms, qs.sinceMs + 6e4)
          }), delete as[ss])
        };
      let bs = 0;
      const gs = ss => {
        for (; bs < qs.length && qs[bs].startMs <= ss; bs++) Ys("mouse", qs[bs].startMs), Ys("touch", qs[bs].startMs)
      };
      for (const vs of ss) {
        const ss = Ms.toEpoch(vs.timestamp);
        gs(ss);
        for (const Ms of ["mouse", "touch"]) void 0 !== as[Ms] && ss - as[Ms].sinceMs > 6e4 && Ys(Ms, ss);
        if (MM(vs)) Ys("touch", ss);
        else {
          const Ms = sM(vs),
            qs = null === Ms ? void 0 : as[Ms.kind];
          1 === (null === Ms || void 0 === Ms ? void 0 : Ms.change) && void 0 === qs ? as[Ms.kind] = {
            count: 1,
            sinceMs: ss
          } : null !== Ms && void 0 !== qs && (qs.count += Ms.change, 0 === qs.count && Ys(Ms.kind, ss))
        }
        ws(vs) && Ps.push({
          startMs: ss,
          endMs: ss
        })
      }
      return gs(1 / 0), Ys("mouse", 1 / 0), Ys("touch", 1 / 0), Ps.sort(((ss, Ms) => ss.startMs - Ms.startMs))
    }

    function PM(ss, Ms) {
      const qs = [];
      for (const bs of ss)
        if (bs.type === xs.e.Custom) {
          var Ps;
          const ss = null === (Ps = bs.data) || void 0 === Ps ? void 0 : Ps.tag,
            as = void 0 === ss ? void 0 : us[ss];
          void 0 !== as && qs.push({
            kind: as,
            atMs: Ms.toEpoch(bs.timestamp)
          })
        } else if (bs.type === xs.e.Plugin) {
        var as, Ys;
        const ss = bs.data;
        "rrweb/console@1" !== (null === ss || void 0 === ss ? void 0 : ss.plugin) || "error" !== (null === (as = ss.payload) || void 0 === as ? void 0 : as.level) && "assert" !== (null === (Ys = ss.payload) || void 0 === Ys ? void 0 : Ys.level) || qs.push({
          kind: "error",
          atMs: Ms.toEpoch(bs.timestamp)
        })
      }
      return qs
    }
    const aM = 3e6;
    class YM {
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : aM;
        this.fetchUrls = ss, this.onUrls = Ms, this.wallNowMs = qs, this.refreshableAfterMs = Ps, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = qs()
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
        const Ms = this.wallNowMs();
        this.lastRefreshWallMs = Ms;
        let qs = !1;
        ss().then((ss => {
          this.destroyed || (this.urlsFetchedAtWallMs = Ms, this.onUrls(ss))
        })).catch((ss => {
          console.error("Failed to refresh the replay's URLs.", ss), qs = !0
        })).finally((() => {
          this.inFlight = !1, qs && this.request()
        }))
      }
    }
    class bM {
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : aM;
        this.source = ss, this.description = Ms, this.wallNowMs = qs, this.refreshableAfterMs = Ps, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(ss) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const Ms = this.wallNowMs();
        for (const qs of ss) this.entries.set(qs.sequence, {
          urls: qs,
          fetchedAtWallMs: Ms
        })
      }
      get(ss) {
        const Ms = this.getFresh(ss);
        return null !== Ms ? Ms : null === this.source || this.unavailable.has(ss) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(ss) {
        return null === this.getFresh(ss) && !this.unavailable.has(ss)
      }
      request(ss) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const Ms = ss.filter((ss => this.needs(ss)));
        Ms.length > 0 && this.fetch(this.source, Ms.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(ss) {
        const Ms = this.entries.get(ss);
        return void 0 === Ms ? null : null === this.source || this.wallNowMs() - Ms.fetchedAtWallMs < this.refreshableAfterMs ? Ms.urls : null
      }
      fetch(ss, Ms) {
        this.inFlight = !0;
        const qs = this.wallNowMs();
        ss.load(Ms).then((ss => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const Ps = new Set;
          for (const Ms of ss) this.entries.set(Ms.sequence, {
            urls: Ms,
            fetchedAtWallMs: qs
          }), Ps.add(Ms.sequence);
          for (const qs of Ms) Ps.has(qs) || (console.warn(`Replay sequence ${qs} has no ${this.description}.`), this.unavailable.add(qs))
        })).catch((ss => {
          console.error(`Failed to fetch the replay's ${this.description}.`, ss), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class gM {
      constructor(ss, Ms, qs, Ps) {
        let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          bs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : aM;
        this.load = Ms, this.onLoaded = qs, this.onFailed = Ps, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = vM([]), this.hidden = [], this.destroyed = !1, this.chunks = [...ss].sort(((ss, Ms) => ss.startMs - Ms.startMs)).map((ss => ({
          chunk: ss,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new bM(as, "telemetry URLs", Ys, bs), this.urls.reset(XM(ss))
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
      update(ss, Ms, qs) {
        if (null === this.load || this.destroyed) return;
        const Ps = Ms.toPosition(ss),
          as = Ms.toTime(Ps - 1e4),
          Ys = Ms.toTime(Ps + 6e4 * Math.max(1, qs)),
          bs = Ms.toTime(Ps + 12e4 * Math.max(1, qs)),
          gs = this.chunks.filter((ss => "idle" === ss.status && ss.chunk.endMs >= as && ss.chunk.startMs <= bs)).sort(((Ms, qs) => dM(ss, Ms.chunk) - dM(ss, qs.chunk)));
        this.urls.request(gs.flatMap((ss => {
          var Ms;
          let {
            chunk: qs
          } = ss;
          return null !== (Ms = qs.sequence) && void 0 !== Ms ? Ms : []
        })));
        for (const vs of gs) {
          if (this.loading >= 3) return;
          const ss = vs.chunk.startMs <= Ys ? this.getUrl(vs.chunk) : null;
          null !== ss && this.startLoad(vs, ss, this.load)
        }
      }
      replaceUrls(ss) {
        this.urls.reset(XM(ss));
        for (const Ms of this.chunks) {
          const qs = ss.find((ss => ss.startMs === Ms.chunk.startMs && ss.endMs === Ms.chunk.endMs));
          void 0 !== qs && (Ms.chunk = qs, "failed" === Ms.status && (Ms.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(ss) {
        var Ms;
        if (void 0 === ss.sequence) return null !== (Ms = ss.url) && void 0 !== Ms ? Ms : null;
        const qs = this.urls.get(ss.sequence);
        return "string" === typeof qs ? null : qs.url
      }
      startLoad(ss, Ms, qs) {
        ss.status = "loading", ss.attempts++, this.loading++, qs(Ms).then((Ms => {
          this.destroyed || (ss.status = "loaded", ss.telemetry = Ms, this.merge(), this.onLoaded())
        })).catch((Ms => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${ss.chunk.startMs}-${ss.chunk.endMs}.`, Ms), ss.status = ss.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const ss = function(ss) {
          const Ms = [];
          let qs = !1;
          for (const Ps of ss) {
            const ss = Ms.at(-1);
            if (null === Ps.telemetry) {
              qs = !1;
              continue
            }
            const as = FM(Ps.telemetry, Ps.chunk);
            void 0 !== ss && qs && Ps.chunk.startMs <= ss.endMs + 1e3 ? (ss.telemetry.push(as), ss.endMs = Ps.chunk.endMs) : (Ms.push({
              telemetry: [as],
              endMs: Ps.chunk.endMs
            }), qs = !0)
          }
          return Ms.map((ss => ({
            telemetry: zM(vM(ss.telemetry), ss.endMs),
            endMs: ss.endMs
          })))
        }(this.chunks);
        this.merged = vM(ss.map((ss => ss.telemetry))), this.hidden = ss.flatMap((ss => function(ss, Ms) {
          const qs = [];
          let Ps = null;
          for (const {
              atMs: as,
              event: Ys
            }
            of ss.events) "hidden" === Ys && null === Ps ? Ps = as : "visible" === Ys && null !== Ps && (qs.push({
            startMs: Ps,
            endMs: as
          }), Ps = null);
          return null !== Ps && qs.push({
            startMs: Ps,
            endMs: Ms
          }), Ls(qs)
        }(ss.telemetry, ss.endMs)))
      }
    }

    function vM(ss) {
      return {
        inputRecorded: ss.some((ss => ss.keys.length > 0)),
        frames: ss.flatMap((ss => ss.frames)),
        states: ss.flatMap((ss => ss.states)),
        events: ss.flatMap((ss => ss.events)),
        actions: ss.flatMap((ss => ss.actions)),
        keys: ss.flatMap((ss => ss.keys))
      }
    }

    function FM(ss, Ms) {
      const {
        actions: qs
      } = ss;
      return !ss.inputRecorded || qs.length > 0 && qs[0].atMs <= Ms.startMs + 1 ? ss : {
        ...ss,
        actions: [{
          atMs: Ms.startMs,
          bits: 0
        }, ...qs]
      }
    }

    function zM(ss, Ms) {
      const qs = ss.actions.at(-1);
      return void 0 === qs || 0 === qs.bits ? ss : {
        ...ss,
        actions: [...ss.actions, {
          atMs: Ms,
          bits: 0
        }]
      }
    }

    function XM(ss) {
      return ss.flatMap((ss => {
        let {
          sequence: Ms,
          url: qs
        } = ss;
        return void 0 === Ms || void 0 === qs ? [] : [{
          sequence: Ms,
          url: qs
        }]
      }))
    }

    function dM(ss, Ms) {
      return ss < Ms.startMs ? Ms.startMs - ss : ss > Ms.endMs ? 2 * (ss - Ms.endMs) : 0
    }
    class oM {
      constructor(ss, Ms, qs, Ps) {
        this.data = ss, this.domClock = Ms, this.timeline = qs, this.options = Ps, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new gM(ss.telemetryChunks, Ps.loadTelemetryChunk, (() => {
          this.rebuild()
        }), Ps.onTelemetryFailed, Ps.telemetryUrls), this.rebuild()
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
      update(ss, Ms) {
        this.telemetry.update(ss, this.timeline, Ms)
      }
      replaceTelemetryUrls(ss) {
        this.telemetry.replaceUrls(ss)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(ss) {
        return this.telemetry.hiddenRanges.some(BM(ss))
      }
      isVideoGapAt(ss) {
        return this.videoGapRanges.some(BM(ss))
      }
      rebuild() {
        const ss = this.telemetry.telemetry,
          Ms = this.telemetry.hiddenRanges;
        var qs, Ps;
        this.videoGapRanges = Vs(ss.frames, this.data.videoSegments, Ms), null !== this.activity && (qs = this.activity.hidden, Ps = Ms, qs.length === Ps.length && qs.every(((ss, Ms) => ss.startMs === Ps[Ms].startMs && ss.endMs === Ps[Ms].endMs))) || (this.activity = {
          hidden: Ms,
          GJ: qM(this.data.domEvents, this.domClock, Ms)
        }), this.inactiveRangeList = function(ss, Ms, qs, Ps) {
          const as = [...Ms];
          if (ss.length > 0) {
            let Ms = qs.startMs;
            for (const Ys of [...ss, {
                startMs: qs.endMs,
                endMs: qs.endMs
              }]) {
              const ss = Ys.startMs - 1e3;
              ss - Ms >= Ps && as.push({
                startMs: Ms,
                endMs: ss
              }), Ms = Math.max(Ms, Ys.endMs)
            }
          }
          return Ls(as).filter((ss => ss.endMs - ss.startMs >= Ps))
        }(this.activity.GJ, Ms, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(ss) {
          const {
            timeline: Ms
          } = ss;
          return [...PM(ss.domEvents, ss.domClock), ...ss.telemetry.events.filter((ss => {
            let {
              event: Ms
            } = ss;
            return "contextLost" === Ms
          })).map((ss => {
            let {
              atMs: Ms
            } = ss;
            return {
              kind: "graphicsCrash",
              atMs: Ms
            }
          })), ...ss.hidden.map((ss => ({
            kind: "hidden",
            atMs: ss.startMs,
            endMs: ss.endMs
          }))), ...ss.extraMarkers].filter((ss => ss.atMs >= Ms.startMs && ss.atMs <= Ms.endMs && (Ms.contains(ss.atMs) || Ms.contains(ss.atMs - 1)))).sort(((ss, Ms) => ss.atMs - Ms.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: ss,
          extraMarkers: this.data.markers,
          hidden: Ms,
          timeline: this.timeline
        })
      }
    }

    function BM(ss) {
      return Ms => ss >= Ms.startMs && ss < Ms.endMs
    }
    class OM {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (ss, Ms, qs) => {
            let {
              replayer: Ps
            } = qs;
            this.record(ss), Ms && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(Ps)
            })))
          }
        }
      }
      settle(ss) {
        const Ms = ss.iframe.contentDocument;
        if (null === Ms || void 0 === Ms || !Ms.documentElement.classList.contains("rrweb-paused")) return;
        const qs = ss.getMetaData().startTime + ss.getCurrentTime();
        ! function(ss, Ms, qs, Ps) {
          for (const as of ss) {
            const ss = as.effect,
              Ys = qs.get(Ms.getId(ss.target)),
              bs = void 0 === Ys ? 1 / 0 : Ps - Ys,
              gs = Math.min(Math.max(bs, Number(as.currentTime)), Number(ss.getComputedTiming().endTime));
            Number.isFinite(gs) && (as.currentTime = gs)
          }
        }(Ms.getAnimations(), ss.getMirror(), this.addedAt, qs)
      }
      record(ss) {
        if (ss.type === xs.e.FullSnapshot) this.addedAt.clear();
        else if (ss.type === xs.e.IncrementalSnapshot && ss.data.source === xs.i.Mutation) {
          for (const {
              id: Ms
            }
            of ss.data.removes) this.addedAt.delete(Ms);
          for (const {
              node: Ms
            }
            of ss.data.adds) this.addedAt.set(Ms.id, ss.timestamp)
        }
      }
    }
    const JM = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      iM = new Set(["srcset", "imagesrcset"]),
      DM = new Set(["to", "from", "by", "values"]),
      tM = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      GM = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      ZM = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      UM = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      QM = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      WM = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      EM = /^data:image\/(?!svg)/i,
      cM = "about:invalid";

    function SM(ss, Ms) {
      let {
        hosts: qs
      } = Ms, Ps = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const as = ss.trim();
      if (/[\\\u0000-\u001f]/.test(as)) return !1;
      if (!WM.test(as)) return !0;
      let Ys;
      try {
        Ys = new URL(as.startsWith("//") ? `https:${as}` : as)
      } catch {
        return !1
      }
      return "data:" === Ys.protocol ? Ps ? "text/css" !== as.slice(5).split(/[,;]/)[0].trim().toLowerCase() : EM.test(as) : "blob:" === Ys.protocol || ("http:" === Ys.protocol || "https:" === Ys.protocol) && qs.some((ss => Ys.hostname === ss || Ys.hostname.endsWith(`.${ss}`)))
    }

    function pM(ss, Ms) {
      return ss.replace(GM, (function(ss) {
        for (var qs = arguments.length, Ps = new Array(qs > 1 ? qs - 1 : 0), as = 1; as < qs; as++) Ps[as - 1] = arguments[as];
        if (SM(Ps.slice(0, 7).find((ss => "string" === typeof ss)), Ms, !0)) return ss;
        const Ys = ss.slice(0, 4).toLowerCase();
        return "url(" === Ys ? `url("${cM}")` : "@imp" === Ys ? `@import "${cM}"` : `"${cM}"`
      }))
    }

    function HM(ss) {
      return QM.test(ss.replace(GM, '""'))
    }

    function KM(ss) {
      let Ms = "between";
      for (let qs = 0; qs < ss.length; qs++) {
        const Ps = ss[qs];
        if ("/" === Ps && "*" === ss[qs + 1]) {
          if (qs = ss.indexOf("*/", qs + 2), -1 === qs) return "open";
          qs++, Ms = "between"
        } else if ('"' === Ps || "'" === Ps) {
          for (qs++; qs < ss.length && ss[qs] !== Ps && !/[\n\r\f]/.test(ss[qs]); qs++) "\\" === ss[qs] && qs++;
          if (qs >= ss.length) return "open";
          Ms = "token"
        } else "\\" === Ps ? (qs++, Ms = "token") : ";" === Ps || "{" === Ps || "}" === Ps ? Ms = "between" : /\s/.test(Ps) || (Ms = "token")
      }
      return Ms
    }

    function nM(ss, Ms) {
      const qs = pM(ss, Ms);
      if (HM(qs) || "open" === KM(qs)) return "";
      if (!qs.includes("\\")) return qs;
      const Ps = function(ss) {
        return ss.replace(UM, ((ss, Ms, qs) => void 0 !== Ms ? String.fromCodePoint(Math.min(parseInt(Ms, 16), 1114111)) : null !== qs && void 0 !== qs ? qs : ""))
      }(qs);
      return pM(Ps, Ms) !== Ps || HM(Ps) ? "" : qs
    }

    function IM(ss, Ms) {
      const qs = ZM.test(ss) ? nM(ss, Ms) : ss;
      return qs.split("/* rr_split */").every((ss => "between" === KM(ss))) ? qs : ""
    }

    function kM(ss, Ms, qs) {
      if ("string" === typeof Ms) {
        const Ps = ss.toLowerCase();
        if (tM.has(Ps)) return null;
        if (iM.has(Ps)) return function(ss, Ms) {
          return ss.split(",").every((ss => {
            const qs = ss.trim().split(/\s+/)[0];
            return void 0 === qs || "" === qs || SM(qs, Ms)
          }))
        }(Ms, qs) ? Ms : null;
        if (DM.has(Ps)) {
          return Ms.split(";").every((ss => SM(ss, qs))) ? kM("", Ms, qs) : null
        }
        return JM.has(Ps) ? SM(Ms, qs) ? Ms : null : "_csstext" === Ps ? IM(Ms, qs) : ZM.test(Ms) ? nM(Ms, qs) : Ms
      }
      if (Array.isArray(Ms)) return Ms.map((ss => kM("", ss, qs)));
      if (null !== Ms && "object" === typeof Ms) {
        const Ps = "style" === ss.toLowerCase(),
          as = {};
        for (const [ss, bs] of Object.entries(Ms)) as[ss] = kM(Ps ? "" : ss, bs, qs);
        const {
          id: Ys
        } = as;
        if ("number" === typeof Ys && qs.styleTextIds.has(Ys))
          for (const ss of ["textContent", "value"]) {
            const Ms = as[ss];
            "string" === typeof Ms && (as[ss] = IM(Ms, qs))
          }
        return as
      }
      return Ms
    }

    function xM(ss, Ms) {
      const qs = (ss, Ps) => {
        if (null === ss || "object" !== typeof ss) return;
        const as = ss;
        if (Ms(as, Ps), Array.isArray(as.childNodes))
          for (const Ms of as.childNodes) qs(Ms, as.id)
      };
      for (const Ps of ss) {
        const ss = Ps.data;
        if (Ps.type === xs.e.FullSnapshot) qs(null === ss || void 0 === ss ? void 0 : ss.node, null);
        else if (Ps.type === xs.e.IncrementalSnapshot && Array.isArray(null === ss || void 0 === ss ? void 0 : ss.adds))
          for (const Ms of ss.adds) qs(null === Ms || void 0 === Ms ? void 0 : Ms.node, null === Ms || void 0 === Ms ? void 0 : Ms.parentId)
      }
    }

    function LM(ss) {
      const Ms = new Set,
        qs = [];
      xM(ss, ((ss, Ps) => {
        let {
          id: as,
          tagName: Ys
        } = ss;
        "number" === typeof as && ("string" === typeof Ys && "style" === Ys.toLowerCase() && Ms.add(as), qs.push({
          id: as,
          parentId: Ps
        }))
      }));
      const Ps = new Set;
      for (const {
          id: as,
          parentId: Ys
        }
        of qs) "number" === typeof Ys && Ms.has(Ys) && Ps.add(as);
      return Ps
    }
    const TM = {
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
      lM = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      AM = "(min-width: 0px)",
      fM = "(not (min-width: 0px))",
      RM = /@media\b[^{;]*/gi,
      yM = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      CM = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      eM = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function hM(ss) {
      const Ms = ss.attributes,
        qs = null === Ms || void 0 === Ms ? void 0 : Ms.rel,
        Ps = null === Ms || void 0 === Ms ? void 0 : Ms.href;
      return "link" === ss.tagName && "string" === typeof qs && qs.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof Ps ? Ps : null
    }

    function NM(ss) {
      const Ms = new Map;
      xM(ss, (ss => {
        const qs = hM(ss);
        null !== qs && Ms.set(ss.id, qs)
      }));
      const qs = new Map;
      for (const as of ss) {
        const ss = as.data;
        if (as.type === xs.e.IncrementalSnapshot && (null === ss || void 0 === ss ? void 0 : ss.source) === xs.i.Mutation)
          for (const as of null !== (Ps = ss.attributes) && void 0 !== Ps ? Ps : []) {
            var Ps;
            const ss = as.attributes._cssText,
              Ys = Ms.get(as.id);
            "string" !== typeof ss || void 0 === Ys || qs.has(Ys) || qs.set(Ys, ss)
          }
      }
      return qs
    }

    function uM(ss, Ms, qs) {
      var Ps;
      if ("string" === typeof ss) {
        if (!Ms) return ss;
        const Ps = function(ss) {
          return ss.replace(CM, "$1-webkit-mask-clip: $3; $2")
        }(ss);
        return null === qs.pointer ? Ps : function(ss, Ms) {
          return ss.replace(RM, (ss => ss.replace(yM, ((ss, qs, Ps) => {
            const as = qs.toLowerCase(),
              Ys = TM[Ms][as];
            if (void 0 === Ps) return "none" === Ys ? fM : AM;
            const bs = Ps.toLowerCase();
            return lM[as].includes(bs) ? bs === Ys ? AM : fM : ss
          }))))
        }(Ps, qs.pointer)
      }
      if (Array.isArray(ss)) {
        let Ms = !1;
        const Ps = ss.map((ss => {
          const Ps = uM(ss, !1, qs);
          return Ms ||= Ps !== ss, Ps
        }));
        return Ms ? Ps : ss
      }
      if (null === ss || "object" !== typeof ss) return ss;
      const as = function(ss, Ms) {
          const qs = ss.attributes,
            Ps = hM(ss),
            as = null !== Ps && void 0 === (null === qs || void 0 === qs ? void 0 : qs._cssText) ? Ms.sheets.get(Ps) : void 0;
          return void 0 === as ? ss : {
            ...ss,
            attributes: {
              ...qs,
              _cssText: as
            }
          }
        }(ss, qs),
        {
          id: Ys
        } = as,
        bs = "number" === typeof Ys && qs.styleTextIds.has(Ys);
      let gs = null;
      for (const [vs, Fs] of Object.entries(as)) {
        const ss = uM(Fs, eM.has(vs) || bs && ("textContent" === vs || "value" === vs), qs);
        ss !== Fs && (gs ??= {
          ...as
        }, gs[vs] = ss)
      }
      return null !== (Ps = gs) && void 0 !== Ps ? Ps : as
    }
    const VM = "brv-styles",
      wM = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      rM = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${wM.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class jM {
      static create(ss, Ms, qs, Ps, as, Ys, bs, gs) {
        if (!Ms.some((ss => ss.type === xs.e.FullSnapshot))) return null;
        const vs = function(ss, Ms) {
          const qs = {
            sheets: NM(ss),
            styleTextIds: LM(ss),
            pointer: Ms
          };
          return ss.map((ss => {
            if (ss.type !== xs.e.FullSnapshot && ss.type !== xs.e.IncrementalSnapshot) return ss;
            const Ms = uM(ss.data, !1, qs);
            return Ms === ss.data ? ss : {
              ...ss,
              data: Ms
            }
          }))
        }(function(ss, Ms) {
          const qs = {
            hosts: Ms,
            styleTextIds: LM(ss)
          };
          return ss.map((ss => ss.type === xs.e.Meta ? ss : {
            ...ss,
            data: kM("data", ss.data, qs)
          }))
        }(Ms, Ys), qs);
        return new jM(ss, vs, Ps, as, bs, gs)
      }
      constructor(ss, Ms, qs, Ps, as, Ys) {
        var bs, gs, vs, Fs;
        this.domClock = qs, this.canvasSelectors = Ps, this.videoLayer = as, this.replayer = void 0, this.pausedAnimations = new OM, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (bs = null === (gs = Ms[0]) || void 0 === gs ? void 0 : gs.timestamp) && void 0 !== bs ? bs : 0, this.lastDomMs = null !== (vs = null === (Fs = Ms.at(-1)) || void 0 === Fs ? void 0 : Fs.timestamp) && void 0 !== vs ? vs : 0, this.replayer = new xs.o(Ms, {
          root: ss,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: wM
        }), this.replayer.on("resize", (ss => {
          const {
            width: Ms,
            height: qs
          } = ss;
          Ys({
            width: Ms,
            height: qs
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(ss, Ms) {
        const qs = this.domOffsetAt(ss);
        Ms ? this.replayer.play(qs) : this.replayer.pause(qs), this.lastDomCheckMs = performance.now()
      }
      update(ss, Ms, qs) {
        qs - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = qs, this.placeVideoOverCanvas()), Ms && qs - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = qs, this.checkDrift(ss))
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
        const Ms = this.domOffsetAt(ss);
        Ms >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - Ms) > 400 && this.replayer.play(Ms)
      }
      placeVideoOverCanvas() {
        const ss = this.replayer.iframe.contentDocument,
          Ms = null === ss ? null : function(ss, Ms) {
            for (const qs of Ms) {
              const Ms = ss.querySelector(qs);
              if (null !== Ms) return Ms
            }
            return null
          }(ss, this.canvasSelectors),
          qs = this.videoLayer.element;
        null !== Ms ? (qs.previousSibling !== Ms && Ms.after(qs), qs.style.display = "", qs.style.left = `${Ms.offsetLeft}px`, qs.style.top = `${Ms.offsetTop}px`, qs.style.width = `${Ms.offsetWidth}px`, qs.style.height = `${Ms.offsetHeight}px`) : qs.style.display = "none"
      }
    }
    const mM = {
      width: 1280,
      height: 720
    };
    class sq {
      constructor(ss, Ms) {
        this.root = ss, this.onViewportChanged = Ms, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", ss.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(ss)
      }
      setViewport(ss) {
        var Ms;
        null === ss || ss.width <= 0 || ss.height <= 0 || ss.width === (null === (Ms = this.viewport) || void 0 === Ms ? void 0 : Ms.width) && ss.height === this.viewport.height || (this.viewport = ss, this.element.style.width = `${ss.width}px`, this.element.style.height = `${ss.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var ss;
        const Ms = null !== (ss = this.viewport) && void 0 !== ss ? ss : mM,
          qs = this.root.getBoundingClientRect(),
          Ps = Math.min(qs.width / Ms.width, qs.height / Ms.height),
          as = (qs.width - Ms.width * Ps) / 2,
          Ys = (qs.height - Ms.height * Ps) / 2;
        this.element.style.transform = `translate(${as}px, ${Ys}px) scale(${Ps})`
      }
    }
    class Mq {
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aM;
        this.urls = void 0, this.urls = new bM(ss, "video URLs", Ms, qs)
      }
      reset(ss) {
        this.urls.reset(ss.flatMap((ss => {
          var Ms;
          return null !== (Ms = function(ss) {
            return "url" in ss ? null === ss.url ? null : {
              sequence: ss.sequence,
              url: ss.url
            } : void 0 === ss.partUrls ? null : {
              sequence: ss.sequence,
              partUrls: ss.partUrls
            }
          }(ss)) && void 0 !== Ms ? Ms : []
        })))
      }
      get(ss) {
        return this.urls.get(ss)
      }
      update(ss, Ms, qs) {
        this.urls.request(function(ss, Ms, qs, Ps) {
          return ss.filter((ss => ss.endMs > Ms && ss.startMs < Ms + qs && Ps(ss.sequence))).map((ss => ss.sequence))
        }(ss, Ms, 12e4 * Math.max(1, qs), (ss => this.urls.needs(ss))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function qq(ss, Ms, qs) {
      const Ps = [];
      let as = ss.length,
        Ys = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, ss.length)
      }, (() => (async () => {
        for (; Ys < as;) {
          const gs = Ys++;
          try {
            Ps[gs] = await Ms(ss[gs], qs)
          } catch (bs) {
            if (qs.aborted) throw bs;
            console.warn(`Replay video part ${gs} failed to load; playing the parts before it.`, bs), as = Math.min(as, gs)
          }
        }
      })()))), Ps.slice(0, as)
    }

    function Pq(ss) {
      const Ms = [];
      let qs = 0;
      for (const zs of ss) Ms.push(qs), qs += zs.byteLength;
      let Ps = 0;
      const as = qs => {
          for (; Ms[Ps] > qs;) Ps--;
          for (; Ps + 1 < Ms.length && Ms[Ps + 1] <= qs;) Ps++;
          return ss[Ps][qs - Ms[Ps]]
        },
        Ys = ss => as(ss) * 2 ** 24 + 65536 * as(ss + 1) + 256 * as(ss + 2) + as(ss + 3);
      let bs = 0,
        gs = !1,
        vs = !1,
        Fs = 0;
      for (; bs + 8 <= qs;) {
        const ss = String.fromCharCode(as(bs + 4), as(bs + 5), as(bs + 6), as(bs + 7));
        let Ms = Ys(bs);
        if (1 === Ms) {
          if (bs + 16 > qs) break;
          Ms = Ys(bs + 8) * 2 ** 32 + Ys(bs + 12)
        } else 0 === Ms && (Ms = qs - bs);
        if (Ms < 8 || bs + Ms > qs) break;
        bs += Ms, "moov" === ss ? gs = !0 : "moof" === ss ? vs = !0 : "mdat" === ss && vs ? (vs = !1, Fs = bs) : !vs && Fs > 0 && (Fs = bs)
      }
      return gs && Fs > 0 ? Fs : null
    }
    async function aq(ss, Ms) {
      const qs = await fetch(ss, {
        signal: Ms
      });
      if (!qs.ok) throw new Error(`HTTP ${qs.status}`);
      return qs.arrayBuffer()
    }
    class Yq {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aq,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = ss, this.capacity = Ms, this.blobs = new Map
      }
      get(ss, Ms) {
        const qs = bq(ss, Ms),
          Ps = this.blobs.get(qs);
        return void 0 === Ps ? null : (this.remember(qs, Ps), Ps)
      }
      async load(ss, Ms, qs) {
        const Ps = await qq(Ms, this.fetchPart, qs),
          as = function(ss) {
            const Ms = ss.map((ss => new Uint8Array(ss))),
              qs = Pq(Ms);
            return null === qs ? null : new Blob(function(ss, Ms) {
              const qs = [];
              let Ps = Ms;
              for (const as of ss) {
                if (Ps <= 0) break;
                qs.push(as.byteLength <= Ps ? as : as.subarray(0, Ps)), Ps -= as.byteLength
              }
              return qs
            }(Ms, qs), {
              type: "video/mp4"
            })
          }(Ps);
        return null !== as && Ps.length === Ms.length && this.remember(bq(ss, Ms.length), as), as
      }
      remember(ss, Ms) {
        this.blobs.delete(ss), this.blobs.set(ss, Ms), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function bq(ss, Ms) {
      return `${ss}/${Ms}`
    }

    function gq(ss) {
      const Ms = function(ss) {
        return ss.map(((Ms, qs) => {
          const Ps = ss[qs + 1];
          return void 0 === Ps ? Ms.endMs : Math.min(Ms.endMs, Ps.startMs)
        }))
      }(ss);
      return ss.map(((ss, qs) => ({
        ...ss,
        endMs: Ms[qs]
      }))).filter((ss => ss.endMs > ss.startMs))
    }

    function vq(ss, Ms) {
      let qs = 0,
        Ps = ss.length - 1;
      for (; qs <= Ps;) {
        const as = qs + Ps >> 1,
          Ys = ss[as];
        if (Ms < Ys.startMs) Ps = as - 1;
        else {
          if (!(Ms >= Ys.endMs)) return Ys;
          qs = as + 1
        }
      }
      return null
    }

    function Fq(ss, Ms) {
      return (Ms - ss.startMs) / 1e3
    }

    function zq(ss) {
      return Math.max(.4, .1 * ss)
    }

    function Xq(ss) {
      return Math.max(.0625, Math.min(16, ss))
    }
    class dq {
      constructor(ss, Ms, qs, Ps, as, Ys, bs) {
        this.still = Ms, this.clock = qs, this.frameDurationS = Ps, this.wallNowMs = as, this.onLoadFailed = bs, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new Yq, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = gq(ss), this.segmentUrls = new Mq(Ys), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(ss) {
        var Ms, qs;
        const Ps = null !== (Ms = null !== (qs = vq(this.segments, ss)) && void 0 !== qs ? qs : this.segments.find((Ms => Ms.startMs > ss))) && void 0 !== Ms ? Ms : this.segments.at(-1);
        return void 0 === Ps ? null : {
          width: Ps.width,
          height: Ps.height
        }
      }
      failedAt(ss) {
        const Ms = vq(this.segments, ss);
        return null !== Ms && this.failed.has(Ms.sequence)
      }
      replaceSegments(ss, Ms) {
        for (const qs of this.slots.values()) this.release(qs);
        this.slots.clear(), this.failed.clear(), this.segments = gq(ss), this.segmentUrls.reset(this.segments), this.still = Ms
      }
      update(ss) {
        var Ms, qs;
        this.segmentUrls.update(this.segments, ss, this.clock.speed);
        const Ps = vq(this.segments, ss),
          as = function(ss, Ms) {
            const qs = ss.find((ss => ss.startMs > Ms));
            return void 0 === qs ? null : qs.startMs - Ms <= ("parts" in qs ? 15e3 : 8e3) ? qs : null
          }(this.segments, ss);
        this.evictExcept([Ps, as, null !== (Ms = null === (qs = this.shown) || void 0 === qs ? void 0 : qs.segment) && void 0 !== Ms ? Ms : null]), null !== as && this.getSlot(as), this.showStill(null === Ps ? function(ss, Ms, qs) {
          if (null === Ms) return null;
          const Ps = ss.at(-1);
          return void 0 === Ps ? qs >= Ms.atMs - 1e4 ? Ms : null : qs >= Ps.endMs && Math.abs(Ms.atMs - Ps.endMs) <= 1e4 ? Ms : null
        }(this.segments, this.still, ss) : null);
        const Ys = null === Ps ? null : this.getSlot(Ps);
        if (null !== Ys) {
          this.sync(Ys, Fq(Ys.segment, ss)), Ys.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !Ys.video.seeking && this.show(Ys);
          for (const ss of this.slots.values()) ss === Ys || ss.video.paused || ss.video.pause()
        } else {
          null === Ps && this.show(null);
          for (const ss of this.slots.values()) ss.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: ss,
          sumAbsDriftMs: Ms,
          maxAbsDriftMs: qs,
          withinOneFrame: Ps,
          seeks: as
        } = this.stats;
        return {
          frames: ss,
          meanAbsDriftMs: 0 === ss ? 0 : Ms / ss,
          maxAbsDriftMs: qs,
          withinOneFrame: 0 === ss ? 1 : Ps / ss,
          seeks: as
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
      sync(ss, Ms) {
        const {
          video: qs
        } = ss;
        if (qs.seeking) return;
        const {
          playing: Ps,
          speed: as
        } = this.clock, Ys = Ps && as < 16, bs = function(ss) {
          let {
            targetS: Ms,
            currentS: qs,
            playing: Ps,
            speed: as,
            frameDurationS: Ys
          } = ss;
          const bs = qs - Ms;
          if (!Ps) return Math.abs(bs) > Ys / 2 ? {
            kind: "seek",
            mediaTimeS: Ms
          } : {
            kind: "none"
          };
          if (Math.abs(bs) > zq(as)) return {
            kind: "seek",
            mediaTimeS: Ms
          };
          if (Math.abs(bs) < Ys / 4) return {
            kind: "rate",
            playbackRate: Xq(as)
          };
          const gs = as - bs / .5;
          return {
            kind: "rate",
            playbackRate: Xq(Math.max(.5 * as, Math.min(1.5 * as, gs)))
          }
        }({
          targetS: Ms,
          currentS: qs.currentTime,
          playing: Ys,
          speed: as,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === bs.kind) {
          const Ms = this.seekLatencyS * as,
            gs = Ps ? Ys ? Math.min(Ms, zq(as) / 2) : Ms : 0;
          ss.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, Ys && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), qs.currentTime = Math.max(0, bs.mediaTimeS + gs)
        } else "rate" === bs.kind && Math.abs(qs.playbackRate - bs.playbackRate) > .001 && (qs.playbackRate = bs.playbackRate);
        Ys && qs.paused && qs.currentTime < qs.duration ? (qs.playbackRate = Xq(as), qs.play().catch((ss => {
          console.warn("Replay video refused to play.", ss)
        }))) : Ys || qs.paused || qs.pause()
      }
      getSlot(ss) {
        const Ms = this.slots.get(ss.sequence);
        if (void 0 !== Ms) return Ms;
        const qs = "parts" in ss ? this.blobs.get(ss.sequence, ss.parts) : null,
          Ps = null === qs ? this.segmentUrls.get(ss.sequence) : null;
        if ("pending" === Ps) return null;
        if ("failed" === Ps) return this.failed.has(ss.sequence) || (console.error(`Replay video segment ${ss.sequence} has no URLs to load.`), this.markFailed(ss)), null;
        const as = document.createElement("video");
        as.className = "brv-video", as.muted = !0, as.playsInline = !0, as.preload = "auto", as.disablePictureInPicture = !0;
        const Ys = {
          segment: ss,
          video: as,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== qs ? this.playBlob(Ys, qs) : null !== Ps && ("url" in Ps ? as.src = Ps.url : this.loadParts(Ys, Ps.partUrls)), as.addEventListener("seeked", (() => {
          if (null !== Ys.seekStartedWallMs) {
            const ss = (this.wallNowMs() - Ys.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, ss), Ys.seekStartedWallMs = null
          }
        })), as.addEventListener("loadeddata", (() => {
          this.slots.get(ss.sequence) === Ys && this.failed.delete(ss.sequence)
        })), as.addEventListener("error", (() => {
          this.slots.get(ss.sequence) === Ys && (console.error(`Replay video segment ${ss.sequence} failed to load.`, as.error), this.markFailed(ss))
        })), this.watchFrames(Ys), this.element.appendChild(as), this.slots.set(ss.sequence, Ys), Ys
      }
      loadParts(ss, Ms) {
        this.blobs.load(ss.segment.sequence, Ms, ss.abort.signal).then((Ms => {
          if (this.slots.get(ss.segment.sequence) === ss) return null === Ms ? (console.error(`Replay video segment ${ss.segment.sequence} has no playable parts.`), void this.markFailed(ss.segment)) : void this.playBlob(ss, Ms)
        }), (Ms => {
          this.slots.get(ss.segment.sequence) === ss && (console.error(`Replay video segment ${ss.segment.sequence} failed to load.`, Ms), this.markFailed(ss.segment))
        }))
      }
      playBlob(ss, Ms) {
        ss.objectUrl = URL.createObjectURL(Ms), ss.video.src = ss.objectUrl
      }
      markFailed(ss) {
        this.failed.add(ss.sequence), this.onLoadFailed()
      }
      showStill(ss) {
        const Ms = null !== ss && ss.url !== this.failedStillUrl ? ss : null;
        null !== Ms && this.stillImage.getAttribute("src") !== Ms.url && (this.stillImage.src = Ms.url);
        const qs = null !== Ms && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        qs !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", qs), this.stillShown = qs)
      }
      show(ss) {
        var Ms;
        this.shown !== ss && (null === (Ms = this.shown) || void 0 === Ms || Ms.video.classList.remove("brv-video-shown"), null === ss || void 0 === ss || ss.video.classList.add("brv-video-shown"), this.shown = ss)
      }
      evictExcept(ss) {
        for (const [Ms, qs] of this.slots) ss.includes(qs.segment) || (this.release(qs), this.slots.delete(Ms))
      }
      release(ss) {
        this.shown === ss && (this.shown = null), ss.abort.abort(), ss.video.pause(), ss.video.removeAttribute("src"), ss.video.load(), ss.video.remove(), null !== ss.objectUrl && URL.revokeObjectURL(ss.objectUrl)
      }
      watchFrames(ss) {
        const {
          video: Ms
        } = ss;
        if ("function" !== typeof Ms.requestVideoFrameCallback) return;
        const qs = (Ps, as) => {
          if (!this.slots.has(ss.segment.sequence)) return;
          const Ys = Ms.ownerDocument.defaultView,
            bs = null === Ys ? 0 : Ys.performance.timeOrigin - performance.timeOrigin,
            gs = Fq(ss.segment, this.clock.timeAtWall(as.expectedDisplayTime + bs)),
            vs = this.lastPresented,
            Fs = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== vs && vs.slot === ss && Fs && this.clock.playing && as.mediaTime > vs.mediaTimeS) {
            const ss = Math.abs(function(ss, Ms, qs) {
              return qs < ss ? 1e3 * (qs - ss) : 1e3 * Math.max(0, qs - Ms)
            }(vs.mediaTimeS, as.mediaTime, vs.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += ss, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, ss), ss <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: ss,
            mediaTimeS: as.mediaTime,
            clockMediaTimeS: gs
          }, Ms.requestVideoFrameCallback(qs)
        };
        Ms.requestVideoFrameCallback(qs)
      }
    }
    const oq = 1 / 30,
      Bq = ["#noa-canvas", "#noa-container"];
    class Oq {
      constructor(ss, Ms) {
        var qs, Ps, as, Ys, bs, gs, vs, Fs;
        let zs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.iX = () => {
          this.frame = requestAnimationFrame(this.iX);
          const ss = performance.now();
          this.applySkips();
          const Ms = this.clock.timeMs();
          this.annotations.update(Ms, this.clock.speed), this.videoLayer.update(Ms), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(Ms)) : this.domLayer.update(Ms, this.clock.playing, ss);
          const qs = this.getState();
          (null === this.lastState || function(ss, Ms) {
            return Object.keys(ss).some((qs => "positionMs" === qs ? Math.floor(ss.positionMs / 1e3) !== Math.floor(Ms.positionMs / 1e3) : ss[qs] !== Ms[qs]))
          }(qs, this.lastState)) && this.emitState(qs)
        };
        const Xs = () => performance.now();
        this.lowFps = null !== (qs = zs.lowFps) && void 0 !== qs ? qs : 25;
        const ds = new ys(Ms.domEvents);
        this.timeline = new Ts(Ms.windows.length > 0 ? Ms.windows : [As(Ms, ds)]), this.chapters = [...Ms.chapters].sort(((ss, Ms) => ss.startMs - Ms.startMs)), this.annotations = new oM(Ms, ds, this.timeline, {
          inactivityThresholdMs: null !== (Ps = zs.inactivityThresholdMs) && void 0 !== Ps ? Ps : 1e4,
          loadTelemetryChunk: null !== (as = zs.loadTelemetryChunk) && void 0 !== as ? as : null,
          telemetryUrls: null !== (Ys = zs.telemetryUrls) && void 0 !== Ys ? Ys : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new YM(null !== (bs = zs.refreshUrls) && void 0 !== bs ? bs : null, (ss => {
          this.videoLayer.replaceSegments(ls(ss.videoSegments), ss.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(ss.telemetryChunks)
        })), this.clock = new fs(this.timeline.startMs, Xs), this.stage = new sq(ss, (() => {
          var ss;
          null === (ss = this.domLayer) || void 0 === ss || ss.invalidateCanvasRect()
        })), this.videoLayer = new dq(ls(Ms.videoSegments), Ms.still, this.clock, oq, Xs, null !== (gs = zs.segmentUrls) && void 0 !== gs ? gs : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = jM.create(this.stage.element, Ms.domEvents, Ms.recordedPointer, ds, null !== (vs = zs.canvasSelectors) && void 0 !== vs ? vs : Bq, null !== (Fs = zs.resourceHosts) && void 0 !== Fs ? Fs : [], this.videoLayer, (ss => {
          this.stage.setViewport(ss)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.iX()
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
        this.clock.pause(), this.seekBy(ss * oq * 1e3)
      }
      setSpeed(ss) {
        var Ms;
        this.clock.setSpeed(ss), null === (Ms = this.domLayer) || void 0 === Ms || Ms.setSpeed(ss), this.emit()
      }
      setSkipInactive(ss) {
        this.skipInactive = ss, this.emit()
      }
      goToChapter(ss) {
        const Ms = this.clock.timeMs(),
          qs = 1 === ss ? this.chapters.find((ss => ss.startMs > Ms + 500)) : this.chapters.findLast((ss => ss.startMs < Ms - 2e3));
        void 0 !== qs && this.seekToTime(qs.startMs)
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
        const Ms = this.clock.timeMs(),
          qs = this.timeline.nextPlayableTime(Ms);
        if (null === qs) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const Ps = this.skipInactive ? this.annotations.inactiveRanges.find((ss => qs >= ss.startMs && qs < ss.endMs - 500)) : void 0,
          as = null !== (ss = null === Ps || void 0 === Ps ? void 0 : Ps.endMs) && void 0 !== ss ? ss : qs;
        as !== Ms && this.seekToTime(as)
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
        for (const Ms of this.listeners) Ms(ss)
      }
    }
    const Jq = 2500,
      iq = 5;

    function Dq(ss) {
      let {
        label: Ms,
        fb: qs,
        wide: Ps = !1
      } = ss;
      return (0, is.jsx)("span", {
        className: `brv-key${qs?" brv-key-held":""}${Ps?" brv-key-wide":""}`,
        children: Ms
      })
    }
    const tq = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function Gq(ss) {
      const [Ms, qs] = (0, Ps.useState)({
        bits: 0,
        presses: []
      });
      return (0, Ps.useEffect)((() => {
        let Ms = 0,
          Ps = "";
        const as = () => {
          Ms = requestAnimationFrame(as);
          const Ys = ss.timeline.toTime(ss.getPositionMs()),
            {
              actions: bs,
              keys: gs
            } = ss.input,
            ds = function(ss, Ms) {
              const qs = Fs(ss, Ms);
              return qs < 0 ? 0 : ss[qs].bits
            }(bs, Ys),
            os = function(ss, Ms, qs, Ps) {
              const as = Math.floor(Ms / qs) * qs,
                Ys = new Map;
              for (let bs = Fs(ss, as + qs); bs >= 0 && ss[bs].atMs >= as; bs--) {
                const Ms = ss[bs];
                if (!Ms.down || !Ms.inPlay || Ms.atMs === as + qs) continue;
                const Ps = {
                    code: Ms.code,
                    unbound: vs(Ms)
                  },
                  gs = zs(Ps),
                  Fs = Ys.get(gs);
                void 0 === Fs ? Ys.set(gs, {
                  key: Ps,
                  presses: 1
                }) : Fs.presses++
              }
              return [...Ys].sort(((ss, Ms) => Xs([ss[0], ss[1].presses], [Ms[0], Ms[1].presses]))).slice(0, Ps).map((ss => {
                let [, {
                  key: Ms
                }] = ss;
                return Ms
              }))
            }(gs, Ys, Jq, iq),
            Bs = `${ds};${os.map((ss=>zs(ss))).join(",")}`;
          Bs !== Ps && (Ps = Bs, qs({
            bits: ds,
            presses: os
          }))
        };
        return as(), () => {
          cancelAnimationFrame(Ms)
        }
      }), [ss]), Ms
    }

    function Zq(ss) {
      let {
        controller: Ms,
        labels: qs
      } = ss;
      const {
        bits: Ps,
        presses: as
      } = Gq(Ms), Ys = ss => function(ss, Ms) {
        return 0 !== (ss & 1 << bs.indexOf(Ms))
      }(Ps, ss);
      return (0, is.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, is.jsx)("div", {
          className: "brv-input-slot",
          children: as.map((ss => {
            const Ms = os(ss.code);
            return (0, is.jsx)("span", {
              className: ss.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: ss.unbound ? qs.unboundKey(Ms) : Ms
            }, zs(ss))
          }))
        }), (0, is.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, is.jsxs)("div", {
            className: "brv-keys",
            children: [(0, is.jsx)("div", {
              className: "brv-keys-row",
              children: (0, is.jsx)(Dq, {
                label: "W",
                fb: Ys("forward")
              })
            }), (0, is.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, is.jsx)(Dq, {
                label: "A",
                fb: Ys("left")
              }), (0, is.jsx)(Dq, {
                label: "S",
                fb: Ys("backward")
              }), (0, is.jsx)(Dq, {
                label: "D",
                fb: Ys("right")
              })]
            }), (0, is.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, is.jsx)(Dq, {
                label: "Shift",
                fb: Ys("sprint")
              }), (0, is.jsx)(Dq, {
                label: "Ctrl",
                fb: Ys("crouch")
              }), (0, is.jsx)(Dq, {
                label: "Space",
                fb: Ys("jump"),
                wide: !0
              })]
            })]
          }), (0, is.jsx)("div", {
            className: "brv-mouse",
            children: tq.map((ss => {
              let {
                action: Ms,
                className: qs
              } = ss;
              return (0, is.jsx)("span", {
                className: `${qs}${Ys(Ms)?" brv-key-held":""}`
              }, Ms)
            }))
          })]
        })]
      })
    }
    const Uq = {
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

    function Qq(ss) {
      let {
        path: Ms
      } = ss;
      return (0, is.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, is.jsx)("path", {
          d: Ms
        })
      })
    }
    const Wq = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function Eq(ss) {
      let {
        label: Ms,
        onClick: qs,
        children: Ps
      } = ss;
      return (0, is.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: Ms,
        "aria-label": Ms,
        onClick: qs,
        children: Ps
      })
    }

    function cq(ss) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === ss ? document.exitFullscreen() : ss.requestFullscreen()).catch((ss => {
        console.warn("Couldn't toggle fullscreen.", ss)
      }))
    }

    function Sq(ss) {
      let {
        data: Ms,
        className: qs,
        autoPlay: as = !1,
        options: Ys,
        labels: bs = Uq,
        onController: gs
      } = ss;
      const vs = (0, Ps.useRef)(null),
        Fs = (0, Ps.useRef)(null),
        zs = (0, Ps.useRef)(Ys);
      zs.current = Ys;
      const Xs = (0, Ps.useRef)(as);
      Xs.current = as;
      const ds = (0, Ps.useRef)(gs);
      ds.current = gs;
      const [os, Bs] = (0, Ps.useState)(null), [Os, Ds] = (0, Ps.useState)(null), [Gs, Zs] = (0, Ps.useState)(!0), Us = () => {
        Zs((ss => !ss))
      };
      (0, Ps.useEffect)((() => {
        var ss;
        ! function(ss) {
          if (null !== ss.getElementById(VM)) return;
          const Ms = ss.createElement("style");
          Ms.id = VM, Ms.textContent = rM, ss.head.appendChild(Ms)
        }(document);
        const qs = new Oq(vs.current, Ms, zs.current),
          Ps = qs.subscribe(Ds);
        return Bs(qs), null === (ss = ds.current) || void 0 === ss || ss.call(ds, qs), Xs.current && qs.play(), Fs.current.focus({
          preventScroll: !0
        }), () => {
          var ss;
          Ps(), qs.destroy(), null === (ss = ds.current) || void 0 === ss || ss.call(ds, null)
        }
      }), [Ms]);
      const Ws = null !== os && os.input.inputRecorded,
        Es = null === os || null === Os ? void 0 : os.chapters.findLast((ss => os.timeline.toPosition(ss.startMs) <= Os.positionMs));
      return (0, is.jsxs)("div", {
        ref: Fs,
        className: void 0 === qs ? "brv-player" : `brv-player ${qs}`,
        tabIndex: 0,
        onKeyDown: ss => {
          if (ss.target instanceof HTMLSelectElement) return;
          if (" " === ss.key && ss.target !== ss.currentTarget && ss.target instanceof HTMLButtonElement) return;
          const Ms = function(ss) {
            let {
              key: Ms,
              shiftKey: qs,
              ctrlKey: Ps,
              metaKey: as,
              altKey: Ys
            } = ss;
            if (Ps || as || Ys) return null;
            const bs = Number(Ms) - 1;
            if (/^[1-9]$/.test(Ms) && bs < ks.length) return {
              type: "setSpeed",
              speed: ks[bs]
            };
            switch (Ms.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: qs ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: qs ? 1e3 : 5e3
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
                  type: "chapter", direction: qs ? -1 : 1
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
          null !== Ms && null !== os && null !== Os && (ss.preventDefault(), function(ss, Ms, qs, Ps) {
            switch (Ms.type) {
              case "togglePlay":
                ss.togglePlay();
                break;
              case "seekBy":
                ss.seekBy(Ms.deltaMs);
                break;
              case "stepFrame":
                ss.stepFrame(Ms.direction);
                break;
              case "setSpeed":
                ss.setSpeed(Ms.speed);
                break;
              case "chapter":
                ss.goToChapter(Ms.direction);
                break;
              case "toggleSkipInactive":
                ss.setSkipInactive(!qs.skipInactive);
                break;
              case "toggleFullscreen":
                cq(Ps.root);
                break;
              case "toggleKeys":
                Ps.toggleKeys()
            }
          }(os, Ms, Os, {
            root: ss.currentTarget,
            toggleKeys: Us
          }))
        },
        children: [(0, is.jsxs)("div", {
          ref: vs,
          className: "brv-viewport",
          onClick: () => {
            null === os || void 0 === os || os.togglePlay()
          },
          children: [null !== Os && null !== Os.notice && (0, is.jsx)("div", {
            className: "brv-overlay",
            children: bs[Os.notice]
          }), null !== os && Gs && Ws && (0, is.jsx)(Zq, {
            controller: os,
            labels: bs
          })]
        }), null !== os && null !== Os && (0, is.jsxs)(is.Fragment, {
          children: [(0, is.jsx)(Qs, {
            controller: os,
            frames: os.frames,
            input: os.input,
            markers: os.markers,
            inactiveRanges: os.inactiveRanges,
            videoGaps: os.videoGaps,
            labels: bs
          }), os.chapters.length > 1 && (0, is.jsx)("div", {
            className: "brv-chapters",
            children: os.chapters.map((ss => (0, is.jsxs)("button", {
              type: "button",
              className: ss === Es ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                os.seekToPosition(os.timeline.toPosition(ss.startMs))
              },
              children: [ss.label, " \xb7 ", ts(ss.endMs - ss.startMs)]
            }, ss.startMs)))
          }), (0, is.jsxs)("div", {
            className: "brv-controls",
            children: [(0, is.jsx)(Eq, {
              label: Os.playing ? bs.pause : bs.play,
              onClick: () => {
                os.togglePlay()
              },
              children: (0, is.jsx)(Qq, {
                path: Os.playing ? Wq.pause : Wq.play
              })
            }), (0, is.jsxs)("span", {
              className: "brv-time",
              children: [ts(Os.positionMs), " / ", ts(Os.durationMs)]
            }), (0, is.jsx)("select", {
              className: "brv-speed",
              value: Os.speed,
              title: `${bs.speed} (1-${ks.length})`,
              "aria-label": bs.speed,
              onChange: ss => {
                os.setSpeed(Number(ss.target.value))
              },
              children: ks.map((ss => (0, is.jsxs)("option", {
                value: ss,
                children: [ss, "x"]
              }, ss)))
            }), (0, is.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": Os.skipInactive,
              title: `${bs.skipInactive} (S)`,
              onClick: () => {
                os.setSkipInactive(!Os.skipInactive)
              },
              children: [(0, is.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), bs.skipInactive]
            }), Ws && (0, is.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": Gs,
              title: `${bs.keys} (I)`,
              onClick: Us,
              children: [(0, is.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), bs.keys]
            }), document.fullscreenEnabled && (0, is.jsx)(Eq, {
              label: bs.fullscreen,
              onClick: () => {
                cq(Fs.current)
              },
              children: (0, is.jsx)(Qq, {
                path: Wq.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var pq = qs(6781);
    const Hq = ["bloxd.io", window.location.hostname];

    function Kq(ss) {
      let {
        gameAnalyticsId: Ms,
        recordingId: qs,
        userContext: as,
        autoPlay: Ys
      } = ss;
      const {
        t: bs
      } = (0, Es.H)(), [gs, vs] = (0, Ps.useState)({
        status: "loading"
      }), [Fs, zs] = (0, Ps.useState)(0), Xs = (0, Ps.useMemo)((() => function(ss) {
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
          fps: Ms => ss("studio:replayFps", {
            fps: Ms
          }),
          keys: ss("studio:replayKeys"),
          unboundKey: Ms => ss("studio:replayUnboundKey", {
            key: Ms
          }),
          unboundKeys: Ms => ss("studio:replayUnboundKeys", {
            keys: Ms
          })
        }
      }(bs)), [bs]), ds = (0, Ps.useMemo)((() => ({
        resourceHosts: Hq,
        loadTelemetryChunk: Ks.y,
        refreshUrls: async () => (0, Ks.s)(await pq.b.getReplay(as, Ms, qs)),
        segmentUrls: {
          load: async ss => (await pq.b.getReplaySegmentUrls(as, Ms, qs, ss, [])).videoSegments,
          maxSequences: Is.c
        },
        telemetryUrls: {
          load: async ss => (await pq.b.getReplaySegmentUrls(as, Ms, qs, [], ss)).telemetrySegments,
          maxSequences: Is.i
        }
      })), [Ms, qs]);
      return (0, Ps.useEffect)((() => {
        let ss = !1;
        return vs({
          status: "loading"
        }), (0, Ks.B)({
          getReplay: () => pq.b.getReplay(as, Ms, qs),
          loadDomEvents: Ks.x,
          onPreparing: () => {
            vs({
              status: "preparing"
            })
          },
          wait: ss => new Promise((Ms => {
            setTimeout(Ms, ss)
          })),
          isCancelled: () => ss
        }).then((Ms => {
          if (!ss && null !== Ms) {
            const ss = (0, Ks.w)(Ms.replay, Ms.domEvents, (ss => bs("studio:replayVisit", {
              number: ss
            })));
            vs({
              status: "loaded",
              value: ss
            })
          }
        })).catch((Ms => {
          console.error("Failed to load studio replay", Ms), ss || vs({
            status: "error",
            message: (0, Ks.o)(Ms, bs("studio:replayLoadFailed"))
          })
        })), () => {
          ss = !0
        }
      }), [Ms, qs, Fs]), "loading" === gs.status ? (0, is.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, is.jsx)(Ss.c, {})
      }) : "preparing" === gs.status ? (0, is.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, is.jsx)(Ss.c, {}), bs("studio:replayPreparing")]
      }) : "error" === gs.status ? (0, is.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [gs.message, (0, is.jsx)(ps.P, {
          onClick: () => {
            zs((ss => ss + 1))
          },
          children: bs("general:tryAgain")
        })]
      }) : (0, is.jsx)(Sq, {
        className: "StudioReplayPlayer",
        data: gs.value,
        labels: Xs,
        options: ds,
        autoPlay: Ys || Fs > 0
      })
    }

    function nq(ss) {
      let {
        onPlay: Ms
      } = ss;
      const {
        t: qs
      } = (0, Es.H)();
      return (0, is.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": qs("general:play"),
        onClick: Ms,
        children: (0, is.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, is.jsx)(Hs.c, {
            name: "play"
          })
        })
      })
    }
    const Iq = Ks.P.replay,
      kq = Ks.P.filters,
      xq = Ks.P.endedAt,
      Lq = {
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
      Tq = {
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

    function lq(ss) {
      let {
        item: Ms,
        selected: qs,
        onSelect: Ps
      } = ss;
      const {
        t: as
      } = (0, Es.H)(), bs = (0, Ks.r)(Ms);
      return (0, is.jsxs)("button", {
        type: "button",
        className: Ys()("StudioReplayListItem", {
          StudioReplayListItemSelected: qs
        }),
        onClick: Ps,
        children: [(0, is.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, is.jsx)("span", {
            children: (0, Ks.k)(Ms.startedAtMs)
          }), (0, is.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: ts(Ms.inGameDurationMs)
          })]
        }), bs.length > 0 && (0, is.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: bs.map((ss => (0, is.jsx)("span", {
            className: Ys()("StudioReplayTag", `StudioReplayTag-${ss}`),
            children: as(Tq[ss])
          }, ss)))
        })]
      })
    }

    function Aq(ss) {
      let {
        gameAnalyticsId: Ms,
        userContext: qs,
        availability: Ps
      } = ss;
      const {
        t: as
      } = (0, Es.H)();
      return "on" === Ps ? (0, is.jsx)(fq, {
        gameAnalyticsId: Ms,
        userContext: qs
      }) : "failed" === Ps ? (0, is.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, is.jsx)(Hs.c, {
          name: "face-dizzy"
        }), as("studio:replaysStartFailed"), (0, is.jsx)(ps.P, {
          onClick: () => {
            Ws.e.startNow()
          },
          children: as("general:tryAgain")
        })]
      }) : (0, is.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, is.jsx)(Ss.c, {})
      })
    }

    function fq(ss) {
      var Ms, qs;
      let {
        gameAnalyticsId: as,
        userContext: bs
      } = ss;
      const {
        t: gs
      } = (0, Es.H)(), vs = function(ss, Ms) {
        const {
          t: qs
        } = (0, Es.H)(), [as, Ys] = (0, Ps.useState)({
          status: "loading"
        });
        return (0, Ps.useEffect)((() => {
          let Ps = !1;
          return Ys({
            status: "loading"
          }), pq.b.listReplays(Ms, ss).then((ss => {
            Ps || Ys({
              status: "loaded",
              value: ss
            })
          })).catch((ss => {
            console.error("Failed to list studio replays", ss), Ps || Ys({
              status: "error",
              message: (0, Ks.o)(ss, qs("studio:replaysLoadFailed"))
            })
          })), () => {
            Ps = !0
          }
        }), [ss]), as
      }(as, bs), [Fs, zs] = (0, cs.n)(), Xs = (0, Ks.J)(Fs.get(kq)), ds = (0, Ks.F)(Fs.get(xq)), os = Fs.get(Iq), Bs = "loaded" === vs.status ? (0, Ks.d)(vs.value.recordings, Xs, ds) : [], Os = "loaded" === vs.status ? (0, Ks.Q)(vs.value.recordings, Bs, os) : [], Ds = null !== (Ms = null !== os && void 0 !== os ? os : null === (qs = Os[0]) || void 0 === qs ? void 0 : qs.recordingId) && void 0 !== Ms ? Ms : null, [ts, Gs] = (0, Ps.useState)(os), [Zs, Us] = (0, Ps.useState)(!1), Qs = (0, Ps.useRef)(null), Ws = (0, Ps.useRef)(null !== os), Is = (0, Ps.useRef)(null);

      function ks(ss) {
        ss === ts && ss === Ds || (Is.current = null, Ws.current = !0, Us(!0), Gs(ss), zs((Ms => {
          (0, cs.h)(Ms, Iq, ss)
        }), {
          push: !0
        }))
      }

      function xs(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        Ds !== ts && (Is.current = Ds), zs((qs => {
          (0, cs.h)(qs, Iq, Ds), (0, cs.h)(qs, kq, (0, Ks.i)(ss)), Ms && (0, cs.h)(qs, xq, null)
        }))
      }
      if ((0, Ps.useEffect)((() => {
          null !== os && os !== Is.current && Gs(os)
        }), [os]), (0, Ps.useEffect)((() => {
          Ws.current && null !== Qs.current && (Ws.current = !1, Qs.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [ts, vs.status]), "loading" === vs.status) return (0, is.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, is.jsx)(Ss.c, {})
      });
      if ("error" === vs.status) return (0, is.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, is.jsx)(Hs.c, {
          name: "face-dizzy"
        }), vs.message]
      });
      const {
        recordings: Ls,
        dailyQuota: Ts
      } = vs.value;
      if (0 === Ls.length) return (0, is.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, is.jsx)(Hs.c, {
          name: "video"
        }), gs(0 === Ts ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const ls = Ks.M.filter((ss => Ls.some((Ms => (0, Ks.D)(Ms, ss))))),
        As = Ds !== ts;
      return (0, is.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, is.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== ds && (0, is.jsxs)(ps.P, {
            active: !0,
            onClick: () => {
              xs(Xs, !0)
            },
            children: [gs("studio:replaysFilterEndedAt", {
              minutes: (0, ns.u)(ds.minute, ds.orLonger ? ds.minute : 1 / 0)
            }), (0, is.jsx)(Hs.c, {
              name: "xmark"
            })]
          }), ls.map((ss => (0, is.jsx)(ps.P, {
            active: Xs.includes(ss),
            onClick: () => {
              ! function(ss) {
                xs(Xs.includes(ss) ? Xs.filter((Ms => Ms !== ss)) : [...Xs, ss])
              }(ss)
            },
            children: gs(Lq[ss])
          }, ss))), Ts > 0 && (0, is.jsx)("span", {
            className: "StudioReplaysQuota",
            children: gs("studio:replaysQuota", {
              count: Ts
            })
          })]
        }), (0, is.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, is.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === Bs.length && (0, is.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [gs("studio:replaysNoMatch"), (0, is.jsx)(ps.P, {
                onClick: () => {
                  xs([], !0)
                },
                children: gs("studio:replaysClearFilters")
              })]
            }), Os.map((ss => (0, is.jsx)(lq, {
              item: ss,
              selected: ss.recordingId === Ds,
              onSelect: () => {
                ks(ss.recordingId)
              }
            }, ss.recordingId)))]
          }), null !== Ds && (0, is.jsxs)("div", {
            ref: Qs,
            className: Ys()("StudioReplayViewer", {
              StudioReplayViewerWaiting: As
            }),
            children: [!As && (0, is.jsx)(Kq, {
              gameAnalyticsId: as,
              recordingId: Ds,
              userContext: bs,
              autoPlay: Zs
            }, Ds), As && (0, is.jsx)(nq, {
              onPlay: () => {
                ks(Ds)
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