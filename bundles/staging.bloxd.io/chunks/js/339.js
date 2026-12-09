export const id = 339;
export const ids = [339];
export const modules = {
  45327: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      default: () => vh
    });
    var Lt = ht(64),
      Rt = ht(1330),
      At = ht.n(Rt);
    const bt = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      Ut = 3e3;

    function Gt(tt) {
      return tt.down && tt.inPlay && !tt.bound
    }

    function et(tt, pt) {
      let ht = 0,
        Lt = tt.length;
      for (; ht < Lt;) {
        const Rt = ht + Lt >> 1;
        tt[Rt].atMs <= pt ? ht = Rt + 1 : Lt = Rt
      }
      return ht - 1
    }

    function kt(tt) {
      let {
        code: pt,
        unbound: ht
      } = tt;
      return `${pt}:${ht}`
    }

    function mt(tt, pt) {
      return pt[1] - tt[1] || (tt[0] < pt[0] ? -1 : 1)
    }
    const Tt = {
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

    function Ot(tt) {
      var pt;
      const ht = Tt[tt];
      if (void 0 !== ht) return ht;
      const Lt = null !== (pt = /^(?:Key|Digit)(.)$/.exec(tt)) && void 0 !== pt ? pt : /^Numpad(.+)$/.exec(tt);
      return null !== Lt ? tt.startsWith("Numpad") ? `Num ${Lt[1]}` : Lt[1] : tt
    }
    const rt = 250,
      ft = 60;
    var Kt = ht(1504);
    const it = 6;

    function qt(tt) {
      const pt = Math.max(0, Math.floor(tt / 1e3)),
        ht = Math.floor(pt / 3600),
        Lt = Math.floor(pt % 3600 / 60),
        Rt = String(pt % 60).padStart(2, "0");
      return ht > 0 ? `${ht}:${String(Lt).padStart(2,"0")}:${Rt}` : `${Lt}:${Rt}`
    }

    function ot(tt, pt) {
      return getComputedStyle(tt).getPropertyValue(pt).trim()
    }

    function It(tt, pt) {
      switch (tt.kind) {
        case "note":
          return tt.label;
        case "hidden":
          return pt.tabHidden;
        default:
          return pt[tt.kind]
      }
    }

    function Qt(tt) {
      let {
        draw: pt,
        className: ht
      } = tt;
      const Rt = (0, Lt.useRef)(null);
      return (0, Lt.useEffect)((() => {
        const tt = Rt.current,
          ht = tt.getContext("2d");
        if (null === pt || null === ht) return;
        const {
          clientWidth: Lt,
          clientHeight: At
        } = tt, bt = window.devicePixelRatio;
        tt.width = Math.round(Lt * bt), tt.height = Math.round(At * bt), ht.setTransform(bt, 0, 0, bt, 0, 0), pt(ht, Lt, At, tt)
      }), [pt]), (0, Kt.jsx)("canvas", {
        ref: Rt,
        className: ht
      })
    }

    function Yt(tt) {
      let {
        controller: pt,
        frames: ht,
        input: Rt,
        markers: At,
        inactiveRanges: bt,
        videoGaps: et,
        labels: kt
      } = tt;
      const {
        timeline: Tt
      } = pt, Yt = (0, Lt.useRef)(null), [Bt, Dt] = (0, Lt.useState)(0), [Mt, Ct] = (0, Lt.useState)(null), jt = (0, Lt.useRef)(null), lt = Math.max(1, Tt.durationMs);
      ! function(tt, pt, ht) {
        (0, Lt.useEffect)((() => {
          let Lt = 0,
            Rt = NaN;
          const At = () => {
            var bt;
            Lt = requestAnimationFrame(At);
            const Ut = (null !== (bt = pt.current) && void 0 !== bt ? bt : tt.getPositionMs()) / Math.max(1, tt.timeline.durationMs) * 100;
            Ut !== Rt && (Rt = Ut, ht.current.style.setProperty("--brv-position", `${Ut}%`))
          };
          return At(), () => {
            cancelAnimationFrame(Lt)
          }
        }), [tt])
      }(pt, jt, Yt), (0, Lt.useEffect)((() => {
        const tt = Yt.current,
          pt = new ResizeObserver((() => {
            Dt(tt.clientWidth)
          }));
        return pt.observe(tt), () => {
          pt.disconnect()
        }
      }), []);
      const Xt = (0, Lt.useMemo)((() => 0 === Bt ? null : function(tt, pt, ht) {
          const Lt = Math.max(1, Math.min(ht, Math.floor(pt.durationMs / rt))),
            Rt = pt.durationMs / Lt,
            At = new Array(Lt).fill(0);
          for (const bt of tt) pt.contains(bt.atMs) && At[Math.min(Lt - 1, Math.floor(pt.toPosition(bt.atMs) / Rt))]++;
          return {
            bucketMs: Rt,
            fps: At.map((tt => 0 === tt ? null : 1e3 * tt / Rt))
          }
        }(ht, Tt, Math.round(Bt))), [ht, Tt, Bt]),
        st = pt.lowFps,
        dt = (0, Lt.useMemo)((() => null === Xt ? null : (tt, pt, ht, Lt) => {
          ! function(tt, pt, ht, Lt, Rt, At) {
            tt.clearRect(0, 0, ht, Lt);
            const bt = ht / pt.fps.length;
            pt.fps.forEach(((pt, ht) => {
              if (null === pt) return;
              const Ut = Math.max(1, Math.min(pt, ft) / ft * Lt);
              tt.fillStyle = pt < Rt ? At.lowFps : At.fps, tt.fillRect(ht * bt, Lt - Ut, Math.max(1, bt), Ut)
            }))
          }(tt, Xt, pt, ht, st, {
            fps: ot(Lt, "--brv-fps"),
            lowFps: ot(Lt, "--brv-low-fps")
          })
        }), [Xt, st]),
        Wt = (0, Lt.useMemo)((() => {
          if (0 === Bt || !Rt.inputRecorded) return null;
          const tt = function(tt, pt, ht) {
            const Lt = Math.max(1, pt.durationMs) / ht,
              Rt = new Array(ht).fill(0),
              At = new Array(ht).fill(0);
            for (const bt of tt) {
              if (!bt.down || !pt.contains(bt.atMs)) continue;
              const tt = Math.min(ht - 1, Math.floor(pt.toPosition(bt.atMs) / Lt));
              Rt[tt]++, Gt(bt) && At[tt]++
            }
            return {
              presses: Rt,
              unbound: At
            }
          }(Rt.keys, Tt, Math.max(1, Math.round(Bt)));
          return (pt, ht, Lt, Rt) => {
            ! function(tt, pt, ht, Lt, Rt) {
              tt.clearRect(0, 0, ht, Lt);
              const At = ht / pt.presses.length;
              pt.presses.forEach(((ht, bt) => {
                if (0 === ht) return;
                const Ut = pt.unbound[bt] > 0;
                tt.globalAlpha = Ut ? 1 : Math.min(1, .35 + .15 * ht), tt.fillStyle = Ut ? Rt.unbound : Rt.presses, tt.fillRect(bt * At, 0, Math.max(Ut ? 2 : 1, At), Lt)
              })), tt.globalAlpha = 1
            }(pt, tt, ht, Lt, {
              presses: ot(Rt, "--brv-key-press"),
              unbound: ot(Rt, "--brv-key-unbound")
            })
          }
        }), [Rt, Tt, Bt]),
        ut = (0, Lt.useMemo)((() => function(tt) {
          const pt = [];
          for (const Lt of tt) {
            var ht;
            if (!Gt(Lt)) continue;
            let tt = pt.at(-1);
            (void 0 === tt || Lt.atMs - tt.endMs > Ut) && (tt = {
              startMs: Lt.atMs,
              endMs: Lt.atMs,
              counts: new Map
            }, pt.push(tt)), tt.endMs = Lt.atMs, tt.counts.set(Lt.code, (null !== (ht = tt.counts.get(Lt.code)) && void 0 !== ht ? ht : 0) + 1)
          }
          return pt.map((tt => {
            let {
              startMs: pt,
              endMs: ht,
              counts: Lt
            } = tt;
            return {
              startMs: pt,
              endMs: ht,
              keys: [...Lt].sort(mt)
            }
          }))
        }(Rt.keys.filter((tt => Tt.contains(tt.atMs))))), [Rt.keys, Tt]),
        Pt = tt => Tt.toPosition(tt) / lt * 100,
        gt = tt => Pt(tt) / 100 * Bt,
        Ft = tt => {
          const pt = Yt.current.getBoundingClientRect();
          return {
            px: tt - pt.left,
            positionMs: Math.max(0, Math.min(pt.width, tt - pt.left)) / pt.width * lt
          }
        },
        nt = null === Mt || 0 === Bt ? null : {
          px: Mt,
          positionMs: Math.max(0, Math.min(Bt, Mt)) / Bt * lt
        },
        vt = null === nt || null === Xt ? null : function(tt, pt) {
          const ht = Math.max(0, Math.min(tt.fps.length - 1, Math.floor(pt / tt.bucketMs))),
            Lt = tt.fps[ht];
          return null === Lt ? null : Math.round(Lt)
        }(Xt, nt.positionMs),
        Zt = null !== nt && et.some((tt => nt.px >= gt(tt.startMs) && nt.px < gt(tt.endMs))),
        yt = null === nt ? void 0 : At.find((tt => {
          var pt;
          return nt.px >= gt(tt.atMs) - it && nt.px <= gt(null !== (pt = tt.endMs) && void 0 !== pt ? pt : tt.atMs) + it
        })),
        Nt = null === nt ? void 0 : ut.find((tt => nt.px >= gt(tt.startMs) - it && nt.px <= gt(tt.endMs) + it));
      return (0, Kt.jsxs)("div", {
        ref: Yt,
        className: Rt.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: tt => {
          tt.currentTarget.setPointerCapture(tt.pointerId);
          const pt = Ft(tt.clientX);
          Ct(pt.px), jt.current = pt.positionMs
        },
        onPointerMove: tt => {
          const pt = Ft(tt.clientX);
          Ct(pt.px), null !== jt.current && (jt.current = pt.positionMs)
        },
        onPointerUp: tt => {
          null !== jt.current && (pt.seekToPosition(Ft(tt.clientX).positionMs), jt.current = null)
        },
        onPointerCancel: () => {
          jt.current = null, Ct(null)
        },
        onPointerLeave: () => {
          Ct(null)
        },
        children: [(0, Kt.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, Kt.jsx)(Qt, {
            draw: dt,
            className: "brv-seekbar-canvas"
          }), bt.map((tt => {
            const pt = Pt(tt.startMs);
            return (0, Kt.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${pt}%`,
                width: Pt(tt.endMs) - pt + "%"
              }
            }, tt.startMs)
          })), et.map((tt => {
            const pt = Pt(tt.startMs);
            return (0, Kt.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${pt}%`,
                width: Pt(tt.endMs) - pt + "%"
              }
            }, tt.startMs)
          })), (0, Kt.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== nt && (0, Kt.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: nt.px
            }
          })]
        }), Rt.inputRecorded && (0, Kt.jsx)(Qt, {
          draw: Wt,
          className: "brv-seekbar-input"
        }), (0, Kt.jsx)("div", {
          className: "brv-seekbar-markers",
          children: At.map(((tt, pt) => {
            var ht;
            const Lt = Pt(tt.atMs),
              Rt = void 0 !== tt.endMs;
            return (0, Kt.jsx)("div", {
              className: `brv-marker brv-marker-${tt.kind}${Rt?" brv-marker-range":""}`,
              style: {
                left: `${Lt}%`,
                width: Rt ? Pt(null !== (ht = tt.endMs) && void 0 !== ht ? ht : tt.atMs) - Lt + "%" : void 0
              }
            }, pt)
          }))
        }), (0, Kt.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== nt && (0, Kt.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: nt.px
          },
          children: [qt(nt.positionMs), null !== vt && ` \xb7 ${kt.fps(vt)}`, void 0 !== yt && ` \xb7 ${It(yt,kt)}`, Zt && ` \xb7 ${kt.videoGap}`, void 0 !== Nt && ` \xb7 ${kt.unboundKeys((wt=Nt.keys,wt.map((tt=>{let[pt,ht]=tt;return ht>1?`${Ot(pt)} \xd7${ht}`:Ot(pt)})).join(", ")))}`]
        })]
      });
      var wt
    }
    var Bt = ht(6672),
      Dt = ht(1418),
      Mt = ht(6486),
      Ct = ht(1771),
      jt = ht(1762),
      lt = ht(1679),
      Xt = ht(8883),
      st = ht(7399),
      dt = ht(7392);
    const Wt = [.5, 1, 2, 4, 8, 16];
    var ut = ht(45334);

    function Pt(tt) {
      const pt = tt.filter((tt => tt.endMs > tt.startMs)).sort(((tt, pt) => tt.startMs - pt.startMs)),
        ht = [];
      for (const Lt of pt) {
        const tt = ht.at(-1);
        void 0 !== tt && Lt.startMs <= tt.endMs ? tt.endMs = Math.max(tt.endMs, Lt.endMs) : ht.push({
          ...Lt
        })
      }
      return ht
    }
    class gt {
      constructor(tt) {
        this.CK = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.CK = Pt(tt), this.positionStarts = [];
        let pt = 0;
        for (const ht of this.CK) this.positionStarts.push(pt), pt += ht.endMs - ht.startMs;
        this.durationMs = pt
      }
      get startMs() {
        var tt, pt;
        return null !== (tt = null === (pt = this.CK[0]) || void 0 === pt ? void 0 : pt.startMs) && void 0 !== tt ? tt : 0
      }
      get endMs() {
        var tt, pt;
        return null !== (tt = null === (pt = this.CK.at(-1)) || void 0 === pt ? void 0 : pt.endMs) && void 0 !== tt ? tt : 0
      }
      toPosition(tt) {
        for (let pt = 0; pt < this.CK.length; pt++) {
          const ht = this.CK[pt];
          if (tt < ht.endMs) return this.positionStarts[pt] + Math.max(0, tt - ht.startMs)
        }
        return this.durationMs
      }
      toTime(tt) {
        const pt = Math.max(0, Math.min(this.durationMs, tt));
        for (let ht = this.CK.length - 1; ht >= 0; ht--)
          if (pt >= this.positionStarts[ht]) return this.CK[ht].startMs + (pt - this.positionStarts[ht]);
        return this.startMs
      }
      contains(tt) {
        return this.CK.some((pt => tt >= pt.startMs && tt < pt.endMs))
      }
      nextPlayableTime(tt) {
        for (const pt of this.CK) {
          if (tt < pt.startMs) return pt.startMs;
          if (tt < pt.endMs) return tt
        }
        return null
      }
    }

    function Ft(tt) {
      return [...tt].sort(((tt, pt) => tt.startMs - pt.startMs))
    }

    function nt(tt, pt) {
      let ht = 1 / 0,
        Lt = -1 / 0;
      const Rt = tt => {
        ht = Math.min(ht, tt), Lt = Math.max(Lt, tt)
      };
      for (const At of [...tt.videoSegments, ...tt.telemetryChunks]) Rt(At.startMs), Rt(At.endMs);
      for (const At of tt.domEvents) Rt(pt.toEpoch(At.timestamp));
      return ht < Lt ? {
        startMs: ht,
        endMs: Lt
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class vt {
      constructor(tt, pt) {
        this.wallNowMs = pt, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = tt, this.anchorWallMs = pt()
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
      timeAtWall(tt) {
        return this.playingState ? this.anchorTimeMs + (tt - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(tt) {
        this.anchorTimeMs = tt, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(tt) {
        this.reanchor(), this.speedState = tt
      }
      reanchor() {
        const tt = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(tt), this.anchorWallMs = tt
      }
    }
    const Zt = "bloxd-clock";
    class yt {
      constructor(tt) {
        this.samples = void 0, this.samples = [];
        for (const ht of tt) {
          var pt;
          const tt = ht.data;
          ht.type === ut.b.Custom && (null === tt || void 0 === tt ? void 0 : tt.tag) === Zt && "number" === typeof(null === (pt = tt.payload) || void 0 === pt ? void 0 : pt.epochMs) && this.samples.push({
            domMs: ht.timestamp,
            offsetMs: tt.payload.epochMs - ht.timestamp
          })
        }
        this.samples.sort(((tt, pt) => tt.domMs - pt.domMs))
      }
      toEpoch(tt) {
        return tt + this.offsetAtDom(tt)
      }
      toDom(tt) {
        return tt - this.offsetAtDom(tt)
      }
      offsetAtDom(tt) {
        var pt, ht;
        let Lt = 0,
          Rt = this.samples.length - 1;
        for (; Lt < Rt;) {
          const pt = Math.ceil((Lt + Rt) / 2);
          this.samples[pt].domMs <= tt ? Lt = pt : Rt = pt - 1
        }
        return null !== (pt = null === (ht = this.samples[Lt]) || void 0 === ht ? void 0 : ht.offsetMs) && void 0 !== pt ? pt : 0
      }
    }
    const Nt = new Set([ut.e.MouseMove, ut.e.MouseInteraction, ut.e.Scroll, ut.e.Input, ut.e.TouchMove, ut.e.Drag]),
      wt = "bloxd-active",
      xt = "player_death",
      Ht = "error",
      Vt = {
        $exception: "error",
        [Ht]: "error",
        death: "death",
        [xt]: "death"
      };

    function ct(tt, pt, ht) {
      return function(tt, pt) {
        const ht = [];
        for (const Lt of tt) {
          let tt = Lt.startMs;
          for (const Rt of pt) Rt.endMs <= tt || Rt.startMs >= Lt.endMs || (Rt.startMs > tt && ht.push({
            startMs: tt,
            endMs: Rt.startMs
          }), tt = Math.max(tt, Rt.endMs));
          tt < Lt.endMs && ht.push({
            startMs: tt,
            endMs: Lt.endMs
          })
        }
        return ht
      }(function(tt) {
        const pt = [];
        for (const ht of tt) {
          const tt = pt.at(-1);
          void 0 !== tt && ht.atMs - tt.endMs <= 5e3 ? tt.endMs = ht.atMs : pt.push({
            startMs: ht.atMs,
            endMs: ht.atMs
          })
        }
        return pt
      }(tt), Pt([...pt, ...ht])).filter((tt => tt.endMs - tt.startMs >= 1e3))
    }

    function zt(tt) {
      var pt, ht, Lt;
      return tt.type === ut.b.IncrementalSnapshot ? Nt.has(null !== (ht = null === (Lt = tt.data) || void 0 === Lt ? void 0 : Lt.source) && void 0 !== ht ? ht : -1) : tt.type === ut.b.Custom && (null === (pt = tt.data) || void 0 === pt ? void 0 : pt.tag) === wt
    }
    const Et = {
        [ut.g.MouseDown]: "mouse",
        [ut.g.TouchStart]: "touch"
      },
      St = {
        [ut.g.MouseUp]: "mouse",
        [ut.g.TouchEnd]: "touch",
        [ut.g.TouchCancel]: "touch"
      };

    function Jt(tt) {
      var pt, ht;
      const Lt = tt.data;
      if (tt.type !== ut.b.IncrementalSnapshot || (null === Lt || void 0 === Lt ? void 0 : Lt.source) !== ut.e.MouseInteraction) return null;
      const Rt = Et[null !== (pt = Lt.type) && void 0 !== pt ? pt : -1],
        At = null !== Rt && void 0 !== Rt ? Rt : St[null !== (ht = Lt.type) && void 0 !== ht ? ht : -1];
      return void 0 === At ? null : {
        kind: 1 === Lt.pointerType ? "touch" : At,
        change: void 0 === Rt ? -1 : 1
      }
    }

    function tp(tt) {
      var pt;
      return tt.type === ut.b.IncrementalSnapshot && (null === (pt = tt.data) || void 0 === pt ? void 0 : pt.source) === ut.e.Scroll
    }

    function pp(tt, pt, ht) {
      const Lt = [],
        Rt = {},
        At = (tt, pt) => {
          const ht = Rt[tt];
          void 0 !== ht && (Lt.push({
            startMs: ht.sinceMs,
            endMs: Math.min(pt, ht.sinceMs + 6e4)
          }), delete Rt[tt])
        };
      let bt = 0;
      const Ut = tt => {
        for (; bt < ht.length && ht[bt].startMs <= tt; bt++) At("mouse", ht[bt].startMs), At("touch", ht[bt].startMs)
      };
      for (const Gt of tt) {
        const tt = pt.toEpoch(Gt.timestamp);
        Ut(tt);
        for (const pt of ["mouse", "touch"]) void 0 !== Rt[pt] && tt - Rt[pt].sinceMs > 6e4 && At(pt, tt);
        if (tp(Gt)) At("touch", tt);
        else {
          const pt = Jt(Gt),
            ht = null === pt ? void 0 : Rt[pt.kind];
          1 === (null === pt || void 0 === pt ? void 0 : pt.change) && void 0 === ht ? Rt[pt.kind] = {
            count: 1,
            sinceMs: tt
          } : null !== pt && void 0 !== ht && (ht.count += pt.change, 0 === ht.count && At(pt.kind, tt))
        }
        zt(Gt) && Lt.push({
          startMs: tt,
          endMs: tt
        })
      }
      return Ut(1 / 0), At("mouse", 1 / 0), At("touch", 1 / 0), Lt.sort(((tt, pt) => tt.startMs - pt.startMs))
    }

    function hp(tt, pt) {
      const ht = [];
      for (const bt of tt)
        if (bt.type === ut.b.Custom) {
          var Lt;
          const tt = null === (Lt = bt.data) || void 0 === Lt ? void 0 : Lt.tag,
            Rt = void 0 === tt ? void 0 : Vt[tt];
          void 0 !== Rt && ht.push({
            kind: Rt,
            atMs: pt.toEpoch(bt.timestamp)
          })
        } else if (bt.type === ut.b.Plugin) {
        var Rt, At;
        const tt = bt.data;
        "rrweb/console@1" !== (null === tt || void 0 === tt ? void 0 : tt.plugin) || "error" !== (null === (Rt = tt.payload) || void 0 === Rt ? void 0 : Rt.level) && "assert" !== (null === (At = tt.payload) || void 0 === At ? void 0 : At.level) || ht.push({
          kind: "error",
          atMs: pt.toEpoch(bt.timestamp)
        })
      }
      return ht
    }
    const Lp = 3e6;
    class Rp {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Lp;
        this.fetchUrls = tt, this.onUrls = pt, this.wallNowMs = ht, this.refreshableAfterMs = Lt, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = ht()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const tt = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        tt > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), tt) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(tt) {
        this.inFlight = !0;
        const pt = this.wallNowMs();
        this.lastRefreshWallMs = pt;
        let ht = !1;
        tt().then((tt => {
          this.destroyed || (this.urlsFetchedAtWallMs = pt, this.onUrls(tt))
        })).catch((tt => {
          console.error("Failed to refresh the replay's URLs.", tt), ht = !0
        })).finally((() => {
          this.inFlight = !1, ht && this.request()
        }))
      }
    }
    class Ap {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Lp;
        this.source = tt, this.description = pt, this.wallNowMs = ht, this.refreshableAfterMs = Lt, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(tt) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const pt = this.wallNowMs();
        for (const ht of tt) this.entries.set(ht.sequence, {
          urls: ht,
          fetchedAtWallMs: pt
        })
      }
      get(tt) {
        const pt = this.getFresh(tt);
        return null !== pt ? pt : null === this.source || this.unavailable.has(tt) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(tt) {
        return null === this.getFresh(tt) && !this.unavailable.has(tt)
      }
      request(tt) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const pt = tt.filter((tt => this.needs(tt)));
        pt.length > 0 && this.fetch(this.source, pt.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(tt) {
        const pt = this.entries.get(tt);
        return void 0 === pt ? null : null === this.source || this.wallNowMs() - pt.fetchedAtWallMs < this.refreshableAfterMs ? pt.urls : null
      }
      fetch(tt, pt) {
        this.inFlight = !0;
        const ht = this.wallNowMs();
        tt.load(pt).then((tt => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const Lt = new Set;
          for (const pt of tt) this.entries.set(pt.sequence, {
            urls: pt,
            fetchedAtWallMs: ht
          }), Lt.add(pt.sequence);
          for (const ht of pt) Lt.has(ht) || (console.warn(`Replay sequence ${ht} has no ${this.description}.`), this.unavailable.add(ht))
        })).catch((tt => {
          console.error(`Failed to fetch the replay's ${this.description}.`, tt), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class bp {
      constructor(tt, pt, ht, Lt) {
        let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          bt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Lp;
        this.load = pt, this.onLoaded = ht, this.onFailed = Lt, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = Up([]), this.hidden = [], this.destroyed = !1, this.chunks = [...tt].sort(((tt, pt) => tt.startMs - pt.startMs)).map((tt => ({
          chunk: tt,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new Ap(Rt, "telemetry URLs", At, bt), this.urls.reset(kp(tt))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((tt => "loaded" === tt.status)).length
      }
      update(tt, pt, ht) {
        if (null === this.load || this.destroyed) return;
        const Lt = pt.toPosition(tt),
          Rt = pt.toTime(Lt - 1e4),
          At = pt.toTime(Lt + 6e4 * Math.max(1, ht)),
          bt = pt.toTime(Lt + 12e4 * Math.max(1, ht)),
          Ut = this.chunks.filter((tt => "idle" === tt.status && tt.chunk.endMs >= Rt && tt.chunk.startMs <= bt)).sort(((pt, ht) => mp(tt, pt.chunk) - mp(tt, ht.chunk)));
        this.urls.request(Ut.flatMap((tt => {
          var pt;
          let {
            chunk: ht
          } = tt;
          return null !== (pt = ht.sequence) && void 0 !== pt ? pt : []
        })));
        for (const Gt of Ut) {
          if (this.loading >= 3) return;
          const tt = Gt.chunk.startMs <= At ? this.getUrl(Gt.chunk) : null;
          null !== tt && this.startLoad(Gt, tt, this.load)
        }
      }
      replaceUrls(tt) {
        this.urls.reset(kp(tt));
        for (const pt of this.chunks) {
          const ht = tt.find((tt => tt.startMs === pt.chunk.startMs && tt.endMs === pt.chunk.endMs));
          void 0 !== ht && (pt.chunk = ht, "failed" === pt.status && (pt.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(tt) {
        var pt;
        if (void 0 === tt.sequence) return null !== (pt = tt.url) && void 0 !== pt ? pt : null;
        const ht = this.urls.get(tt.sequence);
        return "string" === typeof ht ? null : ht.url
      }
      startLoad(tt, pt, ht) {
        tt.status = "loading", tt.attempts++, this.loading++, ht(pt).then((pt => {
          this.destroyed || (tt.status = "loaded", tt.telemetry = pt, this.merge(), this.onLoaded())
        })).catch((pt => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${tt.chunk.startMs}-${tt.chunk.endMs}.`, pt), tt.status = tt.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const tt = function(tt) {
          const pt = [];
          let ht = !1;
          for (const Lt of tt) {
            const tt = pt.at(-1);
            if (null === Lt.telemetry) {
              ht = !1;
              continue
            }
            const Rt = Gp(Lt.telemetry, Lt.chunk);
            void 0 !== tt && ht && Lt.chunk.startMs <= tt.endMs + 1e3 ? (tt.telemetry.push(Rt), tt.endMs = Lt.chunk.endMs) : (pt.push({
              telemetry: [Rt],
              endMs: Lt.chunk.endMs
            }), ht = !0)
          }
          return pt.map((tt => ({
            telemetry: ep(Up(tt.telemetry), tt.endMs),
            endMs: tt.endMs
          })))
        }(this.chunks);
        this.merged = Up(tt.map((tt => tt.telemetry))), this.hidden = tt.flatMap((tt => function(tt, pt) {
          const ht = [];
          let Lt = null;
          for (const {
              atMs: Rt,
              event: At
            }
            of tt.events) "hidden" === At && null === Lt ? Lt = Rt : "visible" === At && null !== Lt && (ht.push({
            startMs: Lt,
            endMs: Rt
          }), Lt = null);
          return null !== Lt && ht.push({
            startMs: Lt,
            endMs: pt
          }), Pt(ht)
        }(tt.telemetry, tt.endMs)))
      }
    }

    function Up(tt) {
      return {
        inputRecorded: tt.some((tt => tt.keys.length > 0)),
        frames: tt.flatMap((tt => tt.frames)),
        states: tt.flatMap((tt => tt.states)),
        events: tt.flatMap((tt => tt.events)),
        actions: tt.flatMap((tt => tt.actions)),
        keys: tt.flatMap((tt => tt.keys))
      }
    }

    function Gp(tt, pt) {
      const {
        actions: ht
      } = tt;
      return !tt.inputRecorded || ht.length > 0 && ht[0].atMs <= pt.startMs + 1 ? tt : {
        ...tt,
        actions: [{
          atMs: pt.startMs,
          bits: 0
        }, ...ht]
      }
    }

    function ep(tt, pt) {
      const ht = tt.actions.at(-1);
      return void 0 === ht || 0 === ht.bits ? tt : {
        ...tt,
        actions: [...tt.actions, {
          atMs: pt,
          bits: 0
        }]
      }
    }

    function kp(tt) {
      return tt.flatMap((tt => {
        let {
          sequence: pt,
          url: ht
        } = tt;
        return void 0 === pt || void 0 === ht ? [] : [{
          sequence: pt,
          url: ht
        }]
      }))
    }

    function mp(tt, pt) {
      return tt < pt.startMs ? pt.startMs - tt : tt > pt.endMs ? 2 * (tt - pt.endMs) : 0
    }
    class Tp {
      constructor(tt, pt, ht, Lt) {
        this.data = tt, this.domClock = pt, this.timeline = ht, this.options = Lt, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new bp(tt.telemetryChunks, Lt.loadTelemetryChunk, (() => {
          this.rebuild()
        }), Lt.onTelemetryFailed, Lt.telemetryUrls), this.rebuild()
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
      update(tt, pt) {
        this.telemetry.update(tt, this.timeline, pt)
      }
      replaceTelemetryUrls(tt) {
        this.telemetry.replaceUrls(tt)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(tt) {
        return this.telemetry.hiddenRanges.some(Op(tt))
      }
      isVideoGapAt(tt) {
        return this.videoGapRanges.some(Op(tt))
      }
      rebuild() {
        const tt = this.telemetry.telemetry,
          pt = this.telemetry.hiddenRanges;
        var ht, Lt;
        this.videoGapRanges = ct(tt.frames, this.data.videoSegments, pt), null !== this.activity && (ht = this.activity.hidden, Lt = pt, ht.length === Lt.length && ht.every(((tt, pt) => tt.startMs === Lt[pt].startMs && tt.endMs === Lt[pt].endMs))) || (this.activity = {
          hidden: pt,
          CK: pp(this.data.domEvents, this.domClock, pt)
        }), this.inactiveRangeList = function(tt, pt, ht, Lt) {
          const Rt = [...pt];
          if (tt.length > 0) {
            let pt = ht.startMs;
            for (const At of [...tt, {
                startMs: ht.endMs,
                endMs: ht.endMs
              }]) {
              const tt = At.startMs - 1e3;
              tt - pt >= Lt && Rt.push({
                startMs: pt,
                endMs: tt
              }), pt = Math.max(pt, At.endMs)
            }
          }
          return Pt(Rt).filter((tt => tt.endMs - tt.startMs >= Lt))
        }(this.activity.CK, pt, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(tt) {
          const {
            timeline: pt
          } = tt;
          return [...hp(tt.domEvents, tt.domClock), ...tt.telemetry.events.filter((tt => {
            let {
              event: pt
            } = tt;
            return "contextLost" === pt
          })).map((tt => {
            let {
              atMs: pt
            } = tt;
            return {
              kind: "graphicsCrash",
              atMs: pt
            }
          })), ...tt.hidden.map((tt => ({
            kind: "hidden",
            atMs: tt.startMs,
            endMs: tt.endMs
          }))), ...tt.extraMarkers].filter((tt => tt.atMs >= pt.startMs && tt.atMs <= pt.endMs && (pt.contains(tt.atMs) || pt.contains(tt.atMs - 1)))).sort(((tt, pt) => tt.atMs - pt.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: tt,
          extraMarkers: this.data.markers,
          hidden: pt,
          timeline: this.timeline
        })
      }
    }

    function Op(tt) {
      return pt => tt >= pt.startMs && tt < pt.endMs
    }
    class rp {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (tt, pt, ht) => {
            let {
              replayer: Lt
            } = ht;
            this.record(tt), pt && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(Lt)
            })))
          }
        }
      }
      settle(tt) {
        const pt = tt.iframe.contentDocument;
        if (null === pt || void 0 === pt || !pt.documentElement.classList.contains("rrweb-paused")) return;
        const ht = tt.getMetaData().startTime + tt.getCurrentTime();
        ! function(tt, pt, ht, Lt) {
          for (const Rt of tt) {
            const tt = Rt.effect,
              At = ht.get(pt.getId(tt.target)),
              bt = void 0 === At ? 1 / 0 : Lt - At,
              Ut = Math.min(Math.max(bt, Number(Rt.currentTime)), Number(tt.getComputedTiming().endTime));
            Number.isFinite(Ut) && (Rt.currentTime = Ut)
          }
        }(pt.getAnimations(), tt.getMirror(), this.addedAt, ht)
      }
      record(tt) {
        if (tt.type === ut.b.FullSnapshot) this.addedAt.clear();
        else if (tt.type === ut.b.IncrementalSnapshot && tt.data.source === ut.e.Mutation) {
          for (const {
              id: pt
            }
            of tt.data.removes) this.addedAt.delete(pt);
          for (const {
              node: pt
            }
            of tt.data.adds) this.addedAt.set(pt.id, tt.timestamp)
        }
      }
    }
    const fp = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      Kp = new Set(["srcset", "imagesrcset"]),
      ip = new Set(["to", "from", "by", "values"]),
      qp = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      op = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      Ip = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      Qp = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      Yp = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      Bp = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      Dp = /^data:image\/(?!svg)/i,
      Mp = "about:invalid";

    function Cp(tt, pt) {
      let {
        hosts: ht
      } = pt, Lt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Rt = tt.trim();
      if (/[\\\u0000-\u001f]/.test(Rt)) return !1;
      if (!Bp.test(Rt)) return !0;
      let At;
      try {
        At = new URL(Rt.startsWith("//") ? `https:${Rt}` : Rt)
      } catch {
        return !1
      }
      return "data:" === At.protocol ? Lt ? "text/css" !== Rt.slice(5).split(/[,;]/)[0].trim().toLowerCase() : Dp.test(Rt) : "blob:" === At.protocol || ("http:" === At.protocol || "https:" === At.protocol) && ht.some((tt => At.hostname === tt || At.hostname.endsWith(`.${tt}`)))
    }

    function jp(tt, pt) {
      return tt.replace(op, (function(tt) {
        for (var ht = arguments.length, Lt = new Array(ht > 1 ? ht - 1 : 0), Rt = 1; Rt < ht; Rt++) Lt[Rt - 1] = arguments[Rt];
        if (Cp(Lt.slice(0, 7).find((tt => "string" === typeof tt)), pt, !0)) return tt;
        const At = tt.slice(0, 4).toLowerCase();
        return "url(" === At ? `url("${Mp}")` : "@imp" === At ? `@import "${Mp}"` : `"${Mp}"`
      }))
    }

    function lp(tt) {
      return Yp.test(tt.replace(op, '""'))
    }

    function Xp(tt) {
      let pt = "between";
      for (let ht = 0; ht < tt.length; ht++) {
        const Lt = tt[ht];
        if ("/" === Lt && "*" === tt[ht + 1]) {
          if (ht = tt.indexOf("*/", ht + 2), -1 === ht) return "open";
          ht++, pt = "between"
        } else if ('"' === Lt || "'" === Lt) {
          for (ht++; ht < tt.length && tt[ht] !== Lt && !/[\n\r\f]/.test(tt[ht]); ht++) "\\" === tt[ht] && ht++;
          if (ht >= tt.length) return "open";
          pt = "token"
        } else "\\" === Lt ? (ht++, pt = "token") : ";" === Lt || "{" === Lt || "}" === Lt ? pt = "between" : /\s/.test(Lt) || (pt = "token")
      }
      return pt
    }

    function sp(tt, pt) {
      const ht = jp(tt, pt);
      if (lp(ht) || "open" === Xp(ht)) return "";
      if (!ht.includes("\\")) return ht;
      const Lt = function(tt) {
        return tt.replace(Qp, ((tt, pt, ht) => void 0 !== pt ? String.fromCodePoint(Math.min(parseInt(pt, 16), 1114111)) : null !== ht && void 0 !== ht ? ht : ""))
      }(ht);
      return jp(Lt, pt) !== Lt || lp(Lt) ? "" : ht
    }

    function dp(tt, pt) {
      const ht = Ip.test(tt) ? sp(tt, pt) : tt;
      return ht.split("/* rr_split */").every((tt => "between" === Xp(tt))) ? ht : ""
    }

    function Wp(tt, pt, ht) {
      if ("string" === typeof pt) {
        const Lt = tt.toLowerCase();
        if (qp.has(Lt)) return null;
        if (Kp.has(Lt)) return function(tt, pt) {
          return tt.split(",").every((tt => {
            const ht = tt.trim().split(/\s+/)[0];
            return void 0 === ht || "" === ht || Cp(ht, pt)
          }))
        }(pt, ht) ? pt : null;
        if (ip.has(Lt)) {
          return pt.split(";").every((tt => Cp(tt, ht))) ? Wp("", pt, ht) : null
        }
        return fp.has(Lt) ? Cp(pt, ht) ? pt : null : "_csstext" === Lt ? dp(pt, ht) : Ip.test(pt) ? sp(pt, ht) : pt
      }
      if (Array.isArray(pt)) return pt.map((tt => Wp("", tt, ht)));
      if (null !== pt && "object" === typeof pt) {
        const Lt = "style" === tt.toLowerCase(),
          Rt = {};
        for (const [tt, bt] of Object.entries(pt)) Rt[tt] = Wp(Lt ? "" : tt, bt, ht);
        const {
          id: At
        } = Rt;
        if ("number" === typeof At && ht.styleTextIds.has(At))
          for (const tt of ["textContent", "value"]) {
            const pt = Rt[tt];
            "string" === typeof pt && (Rt[tt] = dp(pt, ht))
          }
        return Rt
      }
      return pt
    }

    function Pp(tt, pt) {
      const ht = (tt, Lt) => {
        if (null === tt || "object" !== typeof tt) return;
        const Rt = tt;
        if (pt(Rt, Lt), Array.isArray(Rt.childNodes))
          for (const pt of Rt.childNodes) ht(pt, Rt.id)
      };
      for (const Lt of tt) {
        const tt = Lt.data;
        if (Lt.type === ut.b.FullSnapshot) ht(null === tt || void 0 === tt ? void 0 : tt.node, null);
        else if (Lt.type === ut.b.IncrementalSnapshot && Array.isArray(null === tt || void 0 === tt ? void 0 : tt.adds))
          for (const pt of tt.adds) ht(null === pt || void 0 === pt ? void 0 : pt.node, null === pt || void 0 === pt ? void 0 : pt.parentId)
      }
    }

    function gp(tt) {
      const pt = new Set,
        ht = [];
      Pp(tt, ((tt, Lt) => {
        let {
          id: Rt,
          tagName: At
        } = tt;
        "number" === typeof Rt && ("string" === typeof At && "style" === At.toLowerCase() && pt.add(Rt), ht.push({
          id: Rt,
          parentId: Lt
        }))
      }));
      const Lt = new Set;
      for (const {
          id: Rt,
          parentId: At
        }
        of ht) "number" === typeof At && pt.has(At) && Lt.add(Rt);
      return Lt
    }
    const Fp = {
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
      np = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      vp = "(min-width: 0px)",
      Zp = "(not (min-width: 0px))",
      yp = /@media\b[^{;]*/gi,
      Np = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      wp = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      xp = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function Hp(tt) {
      const pt = tt.attributes,
        ht = null === pt || void 0 === pt ? void 0 : pt.rel,
        Lt = null === pt || void 0 === pt ? void 0 : pt.href;
      return "link" === tt.tagName && "string" === typeof ht && ht.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof Lt ? Lt : null
    }

    function Vp(tt) {
      const pt = new Map;
      Pp(tt, (tt => {
        const ht = Hp(tt);
        null !== ht && pt.set(tt.id, ht)
      }));
      const ht = new Map;
      for (const Rt of tt) {
        const tt = Rt.data;
        if (Rt.type === ut.b.IncrementalSnapshot && (null === tt || void 0 === tt ? void 0 : tt.source) === ut.e.Mutation)
          for (const Rt of null !== (Lt = tt.attributes) && void 0 !== Lt ? Lt : []) {
            var Lt;
            const tt = Rt.attributes._cssText,
              At = pt.get(Rt.id);
            "string" !== typeof tt || void 0 === At || ht.has(At) || ht.set(At, tt)
          }
      }
      return ht
    }

    function cp(tt, pt, ht) {
      var Lt;
      if ("string" === typeof tt) {
        if (!pt) return tt;
        const Lt = function(tt) {
          return tt.replace(wp, "$1-webkit-mask-clip: $3; $2")
        }(tt);
        return null === ht.pointer ? Lt : function(tt, pt) {
          return tt.replace(yp, (tt => tt.replace(Np, ((tt, ht, Lt) => {
            const Rt = ht.toLowerCase(),
              At = Fp[pt][Rt];
            if (void 0 === Lt) return "none" === At ? Zp : vp;
            const bt = Lt.toLowerCase();
            return np[Rt].includes(bt) ? bt === At ? vp : Zp : tt
          }))))
        }(Lt, ht.pointer)
      }
      if (Array.isArray(tt)) {
        let pt = !1;
        const Lt = tt.map((tt => {
          const Lt = cp(tt, !1, ht);
          return pt ||= Lt !== tt, Lt
        }));
        return pt ? Lt : tt
      }
      if (null === tt || "object" !== typeof tt) return tt;
      const Rt = function(tt, pt) {
          const ht = tt.attributes,
            Lt = Hp(tt),
            Rt = null !== Lt && void 0 === (null === ht || void 0 === ht ? void 0 : ht._cssText) ? pt.sheets.get(Lt) : void 0;
          return void 0 === Rt ? tt : {
            ...tt,
            attributes: {
              ...ht,
              _cssText: Rt
            }
          }
        }(tt, ht),
        {
          id: At
        } = Rt,
        bt = "number" === typeof At && ht.styleTextIds.has(At);
      let Ut = null;
      for (const [Gt, et] of Object.entries(Rt)) {
        const tt = cp(et, xp.has(Gt) || bt && ("textContent" === Gt || "value" === Gt), ht);
        tt !== et && (Ut ??= {
          ...Rt
        }, Ut[Gt] = tt)
      }
      return null !== (Lt = Ut) && void 0 !== Lt ? Lt : Rt
    }
    const zp = "brv-styles",
      ap = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      Ep = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${ap.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class Sp {
      static create(tt, pt, ht, Lt, Rt, At, bt, Ut) {
        if (!pt.some((tt => tt.type === ut.b.FullSnapshot))) return null;
        const Gt = function(tt, pt) {
          const ht = {
            sheets: Vp(tt),
            styleTextIds: gp(tt),
            pointer: pt
          };
          return tt.map((tt => {
            if (tt.type !== ut.b.FullSnapshot && tt.type !== ut.b.IncrementalSnapshot) return tt;
            const pt = cp(tt.data, !1, ht);
            return pt === tt.data ? tt : {
              ...tt,
              data: pt
            }
          }))
        }(function(tt, pt) {
          const ht = {
            hosts: pt,
            styleTextIds: gp(tt)
          };
          return tt.map((tt => tt.type === ut.b.Meta ? tt : {
            ...tt,
            data: Wp("data", tt.data, ht)
          }))
        }(pt, At), ht);
        return new Sp(tt, Gt, Lt, Rt, bt, Ut)
      }
      constructor(tt, pt, ht, Lt, Rt, At) {
        var bt, Ut, Gt, et;
        this.domClock = ht, this.canvasSelectors = Lt, this.videoLayer = Rt, this.replayer = void 0, this.pausedAnimations = new rp, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (bt = null === (Ut = pt[0]) || void 0 === Ut ? void 0 : Ut.timestamp) && void 0 !== bt ? bt : 0, this.lastDomMs = null !== (Gt = null === (et = pt.at(-1)) || void 0 === et ? void 0 : et.timestamp) && void 0 !== Gt ? Gt : 0, this.replayer = new ut.k(pt, {
          root: tt,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: ap
        }), this.replayer.on("resize", (tt => {
          const {
            width: pt,
            height: ht
          } = tt;
          At({
            width: pt,
            height: ht
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(tt, pt) {
        const ht = this.domOffsetAt(tt);
        pt ? this.replayer.play(ht) : this.replayer.pause(ht), this.lastDomCheckMs = performance.now()
      }
      update(tt, pt, ht) {
        ht - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = ht, this.placeVideoOverCanvas()), pt && ht - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = ht, this.checkDrift(tt))
      }
      setSpeed(tt) {
        this.replayer.setConfig({
          speed: tt
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(tt) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(tt)) - this.firstDomMs)
      }
      checkDrift(tt) {
        const pt = this.domOffsetAt(tt);
        pt >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - pt) > 400 && this.replayer.play(pt)
      }
      placeVideoOverCanvas() {
        const tt = this.replayer.iframe.contentDocument,
          pt = null === tt ? null : function(tt, pt) {
            for (const ht of pt) {
              const pt = tt.querySelector(ht);
              if (null !== pt) return pt
            }
            return null
          }(tt, this.canvasSelectors),
          ht = this.videoLayer.element;
        null !== pt ? (ht.previousSibling !== pt && pt.after(ht), ht.style.display = "", ht.style.left = `${pt.offsetLeft}px`, ht.style.top = `${pt.offsetTop}px`, ht.style.width = `${pt.offsetWidth}px`, ht.style.height = `${pt.offsetHeight}px`) : ht.style.display = "none"
      }
    }
    const Jp = {
      width: 1280,
      height: 720
    };
    class th {
      constructor(tt, pt) {
        this.root = tt, this.onViewportChanged = pt, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", tt.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(tt)
      }
      setViewport(tt) {
        var pt;
        null === tt || tt.width <= 0 || tt.height <= 0 || tt.width === (null === (pt = this.viewport) || void 0 === pt ? void 0 : pt.width) && tt.height === this.viewport.height || (this.viewport = tt, this.element.style.width = `${tt.width}px`, this.element.style.height = `${tt.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var tt;
        const pt = null !== (tt = this.viewport) && void 0 !== tt ? tt : Jp,
          ht = this.root.getBoundingClientRect(),
          Lt = Math.min(ht.width / pt.width, ht.height / pt.height),
          Rt = (ht.width - pt.width * Lt) / 2,
          At = (ht.height - pt.height * Lt) / 2;
        this.element.style.transform = `translate(${Rt}px, ${At}px) scale(${Lt})`
      }
    }
    class ph {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lp;
        this.urls = void 0, this.urls = new Ap(tt, "video URLs", pt, ht)
      }
      reset(tt) {
        this.urls.reset(tt.flatMap((tt => {
          var pt;
          return null !== (pt = function(tt) {
            return "url" in tt ? null === tt.url ? null : {
              sequence: tt.sequence,
              url: tt.url
            } : void 0 === tt.partUrls ? null : {
              sequence: tt.sequence,
              partUrls: tt.partUrls
            }
          }(tt)) && void 0 !== pt ? pt : []
        })))
      }
      get(tt) {
        return this.urls.get(tt)
      }
      update(tt, pt, ht) {
        this.urls.request(function(tt, pt, ht, Lt) {
          return tt.filter((tt => tt.endMs > pt && tt.startMs < pt + ht && Lt(tt.sequence))).map((tt => tt.sequence))
        }(tt, pt, 12e4 * Math.max(1, ht), (tt => this.urls.needs(tt))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function hh(tt, pt, ht) {
      const Lt = [];
      let Rt = tt.length,
        At = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, tt.length)
      }, (() => (async () => {
        for (; At < Rt;) {
          const Ut = At++;
          try {
            Lt[Ut] = await pt(tt[Ut], ht)
          } catch (bt) {
            if (ht.aborted) throw bt;
            console.warn(`Replay video part ${Ut} failed to load; playing the parts before it.`, bt), Rt = Math.min(Rt, Ut)
          }
        }
      })()))), Lt.slice(0, Rt)
    }

    function Lh(tt) {
      const pt = [];
      let ht = 0;
      for (const kt of tt) pt.push(ht), ht += kt.byteLength;
      let Lt = 0;
      const Rt = ht => {
          for (; pt[Lt] > ht;) Lt--;
          for (; Lt + 1 < pt.length && pt[Lt + 1] <= ht;) Lt++;
          return tt[Lt][ht - pt[Lt]]
        },
        At = tt => Rt(tt) * 2 ** 24 + 65536 * Rt(tt + 1) + 256 * Rt(tt + 2) + Rt(tt + 3);
      let bt = 0,
        Ut = !1,
        Gt = !1,
        et = 0;
      for (; bt + 8 <= ht;) {
        const tt = String.fromCharCode(Rt(bt + 4), Rt(bt + 5), Rt(bt + 6), Rt(bt + 7));
        let pt = At(bt);
        if (1 === pt) {
          if (bt + 16 > ht) break;
          pt = At(bt + 8) * 2 ** 32 + At(bt + 12)
        } else 0 === pt && (pt = ht - bt);
        if (pt < 8 || bt + pt > ht) break;
        bt += pt, "moov" === tt ? Ut = !0 : "moof" === tt ? Gt = !0 : "mdat" === tt && Gt ? (Gt = !1, et = bt) : !Gt && et > 0 && (et = bt)
      }
      return Ut && et > 0 ? et : null
    }
    async function Rh(tt, pt) {
      const ht = await fetch(tt, {
        signal: pt
      });
      if (!ht.ok) throw new Error(`HTTP ${ht.status}`);
      return ht.arrayBuffer()
    }
    class Ah {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Rh,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = tt, this.capacity = pt, this.blobs = new Map
      }
      get(tt, pt) {
        const ht = bh(tt, pt),
          Lt = this.blobs.get(ht);
        return void 0 === Lt ? null : (this.remember(ht, Lt), Lt)
      }
      async load(tt, pt, ht) {
        const Lt = await hh(pt, this.fetchPart, ht),
          Rt = function(tt) {
            const pt = tt.map((tt => new Uint8Array(tt))),
              ht = Lh(pt);
            return null === ht ? null : new Blob(function(tt, pt) {
              const ht = [];
              let Lt = pt;
              for (const Rt of tt) {
                if (Lt <= 0) break;
                ht.push(Rt.byteLength <= Lt ? Rt : Rt.subarray(0, Lt)), Lt -= Rt.byteLength
              }
              return ht
            }(pt, ht), {
              type: "video/mp4"
            })
          }(Lt);
        return null !== Rt && Lt.length === pt.length && this.remember(bh(tt, pt.length), Rt), Rt
      }
      remember(tt, pt) {
        this.blobs.delete(tt), this.blobs.set(tt, pt), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function bh(tt, pt) {
      return `${tt}/${pt}`
    }

    function Uh(tt) {
      const pt = function(tt) {
        return tt.map(((pt, ht) => {
          const Lt = tt[ht + 1];
          return void 0 === Lt ? pt.endMs : Math.min(pt.endMs, Lt.startMs)
        }))
      }(tt);
      return tt.map(((tt, ht) => ({
        ...tt,
        endMs: pt[ht]
      }))).filter((tt => tt.endMs > tt.startMs))
    }

    function Gh(tt, pt) {
      let ht = 0,
        Lt = tt.length - 1;
      for (; ht <= Lt;) {
        const Rt = ht + Lt >> 1,
          At = tt[Rt];
        if (pt < At.startMs) Lt = Rt - 1;
        else {
          if (!(pt >= At.endMs)) return At;
          ht = Rt + 1
        }
      }
      return null
    }

    function eh(tt, pt) {
      return (pt - tt.startMs) / 1e3
    }

    function kh(tt) {
      return Math.max(.4, .1 * tt)
    }

    function mh(tt) {
      return Math.max(.0625, Math.min(16, tt))
    }
    class Th {
      constructor(tt, pt, ht, Lt, Rt, At, bt) {
        this.still = pt, this.clock = ht, this.frameDurationS = Lt, this.wallNowMs = Rt, this.onLoadFailed = bt, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new Ah, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = Uh(tt), this.segmentUrls = new ph(At), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(tt) {
        var pt, ht;
        const Lt = null !== (pt = null !== (ht = Gh(this.segments, tt)) && void 0 !== ht ? ht : this.segments.find((pt => pt.startMs > tt))) && void 0 !== pt ? pt : this.segments.at(-1);
        return void 0 === Lt ? null : {
          width: Lt.width,
          height: Lt.height
        }
      }
      failedAt(tt) {
        const pt = Gh(this.segments, tt);
        return null !== pt && this.failed.has(pt.sequence)
      }
      replaceSegments(tt, pt) {
        for (const ht of this.slots.values()) this.release(ht);
        this.slots.clear(), this.failed.clear(), this.segments = Uh(tt), this.segmentUrls.reset(this.segments), this.still = pt
      }
      update(tt) {
        var pt, ht;
        this.segmentUrls.update(this.segments, tt, this.clock.speed);
        const Lt = Gh(this.segments, tt),
          Rt = function(tt, pt) {
            const ht = tt.find((tt => tt.startMs > pt));
            return void 0 === ht ? null : ht.startMs - pt <= ("parts" in ht ? 15e3 : 8e3) ? ht : null
          }(this.segments, tt);
        this.evictExcept([Lt, Rt, null !== (pt = null === (ht = this.shown) || void 0 === ht ? void 0 : ht.segment) && void 0 !== pt ? pt : null]), null !== Rt && this.getSlot(Rt), this.showStill(null === Lt ? function(tt, pt, ht) {
          if (null === pt) return null;
          const Lt = tt.at(-1);
          return void 0 === Lt ? ht >= pt.atMs - 1e4 ? pt : null : ht >= Lt.endMs && Math.abs(pt.atMs - Lt.endMs) <= 1e4 ? pt : null
        }(this.segments, this.still, tt) : null);
        const At = null === Lt ? null : this.getSlot(Lt);
        if (null !== At) {
          this.sync(At, eh(At.segment, tt)), At.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !At.video.seeking && this.show(At);
          for (const tt of this.slots.values()) tt === At || tt.video.paused || tt.video.pause()
        } else {
          null === Lt && this.show(null);
          for (const tt of this.slots.values()) tt.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: tt,
          sumAbsDriftMs: pt,
          maxAbsDriftMs: ht,
          withinOneFrame: Lt,
          seeks: Rt
        } = this.stats;
        return {
          frames: tt,
          meanAbsDriftMs: 0 === tt ? 0 : pt / tt,
          maxAbsDriftMs: ht,
          withinOneFrame: 0 === tt ? 1 : Lt / tt,
          seeks: Rt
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
        for (const tt of this.slots.values()) this.release(tt);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(tt, pt) {
        const {
          video: ht
        } = tt;
        if (ht.seeking) return;
        const {
          playing: Lt,
          speed: Rt
        } = this.clock, At = Lt && Rt < 16, bt = function(tt) {
          let {
            targetS: pt,
            currentS: ht,
            playing: Lt,
            speed: Rt,
            frameDurationS: At
          } = tt;
          const bt = ht - pt;
          if (!Lt) return Math.abs(bt) > At / 2 ? {
            kind: "seek",
            mediaTimeS: pt
          } : {
            kind: "none"
          };
          if (Math.abs(bt) > kh(Rt)) return {
            kind: "seek",
            mediaTimeS: pt
          };
          if (Math.abs(bt) < At / 4) return {
            kind: "rate",
            playbackRate: mh(Rt)
          };
          const Ut = Rt - bt / .5;
          return {
            kind: "rate",
            playbackRate: mh(Math.max(.5 * Rt, Math.min(1.5 * Rt, Ut)))
          }
        }({
          targetS: pt,
          currentS: ht.currentTime,
          playing: At,
          speed: Rt,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === bt.kind) {
          const pt = this.seekLatencyS * Rt,
            Ut = Lt ? At ? Math.min(pt, kh(Rt) / 2) : pt : 0;
          tt.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, At && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), ht.currentTime = Math.max(0, bt.mediaTimeS + Ut)
        } else "rate" === bt.kind && Math.abs(ht.playbackRate - bt.playbackRate) > .001 && (ht.playbackRate = bt.playbackRate);
        At && ht.paused && ht.currentTime < ht.duration ? (ht.playbackRate = mh(Rt), ht.play().catch((tt => {
          console.warn("Replay video refused to play.", tt)
        }))) : At || ht.paused || ht.pause()
      }
      getSlot(tt) {
        const pt = this.slots.get(tt.sequence);
        if (void 0 !== pt) return pt;
        const ht = "parts" in tt ? this.blobs.get(tt.sequence, tt.parts) : null,
          Lt = null === ht ? this.segmentUrls.get(tt.sequence) : null;
        if ("pending" === Lt) return null;
        if ("failed" === Lt) return this.failed.has(tt.sequence) || (console.error(`Replay video segment ${tt.sequence} has no URLs to load.`), this.markFailed(tt)), null;
        const Rt = document.createElement("video");
        Rt.className = "brv-video", Rt.muted = !0, Rt.playsInline = !0, Rt.preload = "auto", Rt.disablePictureInPicture = !0;
        const At = {
          segment: tt,
          video: Rt,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== ht ? this.playBlob(At, ht) : null !== Lt && ("url" in Lt ? Rt.src = Lt.url : this.loadParts(At, Lt.partUrls)), Rt.addEventListener("seeked", (() => {
          if (null !== At.seekStartedWallMs) {
            const tt = (this.wallNowMs() - At.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, tt), At.seekStartedWallMs = null
          }
        })), Rt.addEventListener("loadeddata", (() => {
          this.slots.get(tt.sequence) === At && this.failed.delete(tt.sequence)
        })), Rt.addEventListener("error", (() => {
          this.slots.get(tt.sequence) === At && (console.error(`Replay video segment ${tt.sequence} failed to load.`, Rt.error), this.markFailed(tt))
        })), this.watchFrames(At), this.element.appendChild(Rt), this.slots.set(tt.sequence, At), At
      }
      loadParts(tt, pt) {
        this.blobs.load(tt.segment.sequence, pt, tt.abort.signal).then((pt => {
          if (this.slots.get(tt.segment.sequence) === tt) return null === pt ? (console.error(`Replay video segment ${tt.segment.sequence} has no playable parts.`), void this.markFailed(tt.segment)) : void this.playBlob(tt, pt)
        }), (pt => {
          this.slots.get(tt.segment.sequence) === tt && (console.error(`Replay video segment ${tt.segment.sequence} failed to load.`, pt), this.markFailed(tt.segment))
        }))
      }
      playBlob(tt, pt) {
        tt.objectUrl = URL.createObjectURL(pt), tt.video.src = tt.objectUrl
      }
      markFailed(tt) {
        this.failed.add(tt.sequence), this.onLoadFailed()
      }
      showStill(tt) {
        const pt = null !== tt && tt.url !== this.failedStillUrl ? tt : null;
        null !== pt && this.stillImage.getAttribute("src") !== pt.url && (this.stillImage.src = pt.url);
        const ht = null !== pt && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        ht !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", ht), this.stillShown = ht)
      }
      show(tt) {
        var pt;
        this.shown !== tt && (null === (pt = this.shown) || void 0 === pt || pt.video.classList.remove("brv-video-shown"), null === tt || void 0 === tt || tt.video.classList.add("brv-video-shown"), this.shown = tt)
      }
      evictExcept(tt) {
        for (const [pt, ht] of this.slots) tt.includes(ht.segment) || (this.release(ht), this.slots.delete(pt))
      }
      release(tt) {
        this.shown === tt && (this.shown = null), tt.abort.abort(), tt.video.pause(), tt.video.removeAttribute("src"), tt.video.load(), tt.video.remove(), null !== tt.objectUrl && URL.revokeObjectURL(tt.objectUrl)
      }
      watchFrames(tt) {
        const {
          video: pt
        } = tt;
        if ("function" !== typeof pt.requestVideoFrameCallback) return;
        const ht = (Lt, Rt) => {
          if (!this.slots.has(tt.segment.sequence)) return;
          const At = pt.ownerDocument.defaultView,
            bt = null === At ? 0 : At.performance.timeOrigin - performance.timeOrigin,
            Ut = eh(tt.segment, this.clock.timeAtWall(Rt.expectedDisplayTime + bt)),
            Gt = this.lastPresented,
            et = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== Gt && Gt.slot === tt && et && this.clock.playing && Rt.mediaTime > Gt.mediaTimeS) {
            const tt = Math.abs(function(tt, pt, ht) {
              return ht < tt ? 1e3 * (ht - tt) : 1e3 * Math.max(0, ht - pt)
            }(Gt.mediaTimeS, Rt.mediaTime, Gt.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += tt, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, tt), tt <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: tt,
            mediaTimeS: Rt.mediaTime,
            clockMediaTimeS: Ut
          }, pt.requestVideoFrameCallback(ht)
        };
        pt.requestVideoFrameCallback(ht)
      }
    }
    const Oh = 1 / 30,
      rh = ["#noa-canvas", "#noa-container"];
    class fh {
      constructor(tt, pt) {
        var ht, Lt, Rt, At, bt, Ut, Gt, et;
        let kt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.Pm = () => {
          this.frame = requestAnimationFrame(this.Pm);
          const tt = performance.now();
          this.applySkips();
          const pt = this.clock.timeMs();
          this.annotations.update(pt, this.clock.speed), this.videoLayer.update(pt), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(pt)) : this.domLayer.update(pt, this.clock.playing, tt);
          const ht = this.getState();
          (null === this.lastState || function(tt, pt) {
            return Object.keys(tt).some((ht => "positionMs" === ht ? Math.floor(tt.positionMs / 1e3) !== Math.floor(pt.positionMs / 1e3) : tt[ht] !== pt[ht]))
          }(ht, this.lastState)) && this.emitState(ht)
        };
        const mt = () => performance.now();
        this.lowFps = null !== (ht = kt.lowFps) && void 0 !== ht ? ht : 25;
        const Tt = new yt(pt.domEvents);
        this.timeline = new gt(pt.windows.length > 0 ? pt.windows : [nt(pt, Tt)]), this.chapters = [...pt.chapters].sort(((tt, pt) => tt.startMs - pt.startMs)), this.annotations = new Tp(pt, Tt, this.timeline, {
          inactivityThresholdMs: null !== (Lt = kt.inactivityThresholdMs) && void 0 !== Lt ? Lt : 1e4,
          loadTelemetryChunk: null !== (Rt = kt.loadTelemetryChunk) && void 0 !== Rt ? Rt : null,
          telemetryUrls: null !== (At = kt.telemetryUrls) && void 0 !== At ? At : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new Rp(null !== (bt = kt.refreshUrls) && void 0 !== bt ? bt : null, (tt => {
          this.videoLayer.replaceSegments(Ft(tt.videoSegments), tt.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(tt.telemetryChunks)
        })), this.clock = new vt(this.timeline.startMs, mt), this.stage = new th(tt, (() => {
          var tt;
          null === (tt = this.domLayer) || void 0 === tt || tt.invalidateCanvasRect()
        })), this.videoLayer = new Th(Ft(pt.videoSegments), pt.still, this.clock, Oh, mt, null !== (Ut = kt.segmentUrls) && void 0 !== Ut ? Ut : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = Sp.create(this.stage.element, pt.domEvents, pt.recordedPointer, Tt, null !== (Gt = kt.canvasSelectors) && void 0 !== Gt ? Gt : rh, null !== (et = kt.resourceHosts) && void 0 !== et ? et : [], this.videoLayer, (tt => {
          this.stage.setViewport(tt)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.Pm()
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
      subscribe(tt) {
        return this.listeners.add(tt), tt(this.getState()), () => {
          this.listeners.delete(tt)
        }
      }
      getState() {
        const tt = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(tt),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(tt),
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
      seekToPosition(tt) {
        this.seekToTime(this.timeline.toTime(tt))
      }
      seekBy(tt) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + tt)
      }
      stepFrame(tt) {
        this.clock.pause(), this.seekBy(tt * Oh * 1e3)
      }
      setSpeed(tt) {
        var pt;
        this.clock.setSpeed(tt), null === (pt = this.domLayer) || void 0 === pt || pt.setSpeed(tt), this.emit()
      }
      setSkipInactive(tt) {
        this.skipInactive = tt, this.emit()
      }
      goToChapter(tt) {
        const pt = this.clock.timeMs(),
          ht = 1 === tt ? this.chapters.find((tt => tt.startMs > pt + 500)) : this.chapters.findLast((tt => tt.startMs < pt - 2e3));
        void 0 !== ht && this.seekToTime(ht.startMs)
      }
      destroy() {
        var tt;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (tt = this.domLayer) || void 0 === tt || tt.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(tt) {
        return this.annotations.isHiddenAt(tt) ? "tabHidden" : this.videoLayer.failedAt(tt) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(tt) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var tt;
        if (!this.clock.playing) return;
        const pt = this.clock.timeMs(),
          ht = this.timeline.nextPlayableTime(pt);
        if (null === ht) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const Lt = this.skipInactive ? this.annotations.inactiveRanges.find((tt => ht >= tt.startMs && ht < tt.endMs - 500)) : void 0,
          Rt = null !== (tt = null === Lt || void 0 === Lt ? void 0 : Lt.endMs) && void 0 !== tt ? tt : ht;
        Rt !== pt && this.seekToTime(Rt)
      }
      seekToTime(tt) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, tt))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var tt;
        null === (tt = this.domLayer) || void 0 === tt || tt.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(tt) {
        this.lastState = tt;
        for (const pt of this.listeners) pt(tt)
      }
    }
    const Kh = 2500,
      ih = 5;

    function qh(tt) {
      let {
        label: pt,
        held: ht,
        wide: Lt = !1
      } = tt;
      return (0, Kt.jsx)("span", {
        className: `brv-key${ht?" brv-key-held":""}${Lt?" brv-key-wide":""}`,
        children: pt
      })
    }
    const oh = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function Ih(tt) {
      const [pt, ht] = (0, Lt.useState)({
        bits: 0,
        presses: []
      });
      return (0, Lt.useEffect)((() => {
        let pt = 0,
          Lt = "";
        const Rt = () => {
          pt = requestAnimationFrame(Rt);
          const At = tt.timeline.toTime(tt.getPositionMs()),
            {
              actions: bt,
              keys: Ut
            } = tt.input,
            Tt = function(tt, pt) {
              const ht = et(tt, pt);
              return ht < 0 ? 0 : tt[ht].bits
            }(bt, At),
            Ot = function(tt, pt, ht, Lt) {
              const Rt = Math.floor(pt / ht) * ht,
                At = new Map;
              for (let bt = et(tt, Rt + ht); bt >= 0 && tt[bt].atMs >= Rt; bt--) {
                const pt = tt[bt];
                if (!pt.down || !pt.inPlay || pt.atMs === Rt + ht) continue;
                const Lt = {
                    code: pt.code,
                    unbound: Gt(pt)
                  },
                  Ut = kt(Lt),
                  et = At.get(Ut);
                void 0 === et ? At.set(Ut, {
                  key: Lt,
                  presses: 1
                }) : et.presses++
              }
              return [...At].sort(((tt, pt) => mt([tt[0], tt[1].presses], [pt[0], pt[1].presses]))).slice(0, Lt).map((tt => {
                let [, {
                  key: pt
                }] = tt;
                return pt
              }))
            }(Ut, At, Kh, ih),
            rt = `${Tt};${Ot.map((tt=>kt(tt))).join(",")}`;
          rt !== Lt && (Lt = rt, ht({
            bits: Tt,
            presses: Ot
          }))
        };
        return Rt(), () => {
          cancelAnimationFrame(pt)
        }
      }), [tt]), pt
    }

    function Qh(tt) {
      let {
        controller: pt,
        labels: ht
      } = tt;
      const {
        bits: Lt,
        presses: Rt
      } = Ih(pt), At = tt => function(tt, pt) {
        return 0 !== (tt & 1 << bt.indexOf(pt))
      }(Lt, tt);
      return (0, Kt.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, Kt.jsx)("div", {
          className: "brv-input-slot",
          children: Rt.map((tt => {
            const pt = Ot(tt.code);
            return (0, Kt.jsx)("span", {
              className: tt.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: tt.unbound ? ht.unboundKey(pt) : pt
            }, kt(tt))
          }))
        }), (0, Kt.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, Kt.jsxs)("div", {
            className: "brv-keys",
            children: [(0, Kt.jsx)("div", {
              className: "brv-keys-row",
              children: (0, Kt.jsx)(qh, {
                label: "W",
                held: At("forward")
              })
            }), (0, Kt.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, Kt.jsx)(qh, {
                label: "A",
                held: At("left")
              }), (0, Kt.jsx)(qh, {
                label: "S",
                held: At("backward")
              }), (0, Kt.jsx)(qh, {
                label: "D",
                held: At("right")
              })]
            }), (0, Kt.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, Kt.jsx)(qh, {
                label: "Shift",
                held: At("sprint")
              }), (0, Kt.jsx)(qh, {
                label: "Ctrl",
                held: At("crouch")
              }), (0, Kt.jsx)(qh, {
                label: "Space",
                held: At("jump"),
                wide: !0
              })]
            })]
          }), (0, Kt.jsx)("div", {
            className: "brv-mouse",
            children: oh.map((tt => {
              let {
                action: pt,
                className: ht
              } = tt;
              return (0, Kt.jsx)("span", {
                className: `${ht}${At(pt)?" brv-key-held":""}`
              }, pt)
            }))
          })]
        })]
      })
    }
    const Yh = {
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
      fps: tt => `${tt} FPS`,
      keys: "Keys",
      unboundKey: tt => `${tt} does nothing here`,
      unboundKeys: tt => `${tt} did nothing`
    };

    function Bh(tt) {
      let {
        path: pt
      } = tt;
      return (0, Kt.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, Kt.jsx)("path", {
          d: pt
        })
      })
    }
    const Dh = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function Mh(tt) {
      let {
        label: pt,
        onClick: ht,
        children: Lt
      } = tt;
      return (0, Kt.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: pt,
        "aria-label": pt,
        onClick: ht,
        children: Lt
      })
    }

    function Ch(tt) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === tt ? document.exitFullscreen() : tt.requestFullscreen()).catch((tt => {
        console.warn("Couldn't toggle fullscreen.", tt)
      }))
    }

    function jh(tt) {
      let {
        data: pt,
        className: ht,
        autoPlay: Rt = !1,
        options: At,
        labels: bt = Yh,
        onController: Ut
      } = tt;
      const Gt = (0, Lt.useRef)(null),
        et = (0, Lt.useRef)(null),
        kt = (0, Lt.useRef)(At);
      kt.current = At;
      const mt = (0, Lt.useRef)(Rt);
      mt.current = Rt;
      const Tt = (0, Lt.useRef)(Ut);
      Tt.current = Ut;
      const [Ot, rt] = (0, Lt.useState)(null), [ft, it] = (0, Lt.useState)(null), [ot, It] = (0, Lt.useState)(!0), Qt = () => {
        It((tt => !tt))
      };
      (0, Lt.useEffect)((() => {
        var tt;
        ! function(tt) {
          if (null !== tt.getElementById(zp)) return;
          const pt = tt.createElement("style");
          pt.id = zp, pt.textContent = Ep, tt.head.appendChild(pt)
        }(document);
        const ht = new fh(Gt.current, pt, kt.current),
          Lt = ht.subscribe(it);
        return rt(ht), null === (tt = Tt.current) || void 0 === tt || tt.call(Tt, ht), mt.current && ht.play(), et.current.focus({
          preventScroll: !0
        }), () => {
          var tt;
          Lt(), ht.destroy(), null === (tt = Tt.current) || void 0 === tt || tt.call(Tt, null)
        }
      }), [pt]);
      const Bt = null !== Ot && Ot.input.inputRecorded,
        Dt = null === Ot || null === ft ? void 0 : Ot.chapters.findLast((tt => Ot.timeline.toPosition(tt.startMs) <= ft.positionMs));
      return (0, Kt.jsxs)("div", {
        ref: et,
        className: void 0 === ht ? "brv-player" : `brv-player ${ht}`,
        tabIndex: 0,
        onKeyDown: tt => {
          if (tt.target instanceof HTMLSelectElement) return;
          if (" " === tt.key && tt.target !== tt.currentTarget && tt.target instanceof HTMLButtonElement) return;
          const pt = function(tt) {
            let {
              key: pt,
              shiftKey: ht,
              ctrlKey: Lt,
              metaKey: Rt,
              altKey: At
            } = tt;
            if (Lt || Rt || At) return null;
            const bt = Number(pt) - 1;
            if (/^[1-9]$/.test(pt) && bt < Wt.length) return {
              type: "setSpeed",
              speed: Wt[bt]
            };
            switch (pt.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: ht ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: ht ? 1e3 : 5e3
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
                  type: "chapter", direction: ht ? -1 : 1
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
          }(tt);
          null !== pt && null !== Ot && null !== ft && (tt.preventDefault(), function(tt, pt, ht, Lt) {
            switch (pt.type) {
              case "togglePlay":
                tt.togglePlay();
                break;
              case "seekBy":
                tt.seekBy(pt.deltaMs);
                break;
              case "stepFrame":
                tt.stepFrame(pt.direction);
                break;
              case "setSpeed":
                tt.setSpeed(pt.speed);
                break;
              case "chapter":
                tt.goToChapter(pt.direction);
                break;
              case "toggleSkipInactive":
                tt.setSkipInactive(!ht.skipInactive);
                break;
              case "toggleFullscreen":
                Ch(Lt.root);
                break;
              case "toggleKeys":
                Lt.toggleKeys()
            }
          }(Ot, pt, ft, {
            root: tt.currentTarget,
            toggleKeys: Qt
          }))
        },
        children: [(0, Kt.jsxs)("div", {
          ref: Gt,
          className: "brv-viewport",
          onClick: () => {
            null === Ot || void 0 === Ot || Ot.togglePlay()
          },
          children: [null !== ft && null !== ft.notice && (0, Kt.jsx)("div", {
            className: "brv-overlay",
            children: bt[ft.notice]
          }), null !== Ot && ot && Bt && (0, Kt.jsx)(Qh, {
            controller: Ot,
            labels: bt
          })]
        }), null !== Ot && null !== ft && (0, Kt.jsxs)(Kt.Fragment, {
          children: [(0, Kt.jsx)(Yt, {
            controller: Ot,
            frames: Ot.frames,
            input: Ot.input,
            markers: Ot.markers,
            inactiveRanges: Ot.inactiveRanges,
            videoGaps: Ot.videoGaps,
            labels: bt
          }), Ot.chapters.length > 1 && (0, Kt.jsx)("div", {
            className: "brv-chapters",
            children: Ot.chapters.map((tt => (0, Kt.jsxs)("button", {
              type: "button",
              className: tt === Dt ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                Ot.seekToPosition(Ot.timeline.toPosition(tt.startMs))
              },
              children: [tt.label, " \xb7 ", qt(tt.endMs - tt.startMs)]
            }, tt.startMs)))
          }), (0, Kt.jsxs)("div", {
            className: "brv-controls",
            children: [(0, Kt.jsx)(Mh, {
              label: ft.playing ? bt.pause : bt.play,
              onClick: () => {
                Ot.togglePlay()
              },
              children: (0, Kt.jsx)(Bh, {
                path: ft.playing ? Dh.pause : Dh.play
              })
            }), (0, Kt.jsxs)("span", {
              className: "brv-time",
              children: [qt(ft.positionMs), " / ", qt(ft.durationMs)]
            }), (0, Kt.jsx)("select", {
              className: "brv-speed",
              value: ft.speed,
              title: `${bt.speed} (1-${Wt.length})`,
              "aria-label": bt.speed,
              onChange: tt => {
                Ot.setSpeed(Number(tt.target.value))
              },
              children: Wt.map((tt => (0, Kt.jsxs)("option", {
                value: tt,
                children: [tt, "x"]
              }, tt)))
            }), (0, Kt.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": ft.skipInactive,
              title: `${bt.skipInactive} (S)`,
              onClick: () => {
                Ot.setSkipInactive(!ft.skipInactive)
              },
              children: [(0, Kt.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), bt.skipInactive]
            }), Bt && (0, Kt.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": ot,
              title: `${bt.keys} (I)`,
              onClick: Qt,
              children: [(0, Kt.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), bt.keys]
            }), document.fullscreenEnabled && (0, Kt.jsx)(Mh, {
              label: bt.fullscreen,
              onClick: () => {
                Ch(et.current)
              },
              children: (0, Kt.jsx)(Bh, {
                path: Dh.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var lh = ht(7383);
    const Xh = ["bloxd.io", window.location.hostname];

    function sh(tt) {
      let {
        gameAnalyticsId: pt,
        recordingId: ht,
        userContext: Rt,
        autoPlay: At
      } = tt;
      const {
        t: bt
      } = (0, Dt.A)(), [Ut, Gt] = (0, Lt.useState)({
        status: "loading"
      }), [et, kt] = (0, Lt.useState)(0), mt = (0, Lt.useMemo)((() => function(tt) {
        return {
          play: tt("studio:replayPlay"),
          pause: tt("studio:replayPause"),
          speed: tt("studio:replaySpeed"),
          skipInactive: tt("studio:replaySkipIdle"),
          fullscreen: tt("studio:replayFullscreen"),
          tabHidden: tt("studio:replayTabHidden"),
          videoFailed: tt("studio:replayVideoFailed"),
          nothingToShow: tt("studio:replayNothingToShow"),
          videoGap: tt("studio:replayVideoGap"),
          error: tt("general:error"),
          graphicsCrash: tt("studio:replayMarkerGraphicsCrash"),
          death: tt("studio:replayMarkerDeath"),
          fps: pt => tt("studio:replayFps", {
            fps: pt
          }),
          keys: tt("studio:replayKeys"),
          unboundKey: pt => tt("studio:replayUnboundKey", {
            key: pt
          }),
          unboundKeys: pt => tt("studio:replayUnboundKeys", {
            keys: pt
          })
        }
      }(bt)), [bt]), Tt = (0, Lt.useMemo)((() => ({
        resourceHosts: Xh,
        loadTelemetryChunk: Xt.y,
        refreshUrls: async () => (0, Xt.t)(await lh.d.getReplay(Rt, pt, ht)),
        segmentUrls: {
          load: async tt => (await lh.d.getReplaySegmentUrls(Rt, pt, ht, tt, [])).videoSegments,
          maxSequences: dt.b
        },
        telemetryUrls: {
          load: async tt => (await lh.d.getReplaySegmentUrls(Rt, pt, ht, [], tt)).telemetrySegments,
          maxSequences: dt.h
        }
      })), [pt, ht]);
      return (0, Lt.useEffect)((() => {
        let tt = !1;
        return Gt({
          status: "loading"
        }), (0, Xt.A)({
          getReplay: () => lh.d.getReplay(Rt, pt, ht),
          loadDomEvents: Xt.v,
          onPreparing: () => {
            Gt({
              status: "preparing"
            })
          },
          wait: tt => new Promise((pt => {
            setTimeout(pt, tt)
          })),
          isCancelled: () => tt
        }).then((pt => {
          if (!tt && null !== pt) {
            const tt = (0, Xt.u)(pt.replay, pt.domEvents, (tt => bt("studio:replayVisit", {
              number: tt
            })));
            Gt({
              status: "loaded",
              value: tt
            })
          }
        })).catch((pt => {
          console.error("Failed to load studio replay", pt), tt || Gt({
            status: "error",
            message: (0, Xt.p)(pt, bt("studio:replayLoadFailed"))
          })
        })), () => {
          tt = !0
        }
      }), [pt, ht, et]), "loading" === Ut.status ? (0, Kt.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, Kt.jsx)(Ct.b, {})
      }) : "preparing" === Ut.status ? (0, Kt.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, Kt.jsx)(Ct.b, {}), bt("studio:replayPreparing")]
      }) : "error" === Ut.status ? (0, Kt.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [Ut.message, (0, Kt.jsx)(jt.S, {
          onClick: () => {
            kt((tt => tt + 1))
          },
          children: bt("general:tryAgain")
        })]
      }) : (0, Kt.jsx)(jh, {
        className: "StudioReplayPlayer",
        data: Ut.value,
        labels: mt,
        options: Tt,
        autoPlay: At || et > 0
      })
    }

    function dh(tt) {
      let {
        onPlay: pt
      } = tt;
      const {
        t: ht
      } = (0, Dt.A)();
      return (0, Kt.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": ht("general:play"),
        onClick: pt,
        children: (0, Kt.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, Kt.jsx)(lt.e, {
            name: "play"
          })
        })
      })
    }
    const Wh = Xt.L.replay,
      uh = Xt.L.filters,
      Ph = Xt.L.endedAt,
      gh = {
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
      Fh = {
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

    function nh(tt) {
      let {
        item: pt,
        selected: ht,
        onSelect: Lt
      } = tt;
      const {
        t: Rt
      } = (0, Dt.A)(), bt = (0, Xt.r)(pt);
      return (0, Kt.jsxs)("button", {
        type: "button",
        className: At()("StudioReplayListItem", {
          StudioReplayListItemSelected: ht
        }),
        onClick: Lt,
        children: [(0, Kt.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, Kt.jsx)("span", {
            children: (0, Xt.m)(pt.startedAtMs)
          }), (0, Kt.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: qt(pt.inGameDurationMs)
          })]
        }), bt.length > 0 && (0, Kt.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: bt.map((tt => (0, Kt.jsx)("span", {
            className: At()("StudioReplayTag", `StudioReplayTag-${tt}`),
            children: Rt(Fh[tt])
          }, tt)))
        })]
      })
    }

    function vh(tt) {
      let {
        gameAnalyticsId: pt,
        userContext: ht,
        availability: Lt
      } = tt;
      const {
        t: Rt
      } = (0, Dt.A)();
      return "on" === Lt ? (0, Kt.jsx)(Zh, {
        gameAnalyticsId: pt,
        userContext: ht
      }) : "failed" === Lt ? (0, Kt.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Kt.jsx)(lt.e, {
          name: "face-dizzy"
        }), Rt("studio:replaysStartFailed"), (0, Kt.jsx)(jt.S, {
          onClick: () => {
            Bt.d.startNow()
          },
          children: Rt("general:tryAgain")
        })]
      }) : (0, Kt.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, Kt.jsx)(Ct.b, {})
      })
    }

    function Zh(tt) {
      var pt, ht;
      let {
        gameAnalyticsId: Rt,
        userContext: bt
      } = tt;
      const {
        t: Ut
      } = (0, Dt.A)(), Gt = function(tt, pt) {
        const {
          t: ht
        } = (0, Dt.A)(), [Rt, At] = (0, Lt.useState)({
          status: "loading"
        });
        return (0, Lt.useEffect)((() => {
          let Lt = !1;
          return At({
            status: "loading"
          }), lh.d.listReplays(pt, tt).then((tt => {
            Lt || At({
              status: "loaded",
              value: tt
            })
          })).catch((tt => {
            console.error("Failed to list studio replays", tt), Lt || At({
              status: "error",
              message: (0, Xt.p)(tt, ht("studio:replaysLoadFailed"))
            })
          })), () => {
            Lt = !0
          }
        }), [tt]), Rt
      }(Rt, bt), [et, kt] = (0, Mt.l)(), mt = (0, Xt.I)(et.get(uh)), Tt = (0, Xt.H)(et.get(Ph)), Ot = et.get(Wh), rt = "loaded" === Gt.status ? (0, Xt.b)(Gt.value.recordings, mt, Tt) : [], ft = "loaded" === Gt.status ? (0, Xt.P)(Gt.value.recordings, rt, Ot) : [], it = null !== (pt = null !== Ot && void 0 !== Ot ? Ot : null === (ht = ft[0]) || void 0 === ht ? void 0 : ht.recordingId) && void 0 !== pt ? pt : null, [qt, ot] = (0, Lt.useState)(Ot), [It, Qt] = (0, Lt.useState)(!1), Yt = (0, Lt.useRef)(null), Bt = (0, Lt.useRef)(null !== Ot), dt = (0, Lt.useRef)(null);

      function Wt(tt) {
        tt === qt && tt === it || (dt.current = null, Bt.current = !0, Qt(!0), ot(tt), kt((pt => {
          (0, Mt.h)(pt, Wh, tt)
        }), {
          push: !0
        }))
      }

      function ut(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        it !== qt && (dt.current = it), kt((ht => {
          (0, Mt.h)(ht, Wh, it), (0, Mt.h)(ht, uh, (0, Xt.j)(tt)), pt && (0, Mt.h)(ht, Ph, null)
        }))
      }
      if ((0, Lt.useEffect)((() => {
          null !== Ot && Ot !== dt.current && ot(Ot)
        }), [Ot]), (0, Lt.useEffect)((() => {
          Bt.current && null !== Yt.current && (Bt.current = !1, Yt.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [qt, Gt.status]), "loading" === Gt.status) return (0, Kt.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, Kt.jsx)(Ct.b, {})
      });
      if ("error" === Gt.status) return (0, Kt.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Kt.jsx)(lt.e, {
          name: "face-dizzy"
        }), Gt.message]
      });
      const {
        recordings: Pt,
        dailyQuota: gt
      } = Gt.value;
      if (0 === Pt.length) return (0, Kt.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Kt.jsx)(lt.e, {
          name: "video"
        }), Ut(0 === gt ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const Ft = Xt.J.filter((tt => Pt.some((pt => (0, Xt.D)(pt, tt))))),
        nt = it !== qt;
      return (0, Kt.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, Kt.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== Tt && (0, Kt.jsxs)(jt.S, {
            active: !0,
            onClick: () => {
              ut(mt, !0)
            },
            children: [Ut("studio:replaysFilterEndedAt", {
              minutes: (0, st.x)(Tt.minute, Tt.orLonger ? Tt.minute : 1 / 0)
            }), (0, Kt.jsx)(lt.e, {
              name: "xmark"
            })]
          }), Ft.map((tt => (0, Kt.jsx)(jt.S, {
            active: mt.includes(tt),
            onClick: () => {
              ! function(tt) {
                ut(mt.includes(tt) ? mt.filter((pt => pt !== tt)) : [...mt, tt])
              }(tt)
            },
            children: Ut(gh[tt])
          }, tt))), gt > 0 && (0, Kt.jsx)("span", {
            className: "StudioReplaysQuota",
            children: Ut("studio:replaysQuota", {
              count: gt
            })
          })]
        }), (0, Kt.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, Kt.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === rt.length && (0, Kt.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [Ut("studio:replaysNoMatch"), (0, Kt.jsx)(jt.S, {
                onClick: () => {
                  ut([], !0)
                },
                children: Ut("studio:replaysClearFilters")
              })]
            }), ft.map((tt => (0, Kt.jsx)(nh, {
              item: tt,
              selected: tt.recordingId === it,
              onSelect: () => {
                Wt(tt.recordingId)
              }
            }, tt.recordingId)))]
          }), null !== it && (0, Kt.jsxs)("div", {
            ref: Yt,
            className: At()("StudioReplayViewer", {
              StudioReplayViewerWaiting: nt
            }),
            children: [!nt && (0, Kt.jsx)(sh, {
              gameAnalyticsId: Rt,
              recordingId: it,
              userContext: bt,
              autoPlay: It
            }, it), nt && (0, Kt.jsx)(dh, {
              onPlay: () => {
                Wt(it)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);