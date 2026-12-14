export const id = 315;
export const ids = [315];
export const modules = {
  41760: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      default: () => zN
    });
    var dT = NT(78),
      yT = NT(1318),
      rT = NT.n(yT);
    const xT = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      YT = 3e3;

    function GT(TT) {
      return TT.down && TT.inPlay && !TT.bound
    }

    function oT(TT, wT) {
      let NT = 0,
        dT = TT.length;
      for (; NT < dT;) {
        const yT = NT + dT >> 1;
        TT[yT].atMs <= wT ? NT = yT + 1 : dT = yT
      }
      return NT - 1
    }

    function VT(TT) {
      let {
        code: wT,
        unbound: NT
      } = TT;
      return `${wT}:${NT}`
    }

    function hT(TT, wT) {
      return wT[1] - TT[1] || (TT[0] < wT[0] ? -1 : 1)
    }
    const mT = {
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

    function WT(TT) {
      var wT;
      const NT = mT[TT];
      if (void 0 !== NT) return NT;
      const dT = null !== (wT = /^(?:Key|Digit)(.)$/.exec(TT)) && void 0 !== wT ? wT : /^Numpad(.+)$/.exec(TT);
      return null !== dT ? TT.startsWith("Numpad") ? `Num ${dT[1]}` : dT[1] : TT
    }
    const BT = 250,
      FT = 60;
    var RT = NT(1513);
    const ST = 6;

    function AT(TT) {
      const wT = Math.max(0, Math.floor(TT / 1e3)),
        NT = Math.floor(wT / 3600),
        dT = Math.floor(wT % 3600 / 60),
        yT = String(wT % 60).padStart(2, "0");
      return NT > 0 ? `${NT}:${String(dT).padStart(2,"0")}:${yT}` : `${dT}:${yT}`
    }

    function DT(TT, wT) {
      return getComputedStyle(TT).getPropertyValue(wT).trim()
    }

    function MT(TT, wT) {
      switch (TT.kind) {
        case "note":
          return TT.label;
        case "hidden":
          return wT.tabHidden;
        default:
          return wT[TT.kind]
      }
    }

    function uT(TT) {
      let {
        draw: wT,
        className: NT
      } = TT;
      const yT = (0, dT.useRef)(null);
      return (0, dT.useEffect)((() => {
        const TT = yT.current,
          NT = TT.getContext("2d");
        if (null === wT || null === NT) return;
        const {
          clientWidth: dT,
          clientHeight: rT
        } = TT, xT = window.devicePixelRatio;
        TT.width = Math.round(dT * xT), TT.height = Math.round(rT * xT), NT.setTransform(xT, 0, 0, xT, 0, 0), wT(NT, dT, rT, TT)
      }), [wT]), (0, RT.jsx)("canvas", {
        ref: yT,
        className: NT
      })
    }

    function fT(TT) {
      let {
        controller: wT,
        frames: NT,
        input: yT,
        markers: rT,
        inactiveRanges: xT,
        videoGaps: oT,
        labels: VT
      } = TT;
      const {
        timeline: mT
      } = wT, fT = (0, dT.useRef)(null), [kT, XT] = (0, dT.useState)(0), [UT, lT] = (0, dT.useState)(null), bT = (0, dT.useRef)(null), gT = Math.max(1, mT.durationMs);
      ! function(TT, wT, NT) {
        (0, dT.useEffect)((() => {
          let dT = 0,
            yT = NaN;
          const rT = () => {
            var xT;
            dT = requestAnimationFrame(rT);
            const YT = (null !== (xT = wT.current) && void 0 !== xT ? xT : TT.getPositionMs()) / Math.max(1, TT.timeline.durationMs) * 100;
            YT !== yT && (yT = YT, NT.current.style.setProperty("--brv-position", `${YT}%`))
          };
          return rT(), () => {
            cancelAnimationFrame(dT)
          }
        }), [TT])
      }(wT, bT, fT), (0, dT.useEffect)((() => {
        const TT = fT.current,
          wT = new ResizeObserver((() => {
            XT(TT.clientWidth)
          }));
        return wT.observe(TT), () => {
          wT.disconnect()
        }
      }), []);
      const eT = (0, dT.useMemo)((() => 0 === kT ? null : function(TT, wT, NT) {
          const dT = Math.max(1, Math.min(NT, Math.floor(wT.durationMs / BT))),
            yT = wT.durationMs / dT,
            rT = new Array(dT).fill(0);
          for (const xT of TT) wT.contains(xT.atMs) && rT[Math.min(dT - 1, Math.floor(wT.toPosition(xT.atMs) / yT))]++;
          return {
            bucketMs: yT,
            fps: rT.map((TT => 0 === TT ? null : 1e3 * TT / yT))
          }
        }(NT, mT, Math.round(kT))), [NT, mT, kT]),
        LT = wT.lowFps,
        ET = (0, dT.useMemo)((() => null === eT ? null : (TT, wT, NT, dT) => {
          ! function(TT, wT, NT, dT, yT, rT) {
            TT.clearRect(0, 0, NT, dT);
            const xT = NT / wT.fps.length;
            wT.fps.forEach(((wT, NT) => {
              if (null === wT) return;
              const YT = Math.max(1, Math.min(wT, FT) / FT * dT);
              TT.fillStyle = wT < yT ? rT.lowFps : rT.fps, TT.fillRect(NT * xT, dT - YT, Math.max(1, xT), YT)
            }))
          }(TT, eT, wT, NT, LT, {
            fps: DT(dT, "--brv-fps"),
            lowFps: DT(dT, "--brv-low-fps")
          })
        }), [eT, LT]),
        iT = (0, dT.useMemo)((() => {
          if (0 === kT || !yT.inputRecorded) return null;
          const TT = function(TT, wT, NT) {
            const dT = Math.max(1, wT.durationMs) / NT,
              yT = new Array(NT).fill(0),
              rT = new Array(NT).fill(0);
            for (const xT of TT) {
              if (!xT.down || !wT.contains(xT.atMs)) continue;
              const TT = Math.min(NT - 1, Math.floor(wT.toPosition(xT.atMs) / dT));
              yT[TT]++, GT(xT) && rT[TT]++
            }
            return {
              presses: yT,
              unbound: rT
            }
          }(yT.keys, mT, Math.max(1, Math.round(kT)));
          return (wT, NT, dT, yT) => {
            ! function(TT, wT, NT, dT, yT) {
              TT.clearRect(0, 0, NT, dT);
              const rT = NT / wT.presses.length;
              wT.presses.forEach(((NT, xT) => {
                if (0 === NT) return;
                const YT = wT.unbound[xT] > 0;
                TT.globalAlpha = YT ? 1 : Math.min(1, .35 + .15 * NT), TT.fillStyle = YT ? yT.unbound : yT.presses, TT.fillRect(xT * rT, 0, Math.max(YT ? 2 : 1, rT), dT)
              })), TT.globalAlpha = 1
            }(wT, TT, NT, dT, {
              presses: DT(yT, "--brv-key-press"),
              unbound: DT(yT, "--brv-key-unbound")
            })
          }
        }), [yT, mT, kT]),
        cT = (0, dT.useMemo)((() => function(TT) {
          const wT = [];
          for (const dT of TT) {
            var NT;
            if (!GT(dT)) continue;
            let TT = wT.at(-1);
            (void 0 === TT || dT.atMs - TT.endMs > YT) && (TT = {
              startMs: dT.atMs,
              endMs: dT.atMs,
              counts: new Map
            }, wT.push(TT)), TT.endMs = dT.atMs, TT.counts.set(dT.code, (null !== (NT = TT.counts.get(dT.code)) && void 0 !== NT ? NT : 0) + 1)
          }
          return wT.map((TT => {
            let {
              startMs: wT,
              endMs: NT,
              counts: dT
            } = TT;
            return {
              startMs: wT,
              endMs: NT,
              keys: [...dT].sort(hT)
            }
          }))
        }(yT.keys.filter((TT => mT.contains(TT.atMs))))), [yT.keys, mT]),
        KT = TT => mT.toPosition(TT) / gT * 100,
        jT = TT => KT(TT) / 100 * kT,
        PT = TT => {
          const wT = fT.current.getBoundingClientRect();
          return {
            px: TT - wT.left,
            positionMs: Math.max(0, Math.min(wT.width, TT - wT.left)) / wT.width * gT
          }
        },
        qT = null === UT || 0 === kT ? null : {
          px: UT,
          positionMs: Math.max(0, Math.min(kT, UT)) / kT * gT
        },
        zT = null === qT || null === eT ? null : function(TT, wT) {
          const NT = Math.max(0, Math.min(TT.fps.length - 1, Math.floor(wT / TT.bucketMs))),
            dT = TT.fps[NT];
          return null === dT ? null : Math.round(dT)
        }(eT, qT.positionMs),
        sT = null !== qT && oT.some((TT => qT.px >= jT(TT.startMs) && qT.px < jT(TT.endMs))),
        aT = null === qT ? void 0 : rT.find((TT => {
          var wT;
          return qT.px >= jT(TT.atMs) - ST && qT.px <= jT(null !== (wT = TT.endMs) && void 0 !== wT ? wT : TT.atMs) + ST
        })),
        pT = null === qT ? void 0 : cT.find((TT => qT.px >= jT(TT.startMs) - ST && qT.px <= jT(TT.endMs) + ST));
      return (0, RT.jsxs)("div", {
        ref: fT,
        className: yT.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: TT => {
          TT.currentTarget.setPointerCapture(TT.pointerId);
          const wT = PT(TT.clientX);
          lT(wT.px), bT.current = wT.positionMs
        },
        onPointerMove: TT => {
          const wT = PT(TT.clientX);
          lT(wT.px), null !== bT.current && (bT.current = wT.positionMs)
        },
        onPointerUp: TT => {
          null !== bT.current && (wT.seekToPosition(PT(TT.clientX).positionMs), bT.current = null)
        },
        onPointerCancel: () => {
          bT.current = null, lT(null)
        },
        onPointerLeave: () => {
          lT(null)
        },
        children: [(0, RT.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, RT.jsx)(uT, {
            draw: ET,
            className: "brv-seekbar-canvas"
          }), xT.map((TT => {
            const wT = KT(TT.startMs);
            return (0, RT.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${wT}%`,
                width: KT(TT.endMs) - wT + "%"
              }
            }, TT.startMs)
          })), oT.map((TT => {
            const wT = KT(TT.startMs);
            return (0, RT.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${wT}%`,
                width: KT(TT.endMs) - wT + "%"
              }
            }, TT.startMs)
          })), (0, RT.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== qT && (0, RT.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: qT.px
            }
          })]
        }), yT.inputRecorded && (0, RT.jsx)(uT, {
          draw: iT,
          className: "brv-seekbar-input"
        }), (0, RT.jsx)("div", {
          className: "brv-seekbar-markers",
          children: rT.map(((TT, wT) => {
            var NT;
            const dT = KT(TT.atMs),
              yT = void 0 !== TT.endMs;
            return (0, RT.jsx)("div", {
              className: `brv-marker brv-marker-${TT.kind}${yT?" brv-marker-range":""}`,
              style: {
                left: `${dT}%`,
                width: yT ? KT(null !== (NT = TT.endMs) && void 0 !== NT ? NT : TT.atMs) - dT + "%" : void 0
              }
            }, wT)
          }))
        }), (0, RT.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== qT && (0, RT.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: qT.px
          },
          children: [AT(qT.positionMs), null !== zT && ` \xb7 ${VT.fps(zT)}`, void 0 !== aT && ` \xb7 ${MT(aT,VT)}`, sT && ` \xb7 ${VT.videoGap}`, void 0 !== pT && ` \xb7 ${VT.unboundKeys((nT=pT.keys,nT.map((TT=>{let[wT,NT]=TT;return NT>1?`${WT(wT)} \xd7${NT}`:WT(wT)})).join(", ")))}`]
        })]
      });
      var nT
    }
    var kT = NT(6759),
      XT = NT(1414),
      UT = NT(6527),
      lT = NT(1842),
      bT = NT(1828),
      gT = NT(1763),
      eT = NT(8874),
      LT = NT(7492),
      ET = NT(7487);
    const iT = [.5, 1, 2, 4, 8, 16];
    var cT = NT(41762);

    function KT(TT) {
      const wT = TT.filter((TT => TT.endMs > TT.startMs)).sort(((TT, wT) => TT.startMs - wT.startMs)),
        NT = [];
      for (const dT of wT) {
        const TT = NT.at(-1);
        void 0 !== TT && dT.startMs <= TT.endMs ? TT.endMs = Math.max(TT.endMs, dT.endMs) : NT.push({
          ...dT
        })
      }
      return NT
    }
    class jT {
      constructor(TT) {
        this.Am = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.Am = KT(TT), this.positionStarts = [];
        let wT = 0;
        for (const NT of this.Am) this.positionStarts.push(wT), wT += NT.endMs - NT.startMs;
        this.durationMs = wT
      }
      get startMs() {
        var TT, wT;
        return null !== (TT = null === (wT = this.Am[0]) || void 0 === wT ? void 0 : wT.startMs) && void 0 !== TT ? TT : 0
      }
      get endMs() {
        var TT, wT;
        return null !== (TT = null === (wT = this.Am.at(-1)) || void 0 === wT ? void 0 : wT.endMs) && void 0 !== TT ? TT : 0
      }
      toPosition(TT) {
        for (let wT = 0; wT < this.Am.length; wT++) {
          const NT = this.Am[wT];
          if (TT < NT.endMs) return this.positionStarts[wT] + Math.max(0, TT - NT.startMs)
        }
        return this.durationMs
      }
      toTime(TT) {
        const wT = Math.max(0, Math.min(this.durationMs, TT));
        for (let NT = this.Am.length - 1; NT >= 0; NT--)
          if (wT >= this.positionStarts[NT]) return this.Am[NT].startMs + (wT - this.positionStarts[NT]);
        return this.startMs
      }
      contains(TT) {
        return this.Am.some((wT => TT >= wT.startMs && TT < wT.endMs))
      }
      nextPlayableTime(TT) {
        for (const wT of this.Am) {
          if (TT < wT.startMs) return wT.startMs;
          if (TT < wT.endMs) return TT
        }
        return null
      }
    }

    function PT(TT) {
      return [...TT].sort(((TT, wT) => TT.startMs - wT.startMs))
    }

    function qT(TT, wT) {
      let NT = 1 / 0,
        dT = -1 / 0;
      const yT = TT => {
        NT = Math.min(NT, TT), dT = Math.max(dT, TT)
      };
      for (const rT of [...TT.videoSegments, ...TT.telemetryChunks]) yT(rT.startMs), yT(rT.endMs);
      for (const rT of TT.domEvents) yT(wT.toEpoch(rT.timestamp));
      return NT < dT ? {
        startMs: NT,
        endMs: dT
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class zT {
      constructor(TT, wT) {
        this.wallNowMs = wT, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = TT, this.anchorWallMs = wT()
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
      timeAtWall(TT) {
        return this.playingState ? this.anchorTimeMs + (TT - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(TT) {
        this.anchorTimeMs = TT, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(TT) {
        this.reanchor(), this.speedState = TT
      }
      reanchor() {
        const TT = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(TT), this.anchorWallMs = TT
      }
    }
    const sT = "bloxd-clock";
    class aT {
      constructor(TT) {
        this.samples = void 0, this.samples = [];
        for (const NT of TT) {
          var wT;
          const TT = NT.data;
          NT.type === cT.b.Custom && (null === TT || void 0 === TT ? void 0 : TT.tag) === sT && "number" === typeof(null === (wT = TT.payload) || void 0 === wT ? void 0 : wT.epochMs) && this.samples.push({
            domMs: NT.timestamp,
            offsetMs: TT.payload.epochMs - NT.timestamp
          })
        }
        this.samples.sort(((TT, wT) => TT.domMs - wT.domMs))
      }
      toEpoch(TT) {
        return TT + this.offsetAtDom(TT)
      }
      toDom(TT) {
        return TT - this.offsetAtDom(TT)
      }
      offsetAtDom(TT) {
        var wT, NT;
        let dT = 0,
          yT = this.samples.length - 1;
        for (; dT < yT;) {
          const wT = Math.ceil((dT + yT) / 2);
          this.samples[wT].domMs <= TT ? dT = wT : yT = wT - 1
        }
        return null !== (wT = null === (NT = this.samples[dT]) || void 0 === NT ? void 0 : NT.offsetMs) && void 0 !== wT ? wT : 0
      }
    }
    const pT = new Set([cT.e.MouseMove, cT.e.MouseInteraction, cT.e.Scroll, cT.e.Input, cT.e.TouchMove, cT.e.Drag]),
      nT = "bloxd-active",
      vT = "player_death",
      JT = "error",
      OT = {
        $exception: "error",
        [JT]: "error",
        death: "death",
        [vT]: "death"
      };

    function CT(TT, wT, NT) {
      return function(TT, wT) {
        const NT = [];
        for (const dT of TT) {
          let TT = dT.startMs;
          for (const yT of wT) yT.endMs <= TT || yT.startMs >= dT.endMs || (yT.startMs > TT && NT.push({
            startMs: TT,
            endMs: yT.startMs
          }), TT = Math.max(TT, yT.endMs));
          TT < dT.endMs && NT.push({
            startMs: TT,
            endMs: dT.endMs
          })
        }
        return NT
      }(function(TT) {
        const wT = [];
        for (const NT of TT) {
          const TT = wT.at(-1);
          void 0 !== TT && NT.atMs - TT.endMs <= 5e3 ? TT.endMs = NT.atMs : wT.push({
            startMs: NT.atMs,
            endMs: NT.atMs
          })
        }
        return wT
      }(TT), KT([...wT, ...NT])).filter((TT => TT.endMs - TT.startMs >= 1e3))
    }

    function ZT(TT) {
      var wT, NT, dT;
      return TT.type === cT.b.IncrementalSnapshot ? pT.has(null !== (NT = null === (dT = TT.data) || void 0 === dT ? void 0 : dT.source) && void 0 !== NT ? NT : -1) : TT.type === cT.b.Custom && (null === (wT = TT.data) || void 0 === wT ? void 0 : wT.tag) === nT
    }
    const IT = {
        [cT.h.MouseDown]: "mouse",
        [cT.h.TouchStart]: "touch"
      },
      tT = {
        [cT.h.MouseUp]: "mouse",
        [cT.h.TouchEnd]: "touch",
        [cT.h.TouchCancel]: "touch"
      };

    function QT(TT) {
      var wT, NT;
      const dT = TT.data;
      if (TT.type !== cT.b.IncrementalSnapshot || (null === dT || void 0 === dT ? void 0 : dT.source) !== cT.e.MouseInteraction) return null;
      const yT = IT[null !== (wT = dT.type) && void 0 !== wT ? wT : -1],
        rT = null !== yT && void 0 !== yT ? yT : tT[null !== (NT = dT.type) && void 0 !== NT ? NT : -1];
      return void 0 === rT ? null : {
        kind: 1 === dT.pointerType ? "touch" : rT,
        change: void 0 === yT ? -1 : 1
      }
    }

    function HT(TT) {
      var wT;
      return TT.type === cT.b.IncrementalSnapshot && (null === (wT = TT.data) || void 0 === wT ? void 0 : wT.source) === cT.e.Scroll
    }

    function Tw(TT, wT, NT) {
      const dT = [],
        yT = {},
        rT = (TT, wT) => {
          const NT = yT[TT];
          void 0 !== NT && (dT.push({
            startMs: NT.sinceMs,
            endMs: Math.min(wT, NT.sinceMs + 6e4)
          }), delete yT[TT])
        };
      let xT = 0;
      const YT = TT => {
        for (; xT < NT.length && NT[xT].startMs <= TT; xT++) rT("mouse", NT[xT].startMs), rT("touch", NT[xT].startMs)
      };
      for (const GT of TT) {
        const TT = wT.toEpoch(GT.timestamp);
        YT(TT);
        for (const wT of ["mouse", "touch"]) void 0 !== yT[wT] && TT - yT[wT].sinceMs > 6e4 && rT(wT, TT);
        if (HT(GT)) rT("touch", TT);
        else {
          const wT = QT(GT),
            NT = null === wT ? void 0 : yT[wT.kind];
          1 === (null === wT || void 0 === wT ? void 0 : wT.change) && void 0 === NT ? yT[wT.kind] = {
            count: 1,
            sinceMs: TT
          } : null !== wT && void 0 !== NT && (NT.count += wT.change, 0 === NT.count && rT(wT.kind, TT))
        }
        ZT(GT) && dT.push({
          startMs: TT,
          endMs: TT
        })
      }
      return YT(1 / 0), rT("mouse", 1 / 0), rT("touch", 1 / 0), dT.sort(((TT, wT) => TT.startMs - wT.startMs))
    }

    function ww(TT, wT) {
      const NT = [];
      for (const xT of TT)
        if (xT.type === cT.b.Custom) {
          var dT;
          const TT = null === (dT = xT.data) || void 0 === dT ? void 0 : dT.tag,
            yT = void 0 === TT ? void 0 : OT[TT];
          void 0 !== yT && NT.push({
            kind: yT,
            atMs: wT.toEpoch(xT.timestamp)
          })
        } else if (xT.type === cT.b.Plugin) {
        var yT, rT;
        const TT = xT.data;
        "rrweb/console@1" !== (null === TT || void 0 === TT ? void 0 : TT.plugin) || "error" !== (null === (yT = TT.payload) || void 0 === yT ? void 0 : yT.level) && "assert" !== (null === (rT = TT.payload) || void 0 === rT ? void 0 : rT.level) || NT.push({
          kind: "error",
          atMs: wT.toEpoch(xT.timestamp)
        })
      }
      return NT
    }
    const Nw = 3e6;
    class dw {
      constructor(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Nw;
        this.fetchUrls = TT, this.onUrls = wT, this.wallNowMs = NT, this.refreshableAfterMs = dT, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = NT()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const TT = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        TT > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), TT) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(TT) {
        this.inFlight = !0;
        const wT = this.wallNowMs();
        this.lastRefreshWallMs = wT;
        let NT = !1;
        TT().then((TT => {
          this.destroyed || (this.urlsFetchedAtWallMs = wT, this.onUrls(TT))
        })).catch((TT => {
          console.error("Failed to refresh the replay's URLs.", TT), NT = !0
        })).finally((() => {
          this.inFlight = !1, NT && this.request()
        }))
      }
    }
    class yw {
      constructor(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Nw;
        this.source = TT, this.description = wT, this.wallNowMs = NT, this.refreshableAfterMs = dT, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(TT) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const wT = this.wallNowMs();
        for (const NT of TT) this.entries.set(NT.sequence, {
          urls: NT,
          fetchedAtWallMs: wT
        })
      }
      get(TT) {
        const wT = this.getFresh(TT);
        return null !== wT ? wT : null === this.source || this.unavailable.has(TT) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(TT) {
        return null === this.getFresh(TT) && !this.unavailable.has(TT)
      }
      request(TT) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const wT = TT.filter((TT => this.needs(TT)));
        wT.length > 0 && this.fetch(this.source, wT.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(TT) {
        const wT = this.entries.get(TT);
        return void 0 === wT ? null : null === this.source || this.wallNowMs() - wT.fetchedAtWallMs < this.refreshableAfterMs ? wT.urls : null
      }
      fetch(TT, wT) {
        this.inFlight = !0;
        const NT = this.wallNowMs();
        TT.load(wT).then((TT => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const dT = new Set;
          for (const wT of TT) this.entries.set(wT.sequence, {
            urls: wT,
            fetchedAtWallMs: NT
          }), dT.add(wT.sequence);
          for (const NT of wT) dT.has(NT) || (console.warn(`Replay sequence ${NT} has no ${this.description}.`), this.unavailable.add(NT))
        })).catch((TT => {
          console.error(`Failed to fetch the replay's ${this.description}.`, TT), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class rw {
      constructor(TT, wT, NT, dT) {
        let yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          rT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          xT = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Nw;
        this.load = wT, this.onLoaded = NT, this.onFailed = dT, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = xw([]), this.hidden = [], this.destroyed = !1, this.chunks = [...TT].sort(((TT, wT) => TT.startMs - wT.startMs)).map((TT => ({
          chunk: TT,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new yw(yT, "telemetry URLs", rT, xT), this.urls.reset(ow(TT))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((TT => "loaded" === TT.status)).length
      }
      update(TT, wT, NT) {
        if (null === this.load || this.destroyed) return;
        const dT = wT.toPosition(TT),
          yT = wT.toTime(dT - 1e4),
          rT = wT.toTime(dT + 6e4 * Math.max(1, NT)),
          xT = wT.toTime(dT + 12e4 * Math.max(1, NT)),
          YT = this.chunks.filter((TT => "idle" === TT.status && TT.chunk.endMs >= yT && TT.chunk.startMs <= xT)).sort(((wT, NT) => Vw(TT, wT.chunk) - Vw(TT, NT.chunk)));
        this.urls.request(YT.flatMap((TT => {
          var wT;
          let {
            chunk: NT
          } = TT;
          return null !== (wT = NT.sequence) && void 0 !== wT ? wT : []
        })));
        for (const GT of YT) {
          if (this.loading >= 3) return;
          const TT = GT.chunk.startMs <= rT ? this.getUrl(GT.chunk) : null;
          null !== TT && this.startLoad(GT, TT, this.load)
        }
      }
      replaceUrls(TT) {
        this.urls.reset(ow(TT));
        for (const wT of this.chunks) {
          const NT = TT.find((TT => TT.startMs === wT.chunk.startMs && TT.endMs === wT.chunk.endMs));
          void 0 !== NT && (wT.chunk = NT, "failed" === wT.status && (wT.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(TT) {
        var wT;
        if (void 0 === TT.sequence) return null !== (wT = TT.url) && void 0 !== wT ? wT : null;
        const NT = this.urls.get(TT.sequence);
        return "string" === typeof NT ? null : NT.url
      }
      startLoad(TT, wT, NT) {
        TT.status = "loading", TT.attempts++, this.loading++, NT(wT).then((wT => {
          this.destroyed || (TT.status = "loaded", TT.telemetry = wT, this.merge(), this.onLoaded())
        })).catch((wT => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${TT.chunk.startMs}-${TT.chunk.endMs}.`, wT), TT.status = TT.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const TT = function(TT) {
          const wT = [];
          let NT = !1;
          for (const dT of TT) {
            const TT = wT.at(-1);
            if (null === dT.telemetry) {
              NT = !1;
              continue
            }
            const yT = Yw(dT.telemetry, dT.chunk);
            void 0 !== TT && NT && dT.chunk.startMs <= TT.endMs + 1e3 ? (TT.telemetry.push(yT), TT.endMs = dT.chunk.endMs) : (wT.push({
              telemetry: [yT],
              endMs: dT.chunk.endMs
            }), NT = !0)
          }
          return wT.map((TT => ({
            telemetry: Gw(xw(TT.telemetry), TT.endMs),
            endMs: TT.endMs
          })))
        }(this.chunks);
        this.merged = xw(TT.map((TT => TT.telemetry))), this.hidden = TT.flatMap((TT => function(TT, wT) {
          const NT = [];
          let dT = null;
          for (const {
              atMs: yT,
              event: rT
            }
            of TT.events) "hidden" === rT && null === dT ? dT = yT : "visible" === rT && null !== dT && (NT.push({
            startMs: dT,
            endMs: yT
          }), dT = null);
          return null !== dT && NT.push({
            startMs: dT,
            endMs: wT
          }), KT(NT)
        }(TT.telemetry, TT.endMs)))
      }
    }

    function xw(TT) {
      return {
        inputRecorded: TT.some((TT => TT.keys.length > 0)),
        frames: TT.flatMap((TT => TT.frames)),
        states: TT.flatMap((TT => TT.states)),
        events: TT.flatMap((TT => TT.events)),
        actions: TT.flatMap((TT => TT.actions)),
        keys: TT.flatMap((TT => TT.keys))
      }
    }

    function Yw(TT, wT) {
      const {
        actions: NT
      } = TT;
      return !TT.inputRecorded || NT.length > 0 && NT[0].atMs <= wT.startMs + 1 ? TT : {
        ...TT,
        actions: [{
          atMs: wT.startMs,
          bits: 0
        }, ...NT]
      }
    }

    function Gw(TT, wT) {
      const NT = TT.actions.at(-1);
      return void 0 === NT || 0 === NT.bits ? TT : {
        ...TT,
        actions: [...TT.actions, {
          atMs: wT,
          bits: 0
        }]
      }
    }

    function ow(TT) {
      return TT.flatMap((TT => {
        let {
          sequence: wT,
          url: NT
        } = TT;
        return void 0 === wT || void 0 === NT ? [] : [{
          sequence: wT,
          url: NT
        }]
      }))
    }

    function Vw(TT, wT) {
      return TT < wT.startMs ? wT.startMs - TT : TT > wT.endMs ? 2 * (TT - wT.endMs) : 0
    }
    class hw {
      constructor(TT, wT, NT, dT) {
        this.data = TT, this.domClock = wT, this.timeline = NT, this.options = dT, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new rw(TT.telemetryChunks, dT.loadTelemetryChunk, (() => {
          this.rebuild()
        }), dT.onTelemetryFailed, dT.telemetryUrls), this.rebuild()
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
      update(TT, wT) {
        this.telemetry.update(TT, this.timeline, wT)
      }
      replaceTelemetryUrls(TT) {
        this.telemetry.replaceUrls(TT)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(TT) {
        return this.telemetry.hiddenRanges.some(mw(TT))
      }
      isVideoGapAt(TT) {
        return this.videoGapRanges.some(mw(TT))
      }
      rebuild() {
        const TT = this.telemetry.telemetry,
          wT = this.telemetry.hiddenRanges;
        var NT, dT;
        this.videoGapRanges = CT(TT.frames, this.data.videoSegments, wT), null !== this.activity && (NT = this.activity.hidden, dT = wT, NT.length === dT.length && NT.every(((TT, wT) => TT.startMs === dT[wT].startMs && TT.endMs === dT[wT].endMs))) || (this.activity = {
          hidden: wT,
          Am: Tw(this.data.domEvents, this.domClock, wT)
        }), this.inactiveRangeList = function(TT, wT, NT, dT) {
          const yT = [...wT];
          if (TT.length > 0) {
            let wT = NT.startMs;
            for (const rT of [...TT, {
                startMs: NT.endMs,
                endMs: NT.endMs
              }]) {
              const TT = rT.startMs - 1e3;
              TT - wT >= dT && yT.push({
                startMs: wT,
                endMs: TT
              }), wT = Math.max(wT, rT.endMs)
            }
          }
          return KT(yT).filter((TT => TT.endMs - TT.startMs >= dT))
        }(this.activity.Am, wT, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(TT) {
          const {
            timeline: wT
          } = TT;
          return [...ww(TT.domEvents, TT.domClock), ...TT.telemetry.events.filter((TT => {
            let {
              event: wT
            } = TT;
            return "contextLost" === wT
          })).map((TT => {
            let {
              atMs: wT
            } = TT;
            return {
              kind: "graphicsCrash",
              atMs: wT
            }
          })), ...TT.hidden.map((TT => ({
            kind: "hidden",
            atMs: TT.startMs,
            endMs: TT.endMs
          }))), ...TT.extraMarkers].filter((TT => TT.atMs >= wT.startMs && TT.atMs <= wT.endMs && (wT.contains(TT.atMs) || wT.contains(TT.atMs - 1)))).sort(((TT, wT) => TT.atMs - wT.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: TT,
          extraMarkers: this.data.markers,
          hidden: wT,
          timeline: this.timeline
        })
      }
    }

    function mw(TT) {
      return wT => TT >= wT.startMs && TT < wT.endMs
    }
    class Ww {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (TT, wT, NT) => {
            let {
              replayer: dT
            } = NT;
            this.record(TT), wT && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(dT)
            })))
          }
        }
      }
      settle(TT) {
        const wT = TT.iframe.contentDocument;
        if (null === wT || void 0 === wT || !wT.documentElement.classList.contains("rrweb-paused")) return;
        const NT = TT.getMetaData().startTime + TT.getCurrentTime();
        ! function(TT, wT, NT, dT) {
          for (const yT of TT) {
            const TT = yT.effect,
              rT = NT.get(wT.getId(TT.target)),
              xT = void 0 === rT ? 1 / 0 : dT - rT,
              YT = Math.min(Math.max(xT, Number(yT.currentTime)), Number(TT.getComputedTiming().endTime));
            Number.isFinite(YT) && (yT.currentTime = YT)
          }
        }(wT.getAnimations(), TT.getMirror(), this.addedAt, NT)
      }
      record(TT) {
        if (TT.type === cT.b.FullSnapshot) this.addedAt.clear();
        else if (TT.type === cT.b.IncrementalSnapshot && TT.data.source === cT.e.Mutation) {
          for (const {
              id: wT
            }
            of TT.data.removes) this.addedAt.delete(wT);
          for (const {
              node: wT
            }
            of TT.data.adds) this.addedAt.set(wT.id, TT.timestamp)
        }
      }
    }
    const Bw = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      Fw = new Set(["srcset", "imagesrcset"]),
      Rw = new Set(["to", "from", "by", "values"]),
      Sw = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      Aw = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      Dw = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      Mw = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      uw = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      fw = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      kw = /^data:image\/(?!svg)/i,
      Xw = "about:invalid";

    function Uw(TT, wT) {
      let {
        hosts: NT
      } = wT, dT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const yT = TT.trim();
      if (/[\\\u0000-\u001f]/.test(yT)) return !1;
      if (!fw.test(yT)) return !0;
      let rT;
      try {
        rT = new URL(yT.startsWith("//") ? `https:${yT}` : yT)
      } catch {
        return !1
      }
      return "data:" === rT.protocol ? dT ? "text/css" !== yT.slice(5).split(/[,;]/)[0].trim().toLowerCase() : kw.test(yT) : "blob:" === rT.protocol || ("http:" === rT.protocol || "https:" === rT.protocol) && NT.some((TT => rT.hostname === TT || rT.hostname.endsWith(`.${TT}`)))
    }

    function lw(TT, wT) {
      return TT.replace(Aw, (function(TT) {
        for (var NT = arguments.length, dT = new Array(NT > 1 ? NT - 1 : 0), yT = 1; yT < NT; yT++) dT[yT - 1] = arguments[yT];
        if (Uw(dT.slice(0, 7).find((TT => "string" === typeof TT)), wT, !0)) return TT;
        const rT = TT.slice(0, 4).toLowerCase();
        return "url(" === rT ? `url("${Xw}")` : "@imp" === rT ? `@import "${Xw}"` : `"${Xw}"`
      }))
    }

    function bw(TT) {
      return uw.test(TT.replace(Aw, '""'))
    }

    function gw(TT) {
      let wT = "between";
      for (let NT = 0; NT < TT.length; NT++) {
        const dT = TT[NT];
        if ("/" === dT && "*" === TT[NT + 1]) {
          if (NT = TT.indexOf("*/", NT + 2), -1 === NT) return "open";
          NT++, wT = "between"
        } else if ('"' === dT || "'" === dT) {
          for (NT++; NT < TT.length && TT[NT] !== dT && !/[\n\r\f]/.test(TT[NT]); NT++) "\\" === TT[NT] && NT++;
          if (NT >= TT.length) return "open";
          wT = "token"
        } else "\\" === dT ? (NT++, wT = "token") : ";" === dT || "{" === dT || "}" === dT ? wT = "between" : /\s/.test(dT) || (wT = "token")
      }
      return wT
    }

    function ew(TT, wT) {
      const NT = lw(TT, wT);
      if (bw(NT) || "open" === gw(NT)) return "";
      if (!NT.includes("\\")) return NT;
      const dT = function(TT) {
        return TT.replace(Mw, ((TT, wT, NT) => void 0 !== wT ? String.fromCodePoint(Math.min(parseInt(wT, 16), 1114111)) : null !== NT && void 0 !== NT ? NT : ""))
      }(NT);
      return lw(dT, wT) !== dT || bw(dT) ? "" : NT
    }

    function Lw(TT, wT) {
      const NT = Dw.test(TT) ? ew(TT, wT) : TT;
      return NT.split("/* rr_split */").every((TT => "between" === gw(TT))) ? NT : ""
    }

    function Ew(TT, wT, NT) {
      if ("string" === typeof wT) {
        const dT = TT.toLowerCase();
        if (Sw.has(dT)) return null;
        if (Fw.has(dT)) return function(TT, wT) {
          return TT.split(",").every((TT => {
            const NT = TT.trim().split(/\s+/)[0];
            return void 0 === NT || "" === NT || Uw(NT, wT)
          }))
        }(wT, NT) ? wT : null;
        if (Rw.has(dT)) {
          return wT.split(";").every((TT => Uw(TT, NT))) ? Ew("", wT, NT) : null
        }
        return Bw.has(dT) ? Uw(wT, NT) ? wT : null : "_csstext" === dT ? Lw(wT, NT) : Dw.test(wT) ? ew(wT, NT) : wT
      }
      if (Array.isArray(wT)) return wT.map((TT => Ew("", TT, NT)));
      if (null !== wT && "object" === typeof wT) {
        const dT = "style" === TT.toLowerCase(),
          yT = {};
        for (const [TT, xT] of Object.entries(wT)) yT[TT] = Ew(dT ? "" : TT, xT, NT);
        const {
          id: rT
        } = yT;
        if ("number" === typeof rT && NT.styleTextIds.has(rT))
          for (const TT of ["textContent", "value"]) {
            const wT = yT[TT];
            "string" === typeof wT && (yT[TT] = Lw(wT, NT))
          }
        return yT
      }
      return wT
    }

    function iw(TT, wT) {
      const NT = (TT, dT) => {
        if (null === TT || "object" !== typeof TT) return;
        const yT = TT;
        if (wT(yT, dT), Array.isArray(yT.childNodes))
          for (const wT of yT.childNodes) NT(wT, yT.id)
      };
      for (const dT of TT) {
        const TT = dT.data;
        if (dT.type === cT.b.FullSnapshot) NT(null === TT || void 0 === TT ? void 0 : TT.node, null);
        else if (dT.type === cT.b.IncrementalSnapshot && Array.isArray(null === TT || void 0 === TT ? void 0 : TT.adds))
          for (const wT of TT.adds) NT(null === wT || void 0 === wT ? void 0 : wT.node, null === wT || void 0 === wT ? void 0 : wT.parentId)
      }
    }

    function Kw(TT) {
      const wT = new Set,
        NT = [];
      iw(TT, ((TT, dT) => {
        let {
          id: yT,
          tagName: rT
        } = TT;
        "number" === typeof yT && ("string" === typeof rT && "style" === rT.toLowerCase() && wT.add(yT), NT.push({
          id: yT,
          parentId: dT
        }))
      }));
      const dT = new Set;
      for (const {
          id: yT,
          parentId: rT
        }
        of NT) "number" === typeof rT && wT.has(rT) && dT.add(yT);
      return dT
    }
    const jw = {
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
      Pw = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      qw = "(min-width: 0px)",
      zw = "(not (min-width: 0px))",
      sw = /@media\b[^{;]*/gi,
      aw = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      pw = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      nw = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function vw(TT) {
      const wT = TT.attributes,
        NT = null === wT || void 0 === wT ? void 0 : wT.rel,
        dT = null === wT || void 0 === wT ? void 0 : wT.href;
      return "link" === TT.tagName && "string" === typeof NT && NT.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof dT ? dT : null
    }

    function Jw(TT) {
      const wT = new Map;
      iw(TT, (TT => {
        const NT = vw(TT);
        null !== NT && wT.set(TT.id, NT)
      }));
      const NT = new Map;
      for (const yT of TT) {
        const TT = yT.data;
        if (yT.type === cT.b.IncrementalSnapshot && (null === TT || void 0 === TT ? void 0 : TT.source) === cT.e.Mutation)
          for (const yT of null !== (dT = TT.attributes) && void 0 !== dT ? dT : []) {
            var dT;
            const TT = yT.attributes._cssText,
              rT = wT.get(yT.id);
            "string" !== typeof TT || void 0 === rT || NT.has(rT) || NT.set(rT, TT)
          }
      }
      return NT
    }

    function Ow(TT, wT, NT) {
      var dT;
      if ("string" === typeof TT) {
        if (!wT) return TT;
        const dT = function(TT) {
          return TT.replace(pw, "$1-webkit-mask-clip: $3; $2")
        }(TT);
        return null === NT.pointer ? dT : function(TT, wT) {
          return TT.replace(sw, (TT => TT.replace(aw, ((TT, NT, dT) => {
            const yT = NT.toLowerCase(),
              rT = jw[wT][yT];
            if (void 0 === dT) return "none" === rT ? zw : qw;
            const xT = dT.toLowerCase();
            return Pw[yT].includes(xT) ? xT === rT ? qw : zw : TT
          }))))
        }(dT, NT.pointer)
      }
      if (Array.isArray(TT)) {
        let wT = !1;
        const dT = TT.map((TT => {
          const dT = Ow(TT, !1, NT);
          return wT ||= dT !== TT, dT
        }));
        return wT ? dT : TT
      }
      if (null === TT || "object" !== typeof TT) return TT;
      const yT = function(TT, wT) {
          const NT = TT.attributes,
            dT = vw(TT),
            yT = null !== dT && void 0 === (null === NT || void 0 === NT ? void 0 : NT._cssText) ? wT.sheets.get(dT) : void 0;
          return void 0 === yT ? TT : {
            ...TT,
            attributes: {
              ...NT,
              _cssText: yT
            }
          }
        }(TT, NT),
        {
          id: rT
        } = yT,
        xT = "number" === typeof rT && NT.styleTextIds.has(rT);
      let YT = null;
      for (const [GT, oT] of Object.entries(yT)) {
        const TT = Ow(oT, nw.has(GT) || xT && ("textContent" === GT || "value" === GT), NT);
        TT !== oT && (YT ??= {
          ...yT
        }, YT[GT] = TT)
      }
      return null !== (dT = YT) && void 0 !== dT ? dT : yT
    }
    const Cw = "brv-styles",
      Zw = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      Iw = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${Zw.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class tw {
      static create(TT, wT, NT, dT, yT, rT, xT, YT) {
        if (!wT.some((TT => TT.type === cT.b.FullSnapshot))) return null;
        const GT = function(TT, wT) {
          const NT = {
            sheets: Jw(TT),
            styleTextIds: Kw(TT),
            pointer: wT
          };
          return TT.map((TT => {
            if (TT.type !== cT.b.FullSnapshot && TT.type !== cT.b.IncrementalSnapshot) return TT;
            const wT = Ow(TT.data, !1, NT);
            return wT === TT.data ? TT : {
              ...TT,
              data: wT
            }
          }))
        }(function(TT, wT) {
          const NT = {
            hosts: wT,
            styleTextIds: Kw(TT)
          };
          return TT.map((TT => TT.type === cT.b.Meta ? TT : {
            ...TT,
            data: Ew("data", TT.data, NT)
          }))
        }(wT, rT), NT);
        return new tw(TT, GT, dT, yT, xT, YT)
      }
      constructor(TT, wT, NT, dT, yT, rT) {
        var xT, YT, GT, oT;
        this.domClock = NT, this.canvasSelectors = dT, this.videoLayer = yT, this.replayer = void 0, this.pausedAnimations = new Ww, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (xT = null === (YT = wT[0]) || void 0 === YT ? void 0 : YT.timestamp) && void 0 !== xT ? xT : 0, this.lastDomMs = null !== (GT = null === (oT = wT.at(-1)) || void 0 === oT ? void 0 : oT.timestamp) && void 0 !== GT ? GT : 0, this.replayer = new cT.l(wT, {
          root: TT,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: Zw
        }), this.replayer.on("resize", (TT => {
          const {
            width: wT,
            height: NT
          } = TT;
          rT({
            width: wT,
            height: NT
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(TT, wT) {
        const NT = this.domOffsetAt(TT);
        wT ? this.replayer.play(NT) : this.replayer.pause(NT), this.lastDomCheckMs = performance.now()
      }
      update(TT, wT, NT) {
        NT - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = NT, this.placeVideoOverCanvas()), wT && NT - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = NT, this.checkDrift(TT))
      }
      setSpeed(TT) {
        this.replayer.setConfig({
          speed: TT
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(TT) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(TT)) - this.firstDomMs)
      }
      checkDrift(TT) {
        const wT = this.domOffsetAt(TT);
        wT >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - wT) > 400 && this.replayer.play(wT)
      }
      placeVideoOverCanvas() {
        const TT = this.replayer.iframe.contentDocument,
          wT = null === TT ? null : function(TT, wT) {
            for (const NT of wT) {
              const wT = TT.querySelector(NT);
              if (null !== wT) return wT
            }
            return null
          }(TT, this.canvasSelectors),
          NT = this.videoLayer.element;
        null !== wT ? (NT.previousSibling !== wT && wT.after(NT), NT.style.display = "", NT.style.left = `${wT.offsetLeft}px`, NT.style.top = `${wT.offsetTop}px`, NT.style.width = `${wT.offsetWidth}px`, NT.style.height = `${wT.offsetHeight}px`) : NT.style.display = "none"
      }
    }
    const Qw = {
      width: 1280,
      height: 720
    };
    class Hw {
      constructor(TT, wT) {
        this.root = TT, this.onViewportChanged = wT, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", TT.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(TT)
      }
      setViewport(TT) {
        var wT;
        null === TT || TT.width <= 0 || TT.height <= 0 || TT.width === (null === (wT = this.viewport) || void 0 === wT ? void 0 : wT.width) && TT.height === this.viewport.height || (this.viewport = TT, this.element.style.width = `${TT.width}px`, this.element.style.height = `${TT.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var TT;
        const wT = null !== (TT = this.viewport) && void 0 !== TT ? TT : Qw,
          NT = this.root.getBoundingClientRect(),
          dT = Math.min(NT.width / wT.width, NT.height / wT.height),
          yT = (NT.width - wT.width * dT) / 2,
          rT = (NT.height - wT.height * dT) / 2;
        this.element.style.transform = `translate(${yT}px, ${rT}px) scale(${dT})`
      }
    }
    class TN {
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Nw;
        this.urls = void 0, this.urls = new yw(TT, "video URLs", wT, NT)
      }
      reset(TT) {
        this.urls.reset(TT.flatMap((TT => {
          var wT;
          return null !== (wT = function(TT) {
            return "url" in TT ? null === TT.url ? null : {
              sequence: TT.sequence,
              url: TT.url
            } : void 0 === TT.partUrls ? null : {
              sequence: TT.sequence,
              partUrls: TT.partUrls
            }
          }(TT)) && void 0 !== wT ? wT : []
        })))
      }
      get(TT) {
        return this.urls.get(TT)
      }
      update(TT, wT, NT) {
        this.urls.request(function(TT, wT, NT, dT) {
          return TT.filter((TT => TT.endMs > wT && TT.startMs < wT + NT && dT(TT.sequence))).map((TT => TT.sequence))
        }(TT, wT, 12e4 * Math.max(1, NT), (TT => this.urls.needs(TT))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function wN(TT, wT, NT) {
      const dT = [];
      let yT = TT.length,
        rT = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, TT.length)
      }, (() => (async () => {
        for (; rT < yT;) {
          const YT = rT++;
          try {
            dT[YT] = await wT(TT[YT], NT)
          } catch (xT) {
            if (NT.aborted) throw xT;
            console.warn(`Replay video part ${YT} failed to load; playing the parts before it.`, xT), yT = Math.min(yT, YT)
          }
        }
      })()))), dT.slice(0, yT)
    }

    function NN(TT) {
      const wT = [];
      let NT = 0;
      for (const VT of TT) wT.push(NT), NT += VT.byteLength;
      let dT = 0;
      const yT = NT => {
          for (; wT[dT] > NT;) dT--;
          for (; dT + 1 < wT.length && wT[dT + 1] <= NT;) dT++;
          return TT[dT][NT - wT[dT]]
        },
        rT = TT => yT(TT) * 2 ** 24 + 65536 * yT(TT + 1) + 256 * yT(TT + 2) + yT(TT + 3);
      let xT = 0,
        YT = !1,
        GT = !1,
        oT = 0;
      for (; xT + 8 <= NT;) {
        const TT = String.fromCharCode(yT(xT + 4), yT(xT + 5), yT(xT + 6), yT(xT + 7));
        let wT = rT(xT);
        if (1 === wT) {
          if (xT + 16 > NT) break;
          wT = rT(xT + 8) * 2 ** 32 + rT(xT + 12)
        } else 0 === wT && (wT = NT - xT);
        if (wT < 8 || xT + wT > NT) break;
        xT += wT, "moov" === TT ? YT = !0 : "moof" === TT ? GT = !0 : "mdat" === TT && GT ? (GT = !1, oT = xT) : !GT && oT > 0 && (oT = xT)
      }
      return YT && oT > 0 ? oT : null
    }
    async function dN(TT, wT) {
      const NT = await fetch(TT, {
        signal: wT
      });
      if (!NT.ok) throw new Error(`HTTP ${NT.status}`);
      return NT.arrayBuffer()
    }
    class yN {
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dN,
          wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = TT, this.capacity = wT, this.blobs = new Map
      }
      get(TT, wT) {
        const NT = rN(TT, wT),
          dT = this.blobs.get(NT);
        return void 0 === dT ? null : (this.remember(NT, dT), dT)
      }
      async load(TT, wT, NT) {
        const dT = await wN(wT, this.fetchPart, NT),
          yT = function(TT) {
            const wT = TT.map((TT => new Uint8Array(TT))),
              NT = NN(wT);
            return null === NT ? null : new Blob(function(TT, wT) {
              const NT = [];
              let dT = wT;
              for (const yT of TT) {
                if (dT <= 0) break;
                NT.push(yT.byteLength <= dT ? yT : yT.subarray(0, dT)), dT -= yT.byteLength
              }
              return NT
            }(wT, NT), {
              type: "video/mp4"
            })
          }(dT);
        return null !== yT && dT.length === wT.length && this.remember(rN(TT, wT.length), yT), yT
      }
      remember(TT, wT) {
        this.blobs.delete(TT), this.blobs.set(TT, wT), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function rN(TT, wT) {
      return `${TT}/${wT}`
    }

    function xN(TT) {
      const wT = function(TT) {
        return TT.map(((wT, NT) => {
          const dT = TT[NT + 1];
          return void 0 === dT ? wT.endMs : Math.min(wT.endMs, dT.startMs)
        }))
      }(TT);
      return TT.map(((TT, NT) => ({
        ...TT,
        endMs: wT[NT]
      }))).filter((TT => TT.endMs > TT.startMs))
    }

    function YN(TT, wT) {
      let NT = 0,
        dT = TT.length - 1;
      for (; NT <= dT;) {
        const yT = NT + dT >> 1,
          rT = TT[yT];
        if (wT < rT.startMs) dT = yT - 1;
        else {
          if (!(wT >= rT.endMs)) return rT;
          NT = yT + 1
        }
      }
      return null
    }

    function GN(TT, wT) {
      return (wT - TT.startMs) / 1e3
    }

    function oN(TT) {
      return Math.max(.4, .1 * TT)
    }

    function VN(TT) {
      return Math.max(.0625, Math.min(16, TT))
    }
    class hN {
      constructor(TT, wT, NT, dT, yT, rT, xT) {
        this.still = wT, this.clock = NT, this.frameDurationS = dT, this.wallNowMs = yT, this.onLoadFailed = xT, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new yN, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = xN(TT), this.segmentUrls = new TN(rT), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(TT) {
        var wT, NT;
        const dT = null !== (wT = null !== (NT = YN(this.segments, TT)) && void 0 !== NT ? NT : this.segments.find((wT => wT.startMs > TT))) && void 0 !== wT ? wT : this.segments.at(-1);
        return void 0 === dT ? null : {
          width: dT.width,
          height: dT.height
        }
      }
      failedAt(TT) {
        const wT = YN(this.segments, TT);
        return null !== wT && this.failed.has(wT.sequence)
      }
      replaceSegments(TT, wT) {
        for (const NT of this.slots.values()) this.release(NT);
        this.slots.clear(), this.failed.clear(), this.segments = xN(TT), this.segmentUrls.reset(this.segments), this.still = wT
      }
      update(TT) {
        var wT, NT;
        this.segmentUrls.update(this.segments, TT, this.clock.speed);
        const dT = YN(this.segments, TT),
          yT = function(TT, wT) {
            const NT = TT.find((TT => TT.startMs > wT));
            return void 0 === NT ? null : NT.startMs - wT <= ("parts" in NT ? 15e3 : 8e3) ? NT : null
          }(this.segments, TT);
        this.evictExcept([dT, yT, null !== (wT = null === (NT = this.shown) || void 0 === NT ? void 0 : NT.segment) && void 0 !== wT ? wT : null]), null !== yT && this.getSlot(yT), this.showStill(null === dT ? function(TT, wT, NT) {
          if (null === wT) return null;
          const dT = TT.at(-1);
          return void 0 === dT ? NT >= wT.atMs - 1e4 ? wT : null : NT >= dT.endMs && Math.abs(wT.atMs - dT.endMs) <= 1e4 ? wT : null
        }(this.segments, this.still, TT) : null);
        const rT = null === dT ? null : this.getSlot(dT);
        if (null !== rT) {
          this.sync(rT, GN(rT.segment, TT)), rT.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !rT.video.seeking && this.show(rT);
          for (const TT of this.slots.values()) TT === rT || TT.video.paused || TT.video.pause()
        } else {
          null === dT && this.show(null);
          for (const TT of this.slots.values()) TT.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: TT,
          sumAbsDriftMs: wT,
          maxAbsDriftMs: NT,
          withinOneFrame: dT,
          seeks: yT
        } = this.stats;
        return {
          frames: TT,
          meanAbsDriftMs: 0 === TT ? 0 : wT / TT,
          maxAbsDriftMs: NT,
          withinOneFrame: 0 === TT ? 1 : dT / TT,
          seeks: yT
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
        for (const TT of this.slots.values()) this.release(TT);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(TT, wT) {
        const {
          video: NT
        } = TT;
        if (NT.seeking) return;
        const {
          playing: dT,
          speed: yT
        } = this.clock, rT = dT && yT < 16, xT = function(TT) {
          let {
            targetS: wT,
            currentS: NT,
            playing: dT,
            speed: yT,
            frameDurationS: rT
          } = TT;
          const xT = NT - wT;
          if (!dT) return Math.abs(xT) > rT / 2 ? {
            kind: "seek",
            mediaTimeS: wT
          } : {
            kind: "none"
          };
          if (Math.abs(xT) > oN(yT)) return {
            kind: "seek",
            mediaTimeS: wT
          };
          if (Math.abs(xT) < rT / 4) return {
            kind: "rate",
            playbackRate: VN(yT)
          };
          const YT = yT - xT / .5;
          return {
            kind: "rate",
            playbackRate: VN(Math.max(.5 * yT, Math.min(1.5 * yT, YT)))
          }
        }({
          targetS: wT,
          currentS: NT.currentTime,
          playing: rT,
          speed: yT,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === xT.kind) {
          const wT = this.seekLatencyS * yT,
            YT = dT ? rT ? Math.min(wT, oN(yT) / 2) : wT : 0;
          TT.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, rT && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), NT.currentTime = Math.max(0, xT.mediaTimeS + YT)
        } else "rate" === xT.kind && Math.abs(NT.playbackRate - xT.playbackRate) > .001 && (NT.playbackRate = xT.playbackRate);
        rT && NT.paused && NT.currentTime < NT.duration ? (NT.playbackRate = VN(yT), NT.play().catch((TT => {
          console.warn("Replay video refused to play.", TT)
        }))) : rT || NT.paused || NT.pause()
      }
      getSlot(TT) {
        const wT = this.slots.get(TT.sequence);
        if (void 0 !== wT) return wT;
        const NT = "parts" in TT ? this.blobs.get(TT.sequence, TT.parts) : null,
          dT = null === NT ? this.segmentUrls.get(TT.sequence) : null;
        if ("pending" === dT) return null;
        if ("failed" === dT) return this.failed.has(TT.sequence) || (console.error(`Replay video segment ${TT.sequence} has no URLs to load.`), this.markFailed(TT)), null;
        const yT = document.createElement("video");
        yT.className = "brv-video", yT.muted = !0, yT.playsInline = !0, yT.preload = "auto", yT.disablePictureInPicture = !0;
        const rT = {
          segment: TT,
          video: yT,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== NT ? this.playBlob(rT, NT) : null !== dT && ("url" in dT ? yT.src = dT.url : this.loadParts(rT, dT.partUrls)), yT.addEventListener("seeked", (() => {
          if (null !== rT.seekStartedWallMs) {
            const TT = (this.wallNowMs() - rT.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, TT), rT.seekStartedWallMs = null
          }
        })), yT.addEventListener("loadeddata", (() => {
          this.slots.get(TT.sequence) === rT && this.failed.delete(TT.sequence)
        })), yT.addEventListener("error", (() => {
          this.slots.get(TT.sequence) === rT && (console.error(`Replay video segment ${TT.sequence} failed to load.`, yT.error), this.markFailed(TT))
        })), this.watchFrames(rT), this.element.appendChild(yT), this.slots.set(TT.sequence, rT), rT
      }
      loadParts(TT, wT) {
        this.blobs.load(TT.segment.sequence, wT, TT.abort.signal).then((wT => {
          if (this.slots.get(TT.segment.sequence) === TT) return null === wT ? (console.error(`Replay video segment ${TT.segment.sequence} has no playable parts.`), void this.markFailed(TT.segment)) : void this.playBlob(TT, wT)
        }), (wT => {
          this.slots.get(TT.segment.sequence) === TT && (console.error(`Replay video segment ${TT.segment.sequence} failed to load.`, wT), this.markFailed(TT.segment))
        }))
      }
      playBlob(TT, wT) {
        TT.objectUrl = URL.createObjectURL(wT), TT.video.src = TT.objectUrl
      }
      markFailed(TT) {
        this.failed.add(TT.sequence), this.onLoadFailed()
      }
      showStill(TT) {
        const wT = null !== TT && TT.url !== this.failedStillUrl ? TT : null;
        null !== wT && this.stillImage.getAttribute("src") !== wT.url && (this.stillImage.src = wT.url);
        const NT = null !== wT && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        NT !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", NT), this.stillShown = NT)
      }
      show(TT) {
        var wT;
        this.shown !== TT && (null === (wT = this.shown) || void 0 === wT || wT.video.classList.remove("brv-video-shown"), null === TT || void 0 === TT || TT.video.classList.add("brv-video-shown"), this.shown = TT)
      }
      evictExcept(TT) {
        for (const [wT, NT] of this.slots) TT.includes(NT.segment) || (this.release(NT), this.slots.delete(wT))
      }
      release(TT) {
        this.shown === TT && (this.shown = null), TT.abort.abort(), TT.video.pause(), TT.video.removeAttribute("src"), TT.video.load(), TT.video.remove(), null !== TT.objectUrl && URL.revokeObjectURL(TT.objectUrl)
      }
      watchFrames(TT) {
        const {
          video: wT
        } = TT;
        if ("function" !== typeof wT.requestVideoFrameCallback) return;
        const NT = (dT, yT) => {
          if (!this.slots.has(TT.segment.sequence)) return;
          const rT = wT.ownerDocument.defaultView,
            xT = null === rT ? 0 : rT.performance.timeOrigin - performance.timeOrigin,
            YT = GN(TT.segment, this.clock.timeAtWall(yT.expectedDisplayTime + xT)),
            GT = this.lastPresented,
            oT = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== GT && GT.slot === TT && oT && this.clock.playing && yT.mediaTime > GT.mediaTimeS) {
            const TT = Math.abs(function(TT, wT, NT) {
              return NT < TT ? 1e3 * (NT - TT) : 1e3 * Math.max(0, NT - wT)
            }(GT.mediaTimeS, yT.mediaTime, GT.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += TT, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, TT), TT <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: TT,
            mediaTimeS: yT.mediaTime,
            clockMediaTimeS: YT
          }, wT.requestVideoFrameCallback(NT)
        };
        wT.requestVideoFrameCallback(NT)
      }
    }
    const mN = 1 / 30,
      WN = ["#noa-canvas", "#noa-container"];
    class BN {
      constructor(TT, wT) {
        var NT, dT, yT, rT, xT, YT, GT, oT;
        let VT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.wm = () => {
          this.frame = requestAnimationFrame(this.wm);
          const TT = performance.now();
          this.applySkips();
          const wT = this.clock.timeMs();
          this.annotations.update(wT, this.clock.speed), this.videoLayer.update(wT), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(wT)) : this.domLayer.update(wT, this.clock.playing, TT);
          const NT = this.getState();
          (null === this.lastState || function(TT, wT) {
            return Object.keys(TT).some((NT => "positionMs" === NT ? Math.floor(TT.positionMs / 1e3) !== Math.floor(wT.positionMs / 1e3) : TT[NT] !== wT[NT]))
          }(NT, this.lastState)) && this.emitState(NT)
        };
        const hT = () => performance.now();
        this.lowFps = null !== (NT = VT.lowFps) && void 0 !== NT ? NT : 25;
        const mT = new aT(wT.domEvents);
        this.timeline = new jT(wT.windows.length > 0 ? wT.windows : [qT(wT, mT)]), this.chapters = [...wT.chapters].sort(((TT, wT) => TT.startMs - wT.startMs)), this.annotations = new hw(wT, mT, this.timeline, {
          inactivityThresholdMs: null !== (dT = VT.inactivityThresholdMs) && void 0 !== dT ? dT : 1e4,
          loadTelemetryChunk: null !== (yT = VT.loadTelemetryChunk) && void 0 !== yT ? yT : null,
          telemetryUrls: null !== (rT = VT.telemetryUrls) && void 0 !== rT ? rT : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new dw(null !== (xT = VT.refreshUrls) && void 0 !== xT ? xT : null, (TT => {
          this.videoLayer.replaceSegments(PT(TT.videoSegments), TT.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(TT.telemetryChunks)
        })), this.clock = new zT(this.timeline.startMs, hT), this.stage = new Hw(TT, (() => {
          var TT;
          null === (TT = this.domLayer) || void 0 === TT || TT.invalidateCanvasRect()
        })), this.videoLayer = new hN(PT(wT.videoSegments), wT.still, this.clock, mN, hT, null !== (YT = VT.segmentUrls) && void 0 !== YT ? YT : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = tw.create(this.stage.element, wT.domEvents, wT.recordedPointer, mT, null !== (GT = VT.canvasSelectors) && void 0 !== GT ? GT : WN, null !== (oT = VT.resourceHosts) && void 0 !== oT ? oT : [], this.videoLayer, (TT => {
          this.stage.setViewport(TT)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.wm()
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
      subscribe(TT) {
        return this.listeners.add(TT), TT(this.getState()), () => {
          this.listeners.delete(TT)
        }
      }
      getState() {
        const TT = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(TT),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(TT),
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
      seekToPosition(TT) {
        this.seekToTime(this.timeline.toTime(TT))
      }
      seekBy(TT) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + TT)
      }
      stepFrame(TT) {
        this.clock.pause(), this.seekBy(TT * mN * 1e3)
      }
      setSpeed(TT) {
        var wT;
        this.clock.setSpeed(TT), null === (wT = this.domLayer) || void 0 === wT || wT.setSpeed(TT), this.emit()
      }
      setSkipInactive(TT) {
        this.skipInactive = TT, this.emit()
      }
      goToChapter(TT) {
        const wT = this.clock.timeMs(),
          NT = 1 === TT ? this.chapters.find((TT => TT.startMs > wT + 500)) : this.chapters.findLast((TT => TT.startMs < wT - 2e3));
        void 0 !== NT && this.seekToTime(NT.startMs)
      }
      destroy() {
        var TT;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (TT = this.domLayer) || void 0 === TT || TT.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(TT) {
        return this.annotations.isHiddenAt(TT) ? "tabHidden" : this.videoLayer.failedAt(TT) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(TT) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var TT;
        if (!this.clock.playing) return;
        const wT = this.clock.timeMs(),
          NT = this.timeline.nextPlayableTime(wT);
        if (null === NT) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const dT = this.skipInactive ? this.annotations.inactiveRanges.find((TT => NT >= TT.startMs && NT < TT.endMs - 500)) : void 0,
          yT = null !== (TT = null === dT || void 0 === dT ? void 0 : dT.endMs) && void 0 !== TT ? TT : NT;
        yT !== wT && this.seekToTime(yT)
      }
      seekToTime(TT) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, TT))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var TT;
        null === (TT = this.domLayer) || void 0 === TT || TT.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(TT) {
        this.lastState = TT;
        for (const wT of this.listeners) wT(TT)
      }
    }
    const FN = 2500,
      RN = 5;

    function SN(TT) {
      let {
        label: wT,
        held: NT,
        wide: dT = !1
      } = TT;
      return (0, RT.jsx)("span", {
        className: `brv-key${NT?" brv-key-held":""}${dT?" brv-key-wide":""}`,
        children: wT
      })
    }
    const AN = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function DN(TT) {
      const [wT, NT] = (0, dT.useState)({
        bits: 0,
        presses: []
      });
      return (0, dT.useEffect)((() => {
        let wT = 0,
          dT = "";
        const yT = () => {
          wT = requestAnimationFrame(yT);
          const rT = TT.timeline.toTime(TT.getPositionMs()),
            {
              actions: xT,
              keys: YT
            } = TT.input,
            mT = function(TT, wT) {
              const NT = oT(TT, wT);
              return NT < 0 ? 0 : TT[NT].bits
            }(xT, rT),
            WT = function(TT, wT, NT, dT) {
              const yT = Math.floor(wT / NT) * NT,
                rT = new Map;
              for (let xT = oT(TT, yT + NT); xT >= 0 && TT[xT].atMs >= yT; xT--) {
                const wT = TT[xT];
                if (!wT.down || !wT.inPlay || wT.atMs === yT + NT) continue;
                const dT = {
                    code: wT.code,
                    unbound: GT(wT)
                  },
                  YT = VT(dT),
                  oT = rT.get(YT);
                void 0 === oT ? rT.set(YT, {
                  key: dT,
                  presses: 1
                }) : oT.presses++
              }
              return [...rT].sort(((TT, wT) => hT([TT[0], TT[1].presses], [wT[0], wT[1].presses]))).slice(0, dT).map((TT => {
                let [, {
                  key: wT
                }] = TT;
                return wT
              }))
            }(YT, rT, FN, RN),
            BT = `${mT};${WT.map((TT=>VT(TT))).join(",")}`;
          BT !== dT && (dT = BT, NT({
            bits: mT,
            presses: WT
          }))
        };
        return yT(), () => {
          cancelAnimationFrame(wT)
        }
      }), [TT]), wT
    }

    function MN(TT) {
      let {
        controller: wT,
        labels: NT
      } = TT;
      const {
        bits: dT,
        presses: yT
      } = DN(wT), rT = TT => function(TT, wT) {
        return 0 !== (TT & 1 << xT.indexOf(wT))
      }(dT, TT);
      return (0, RT.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, RT.jsx)("div", {
          className: "brv-input-slot",
          children: yT.map((TT => {
            const wT = WT(TT.code);
            return (0, RT.jsx)("span", {
              className: TT.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: TT.unbound ? NT.unboundKey(wT) : wT
            }, VT(TT))
          }))
        }), (0, RT.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, RT.jsxs)("div", {
            className: "brv-keys",
            children: [(0, RT.jsx)("div", {
              className: "brv-keys-row",
              children: (0, RT.jsx)(SN, {
                label: "W",
                held: rT("forward")
              })
            }), (0, RT.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, RT.jsx)(SN, {
                label: "A",
                held: rT("left")
              }), (0, RT.jsx)(SN, {
                label: "S",
                held: rT("backward")
              }), (0, RT.jsx)(SN, {
                label: "D",
                held: rT("right")
              })]
            }), (0, RT.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, RT.jsx)(SN, {
                label: "Shift",
                held: rT("sprint")
              }), (0, RT.jsx)(SN, {
                label: "Ctrl",
                held: rT("crouch")
              }), (0, RT.jsx)(SN, {
                label: "Space",
                held: rT("jump"),
                wide: !0
              })]
            })]
          }), (0, RT.jsx)("div", {
            className: "brv-mouse",
            children: AN.map((TT => {
              let {
                action: wT,
                className: NT
              } = TT;
              return (0, RT.jsx)("span", {
                className: `${NT}${rT(wT)?" brv-key-held":""}`
              }, wT)
            }))
          })]
        })]
      })
    }
    const uN = {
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
      fps: TT => `${TT} FPS`,
      keys: "Keys",
      unboundKey: TT => `${TT} does nothing here`,
      unboundKeys: TT => `${TT} did nothing`
    };

    function fN(TT) {
      let {
        path: wT
      } = TT;
      return (0, RT.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, RT.jsx)("path", {
          d: wT
        })
      })
    }
    const kN = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function XN(TT) {
      let {
        label: wT,
        onClick: NT,
        children: dT
      } = TT;
      return (0, RT.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: wT,
        "aria-label": wT,
        onClick: NT,
        children: dT
      })
    }

    function UN(TT) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === TT ? document.exitFullscreen() : TT.requestFullscreen()).catch((TT => {
        console.warn("Couldn't toggle fullscreen.", TT)
      }))
    }

    function lN(TT) {
      let {
        data: wT,
        className: NT,
        autoPlay: yT = !1,
        options: rT,
        labels: xT = uN,
        onController: YT
      } = TT;
      const GT = (0, dT.useRef)(null),
        oT = (0, dT.useRef)(null),
        VT = (0, dT.useRef)(rT);
      VT.current = rT;
      const hT = (0, dT.useRef)(yT);
      hT.current = yT;
      const mT = (0, dT.useRef)(YT);
      mT.current = YT;
      const [WT, BT] = (0, dT.useState)(null), [FT, ST] = (0, dT.useState)(null), [DT, MT] = (0, dT.useState)(!0), uT = () => {
        MT((TT => !TT))
      };
      (0, dT.useEffect)((() => {
        var TT;
        ! function(TT) {
          if (null !== TT.getElementById(Cw)) return;
          const wT = TT.createElement("style");
          wT.id = Cw, wT.textContent = Iw, TT.head.appendChild(wT)
        }(document);
        const NT = new BN(GT.current, wT, VT.current),
          dT = NT.subscribe(ST);
        return BT(NT), null === (TT = mT.current) || void 0 === TT || TT.call(mT, NT), hT.current && NT.play(), oT.current.focus({
          preventScroll: !0
        }), () => {
          var TT;
          dT(), NT.destroy(), null === (TT = mT.current) || void 0 === TT || TT.call(mT, null)
        }
      }), [wT]);
      const kT = null !== WT && WT.input.inputRecorded,
        XT = null === WT || null === FT ? void 0 : WT.chapters.findLast((TT => WT.timeline.toPosition(TT.startMs) <= FT.positionMs));
      return (0, RT.jsxs)("div", {
        ref: oT,
        className: void 0 === NT ? "brv-player" : `brv-player ${NT}`,
        tabIndex: 0,
        onKeyDown: TT => {
          if (TT.target instanceof HTMLSelectElement) return;
          if (" " === TT.key && TT.target !== TT.currentTarget && TT.target instanceof HTMLButtonElement) return;
          const wT = function(TT) {
            let {
              key: wT,
              shiftKey: NT,
              ctrlKey: dT,
              metaKey: yT,
              altKey: rT
            } = TT;
            if (dT || yT || rT) return null;
            const xT = Number(wT) - 1;
            if (/^[1-9]$/.test(wT) && xT < iT.length) return {
              type: "setSpeed",
              speed: iT[xT]
            };
            switch (wT.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: NT ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: NT ? 1e3 : 5e3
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
                  type: "chapter", direction: NT ? -1 : 1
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
          }(TT);
          null !== wT && null !== WT && null !== FT && (TT.preventDefault(), function(TT, wT, NT, dT) {
            switch (wT.type) {
              case "togglePlay":
                TT.togglePlay();
                break;
              case "seekBy":
                TT.seekBy(wT.deltaMs);
                break;
              case "stepFrame":
                TT.stepFrame(wT.direction);
                break;
              case "setSpeed":
                TT.setSpeed(wT.speed);
                break;
              case "chapter":
                TT.goToChapter(wT.direction);
                break;
              case "toggleSkipInactive":
                TT.setSkipInactive(!NT.skipInactive);
                break;
              case "toggleFullscreen":
                UN(dT.root);
                break;
              case "toggleKeys":
                dT.toggleKeys()
            }
          }(WT, wT, FT, {
            root: TT.currentTarget,
            toggleKeys: uT
          }))
        },
        children: [(0, RT.jsxs)("div", {
          ref: GT,
          className: "brv-viewport",
          onClick: () => {
            null === WT || void 0 === WT || WT.togglePlay()
          },
          children: [null !== FT && null !== FT.notice && (0, RT.jsx)("div", {
            className: "brv-overlay",
            children: xT[FT.notice]
          }), null !== WT && DT && kT && (0, RT.jsx)(MN, {
            controller: WT,
            labels: xT
          })]
        }), null !== WT && null !== FT && (0, RT.jsxs)(RT.Fragment, {
          children: [(0, RT.jsx)(fT, {
            controller: WT,
            frames: WT.frames,
            input: WT.input,
            markers: WT.markers,
            inactiveRanges: WT.inactiveRanges,
            videoGaps: WT.videoGaps,
            labels: xT
          }), WT.chapters.length > 1 && (0, RT.jsx)("div", {
            className: "brv-chapters",
            children: WT.chapters.map((TT => (0, RT.jsxs)("button", {
              type: "button",
              className: TT === XT ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                WT.seekToPosition(WT.timeline.toPosition(TT.startMs))
              },
              children: [TT.label, " \xb7 ", AT(TT.endMs - TT.startMs)]
            }, TT.startMs)))
          }), (0, RT.jsxs)("div", {
            className: "brv-controls",
            children: [(0, RT.jsx)(XN, {
              label: FT.playing ? xT.pause : xT.play,
              onClick: () => {
                WT.togglePlay()
              },
              children: (0, RT.jsx)(fN, {
                path: FT.playing ? kN.pause : kN.play
              })
            }), (0, RT.jsxs)("span", {
              className: "brv-time",
              children: [AT(FT.positionMs), " / ", AT(FT.durationMs)]
            }), (0, RT.jsx)("select", {
              className: "brv-speed",
              value: FT.speed,
              title: `${xT.speed} (1-${iT.length})`,
              "aria-label": xT.speed,
              onChange: TT => {
                WT.setSpeed(Number(TT.target.value))
              },
              children: iT.map((TT => (0, RT.jsxs)("option", {
                value: TT,
                children: [TT, "x"]
              }, TT)))
            }), (0, RT.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": FT.skipInactive,
              title: `${xT.skipInactive} (S)`,
              onClick: () => {
                WT.setSkipInactive(!FT.skipInactive)
              },
              children: [(0, RT.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), xT.skipInactive]
            }), kT && (0, RT.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": DT,
              title: `${xT.keys} (I)`,
              onClick: uT,
              children: [(0, RT.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), xT.keys]
            }), document.fullscreenEnabled && (0, RT.jsx)(XN, {
              label: xT.fullscreen,
              onClick: () => {
                UN(oT.current)
              },
              children: (0, RT.jsx)(fN, {
                path: kN.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var bN = NT(7480);
    const gN = ["bloxd.io", window.location.hostname];

    function eN(TT) {
      let {
        gameAnalyticsId: wT,
        recordingId: NT,
        userContext: yT,
        autoPlay: rT
      } = TT;
      const {
        t: xT
      } = (0, XT.G)(), [YT, GT] = (0, dT.useState)({
        status: "loading"
      }), [oT, VT] = (0, dT.useState)(0), hT = (0, dT.useMemo)((() => function(TT) {
        return {
          play: TT("studio:replayPlay"),
          pause: TT("studio:replayPause"),
          speed: TT("studio:replaySpeed"),
          skipInactive: TT("studio:replaySkipIdle"),
          fullscreen: TT("studio:replayFullscreen"),
          tabHidden: TT("studio:replayTabHidden"),
          videoFailed: TT("studio:replayVideoFailed"),
          nothingToShow: TT("studio:replayNothingToShow"),
          videoGap: TT("studio:replayVideoGap"),
          error: TT("general:error"),
          graphicsCrash: TT("studio:replayMarkerGraphicsCrash"),
          death: TT("studio:replayMarkerDeath"),
          fps: wT => TT("studio:replayFps", {
            fps: wT
          }),
          keys: TT("studio:replayKeys"),
          unboundKey: wT => TT("studio:replayUnboundKey", {
            key: wT
          }),
          unboundKeys: wT => TT("studio:replayUnboundKeys", {
            keys: wT
          })
        }
      }(xT)), [xT]), mT = (0, dT.useMemo)((() => ({
        resourceHosts: gN,
        loadTelemetryChunk: eT.x,
        refreshUrls: async () => (0, eT.n)(await bN.b.getReplay(yT, wT, NT)),
        segmentUrls: {
          load: async TT => (await bN.b.getReplaySegmentUrls(yT, wT, NT, TT, [])).videoSegments,
          maxSequences: ET.c
        },
        telemetryUrls: {
          load: async TT => (await bN.b.getReplaySegmentUrls(yT, wT, NT, [], TT)).telemetrySegments,
          maxSequences: ET.g
        }
      })), [wT, NT]);
      return (0, dT.useEffect)((() => {
        let TT = !1;
        return GT({
          status: "loading"
        }), (0, eT.B)({
          getReplay: () => bN.b.getReplay(yT, wT, NT),
          loadDomEvents: eT.v,
          onPreparing: () => {
            GT({
              status: "preparing"
            })
          },
          wait: TT => new Promise((wT => {
            setTimeout(wT, TT)
          })),
          isCancelled: () => TT
        }).then((wT => {
          if (!TT && null !== wT) {
            const TT = (0, eT.r)(wT.replay, wT.domEvents, (TT => xT("studio:replayVisit", {
              number: TT
            })));
            GT({
              status: "loaded",
              value: TT
            })
          }
        })).catch((wT => {
          console.error("Failed to load studio replay", wT), TT || GT({
            status: "error",
            message: (0, eT.j)(wT, xT("studio:replayLoadFailed"))
          })
        })), () => {
          TT = !0
        }
      }), [wT, NT, oT]), "loading" === YT.status ? (0, RT.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, RT.jsx)(lT.b, {})
      }) : "preparing" === YT.status ? (0, RT.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, RT.jsx)(lT.b, {}), xT("studio:replayPreparing")]
      }) : "error" === YT.status ? (0, RT.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [YT.message, (0, RT.jsx)(bT.W, {
          onClick: () => {
            VT((TT => TT + 1))
          },
          children: xT("general:tryAgain")
        })]
      }) : (0, RT.jsx)(lN, {
        className: "StudioReplayPlayer",
        data: YT.value,
        labels: hT,
        options: mT,
        autoPlay: rT || oT > 0
      })
    }

    function LN(TT) {
      let {
        onPlay: wT
      } = TT;
      const {
        t: NT
      } = (0, XT.G)();
      return (0, RT.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": NT("general:play"),
        onClick: wT,
        children: (0, RT.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, RT.jsx)(gT.d, {
            name: "play"
          })
        })
      })
    }
    var EN = NT(1501);
    const iN = eT.S.replay,
      cN = eT.S.filters,
      KN = eT.S.endedAt,
      jN = {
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
      PN = {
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

    function qN(TT) {
      let {
        item: wT,
        selected: NT,
        onSelect: dT
      } = TT;
      const {
        t: yT
      } = (0, XT.G)(), xT = (0, eT.l)(wT);
      return (0, RT.jsxs)("button", {
        type: "button",
        className: rT()("StudioReplayListItem", {
          StudioReplayListItemSelected: NT
        }),
        onClick: dT,
        children: [(0, RT.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, RT.jsx)("span", {
            children: (0, eT.h)(wT.startedAtMs)
          }), (0, RT.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: AT(wT.inGameDurationMs)
          })]
        }), xT.length > 0 && (0, RT.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: xT.map((TT => (0, RT.jsx)("span", {
            className: rT()("StudioReplayTag", `StudioReplayTag-${TT}`),
            children: yT(PN[TT])
          }, TT)))
        })]
      })
    }

    function zN(TT) {
      let {
        gameAnalyticsId: wT,
        userContext: NT,
        availability: dT
      } = TT;
      const {
        t: yT
      } = (0, XT.G)();
      return "on" === dT ? (0, RT.jsx)(sN, {
        gameAnalyticsId: wT,
        userContext: NT
      }) : "failed" === dT ? (0, RT.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, RT.jsx)(gT.d, {
          name: "face-dizzy"
        }), yT("studio:replaysStartFailed"), (0, RT.jsx)(bT.W, {
          onClick: () => {
            kT.b.startNow()
          },
          children: yT("general:tryAgain")
        })]
      }) : (0, RT.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, RT.jsx)(lT.b, {})
      })
    }

    function sN(TT) {
      var wT, NT;
      let {
        gameAnalyticsId: yT,
        userContext: xT
      } = TT;
      const {
        t: YT
      } = (0, XT.G)(), GT = function(TT, wT) {
        const {
          t: NT
        } = (0, XT.G)(), [yT, rT] = (0, dT.useState)({
          status: "loading"
        });
        return (0, dT.useEffect)((() => {
          let dT = !1;
          return rT({
            status: "loading"
          }), bN.b.listReplays(wT, TT).then((TT => {
            dT || rT({
              status: "loaded",
              value: TT
            })
          })).catch((TT => {
            console.error("Failed to list studio replays", TT), dT || rT({
              status: "error",
              message: (0, eT.j)(TT, NT("studio:replaysLoadFailed"))
            })
          })), () => {
            dT = !0
          }
        }), [TT]), yT
      }(yT, xT), [oT, VT] = (0, UT.n)(), hT = (0, eT.N)(oT.get(cN)), mT = (0, eT.J)(oT.get(KN)), WT = oT.get(iN), BT = "loaded" === GT.status ? (0, eT.b)(GT.value.recordings, hT, mT) : [], FT = "loaded" === GT.status ? (0, eT.W)(GT.value.recordings, BT, WT) : [], ST = null !== (wT = null !== WT && void 0 !== WT ? WT : null === (NT = FT[0]) || void 0 === NT ? void 0 : NT.recordingId) && void 0 !== wT ? wT : null, [AT, DT] = (0, dT.useState)(WT), [MT, uT] = (0, dT.useState)(!1), fT = (0, dT.useRef)(null), kT = (0, dT.useRef)(null !== WT), ET = (0, dT.useRef)(null);

      function iT(TT) {
        TT === AT && TT === ST || (ET.current = null, kT.current = !0, uT(!0), DT(TT), VT((wT => {
          (0, UT.i)(wT, iN, TT)
        }), {
          push: !0
        }))
      }

      function cT(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        ST !== AT && (ET.current = ST), VT((NT => {
          (0, UT.i)(NT, iN, ST), (0, UT.i)(NT, cN, (0, eT.f)(TT)), wT && (0, UT.i)(NT, KN, null)
        }))
      }
      if ((0, dT.useEffect)((() => {
          null !== WT && WT !== ET.current && DT(WT)
        }), [WT]), (0, dT.useEffect)((() => {
          kT.current && null !== fT.current && (kT.current = !1, fT.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [AT, GT.status]), "loading" === GT.status) return (0, RT.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, RT.jsx)(lT.b, {})
      });
      if ("error" === GT.status) return (0, RT.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, RT.jsx)(gT.d, {
          name: "face-dizzy"
        }), GT.message]
      });
      const {
        recordings: KT,
        dailyQuota: jT
      } = GT.value;
      if (0 === KT.length) return (0, RT.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, RT.jsx)(gT.d, {
          name: "video"
        }), YT(0 === jT ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const PT = eT.O.filter((TT => KT.some((wT => (0, eT.F)(wT, TT))))),
        qT = ST !== AT;
      return (0, RT.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, RT.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== mT && (0, RT.jsxs)(bT.W, {
            active: !0,
            onClick: () => {
              cT(hT, !0)
            },
            children: [YT("studio:replaysFilterEndedAt", {
              minutes: (0, LT.t)(mT.minute, mT.orLonger ? mT.minute : 1 / 0)
            }), (0, RT.jsx)(gT.d, {
              name: "xmark"
            })]
          }), PT.map((TT => (0, RT.jsx)(bT.W, {
            active: hT.includes(TT),
            onClick: () => {
              ! function(TT) {
                cT(hT.includes(TT) ? hT.filter((wT => wT !== TT)) : [...hT, TT])
              }(TT)
            },
            children: YT(jN[TT])
          }, TT))), jT > 0 && (0, RT.jsx)("span", {
            className: "StudioReplaysQuota",
            children: YT("studio:replaysQuota", {
              count: jT
            })
          })]
        }), (0, RT.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, RT.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === BT.length && (0, RT.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [YT("studio:replaysNoMatch"), (0, RT.jsx)(bT.W, {
                onClick: () => {
                  cT([], !0)
                },
                children: YT("studio:replaysClearFilters")
              })]
            }), FT.map((TT => (0, RT.jsx)(qN, {
              item: TT,
              selected: TT.recordingId === ST,
              onSelect: () => {
                iT(TT.recordingId)
              }
            }, TT.recordingId)))]
          }), null !== ST && (0, RT.jsxs)(EN.d, {
            level: 2,
            surface: "page",
            ref: fT,
            className: rT()("StudioReplayViewer", {
              StudioReplayViewerWaiting: qT
            }),
            children: [!qT && (0, RT.jsx)(eN, {
              gameAnalyticsId: yT,
              recordingId: ST,
              userContext: xT,
              autoPlay: MT
            }, ST), qT && (0, RT.jsx)(LN, {
              onPlay: () => {
                iT(ST)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);