export const id = 333;
export const ids = [333];
export const modules = {
  44685: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      default: () => BQ
    });
    var Yb = Qb(73),
      Vb = Qb(1385),
      Hb = Qb.n(Vb);
    const Sb = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      rb = 3e3;

    function fb(bb) {
      return bb.down && bb.inPlay && !bb.bound
    }

    function mb(bb, Lb) {
      let Qb = 0,
        Yb = bb.length;
      for (; Qb < Yb;) {
        const Vb = Qb + Yb >> 1;
        bb[Vb].atMs <= Lb ? Qb = Vb + 1 : Yb = Vb
      }
      return Qb - 1
    }

    function Ab(bb) {
      let {
        code: Lb,
        unbound: Qb
      } = bb;
      return `${Lb}:${Qb}`
    }

    function Fb(bb, Lb) {
      return Lb[1] - bb[1] || (bb[0] < Lb[0] ? -1 : 1)
    }
    const wb = {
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

    function Xb(bb) {
      var Lb;
      const Qb = wb[bb];
      if (void 0 !== Qb) return Qb;
      const Yb = null !== (Lb = /^(?:Key|Digit)(.)$/.exec(bb)) && void 0 !== Lb ? Lb : /^Numpad(.+)$/.exec(bb);
      return null !== Yb ? bb.startsWith("Numpad") ? `Num ${Yb[1]}` : Yb[1] : bb
    }
    const Gb = 250,
      Tb = 60;
    var kb = Qb(1569);
    const ib = 6;

    function ab(bb) {
      const Lb = Math.max(0, Math.floor(bb / 1e3)),
        Qb = Math.floor(Lb / 3600),
        Yb = Math.floor(Lb % 3600 / 60),
        Vb = String(Lb % 60).padStart(2, "0");
      return Qb > 0 ? `${Qb}:${String(Yb).padStart(2,"0")}:${Vb}` : `${Yb}:${Vb}`
    }

    function lb(bb, Lb) {
      return getComputedStyle(bb).getPropertyValue(Lb).trim()
    }

    function Nb(bb, Lb) {
      switch (bb.kind) {
        case "note":
          return bb.label;
        case "hidden":
          return Lb.tabHidden;
        default:
          return Lb[bb.kind]
      }
    }

    function sb(bb) {
      let {
        draw: Lb,
        className: Qb
      } = bb;
      const Vb = (0, Yb.useRef)(null);
      return (0, Yb.useEffect)((() => {
        const bb = Vb.current,
          Qb = bb.getContext("2d");
        if (null === Lb || null === Qb) return;
        const {
          clientWidth: Yb,
          clientHeight: Hb
        } = bb, Sb = window.devicePixelRatio;
        bb.width = Math.round(Yb * Sb), bb.height = Math.round(Hb * Sb), Qb.setTransform(Sb, 0, 0, Sb, 0, 0), Lb(Qb, Yb, Hb, bb)
      }), [Lb]), (0, kb.jsx)("canvas", {
        ref: Vb,
        className: Qb
      })
    }

    function xb(bb) {
      let {
        controller: Lb,
        frames: Qb,
        input: Vb,
        markers: Hb,
        inactiveRanges: Sb,
        videoGaps: mb,
        labels: Ab
      } = bb;
      const {
        timeline: wb
      } = Lb, xb = (0, Yb.useRef)(null), [zb, Pb] = (0, Yb.useState)(0), [gb, Jb] = (0, Yb.useState)(null), eb = (0, Yb.useRef)(null), Kb = Math.max(1, wb.durationMs);
      ! function(bb, Lb, Qb) {
        (0, Yb.useEffect)((() => {
          let Yb = 0,
            Vb = NaN;
          const Hb = () => {
            var Sb;
            Yb = requestAnimationFrame(Hb);
            const rb = (null !== (Sb = Lb.current) && void 0 !== Sb ? Sb : bb.getPositionMs()) / Math.max(1, bb.timeline.durationMs) * 100;
            rb !== Vb && (Vb = rb, Qb.current.style.setProperty("--brv-position", `${rb}%`))
          };
          return Hb(), () => {
            cancelAnimationFrame(Yb)
          }
        }), [bb])
      }(Lb, eb, xb), (0, Yb.useEffect)((() => {
        const bb = xb.current,
          Lb = new ResizeObserver((() => {
            Pb(bb.clientWidth)
          }));
        return Lb.observe(bb), () => {
          Lb.disconnect()
        }
      }), []);
      const pb = (0, Yb.useMemo)((() => 0 === zb ? null : function(bb, Lb, Qb) {
          const Yb = Math.max(1, Math.min(Qb, Math.floor(Lb.durationMs / Gb))),
            Vb = Lb.durationMs / Yb,
            Hb = new Array(Yb).fill(0);
          for (const Sb of bb) Lb.contains(Sb.atMs) && Hb[Math.min(Yb - 1, Math.floor(Lb.toPosition(Sb.atMs) / Vb))]++;
          return {
            bucketMs: Vb,
            fps: Hb.map((bb => 0 === bb ? null : 1e3 * bb / Vb))
          }
        }(Qb, wb, Math.round(zb))), [Qb, wb, zb]),
        Mb = Lb.lowFps,
        ob = (0, Yb.useMemo)((() => null === pb ? null : (bb, Lb, Qb, Yb) => {
          ! function(bb, Lb, Qb, Yb, Vb, Hb) {
            bb.clearRect(0, 0, Qb, Yb);
            const Sb = Qb / Lb.fps.length;
            Lb.fps.forEach(((Lb, Qb) => {
              if (null === Lb) return;
              const rb = Math.max(1, Math.min(Lb, Tb) / Tb * Yb);
              bb.fillStyle = Lb < Vb ? Hb.lowFps : Hb.fps, bb.fillRect(Qb * Sb, Yb - rb, Math.max(1, Sb), rb)
            }))
          }(bb, pb, Lb, Qb, Mb, {
            fps: lb(Yb, "--brv-fps"),
            lowFps: lb(Yb, "--brv-low-fps")
          })
        }), [pb, Mb]),
        jb = (0, Yb.useMemo)((() => {
          if (0 === zb || !Vb.inputRecorded) return null;
          const bb = function(bb, Lb, Qb) {
            const Yb = Math.max(1, Lb.durationMs) / Qb,
              Vb = new Array(Qb).fill(0),
              Hb = new Array(Qb).fill(0);
            for (const Sb of bb) {
              if (!Sb.down || !Lb.contains(Sb.atMs)) continue;
              const bb = Math.min(Qb - 1, Math.floor(Lb.toPosition(Sb.atMs) / Yb));
              Vb[bb]++, fb(Sb) && Hb[bb]++
            }
            return {
              presses: Vb,
              unbound: Hb
            }
          }(Vb.keys, wb, Math.max(1, Math.round(zb)));
          return (Lb, Qb, Yb, Vb) => {
            ! function(bb, Lb, Qb, Yb, Vb) {
              bb.clearRect(0, 0, Qb, Yb);
              const Hb = Qb / Lb.presses.length;
              Lb.presses.forEach(((Qb, Sb) => {
                if (0 === Qb) return;
                const rb = Lb.unbound[Sb] > 0;
                bb.globalAlpha = rb ? 1 : Math.min(1, .35 + .15 * Qb), bb.fillStyle = rb ? Vb.unbound : Vb.presses, bb.fillRect(Sb * Hb, 0, Math.max(rb ? 2 : 1, Hb), Yb)
              })), bb.globalAlpha = 1
            }(Lb, bb, Qb, Yb, {
              presses: lb(Vb, "--brv-key-press"),
              unbound: lb(Vb, "--brv-key-unbound")
            })
          }
        }), [Vb, wb, zb]),
        Ib = (0, Yb.useMemo)((() => function(bb) {
          const Lb = [];
          for (const Yb of bb) {
            var Qb;
            if (!fb(Yb)) continue;
            let bb = Lb.at(-1);
            (void 0 === bb || Yb.atMs - bb.endMs > rb) && (bb = {
              startMs: Yb.atMs,
              endMs: Yb.atMs,
              counts: new Map
            }, Lb.push(bb)), bb.endMs = Yb.atMs, bb.counts.set(Yb.code, (null !== (Qb = bb.counts.get(Yb.code)) && void 0 !== Qb ? Qb : 0) + 1)
          }
          return Lb.map((bb => {
            let {
              startMs: Lb,
              endMs: Qb,
              counts: Yb
            } = bb;
            return {
              startMs: Lb,
              endMs: Qb,
              keys: [...Yb].sort(Fb)
            }
          }))
        }(Vb.keys.filter((bb => wb.contains(bb.atMs))))), [Vb.keys, wb]),
        Eb = bb => wb.toPosition(bb) / Kb * 100,
        Ob = bb => Eb(bb) / 100 * zb,
        Bb = bb => {
          const Lb = xb.current.getBoundingClientRect();
          return {
            px: bb - Lb.left,
            positionMs: Math.max(0, Math.min(Lb.width, bb - Lb.left)) / Lb.width * Kb
          }
        },
        hb = null === gb || 0 === zb ? null : {
          px: gb,
          positionMs: Math.max(0, Math.min(zb, gb)) / zb * Kb
        },
        tb = null === hb || null === pb ? null : function(bb, Lb) {
          const Qb = Math.max(0, Math.min(bb.fps.length - 1, Math.floor(Lb / bb.bucketMs))),
            Yb = bb.fps[Qb];
          return null === Yb ? null : Math.round(Yb)
        }(pb, hb.positionMs),
        Cb = null !== hb && mb.some((bb => hb.px >= Ob(bb.startMs) && hb.px < Ob(bb.endMs))),
        qb = null === hb ? void 0 : Hb.find((bb => {
          var Lb;
          return hb.px >= Ob(bb.atMs) - ib && hb.px <= Ob(null !== (Lb = bb.endMs) && void 0 !== Lb ? Lb : bb.atMs) + ib
        })),
        ub = null === hb ? void 0 : Ib.find((bb => hb.px >= Ob(bb.startMs) - ib && hb.px <= Ob(bb.endMs) + ib));
      return (0, kb.jsxs)("div", {
        ref: xb,
        className: Vb.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: bb => {
          bb.currentTarget.setPointerCapture(bb.pointerId);
          const Lb = Bb(bb.clientX);
          Jb(Lb.px), eb.current = Lb.positionMs
        },
        onPointerMove: bb => {
          const Lb = Bb(bb.clientX);
          Jb(Lb.px), null !== eb.current && (eb.current = Lb.positionMs)
        },
        onPointerUp: bb => {
          null !== eb.current && (Lb.seekToPosition(Bb(bb.clientX).positionMs), eb.current = null)
        },
        onPointerCancel: () => {
          eb.current = null, Jb(null)
        },
        onPointerLeave: () => {
          Jb(null)
        },
        children: [(0, kb.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, kb.jsx)(sb, {
            draw: ob,
            className: "brv-seekbar-canvas"
          }), Sb.map((bb => {
            const Lb = Eb(bb.startMs);
            return (0, kb.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${Lb}%`,
                width: Eb(bb.endMs) - Lb + "%"
              }
            }, bb.startMs)
          })), mb.map((bb => {
            const Lb = Eb(bb.startMs);
            return (0, kb.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${Lb}%`,
                width: Eb(bb.endMs) - Lb + "%"
              }
            }, bb.startMs)
          })), (0, kb.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== hb && (0, kb.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: hb.px
            }
          })]
        }), Vb.inputRecorded && (0, kb.jsx)(sb, {
          draw: jb,
          className: "brv-seekbar-input"
        }), (0, kb.jsx)("div", {
          className: "brv-seekbar-markers",
          children: Hb.map(((bb, Lb) => {
            var Qb;
            const Yb = Eb(bb.atMs),
              Vb = void 0 !== bb.endMs;
            return (0, kb.jsx)("div", {
              className: `brv-marker brv-marker-${bb.kind}${Vb?" brv-marker-range":""}`,
              style: {
                left: `${Yb}%`,
                width: Vb ? Eb(null !== (Qb = bb.endMs) && void 0 !== Qb ? Qb : bb.atMs) - Yb + "%" : void 0
              }
            }, Lb)
          }))
        }), (0, kb.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== hb && (0, kb.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: hb.px
          },
          children: [ab(hb.positionMs), null !== tb && ` \xb7 ${Ab.fps(tb)}`, void 0 !== qb && ` \xb7 ${Nb(qb,Ab)}`, Cb && ` \xb7 ${Ab.videoGap}`, void 0 !== ub && ` \xb7 ${Ab.unboundKeys((cb=ub.keys,cb.map((bb=>{let[Lb,Qb]=bb;return Qb>1?`${Xb(Lb)} \xd7${Qb}`:Xb(Lb)})).join(", ")))}`]
        })]
      });
      var cb
    }
    var zb = Qb(6313),
      Pb = Qb(1477),
      gb = Qb(6142),
      Jb = Qb(1821),
      eb = Qb(1811),
      Kb = Qb(1729),
      pb = Qb(8505),
      Mb = Qb(7104),
      ob = Qb(7098);
    const jb = [.5, 1, 2, 4, 8, 16];
    var Ib = Qb(44687);

    function Eb(bb) {
      const Lb = bb.filter((bb => bb.endMs > bb.startMs)).sort(((bb, Lb) => bb.startMs - Lb.startMs)),
        Qb = [];
      for (const Yb of Lb) {
        const bb = Qb.at(-1);
        void 0 !== bb && Yb.startMs <= bb.endMs ? bb.endMs = Math.max(bb.endMs, Yb.endMs) : Qb.push({
          ...Yb
        })
      }
      return Qb
    }
    class Ob {
      constructor(bb) {
        this.mk = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.mk = Eb(bb), this.positionStarts = [];
        let Lb = 0;
        for (const Qb of this.mk) this.positionStarts.push(Lb), Lb += Qb.endMs - Qb.startMs;
        this.durationMs = Lb
      }
      get startMs() {
        var bb, Lb;
        return null !== (bb = null === (Lb = this.mk[0]) || void 0 === Lb ? void 0 : Lb.startMs) && void 0 !== bb ? bb : 0
      }
      get endMs() {
        var bb, Lb;
        return null !== (bb = null === (Lb = this.mk.at(-1)) || void 0 === Lb ? void 0 : Lb.endMs) && void 0 !== bb ? bb : 0
      }
      toPosition(bb) {
        for (let Lb = 0; Lb < this.mk.length; Lb++) {
          const Qb = this.mk[Lb];
          if (bb < Qb.endMs) return this.positionStarts[Lb] + Math.max(0, bb - Qb.startMs)
        }
        return this.durationMs
      }
      toTime(bb) {
        const Lb = Math.max(0, Math.min(this.durationMs, bb));
        for (let Qb = this.mk.length - 1; Qb >= 0; Qb--)
          if (Lb >= this.positionStarts[Qb]) return this.mk[Qb].startMs + (Lb - this.positionStarts[Qb]);
        return this.startMs
      }
      contains(bb) {
        return this.mk.some((Lb => bb >= Lb.startMs && bb < Lb.endMs))
      }
      nextPlayableTime(bb) {
        for (const Lb of this.mk) {
          if (bb < Lb.startMs) return Lb.startMs;
          if (bb < Lb.endMs) return bb
        }
        return null
      }
    }

    function Bb(bb) {
      return [...bb].sort(((bb, Lb) => bb.startMs - Lb.startMs))
    }

    function hb(bb, Lb) {
      let Qb = 1 / 0,
        Yb = -1 / 0;
      const Vb = bb => {
        Qb = Math.min(Qb, bb), Yb = Math.max(Yb, bb)
      };
      for (const Hb of [...bb.videoSegments, ...bb.telemetryChunks]) Vb(Hb.startMs), Vb(Hb.endMs);
      for (const Hb of bb.domEvents) Vb(Lb.toEpoch(Hb.timestamp));
      return Qb < Yb ? {
        startMs: Qb,
        endMs: Yb
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class tb {
      constructor(bb, Lb) {
        this.wallNowMs = Lb, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = bb, this.anchorWallMs = Lb()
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
      timeAtWall(bb) {
        return this.playingState ? this.anchorTimeMs + (bb - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(bb) {
        this.anchorTimeMs = bb, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(bb) {
        this.reanchor(), this.speedState = bb
      }
      reanchor() {
        const bb = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(bb), this.anchorWallMs = bb
      }
    }
    const Cb = "bloxd-clock";
    class qb {
      constructor(bb) {
        this.samples = void 0, this.samples = [];
        for (const Qb of bb) {
          var Lb;
          const bb = Qb.data;
          Qb.type === Ib.c.Custom && (null === bb || void 0 === bb ? void 0 : bb.tag) === Cb && "number" === typeof(null === (Lb = bb.payload) || void 0 === Lb ? void 0 : Lb.epochMs) && this.samples.push({
            domMs: Qb.timestamp,
            offsetMs: bb.payload.epochMs - Qb.timestamp
          })
        }
        this.samples.sort(((bb, Lb) => bb.domMs - Lb.domMs))
      }
      toEpoch(bb) {
        return bb + this.offsetAtDom(bb)
      }
      toDom(bb) {
        return bb - this.offsetAtDom(bb)
      }
      offsetAtDom(bb) {
        var Lb, Qb;
        let Yb = 0,
          Vb = this.samples.length - 1;
        for (; Yb < Vb;) {
          const Lb = Math.ceil((Yb + Vb) / 2);
          this.samples[Lb].domMs <= bb ? Yb = Lb : Vb = Lb - 1
        }
        return null !== (Lb = null === (Qb = this.samples[Yb]) || void 0 === Qb ? void 0 : Qb.offsetMs) && void 0 !== Lb ? Lb : 0
      }
    }
    const ub = new Set([Ib.f.MouseMove, Ib.f.MouseInteraction, Ib.f.Scroll, Ib.f.Input, Ib.f.TouchMove, Ib.f.Drag]),
      cb = "bloxd-active",
      yb = "player_death",
      Wb = "error",
      Db = {
        $exception: "error",
        [Wb]: "error",
        death: "death",
        [yb]: "death"
      };

    function Ub(bb, Lb, Qb) {
      return function(bb, Lb) {
        const Qb = [];
        for (const Yb of bb) {
          let bb = Yb.startMs;
          for (const Vb of Lb) Vb.endMs <= bb || Vb.startMs >= Yb.endMs || (Vb.startMs > bb && Qb.push({
            startMs: bb,
            endMs: Vb.startMs
          }), bb = Math.max(bb, Vb.endMs));
          bb < Yb.endMs && Qb.push({
            startMs: bb,
            endMs: Yb.endMs
          })
        }
        return Qb
      }(function(bb) {
        const Lb = [];
        for (const Qb of bb) {
          const bb = Lb.at(-1);
          void 0 !== bb && Qb.atMs - bb.endMs <= 5e3 ? bb.endMs = Qb.atMs : Lb.push({
            startMs: Qb.atMs,
            endMs: Qb.atMs
          })
        }
        return Lb
      }(bb), Eb([...Lb, ...Qb])).filter((bb => bb.endMs - bb.startMs >= 1e3))
    }

    function Zb(bb) {
      var Lb, Qb, Yb;
      return bb.type === Ib.c.IncrementalSnapshot ? ub.has(null !== (Qb = null === (Yb = bb.data) || void 0 === Yb ? void 0 : Yb.source) && void 0 !== Qb ? Qb : -1) : bb.type === Ib.c.Custom && (null === (Lb = bb.data) || void 0 === Lb ? void 0 : Lb.tag) === cb
    }
    const nb = {
        [Ib.i.MouseDown]: "mouse",
        [Ib.i.TouchStart]: "touch"
      },
      vb = {
        [Ib.i.MouseUp]: "mouse",
        [Ib.i.TouchEnd]: "touch",
        [Ib.i.TouchCancel]: "touch"
      };

    function Rb(bb) {
      var Lb, Qb;
      const Yb = bb.data;
      if (bb.type !== Ib.c.IncrementalSnapshot || (null === Yb || void 0 === Yb ? void 0 : Yb.source) !== Ib.f.MouseInteraction) return null;
      const Vb = nb[null !== (Lb = Yb.type) && void 0 !== Lb ? Lb : -1],
        Hb = null !== Vb && void 0 !== Vb ? Vb : vb[null !== (Qb = Yb.type) && void 0 !== Qb ? Qb : -1];
      return void 0 === Hb ? null : {
        kind: 1 === Yb.pointerType ? "touch" : Hb,
        change: void 0 === Vb ? -1 : 1
      }
    }

    function db(bb) {
      var Lb;
      return bb.type === Ib.c.IncrementalSnapshot && (null === (Lb = bb.data) || void 0 === Lb ? void 0 : Lb.source) === Ib.f.Scroll
    }

    function bL(bb, Lb, Qb) {
      const Yb = [],
        Vb = {},
        Hb = (bb, Lb) => {
          const Qb = Vb[bb];
          void 0 !== Qb && (Yb.push({
            startMs: Qb.sinceMs,
            endMs: Math.min(Lb, Qb.sinceMs + 6e4)
          }), delete Vb[bb])
        };
      let Sb = 0;
      const rb = bb => {
        for (; Sb < Qb.length && Qb[Sb].startMs <= bb; Sb++) Hb("mouse", Qb[Sb].startMs), Hb("touch", Qb[Sb].startMs)
      };
      for (const fb of bb) {
        const bb = Lb.toEpoch(fb.timestamp);
        rb(bb);
        for (const Lb of ["mouse", "touch"]) void 0 !== Vb[Lb] && bb - Vb[Lb].sinceMs > 6e4 && Hb(Lb, bb);
        if (db(fb)) Hb("touch", bb);
        else {
          const Lb = Rb(fb),
            Qb = null === Lb ? void 0 : Vb[Lb.kind];
          1 === (null === Lb || void 0 === Lb ? void 0 : Lb.change) && void 0 === Qb ? Vb[Lb.kind] = {
            count: 1,
            sinceMs: bb
          } : null !== Lb && void 0 !== Qb && (Qb.count += Lb.change, 0 === Qb.count && Hb(Lb.kind, bb))
        }
        Zb(fb) && Yb.push({
          startMs: bb,
          endMs: bb
        })
      }
      return rb(1 / 0), Hb("mouse", 1 / 0), Hb("touch", 1 / 0), Yb.sort(((bb, Lb) => bb.startMs - Lb.startMs))
    }

    function LL(bb, Lb) {
      const Qb = [];
      for (const Sb of bb)
        if (Sb.type === Ib.c.Custom) {
          var Yb;
          const bb = null === (Yb = Sb.data) || void 0 === Yb ? void 0 : Yb.tag,
            Vb = void 0 === bb ? void 0 : Db[bb];
          void 0 !== Vb && Qb.push({
            kind: Vb,
            atMs: Lb.toEpoch(Sb.timestamp)
          })
        } else if (Sb.type === Ib.c.Plugin) {
        var Vb, Hb;
        const bb = Sb.data;
        "rrweb/console@1" !== (null === bb || void 0 === bb ? void 0 : bb.plugin) || "error" !== (null === (Vb = bb.payload) || void 0 === Vb ? void 0 : Vb.level) && "assert" !== (null === (Hb = bb.payload) || void 0 === Hb ? void 0 : Hb.level) || Qb.push({
          kind: "error",
          atMs: Lb.toEpoch(Sb.timestamp)
        })
      }
      return Qb
    }
    const QL = 3e6;
    class YL {
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : QL;
        this.fetchUrls = bb, this.onUrls = Lb, this.wallNowMs = Qb, this.refreshableAfterMs = Yb, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = Qb()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const bb = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        bb > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), bb) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(bb) {
        this.inFlight = !0;
        const Lb = this.wallNowMs();
        this.lastRefreshWallMs = Lb;
        let Qb = !1;
        bb().then((bb => {
          this.destroyed || (this.urlsFetchedAtWallMs = Lb, this.onUrls(bb))
        })).catch((bb => {
          console.error("Failed to refresh the replay's URLs.", bb), Qb = !0
        })).finally((() => {
          this.inFlight = !1, Qb && this.request()
        }))
      }
    }
    class VL {
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : QL;
        this.source = bb, this.description = Lb, this.wallNowMs = Qb, this.refreshableAfterMs = Yb, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(bb) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const Lb = this.wallNowMs();
        for (const Qb of bb) this.entries.set(Qb.sequence, {
          urls: Qb,
          fetchedAtWallMs: Lb
        })
      }
      get(bb) {
        const Lb = this.getFresh(bb);
        return null !== Lb ? Lb : null === this.source || this.unavailable.has(bb) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(bb) {
        return null === this.getFresh(bb) && !this.unavailable.has(bb)
      }
      request(bb) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const Lb = bb.filter((bb => this.needs(bb)));
        Lb.length > 0 && this.fetch(this.source, Lb.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(bb) {
        const Lb = this.entries.get(bb);
        return void 0 === Lb ? null : null === this.source || this.wallNowMs() - Lb.fetchedAtWallMs < this.refreshableAfterMs ? Lb.urls : null
      }
      fetch(bb, Lb) {
        this.inFlight = !0;
        const Qb = this.wallNowMs();
        bb.load(Lb).then((bb => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const Yb = new Set;
          for (const Lb of bb) this.entries.set(Lb.sequence, {
            urls: Lb,
            fetchedAtWallMs: Qb
          }), Yb.add(Lb.sequence);
          for (const Qb of Lb) Yb.has(Qb) || (console.warn(`Replay sequence ${Qb} has no ${this.description}.`), this.unavailable.add(Qb))
        })).catch((bb => {
          console.error(`Failed to fetch the replay's ${this.description}.`, bb), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class HL {
      constructor(bb, Lb, Qb, Yb) {
        let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          Sb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : QL;
        this.load = Lb, this.onLoaded = Qb, this.onFailed = Yb, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = SL([]), this.hidden = [], this.destroyed = !1, this.chunks = [...bb].sort(((bb, Lb) => bb.startMs - Lb.startMs)).map((bb => ({
          chunk: bb,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new VL(Vb, "telemetry URLs", Hb, Sb), this.urls.reset(mL(bb))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((bb => "loaded" === bb.status)).length
      }
      update(bb, Lb, Qb) {
        if (null === this.load || this.destroyed) return;
        const Yb = Lb.toPosition(bb),
          Vb = Lb.toTime(Yb - 1e4),
          Hb = Lb.toTime(Yb + 6e4 * Math.max(1, Qb)),
          Sb = Lb.toTime(Yb + 12e4 * Math.max(1, Qb)),
          rb = this.chunks.filter((bb => "idle" === bb.status && bb.chunk.endMs >= Vb && bb.chunk.startMs <= Sb)).sort(((Lb, Qb) => AL(bb, Lb.chunk) - AL(bb, Qb.chunk)));
        this.urls.request(rb.flatMap((bb => {
          var Lb;
          let {
            chunk: Qb
          } = bb;
          return null !== (Lb = Qb.sequence) && void 0 !== Lb ? Lb : []
        })));
        for (const fb of rb) {
          if (this.loading >= 3) return;
          const bb = fb.chunk.startMs <= Hb ? this.getUrl(fb.chunk) : null;
          null !== bb && this.startLoad(fb, bb, this.load)
        }
      }
      replaceUrls(bb) {
        this.urls.reset(mL(bb));
        for (const Lb of this.chunks) {
          const Qb = bb.find((bb => bb.startMs === Lb.chunk.startMs && bb.endMs === Lb.chunk.endMs));
          void 0 !== Qb && (Lb.chunk = Qb, "failed" === Lb.status && (Lb.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(bb) {
        var Lb;
        if (void 0 === bb.sequence) return null !== (Lb = bb.url) && void 0 !== Lb ? Lb : null;
        const Qb = this.urls.get(bb.sequence);
        return "string" === typeof Qb ? null : Qb.url
      }
      startLoad(bb, Lb, Qb) {
        bb.status = "loading", bb.attempts++, this.loading++, Qb(Lb).then((Lb => {
          this.destroyed || (bb.status = "loaded", bb.telemetry = Lb, this.merge(), this.onLoaded())
        })).catch((Lb => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${bb.chunk.startMs}-${bb.chunk.endMs}.`, Lb), bb.status = bb.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const bb = function(bb) {
          const Lb = [];
          let Qb = !1;
          for (const Yb of bb) {
            const bb = Lb.at(-1);
            if (null === Yb.telemetry) {
              Qb = !1;
              continue
            }
            const Vb = rL(Yb.telemetry, Yb.chunk);
            void 0 !== bb && Qb && Yb.chunk.startMs <= bb.endMs + 1e3 ? (bb.telemetry.push(Vb), bb.endMs = Yb.chunk.endMs) : (Lb.push({
              telemetry: [Vb],
              endMs: Yb.chunk.endMs
            }), Qb = !0)
          }
          return Lb.map((bb => ({
            telemetry: fL(SL(bb.telemetry), bb.endMs),
            endMs: bb.endMs
          })))
        }(this.chunks);
        this.merged = SL(bb.map((bb => bb.telemetry))), this.hidden = bb.flatMap((bb => function(bb, Lb) {
          const Qb = [];
          let Yb = null;
          for (const {
              atMs: Vb,
              event: Hb
            }
            of bb.events) "hidden" === Hb && null === Yb ? Yb = Vb : "visible" === Hb && null !== Yb && (Qb.push({
            startMs: Yb,
            endMs: Vb
          }), Yb = null);
          return null !== Yb && Qb.push({
            startMs: Yb,
            endMs: Lb
          }), Eb(Qb)
        }(bb.telemetry, bb.endMs)))
      }
    }

    function SL(bb) {
      return {
        inputRecorded: bb.some((bb => bb.keys.length > 0)),
        frames: bb.flatMap((bb => bb.frames)),
        states: bb.flatMap((bb => bb.states)),
        events: bb.flatMap((bb => bb.events)),
        actions: bb.flatMap((bb => bb.actions)),
        keys: bb.flatMap((bb => bb.keys))
      }
    }

    function rL(bb, Lb) {
      const {
        actions: Qb
      } = bb;
      return !bb.inputRecorded || Qb.length > 0 && Qb[0].atMs <= Lb.startMs + 1 ? bb : {
        ...bb,
        actions: [{
          atMs: Lb.startMs,
          bits: 0
        }, ...Qb]
      }
    }

    function fL(bb, Lb) {
      const Qb = bb.actions.at(-1);
      return void 0 === Qb || 0 === Qb.bits ? bb : {
        ...bb,
        actions: [...bb.actions, {
          atMs: Lb,
          bits: 0
        }]
      }
    }

    function mL(bb) {
      return bb.flatMap((bb => {
        let {
          sequence: Lb,
          url: Qb
        } = bb;
        return void 0 === Lb || void 0 === Qb ? [] : [{
          sequence: Lb,
          url: Qb
        }]
      }))
    }

    function AL(bb, Lb) {
      return bb < Lb.startMs ? Lb.startMs - bb : bb > Lb.endMs ? 2 * (bb - Lb.endMs) : 0
    }
    class FL {
      constructor(bb, Lb, Qb, Yb) {
        this.data = bb, this.domClock = Lb, this.timeline = Qb, this.options = Yb, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new HL(bb.telemetryChunks, Yb.loadTelemetryChunk, (() => {
          this.rebuild()
        }), Yb.onTelemetryFailed, Yb.telemetryUrls), this.rebuild()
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
      update(bb, Lb) {
        this.telemetry.update(bb, this.timeline, Lb)
      }
      replaceTelemetryUrls(bb) {
        this.telemetry.replaceUrls(bb)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(bb) {
        return this.telemetry.hiddenRanges.some(wL(bb))
      }
      isVideoGapAt(bb) {
        return this.videoGapRanges.some(wL(bb))
      }
      rebuild() {
        const bb = this.telemetry.telemetry,
          Lb = this.telemetry.hiddenRanges;
        var Qb, Yb;
        this.videoGapRanges = Ub(bb.frames, this.data.videoSegments, Lb), null !== this.activity && (Qb = this.activity.hidden, Yb = Lb, Qb.length === Yb.length && Qb.every(((bb, Lb) => bb.startMs === Yb[Lb].startMs && bb.endMs === Yb[Lb].endMs))) || (this.activity = {
          hidden: Lb,
          mk: bL(this.data.domEvents, this.domClock, Lb)
        }), this.inactiveRangeList = function(bb, Lb, Qb, Yb) {
          const Vb = [...Lb];
          if (bb.length > 0) {
            let Lb = Qb.startMs;
            for (const Hb of [...bb, {
                startMs: Qb.endMs,
                endMs: Qb.endMs
              }]) {
              const bb = Hb.startMs - 1e3;
              bb - Lb >= Yb && Vb.push({
                startMs: Lb,
                endMs: bb
              }), Lb = Math.max(Lb, Hb.endMs)
            }
          }
          return Eb(Vb).filter((bb => bb.endMs - bb.startMs >= Yb))
        }(this.activity.mk, Lb, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(bb) {
          const {
            timeline: Lb
          } = bb;
          return [...LL(bb.domEvents, bb.domClock), ...bb.telemetry.events.filter((bb => {
            let {
              event: Lb
            } = bb;
            return "contextLost" === Lb
          })).map((bb => {
            let {
              atMs: Lb
            } = bb;
            return {
              kind: "graphicsCrash",
              atMs: Lb
            }
          })), ...bb.hidden.map((bb => ({
            kind: "hidden",
            atMs: bb.startMs,
            endMs: bb.endMs
          }))), ...bb.extraMarkers].filter((bb => bb.atMs >= Lb.startMs && bb.atMs <= Lb.endMs && (Lb.contains(bb.atMs) || Lb.contains(bb.atMs - 1)))).sort(((bb, Lb) => bb.atMs - Lb.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: bb,
          extraMarkers: this.data.markers,
          hidden: Lb,
          timeline: this.timeline
        })
      }
    }

    function wL(bb) {
      return Lb => bb >= Lb.startMs && bb < Lb.endMs
    }
    class XL {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (bb, Lb, Qb) => {
            let {
              replayer: Yb
            } = Qb;
            this.record(bb), Lb && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(Yb)
            })))
          }
        }
      }
      settle(bb) {
        const Lb = bb.iframe.contentDocument;
        if (null === Lb || void 0 === Lb || !Lb.documentElement.classList.contains("rrweb-paused")) return;
        const Qb = bb.getMetaData().startTime + bb.getCurrentTime();
        ! function(bb, Lb, Qb, Yb) {
          for (const Vb of bb) {
            const bb = Vb.effect,
              Hb = Qb.get(Lb.getId(bb.target)),
              Sb = void 0 === Hb ? 1 / 0 : Yb - Hb,
              rb = Math.min(Math.max(Sb, Number(Vb.currentTime)), Number(bb.getComputedTiming().endTime));
            Number.isFinite(rb) && (Vb.currentTime = rb)
          }
        }(Lb.getAnimations(), bb.getMirror(), this.addedAt, Qb)
      }
      record(bb) {
        if (bb.type === Ib.c.FullSnapshot) this.addedAt.clear();
        else if (bb.type === Ib.c.IncrementalSnapshot && bb.data.source === Ib.f.Mutation) {
          for (const {
              id: Lb
            }
            of bb.data.removes) this.addedAt.delete(Lb);
          for (const {
              node: Lb
            }
            of bb.data.adds) this.addedAt.set(Lb.id, bb.timestamp)
        }
      }
    }
    const GL = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      TL = new Set(["srcset", "imagesrcset"]),
      kL = new Set(["to", "from", "by", "values"]),
      iL = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      aL = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      lL = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      NL = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      sL = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      xL = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      zL = /^data:image\/(?!svg)/i,
      PL = "about:invalid";

    function gL(bb, Lb) {
      let {
        hosts: Qb
      } = Lb, Yb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Vb = bb.trim();
      if (/[\\\u0000-\u001f]/.test(Vb)) return !1;
      if (!xL.test(Vb)) return !0;
      let Hb;
      try {
        Hb = new URL(Vb.startsWith("//") ? `https:${Vb}` : Vb)
      } catch {
        return !1
      }
      return "data:" === Hb.protocol ? Yb ? "text/css" !== Vb.slice(5).split(/[,;]/)[0].trim().toLowerCase() : zL.test(Vb) : "blob:" === Hb.protocol || ("http:" === Hb.protocol || "https:" === Hb.protocol) && Qb.some((bb => Hb.hostname === bb || Hb.hostname.endsWith(`.${bb}`)))
    }

    function JL(bb, Lb) {
      return bb.replace(aL, (function(bb) {
        for (var Qb = arguments.length, Yb = new Array(Qb > 1 ? Qb - 1 : 0), Vb = 1; Vb < Qb; Vb++) Yb[Vb - 1] = arguments[Vb];
        if (gL(Yb.slice(0, 7).find((bb => "string" === typeof bb)), Lb, !0)) return bb;
        const Hb = bb.slice(0, 4).toLowerCase();
        return "url(" === Hb ? `url("${PL}")` : "@imp" === Hb ? `@import "${PL}"` : `"${PL}"`
      }))
    }

    function eL(bb) {
      return sL.test(bb.replace(aL, '""'))
    }

    function KL(bb) {
      let Lb = "between";
      for (let Qb = 0; Qb < bb.length; Qb++) {
        const Yb = bb[Qb];
        if ("/" === Yb && "*" === bb[Qb + 1]) {
          if (Qb = bb.indexOf("*/", Qb + 2), -1 === Qb) return "open";
          Qb++, Lb = "between"
        } else if ('"' === Yb || "'" === Yb) {
          for (Qb++; Qb < bb.length && bb[Qb] !== Yb && !/[\n\r\f]/.test(bb[Qb]); Qb++) "\\" === bb[Qb] && Qb++;
          if (Qb >= bb.length) return "open";
          Lb = "token"
        } else "\\" === Yb ? (Qb++, Lb = "token") : ";" === Yb || "{" === Yb || "}" === Yb ? Lb = "between" : /\s/.test(Yb) || (Lb = "token")
      }
      return Lb
    }

    function pL(bb, Lb) {
      const Qb = JL(bb, Lb);
      if (eL(Qb) || "open" === KL(Qb)) return "";
      if (!Qb.includes("\\")) return Qb;
      const Yb = function(bb) {
        return bb.replace(NL, ((bb, Lb, Qb) => void 0 !== Lb ? String.fromCodePoint(Math.min(parseInt(Lb, 16), 1114111)) : null !== Qb && void 0 !== Qb ? Qb : ""))
      }(Qb);
      return JL(Yb, Lb) !== Yb || eL(Yb) ? "" : Qb
    }

    function ML(bb, Lb) {
      const Qb = lL.test(bb) ? pL(bb, Lb) : bb;
      return Qb.split("/* rr_split */").every((bb => "between" === KL(bb))) ? Qb : ""
    }

    function oL(bb, Lb, Qb) {
      if ("string" === typeof Lb) {
        const Yb = bb.toLowerCase();
        if (iL.has(Yb)) return null;
        if (TL.has(Yb)) return function(bb, Lb) {
          return bb.split(",").every((bb => {
            const Qb = bb.trim().split(/\s+/)[0];
            return void 0 === Qb || "" === Qb || gL(Qb, Lb)
          }))
        }(Lb, Qb) ? Lb : null;
        if (kL.has(Yb)) {
          return Lb.split(";").every((bb => gL(bb, Qb))) ? oL("", Lb, Qb) : null
        }
        return GL.has(Yb) ? gL(Lb, Qb) ? Lb : null : "_csstext" === Yb ? ML(Lb, Qb) : lL.test(Lb) ? pL(Lb, Qb) : Lb
      }
      if (Array.isArray(Lb)) return Lb.map((bb => oL("", bb, Qb)));
      if (null !== Lb && "object" === typeof Lb) {
        const Yb = "style" === bb.toLowerCase(),
          Vb = {};
        for (const [bb, Sb] of Object.entries(Lb)) Vb[bb] = oL(Yb ? "" : bb, Sb, Qb);
        const {
          id: Hb
        } = Vb;
        if ("number" === typeof Hb && Qb.styleTextIds.has(Hb))
          for (const bb of ["textContent", "value"]) {
            const Lb = Vb[bb];
            "string" === typeof Lb && (Vb[bb] = ML(Lb, Qb))
          }
        return Vb
      }
      return Lb
    }

    function jL(bb, Lb) {
      const Qb = (bb, Yb) => {
        if (null === bb || "object" !== typeof bb) return;
        const Vb = bb;
        if (Lb(Vb, Yb), Array.isArray(Vb.childNodes))
          for (const Lb of Vb.childNodes) Qb(Lb, Vb.id)
      };
      for (const Yb of bb) {
        const bb = Yb.data;
        if (Yb.type === Ib.c.FullSnapshot) Qb(null === bb || void 0 === bb ? void 0 : bb.node, null);
        else if (Yb.type === Ib.c.IncrementalSnapshot && Array.isArray(null === bb || void 0 === bb ? void 0 : bb.adds))
          for (const Lb of bb.adds) Qb(null === Lb || void 0 === Lb ? void 0 : Lb.node, null === Lb || void 0 === Lb ? void 0 : Lb.parentId)
      }
    }

    function IL(bb) {
      const Lb = new Set,
        Qb = [];
      jL(bb, ((bb, Yb) => {
        let {
          id: Vb,
          tagName: Hb
        } = bb;
        "number" === typeof Vb && ("string" === typeof Hb && "style" === Hb.toLowerCase() && Lb.add(Vb), Qb.push({
          id: Vb,
          parentId: Yb
        }))
      }));
      const Yb = new Set;
      for (const {
          id: Vb,
          parentId: Hb
        }
        of Qb) "number" === typeof Hb && Lb.has(Hb) && Yb.add(Vb);
      return Yb
    }
    const EL = {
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
      OL = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      BL = "(min-width: 0px)",
      hL = "(not (min-width: 0px))",
      tL = /@media\b[^{;]*/gi,
      CL = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      qL = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      uL = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function cL(bb) {
      const Lb = bb.attributes,
        Qb = null === Lb || void 0 === Lb ? void 0 : Lb.rel,
        Yb = null === Lb || void 0 === Lb ? void 0 : Lb.href;
      return "link" === bb.tagName && "string" === typeof Qb && Qb.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof Yb ? Yb : null
    }

    function yL(bb) {
      const Lb = new Map;
      jL(bb, (bb => {
        const Qb = cL(bb);
        null !== Qb && Lb.set(bb.id, Qb)
      }));
      const Qb = new Map;
      for (const Vb of bb) {
        const bb = Vb.data;
        if (Vb.type === Ib.c.IncrementalSnapshot && (null === bb || void 0 === bb ? void 0 : bb.source) === Ib.f.Mutation)
          for (const Vb of null !== (Yb = bb.attributes) && void 0 !== Yb ? Yb : []) {
            var Yb;
            const bb = Vb.attributes._cssText,
              Hb = Lb.get(Vb.id);
            "string" !== typeof bb || void 0 === Hb || Qb.has(Hb) || Qb.set(Hb, bb)
          }
      }
      return Qb
    }

    function WL(bb, Lb, Qb) {
      var Yb;
      if ("string" === typeof bb) {
        if (!Lb) return bb;
        const Yb = function(bb) {
          return bb.replace(qL, "$1-webkit-mask-clip: $3; $2")
        }(bb);
        return null === Qb.pointer ? Yb : function(bb, Lb) {
          return bb.replace(tL, (bb => bb.replace(CL, ((bb, Qb, Yb) => {
            const Vb = Qb.toLowerCase(),
              Hb = EL[Lb][Vb];
            if (void 0 === Yb) return "none" === Hb ? hL : BL;
            const Sb = Yb.toLowerCase();
            return OL[Vb].includes(Sb) ? Sb === Hb ? BL : hL : bb
          }))))
        }(Yb, Qb.pointer)
      }
      if (Array.isArray(bb)) {
        let Lb = !1;
        const Yb = bb.map((bb => {
          const Yb = WL(bb, !1, Qb);
          return Lb ||= Yb !== bb, Yb
        }));
        return Lb ? Yb : bb
      }
      if (null === bb || "object" !== typeof bb) return bb;
      const Vb = function(bb, Lb) {
          const Qb = bb.attributes,
            Yb = cL(bb),
            Vb = null !== Yb && void 0 === (null === Qb || void 0 === Qb ? void 0 : Qb._cssText) ? Lb.sheets.get(Yb) : void 0;
          return void 0 === Vb ? bb : {
            ...bb,
            attributes: {
              ...Qb,
              _cssText: Vb
            }
          }
        }(bb, Qb),
        {
          id: Hb
        } = Vb,
        Sb = "number" === typeof Hb && Qb.styleTextIds.has(Hb);
      let rb = null;
      for (const [fb, mb] of Object.entries(Vb)) {
        const bb = WL(mb, uL.has(fb) || Sb && ("textContent" === fb || "value" === fb), Qb);
        bb !== mb && (rb ??= {
          ...Vb
        }, rb[fb] = bb)
      }
      return null !== (Yb = rb) && void 0 !== Yb ? Yb : Vb
    }
    const DL = "brv-styles",
      UL = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      ZL = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${UL.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class nL {
      static create(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) {
        if (!Lb.some((bb => bb.type === Ib.c.FullSnapshot))) return null;
        const fb = function(bb, Lb) {
          const Qb = {
            sheets: yL(bb),
            styleTextIds: IL(bb),
            pointer: Lb
          };
          return bb.map((bb => {
            if (bb.type !== Ib.c.FullSnapshot && bb.type !== Ib.c.IncrementalSnapshot) return bb;
            const Lb = WL(bb.data, !1, Qb);
            return Lb === bb.data ? bb : {
              ...bb,
              data: Lb
            }
          }))
        }(function(bb, Lb) {
          const Qb = {
            hosts: Lb,
            styleTextIds: IL(bb)
          };
          return bb.map((bb => bb.type === Ib.c.Meta ? bb : {
            ...bb,
            data: oL("data", bb.data, Qb)
          }))
        }(Lb, Hb), Qb);
        return new nL(bb, fb, Yb, Vb, Sb, rb)
      }
      constructor(bb, Lb, Qb, Yb, Vb, Hb) {
        var Sb, rb, fb, mb;
        this.domClock = Qb, this.canvasSelectors = Yb, this.videoLayer = Vb, this.replayer = void 0, this.pausedAnimations = new XL, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (Sb = null === (rb = Lb[0]) || void 0 === rb ? void 0 : rb.timestamp) && void 0 !== Sb ? Sb : 0, this.lastDomMs = null !== (fb = null === (mb = Lb.at(-1)) || void 0 === mb ? void 0 : mb.timestamp) && void 0 !== fb ? fb : 0, this.replayer = new Ib.m(Lb, {
          root: bb,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: UL
        }), this.replayer.on("resize", (bb => {
          const {
            width: Lb,
            height: Qb
          } = bb;
          Hb({
            width: Lb,
            height: Qb
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(bb, Lb) {
        const Qb = this.domOffsetAt(bb);
        Lb ? this.replayer.play(Qb) : this.replayer.pause(Qb), this.lastDomCheckMs = performance.now()
      }
      update(bb, Lb, Qb) {
        Qb - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = Qb, this.placeVideoOverCanvas()), Lb && Qb - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = Qb, this.checkDrift(bb))
      }
      setSpeed(bb) {
        this.replayer.setConfig({
          speed: bb
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(bb) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(bb)) - this.firstDomMs)
      }
      checkDrift(bb) {
        const Lb = this.domOffsetAt(bb);
        Lb >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - Lb) > 400 && this.replayer.play(Lb)
      }
      placeVideoOverCanvas() {
        const bb = this.replayer.iframe.contentDocument,
          Lb = null === bb ? null : function(bb, Lb) {
            for (const Qb of Lb) {
              const Lb = bb.querySelector(Qb);
              if (null !== Lb) return Lb
            }
            return null
          }(bb, this.canvasSelectors),
          Qb = this.videoLayer.element;
        null !== Lb ? (Qb.previousSibling !== Lb && Lb.after(Qb), Qb.style.display = "", Qb.style.left = `${Lb.offsetLeft}px`, Qb.style.top = `${Lb.offsetTop}px`, Qb.style.width = `${Lb.offsetWidth}px`, Qb.style.height = `${Lb.offsetHeight}px`) : Qb.style.display = "none"
      }
    }
    const vL = {
      width: 1280,
      height: 720
    };
    class RL {
      constructor(bb, Lb) {
        this.root = bb, this.onViewportChanged = Lb, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", bb.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(bb)
      }
      setViewport(bb) {
        var Lb;
        null === bb || bb.width <= 0 || bb.height <= 0 || bb.width === (null === (Lb = this.viewport) || void 0 === Lb ? void 0 : Lb.width) && bb.height === this.viewport.height || (this.viewport = bb, this.element.style.width = `${bb.width}px`, this.element.style.height = `${bb.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var bb;
        const Lb = null !== (bb = this.viewport) && void 0 !== bb ? bb : vL,
          Qb = this.root.getBoundingClientRect(),
          Yb = Math.min(Qb.width / Lb.width, Qb.height / Lb.height),
          Vb = (Qb.width - Lb.width * Yb) / 2,
          Hb = (Qb.height - Lb.height * Yb) / 2;
        this.element.style.transform = `translate(${Vb}px, ${Hb}px) scale(${Yb})`
      }
    }
    class dL {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : QL;
        this.urls = void 0, this.urls = new VL(bb, "video URLs", Lb, Qb)
      }
      reset(bb) {
        this.urls.reset(bb.flatMap((bb => {
          var Lb;
          return null !== (Lb = function(bb) {
            return "url" in bb ? null === bb.url ? null : {
              sequence: bb.sequence,
              url: bb.url
            } : void 0 === bb.partUrls ? null : {
              sequence: bb.sequence,
              partUrls: bb.partUrls
            }
          }(bb)) && void 0 !== Lb ? Lb : []
        })))
      }
      get(bb) {
        return this.urls.get(bb)
      }
      update(bb, Lb, Qb) {
        this.urls.request(function(bb, Lb, Qb, Yb) {
          return bb.filter((bb => bb.endMs > Lb && bb.startMs < Lb + Qb && Yb(bb.sequence))).map((bb => bb.sequence))
        }(bb, Lb, 12e4 * Math.max(1, Qb), (bb => this.urls.needs(bb))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function bQ(bb, Lb, Qb) {
      const Yb = [];
      let Vb = bb.length,
        Hb = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, bb.length)
      }, (() => (async () => {
        for (; Hb < Vb;) {
          const rb = Hb++;
          try {
            Yb[rb] = await Lb(bb[rb], Qb)
          } catch (Sb) {
            if (Qb.aborted) throw Sb;
            console.warn(`Replay video part ${rb} failed to load; playing the parts before it.`, Sb), Vb = Math.min(Vb, rb)
          }
        }
      })()))), Yb.slice(0, Vb)
    }

    function LQ(bb) {
      const Lb = [];
      let Qb = 0;
      for (const Ab of bb) Lb.push(Qb), Qb += Ab.byteLength;
      let Yb = 0;
      const Vb = Qb => {
          for (; Lb[Yb] > Qb;) Yb--;
          for (; Yb + 1 < Lb.length && Lb[Yb + 1] <= Qb;) Yb++;
          return bb[Yb][Qb - Lb[Yb]]
        },
        Hb = bb => Vb(bb) * 2 ** 24 + 65536 * Vb(bb + 1) + 256 * Vb(bb + 2) + Vb(bb + 3);
      let Sb = 0,
        rb = !1,
        fb = !1,
        mb = 0;
      for (; Sb + 8 <= Qb;) {
        const bb = String.fromCharCode(Vb(Sb + 4), Vb(Sb + 5), Vb(Sb + 6), Vb(Sb + 7));
        let Lb = Hb(Sb);
        if (1 === Lb) {
          if (Sb + 16 > Qb) break;
          Lb = Hb(Sb + 8) * 2 ** 32 + Hb(Sb + 12)
        } else 0 === Lb && (Lb = Qb - Sb);
        if (Lb < 8 || Sb + Lb > Qb) break;
        Sb += Lb, "moov" === bb ? rb = !0 : "moof" === bb ? fb = !0 : "mdat" === bb && fb ? (fb = !1, mb = Sb) : !fb && mb > 0 && (mb = Sb)
      }
      return rb && mb > 0 ? mb : null
    }
    async function QQ(bb, Lb) {
      const Qb = await fetch(bb, {
        signal: Lb
      });
      if (!Qb.ok) throw new Error(`HTTP ${Qb.status}`);
      return Qb.arrayBuffer()
    }
    class YQ {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : QQ,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = bb, this.capacity = Lb, this.blobs = new Map
      }
      get(bb, Lb) {
        const Qb = VQ(bb, Lb),
          Yb = this.blobs.get(Qb);
        return void 0 === Yb ? null : (this.remember(Qb, Yb), Yb)
      }
      async load(bb, Lb, Qb) {
        const Yb = await bQ(Lb, this.fetchPart, Qb),
          Vb = function(bb) {
            const Lb = bb.map((bb => new Uint8Array(bb))),
              Qb = LQ(Lb);
            return null === Qb ? null : new Blob(function(bb, Lb) {
              const Qb = [];
              let Yb = Lb;
              for (const Vb of bb) {
                if (Yb <= 0) break;
                Qb.push(Vb.byteLength <= Yb ? Vb : Vb.subarray(0, Yb)), Yb -= Vb.byteLength
              }
              return Qb
            }(Lb, Qb), {
              type: "video/mp4"
            })
          }(Yb);
        return null !== Vb && Yb.length === Lb.length && this.remember(VQ(bb, Lb.length), Vb), Vb
      }
      remember(bb, Lb) {
        this.blobs.delete(bb), this.blobs.set(bb, Lb), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function VQ(bb, Lb) {
      return `${bb}/${Lb}`
    }

    function HQ(bb) {
      const Lb = function(bb) {
        return bb.map(((Lb, Qb) => {
          const Yb = bb[Qb + 1];
          return void 0 === Yb ? Lb.endMs : Math.min(Lb.endMs, Yb.startMs)
        }))
      }(bb);
      return bb.map(((bb, Qb) => ({
        ...bb,
        endMs: Lb[Qb]
      }))).filter((bb => bb.endMs > bb.startMs))
    }

    function SQ(bb, Lb) {
      let Qb = 0,
        Yb = bb.length - 1;
      for (; Qb <= Yb;) {
        const Vb = Qb + Yb >> 1,
          Hb = bb[Vb];
        if (Lb < Hb.startMs) Yb = Vb - 1;
        else {
          if (!(Lb >= Hb.endMs)) return Hb;
          Qb = Vb + 1
        }
      }
      return null
    }

    function rQ(bb, Lb) {
      return (Lb - bb.startMs) / 1e3
    }

    function fQ(bb) {
      return Math.max(.4, .1 * bb)
    }

    function mQ(bb) {
      return Math.max(.0625, Math.min(16, bb))
    }
    class AQ {
      constructor(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
        this.still = Lb, this.clock = Qb, this.frameDurationS = Yb, this.wallNowMs = Vb, this.onLoadFailed = Sb, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new YQ, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = HQ(bb), this.segmentUrls = new dL(Hb), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(bb) {
        var Lb, Qb;
        const Yb = null !== (Lb = null !== (Qb = SQ(this.segments, bb)) && void 0 !== Qb ? Qb : this.segments.find((Lb => Lb.startMs > bb))) && void 0 !== Lb ? Lb : this.segments.at(-1);
        return void 0 === Yb ? null : {
          width: Yb.width,
          height: Yb.height
        }
      }
      failedAt(bb) {
        const Lb = SQ(this.segments, bb);
        return null !== Lb && this.failed.has(Lb.sequence)
      }
      replaceSegments(bb, Lb) {
        for (const Qb of this.slots.values()) this.release(Qb);
        this.slots.clear(), this.failed.clear(), this.segments = HQ(bb), this.segmentUrls.reset(this.segments), this.still = Lb
      }
      update(bb) {
        var Lb, Qb;
        this.segmentUrls.update(this.segments, bb, this.clock.speed);
        const Yb = SQ(this.segments, bb),
          Vb = function(bb, Lb) {
            const Qb = bb.find((bb => bb.startMs > Lb));
            return void 0 === Qb ? null : Qb.startMs - Lb <= ("parts" in Qb ? 15e3 : 8e3) ? Qb : null
          }(this.segments, bb);
        this.evictExcept([Yb, Vb, null !== (Lb = null === (Qb = this.shown) || void 0 === Qb ? void 0 : Qb.segment) && void 0 !== Lb ? Lb : null]), null !== Vb && this.getSlot(Vb), this.showStill(null === Yb ? function(bb, Lb, Qb) {
          if (null === Lb) return null;
          const Yb = bb.at(-1);
          return void 0 === Yb ? Qb >= Lb.atMs - 1e4 ? Lb : null : Qb >= Yb.endMs && Math.abs(Lb.atMs - Yb.endMs) <= 1e4 ? Lb : null
        }(this.segments, this.still, bb) : null);
        const Hb = null === Yb ? null : this.getSlot(Yb);
        if (null !== Hb) {
          this.sync(Hb, rQ(Hb.segment, bb)), Hb.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !Hb.video.seeking && this.show(Hb);
          for (const bb of this.slots.values()) bb === Hb || bb.video.paused || bb.video.pause()
        } else {
          null === Yb && this.show(null);
          for (const bb of this.slots.values()) bb.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: bb,
          sumAbsDriftMs: Lb,
          maxAbsDriftMs: Qb,
          withinOneFrame: Yb,
          seeks: Vb
        } = this.stats;
        return {
          frames: bb,
          meanAbsDriftMs: 0 === bb ? 0 : Lb / bb,
          maxAbsDriftMs: Qb,
          withinOneFrame: 0 === bb ? 1 : Yb / bb,
          seeks: Vb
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
        for (const bb of this.slots.values()) this.release(bb);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(bb, Lb) {
        const {
          video: Qb
        } = bb;
        if (Qb.seeking) return;
        const {
          playing: Yb,
          speed: Vb
        } = this.clock, Hb = Yb && Vb < 16, Sb = function(bb) {
          let {
            targetS: Lb,
            currentS: Qb,
            playing: Yb,
            speed: Vb,
            frameDurationS: Hb
          } = bb;
          const Sb = Qb - Lb;
          if (!Yb) return Math.abs(Sb) > Hb / 2 ? {
            kind: "seek",
            mediaTimeS: Lb
          } : {
            kind: "none"
          };
          if (Math.abs(Sb) > fQ(Vb)) return {
            kind: "seek",
            mediaTimeS: Lb
          };
          if (Math.abs(Sb) < Hb / 4) return {
            kind: "rate",
            playbackRate: mQ(Vb)
          };
          const rb = Vb - Sb / .5;
          return {
            kind: "rate",
            playbackRate: mQ(Math.max(.5 * Vb, Math.min(1.5 * Vb, rb)))
          }
        }({
          targetS: Lb,
          currentS: Qb.currentTime,
          playing: Hb,
          speed: Vb,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === Sb.kind) {
          const Lb = this.seekLatencyS * Vb,
            rb = Yb ? Hb ? Math.min(Lb, fQ(Vb) / 2) : Lb : 0;
          bb.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, Hb && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), Qb.currentTime = Math.max(0, Sb.mediaTimeS + rb)
        } else "rate" === Sb.kind && Math.abs(Qb.playbackRate - Sb.playbackRate) > .001 && (Qb.playbackRate = Sb.playbackRate);
        Hb && Qb.paused && Qb.currentTime < Qb.duration ? (Qb.playbackRate = mQ(Vb), Qb.play().catch((bb => {
          console.warn("Replay video refused to play.", bb)
        }))) : Hb || Qb.paused || Qb.pause()
      }
      getSlot(bb) {
        const Lb = this.slots.get(bb.sequence);
        if (void 0 !== Lb) return Lb;
        const Qb = "parts" in bb ? this.blobs.get(bb.sequence, bb.parts) : null,
          Yb = null === Qb ? this.segmentUrls.get(bb.sequence) : null;
        if ("pending" === Yb) return null;
        if ("failed" === Yb) return this.failed.has(bb.sequence) || (console.error(`Replay video segment ${bb.sequence} has no URLs to load.`), this.markFailed(bb)), null;
        const Vb = document.createElement("video");
        Vb.className = "brv-video", Vb.muted = !0, Vb.playsInline = !0, Vb.preload = "auto", Vb.disablePictureInPicture = !0;
        const Hb = {
          segment: bb,
          video: Vb,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== Qb ? this.playBlob(Hb, Qb) : null !== Yb && ("url" in Yb ? Vb.src = Yb.url : this.loadParts(Hb, Yb.partUrls)), Vb.addEventListener("seeked", (() => {
          if (null !== Hb.seekStartedWallMs) {
            const bb = (this.wallNowMs() - Hb.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, bb), Hb.seekStartedWallMs = null
          }
        })), Vb.addEventListener("loadeddata", (() => {
          this.slots.get(bb.sequence) === Hb && this.failed.delete(bb.sequence)
        })), Vb.addEventListener("error", (() => {
          this.slots.get(bb.sequence) === Hb && (console.error(`Replay video segment ${bb.sequence} failed to load.`, Vb.error), this.markFailed(bb))
        })), this.watchFrames(Hb), this.element.appendChild(Vb), this.slots.set(bb.sequence, Hb), Hb
      }
      loadParts(bb, Lb) {
        this.blobs.load(bb.segment.sequence, Lb, bb.abort.signal).then((Lb => {
          if (this.slots.get(bb.segment.sequence) === bb) return null === Lb ? (console.error(`Replay video segment ${bb.segment.sequence} has no playable parts.`), void this.markFailed(bb.segment)) : void this.playBlob(bb, Lb)
        }), (Lb => {
          this.slots.get(bb.segment.sequence) === bb && (console.error(`Replay video segment ${bb.segment.sequence} failed to load.`, Lb), this.markFailed(bb.segment))
        }))
      }
      playBlob(bb, Lb) {
        bb.objectUrl = URL.createObjectURL(Lb), bb.video.src = bb.objectUrl
      }
      markFailed(bb) {
        this.failed.add(bb.sequence), this.onLoadFailed()
      }
      showStill(bb) {
        const Lb = null !== bb && bb.url !== this.failedStillUrl ? bb : null;
        null !== Lb && this.stillImage.getAttribute("src") !== Lb.url && (this.stillImage.src = Lb.url);
        const Qb = null !== Lb && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        Qb !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", Qb), this.stillShown = Qb)
      }
      show(bb) {
        var Lb;
        this.shown !== bb && (null === (Lb = this.shown) || void 0 === Lb || Lb.video.classList.remove("brv-video-shown"), null === bb || void 0 === bb || bb.video.classList.add("brv-video-shown"), this.shown = bb)
      }
      evictExcept(bb) {
        for (const [Lb, Qb] of this.slots) bb.includes(Qb.segment) || (this.release(Qb), this.slots.delete(Lb))
      }
      release(bb) {
        this.shown === bb && (this.shown = null), bb.abort.abort(), bb.video.pause(), bb.video.removeAttribute("src"), bb.video.load(), bb.video.remove(), null !== bb.objectUrl && URL.revokeObjectURL(bb.objectUrl)
      }
      watchFrames(bb) {
        const {
          video: Lb
        } = bb;
        if ("function" !== typeof Lb.requestVideoFrameCallback) return;
        const Qb = (Yb, Vb) => {
          if (!this.slots.has(bb.segment.sequence)) return;
          const Hb = Lb.ownerDocument.defaultView,
            Sb = null === Hb ? 0 : Hb.performance.timeOrigin - performance.timeOrigin,
            rb = rQ(bb.segment, this.clock.timeAtWall(Vb.expectedDisplayTime + Sb)),
            fb = this.lastPresented,
            mb = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== fb && fb.slot === bb && mb && this.clock.playing && Vb.mediaTime > fb.mediaTimeS) {
            const bb = Math.abs(function(bb, Lb, Qb) {
              return Qb < bb ? 1e3 * (Qb - bb) : 1e3 * Math.max(0, Qb - Lb)
            }(fb.mediaTimeS, Vb.mediaTime, fb.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += bb, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, bb), bb <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: bb,
            mediaTimeS: Vb.mediaTime,
            clockMediaTimeS: rb
          }, Lb.requestVideoFrameCallback(Qb)
        };
        Lb.requestVideoFrameCallback(Qb)
      }
    }
    const FQ = 1 / 30,
      wQ = ["#noa-canvas", "#noa-container"];
    class XQ {
      constructor(bb, Lb) {
        var Qb, Yb, Vb, Hb, Sb, rb, fb, mb;
        let Ab = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.pF = () => {
          this.frame = requestAnimationFrame(this.pF);
          const bb = performance.now();
          this.applySkips();
          const Lb = this.clock.timeMs();
          this.annotations.update(Lb, this.clock.speed), this.videoLayer.update(Lb), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(Lb)) : this.domLayer.update(Lb, this.clock.playing, bb);
          const Qb = this.getState();
          (null === this.lastState || function(bb, Lb) {
            return Object.keys(bb).some((Qb => "positionMs" === Qb ? Math.floor(bb.positionMs / 1e3) !== Math.floor(Lb.positionMs / 1e3) : bb[Qb] !== Lb[Qb]))
          }(Qb, this.lastState)) && this.emitState(Qb)
        };
        const Fb = () => performance.now();
        this.lowFps = null !== (Qb = Ab.lowFps) && void 0 !== Qb ? Qb : 25;
        const wb = new qb(Lb.domEvents);
        this.timeline = new Ob(Lb.windows.length > 0 ? Lb.windows : [hb(Lb, wb)]), this.chapters = [...Lb.chapters].sort(((bb, Lb) => bb.startMs - Lb.startMs)), this.annotations = new FL(Lb, wb, this.timeline, {
          inactivityThresholdMs: null !== (Yb = Ab.inactivityThresholdMs) && void 0 !== Yb ? Yb : 1e4,
          loadTelemetryChunk: null !== (Vb = Ab.loadTelemetryChunk) && void 0 !== Vb ? Vb : null,
          telemetryUrls: null !== (Hb = Ab.telemetryUrls) && void 0 !== Hb ? Hb : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new YL(null !== (Sb = Ab.refreshUrls) && void 0 !== Sb ? Sb : null, (bb => {
          this.videoLayer.replaceSegments(Bb(bb.videoSegments), bb.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(bb.telemetryChunks)
        })), this.clock = new tb(this.timeline.startMs, Fb), this.stage = new RL(bb, (() => {
          var bb;
          null === (bb = this.domLayer) || void 0 === bb || bb.invalidateCanvasRect()
        })), this.videoLayer = new AQ(Bb(Lb.videoSegments), Lb.still, this.clock, FQ, Fb, null !== (rb = Ab.segmentUrls) && void 0 !== rb ? rb : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = nL.create(this.stage.element, Lb.domEvents, Lb.recordedPointer, wb, null !== (fb = Ab.canvasSelectors) && void 0 !== fb ? fb : wQ, null !== (mb = Ab.resourceHosts) && void 0 !== mb ? mb : [], this.videoLayer, (bb => {
          this.stage.setViewport(bb)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.pF()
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
      subscribe(bb) {
        return this.listeners.add(bb), bb(this.getState()), () => {
          this.listeners.delete(bb)
        }
      }
      getState() {
        const bb = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(bb),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(bb),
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
      seekToPosition(bb) {
        this.seekToTime(this.timeline.toTime(bb))
      }
      seekBy(bb) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + bb)
      }
      stepFrame(bb) {
        this.clock.pause(), this.seekBy(bb * FQ * 1e3)
      }
      setSpeed(bb) {
        var Lb;
        this.clock.setSpeed(bb), null === (Lb = this.domLayer) || void 0 === Lb || Lb.setSpeed(bb), this.emit()
      }
      setSkipInactive(bb) {
        this.skipInactive = bb, this.emit()
      }
      goToChapter(bb) {
        const Lb = this.clock.timeMs(),
          Qb = 1 === bb ? this.chapters.find((bb => bb.startMs > Lb + 500)) : this.chapters.findLast((bb => bb.startMs < Lb - 2e3));
        void 0 !== Qb && this.seekToTime(Qb.startMs)
      }
      destroy() {
        var bb;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (bb = this.domLayer) || void 0 === bb || bb.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(bb) {
        return this.annotations.isHiddenAt(bb) ? "tabHidden" : this.videoLayer.failedAt(bb) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(bb) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var bb;
        if (!this.clock.playing) return;
        const Lb = this.clock.timeMs(),
          Qb = this.timeline.nextPlayableTime(Lb);
        if (null === Qb) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const Yb = this.skipInactive ? this.annotations.inactiveRanges.find((bb => Qb >= bb.startMs && Qb < bb.endMs - 500)) : void 0,
          Vb = null !== (bb = null === Yb || void 0 === Yb ? void 0 : Yb.endMs) && void 0 !== bb ? bb : Qb;
        Vb !== Lb && this.seekToTime(Vb)
      }
      seekToTime(bb) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, bb))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var bb;
        null === (bb = this.domLayer) || void 0 === bb || bb.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(bb) {
        this.lastState = bb;
        for (const Lb of this.listeners) Lb(bb)
      }
    }
    const GQ = 2500,
      TQ = 5;

    function kQ(bb) {
      let {
        label: Lb,
        zA: Qb,
        wide: Yb = !1
      } = bb;
      return (0, kb.jsx)("span", {
        className: `brv-key${Qb?" brv-key-held":""}${Yb?" brv-key-wide":""}`,
        children: Lb
      })
    }
    const iQ = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function aQ(bb) {
      const [Lb, Qb] = (0, Yb.useState)({
        bits: 0,
        presses: []
      });
      return (0, Yb.useEffect)((() => {
        let Lb = 0,
          Yb = "";
        const Vb = () => {
          Lb = requestAnimationFrame(Vb);
          const Hb = bb.timeline.toTime(bb.getPositionMs()),
            {
              actions: Sb,
              keys: rb
            } = bb.input,
            wb = function(bb, Lb) {
              const Qb = mb(bb, Lb);
              return Qb < 0 ? 0 : bb[Qb].bits
            }(Sb, Hb),
            Xb = function(bb, Lb, Qb, Yb) {
              const Vb = Math.floor(Lb / Qb) * Qb,
                Hb = new Map;
              for (let Sb = mb(bb, Vb + Qb); Sb >= 0 && bb[Sb].atMs >= Vb; Sb--) {
                const Lb = bb[Sb];
                if (!Lb.down || !Lb.inPlay || Lb.atMs === Vb + Qb) continue;
                const Yb = {
                    code: Lb.code,
                    unbound: fb(Lb)
                  },
                  rb = Ab(Yb),
                  mb = Hb.get(rb);
                void 0 === mb ? Hb.set(rb, {
                  key: Yb,
                  presses: 1
                }) : mb.presses++
              }
              return [...Hb].sort(((bb, Lb) => Fb([bb[0], bb[1].presses], [Lb[0], Lb[1].presses]))).slice(0, Yb).map((bb => {
                let [, {
                  key: Lb
                }] = bb;
                return Lb
              }))
            }(rb, Hb, GQ, TQ),
            Gb = `${wb};${Xb.map((bb=>Ab(bb))).join(",")}`;
          Gb !== Yb && (Yb = Gb, Qb({
            bits: wb,
            presses: Xb
          }))
        };
        return Vb(), () => {
          cancelAnimationFrame(Lb)
        }
      }), [bb]), Lb
    }

    function lQ(bb) {
      let {
        controller: Lb,
        labels: Qb
      } = bb;
      const {
        bits: Yb,
        presses: Vb
      } = aQ(Lb), Hb = bb => function(bb, Lb) {
        return 0 !== (bb & 1 << Sb.indexOf(Lb))
      }(Yb, bb);
      return (0, kb.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, kb.jsx)("div", {
          className: "brv-input-slot",
          children: Vb.map((bb => {
            const Lb = Xb(bb.code);
            return (0, kb.jsx)("span", {
              className: bb.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: bb.unbound ? Qb.unboundKey(Lb) : Lb
            }, Ab(bb))
          }))
        }), (0, kb.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, kb.jsxs)("div", {
            className: "brv-keys",
            children: [(0, kb.jsx)("div", {
              className: "brv-keys-row",
              children: (0, kb.jsx)(kQ, {
                label: "W",
                zA: Hb("forward")
              })
            }), (0, kb.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, kb.jsx)(kQ, {
                label: "A",
                zA: Hb("left")
              }), (0, kb.jsx)(kQ, {
                label: "S",
                zA: Hb("backward")
              }), (0, kb.jsx)(kQ, {
                label: "D",
                zA: Hb("right")
              })]
            }), (0, kb.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, kb.jsx)(kQ, {
                label: "Shift",
                zA: Hb("sprint")
              }), (0, kb.jsx)(kQ, {
                label: "Ctrl",
                zA: Hb("crouch")
              }), (0, kb.jsx)(kQ, {
                label: "Space",
                zA: Hb("jump"),
                wide: !0
              })]
            })]
          }), (0, kb.jsx)("div", {
            className: "brv-mouse",
            children: iQ.map((bb => {
              let {
                action: Lb,
                className: Qb
              } = bb;
              return (0, kb.jsx)("span", {
                className: `${Qb}${Hb(Lb)?" brv-key-held":""}`
              }, Lb)
            }))
          })]
        })]
      })
    }
    const NQ = {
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
      fps: bb => `${bb} FPS`,
      keys: "Keys",
      unboundKey: bb => `${bb} does nothing here`,
      unboundKeys: bb => `${bb} did nothing`
    };

    function sQ(bb) {
      let {
        path: Lb
      } = bb;
      return (0, kb.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, kb.jsx)("path", {
          d: Lb
        })
      })
    }
    const xQ = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function zQ(bb) {
      let {
        label: Lb,
        onClick: Qb,
        children: Yb
      } = bb;
      return (0, kb.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: Lb,
        "aria-label": Lb,
        onClick: Qb,
        children: Yb
      })
    }

    function PQ(bb) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === bb ? document.exitFullscreen() : bb.requestFullscreen()).catch((bb => {
        console.warn("Couldn't toggle fullscreen.", bb)
      }))
    }

    function gQ(bb) {
      let {
        data: Lb,
        className: Qb,
        autoPlay: Vb = !1,
        options: Hb,
        labels: Sb = NQ,
        onController: rb
      } = bb;
      const fb = (0, Yb.useRef)(null),
        mb = (0, Yb.useRef)(null),
        Ab = (0, Yb.useRef)(Hb);
      Ab.current = Hb;
      const Fb = (0, Yb.useRef)(Vb);
      Fb.current = Vb;
      const wb = (0, Yb.useRef)(rb);
      wb.current = rb;
      const [Xb, Gb] = (0, Yb.useState)(null), [Tb, ib] = (0, Yb.useState)(null), [lb, Nb] = (0, Yb.useState)(!0), sb = () => {
        Nb((bb => !bb))
      };
      (0, Yb.useEffect)((() => {
        var bb;
        ! function(bb) {
          if (null !== bb.getElementById(DL)) return;
          const Lb = bb.createElement("style");
          Lb.id = DL, Lb.textContent = ZL, bb.head.appendChild(Lb)
        }(document);
        const Qb = new XQ(fb.current, Lb, Ab.current),
          Yb = Qb.subscribe(ib);
        return Gb(Qb), null === (bb = wb.current) || void 0 === bb || bb.call(wb, Qb), Fb.current && Qb.play(), mb.current.focus({
          preventScroll: !0
        }), () => {
          var bb;
          Yb(), Qb.destroy(), null === (bb = wb.current) || void 0 === bb || bb.call(wb, null)
        }
      }), [Lb]);
      const zb = null !== Xb && Xb.input.inputRecorded,
        Pb = null === Xb || null === Tb ? void 0 : Xb.chapters.findLast((bb => Xb.timeline.toPosition(bb.startMs) <= Tb.positionMs));
      return (0, kb.jsxs)("div", {
        ref: mb,
        className: void 0 === Qb ? "brv-player" : `brv-player ${Qb}`,
        tabIndex: 0,
        onKeyDown: bb => {
          if (bb.target instanceof HTMLSelectElement) return;
          if (" " === bb.key && bb.target !== bb.currentTarget && bb.target instanceof HTMLButtonElement) return;
          const Lb = function(bb) {
            let {
              key: Lb,
              shiftKey: Qb,
              ctrlKey: Yb,
              metaKey: Vb,
              altKey: Hb
            } = bb;
            if (Yb || Vb || Hb) return null;
            const Sb = Number(Lb) - 1;
            if (/^[1-9]$/.test(Lb) && Sb < jb.length) return {
              type: "setSpeed",
              speed: jb[Sb]
            };
            switch (Lb.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: Qb ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: Qb ? 1e3 : 5e3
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
                  type: "chapter", direction: Qb ? -1 : 1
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
          }(bb);
          null !== Lb && null !== Xb && null !== Tb && (bb.preventDefault(), function(bb, Lb, Qb, Yb) {
            switch (Lb.type) {
              case "togglePlay":
                bb.togglePlay();
                break;
              case "seekBy":
                bb.seekBy(Lb.deltaMs);
                break;
              case "stepFrame":
                bb.stepFrame(Lb.direction);
                break;
              case "setSpeed":
                bb.setSpeed(Lb.speed);
                break;
              case "chapter":
                bb.goToChapter(Lb.direction);
                break;
              case "toggleSkipInactive":
                bb.setSkipInactive(!Qb.skipInactive);
                break;
              case "toggleFullscreen":
                PQ(Yb.root);
                break;
              case "toggleKeys":
                Yb.toggleKeys()
            }
          }(Xb, Lb, Tb, {
            root: bb.currentTarget,
            toggleKeys: sb
          }))
        },
        children: [(0, kb.jsxs)("div", {
          ref: fb,
          className: "brv-viewport",
          onClick: () => {
            null === Xb || void 0 === Xb || Xb.togglePlay()
          },
          children: [null !== Tb && null !== Tb.notice && (0, kb.jsx)("div", {
            className: "brv-overlay",
            children: Sb[Tb.notice]
          }), null !== Xb && lb && zb && (0, kb.jsx)(lQ, {
            controller: Xb,
            labels: Sb
          })]
        }), null !== Xb && null !== Tb && (0, kb.jsxs)(kb.Fragment, {
          children: [(0, kb.jsx)(xb, {
            controller: Xb,
            frames: Xb.frames,
            input: Xb.input,
            markers: Xb.markers,
            inactiveRanges: Xb.inactiveRanges,
            videoGaps: Xb.videoGaps,
            labels: Sb
          }), Xb.chapters.length > 1 && (0, kb.jsx)("div", {
            className: "brv-chapters",
            children: Xb.chapters.map((bb => (0, kb.jsxs)("button", {
              type: "button",
              className: bb === Pb ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                Xb.seekToPosition(Xb.timeline.toPosition(bb.startMs))
              },
              children: [bb.label, " \xb7 ", ab(bb.endMs - bb.startMs)]
            }, bb.startMs)))
          }), (0, kb.jsxs)("div", {
            className: "brv-controls",
            children: [(0, kb.jsx)(zQ, {
              label: Tb.playing ? Sb.pause : Sb.play,
              onClick: () => {
                Xb.togglePlay()
              },
              children: (0, kb.jsx)(sQ, {
                path: Tb.playing ? xQ.pause : xQ.play
              })
            }), (0, kb.jsxs)("span", {
              className: "brv-time",
              children: [ab(Tb.positionMs), " / ", ab(Tb.durationMs)]
            }), (0, kb.jsx)("select", {
              className: "brv-speed",
              value: Tb.speed,
              title: `${Sb.speed} (1-${jb.length})`,
              "aria-label": Sb.speed,
              onChange: bb => {
                Xb.setSpeed(Number(bb.target.value))
              },
              children: jb.map((bb => (0, kb.jsxs)("option", {
                value: bb,
                children: [bb, "x"]
              }, bb)))
            }), (0, kb.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": Tb.skipInactive,
              title: `${Sb.skipInactive} (S)`,
              onClick: () => {
                Xb.setSkipInactive(!Tb.skipInactive)
              },
              children: [(0, kb.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), Sb.skipInactive]
            }), zb && (0, kb.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": lb,
              title: `${Sb.keys} (I)`,
              onClick: sb,
              children: [(0, kb.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), Sb.keys]
            }), document.fullscreenEnabled && (0, kb.jsx)(zQ, {
              label: Sb.fullscreen,
              onClick: () => {
                PQ(mb.current)
              },
              children: (0, kb.jsx)(sQ, {
                path: xQ.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var JQ = Qb(7093);
    const eQ = ["bloxd.io", window.location.hostname];

    function KQ(bb) {
      let {
        gameAnalyticsId: Lb,
        recordingId: Qb,
        userContext: Vb,
        autoPlay: Hb
      } = bb;
      const {
        t: Sb
      } = (0, Pb.F)(), [rb, fb] = (0, Yb.useState)({
        status: "loading"
      }), [mb, Ab] = (0, Yb.useState)(0), Fb = (0, Yb.useMemo)((() => function(bb) {
        return {
          play: bb("studio:replayPlay"),
          pause: bb("studio:replayPause"),
          speed: bb("studio:replaySpeed"),
          skipInactive: bb("studio:replaySkipIdle"),
          fullscreen: bb("studio:replayFullscreen"),
          tabHidden: bb("studio:replayTabHidden"),
          videoFailed: bb("studio:replayVideoFailed"),
          nothingToShow: bb("studio:replayNothingToShow"),
          videoGap: bb("studio:replayVideoGap"),
          error: bb("general:error"),
          graphicsCrash: bb("studio:replayMarkerGraphicsCrash"),
          death: bb("studio:replayMarkerDeath"),
          fps: Lb => bb("studio:replayFps", {
            fps: Lb
          }),
          keys: bb("studio:replayKeys"),
          unboundKey: Lb => bb("studio:replayUnboundKey", {
            key: Lb
          }),
          unboundKeys: Lb => bb("studio:replayUnboundKeys", {
            keys: Lb
          })
        }
      }(Sb)), [Sb]), wb = (0, Yb.useMemo)((() => ({
        resourceHosts: eQ,
        loadTelemetryChunk: pb.x,
        refreshUrls: async () => (0, pb.r)(await JQ.b.getReplay(Vb, Lb, Qb)),
        segmentUrls: {
          load: async bb => (await JQ.b.getReplaySegmentUrls(Vb, Lb, Qb, bb, [])).videoSegments,
          maxSequences: ob.d
        },
        telemetryUrls: {
          load: async bb => (await JQ.b.getReplaySegmentUrls(Vb, Lb, Qb, [], bb)).telemetrySegments,
          maxSequences: ob.l
        }
      })), [Lb, Qb]);
      return (0, Yb.useEffect)((() => {
        let bb = !1;
        return fb({
          status: "loading"
        }), (0, pb.A)({
          getReplay: () => JQ.b.getReplay(Vb, Lb, Qb),
          loadDomEvents: pb.w,
          onPreparing: () => {
            fb({
              status: "preparing"
            })
          },
          wait: bb => new Promise((Lb => {
            setTimeout(Lb, bb)
          })),
          isCancelled: () => bb
        }).then((Lb => {
          if (!bb && null !== Lb) {
            const bb = (0, pb.u)(Lb.replay, Lb.domEvents, (bb => Sb("studio:replayVisit", {
              number: bb
            })));
            fb({
              status: "loaded",
              value: bb
            })
          }
        })).catch((Lb => {
          console.error("Failed to load studio replay", Lb), bb || fb({
            status: "error",
            message: (0, pb.m)(Lb, Sb("studio:replayLoadFailed"))
          })
        })), () => {
          bb = !0
        }
      }), [Lb, Qb, mb]), "loading" === rb.status ? (0, kb.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, kb.jsx)(Jb.c, {})
      }) : "preparing" === rb.status ? (0, kb.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, kb.jsx)(Jb.c, {}), Sb("studio:replayPreparing")]
      }) : "error" === rb.status ? (0, kb.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [rb.message, (0, kb.jsx)(eb.ab, {
          onClick: () => {
            Ab((bb => bb + 1))
          },
          children: Sb("general:tryAgain")
        })]
      }) : (0, kb.jsx)(gQ, {
        className: "StudioReplayPlayer",
        data: rb.value,
        labels: Fb,
        options: wb,
        autoPlay: Hb || mb > 0
      })
    }

    function pQ(bb) {
      let {
        onPlay: Lb
      } = bb;
      const {
        t: Qb
      } = (0, Pb.F)();
      return (0, kb.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": Qb("general:play"),
        onClick: Lb,
        children: (0, kb.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, kb.jsx)(Kb.b, {
            name: "play"
          })
        })
      })
    }
    const MQ = pb.Q.replay,
      oQ = pb.Q.filters,
      jQ = pb.Q.endedAt,
      IQ = {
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
      EQ = {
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

    function OQ(bb) {
      let {
        item: Lb,
        selected: Qb,
        onSelect: Yb
      } = bb;
      const {
        t: Vb
      } = (0, Pb.F)(), Sb = (0, pb.p)(Lb);
      return (0, kb.jsxs)("button", {
        type: "button",
        className: Hb()("StudioReplayListItem", {
          StudioReplayListItemSelected: Qb
        }),
        onClick: Yb,
        children: [(0, kb.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, kb.jsx)("span", {
            children: (0, pb.k)(Lb.startedAtMs)
          }), (0, kb.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: ab(Lb.inGameDurationMs)
          })]
        }), Sb.length > 0 && (0, kb.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: Sb.map((bb => (0, kb.jsx)("span", {
            className: Hb()("StudioReplayTag", `StudioReplayTag-${bb}`),
            children: Vb(EQ[bb])
          }, bb)))
        })]
      })
    }

    function BQ(bb) {
      let {
        gameAnalyticsId: Lb,
        userContext: Qb,
        availability: Yb
      } = bb;
      const {
        t: Vb
      } = (0, Pb.F)();
      return "on" === Yb ? (0, kb.jsx)(hQ, {
        gameAnalyticsId: Lb,
        userContext: Qb
      }) : "failed" === Yb ? (0, kb.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, kb.jsx)(Kb.b, {
          name: "face-dizzy"
        }), Vb("studio:replaysStartFailed"), (0, kb.jsx)(eb.ab, {
          onClick: () => {
            zb.b.startNow()
          },
          children: Vb("general:tryAgain")
        })]
      }) : (0, kb.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, kb.jsx)(Jb.c, {})
      })
    }

    function hQ(bb) {
      var Lb, Qb;
      let {
        gameAnalyticsId: Vb,
        userContext: Sb
      } = bb;
      const {
        t: rb
      } = (0, Pb.F)(), fb = function(bb, Lb) {
        const {
          t: Qb
        } = (0, Pb.F)(), [Vb, Hb] = (0, Yb.useState)({
          status: "loading"
        });
        return (0, Yb.useEffect)((() => {
          let Yb = !1;
          return Hb({
            status: "loading"
          }), JQ.b.listReplays(Lb, bb).then((bb => {
            Yb || Hb({
              status: "loaded",
              value: bb
            })
          })).catch((bb => {
            console.error("Failed to list studio replays", bb), Yb || Hb({
              status: "error",
              message: (0, pb.m)(bb, Qb("studio:replaysLoadFailed"))
            })
          })), () => {
            Yb = !0
          }
        }), [bb]), Vb
      }(Vb, Sb), [mb, Ab] = (0, gb.k)(), Fb = (0, pb.I)(mb.get(oQ)), wb = (0, pb.F)(mb.get(jQ)), Xb = mb.get(MQ), Gb = "loaded" === fb.status ? (0, pb.c)(fb.value.recordings, Fb, wb) : [], Tb = "loaded" === fb.status ? (0, pb.T)(fb.value.recordings, Gb, Xb) : [], ib = null !== (Lb = null !== Xb && void 0 !== Xb ? Xb : null === (Qb = Tb[0]) || void 0 === Qb ? void 0 : Qb.recordingId) && void 0 !== Lb ? Lb : null, [ab, lb] = (0, Yb.useState)(Xb), [Nb, sb] = (0, Yb.useState)(!1), xb = (0, Yb.useRef)(null), zb = (0, Yb.useRef)(null !== Xb), ob = (0, Yb.useRef)(null);

      function jb(bb) {
        bb === ab && bb === ib || (ob.current = null, zb.current = !0, sb(!0), lb(bb), Ab((Lb => {
          (0, gb.g)(Lb, MQ, bb)
        }), {
          push: !0
        }))
      }

      function Ib(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        ib !== ab && (ob.current = ib), Ab((Qb => {
          (0, gb.g)(Qb, MQ, ib), (0, gb.g)(Qb, oQ, (0, pb.h)(bb)), Lb && (0, gb.g)(Qb, jQ, null)
        }))
      }
      if ((0, Yb.useEffect)((() => {
          null !== Xb && Xb !== ob.current && lb(Xb)
        }), [Xb]), (0, Yb.useEffect)((() => {
          zb.current && null !== xb.current && (zb.current = !1, xb.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [ab, fb.status]), "loading" === fb.status) return (0, kb.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, kb.jsx)(Jb.c, {})
      });
      if ("error" === fb.status) return (0, kb.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, kb.jsx)(Kb.b, {
          name: "face-dizzy"
        }), fb.message]
      });
      const {
        recordings: Eb,
        dailyQuota: Ob
      } = fb.value;
      if (0 === Eb.length) return (0, kb.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, kb.jsx)(Kb.b, {
          name: "video"
        }), rb(0 === Ob ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const Bb = pb.M.filter((bb => Eb.some((Lb => (0, pb.C)(Lb, bb))))),
        hb = ib !== ab;
      return (0, kb.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, kb.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== wb && (0, kb.jsxs)(eb.ab, {
            active: !0,
            onClick: () => {
              Ib(Fb, !0)
            },
            children: [rb("studio:replaysFilterEndedAt", {
              minutes: (0, Mb.q)(wb.minute, wb.orLonger ? wb.minute : 1 / 0)
            }), (0, kb.jsx)(Kb.b, {
              name: "xmark"
            })]
          }), Bb.map((bb => (0, kb.jsx)(eb.ab, {
            active: Fb.includes(bb),
            onClick: () => {
              ! function(bb) {
                Ib(Fb.includes(bb) ? Fb.filter((Lb => Lb !== bb)) : [...Fb, bb])
              }(bb)
            },
            children: rb(IQ[bb])
          }, bb))), Ob > 0 && (0, kb.jsx)("span", {
            className: "StudioReplaysQuota",
            children: rb("studio:replaysQuota", {
              count: Ob
            })
          })]
        }), (0, kb.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, kb.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === Gb.length && (0, kb.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [rb("studio:replaysNoMatch"), (0, kb.jsx)(eb.ab, {
                onClick: () => {
                  Ib([], !0)
                },
                children: rb("studio:replaysClearFilters")
              })]
            }), Tb.map((bb => (0, kb.jsx)(OQ, {
              item: bb,
              selected: bb.recordingId === ib,
              onSelect: () => {
                jb(bb.recordingId)
              }
            }, bb.recordingId)))]
          }), null !== ib && (0, kb.jsxs)("div", {
            ref: xb,
            className: Hb()("StudioReplayViewer", {
              StudioReplayViewerWaiting: hb
            }),
            children: [!hb && (0, kb.jsx)(KQ, {
              gameAnalyticsId: Vb,
              recordingId: ib,
              userContext: Sb,
              autoPlay: Nb
            }, ib), hb && (0, kb.jsx)(pQ, {
              onPlay: () => {
                jb(ib)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);