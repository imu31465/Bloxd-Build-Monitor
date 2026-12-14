export const id = 322;
export const ids = [322];
export const modules = {
  42823: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => Hg
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp);
    const Op = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      Dp = 3e3;

    function ap(pp) {
      return pp.down && pp.inPlay && !pp.bound
    }

    function Bp(pp, op) {
      let gp = 0,
        Zp = pp.length;
      for (; gp < Zp;) {
        const Tp = gp + Zp >> 1;
        pp[Tp].atMs <= op ? gp = Tp + 1 : Zp = Tp
      }
      return gp - 1
    }

    function Ip(pp) {
      let {
        code: op,
        unbound: gp
      } = pp;
      return `${op}:${gp}`
    }

    function lp(pp, op) {
      return op[1] - pp[1] || (pp[0] < op[0] ? -1 : 1)
    }
    const bp = {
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

    function jp(pp) {
      var op;
      const gp = bp[pp];
      if (void 0 !== gp) return gp;
      const Zp = null !== (op = /^(?:Key|Digit)(.)$/.exec(pp)) && void 0 !== op ? op : /^Numpad(.+)$/.exec(pp);
      return null !== Zp ? pp.startsWith("Numpad") ? `Num ${Zp[1]}` : Zp[1] : pp
    }
    const qp = 250,
      Cp = 60;
    var ip = gp(1620);
    const Up = 6;

    function rp(pp) {
      const op = Math.max(0, Math.floor(pp / 1e3)),
        gp = Math.floor(op / 3600),
        Zp = Math.floor(op % 3600 / 60),
        Tp = String(op % 60).padStart(2, "0");
      return gp > 0 ? `${gp}:${String(Zp).padStart(2,"0")}:${Tp}` : `${Zp}:${Tp}`
    }

    function dp(pp, op) {
      return getComputedStyle(pp).getPropertyValue(op).trim()
    }

    function Vp(pp, op) {
      switch (pp.kind) {
        case "note":
          return pp.label;
        case "hidden":
          return op.tabHidden;
        default:
          return op[pp.kind]
      }
    }

    function vp(pp) {
      let {
        draw: op,
        className: gp
      } = pp;
      const Tp = (0, Zp.useRef)(null);
      return (0, Zp.useEffect)((() => {
        const pp = Tp.current,
          gp = pp.getContext("2d");
        if (null === op || null === gp) return;
        const {
          clientWidth: Zp,
          clientHeight: zp
        } = pp, Op = window.devicePixelRatio;
        pp.width = Math.round(Zp * Op), pp.height = Math.round(zp * Op), gp.setTransform(Op, 0, 0, Op, 0, 0), op(gp, Zp, zp, pp)
      }), [op]), (0, ip.jsx)("canvas", {
        ref: Tp,
        className: gp
      })
    }

    function Sp(pp) {
      let {
        controller: op,
        frames: gp,
        input: Tp,
        markers: zp,
        inactiveRanges: Op,
        videoGaps: Bp,
        labels: Ip
      } = pp;
      const {
        timeline: bp
      } = op, Sp = (0, Zp.useRef)(null), [Rp, Fp] = (0, Zp.useState)(0), [Ap, yp] = (0, Zp.useState)(null), sp = (0, Zp.useRef)(null), Jp = Math.max(1, bp.durationMs);
      ! function(pp, op, gp) {
        (0, Zp.useEffect)((() => {
          let Zp = 0,
            Tp = NaN;
          const zp = () => {
            var Op;
            Zp = requestAnimationFrame(zp);
            const Dp = (null !== (Op = op.current) && void 0 !== Op ? Op : pp.getPositionMs()) / Math.max(1, pp.timeline.durationMs) * 100;
            Dp !== Tp && (Tp = Dp, gp.current.style.setProperty("--brv-position", `${Dp}%`))
          };
          return zp(), () => {
            cancelAnimationFrame(Zp)
          }
        }), [pp])
      }(op, sp, Sp), (0, Zp.useEffect)((() => {
        const pp = Sp.current,
          op = new ResizeObserver((() => {
            Fp(pp.clientWidth)
          }));
        return op.observe(pp), () => {
          op.disconnect()
        }
      }), []);
      const Lp = (0, Zp.useMemo)((() => 0 === Rp ? null : function(pp, op, gp) {
          const Zp = Math.max(1, Math.min(gp, Math.floor(op.durationMs / qp))),
            Tp = op.durationMs / Zp,
            zp = new Array(Zp).fill(0);
          for (const Op of pp) op.contains(Op.atMs) && zp[Math.min(Zp - 1, Math.floor(op.toPosition(Op.atMs) / Tp))]++;
          return {
            bucketMs: Tp,
            fps: zp.map((pp => 0 === pp ? null : 1e3 * pp / Tp))
          }
        }(gp, bp, Math.round(Rp))), [gp, bp, Rp]),
        kp = op.lowFps,
        Mp = (0, Zp.useMemo)((() => null === Lp ? null : (pp, op, gp, Zp) => {
          ! function(pp, op, gp, Zp, Tp, zp) {
            pp.clearRect(0, 0, gp, Zp);
            const Op = gp / op.fps.length;
            op.fps.forEach(((op, gp) => {
              if (null === op) return;
              const Dp = Math.max(1, Math.min(op, Cp) / Cp * Zp);
              pp.fillStyle = op < Tp ? zp.lowFps : zp.fps, pp.fillRect(gp * Op, Zp - Dp, Math.max(1, Op), Dp)
            }))
          }(pp, Lp, op, gp, kp, {
            fps: dp(Zp, "--brv-fps"),
            lowFps: dp(Zp, "--brv-low-fps")
          })
        }), [Lp, kp]),
        np = (0, Zp.useMemo)((() => {
          if (0 === Rp || !Tp.inputRecorded) return null;
          const pp = function(pp, op, gp) {
            const Zp = Math.max(1, op.durationMs) / gp,
              Tp = new Array(gp).fill(0),
              zp = new Array(gp).fill(0);
            for (const Op of pp) {
              if (!Op.down || !op.contains(Op.atMs)) continue;
              const pp = Math.min(gp - 1, Math.floor(op.toPosition(Op.atMs) / Zp));
              Tp[pp]++, ap(Op) && zp[pp]++
            }
            return {
              presses: Tp,
              unbound: zp
            }
          }(Tp.keys, bp, Math.max(1, Math.round(Rp)));
          return (op, gp, Zp, Tp) => {
            ! function(pp, op, gp, Zp, Tp) {
              pp.clearRect(0, 0, gp, Zp);
              const zp = gp / op.presses.length;
              op.presses.forEach(((gp, Op) => {
                if (0 === gp) return;
                const Dp = op.unbound[Op] > 0;
                pp.globalAlpha = Dp ? 1 : Math.min(1, .35 + .15 * gp), pp.fillStyle = Dp ? Tp.unbound : Tp.presses, pp.fillRect(Op * zp, 0, Math.max(Dp ? 2 : 1, zp), Zp)
              })), pp.globalAlpha = 1
            }(op, pp, gp, Zp, {
              presses: dp(Tp, "--brv-key-press"),
              unbound: dp(Tp, "--brv-key-unbound")
            })
          }
        }), [Tp, bp, Rp]),
        Xp = (0, Zp.useMemo)((() => function(pp) {
          const op = [];
          for (const Zp of pp) {
            var gp;
            if (!ap(Zp)) continue;
            let pp = op.at(-1);
            (void 0 === pp || Zp.atMs - pp.endMs > Dp) && (pp = {
              startMs: Zp.atMs,
              endMs: Zp.atMs,
              counts: new Map
            }, op.push(pp)), pp.endMs = Zp.atMs, pp.counts.set(Zp.code, (null !== (gp = pp.counts.get(Zp.code)) && void 0 !== gp ? gp : 0) + 1)
          }
          return op.map((pp => {
            let {
              startMs: op,
              endMs: gp,
              counts: Zp
            } = pp;
            return {
              startMs: op,
              endMs: gp,
              keys: [...Zp].sort(lp)
            }
          }))
        }(Tp.keys.filter((pp => bp.contains(pp.atMs))))), [Tp.keys, bp]),
        mp = pp => bp.toPosition(pp) / Jp * 100,
        Wp = pp => mp(pp) / 100 * Rp,
        cp = pp => {
          const op = Sp.current.getBoundingClientRect();
          return {
            px: pp - op.left,
            positionMs: Math.max(0, Math.min(op.width, pp - op.left)) / op.width * Jp
          }
        },
        Gp = null === Ap || 0 === Rp ? null : {
          px: Ap,
          positionMs: Math.max(0, Math.min(Rp, Ap)) / Rp * Jp
        },
        wp = null === Gp || null === Lp ? null : function(pp, op) {
          const gp = Math.max(0, Math.min(pp.fps.length - 1, Math.floor(op / pp.bucketMs))),
            Zp = pp.fps[gp];
          return null === Zp ? null : Math.round(Zp)
        }(Lp, Gp.positionMs),
        Pp = null !== Gp && Bp.some((pp => Gp.px >= Wp(pp.startMs) && Gp.px < Wp(pp.endMs))),
        Hp = null === Gp ? void 0 : zp.find((pp => {
          var op;
          return Gp.px >= Wp(pp.atMs) - Up && Gp.px <= Wp(null !== (op = pp.endMs) && void 0 !== op ? op : pp.atMs) + Up
        })),
        Yp = null === Gp ? void 0 : Xp.find((pp => Gp.px >= Wp(pp.startMs) - Up && Gp.px <= Wp(pp.endMs) + Up));
      return (0, ip.jsxs)("div", {
        ref: Sp,
        className: Tp.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: pp => {
          pp.currentTarget.setPointerCapture(pp.pointerId);
          const op = cp(pp.clientX);
          yp(op.px), sp.current = op.positionMs
        },
        onPointerMove: pp => {
          const op = cp(pp.clientX);
          yp(op.px), null !== sp.current && (sp.current = op.positionMs)
        },
        onPointerUp: pp => {
          null !== sp.current && (op.seekToPosition(cp(pp.clientX).positionMs), sp.current = null)
        },
        onPointerCancel: () => {
          sp.current = null, yp(null)
        },
        onPointerLeave: () => {
          yp(null)
        },
        children: [(0, ip.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, ip.jsx)(vp, {
            draw: Mp,
            className: "brv-seekbar-canvas"
          }), Op.map((pp => {
            const op = mp(pp.startMs);
            return (0, ip.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${op}%`,
                width: mp(pp.endMs) - op + "%"
              }
            }, pp.startMs)
          })), Bp.map((pp => {
            const op = mp(pp.startMs);
            return (0, ip.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${op}%`,
                width: mp(pp.endMs) - op + "%"
              }
            }, pp.startMs)
          })), (0, ip.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== Gp && (0, ip.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: Gp.px
            }
          })]
        }), Tp.inputRecorded && (0, ip.jsx)(vp, {
          draw: np,
          className: "brv-seekbar-input"
        }), (0, ip.jsx)("div", {
          className: "brv-seekbar-markers",
          children: zp.map(((pp, op) => {
            var gp;
            const Zp = mp(pp.atMs),
              Tp = void 0 !== pp.endMs;
            return (0, ip.jsx)("div", {
              className: `brv-marker brv-marker-${pp.kind}${Tp?" brv-marker-range":""}`,
              style: {
                left: `${Zp}%`,
                width: Tp ? mp(null !== (gp = pp.endMs) && void 0 !== gp ? gp : pp.atMs) - Zp + "%" : void 0
              }
            }, op)
          }))
        }), (0, ip.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== Gp && (0, ip.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: Gp.px
          },
          children: [rp(Gp.positionMs), null !== wp && ` \xb7 ${Ip.fps(wp)}`, void 0 !== Hp && ` \xb7 ${Vp(Hp,Ip)}`, Pp && ` \xb7 ${Ip.videoGap}`, void 0 !== Yp && ` \xb7 ${Ip.unboundKeys((xp=Yp.keys,xp.map((pp=>{let[op,gp]=pp;return gp>1?`${jp(op)} \xd7${gp}`:jp(op)})).join(", ")))}`]
        })]
      });
      var xp
    }
    var Rp = gp(6917),
      Fp = gp(1521),
      Ap = gp(6694),
      yp = gp(1962),
      sp = gp(1954),
      Jp = gp(1875),
      Lp = gp(9121),
      kp = gp(7679),
      Mp = gp(7670);
    const np = [.5, 1, 2, 4, 8, 16];
    var Xp = gp(42826);

    function mp(pp) {
      const op = pp.filter((pp => pp.endMs > pp.startMs)).sort(((pp, op) => pp.startMs - op.startMs)),
        gp = [];
      for (const Zp of op) {
        const pp = gp.at(-1);
        void 0 !== pp && Zp.startMs <= pp.endMs ? pp.endMs = Math.max(pp.endMs, Zp.endMs) : gp.push({
          ...Zp
        })
      }
      return gp
    }
    class Wp {
      constructor(pp) {
        this.tl = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.tl = mp(pp), this.positionStarts = [];
        let op = 0;
        for (const gp of this.tl) this.positionStarts.push(op), op += gp.endMs - gp.startMs;
        this.durationMs = op
      }
      get startMs() {
        var pp, op;
        return null !== (pp = null === (op = this.tl[0]) || void 0 === op ? void 0 : op.startMs) && void 0 !== pp ? pp : 0
      }
      get endMs() {
        var pp, op;
        return null !== (pp = null === (op = this.tl.at(-1)) || void 0 === op ? void 0 : op.endMs) && void 0 !== pp ? pp : 0
      }
      toPosition(pp) {
        for (let op = 0; op < this.tl.length; op++) {
          const gp = this.tl[op];
          if (pp < gp.endMs) return this.positionStarts[op] + Math.max(0, pp - gp.startMs)
        }
        return this.durationMs
      }
      toTime(pp) {
        const op = Math.max(0, Math.min(this.durationMs, pp));
        for (let gp = this.tl.length - 1; gp >= 0; gp--)
          if (op >= this.positionStarts[gp]) return this.tl[gp].startMs + (op - this.positionStarts[gp]);
        return this.startMs
      }
      contains(pp) {
        return this.tl.some((op => pp >= op.startMs && pp < op.endMs))
      }
      nextPlayableTime(pp) {
        for (const op of this.tl) {
          if (pp < op.startMs) return op.startMs;
          if (pp < op.endMs) return pp
        }
        return null
      }
    }

    function cp(pp) {
      return [...pp].sort(((pp, op) => pp.startMs - op.startMs))
    }

    function Gp(pp, op) {
      let gp = 1 / 0,
        Zp = -1 / 0;
      const Tp = pp => {
        gp = Math.min(gp, pp), Zp = Math.max(Zp, pp)
      };
      for (const zp of [...pp.videoSegments, ...pp.telemetryChunks]) Tp(zp.startMs), Tp(zp.endMs);
      for (const zp of pp.domEvents) Tp(op.toEpoch(zp.timestamp));
      return gp < Zp ? {
        startMs: gp,
        endMs: Zp
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class wp {
      constructor(pp, op) {
        this.wallNowMs = op, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = pp, this.anchorWallMs = op()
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
      timeAtWall(pp) {
        return this.playingState ? this.anchorTimeMs + (pp - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(pp) {
        this.anchorTimeMs = pp, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(pp) {
        this.reanchor(), this.speedState = pp
      }
      reanchor() {
        const pp = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(pp), this.anchorWallMs = pp
      }
    }
    const Pp = "bloxd-clock";
    class Hp {
      constructor(pp) {
        this.samples = void 0, this.samples = [];
        for (const gp of pp) {
          var op;
          const pp = gp.data;
          gp.type === Xp.c.Custom && (null === pp || void 0 === pp ? void 0 : pp.tag) === Pp && "number" === typeof(null === (op = pp.payload) || void 0 === op ? void 0 : op.epochMs) && this.samples.push({
            domMs: gp.timestamp,
            offsetMs: pp.payload.epochMs - gp.timestamp
          })
        }
        this.samples.sort(((pp, op) => pp.domMs - op.domMs))
      }
      toEpoch(pp) {
        return pp + this.offsetAtDom(pp)
      }
      toDom(pp) {
        return pp - this.offsetAtDom(pp)
      }
      offsetAtDom(pp) {
        var op, gp;
        let Zp = 0,
          Tp = this.samples.length - 1;
        for (; Zp < Tp;) {
          const op = Math.ceil((Zp + Tp) / 2);
          this.samples[op].domMs <= pp ? Zp = op : Tp = op - 1
        }
        return null !== (op = null === (gp = this.samples[Zp]) || void 0 === gp ? void 0 : gp.offsetMs) && void 0 !== op ? op : 0
      }
    }
    const Yp = new Set([Xp.g.MouseMove, Xp.g.MouseInteraction, Xp.g.Scroll, Xp.g.Input, Xp.g.TouchMove, Xp.g.Drag]),
      xp = "bloxd-active",
      Qp = "player_death",
      Ep = "error",
      hp = {
        $exception: "error",
        [Ep]: "error",
        death: "death",
        [Qp]: "death"
      };

    function tp(pp, op, gp) {
      return function(pp, op) {
        const gp = [];
        for (const Zp of pp) {
          let pp = Zp.startMs;
          for (const Tp of op) Tp.endMs <= pp || Tp.startMs >= Zp.endMs || (Tp.startMs > pp && gp.push({
            startMs: pp,
            endMs: Tp.startMs
          }), pp = Math.max(pp, Tp.endMs));
          pp < Zp.endMs && gp.push({
            startMs: pp,
            endMs: Zp.endMs
          })
        }
        return gp
      }(function(pp) {
        const op = [];
        for (const gp of pp) {
          const pp = op.at(-1);
          void 0 !== pp && gp.atMs - pp.endMs <= 5e3 ? pp.endMs = gp.atMs : op.push({
            startMs: gp.atMs,
            endMs: gp.atMs
          })
        }
        return op
      }(pp), mp([...op, ...gp])).filter((pp => pp.endMs - pp.startMs >= 1e3))
    }

    function ep(pp) {
      var op, gp, Zp;
      return pp.type === Xp.c.IncrementalSnapshot ? Yp.has(null !== (gp = null === (Zp = pp.data) || void 0 === Zp ? void 0 : Zp.source) && void 0 !== gp ? gp : -1) : pp.type === Xp.c.Custom && (null === (op = pp.data) || void 0 === op ? void 0 : op.tag) === xp
    }
    const fp = {
        [Xp.h.MouseDown]: "mouse",
        [Xp.h.TouchStart]: "touch"
      },
      Kp = {
        [Xp.h.MouseUp]: "mouse",
        [Xp.h.TouchEnd]: "touch",
        [Xp.h.TouchCancel]: "touch"
      };

    function Np(pp) {
      var op, gp;
      const Zp = pp.data;
      if (pp.type !== Xp.c.IncrementalSnapshot || (null === Zp || void 0 === Zp ? void 0 : Zp.source) !== Xp.g.MouseInteraction) return null;
      const Tp = fp[null !== (op = Zp.type) && void 0 !== op ? op : -1],
        zp = null !== Tp && void 0 !== Tp ? Tp : Kp[null !== (gp = Zp.type) && void 0 !== gp ? gp : -1];
      return void 0 === zp ? null : {
        kind: 1 === Zp.pointerType ? "touch" : zp,
        change: void 0 === Tp ? -1 : 1
      }
    }

    function po(pp) {
      var op;
      return pp.type === Xp.c.IncrementalSnapshot && (null === (op = pp.data) || void 0 === op ? void 0 : op.source) === Xp.g.Scroll
    }

    function oo(pp, op, gp) {
      const Zp = [],
        Tp = {},
        zp = (pp, op) => {
          const gp = Tp[pp];
          void 0 !== gp && (Zp.push({
            startMs: gp.sinceMs,
            endMs: Math.min(op, gp.sinceMs + 6e4)
          }), delete Tp[pp])
        };
      let Op = 0;
      const Dp = pp => {
        for (; Op < gp.length && gp[Op].startMs <= pp; Op++) zp("mouse", gp[Op].startMs), zp("touch", gp[Op].startMs)
      };
      for (const ap of pp) {
        const pp = op.toEpoch(ap.timestamp);
        Dp(pp);
        for (const op of ["mouse", "touch"]) void 0 !== Tp[op] && pp - Tp[op].sinceMs > 6e4 && zp(op, pp);
        if (po(ap)) zp("touch", pp);
        else {
          const op = Np(ap),
            gp = null === op ? void 0 : Tp[op.kind];
          1 === (null === op || void 0 === op ? void 0 : op.change) && void 0 === gp ? Tp[op.kind] = {
            count: 1,
            sinceMs: pp
          } : null !== op && void 0 !== gp && (gp.count += op.change, 0 === gp.count && zp(op.kind, pp))
        }
        ep(ap) && Zp.push({
          startMs: pp,
          endMs: pp
        })
      }
      return Dp(1 / 0), zp("mouse", 1 / 0), zp("touch", 1 / 0), Zp.sort(((pp, op) => pp.startMs - op.startMs))
    }

    function go(pp, op) {
      const gp = [];
      for (const Op of pp)
        if (Op.type === Xp.c.Custom) {
          var Zp;
          const pp = null === (Zp = Op.data) || void 0 === Zp ? void 0 : Zp.tag,
            Tp = void 0 === pp ? void 0 : hp[pp];
          void 0 !== Tp && gp.push({
            kind: Tp,
            atMs: op.toEpoch(Op.timestamp)
          })
        } else if (Op.type === Xp.c.Plugin) {
        var Tp, zp;
        const pp = Op.data;
        "rrweb/console@1" !== (null === pp || void 0 === pp ? void 0 : pp.plugin) || "error" !== (null === (Tp = pp.payload) || void 0 === Tp ? void 0 : Tp.level) && "assert" !== (null === (zp = pp.payload) || void 0 === zp ? void 0 : zp.level) || gp.push({
          kind: "error",
          atMs: op.toEpoch(Op.timestamp)
        })
      }
      return gp
    }
    const Zo = 3e6;
    class To {
      constructor(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Zo;
        this.fetchUrls = pp, this.onUrls = op, this.wallNowMs = gp, this.refreshableAfterMs = Zp, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = gp()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const pp = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        pp > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), pp) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(pp) {
        this.inFlight = !0;
        const op = this.wallNowMs();
        this.lastRefreshWallMs = op;
        let gp = !1;
        pp().then((pp => {
          this.destroyed || (this.urlsFetchedAtWallMs = op, this.onUrls(pp))
        })).catch((pp => {
          console.error("Failed to refresh the replay's URLs.", pp), gp = !0
        })).finally((() => {
          this.inFlight = !1, gp && this.request()
        }))
      }
    }
    class zo {
      constructor(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Zo;
        this.source = pp, this.description = op, this.wallNowMs = gp, this.refreshableAfterMs = Zp, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(pp) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const op = this.wallNowMs();
        for (const gp of pp) this.entries.set(gp.sequence, {
          urls: gp,
          fetchedAtWallMs: op
        })
      }
      get(pp) {
        const op = this.getFresh(pp);
        return null !== op ? op : null === this.source || this.unavailable.has(pp) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(pp) {
        return null === this.getFresh(pp) && !this.unavailable.has(pp)
      }
      request(pp) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const op = pp.filter((pp => this.needs(pp)));
        op.length > 0 && this.fetch(this.source, op.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(pp) {
        const op = this.entries.get(pp);
        return void 0 === op ? null : null === this.source || this.wallNowMs() - op.fetchedAtWallMs < this.refreshableAfterMs ? op.urls : null
      }
      fetch(pp, op) {
        this.inFlight = !0;
        const gp = this.wallNowMs();
        pp.load(op).then((pp => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const Zp = new Set;
          for (const op of pp) this.entries.set(op.sequence, {
            urls: op,
            fetchedAtWallMs: gp
          }), Zp.add(op.sequence);
          for (const gp of op) Zp.has(gp) || (console.warn(`Replay sequence ${gp} has no ${this.description}.`), this.unavailable.add(gp))
        })).catch((pp => {
          console.error(`Failed to fetch the replay's ${this.description}.`, pp), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class Oo {
      constructor(pp, op, gp, Zp) {
        let Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          zp = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          Op = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Zo;
        this.load = op, this.onLoaded = gp, this.onFailed = Zp, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = Do([]), this.hidden = [], this.destroyed = !1, this.chunks = [...pp].sort(((pp, op) => pp.startMs - op.startMs)).map((pp => ({
          chunk: pp,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new zo(Tp, "telemetry URLs", zp, Op), this.urls.reset(Io(pp))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((pp => "loaded" === pp.status)).length
      }
      update(pp, op, gp) {
        if (null === this.load || this.destroyed) return;
        const Zp = op.toPosition(pp),
          Tp = op.toTime(Zp - 1e4),
          zp = op.toTime(Zp + 6e4 * Math.max(1, gp)),
          Op = op.toTime(Zp + 12e4 * Math.max(1, gp)),
          Dp = this.chunks.filter((pp => "idle" === pp.status && pp.chunk.endMs >= Tp && pp.chunk.startMs <= Op)).sort(((op, gp) => bo(pp, op.chunk) - bo(pp, gp.chunk)));
        this.urls.request(Dp.flatMap((pp => {
          var op;
          let {
            chunk: gp
          } = pp;
          return null !== (op = gp.sequence) && void 0 !== op ? op : []
        })));
        for (const ap of Dp) {
          if (this.loading >= 3) return;
          const pp = ap.chunk.startMs <= zp ? this.getUrl(ap.chunk) : null;
          null !== pp && this.startLoad(ap, pp, this.load)
        }
      }
      replaceUrls(pp) {
        this.urls.reset(Io(pp));
        for (const op of this.chunks) {
          const gp = pp.find((pp => pp.startMs === op.chunk.startMs && pp.endMs === op.chunk.endMs));
          void 0 !== gp && (op.chunk = gp, "failed" === op.status && (op.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(pp) {
        var op;
        if (void 0 === pp.sequence) return null !== (op = pp.url) && void 0 !== op ? op : null;
        const gp = this.urls.get(pp.sequence);
        return "string" === typeof gp ? null : gp.url
      }
      startLoad(pp, op, gp) {
        pp.status = "loading", pp.attempts++, this.loading++, gp(op).then((op => {
          this.destroyed || (pp.status = "loaded", pp.telemetry = op, this.merge(), this.onLoaded())
        })).catch((op => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${pp.chunk.startMs}-${pp.chunk.endMs}.`, op), pp.status = pp.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const pp = function(pp) {
          const op = [];
          let gp = !1;
          for (const Zp of pp) {
            const pp = op.at(-1);
            if (null === Zp.telemetry) {
              gp = !1;
              continue
            }
            const Tp = ao(Zp.telemetry, Zp.chunk);
            void 0 !== pp && gp && Zp.chunk.startMs <= pp.endMs + 1e3 ? (pp.telemetry.push(Tp), pp.endMs = Zp.chunk.endMs) : (op.push({
              telemetry: [Tp],
              endMs: Zp.chunk.endMs
            }), gp = !0)
          }
          return op.map((pp => ({
            telemetry: Bo(Do(pp.telemetry), pp.endMs),
            endMs: pp.endMs
          })))
        }(this.chunks);
        this.merged = Do(pp.map((pp => pp.telemetry))), this.hidden = pp.flatMap((pp => function(pp, op) {
          const gp = [];
          let Zp = null;
          for (const {
              atMs: Tp,
              event: zp
            }
            of pp.events) "hidden" === zp && null === Zp ? Zp = Tp : "visible" === zp && null !== Zp && (gp.push({
            startMs: Zp,
            endMs: Tp
          }), Zp = null);
          return null !== Zp && gp.push({
            startMs: Zp,
            endMs: op
          }), mp(gp)
        }(pp.telemetry, pp.endMs)))
      }
    }

    function Do(pp) {
      return {
        inputRecorded: pp.some((pp => pp.keys.length > 0)),
        frames: pp.flatMap((pp => pp.frames)),
        states: pp.flatMap((pp => pp.states)),
        events: pp.flatMap((pp => pp.events)),
        actions: pp.flatMap((pp => pp.actions)),
        keys: pp.flatMap((pp => pp.keys))
      }
    }

    function ao(pp, op) {
      const {
        actions: gp
      } = pp;
      return !pp.inputRecorded || gp.length > 0 && gp[0].atMs <= op.startMs + 1 ? pp : {
        ...pp,
        actions: [{
          atMs: op.startMs,
          bits: 0
        }, ...gp]
      }
    }

    function Bo(pp, op) {
      const gp = pp.actions.at(-1);
      return void 0 === gp || 0 === gp.bits ? pp : {
        ...pp,
        actions: [...pp.actions, {
          atMs: op,
          bits: 0
        }]
      }
    }

    function Io(pp) {
      return pp.flatMap((pp => {
        let {
          sequence: op,
          url: gp
        } = pp;
        return void 0 === op || void 0 === gp ? [] : [{
          sequence: op,
          url: gp
        }]
      }))
    }

    function bo(pp, op) {
      return pp < op.startMs ? op.startMs - pp : pp > op.endMs ? 2 * (pp - op.endMs) : 0
    }
    class jo {
      constructor(pp, op, gp, Zp) {
        this.data = pp, this.domClock = op, this.timeline = gp, this.options = Zp, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new Oo(pp.telemetryChunks, Zp.loadTelemetryChunk, (() => {
          this.rebuild()
        }), Zp.onTelemetryFailed, Zp.telemetryUrls), this.rebuild()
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
      update(pp, op) {
        this.telemetry.update(pp, this.timeline, op)
      }
      replaceTelemetryUrls(pp) {
        this.telemetry.replaceUrls(pp)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(pp) {
        return this.telemetry.hiddenRanges.some(qo(pp))
      }
      isVideoGapAt(pp) {
        return this.videoGapRanges.some(qo(pp))
      }
      rebuild() {
        const pp = this.telemetry.telemetry,
          op = this.telemetry.hiddenRanges;
        var gp, Zp;
        this.videoGapRanges = tp(pp.frames, this.data.videoSegments, op), null !== this.activity && (gp = this.activity.hidden, Zp = op, gp.length === Zp.length && gp.every(((pp, op) => pp.startMs === Zp[op].startMs && pp.endMs === Zp[op].endMs))) || (this.activity = {
          hidden: op,
          tl: oo(this.data.domEvents, this.domClock, op)
        }), this.inactiveRangeList = function(pp, op, gp, Zp) {
          const Tp = [...op];
          if (pp.length > 0) {
            let op = gp.startMs;
            for (const zp of [...pp, {
                startMs: gp.endMs,
                endMs: gp.endMs
              }]) {
              const pp = zp.startMs - 1e3;
              pp - op >= Zp && Tp.push({
                startMs: op,
                endMs: pp
              }), op = Math.max(op, zp.endMs)
            }
          }
          return mp(Tp).filter((pp => pp.endMs - pp.startMs >= Zp))
        }(this.activity.tl, op, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(pp) {
          const {
            timeline: op
          } = pp;
          return [...go(pp.domEvents, pp.domClock), ...pp.telemetry.events.filter((pp => {
            let {
              event: op
            } = pp;
            return "contextLost" === op
          })).map((pp => {
            let {
              atMs: op
            } = pp;
            return {
              kind: "graphicsCrash",
              atMs: op
            }
          })), ...pp.hidden.map((pp => ({
            kind: "hidden",
            atMs: pp.startMs,
            endMs: pp.endMs
          }))), ...pp.extraMarkers].filter((pp => pp.atMs >= op.startMs && pp.atMs <= op.endMs && (op.contains(pp.atMs) || op.contains(pp.atMs - 1)))).sort(((pp, op) => pp.atMs - op.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: pp,
          extraMarkers: this.data.markers,
          hidden: op,
          timeline: this.timeline
        })
      }
    }

    function qo(pp) {
      return op => pp >= op.startMs && pp < op.endMs
    }
    class Co {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (pp, op, gp) => {
            let {
              replayer: Zp
            } = gp;
            this.record(pp), op && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(Zp)
            })))
          }
        }
      }
      settle(pp) {
        const op = pp.iframe.contentDocument;
        if (null === op || void 0 === op || !op.documentElement.classList.contains("rrweb-paused")) return;
        const gp = pp.getMetaData().startTime + pp.getCurrentTime();
        ! function(pp, op, gp, Zp) {
          for (const Tp of pp) {
            const pp = Tp.effect,
              zp = gp.get(op.getId(pp.target)),
              Op = void 0 === zp ? 1 / 0 : Zp - zp,
              Dp = Math.min(Math.max(Op, Number(Tp.currentTime)), Number(pp.getComputedTiming().endTime));
            Number.isFinite(Dp) && (Tp.currentTime = Dp)
          }
        }(op.getAnimations(), pp.getMirror(), this.addedAt, gp)
      }
      record(pp) {
        if (pp.type === Xp.c.FullSnapshot) this.addedAt.clear();
        else if (pp.type === Xp.c.IncrementalSnapshot && pp.data.source === Xp.g.Mutation) {
          for (const {
              id: op
            }
            of pp.data.removes) this.addedAt.delete(op);
          for (const {
              node: op
            }
            of pp.data.adds) this.addedAt.set(op.id, pp.timestamp)
        }
      }
    }
    const io = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      Uo = new Set(["srcset", "imagesrcset"]),
      ro = new Set(["to", "from", "by", "values"]),
      Vo = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      vo = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      So = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      Ro = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      Fo = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      Ao = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      yo = /^data:image\/(?!svg)/i,
      so = "about:invalid";

    function Jo(pp, op) {
      let {
        hosts: gp
      } = op, Zp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Tp = pp.trim();
      if (/[\\\u0000-\u001f]/.test(Tp)) return !1;
      if (!Ao.test(Tp)) return !0;
      let zp;
      try {
        zp = new URL(Tp.startsWith("//") ? `https:${Tp}` : Tp)
      } catch {
        return !1
      }
      return "data:" === zp.protocol ? Zp ? "text/css" !== Tp.slice(5).split(/[,;]/)[0].trim().toLowerCase() : yo.test(Tp) : "blob:" === zp.protocol || ("http:" === zp.protocol || "https:" === zp.protocol) && gp.some((pp => zp.hostname === pp || zp.hostname.endsWith(`.${pp}`)))
    }

    function Lo(pp, op) {
      return pp.replace(vo, (function(pp) {
        for (var gp = arguments.length, Zp = new Array(gp > 1 ? gp - 1 : 0), Tp = 1; Tp < gp; Tp++) Zp[Tp - 1] = arguments[Tp];
        if (Jo(Zp.slice(0, 7).find((pp => "string" === typeof pp)), op, !0)) return pp;
        const zp = pp.slice(0, 4).toLowerCase();
        return "url(" === zp ? `url("${so}")` : "@imp" === zp ? `@import "${so}"` : `"${so}"`
      }))
    }

    function ko(pp) {
      return Fo.test(pp.replace(vo, '""'))
    }

    function Mo(pp) {
      let op = "between";
      for (let gp = 0; gp < pp.length; gp++) {
        const Zp = pp[gp];
        if ("/" === Zp && "*" === pp[gp + 1]) {
          if (gp = pp.indexOf("*/", gp + 2), -1 === gp) return "open";
          gp++, op = "between"
        } else if ('"' === Zp || "'" === Zp) {
          for (gp++; gp < pp.length && pp[gp] !== Zp && !/[\n\r\f]/.test(pp[gp]); gp++) "\\" === pp[gp] && gp++;
          if (gp >= pp.length) return "open";
          op = "token"
        } else "\\" === Zp ? (gp++, op = "token") : ";" === Zp || "{" === Zp || "}" === Zp ? op = "between" : /\s/.test(Zp) || (op = "token")
      }
      return op
    }

    function no(pp, op) {
      const gp = Lo(pp, op);
      if (ko(gp) || "open" === Mo(gp)) return "";
      if (!gp.includes("\\")) return gp;
      const Zp = function(pp) {
        return pp.replace(Ro, ((pp, op, gp) => void 0 !== op ? String.fromCodePoint(Math.min(parseInt(op, 16), 1114111)) : null !== gp && void 0 !== gp ? gp : ""))
      }(gp);
      return Lo(Zp, op) !== Zp || ko(Zp) ? "" : gp
    }

    function Xo(pp, op) {
      const gp = So.test(pp) ? no(pp, op) : pp;
      return gp.split("/* rr_split */").every((pp => "between" === Mo(pp))) ? gp : ""
    }

    function mo(pp, op, gp) {
      if ("string" === typeof op) {
        const Zp = pp.toLowerCase();
        if (Vo.has(Zp)) return null;
        if (Uo.has(Zp)) return function(pp, op) {
          return pp.split(",").every((pp => {
            const gp = pp.trim().split(/\s+/)[0];
            return void 0 === gp || "" === gp || Jo(gp, op)
          }))
        }(op, gp) ? op : null;
        if (ro.has(Zp)) {
          return op.split(";").every((pp => Jo(pp, gp))) ? mo("", op, gp) : null
        }
        return io.has(Zp) ? Jo(op, gp) ? op : null : "_csstext" === Zp ? Xo(op, gp) : So.test(op) ? no(op, gp) : op
      }
      if (Array.isArray(op)) return op.map((pp => mo("", pp, gp)));
      if (null !== op && "object" === typeof op) {
        const Zp = "style" === pp.toLowerCase(),
          Tp = {};
        for (const [pp, Op] of Object.entries(op)) Tp[pp] = mo(Zp ? "" : pp, Op, gp);
        const {
          id: zp
        } = Tp;
        if ("number" === typeof zp && gp.styleTextIds.has(zp))
          for (const pp of ["textContent", "value"]) {
            const op = Tp[pp];
            "string" === typeof op && (Tp[pp] = Xo(op, gp))
          }
        return Tp
      }
      return op
    }

    function Wo(pp, op) {
      const gp = (pp, Zp) => {
        if (null === pp || "object" !== typeof pp) return;
        const Tp = pp;
        if (op(Tp, Zp), Array.isArray(Tp.childNodes))
          for (const op of Tp.childNodes) gp(op, Tp.id)
      };
      for (const Zp of pp) {
        const pp = Zp.data;
        if (Zp.type === Xp.c.FullSnapshot) gp(null === pp || void 0 === pp ? void 0 : pp.node, null);
        else if (Zp.type === Xp.c.IncrementalSnapshot && Array.isArray(null === pp || void 0 === pp ? void 0 : pp.adds))
          for (const op of pp.adds) gp(null === op || void 0 === op ? void 0 : op.node, null === op || void 0 === op ? void 0 : op.parentId)
      }
    }

    function co(pp) {
      const op = new Set,
        gp = [];
      Wo(pp, ((pp, Zp) => {
        let {
          id: Tp,
          tagName: zp
        } = pp;
        "number" === typeof Tp && ("string" === typeof zp && "style" === zp.toLowerCase() && op.add(Tp), gp.push({
          id: Tp,
          parentId: Zp
        }))
      }));
      const Zp = new Set;
      for (const {
          id: Tp,
          parentId: zp
        }
        of gp) "number" === typeof zp && op.has(zp) && Zp.add(Tp);
      return Zp
    }
    const Go = {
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
      wo = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      Po = "(min-width: 0px)",
      Ho = "(not (min-width: 0px))",
      uo = /@media\b[^{;]*/gi,
      Yo = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      xo = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      Qo = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function Eo(pp) {
      const op = pp.attributes,
        gp = null === op || void 0 === op ? void 0 : op.rel,
        Zp = null === op || void 0 === op ? void 0 : op.href;
      return "link" === pp.tagName && "string" === typeof gp && gp.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof Zp ? Zp : null
    }

    function ho(pp) {
      const op = new Map;
      Wo(pp, (pp => {
        const gp = Eo(pp);
        null !== gp && op.set(pp.id, gp)
      }));
      const gp = new Map;
      for (const Tp of pp) {
        const pp = Tp.data;
        if (Tp.type === Xp.c.IncrementalSnapshot && (null === pp || void 0 === pp ? void 0 : pp.source) === Xp.g.Mutation)
          for (const Tp of null !== (Zp = pp.attributes) && void 0 !== Zp ? Zp : []) {
            var Zp;
            const pp = Tp.attributes._cssText,
              zp = op.get(Tp.id);
            "string" !== typeof pp || void 0 === zp || gp.has(zp) || gp.set(zp, pp)
          }
      }
      return gp
    }

    function to(pp, op, gp) {
      var Zp;
      if ("string" === typeof pp) {
        if (!op) return pp;
        const Zp = function(pp) {
          return pp.replace(xo, "$1-webkit-mask-clip: $3; $2")
        }(pp);
        return null === gp.pointer ? Zp : function(pp, op) {
          return pp.replace(uo, (pp => pp.replace(Yo, ((pp, gp, Zp) => {
            const Tp = gp.toLowerCase(),
              zp = Go[op][Tp];
            if (void 0 === Zp) return "none" === zp ? Ho : Po;
            const Op = Zp.toLowerCase();
            return wo[Tp].includes(Op) ? Op === zp ? Po : Ho : pp
          }))))
        }(Zp, gp.pointer)
      }
      if (Array.isArray(pp)) {
        let op = !1;
        const Zp = pp.map((pp => {
          const Zp = to(pp, !1, gp);
          return op ||= Zp !== pp, Zp
        }));
        return op ? Zp : pp
      }
      if (null === pp || "object" !== typeof pp) return pp;
      const Tp = function(pp, op) {
          const gp = pp.attributes,
            Zp = Eo(pp),
            Tp = null !== Zp && void 0 === (null === gp || void 0 === gp ? void 0 : gp._cssText) ? op.sheets.get(Zp) : void 0;
          return void 0 === Tp ? pp : {
            ...pp,
            attributes: {
              ...gp,
              _cssText: Tp
            }
          }
        }(pp, gp),
        {
          id: zp
        } = Tp,
        Op = "number" === typeof zp && gp.styleTextIds.has(zp);
      let Dp = null;
      for (const [ap, Bp] of Object.entries(Tp)) {
        const pp = to(Bp, Qo.has(ap) || Op && ("textContent" === ap || "value" === ap), gp);
        pp !== Bp && (Dp ??= {
          ...Tp
        }, Dp[ap] = pp)
      }
      return null !== (Zp = Dp) && void 0 !== Zp ? Zp : Tp
    }
    const eo = "brv-styles",
      fo = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      Ko = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${fo.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class No {
      static create(pp, op, gp, Zp, Tp, zp, Op, Dp) {
        if (!op.some((pp => pp.type === Xp.c.FullSnapshot))) return null;
        const ap = function(pp, op) {
          const gp = {
            sheets: ho(pp),
            styleTextIds: co(pp),
            pointer: op
          };
          return pp.map((pp => {
            if (pp.type !== Xp.c.FullSnapshot && pp.type !== Xp.c.IncrementalSnapshot) return pp;
            const op = to(pp.data, !1, gp);
            return op === pp.data ? pp : {
              ...pp,
              data: op
            }
          }))
        }(function(pp, op) {
          const gp = {
            hosts: op,
            styleTextIds: co(pp)
          };
          return pp.map((pp => pp.type === Xp.c.Meta ? pp : {
            ...pp,
            data: mo("data", pp.data, gp)
          }))
        }(op, zp), gp);
        return new No(pp, ap, Zp, Tp, Op, Dp)
      }
      constructor(pp, op, gp, Zp, Tp, zp) {
        var Op, Dp, ap, Bp;
        this.domClock = gp, this.canvasSelectors = Zp, this.videoLayer = Tp, this.replayer = void 0, this.pausedAnimations = new Co, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (Op = null === (Dp = op[0]) || void 0 === Dp ? void 0 : Dp.timestamp) && void 0 !== Op ? Op : 0, this.lastDomMs = null !== (ap = null === (Bp = op.at(-1)) || void 0 === Bp ? void 0 : Bp.timestamp) && void 0 !== ap ? ap : 0, this.replayer = new Xp.j(op, {
          root: pp,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: fo
        }), this.replayer.on("resize", (pp => {
          const {
            width: op,
            height: gp
          } = pp;
          zp({
            width: op,
            height: gp
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(pp, op) {
        const gp = this.domOffsetAt(pp);
        op ? this.replayer.play(gp) : this.replayer.pause(gp), this.lastDomCheckMs = performance.now()
      }
      update(pp, op, gp) {
        gp - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = gp, this.placeVideoOverCanvas()), op && gp - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = gp, this.checkDrift(pp))
      }
      setSpeed(pp) {
        this.replayer.setConfig({
          speed: pp
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(pp) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(pp)) - this.firstDomMs)
      }
      checkDrift(pp) {
        const op = this.domOffsetAt(pp);
        op >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - op) > 400 && this.replayer.play(op)
      }
      placeVideoOverCanvas() {
        const pp = this.replayer.iframe.contentDocument,
          op = null === pp ? null : function(pp, op) {
            for (const gp of op) {
              const op = pp.querySelector(gp);
              if (null !== op) return op
            }
            return null
          }(pp, this.canvasSelectors),
          gp = this.videoLayer.element;
        null !== op ? (gp.previousSibling !== op && op.after(gp), gp.style.display = "", gp.style.left = `${op.offsetLeft}px`, gp.style.top = `${op.offsetTop}px`, gp.style.width = `${op.offsetWidth}px`, gp.style.height = `${op.offsetHeight}px`) : gp.style.display = "none"
      }
    }
    const pg = {
      width: 1280,
      height: 720
    };
    class og {
      constructor(pp, op) {
        this.root = pp, this.onViewportChanged = op, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", pp.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(pp)
      }
      setViewport(pp) {
        var op;
        null === pp || pp.width <= 0 || pp.height <= 0 || pp.width === (null === (op = this.viewport) || void 0 === op ? void 0 : op.width) && pp.height === this.viewport.height || (this.viewport = pp, this.element.style.width = `${pp.width}px`, this.element.style.height = `${pp.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var pp;
        const op = null !== (pp = this.viewport) && void 0 !== pp ? pp : pg,
          gp = this.root.getBoundingClientRect(),
          Zp = Math.min(gp.width / op.width, gp.height / op.height),
          Tp = (gp.width - op.width * Zp) / 2,
          zp = (gp.height - op.height * Zp) / 2;
        this.element.style.transform = `translate(${Tp}px, ${zp}px) scale(${Zp})`
      }
    }
    class gg {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Zo;
        this.urls = void 0, this.urls = new zo(pp, "video URLs", op, gp)
      }
      reset(pp) {
        this.urls.reset(pp.flatMap((pp => {
          var op;
          return null !== (op = function(pp) {
            return "url" in pp ? null === pp.url ? null : {
              sequence: pp.sequence,
              url: pp.url
            } : void 0 === pp.partUrls ? null : {
              sequence: pp.sequence,
              partUrls: pp.partUrls
            }
          }(pp)) && void 0 !== op ? op : []
        })))
      }
      get(pp) {
        return this.urls.get(pp)
      }
      update(pp, op, gp) {
        this.urls.request(function(pp, op, gp, Zp) {
          return pp.filter((pp => pp.endMs > op && pp.startMs < op + gp && Zp(pp.sequence))).map((pp => pp.sequence))
        }(pp, op, 12e4 * Math.max(1, gp), (pp => this.urls.needs(pp))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function Zg(pp, op, gp) {
      const Zp = [];
      let Tp = pp.length,
        zp = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, pp.length)
      }, (() => (async () => {
        for (; zp < Tp;) {
          const Dp = zp++;
          try {
            Zp[Dp] = await op(pp[Dp], gp)
          } catch (Op) {
            if (gp.aborted) throw Op;
            console.warn(`Replay video part ${Dp} failed to load; playing the parts before it.`, Op), Tp = Math.min(Tp, Dp)
          }
        }
      })()))), Zp.slice(0, Tp)
    }

    function Tg(pp) {
      const op = [];
      let gp = 0;
      for (const Ip of pp) op.push(gp), gp += Ip.byteLength;
      let Zp = 0;
      const Tp = gp => {
          for (; op[Zp] > gp;) Zp--;
          for (; Zp + 1 < op.length && op[Zp + 1] <= gp;) Zp++;
          return pp[Zp][gp - op[Zp]]
        },
        zp = pp => Tp(pp) * 2 ** 24 + 65536 * Tp(pp + 1) + 256 * Tp(pp + 2) + Tp(pp + 3);
      let Op = 0,
        Dp = !1,
        ap = !1,
        Bp = 0;
      for (; Op + 8 <= gp;) {
        const pp = String.fromCharCode(Tp(Op + 4), Tp(Op + 5), Tp(Op + 6), Tp(Op + 7));
        let op = zp(Op);
        if (1 === op) {
          if (Op + 16 > gp) break;
          op = zp(Op + 8) * 2 ** 32 + zp(Op + 12)
        } else 0 === op && (op = gp - Op);
        if (op < 8 || Op + op > gp) break;
        Op += op, "moov" === pp ? Dp = !0 : "moof" === pp ? ap = !0 : "mdat" === pp && ap ? (ap = !1, Bp = Op) : !ap && Bp > 0 && (Bp = Op)
      }
      return Dp && Bp > 0 ? Bp : null
    }
    async function zg(pp, op) {
      const gp = await fetch(pp, {
        signal: op
      });
      if (!gp.ok) throw new Error(`HTTP ${gp.status}`);
      return gp.arrayBuffer()
    }
    class Og {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zg,
          op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = pp, this.capacity = op, this.blobs = new Map
      }
      get(pp, op) {
        const gp = Dg(pp, op),
          Zp = this.blobs.get(gp);
        return void 0 === Zp ? null : (this.remember(gp, Zp), Zp)
      }
      async load(pp, op, gp) {
        const Zp = await Zg(op, this.fetchPart, gp),
          Tp = function(pp) {
            const op = pp.map((pp => new Uint8Array(pp))),
              gp = Tg(op);
            return null === gp ? null : new Blob(function(pp, op) {
              const gp = [];
              let Zp = op;
              for (const Tp of pp) {
                if (Zp <= 0) break;
                gp.push(Tp.byteLength <= Zp ? Tp : Tp.subarray(0, Zp)), Zp -= Tp.byteLength
              }
              return gp
            }(op, gp), {
              type: "video/mp4"
            })
          }(Zp);
        return null !== Tp && Zp.length === op.length && this.remember(Dg(pp, op.length), Tp), Tp
      }
      remember(pp, op) {
        this.blobs.delete(pp), this.blobs.set(pp, op), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function Dg(pp, op) {
      return `${pp}/${op}`
    }

    function ag(pp) {
      const op = function(pp) {
        return pp.map(((op, gp) => {
          const Zp = pp[gp + 1];
          return void 0 === Zp ? op.endMs : Math.min(op.endMs, Zp.startMs)
        }))
      }(pp);
      return pp.map(((pp, gp) => ({
        ...pp,
        endMs: op[gp]
      }))).filter((pp => pp.endMs > pp.startMs))
    }

    function Bg(pp, op) {
      let gp = 0,
        Zp = pp.length - 1;
      for (; gp <= Zp;) {
        const Tp = gp + Zp >> 1,
          zp = pp[Tp];
        if (op < zp.startMs) Zp = Tp - 1;
        else {
          if (!(op >= zp.endMs)) return zp;
          gp = Tp + 1
        }
      }
      return null
    }

    function Ig(pp, op) {
      return (op - pp.startMs) / 1e3
    }

    function lg(pp) {
      return Math.max(.4, .1 * pp)
    }

    function bg(pp) {
      return Math.max(.0625, Math.min(16, pp))
    }
    class jg {
      constructor(pp, op, gp, Zp, Tp, zp, Op) {
        this.still = op, this.clock = gp, this.frameDurationS = Zp, this.wallNowMs = Tp, this.onLoadFailed = Op, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new Og, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = ag(pp), this.segmentUrls = new gg(zp), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(pp) {
        var op, gp;
        const Zp = null !== (op = null !== (gp = Bg(this.segments, pp)) && void 0 !== gp ? gp : this.segments.find((op => op.startMs > pp))) && void 0 !== op ? op : this.segments.at(-1);
        return void 0 === Zp ? null : {
          width: Zp.width,
          height: Zp.height
        }
      }
      failedAt(pp) {
        const op = Bg(this.segments, pp);
        return null !== op && this.failed.has(op.sequence)
      }
      replaceSegments(pp, op) {
        for (const gp of this.slots.values()) this.release(gp);
        this.slots.clear(), this.failed.clear(), this.segments = ag(pp), this.segmentUrls.reset(this.segments), this.still = op
      }
      update(pp) {
        var op, gp;
        this.segmentUrls.update(this.segments, pp, this.clock.speed);
        const Zp = Bg(this.segments, pp),
          Tp = function(pp, op) {
            const gp = pp.find((pp => pp.startMs > op));
            return void 0 === gp ? null : gp.startMs - op <= ("parts" in gp ? 15e3 : 8e3) ? gp : null
          }(this.segments, pp);
        this.evictExcept([Zp, Tp, null !== (op = null === (gp = this.shown) || void 0 === gp ? void 0 : gp.segment) && void 0 !== op ? op : null]), null !== Tp && this.getSlot(Tp), this.showStill(null === Zp ? function(pp, op, gp) {
          if (null === op) return null;
          const Zp = pp.at(-1);
          return void 0 === Zp ? gp >= op.atMs - 1e4 ? op : null : gp >= Zp.endMs && Math.abs(op.atMs - Zp.endMs) <= 1e4 ? op : null
        }(this.segments, this.still, pp) : null);
        const zp = null === Zp ? null : this.getSlot(Zp);
        if (null !== zp) {
          this.sync(zp, Ig(zp.segment, pp)), zp.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !zp.video.seeking && this.show(zp);
          for (const pp of this.slots.values()) pp === zp || pp.video.paused || pp.video.pause()
        } else {
          null === Zp && this.show(null);
          for (const pp of this.slots.values()) pp.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: pp,
          sumAbsDriftMs: op,
          maxAbsDriftMs: gp,
          withinOneFrame: Zp,
          seeks: Tp
        } = this.stats;
        return {
          frames: pp,
          meanAbsDriftMs: 0 === pp ? 0 : op / pp,
          maxAbsDriftMs: gp,
          withinOneFrame: 0 === pp ? 1 : Zp / pp,
          seeks: Tp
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
        for (const pp of this.slots.values()) this.release(pp);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(pp, op) {
        const {
          video: gp
        } = pp;
        if (gp.seeking) return;
        const {
          playing: Zp,
          speed: Tp
        } = this.clock, zp = Zp && Tp < 16, Op = function(pp) {
          let {
            targetS: op,
            currentS: gp,
            playing: Zp,
            speed: Tp,
            frameDurationS: zp
          } = pp;
          const Op = gp - op;
          if (!Zp) return Math.abs(Op) > zp / 2 ? {
            kind: "seek",
            mediaTimeS: op
          } : {
            kind: "none"
          };
          if (Math.abs(Op) > lg(Tp)) return {
            kind: "seek",
            mediaTimeS: op
          };
          if (Math.abs(Op) < zp / 4) return {
            kind: "rate",
            playbackRate: bg(Tp)
          };
          const Dp = Tp - Op / .5;
          return {
            kind: "rate",
            playbackRate: bg(Math.max(.5 * Tp, Math.min(1.5 * Tp, Dp)))
          }
        }({
          targetS: op,
          currentS: gp.currentTime,
          playing: zp,
          speed: Tp,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === Op.kind) {
          const op = this.seekLatencyS * Tp,
            Dp = Zp ? zp ? Math.min(op, lg(Tp) / 2) : op : 0;
          pp.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, zp && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), gp.currentTime = Math.max(0, Op.mediaTimeS + Dp)
        } else "rate" === Op.kind && Math.abs(gp.playbackRate - Op.playbackRate) > .001 && (gp.playbackRate = Op.playbackRate);
        zp && gp.paused && gp.currentTime < gp.duration ? (gp.playbackRate = bg(Tp), gp.play().catch((pp => {
          console.warn("Replay video refused to play.", pp)
        }))) : zp || gp.paused || gp.pause()
      }
      getSlot(pp) {
        const op = this.slots.get(pp.sequence);
        if (void 0 !== op) return op;
        const gp = "parts" in pp ? this.blobs.get(pp.sequence, pp.parts) : null,
          Zp = null === gp ? this.segmentUrls.get(pp.sequence) : null;
        if ("pending" === Zp) return null;
        if ("failed" === Zp) return this.failed.has(pp.sequence) || (console.error(`Replay video segment ${pp.sequence} has no URLs to load.`), this.markFailed(pp)), null;
        const Tp = document.createElement("video");
        Tp.className = "brv-video", Tp.muted = !0, Tp.playsInline = !0, Tp.preload = "auto", Tp.disablePictureInPicture = !0;
        const zp = {
          segment: pp,
          video: Tp,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== gp ? this.playBlob(zp, gp) : null !== Zp && ("url" in Zp ? Tp.src = Zp.url : this.loadParts(zp, Zp.partUrls)), Tp.addEventListener("seeked", (() => {
          if (null !== zp.seekStartedWallMs) {
            const pp = (this.wallNowMs() - zp.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, pp), zp.seekStartedWallMs = null
          }
        })), Tp.addEventListener("loadeddata", (() => {
          this.slots.get(pp.sequence) === zp && this.failed.delete(pp.sequence)
        })), Tp.addEventListener("error", (() => {
          this.slots.get(pp.sequence) === zp && (console.error(`Replay video segment ${pp.sequence} failed to load.`, Tp.error), this.markFailed(pp))
        })), this.watchFrames(zp), this.element.appendChild(Tp), this.slots.set(pp.sequence, zp), zp
      }
      loadParts(pp, op) {
        this.blobs.load(pp.segment.sequence, op, pp.abort.signal).then((op => {
          if (this.slots.get(pp.segment.sequence) === pp) return null === op ? (console.error(`Replay video segment ${pp.segment.sequence} has no playable parts.`), void this.markFailed(pp.segment)) : void this.playBlob(pp, op)
        }), (op => {
          this.slots.get(pp.segment.sequence) === pp && (console.error(`Replay video segment ${pp.segment.sequence} failed to load.`, op), this.markFailed(pp.segment))
        }))
      }
      playBlob(pp, op) {
        pp.objectUrl = URL.createObjectURL(op), pp.video.src = pp.objectUrl
      }
      markFailed(pp) {
        this.failed.add(pp.sequence), this.onLoadFailed()
      }
      showStill(pp) {
        const op = null !== pp && pp.url !== this.failedStillUrl ? pp : null;
        null !== op && this.stillImage.getAttribute("src") !== op.url && (this.stillImage.src = op.url);
        const gp = null !== op && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        gp !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", gp), this.stillShown = gp)
      }
      show(pp) {
        var op;
        this.shown !== pp && (null === (op = this.shown) || void 0 === op || op.video.classList.remove("brv-video-shown"), null === pp || void 0 === pp || pp.video.classList.add("brv-video-shown"), this.shown = pp)
      }
      evictExcept(pp) {
        for (const [op, gp] of this.slots) pp.includes(gp.segment) || (this.release(gp), this.slots.delete(op))
      }
      release(pp) {
        this.shown === pp && (this.shown = null), pp.abort.abort(), pp.video.pause(), pp.video.removeAttribute("src"), pp.video.load(), pp.video.remove(), null !== pp.objectUrl && URL.revokeObjectURL(pp.objectUrl)
      }
      watchFrames(pp) {
        const {
          video: op
        } = pp;
        if ("function" !== typeof op.requestVideoFrameCallback) return;
        const gp = (Zp, Tp) => {
          if (!this.slots.has(pp.segment.sequence)) return;
          const zp = op.ownerDocument.defaultView,
            Op = null === zp ? 0 : zp.performance.timeOrigin - performance.timeOrigin,
            Dp = Ig(pp.segment, this.clock.timeAtWall(Tp.expectedDisplayTime + Op)),
            ap = this.lastPresented,
            Bp = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== ap && ap.slot === pp && Bp && this.clock.playing && Tp.mediaTime > ap.mediaTimeS) {
            const pp = Math.abs(function(pp, op, gp) {
              return gp < pp ? 1e3 * (gp - pp) : 1e3 * Math.max(0, gp - op)
            }(ap.mediaTimeS, Tp.mediaTime, ap.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += pp, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, pp), pp <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: pp,
            mediaTimeS: Tp.mediaTime,
            clockMediaTimeS: Dp
          }, op.requestVideoFrameCallback(gp)
        };
        op.requestVideoFrameCallback(gp)
      }
    }
    const qg = 1 / 30,
      Cg = ["#noa-canvas", "#noa-container"];
    class ig {
      constructor(pp, op) {
        var gp, Zp, Tp, zp, Op, Dp, ap, Bp;
        let Ip = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.Ll = () => {
          this.frame = requestAnimationFrame(this.Ll);
          const pp = performance.now();
          this.applySkips();
          const op = this.clock.timeMs();
          this.annotations.update(op, this.clock.speed), this.videoLayer.update(op), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(op)) : this.domLayer.update(op, this.clock.playing, pp);
          const gp = this.getState();
          (null === this.lastState || function(pp, op) {
            return Object.keys(pp).some((gp => "positionMs" === gp ? Math.floor(pp.positionMs / 1e3) !== Math.floor(op.positionMs / 1e3) : pp[gp] !== op[gp]))
          }(gp, this.lastState)) && this.emitState(gp)
        };
        const lp = () => performance.now();
        this.lowFps = null !== (gp = Ip.lowFps) && void 0 !== gp ? gp : 25;
        const bp = new Hp(op.domEvents);
        this.timeline = new Wp(op.windows.length > 0 ? op.windows : [Gp(op, bp)]), this.chapters = [...op.chapters].sort(((pp, op) => pp.startMs - op.startMs)), this.annotations = new jo(op, bp, this.timeline, {
          inactivityThresholdMs: null !== (Zp = Ip.inactivityThresholdMs) && void 0 !== Zp ? Zp : 1e4,
          loadTelemetryChunk: null !== (Tp = Ip.loadTelemetryChunk) && void 0 !== Tp ? Tp : null,
          telemetryUrls: null !== (zp = Ip.telemetryUrls) && void 0 !== zp ? zp : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new To(null !== (Op = Ip.refreshUrls) && void 0 !== Op ? Op : null, (pp => {
          this.videoLayer.replaceSegments(cp(pp.videoSegments), pp.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(pp.telemetryChunks)
        })), this.clock = new wp(this.timeline.startMs, lp), this.stage = new og(pp, (() => {
          var pp;
          null === (pp = this.domLayer) || void 0 === pp || pp.invalidateCanvasRect()
        })), this.videoLayer = new jg(cp(op.videoSegments), op.still, this.clock, qg, lp, null !== (Dp = Ip.segmentUrls) && void 0 !== Dp ? Dp : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = No.create(this.stage.element, op.domEvents, op.recordedPointer, bp, null !== (ap = Ip.canvasSelectors) && void 0 !== ap ? ap : Cg, null !== (Bp = Ip.resourceHosts) && void 0 !== Bp ? Bp : [], this.videoLayer, (pp => {
          this.stage.setViewport(pp)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.Ll()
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
      subscribe(pp) {
        return this.listeners.add(pp), pp(this.getState()), () => {
          this.listeners.delete(pp)
        }
      }
      getState() {
        const pp = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(pp),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(pp),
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
      seekToPosition(pp) {
        this.seekToTime(this.timeline.toTime(pp))
      }
      seekBy(pp) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + pp)
      }
      stepFrame(pp) {
        this.clock.pause(), this.seekBy(pp * qg * 1e3)
      }
      setSpeed(pp) {
        var op;
        this.clock.setSpeed(pp), null === (op = this.domLayer) || void 0 === op || op.setSpeed(pp), this.emit()
      }
      setSkipInactive(pp) {
        this.skipInactive = pp, this.emit()
      }
      goToChapter(pp) {
        const op = this.clock.timeMs(),
          gp = 1 === pp ? this.chapters.find((pp => pp.startMs > op + 500)) : this.chapters.findLast((pp => pp.startMs < op - 2e3));
        void 0 !== gp && this.seekToTime(gp.startMs)
      }
      destroy() {
        var pp;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (pp = this.domLayer) || void 0 === pp || pp.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(pp) {
        return this.annotations.isHiddenAt(pp) ? "tabHidden" : this.videoLayer.failedAt(pp) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(pp) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var pp;
        if (!this.clock.playing) return;
        const op = this.clock.timeMs(),
          gp = this.timeline.nextPlayableTime(op);
        if (null === gp) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const Zp = this.skipInactive ? this.annotations.inactiveRanges.find((pp => gp >= pp.startMs && gp < pp.endMs - 500)) : void 0,
          Tp = null !== (pp = null === Zp || void 0 === Zp ? void 0 : Zp.endMs) && void 0 !== pp ? pp : gp;
        Tp !== op && this.seekToTime(Tp)
      }
      seekToTime(pp) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, pp))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var pp;
        null === (pp = this.domLayer) || void 0 === pp || pp.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(pp) {
        this.lastState = pp;
        for (const op of this.listeners) op(pp)
      }
    }
    const Ug = 2500,
      rg = 5;

    function dg(pp) {
      let {
        label: op,
        held: gp,
        wide: Zp = !1
      } = pp;
      return (0, ip.jsx)("span", {
        className: `brv-key${gp?" brv-key-held":""}${Zp?" brv-key-wide":""}`,
        children: op
      })
    }
    const Vg = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function vg(pp) {
      const [op, gp] = (0, Zp.useState)({
        bits: 0,
        presses: []
      });
      return (0, Zp.useEffect)((() => {
        let op = 0,
          Zp = "";
        const Tp = () => {
          op = requestAnimationFrame(Tp);
          const zp = pp.timeline.toTime(pp.getPositionMs()),
            {
              actions: Op,
              keys: Dp
            } = pp.input,
            bp = function(pp, op) {
              const gp = Bp(pp, op);
              return gp < 0 ? 0 : pp[gp].bits
            }(Op, zp),
            jp = function(pp, op, gp, Zp) {
              const Tp = Math.floor(op / gp) * gp,
                zp = new Map;
              for (let Op = Bp(pp, Tp + gp); Op >= 0 && pp[Op].atMs >= Tp; Op--) {
                const op = pp[Op];
                if (!op.down || !op.inPlay || op.atMs === Tp + gp) continue;
                const Zp = {
                    code: op.code,
                    unbound: ap(op)
                  },
                  Dp = Ip(Zp),
                  Bp = zp.get(Dp);
                void 0 === Bp ? zp.set(Dp, {
                  key: Zp,
                  presses: 1
                }) : Bp.presses++
              }
              return [...zp].sort(((pp, op) => lp([pp[0], pp[1].presses], [op[0], op[1].presses]))).slice(0, Zp).map((pp => {
                let [, {
                  key: op
                }] = pp;
                return op
              }))
            }(Dp, zp, Ug, rg),
            qp = `${bp};${jp.map((pp=>Ip(pp))).join(",")}`;
          qp !== Zp && (Zp = qp, gp({
            bits: bp,
            presses: jp
          }))
        };
        return Tp(), () => {
          cancelAnimationFrame(op)
        }
      }), [pp]), op
    }

    function Sg(pp) {
      let {
        controller: op,
        labels: gp
      } = pp;
      const {
        bits: Zp,
        presses: Tp
      } = vg(op), zp = pp => function(pp, op) {
        return 0 !== (pp & 1 << Op.indexOf(op))
      }(Zp, pp);
      return (0, ip.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, ip.jsx)("div", {
          className: "brv-input-slot",
          children: Tp.map((pp => {
            const op = jp(pp.code);
            return (0, ip.jsx)("span", {
              className: pp.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: pp.unbound ? gp.unboundKey(op) : op
            }, Ip(pp))
          }))
        }), (0, ip.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, ip.jsxs)("div", {
            className: "brv-keys",
            children: [(0, ip.jsx)("div", {
              className: "brv-keys-row",
              children: (0, ip.jsx)(dg, {
                label: "W",
                held: zp("forward")
              })
            }), (0, ip.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, ip.jsx)(dg, {
                label: "A",
                held: zp("left")
              }), (0, ip.jsx)(dg, {
                label: "S",
                held: zp("backward")
              }), (0, ip.jsx)(dg, {
                label: "D",
                held: zp("right")
              })]
            }), (0, ip.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, ip.jsx)(dg, {
                label: "Shift",
                held: zp("sprint")
              }), (0, ip.jsx)(dg, {
                label: "Ctrl",
                held: zp("crouch")
              }), (0, ip.jsx)(dg, {
                label: "Space",
                held: zp("jump"),
                wide: !0
              })]
            })]
          }), (0, ip.jsx)("div", {
            className: "brv-mouse",
            children: Vg.map((pp => {
              let {
                action: op,
                className: gp
              } = pp;
              return (0, ip.jsx)("span", {
                className: `${gp}${zp(op)?" brv-key-held":""}`
              }, op)
            }))
          })]
        })]
      })
    }
    const Rg = {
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
      fps: pp => `${pp} FPS`,
      keys: "Keys",
      unboundKey: pp => `${pp} does nothing here`,
      unboundKeys: pp => `${pp} did nothing`
    };

    function Fg(pp) {
      let {
        path: op
      } = pp;
      return (0, ip.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, ip.jsx)("path", {
          d: op
        })
      })
    }
    const Ag = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function yg(pp) {
      let {
        label: op,
        onClick: gp,
        children: Zp
      } = pp;
      return (0, ip.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: op,
        "aria-label": op,
        onClick: gp,
        children: Zp
      })
    }

    function sg(pp) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === pp ? document.exitFullscreen() : pp.requestFullscreen()).catch((pp => {
        console.warn("Couldn't toggle fullscreen.", pp)
      }))
    }

    function Jg(pp) {
      let {
        data: op,
        className: gp,
        autoPlay: Tp = !1,
        options: zp,
        labels: Op = Rg,
        onController: Dp
      } = pp;
      const ap = (0, Zp.useRef)(null),
        Bp = (0, Zp.useRef)(null),
        Ip = (0, Zp.useRef)(zp);
      Ip.current = zp;
      const lp = (0, Zp.useRef)(Tp);
      lp.current = Tp;
      const bp = (0, Zp.useRef)(Dp);
      bp.current = Dp;
      const [jp, qp] = (0, Zp.useState)(null), [Cp, Up] = (0, Zp.useState)(null), [dp, Vp] = (0, Zp.useState)(!0), vp = () => {
        Vp((pp => !pp))
      };
      (0, Zp.useEffect)((() => {
        var pp;
        ! function(pp) {
          if (null !== pp.getElementById(eo)) return;
          const op = pp.createElement("style");
          op.id = eo, op.textContent = Ko, pp.head.appendChild(op)
        }(document);
        const gp = new ig(ap.current, op, Ip.current),
          Zp = gp.subscribe(Up);
        return qp(gp), null === (pp = bp.current) || void 0 === pp || pp.call(bp, gp), lp.current && gp.play(), Bp.current.focus({
          preventScroll: !0
        }), () => {
          var pp;
          Zp(), gp.destroy(), null === (pp = bp.current) || void 0 === pp || pp.call(bp, null)
        }
      }), [op]);
      const Rp = null !== jp && jp.input.inputRecorded,
        Fp = null === jp || null === Cp ? void 0 : jp.chapters.findLast((pp => jp.timeline.toPosition(pp.startMs) <= Cp.positionMs));
      return (0, ip.jsxs)("div", {
        ref: Bp,
        className: void 0 === gp ? "brv-player" : `brv-player ${gp}`,
        tabIndex: 0,
        onKeyDown: pp => {
          if (pp.target instanceof HTMLSelectElement) return;
          if (" " === pp.key && pp.target !== pp.currentTarget && pp.target instanceof HTMLButtonElement) return;
          const op = function(pp) {
            let {
              key: op,
              shiftKey: gp,
              ctrlKey: Zp,
              metaKey: Tp,
              altKey: zp
            } = pp;
            if (Zp || Tp || zp) return null;
            const Op = Number(op) - 1;
            if (/^[1-9]$/.test(op) && Op < np.length) return {
              type: "setSpeed",
              speed: np[Op]
            };
            switch (op.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: gp ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: gp ? 1e3 : 5e3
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
                  type: "chapter", direction: gp ? -1 : 1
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
          }(pp);
          null !== op && null !== jp && null !== Cp && (pp.preventDefault(), function(pp, op, gp, Zp) {
            switch (op.type) {
              case "togglePlay":
                pp.togglePlay();
                break;
              case "seekBy":
                pp.seekBy(op.deltaMs);
                break;
              case "stepFrame":
                pp.stepFrame(op.direction);
                break;
              case "setSpeed":
                pp.setSpeed(op.speed);
                break;
              case "chapter":
                pp.goToChapter(op.direction);
                break;
              case "toggleSkipInactive":
                pp.setSkipInactive(!gp.skipInactive);
                break;
              case "toggleFullscreen":
                sg(Zp.root);
                break;
              case "toggleKeys":
                Zp.toggleKeys()
            }
          }(jp, op, Cp, {
            root: pp.currentTarget,
            toggleKeys: vp
          }))
        },
        children: [(0, ip.jsxs)("div", {
          ref: ap,
          className: "brv-viewport",
          onClick: () => {
            null === jp || void 0 === jp || jp.togglePlay()
          },
          children: [null !== Cp && null !== Cp.notice && (0, ip.jsx)("div", {
            className: "brv-overlay",
            children: Op[Cp.notice]
          }), null !== jp && dp && Rp && (0, ip.jsx)(Sg, {
            controller: jp,
            labels: Op
          })]
        }), null !== jp && null !== Cp && (0, ip.jsxs)(ip.Fragment, {
          children: [(0, ip.jsx)(Sp, {
            controller: jp,
            frames: jp.frames,
            input: jp.input,
            markers: jp.markers,
            inactiveRanges: jp.inactiveRanges,
            videoGaps: jp.videoGaps,
            labels: Op
          }), jp.chapters.length > 1 && (0, ip.jsx)("div", {
            className: "brv-chapters",
            children: jp.chapters.map((pp => (0, ip.jsxs)("button", {
              type: "button",
              className: pp === Fp ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                jp.seekToPosition(jp.timeline.toPosition(pp.startMs))
              },
              children: [pp.label, " \xb7 ", rp(pp.endMs - pp.startMs)]
            }, pp.startMs)))
          }), (0, ip.jsxs)("div", {
            className: "brv-controls",
            children: [(0, ip.jsx)(yg, {
              label: Cp.playing ? Op.pause : Op.play,
              onClick: () => {
                jp.togglePlay()
              },
              children: (0, ip.jsx)(Fg, {
                path: Cp.playing ? Ag.pause : Ag.play
              })
            }), (0, ip.jsxs)("span", {
              className: "brv-time",
              children: [rp(Cp.positionMs), " / ", rp(Cp.durationMs)]
            }), (0, ip.jsx)("select", {
              className: "brv-speed",
              value: Cp.speed,
              title: `${Op.speed} (1-${np.length})`,
              "aria-label": Op.speed,
              onChange: pp => {
                jp.setSpeed(Number(pp.target.value))
              },
              children: np.map((pp => (0, ip.jsxs)("option", {
                value: pp,
                children: [pp, "x"]
              }, pp)))
            }), (0, ip.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": Cp.skipInactive,
              title: `${Op.skipInactive} (S)`,
              onClick: () => {
                jp.setSkipInactive(!Cp.skipInactive)
              },
              children: [(0, ip.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), Op.skipInactive]
            }), Rp && (0, ip.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": dp,
              title: `${Op.keys} (I)`,
              onClick: vp,
              children: [(0, ip.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), Op.keys]
            }), document.fullscreenEnabled && (0, ip.jsx)(yg, {
              label: Op.fullscreen,
              onClick: () => {
                sg(Bp.current)
              },
              children: (0, ip.jsx)(Fg, {
                path: Ag.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var Lg = gp(7665);
    const kg = ["bloxd.io", window.location.hostname];

    function Mg(pp) {
      let {
        gameAnalyticsId: op,
        recordingId: gp,
        userContext: Tp,
        autoPlay: zp
      } = pp;
      const {
        t: Op
      } = (0, Fp.D)(), [Dp, ap] = (0, Zp.useState)({
        status: "loading"
      }), [Bp, Ip] = (0, Zp.useState)(0), lp = (0, Zp.useMemo)((() => function(pp) {
        return {
          play: pp("studio:replayPlay"),
          pause: pp("studio:replayPause"),
          speed: pp("studio:replaySpeed"),
          skipInactive: pp("studio:replaySkipIdle"),
          fullscreen: pp("studio:replayFullscreen"),
          tabHidden: pp("studio:replayTabHidden"),
          videoFailed: pp("studio:replayVideoFailed"),
          nothingToShow: pp("studio:replayNothingToShow"),
          videoGap: pp("studio:replayVideoGap"),
          error: pp("general:error"),
          graphicsCrash: pp("studio:replayMarkerGraphicsCrash"),
          death: pp("studio:replayMarkerDeath"),
          fps: op => pp("studio:replayFps", {
            fps: op
          }),
          keys: pp("studio:replayKeys"),
          unboundKey: op => pp("studio:replayUnboundKey", {
            key: op
          }),
          unboundKeys: op => pp("studio:replayUnboundKeys", {
            keys: op
          })
        }
      }(Op)), [Op]), bp = (0, Zp.useMemo)((() => ({
        resourceHosts: kg,
        loadTelemetryChunk: Lp.w,
        refreshUrls: async () => (0, Lp.r)(await Lg.d.getReplay(Tp, op, gp)),
        segmentUrls: {
          load: async pp => (await Lg.d.getReplaySegmentUrls(Tp, op, gp, pp, [])).videoSegments,
          maxSequences: Mp.d
        },
        telemetryUrls: {
          load: async pp => (await Lg.d.getReplaySegmentUrls(Tp, op, gp, [], pp)).telemetrySegments,
          maxSequences: Mp.i
        }
      })), [op, gp]);
      return (0, Zp.useEffect)((() => {
        let pp = !1;
        return ap({
          status: "loading"
        }), (0, Lp.y)({
          getReplay: () => Lg.d.getReplay(Tp, op, gp),
          loadDomEvents: Lp.u,
          onPreparing: () => {
            ap({
              status: "preparing"
            })
          },
          wait: pp => new Promise((op => {
            setTimeout(op, pp)
          })),
          isCancelled: () => pp
        }).then((op => {
          if (!pp && null !== op) {
            const pp = (0, Lp.s)(op.replay, op.domEvents, (pp => Op("studio:replayVisit", {
              number: pp
            })));
            ap({
              status: "loaded",
              value: pp
            })
          }
        })).catch((op => {
          console.error("Failed to load studio replay", op), pp || ap({
            status: "error",
            message: (0, Lp.k)(op, Op("studio:replayLoadFailed"))
          })
        })), () => {
          pp = !0
        }
      }), [op, gp, Bp]), "loading" === Dp.status ? (0, ip.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, ip.jsx)(yp.d, {})
      }) : "preparing" === Dp.status ? (0, ip.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, ip.jsx)(yp.d, {}), Op("studio:replayPreparing")]
      }) : "error" === Dp.status ? (0, ip.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [Dp.message, (0, ip.jsx)(sp.Y, {
          onClick: () => {
            Ip((pp => pp + 1))
          },
          children: Op("general:tryAgain")
        })]
      }) : (0, ip.jsx)(Jg, {
        className: "StudioReplayPlayer",
        data: Dp.value,
        labels: lp,
        options: bp,
        autoPlay: zp || Bp > 0
      })
    }

    function ng(pp) {
      let {
        onPlay: op
      } = pp;
      const {
        t: gp
      } = (0, Fp.D)();
      return (0, ip.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": gp("general:play"),
        onClick: op,
        children: (0, ip.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, ip.jsx)(Jp.e, {
            name: "play"
          })
        })
      })
    }
    var Xg = gp(1607);
    const mg = Lp.K.replay,
      Wg = Lp.K.filters,
      cg = Lp.K.endedAt,
      Gg = {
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
      wg = {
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

    function Pg(pp) {
      let {
        item: op,
        selected: gp,
        onSelect: Zp
      } = pp;
      const {
        t: Tp
      } = (0, Fp.D)(), Op = (0, Lp.n)(op);
      return (0, ip.jsxs)("button", {
        type: "button",
        className: zp()("StudioReplayListItem", {
          StudioReplayListItemSelected: gp
        }),
        onClick: Zp,
        children: [(0, ip.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, ip.jsx)("span", {
            children: (0, Lp.i)(op.startedAtMs)
          }), (0, ip.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: rp(op.inGameDurationMs)
          })]
        }), Op.length > 0 && (0, ip.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: Op.map((pp => (0, ip.jsx)("span", {
            className: zp()("StudioReplayTag", `StudioReplayTag-${pp}`),
            children: Tp(wg[pp])
          }, pp)))
        })]
      })
    }

    function Hg(pp) {
      let {
        gameAnalyticsId: op,
        userContext: gp,
        availability: Zp
      } = pp;
      const {
        t: Tp
      } = (0, Fp.D)();
      return "on" === Zp ? (0, ip.jsx)(ug, {
        gameAnalyticsId: op,
        userContext: gp
      }) : "failed" === Zp ? (0, ip.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, ip.jsx)(Jp.e, {
          name: "face-dizzy"
        }), Tp("studio:replaysStartFailed"), (0, ip.jsx)(sp.Y, {
          onClick: () => {
            Rp.b.startNow()
          },
          children: Tp("general:tryAgain")
        })]
      }) : (0, ip.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, ip.jsx)(yp.d, {})
      })
    }

    function ug(pp) {
      var op, gp;
      let {
        gameAnalyticsId: Tp,
        userContext: Op
      } = pp;
      const {
        t: Dp
      } = (0, Fp.D)(), ap = function(pp, op) {
        const {
          t: gp
        } = (0, Fp.D)(), [Tp, zp] = (0, Zp.useState)({
          status: "loading"
        });
        return (0, Zp.useEffect)((() => {
          let Zp = !1;
          return zp({
            status: "loading"
          }), Lg.d.listReplays(op, pp).then((pp => {
            Zp || zp({
              status: "loaded",
              value: pp
            })
          })).catch((pp => {
            console.error("Failed to list studio replays", pp), Zp || zp({
              status: "error",
              message: (0, Lp.k)(pp, gp("studio:replaysLoadFailed"))
            })
          })), () => {
            Zp = !0
          }
        }), [pp]), Tp
      }(Tp, Op), [Bp, Ip] = (0, Ap.i)(), lp = (0, Lp.G)(Bp.get(Wg)), bp = (0, Lp.E)(Bp.get(cg)), jp = Bp.get(mg), qp = "loaded" === ap.status ? (0, Lp.e)(ap.value.recordings, lp, bp) : [], Cp = "loaded" === ap.status ? (0, Lp.O)(ap.value.recordings, qp, jp) : [], Up = null !== (op = null !== jp && void 0 !== jp ? jp : null === (gp = Cp[0]) || void 0 === gp ? void 0 : gp.recordingId) && void 0 !== op ? op : null, [rp, dp] = (0, Zp.useState)(jp), [Vp, vp] = (0, Zp.useState)(!1), Sp = (0, Zp.useRef)(null), Rp = (0, Zp.useRef)(null !== jp), Mp = (0, Zp.useRef)(null);

      function np(pp) {
        pp === rp && pp === Up || (Mp.current = null, Rp.current = !0, vp(!0), dp(pp), Ip((op => {
          (0, Ap.f)(op, mg, pp)
        }), {
          push: !0
        }))
      }

      function Xp(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        Up !== rp && (Mp.current = Up), Ip((gp => {
          (0, Ap.f)(gp, mg, Up), (0, Ap.f)(gp, Wg, (0, Lp.h)(pp)), op && (0, Ap.f)(gp, cg, null)
        }))
      }
      if ((0, Zp.useEffect)((() => {
          null !== jp && jp !== Mp.current && dp(jp)
        }), [jp]), (0, Zp.useEffect)((() => {
          Rp.current && null !== Sp.current && (Rp.current = !1, Sp.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [rp, ap.status]), "loading" === ap.status) return (0, ip.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, ip.jsx)(yp.d, {})
      });
      if ("error" === ap.status) return (0, ip.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, ip.jsx)(Jp.e, {
          name: "face-dizzy"
        }), ap.message]
      });
      const {
        recordings: mp,
        dailyQuota: Wp
      } = ap.value;
      if (0 === mp.length) return (0, ip.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, ip.jsx)(Jp.e, {
          name: "video"
        }), Dp(0 === Wp ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const cp = Lp.I.filter((pp => mp.some((op => (0, Lp.A)(op, pp))))),
        Gp = Up !== rp;
      return (0, ip.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, ip.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== bp && (0, ip.jsxs)(sp.Y, {
            active: !0,
            onClick: () => {
              Xp(lp, !0)
            },
            children: [Dp("studio:replaysFilterEndedAt", {
              minutes: (0, kp.u)(bp.minute, bp.orLonger ? bp.minute : 1 / 0)
            }), (0, ip.jsx)(Jp.e, {
              name: "xmark"
            })]
          }), cp.map((pp => (0, ip.jsx)(sp.Y, {
            active: lp.includes(pp),
            onClick: () => {
              ! function(pp) {
                Xp(lp.includes(pp) ? lp.filter((op => op !== pp)) : [...lp, pp])
              }(pp)
            },
            children: Dp(Gg[pp])
          }, pp))), Wp > 0 && (0, ip.jsx)("span", {
            className: "StudioReplaysQuota",
            children: Dp("studio:replaysQuota", {
              count: Wp
            })
          })]
        }), (0, ip.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, ip.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === qp.length && (0, ip.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [Dp("studio:replaysNoMatch"), (0, ip.jsx)(sp.Y, {
                onClick: () => {
                  Xp([], !0)
                },
                children: Dp("studio:replaysClearFilters")
              })]
            }), Cp.map((pp => (0, ip.jsx)(Pg, {
              item: pp,
              selected: pp.recordingId === Up,
              onSelect: () => {
                np(pp.recordingId)
              }
            }, pp.recordingId)))]
          }), null !== Up && (0, ip.jsxs)(Xg.b, {
            level: 2,
            surface: "page",
            ref: Sp,
            className: zp()("StudioReplayViewer", {
              StudioReplayViewerWaiting: Gp
            }),
            children: [!Gp && (0, ip.jsx)(Mg, {
              gameAnalyticsId: Tp,
              recordingId: Up,
              userContext: Op,
              autoPlay: Vp
            }, Up), Gp && (0, ip.jsx)(ng, {
              onPlay: () => {
                np(Up)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);