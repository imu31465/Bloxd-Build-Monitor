export const id = 339;
export const ids = [339];
export const modules = {
  45248: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      default: () => ke
    });
    var tN = eN(77),
      ON = eN(1354),
      VN = eN.n(ON);
    const uN = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      KN = 3e3;

    function HN(NN) {
      return NN.down && NN.inPlay && !NN.bound
    }

    function FN(NN, nN) {
      let eN = 0,
        tN = NN.length;
      for (; eN < tN;) {
        const ON = eN + tN >> 1;
        NN[ON].atMs <= nN ? eN = ON + 1 : tN = ON
      }
      return eN - 1
    }

    function fN(NN) {
      let {
        code: nN,
        unbound: eN
      } = NN;
      return `${nN}:${eN}`
    }

    function rN(NN, nN) {
      return nN[1] - NN[1] || (NN[0] < nN[0] ? -1 : 1)
    }
    const dN = {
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

    function LN(NN) {
      var nN;
      const eN = dN[NN];
      if (void 0 !== eN) return eN;
      const tN = null !== (nN = /^(?:Key|Digit)(.)$/.exec(NN)) && void 0 !== nN ? nN : /^Numpad(.+)$/.exec(NN);
      return null !== tN ? NN.startsWith("Numpad") ? `Num ${tN[1]}` : tN[1] : NN
    }
    const BN = 250,
      jN = 60;
    var TN = eN(1521);
    const hN = 6;

    function RN(NN) {
      const nN = Math.max(0, Math.floor(NN / 1e3)),
        eN = Math.floor(nN / 3600),
        tN = Math.floor(nN % 3600 / 60),
        ON = String(nN % 60).padStart(2, "0");
      return eN > 0 ? `${eN}:${String(tN).padStart(2,"0")}:${ON}` : `${tN}:${ON}`
    }

    function XN(NN, nN) {
      return getComputedStyle(NN).getPropertyValue(nN).trim()
    }

    function YN(NN, nN) {
      switch (NN.kind) {
        case "note":
          return NN.label;
        case "hidden":
          return nN.tabHidden;
        default:
          return nN[NN.kind]
      }
    }

    function gN(NN) {
      let {
        draw: nN,
        className: eN
      } = NN;
      const ON = (0, tN.useRef)(null);
      return (0, tN.useEffect)((() => {
        const NN = ON.current,
          eN = NN.getContext("2d");
        if (null === nN || null === eN) return;
        const {
          clientWidth: tN,
          clientHeight: VN
        } = NN, uN = window.devicePixelRatio;
        NN.width = Math.round(tN * uN), NN.height = Math.round(VN * uN), eN.setTransform(uN, 0, 0, uN, 0, 0), nN(eN, tN, VN, NN)
      }), [nN]), (0, TN.jsx)("canvas", {
        ref: ON,
        className: eN
      })
    }

    function JN(NN) {
      let {
        controller: nN,
        frames: eN,
        input: ON,
        markers: VN,
        inactiveRanges: uN,
        videoGaps: FN,
        labels: fN
      } = NN;
      const {
        timeline: dN
      } = nN, JN = (0, tN.useRef)(null), [iN, wN] = (0, tN.useState)(0), [ZN, bN] = (0, tN.useState)(null), GN = (0, tN.useRef)(null), sN = Math.max(1, dN.durationMs);
      ! function(NN, nN, eN) {
        (0, tN.useEffect)((() => {
          let tN = 0,
            ON = NaN;
          const VN = () => {
            var uN;
            tN = requestAnimationFrame(VN);
            const KN = (null !== (uN = nN.current) && void 0 !== uN ? uN : NN.getPositionMs()) / Math.max(1, NN.timeline.durationMs) * 100;
            KN !== ON && (ON = KN, eN.current.style.setProperty("--brv-position", `${KN}%`))
          };
          return VN(), () => {
            cancelAnimationFrame(tN)
          }
        }), [NN])
      }(nN, GN, JN), (0, tN.useEffect)((() => {
        const NN = JN.current,
          nN = new ResizeObserver((() => {
            wN(NN.clientWidth)
          }));
        return nN.observe(NN), () => {
          nN.disconnect()
        }
      }), []);
      const cN = (0, tN.useMemo)((() => 0 === iN ? null : function(NN, nN, eN) {
          const tN = Math.max(1, Math.min(eN, Math.floor(nN.durationMs / BN))),
            ON = nN.durationMs / tN,
            VN = new Array(tN).fill(0);
          for (const uN of NN) nN.contains(uN.atMs) && VN[Math.min(tN - 1, Math.floor(nN.toPosition(uN.atMs) / ON))]++;
          return {
            bucketMs: ON,
            fps: VN.map((NN => 0 === NN ? null : 1e3 * NN / ON))
          }
        }(eN, dN, Math.round(iN))), [eN, dN, iN]),
        oN = nN.lowFps,
        yN = (0, tN.useMemo)((() => null === cN ? null : (NN, nN, eN, tN) => {
          ! function(NN, nN, eN, tN, ON, VN) {
            NN.clearRect(0, 0, eN, tN);
            const uN = eN / nN.fps.length;
            nN.fps.forEach(((nN, eN) => {
              if (null === nN) return;
              const KN = Math.max(1, Math.min(nN, jN) / jN * tN);
              NN.fillStyle = nN < ON ? VN.lowFps : VN.fps, NN.fillRect(eN * uN, tN - KN, Math.max(1, uN), KN)
            }))
          }(NN, cN, nN, eN, oN, {
            fps: XN(tN, "--brv-fps"),
            lowFps: XN(tN, "--brv-low-fps")
          })
        }), [cN, oN]),
        CN = (0, tN.useMemo)((() => {
          if (0 === iN || !ON.inputRecorded) return null;
          const NN = function(NN, nN, eN) {
            const tN = Math.max(1, nN.durationMs) / eN,
              ON = new Array(eN).fill(0),
              VN = new Array(eN).fill(0);
            for (const uN of NN) {
              if (!uN.down || !nN.contains(uN.atMs)) continue;
              const NN = Math.min(eN - 1, Math.floor(nN.toPosition(uN.atMs) / tN));
              ON[NN]++, HN(uN) && VN[NN]++
            }
            return {
              presses: ON,
              unbound: VN
            }
          }(ON.keys, dN, Math.max(1, Math.round(iN)));
          return (nN, eN, tN, ON) => {
            ! function(NN, nN, eN, tN, ON) {
              NN.clearRect(0, 0, eN, tN);
              const VN = eN / nN.presses.length;
              nN.presses.forEach(((eN, uN) => {
                if (0 === eN) return;
                const KN = nN.unbound[uN] > 0;
                NN.globalAlpha = KN ? 1 : Math.min(1, .35 + .15 * eN), NN.fillStyle = KN ? ON.unbound : ON.presses, NN.fillRect(uN * VN, 0, Math.max(KN ? 2 : 1, VN), tN)
              })), NN.globalAlpha = 1
            }(nN, NN, eN, tN, {
              presses: XN(ON, "--brv-key-press"),
              unbound: XN(ON, "--brv-key-unbound")
            })
          }
        }), [ON, dN, iN]),
        MN = (0, tN.useMemo)((() => function(NN) {
          const nN = [];
          for (const tN of NN) {
            var eN;
            if (!HN(tN)) continue;
            let NN = nN.at(-1);
            (void 0 === NN || tN.atMs - NN.endMs > KN) && (NN = {
              startMs: tN.atMs,
              endMs: tN.atMs,
              counts: new Map
            }, nN.push(NN)), NN.endMs = tN.atMs, NN.counts.set(tN.code, (null !== (eN = NN.counts.get(tN.code)) && void 0 !== eN ? eN : 0) + 1)
          }
          return nN.map((NN => {
            let {
              startMs: nN,
              endMs: eN,
              counts: tN
            } = NN;
            return {
              startMs: nN,
              endMs: eN,
              keys: [...tN].sort(rN)
            }
          }))
        }(ON.keys.filter((NN => dN.contains(NN.atMs))))), [ON.keys, dN]),
        DN = NN => dN.toPosition(NN) / sN * 100,
        pN = NN => DN(NN) / 100 * iN,
        vN = NN => {
          const nN = JN.current.getBoundingClientRect();
          return {
            px: NN - nN.left,
            positionMs: Math.max(0, Math.min(nN.width, NN - nN.left)) / nN.width * sN
          }
        },
        IN = null === ZN || 0 === iN ? null : {
          px: ZN,
          positionMs: Math.max(0, Math.min(iN, ZN)) / iN * sN
        },
        SN = null === IN || null === cN ? null : function(NN, nN) {
          const eN = Math.max(0, Math.min(NN.fps.length - 1, Math.floor(nN / NN.bucketMs))),
            tN = NN.fps[eN];
          return null === tN ? null : Math.round(tN)
        }(cN, IN.positionMs),
        kN = null !== IN && FN.some((NN => IN.px >= pN(NN.startMs) && IN.px < pN(NN.endMs))),
        UN = null === IN ? void 0 : VN.find((NN => {
          var nN;
          return IN.px >= pN(NN.atMs) - hN && IN.px <= pN(null !== (nN = NN.endMs) && void 0 !== nN ? nN : NN.atMs) + hN
        })),
        QN = null === IN ? void 0 : MN.find((NN => IN.px >= pN(NN.startMs) - hN && IN.px <= pN(NN.endMs) + hN));
      return (0, TN.jsxs)("div", {
        ref: JN,
        className: ON.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: NN => {
          NN.currentTarget.setPointerCapture(NN.pointerId);
          const nN = vN(NN.clientX);
          bN(nN.px), GN.current = nN.positionMs
        },
        onPointerMove: NN => {
          const nN = vN(NN.clientX);
          bN(nN.px), null !== GN.current && (GN.current = nN.positionMs)
        },
        onPointerUp: NN => {
          null !== GN.current && (nN.seekToPosition(vN(NN.clientX).positionMs), GN.current = null)
        },
        onPointerCancel: () => {
          GN.current = null, bN(null)
        },
        onPointerLeave: () => {
          bN(null)
        },
        children: [(0, TN.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, TN.jsx)(gN, {
            draw: yN,
            className: "brv-seekbar-canvas"
          }), uN.map((NN => {
            const nN = DN(NN.startMs);
            return (0, TN.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${nN}%`,
                width: DN(NN.endMs) - nN + "%"
              }
            }, NN.startMs)
          })), FN.map((NN => {
            const nN = DN(NN.startMs);
            return (0, TN.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${nN}%`,
                width: DN(NN.endMs) - nN + "%"
              }
            }, NN.startMs)
          })), (0, TN.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== IN && (0, TN.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: IN.px
            }
          })]
        }), ON.inputRecorded && (0, TN.jsx)(gN, {
          draw: CN,
          className: "brv-seekbar-input"
        }), (0, TN.jsx)("div", {
          className: "brv-seekbar-markers",
          children: VN.map(((NN, nN) => {
            var eN;
            const tN = DN(NN.atMs),
              ON = void 0 !== NN.endMs;
            return (0, TN.jsx)("div", {
              className: `brv-marker brv-marker-${NN.kind}${ON?" brv-marker-range":""}`,
              style: {
                left: `${tN}%`,
                width: ON ? DN(null !== (eN = NN.endMs) && void 0 !== eN ? eN : NN.atMs) - tN + "%" : void 0
              }
            }, nN)
          }))
        }), (0, TN.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== IN && (0, TN.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: IN.px
          },
          children: [RN(IN.positionMs), null !== SN && ` \xb7 ${fN.fps(SN)}`, void 0 !== UN && ` \xb7 ${YN(UN,fN)}`, kN && ` \xb7 ${fN.videoGap}`, void 0 !== QN && ` \xb7 ${fN.unboundKeys((lN=QN.keys,lN.map((NN=>{let[nN,eN]=NN;return eN>1?`${LN(nN)} \xd7${eN}`:LN(nN)})).join(", ")))}`]
        })]
      });
      var lN
    }
    var iN = eN(6716),
      wN = eN(1441),
      ZN = eN(6535),
      bN = eN(1811),
      GN = eN(1797),
      sN = eN(1709),
      cN = eN(8982),
      oN = eN(7491),
      yN = eN(7488);
    const CN = [.5, 1, 2, 4, 8, 16];
    var MN = eN(45252);

    function DN(NN) {
      const nN = NN.filter((NN => NN.endMs > NN.startMs)).sort(((NN, nN) => NN.startMs - nN.startMs)),
        eN = [];
      for (const tN of nN) {
        const NN = eN.at(-1);
        void 0 !== NN && tN.startMs <= NN.endMs ? NN.endMs = Math.max(NN.endMs, tN.endMs) : eN.push({
          ...tN
        })
      }
      return eN
    }
    class pN {
      constructor(NN) {
        this.bT = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.bT = DN(NN), this.positionStarts = [];
        let nN = 0;
        for (const eN of this.bT) this.positionStarts.push(nN), nN += eN.endMs - eN.startMs;
        this.durationMs = nN
      }
      get startMs() {
        var NN, nN;
        return null !== (NN = null === (nN = this.bT[0]) || void 0 === nN ? void 0 : nN.startMs) && void 0 !== NN ? NN : 0
      }
      get endMs() {
        var NN, nN;
        return null !== (NN = null === (nN = this.bT.at(-1)) || void 0 === nN ? void 0 : nN.endMs) && void 0 !== NN ? NN : 0
      }
      toPosition(NN) {
        for (let nN = 0; nN < this.bT.length; nN++) {
          const eN = this.bT[nN];
          if (NN < eN.endMs) return this.positionStarts[nN] + Math.max(0, NN - eN.startMs)
        }
        return this.durationMs
      }
      toTime(NN) {
        const nN = Math.max(0, Math.min(this.durationMs, NN));
        for (let eN = this.bT.length - 1; eN >= 0; eN--)
          if (nN >= this.positionStarts[eN]) return this.bT[eN].startMs + (nN - this.positionStarts[eN]);
        return this.startMs
      }
      contains(NN) {
        return this.bT.some((nN => NN >= nN.startMs && NN < nN.endMs))
      }
      nextPlayableTime(NN) {
        for (const nN of this.bT) {
          if (NN < nN.startMs) return nN.startMs;
          if (NN < nN.endMs) return NN
        }
        return null
      }
    }

    function vN(NN) {
      return [...NN].sort(((NN, nN) => NN.startMs - nN.startMs))
    }

    function IN(NN, nN) {
      let eN = 1 / 0,
        tN = -1 / 0;
      const ON = NN => {
        eN = Math.min(eN, NN), tN = Math.max(tN, NN)
      };
      for (const VN of [...NN.videoSegments, ...NN.telemetryChunks]) ON(VN.startMs), ON(VN.endMs);
      for (const VN of NN.domEvents) ON(nN.toEpoch(VN.timestamp));
      return eN < tN ? {
        startMs: eN,
        endMs: tN
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class SN {
      constructor(NN, nN) {
        this.wallNowMs = nN, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = NN, this.anchorWallMs = nN()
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
      timeAtWall(NN) {
        return this.playingState ? this.anchorTimeMs + (NN - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(NN) {
        this.anchorTimeMs = NN, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(NN) {
        this.reanchor(), this.speedState = NN
      }
      reanchor() {
        const NN = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(NN), this.anchorWallMs = NN
      }
    }
    const kN = "bloxd-clock";
    class UN {
      constructor(NN) {
        this.samples = void 0, this.samples = [];
        for (const eN of NN) {
          var nN;
          const NN = eN.data;
          eN.type === MN.e.Custom && (null === NN || void 0 === NN ? void 0 : NN.tag) === kN && "number" === typeof(null === (nN = NN.payload) || void 0 === nN ? void 0 : nN.epochMs) && this.samples.push({
            domMs: eN.timestamp,
            offsetMs: NN.payload.epochMs - eN.timestamp
          })
        }
        this.samples.sort(((NN, nN) => NN.domMs - nN.domMs))
      }
      toEpoch(NN) {
        return NN + this.offsetAtDom(NN)
      }
      toDom(NN) {
        return NN - this.offsetAtDom(NN)
      }
      offsetAtDom(NN) {
        var nN, eN;
        let tN = 0,
          ON = this.samples.length - 1;
        for (; tN < ON;) {
          const nN = Math.ceil((tN + ON) / 2);
          this.samples[nN].domMs <= NN ? tN = nN : ON = nN - 1
        }
        return null !== (nN = null === (eN = this.samples[tN]) || void 0 === eN ? void 0 : eN.offsetMs) && void 0 !== nN ? nN : 0
      }
    }
    const QN = new Set([MN.f.MouseMove, MN.f.MouseInteraction, MN.f.Scroll, MN.f.Input, MN.f.TouchMove, MN.f.Drag]),
      lN = "bloxd-active",
      xN = "player_death",
      aN = "error",
      PN = {
        $exception: "error",
        [aN]: "error",
        death: "death",
        [xN]: "death"
      };

    function EN(NN, nN, eN) {
      return function(NN, nN) {
        const eN = [];
        for (const tN of NN) {
          let NN = tN.startMs;
          for (const ON of nN) ON.endMs <= NN || ON.startMs >= tN.endMs || (ON.startMs > NN && eN.push({
            startMs: NN,
            endMs: ON.startMs
          }), NN = Math.max(NN, ON.endMs));
          NN < tN.endMs && eN.push({
            startMs: NN,
            endMs: tN.endMs
          })
        }
        return eN
      }(function(NN) {
        const nN = [];
        for (const eN of NN) {
          const NN = nN.at(-1);
          void 0 !== NN && eN.atMs - NN.endMs <= 5e3 ? NN.endMs = eN.atMs : nN.push({
            startMs: eN.atMs,
            endMs: eN.atMs
          })
        }
        return nN
      }(NN), DN([...nN, ...eN])).filter((NN => NN.endMs - NN.startMs >= 1e3))
    }

    function mN(NN) {
      var nN, eN, tN;
      return NN.type === MN.e.IncrementalSnapshot ? QN.has(null !== (eN = null === (tN = NN.data) || void 0 === tN ? void 0 : tN.source) && void 0 !== eN ? eN : -1) : NN.type === MN.e.Custom && (null === (nN = NN.data) || void 0 === nN ? void 0 : nN.tag) === lN
    }
    const WN = {
        [MN.g.MouseDown]: "mouse",
        [MN.g.TouchStart]: "touch"
      },
      zN = {
        [MN.g.MouseUp]: "mouse",
        [MN.g.TouchEnd]: "touch",
        [MN.g.TouchCancel]: "touch"
      };

    function qN(NN) {
      var nN, eN;
      const tN = NN.data;
      if (NN.type !== MN.e.IncrementalSnapshot || (null === tN || void 0 === tN ? void 0 : tN.source) !== MN.f.MouseInteraction) return null;
      const ON = WN[null !== (nN = tN.type) && void 0 !== nN ? nN : -1],
        VN = null !== ON && void 0 !== ON ? ON : zN[null !== (eN = tN.type) && void 0 !== eN ? eN : -1];
      return void 0 === VN ? null : {
        kind: 1 === tN.pointerType ? "touch" : VN,
        change: void 0 === ON ? -1 : 1
      }
    }

    function AN(NN) {
      var nN;
      return NN.type === MN.e.IncrementalSnapshot && (null === (nN = NN.data) || void 0 === nN ? void 0 : nN.source) === MN.f.Scroll
    }

    function Nn(NN, nN, eN) {
      const tN = [],
        ON = {},
        VN = (NN, nN) => {
          const eN = ON[NN];
          void 0 !== eN && (tN.push({
            startMs: eN.sinceMs,
            endMs: Math.min(nN, eN.sinceMs + 6e4)
          }), delete ON[NN])
        };
      let uN = 0;
      const KN = NN => {
        for (; uN < eN.length && eN[uN].startMs <= NN; uN++) VN("mouse", eN[uN].startMs), VN("touch", eN[uN].startMs)
      };
      for (const HN of NN) {
        const NN = nN.toEpoch(HN.timestamp);
        KN(NN);
        for (const nN of ["mouse", "touch"]) void 0 !== ON[nN] && NN - ON[nN].sinceMs > 6e4 && VN(nN, NN);
        if (AN(HN)) VN("touch", NN);
        else {
          const nN = qN(HN),
            eN = null === nN ? void 0 : ON[nN.kind];
          1 === (null === nN || void 0 === nN ? void 0 : nN.change) && void 0 === eN ? ON[nN.kind] = {
            count: 1,
            sinceMs: NN
          } : null !== nN && void 0 !== eN && (eN.count += nN.change, 0 === eN.count && VN(nN.kind, NN))
        }
        mN(HN) && tN.push({
          startMs: NN,
          endMs: NN
        })
      }
      return KN(1 / 0), VN("mouse", 1 / 0), VN("touch", 1 / 0), tN.sort(((NN, nN) => NN.startMs - nN.startMs))
    }

    function nn(NN, nN) {
      const eN = [];
      for (const uN of NN)
        if (uN.type === MN.e.Custom) {
          var tN;
          const NN = null === (tN = uN.data) || void 0 === tN ? void 0 : tN.tag,
            ON = void 0 === NN ? void 0 : PN[NN];
          void 0 !== ON && eN.push({
            kind: ON,
            atMs: nN.toEpoch(uN.timestamp)
          })
        } else if (uN.type === MN.e.Plugin) {
        var ON, VN;
        const NN = uN.data;
        "rrweb/console@1" !== (null === NN || void 0 === NN ? void 0 : NN.plugin) || "error" !== (null === (ON = NN.payload) || void 0 === ON ? void 0 : ON.level) && "assert" !== (null === (VN = NN.payload) || void 0 === VN ? void 0 : VN.level) || eN.push({
          kind: "error",
          atMs: nN.toEpoch(uN.timestamp)
        })
      }
      return eN
    }
    const en = 3e6;
    class tn {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : en;
        this.fetchUrls = NN, this.onUrls = nN, this.wallNowMs = eN, this.refreshableAfterMs = tN, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = eN()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const NN = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        NN > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), NN) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(NN) {
        this.inFlight = !0;
        const nN = this.wallNowMs();
        this.lastRefreshWallMs = nN;
        let eN = !1;
        NN().then((NN => {
          this.destroyed || (this.urlsFetchedAtWallMs = nN, this.onUrls(NN))
        })).catch((NN => {
          console.error("Failed to refresh the replay's URLs.", NN), eN = !0
        })).finally((() => {
          this.inFlight = !1, eN && this.request()
        }))
      }
    }
    class On {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : en;
        this.source = NN, this.description = nN, this.wallNowMs = eN, this.refreshableAfterMs = tN, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(NN) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const nN = this.wallNowMs();
        for (const eN of NN) this.entries.set(eN.sequence, {
          urls: eN,
          fetchedAtWallMs: nN
        })
      }
      get(NN) {
        const nN = this.getFresh(NN);
        return null !== nN ? nN : null === this.source || this.unavailable.has(NN) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(NN) {
        return null === this.getFresh(NN) && !this.unavailable.has(NN)
      }
      request(NN) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const nN = NN.filter((NN => this.needs(NN)));
        nN.length > 0 && this.fetch(this.source, nN.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(NN) {
        const nN = this.entries.get(NN);
        return void 0 === nN ? null : null === this.source || this.wallNowMs() - nN.fetchedAtWallMs < this.refreshableAfterMs ? nN.urls : null
      }
      fetch(NN, nN) {
        this.inFlight = !0;
        const eN = this.wallNowMs();
        NN.load(nN).then((NN => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const tN = new Set;
          for (const nN of NN) this.entries.set(nN.sequence, {
            urls: nN,
            fetchedAtWallMs: eN
          }), tN.add(nN.sequence);
          for (const eN of nN) tN.has(eN) || (console.warn(`Replay sequence ${eN} has no ${this.description}.`), this.unavailable.add(eN))
        })).catch((NN => {
          console.error(`Failed to fetch the replay's ${this.description}.`, NN), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class Vn {
      constructor(NN, nN, eN, tN) {
        let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          uN = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : en;
        this.load = nN, this.onLoaded = eN, this.onFailed = tN, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = un([]), this.hidden = [], this.destroyed = !1, this.chunks = [...NN].sort(((NN, nN) => NN.startMs - nN.startMs)).map((NN => ({
          chunk: NN,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new On(ON, "telemetry URLs", VN, uN), this.urls.reset(Fn(NN))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((NN => "loaded" === NN.status)).length
      }
      update(NN, nN, eN) {
        if (null === this.load || this.destroyed) return;
        const tN = nN.toPosition(NN),
          ON = nN.toTime(tN - 1e4),
          VN = nN.toTime(tN + 6e4 * Math.max(1, eN)),
          uN = nN.toTime(tN + 12e4 * Math.max(1, eN)),
          KN = this.chunks.filter((NN => "idle" === NN.status && NN.chunk.endMs >= ON && NN.chunk.startMs <= uN)).sort(((nN, eN) => fn(NN, nN.chunk) - fn(NN, eN.chunk)));
        this.urls.request(KN.flatMap((NN => {
          var nN;
          let {
            chunk: eN
          } = NN;
          return null !== (nN = eN.sequence) && void 0 !== nN ? nN : []
        })));
        for (const HN of KN) {
          if (this.loading >= 3) return;
          const NN = HN.chunk.startMs <= VN ? this.getUrl(HN.chunk) : null;
          null !== NN && this.startLoad(HN, NN, this.load)
        }
      }
      replaceUrls(NN) {
        this.urls.reset(Fn(NN));
        for (const nN of this.chunks) {
          const eN = NN.find((NN => NN.startMs === nN.chunk.startMs && NN.endMs === nN.chunk.endMs));
          void 0 !== eN && (nN.chunk = eN, "failed" === nN.status && (nN.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(NN) {
        var nN;
        if (void 0 === NN.sequence) return null !== (nN = NN.url) && void 0 !== nN ? nN : null;
        const eN = this.urls.get(NN.sequence);
        return "string" === typeof eN ? null : eN.url
      }
      startLoad(NN, nN, eN) {
        NN.status = "loading", NN.attempts++, this.loading++, eN(nN).then((nN => {
          this.destroyed || (NN.status = "loaded", NN.telemetry = nN, this.merge(), this.onLoaded())
        })).catch((nN => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${NN.chunk.startMs}-${NN.chunk.endMs}.`, nN), NN.status = NN.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const NN = function(NN) {
          const nN = [];
          let eN = !1;
          for (const tN of NN) {
            const NN = nN.at(-1);
            if (null === tN.telemetry) {
              eN = !1;
              continue
            }
            const ON = Kn(tN.telemetry, tN.chunk);
            void 0 !== NN && eN && tN.chunk.startMs <= NN.endMs + 1e3 ? (NN.telemetry.push(ON), NN.endMs = tN.chunk.endMs) : (nN.push({
              telemetry: [ON],
              endMs: tN.chunk.endMs
            }), eN = !0)
          }
          return nN.map((NN => ({
            telemetry: Hn(un(NN.telemetry), NN.endMs),
            endMs: NN.endMs
          })))
        }(this.chunks);
        this.merged = un(NN.map((NN => NN.telemetry))), this.hidden = NN.flatMap((NN => function(NN, nN) {
          const eN = [];
          let tN = null;
          for (const {
              atMs: ON,
              event: VN
            }
            of NN.events) "hidden" === VN && null === tN ? tN = ON : "visible" === VN && null !== tN && (eN.push({
            startMs: tN,
            endMs: ON
          }), tN = null);
          return null !== tN && eN.push({
            startMs: tN,
            endMs: nN
          }), DN(eN)
        }(NN.telemetry, NN.endMs)))
      }
    }

    function un(NN) {
      return {
        inputRecorded: NN.some((NN => NN.keys.length > 0)),
        frames: NN.flatMap((NN => NN.frames)),
        states: NN.flatMap((NN => NN.states)),
        events: NN.flatMap((NN => NN.events)),
        actions: NN.flatMap((NN => NN.actions)),
        keys: NN.flatMap((NN => NN.keys))
      }
    }

    function Kn(NN, nN) {
      const {
        actions: eN
      } = NN;
      return !NN.inputRecorded || eN.length > 0 && eN[0].atMs <= nN.startMs + 1 ? NN : {
        ...NN,
        actions: [{
          atMs: nN.startMs,
          bits: 0
        }, ...eN]
      }
    }

    function Hn(NN, nN) {
      const eN = NN.actions.at(-1);
      return void 0 === eN || 0 === eN.bits ? NN : {
        ...NN,
        actions: [...NN.actions, {
          atMs: nN,
          bits: 0
        }]
      }
    }

    function Fn(NN) {
      return NN.flatMap((NN => {
        let {
          sequence: nN,
          url: eN
        } = NN;
        return void 0 === nN || void 0 === eN ? [] : [{
          sequence: nN,
          url: eN
        }]
      }))
    }

    function fn(NN, nN) {
      return NN < nN.startMs ? nN.startMs - NN : NN > nN.endMs ? 2 * (NN - nN.endMs) : 0
    }
    class rn {
      constructor(NN, nN, eN, tN) {
        this.data = NN, this.domClock = nN, this.timeline = eN, this.options = tN, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new Vn(NN.telemetryChunks, tN.loadTelemetryChunk, (() => {
          this.rebuild()
        }), tN.onTelemetryFailed, tN.telemetryUrls), this.rebuild()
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
      update(NN, nN) {
        this.telemetry.update(NN, this.timeline, nN)
      }
      replaceTelemetryUrls(NN) {
        this.telemetry.replaceUrls(NN)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(NN) {
        return this.telemetry.hiddenRanges.some(dn(NN))
      }
      isVideoGapAt(NN) {
        return this.videoGapRanges.some(dn(NN))
      }
      rebuild() {
        const NN = this.telemetry.telemetry,
          nN = this.telemetry.hiddenRanges;
        var eN, tN;
        this.videoGapRanges = EN(NN.frames, this.data.videoSegments, nN), null !== this.activity && (eN = this.activity.hidden, tN = nN, eN.length === tN.length && eN.every(((NN, nN) => NN.startMs === tN[nN].startMs && NN.endMs === tN[nN].endMs))) || (this.activity = {
          hidden: nN,
          bT: Nn(this.data.domEvents, this.domClock, nN)
        }), this.inactiveRangeList = function(NN, nN, eN, tN) {
          const ON = [...nN];
          if (NN.length > 0) {
            let nN = eN.startMs;
            for (const VN of [...NN, {
                startMs: eN.endMs,
                endMs: eN.endMs
              }]) {
              const NN = VN.startMs - 1e3;
              NN - nN >= tN && ON.push({
                startMs: nN,
                endMs: NN
              }), nN = Math.max(nN, VN.endMs)
            }
          }
          return DN(ON).filter((NN => NN.endMs - NN.startMs >= tN))
        }(this.activity.bT, nN, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(NN) {
          const {
            timeline: nN
          } = NN;
          return [...nn(NN.domEvents, NN.domClock), ...NN.telemetry.events.filter((NN => {
            let {
              event: nN
            } = NN;
            return "contextLost" === nN
          })).map((NN => {
            let {
              atMs: nN
            } = NN;
            return {
              kind: "graphicsCrash",
              atMs: nN
            }
          })), ...NN.hidden.map((NN => ({
            kind: "hidden",
            atMs: NN.startMs,
            endMs: NN.endMs
          }))), ...NN.extraMarkers].filter((NN => NN.atMs >= nN.startMs && NN.atMs <= nN.endMs && (nN.contains(NN.atMs) || nN.contains(NN.atMs - 1)))).sort(((NN, nN) => NN.atMs - nN.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: NN,
          extraMarkers: this.data.markers,
          hidden: nN,
          timeline: this.timeline
        })
      }
    }

    function dn(NN) {
      return nN => NN >= nN.startMs && NN < nN.endMs
    }
    class Ln {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (NN, nN, eN) => {
            let {
              replayer: tN
            } = eN;
            this.record(NN), nN && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(tN)
            })))
          }
        }
      }
      settle(NN) {
        const nN = NN.iframe.contentDocument;
        if (null === nN || void 0 === nN || !nN.documentElement.classList.contains("rrweb-paused")) return;
        const eN = NN.getMetaData().startTime + NN.getCurrentTime();
        ! function(NN, nN, eN, tN) {
          for (const ON of NN) {
            const NN = ON.effect,
              VN = eN.get(nN.getId(NN.target)),
              uN = void 0 === VN ? 1 / 0 : tN - VN,
              KN = Math.min(Math.max(uN, Number(ON.currentTime)), Number(NN.getComputedTiming().endTime));
            Number.isFinite(KN) && (ON.currentTime = KN)
          }
        }(nN.getAnimations(), NN.getMirror(), this.addedAt, eN)
      }
      record(NN) {
        if (NN.type === MN.e.FullSnapshot) this.addedAt.clear();
        else if (NN.type === MN.e.IncrementalSnapshot && NN.data.source === MN.f.Mutation) {
          for (const {
              id: nN
            }
            of NN.data.removes) this.addedAt.delete(nN);
          for (const {
              node: nN
            }
            of NN.data.adds) this.addedAt.set(nN.id, NN.timestamp)
        }
      }
    }
    const Bn = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      jn = new Set(["srcset", "imagesrcset"]),
      Tn = new Set(["to", "from", "by", "values"]),
      hn = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      Rn = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      Xn = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      Yn = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      gn = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      Jn = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      wn = /^data:image\/(?!svg)/i,
      Zn = "about:invalid";

    function bn(NN, nN) {
      let {
        hosts: eN
      } = nN, tN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const ON = NN.trim();
      if (/[\\\u0000-\u001f]/.test(ON)) return !1;
      if (!Jn.test(ON)) return !0;
      let VN;
      try {
        VN = new URL(ON.startsWith("//") ? `https:${ON}` : ON)
      } catch {
        return !1
      }
      return "data:" === VN.protocol ? tN ? "text/css" !== ON.slice(5).split(/[,;]/)[0].trim().toLowerCase() : wn.test(ON) : "blob:" === VN.protocol || ("http:" === VN.protocol || "https:" === VN.protocol) && eN.some((NN => VN.hostname === NN || VN.hostname.endsWith(`.${NN}`)))
    }

    function Gn(NN, nN) {
      return NN.replace(Rn, (function(NN) {
        for (var eN = arguments.length, tN = new Array(eN > 1 ? eN - 1 : 0), ON = 1; ON < eN; ON++) tN[ON - 1] = arguments[ON];
        if (bn(tN.slice(0, 7).find((NN => "string" === typeof NN)), nN, !0)) return NN;
        const VN = NN.slice(0, 4).toLowerCase();
        return "url(" === VN ? `url("${Zn}")` : "@imp" === VN ? `@import "${Zn}"` : `"${Zn}"`
      }))
    }

    function sn(NN) {
      return gn.test(NN.replace(Rn, '""'))
    }

    function cn(NN) {
      let nN = "between";
      for (let eN = 0; eN < NN.length; eN++) {
        const tN = NN[eN];
        if ("/" === tN && "*" === NN[eN + 1]) {
          if (eN = NN.indexOf("*/", eN + 2), -1 === eN) return "open";
          eN++, nN = "between"
        } else if ('"' === tN || "'" === tN) {
          for (eN++; eN < NN.length && NN[eN] !== tN && !/[\n\r\f]/.test(NN[eN]); eN++) "\\" === NN[eN] && eN++;
          if (eN >= NN.length) return "open";
          nN = "token"
        } else "\\" === tN ? (eN++, nN = "token") : ";" === tN || "{" === tN || "}" === tN ? nN = "between" : /\s/.test(tN) || (nN = "token")
      }
      return nN
    }

    function yn(NN, nN) {
      const eN = Gn(NN, nN);
      if (sn(eN) || "open" === cn(eN)) return "";
      if (!eN.includes("\\")) return eN;
      const tN = function(NN) {
        return NN.replace(Yn, ((NN, nN, eN) => void 0 !== nN ? String.fromCodePoint(Math.min(parseInt(nN, 16), 1114111)) : null !== eN && void 0 !== eN ? eN : ""))
      }(eN);
      return Gn(tN, nN) !== tN || sn(tN) ? "" : eN
    }

    function Cn(NN, nN) {
      const eN = Xn.test(NN) ? yn(NN, nN) : NN;
      return eN.split("/* rr_split */").every((NN => "between" === cn(NN))) ? eN : ""
    }

    function Mn(NN, nN, eN) {
      if ("string" === typeof nN) {
        const tN = NN.toLowerCase();
        if (hn.has(tN)) return null;
        if (jn.has(tN)) return function(NN, nN) {
          return NN.split(",").every((NN => {
            const eN = NN.trim().split(/\s+/)[0];
            return void 0 === eN || "" === eN || bn(eN, nN)
          }))
        }(nN, eN) ? nN : null;
        if (Tn.has(tN)) {
          return nN.split(";").every((NN => bn(NN, eN))) ? Mn("", nN, eN) : null
        }
        return Bn.has(tN) ? bn(nN, eN) ? nN : null : "_csstext" === tN ? Cn(nN, eN) : Xn.test(nN) ? yn(nN, eN) : nN
      }
      if (Array.isArray(nN)) return nN.map((NN => Mn("", NN, eN)));
      if (null !== nN && "object" === typeof nN) {
        const tN = "style" === NN.toLowerCase(),
          ON = {};
        for (const [NN, uN] of Object.entries(nN)) ON[NN] = Mn(tN ? "" : NN, uN, eN);
        const {
          id: VN
        } = ON;
        if ("number" === typeof VN && eN.styleTextIds.has(VN))
          for (const NN of ["textContent", "value"]) {
            const nN = ON[NN];
            "string" === typeof nN && (ON[NN] = Cn(nN, eN))
          }
        return ON
      }
      return nN
    }

    function Dn(NN, nN) {
      const eN = (NN, tN) => {
        if (null === NN || "object" !== typeof NN) return;
        const ON = NN;
        if (nN(ON, tN), Array.isArray(ON.childNodes))
          for (const nN of ON.childNodes) eN(nN, ON.id)
      };
      for (const tN of NN) {
        const NN = tN.data;
        if (tN.type === MN.e.FullSnapshot) eN(null === NN || void 0 === NN ? void 0 : NN.node, null);
        else if (tN.type === MN.e.IncrementalSnapshot && Array.isArray(null === NN || void 0 === NN ? void 0 : NN.adds))
          for (const nN of NN.adds) eN(null === nN || void 0 === nN ? void 0 : nN.node, null === nN || void 0 === nN ? void 0 : nN.parentId)
      }
    }

    function pn(NN) {
      const nN = new Set,
        eN = [];
      Dn(NN, ((NN, tN) => {
        let {
          id: ON,
          tagName: VN
        } = NN;
        "number" === typeof ON && ("string" === typeof VN && "style" === VN.toLowerCase() && nN.add(ON), eN.push({
          id: ON,
          parentId: tN
        }))
      }));
      const tN = new Set;
      for (const {
          id: ON,
          parentId: VN
        }
        of eN) "number" === typeof VN && nN.has(VN) && tN.add(ON);
      return tN
    }
    const vn = {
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
      In = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      Sn = "(min-width: 0px)",
      kn = "(not (min-width: 0px))",
      Un = /@media\b[^{;]*/gi,
      Qn = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      xn = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      an = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function Pn(NN) {
      const nN = NN.attributes,
        eN = null === nN || void 0 === nN ? void 0 : nN.rel,
        tN = null === nN || void 0 === nN ? void 0 : nN.href;
      return "link" === NN.tagName && "string" === typeof eN && eN.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof tN ? tN : null
    }

    function En(NN) {
      const nN = new Map;
      Dn(NN, (NN => {
        const eN = Pn(NN);
        null !== eN && nN.set(NN.id, eN)
      }));
      const eN = new Map;
      for (const ON of NN) {
        const NN = ON.data;
        if (ON.type === MN.e.IncrementalSnapshot && (null === NN || void 0 === NN ? void 0 : NN.source) === MN.f.Mutation)
          for (const ON of null !== (tN = NN.attributes) && void 0 !== tN ? tN : []) {
            var tN;
            const NN = ON.attributes._cssText,
              VN = nN.get(ON.id);
            "string" !== typeof NN || void 0 === VN || eN.has(VN) || eN.set(VN, NN)
          }
      }
      return eN
    }

    function mn(NN, nN, eN) {
      var tN;
      if ("string" === typeof NN) {
        if (!nN) return NN;
        const tN = function(NN) {
          return NN.replace(xn, "$1-webkit-mask-clip: $3; $2")
        }(NN);
        return null === eN.pointer ? tN : function(NN, nN) {
          return NN.replace(Un, (NN => NN.replace(Qn, ((NN, eN, tN) => {
            const ON = eN.toLowerCase(),
              VN = vn[nN][ON];
            if (void 0 === tN) return "none" === VN ? kn : Sn;
            const uN = tN.toLowerCase();
            return In[ON].includes(uN) ? uN === VN ? Sn : kn : NN
          }))))
        }(tN, eN.pointer)
      }
      if (Array.isArray(NN)) {
        let nN = !1;
        const tN = NN.map((NN => {
          const tN = mn(NN, !1, eN);
          return nN ||= tN !== NN, tN
        }));
        return nN ? tN : NN
      }
      if (null === NN || "object" !== typeof NN) return NN;
      const ON = function(NN, nN) {
          const eN = NN.attributes,
            tN = Pn(NN),
            ON = null !== tN && void 0 === (null === eN || void 0 === eN ? void 0 : eN._cssText) ? nN.sheets.get(tN) : void 0;
          return void 0 === ON ? NN : {
            ...NN,
            attributes: {
              ...eN,
              _cssText: ON
            }
          }
        }(NN, eN),
        {
          id: VN
        } = ON,
        uN = "number" === typeof VN && eN.styleTextIds.has(VN);
      let KN = null;
      for (const [HN, FN] of Object.entries(ON)) {
        const NN = mn(FN, an.has(HN) || uN && ("textContent" === HN || "value" === HN), eN);
        NN !== FN && (KN ??= {
          ...ON
        }, KN[HN] = NN)
      }
      return null !== (tN = KN) && void 0 !== tN ? tN : ON
    }
    const Wn = "brv-styles",
      zn = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      qn = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${zn.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class An {
      static create(NN, nN, eN, tN, ON, VN, uN, KN) {
        if (!nN.some((NN => NN.type === MN.e.FullSnapshot))) return null;
        const HN = function(NN, nN) {
          const eN = {
            sheets: En(NN),
            styleTextIds: pn(NN),
            pointer: nN
          };
          return NN.map((NN => {
            if (NN.type !== MN.e.FullSnapshot && NN.type !== MN.e.IncrementalSnapshot) return NN;
            const nN = mn(NN.data, !1, eN);
            return nN === NN.data ? NN : {
              ...NN,
              data: nN
            }
          }))
        }(function(NN, nN) {
          const eN = {
            hosts: nN,
            styleTextIds: pn(NN)
          };
          return NN.map((NN => NN.type === MN.e.Meta ? NN : {
            ...NN,
            data: Mn("data", NN.data, eN)
          }))
        }(nN, VN), eN);
        return new An(NN, HN, tN, ON, uN, KN)
      }
      constructor(NN, nN, eN, tN, ON, VN) {
        var uN, KN, HN, FN;
        this.domClock = eN, this.canvasSelectors = tN, this.videoLayer = ON, this.replayer = void 0, this.pausedAnimations = new Ln, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (uN = null === (KN = nN[0]) || void 0 === KN ? void 0 : KN.timestamp) && void 0 !== uN ? uN : 0, this.lastDomMs = null !== (HN = null === (FN = nN.at(-1)) || void 0 === FN ? void 0 : FN.timestamp) && void 0 !== HN ? HN : 0, this.replayer = new MN.h(nN, {
          root: NN,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: zn
        }), this.replayer.on("resize", (NN => {
          const {
            width: nN,
            height: eN
          } = NN;
          VN({
            width: nN,
            height: eN
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(NN, nN) {
        const eN = this.domOffsetAt(NN);
        nN ? this.replayer.play(eN) : this.replayer.pause(eN), this.lastDomCheckMs = performance.now()
      }
      update(NN, nN, eN) {
        eN - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = eN, this.placeVideoOverCanvas()), nN && eN - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = eN, this.checkDrift(NN))
      }
      setSpeed(NN) {
        this.replayer.setConfig({
          speed: NN
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(NN) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(NN)) - this.firstDomMs)
      }
      checkDrift(NN) {
        const nN = this.domOffsetAt(NN);
        nN >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - nN) > 400 && this.replayer.play(nN)
      }
      placeVideoOverCanvas() {
        const NN = this.replayer.iframe.contentDocument,
          nN = null === NN ? null : function(NN, nN) {
            for (const eN of nN) {
              const nN = NN.querySelector(eN);
              if (null !== nN) return nN
            }
            return null
          }(NN, this.canvasSelectors),
          eN = this.videoLayer.element;
        null !== nN ? (eN.previousSibling !== nN && nN.after(eN), eN.style.display = "", eN.style.left = `${nN.offsetLeft}px`, eN.style.top = `${nN.offsetTop}px`, eN.style.width = `${nN.offsetWidth}px`, eN.style.height = `${nN.offsetHeight}px`) : eN.style.display = "none"
      }
    }
    const Ne = {
      width: 1280,
      height: 720
    };
    class ne {
      constructor(NN, nN) {
        this.root = NN, this.onViewportChanged = nN, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", NN.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(NN)
      }
      setViewport(NN) {
        var nN;
        null === NN || NN.width <= 0 || NN.height <= 0 || NN.width === (null === (nN = this.viewport) || void 0 === nN ? void 0 : nN.width) && NN.height === this.viewport.height || (this.viewport = NN, this.element.style.width = `${NN.width}px`, this.element.style.height = `${NN.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var NN;
        const nN = null !== (NN = this.viewport) && void 0 !== NN ? NN : Ne,
          eN = this.root.getBoundingClientRect(),
          tN = Math.min(eN.width / nN.width, eN.height / nN.height),
          ON = (eN.width - nN.width * tN) / 2,
          VN = (eN.height - nN.height * tN) / 2;
        this.element.style.transform = `translate(${ON}px, ${VN}px) scale(${tN})`
      }
    }
    class ee {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : en;
        this.urls = void 0, this.urls = new On(NN, "video URLs", nN, eN)
      }
      reset(NN) {
        this.urls.reset(NN.flatMap((NN => {
          var nN;
          return null !== (nN = function(NN) {
            return "url" in NN ? null === NN.url ? null : {
              sequence: NN.sequence,
              url: NN.url
            } : void 0 === NN.partUrls ? null : {
              sequence: NN.sequence,
              partUrls: NN.partUrls
            }
          }(NN)) && void 0 !== nN ? nN : []
        })))
      }
      get(NN) {
        return this.urls.get(NN)
      }
      update(NN, nN, eN) {
        this.urls.request(function(NN, nN, eN, tN) {
          return NN.filter((NN => NN.endMs > nN && NN.startMs < nN + eN && tN(NN.sequence))).map((NN => NN.sequence))
        }(NN, nN, 12e4 * Math.max(1, eN), (NN => this.urls.needs(NN))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function te(NN, nN, eN) {
      const tN = [];
      let ON = NN.length,
        VN = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, NN.length)
      }, (() => (async () => {
        for (; VN < ON;) {
          const KN = VN++;
          try {
            tN[KN] = await nN(NN[KN], eN)
          } catch (uN) {
            if (eN.aborted) throw uN;
            console.warn(`Replay video part ${KN} failed to load; playing the parts before it.`, uN), ON = Math.min(ON, KN)
          }
        }
      })()))), tN.slice(0, ON)
    }

    function Oe(NN) {
      const nN = [];
      let eN = 0;
      for (const fN of NN) nN.push(eN), eN += fN.byteLength;
      let tN = 0;
      const ON = eN => {
          for (; nN[tN] > eN;) tN--;
          for (; tN + 1 < nN.length && nN[tN + 1] <= eN;) tN++;
          return NN[tN][eN - nN[tN]]
        },
        VN = NN => ON(NN) * 2 ** 24 + 65536 * ON(NN + 1) + 256 * ON(NN + 2) + ON(NN + 3);
      let uN = 0,
        KN = !1,
        HN = !1,
        FN = 0;
      for (; uN + 8 <= eN;) {
        const NN = String.fromCharCode(ON(uN + 4), ON(uN + 5), ON(uN + 6), ON(uN + 7));
        let nN = VN(uN);
        if (1 === nN) {
          if (uN + 16 > eN) break;
          nN = VN(uN + 8) * 2 ** 32 + VN(uN + 12)
        } else 0 === nN && (nN = eN - uN);
        if (nN < 8 || uN + nN > eN) break;
        uN += nN, "moov" === NN ? KN = !0 : "moof" === NN ? HN = !0 : "mdat" === NN && HN ? (HN = !1, FN = uN) : !HN && FN > 0 && (FN = uN)
      }
      return KN && FN > 0 ? FN : null
    }
    async function Ve(NN, nN) {
      const eN = await fetch(NN, {
        signal: nN
      });
      if (!eN.ok) throw new Error(`HTTP ${eN.status}`);
      return eN.arrayBuffer()
    }
    class ue {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ve,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = NN, this.capacity = nN, this.blobs = new Map
      }
      get(NN, nN) {
        const eN = Ke(NN, nN),
          tN = this.blobs.get(eN);
        return void 0 === tN ? null : (this.remember(eN, tN), tN)
      }
      async load(NN, nN, eN) {
        const tN = await te(nN, this.fetchPart, eN),
          ON = function(NN) {
            const nN = NN.map((NN => new Uint8Array(NN))),
              eN = Oe(nN);
            return null === eN ? null : new Blob(function(NN, nN) {
              const eN = [];
              let tN = nN;
              for (const ON of NN) {
                if (tN <= 0) break;
                eN.push(ON.byteLength <= tN ? ON : ON.subarray(0, tN)), tN -= ON.byteLength
              }
              return eN
            }(nN, eN), {
              type: "video/mp4"
            })
          }(tN);
        return null !== ON && tN.length === nN.length && this.remember(Ke(NN, nN.length), ON), ON
      }
      remember(NN, nN) {
        this.blobs.delete(NN), this.blobs.set(NN, nN), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function Ke(NN, nN) {
      return `${NN}/${nN}`
    }

    function He(NN) {
      const nN = function(NN) {
        return NN.map(((nN, eN) => {
          const tN = NN[eN + 1];
          return void 0 === tN ? nN.endMs : Math.min(nN.endMs, tN.startMs)
        }))
      }(NN);
      return NN.map(((NN, eN) => ({
        ...NN,
        endMs: nN[eN]
      }))).filter((NN => NN.endMs > NN.startMs))
    }

    function Fe(NN, nN) {
      let eN = 0,
        tN = NN.length - 1;
      for (; eN <= tN;) {
        const ON = eN + tN >> 1,
          VN = NN[ON];
        if (nN < VN.startMs) tN = ON - 1;
        else {
          if (!(nN >= VN.endMs)) return VN;
          eN = ON + 1
        }
      }
      return null
    }

    function fe(NN, nN) {
      return (nN - NN.startMs) / 1e3
    }

    function re(NN) {
      return Math.max(.4, .1 * NN)
    }

    function de(NN) {
      return Math.max(.0625, Math.min(16, NN))
    }
    class Le {
      constructor(NN, nN, eN, tN, ON, VN, uN) {
        this.still = nN, this.clock = eN, this.frameDurationS = tN, this.wallNowMs = ON, this.onLoadFailed = uN, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new ue, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = He(NN), this.segmentUrls = new ee(VN), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(NN) {
        var nN, eN;
        const tN = null !== (nN = null !== (eN = Fe(this.segments, NN)) && void 0 !== eN ? eN : this.segments.find((nN => nN.startMs > NN))) && void 0 !== nN ? nN : this.segments.at(-1);
        return void 0 === tN ? null : {
          width: tN.width,
          height: tN.height
        }
      }
      failedAt(NN) {
        const nN = Fe(this.segments, NN);
        return null !== nN && this.failed.has(nN.sequence)
      }
      replaceSegments(NN, nN) {
        for (const eN of this.slots.values()) this.release(eN);
        this.slots.clear(), this.failed.clear(), this.segments = He(NN), this.segmentUrls.reset(this.segments), this.still = nN
      }
      update(NN) {
        var nN, eN;
        this.segmentUrls.update(this.segments, NN, this.clock.speed);
        const tN = Fe(this.segments, NN),
          ON = function(NN, nN) {
            const eN = NN.find((NN => NN.startMs > nN));
            return void 0 === eN ? null : eN.startMs - nN <= ("parts" in eN ? 15e3 : 8e3) ? eN : null
          }(this.segments, NN);
        this.evictExcept([tN, ON, null !== (nN = null === (eN = this.shown) || void 0 === eN ? void 0 : eN.segment) && void 0 !== nN ? nN : null]), null !== ON && this.getSlot(ON), this.showStill(null === tN ? function(NN, nN, eN) {
          if (null === nN) return null;
          const tN = NN.at(-1);
          return void 0 === tN ? eN >= nN.atMs - 1e4 ? nN : null : eN >= tN.endMs && Math.abs(nN.atMs - tN.endMs) <= 1e4 ? nN : null
        }(this.segments, this.still, NN) : null);
        const VN = null === tN ? null : this.getSlot(tN);
        if (null !== VN) {
          this.sync(VN, fe(VN.segment, NN)), VN.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !VN.video.seeking && this.show(VN);
          for (const NN of this.slots.values()) NN === VN || NN.video.paused || NN.video.pause()
        } else {
          null === tN && this.show(null);
          for (const NN of this.slots.values()) NN.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: NN,
          sumAbsDriftMs: nN,
          maxAbsDriftMs: eN,
          withinOneFrame: tN,
          seeks: ON
        } = this.stats;
        return {
          frames: NN,
          meanAbsDriftMs: 0 === NN ? 0 : nN / NN,
          maxAbsDriftMs: eN,
          withinOneFrame: 0 === NN ? 1 : tN / NN,
          seeks: ON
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
        for (const NN of this.slots.values()) this.release(NN);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(NN, nN) {
        const {
          video: eN
        } = NN;
        if (eN.seeking) return;
        const {
          playing: tN,
          speed: ON
        } = this.clock, VN = tN && ON < 16, uN = function(NN) {
          let {
            targetS: nN,
            currentS: eN,
            playing: tN,
            speed: ON,
            frameDurationS: VN
          } = NN;
          const uN = eN - nN;
          if (!tN) return Math.abs(uN) > VN / 2 ? {
            kind: "seek",
            mediaTimeS: nN
          } : {
            kind: "none"
          };
          if (Math.abs(uN) > re(ON)) return {
            kind: "seek",
            mediaTimeS: nN
          };
          if (Math.abs(uN) < VN / 4) return {
            kind: "rate",
            playbackRate: de(ON)
          };
          const KN = ON - uN / .5;
          return {
            kind: "rate",
            playbackRate: de(Math.max(.5 * ON, Math.min(1.5 * ON, KN)))
          }
        }({
          targetS: nN,
          currentS: eN.currentTime,
          playing: VN,
          speed: ON,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === uN.kind) {
          const nN = this.seekLatencyS * ON,
            KN = tN ? VN ? Math.min(nN, re(ON) / 2) : nN : 0;
          NN.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, VN && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), eN.currentTime = Math.max(0, uN.mediaTimeS + KN)
        } else "rate" === uN.kind && Math.abs(eN.playbackRate - uN.playbackRate) > .001 && (eN.playbackRate = uN.playbackRate);
        VN && eN.paused && eN.currentTime < eN.duration ? (eN.playbackRate = de(ON), eN.play().catch((NN => {
          console.warn("Replay video refused to play.", NN)
        }))) : VN || eN.paused || eN.pause()
      }
      getSlot(NN) {
        const nN = this.slots.get(NN.sequence);
        if (void 0 !== nN) return nN;
        const eN = "parts" in NN ? this.blobs.get(NN.sequence, NN.parts) : null,
          tN = null === eN ? this.segmentUrls.get(NN.sequence) : null;
        if ("pending" === tN) return null;
        if ("failed" === tN) return this.failed.has(NN.sequence) || (console.error(`Replay video segment ${NN.sequence} has no URLs to load.`), this.markFailed(NN)), null;
        const ON = document.createElement("video");
        ON.className = "brv-video", ON.muted = !0, ON.playsInline = !0, ON.preload = "auto", ON.disablePictureInPicture = !0;
        const VN = {
          segment: NN,
          video: ON,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== eN ? this.playBlob(VN, eN) : null !== tN && ("url" in tN ? ON.src = tN.url : this.loadParts(VN, tN.partUrls)), ON.addEventListener("seeked", (() => {
          if (null !== VN.seekStartedWallMs) {
            const NN = (this.wallNowMs() - VN.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, NN), VN.seekStartedWallMs = null
          }
        })), ON.addEventListener("loadeddata", (() => {
          this.slots.get(NN.sequence) === VN && this.failed.delete(NN.sequence)
        })), ON.addEventListener("error", (() => {
          this.slots.get(NN.sequence) === VN && (console.error(`Replay video segment ${NN.sequence} failed to load.`, ON.error), this.markFailed(NN))
        })), this.watchFrames(VN), this.element.appendChild(ON), this.slots.set(NN.sequence, VN), VN
      }
      loadParts(NN, nN) {
        this.blobs.load(NN.segment.sequence, nN, NN.abort.signal).then((nN => {
          if (this.slots.get(NN.segment.sequence) === NN) return null === nN ? (console.error(`Replay video segment ${NN.segment.sequence} has no playable parts.`), void this.markFailed(NN.segment)) : void this.playBlob(NN, nN)
        }), (nN => {
          this.slots.get(NN.segment.sequence) === NN && (console.error(`Replay video segment ${NN.segment.sequence} failed to load.`, nN), this.markFailed(NN.segment))
        }))
      }
      playBlob(NN, nN) {
        NN.objectUrl = URL.createObjectURL(nN), NN.video.src = NN.objectUrl
      }
      markFailed(NN) {
        this.failed.add(NN.sequence), this.onLoadFailed()
      }
      showStill(NN) {
        const nN = null !== NN && NN.url !== this.failedStillUrl ? NN : null;
        null !== nN && this.stillImage.getAttribute("src") !== nN.url && (this.stillImage.src = nN.url);
        const eN = null !== nN && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        eN !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", eN), this.stillShown = eN)
      }
      show(NN) {
        var nN;
        this.shown !== NN && (null === (nN = this.shown) || void 0 === nN || nN.video.classList.remove("brv-video-shown"), null === NN || void 0 === NN || NN.video.classList.add("brv-video-shown"), this.shown = NN)
      }
      evictExcept(NN) {
        for (const [nN, eN] of this.slots) NN.includes(eN.segment) || (this.release(eN), this.slots.delete(nN))
      }
      release(NN) {
        this.shown === NN && (this.shown = null), NN.abort.abort(), NN.video.pause(), NN.video.removeAttribute("src"), NN.video.load(), NN.video.remove(), null !== NN.objectUrl && URL.revokeObjectURL(NN.objectUrl)
      }
      watchFrames(NN) {
        const {
          video: nN
        } = NN;
        if ("function" !== typeof nN.requestVideoFrameCallback) return;
        const eN = (tN, ON) => {
          if (!this.slots.has(NN.segment.sequence)) return;
          const VN = nN.ownerDocument.defaultView,
            uN = null === VN ? 0 : VN.performance.timeOrigin - performance.timeOrigin,
            KN = fe(NN.segment, this.clock.timeAtWall(ON.expectedDisplayTime + uN)),
            HN = this.lastPresented,
            FN = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== HN && HN.slot === NN && FN && this.clock.playing && ON.mediaTime > HN.mediaTimeS) {
            const NN = Math.abs(function(NN, nN, eN) {
              return eN < NN ? 1e3 * (eN - NN) : 1e3 * Math.max(0, eN - nN)
            }(HN.mediaTimeS, ON.mediaTime, HN.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += NN, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, NN), NN <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: NN,
            mediaTimeS: ON.mediaTime,
            clockMediaTimeS: KN
          }, nN.requestVideoFrameCallback(eN)
        };
        nN.requestVideoFrameCallback(eN)
      }
    }
    const Be = 1 / 30,
      je = ["#noa-canvas", "#noa-container"];
    class Te {
      constructor(NN, nN) {
        var eN, tN, ON, VN, uN, KN, HN, FN;
        let fN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.kr = () => {
          this.frame = requestAnimationFrame(this.kr);
          const NN = performance.now();
          this.applySkips();
          const nN = this.clock.timeMs();
          this.annotations.update(nN, this.clock.speed), this.videoLayer.update(nN), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(nN)) : this.domLayer.update(nN, this.clock.playing, NN);
          const eN = this.getState();
          (null === this.lastState || function(NN, nN) {
            return Object.keys(NN).some((eN => "positionMs" === eN ? Math.floor(NN.positionMs / 1e3) !== Math.floor(nN.positionMs / 1e3) : NN[eN] !== nN[eN]))
          }(eN, this.lastState)) && this.emitState(eN)
        };
        const rN = () => performance.now();
        this.lowFps = null !== (eN = fN.lowFps) && void 0 !== eN ? eN : 25;
        const dN = new UN(nN.domEvents);
        this.timeline = new pN(nN.windows.length > 0 ? nN.windows : [IN(nN, dN)]), this.chapters = [...nN.chapters].sort(((NN, nN) => NN.startMs - nN.startMs)), this.annotations = new rn(nN, dN, this.timeline, {
          inactivityThresholdMs: null !== (tN = fN.inactivityThresholdMs) && void 0 !== tN ? tN : 1e4,
          loadTelemetryChunk: null !== (ON = fN.loadTelemetryChunk) && void 0 !== ON ? ON : null,
          telemetryUrls: null !== (VN = fN.telemetryUrls) && void 0 !== VN ? VN : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new tn(null !== (uN = fN.refreshUrls) && void 0 !== uN ? uN : null, (NN => {
          this.videoLayer.replaceSegments(vN(NN.videoSegments), NN.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(NN.telemetryChunks)
        })), this.clock = new SN(this.timeline.startMs, rN), this.stage = new ne(NN, (() => {
          var NN;
          null === (NN = this.domLayer) || void 0 === NN || NN.invalidateCanvasRect()
        })), this.videoLayer = new Le(vN(nN.videoSegments), nN.still, this.clock, Be, rN, null !== (KN = fN.segmentUrls) && void 0 !== KN ? KN : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = An.create(this.stage.element, nN.domEvents, nN.recordedPointer, dN, null !== (HN = fN.canvasSelectors) && void 0 !== HN ? HN : je, null !== (FN = fN.resourceHosts) && void 0 !== FN ? FN : [], this.videoLayer, (NN => {
          this.stage.setViewport(NN)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.kr()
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
      subscribe(NN) {
        return this.listeners.add(NN), NN(this.getState()), () => {
          this.listeners.delete(NN)
        }
      }
      getState() {
        const NN = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(NN),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(NN),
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
      seekToPosition(NN) {
        this.seekToTime(this.timeline.toTime(NN))
      }
      seekBy(NN) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + NN)
      }
      stepFrame(NN) {
        this.clock.pause(), this.seekBy(NN * Be * 1e3)
      }
      setSpeed(NN) {
        var nN;
        this.clock.setSpeed(NN), null === (nN = this.domLayer) || void 0 === nN || nN.setSpeed(NN), this.emit()
      }
      setSkipInactive(NN) {
        this.skipInactive = NN, this.emit()
      }
      goToChapter(NN) {
        const nN = this.clock.timeMs(),
          eN = 1 === NN ? this.chapters.find((NN => NN.startMs > nN + 500)) : this.chapters.findLast((NN => NN.startMs < nN - 2e3));
        void 0 !== eN && this.seekToTime(eN.startMs)
      }
      destroy() {
        var NN;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (NN = this.domLayer) || void 0 === NN || NN.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(NN) {
        return this.annotations.isHiddenAt(NN) ? "tabHidden" : this.videoLayer.failedAt(NN) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(NN) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var NN;
        if (!this.clock.playing) return;
        const nN = this.clock.timeMs(),
          eN = this.timeline.nextPlayableTime(nN);
        if (null === eN) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const tN = this.skipInactive ? this.annotations.inactiveRanges.find((NN => eN >= NN.startMs && eN < NN.endMs - 500)) : void 0,
          ON = null !== (NN = null === tN || void 0 === tN ? void 0 : tN.endMs) && void 0 !== NN ? NN : eN;
        ON !== nN && this.seekToTime(ON)
      }
      seekToTime(NN) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, NN))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var NN;
        null === (NN = this.domLayer) || void 0 === NN || NN.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(NN) {
        this.lastState = NN;
        for (const nN of this.listeners) nN(NN)
      }
    }
    const he = 2500,
      Re = 5;

    function Xe(NN) {
      let {
        label: nN,
        held: eN,
        wide: tN = !1
      } = NN;
      return (0, TN.jsx)("span", {
        className: `brv-key${eN?" brv-key-held":""}${tN?" brv-key-wide":""}`,
        children: nN
      })
    }
    const Ye = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function ge(NN) {
      const [nN, eN] = (0, tN.useState)({
        bits: 0,
        presses: []
      });
      return (0, tN.useEffect)((() => {
        let nN = 0,
          tN = "";
        const ON = () => {
          nN = requestAnimationFrame(ON);
          const VN = NN.timeline.toTime(NN.getPositionMs()),
            {
              actions: uN,
              keys: KN
            } = NN.input,
            dN = function(NN, nN) {
              const eN = FN(NN, nN);
              return eN < 0 ? 0 : NN[eN].bits
            }(uN, VN),
            LN = function(NN, nN, eN, tN) {
              const ON = Math.floor(nN / eN) * eN,
                VN = new Map;
              for (let uN = FN(NN, ON + eN); uN >= 0 && NN[uN].atMs >= ON; uN--) {
                const nN = NN[uN];
                if (!nN.down || !nN.inPlay || nN.atMs === ON + eN) continue;
                const tN = {
                    code: nN.code,
                    unbound: HN(nN)
                  },
                  KN = fN(tN),
                  FN = VN.get(KN);
                void 0 === FN ? VN.set(KN, {
                  key: tN,
                  presses: 1
                }) : FN.presses++
              }
              return [...VN].sort(((NN, nN) => rN([NN[0], NN[1].presses], [nN[0], nN[1].presses]))).slice(0, tN).map((NN => {
                let [, {
                  key: nN
                }] = NN;
                return nN
              }))
            }(KN, VN, he, Re),
            BN = `${dN};${LN.map((NN=>fN(NN))).join(",")}`;
          BN !== tN && (tN = BN, eN({
            bits: dN,
            presses: LN
          }))
        };
        return ON(), () => {
          cancelAnimationFrame(nN)
        }
      }), [NN]), nN
    }

    function Je(NN) {
      let {
        controller: nN,
        labels: eN
      } = NN;
      const {
        bits: tN,
        presses: ON
      } = ge(nN), VN = NN => function(NN, nN) {
        return 0 !== (NN & 1 << uN.indexOf(nN))
      }(tN, NN);
      return (0, TN.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, TN.jsx)("div", {
          className: "brv-input-slot",
          children: ON.map((NN => {
            const nN = LN(NN.code);
            return (0, TN.jsx)("span", {
              className: NN.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: NN.unbound ? eN.unboundKey(nN) : nN
            }, fN(NN))
          }))
        }), (0, TN.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, TN.jsxs)("div", {
            className: "brv-keys",
            children: [(0, TN.jsx)("div", {
              className: "brv-keys-row",
              children: (0, TN.jsx)(Xe, {
                label: "W",
                held: VN("forward")
              })
            }), (0, TN.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, TN.jsx)(Xe, {
                label: "A",
                held: VN("left")
              }), (0, TN.jsx)(Xe, {
                label: "S",
                held: VN("backward")
              }), (0, TN.jsx)(Xe, {
                label: "D",
                held: VN("right")
              })]
            }), (0, TN.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, TN.jsx)(Xe, {
                label: "Shift",
                held: VN("sprint")
              }), (0, TN.jsx)(Xe, {
                label: "Ctrl",
                held: VN("crouch")
              }), (0, TN.jsx)(Xe, {
                label: "Space",
                held: VN("jump"),
                wide: !0
              })]
            })]
          }), (0, TN.jsx)("div", {
            className: "brv-mouse",
            children: Ye.map((NN => {
              let {
                action: nN,
                className: eN
              } = NN;
              return (0, TN.jsx)("span", {
                className: `${eN}${VN(nN)?" brv-key-held":""}`
              }, nN)
            }))
          })]
        })]
      })
    }
    const ie = {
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
      fps: NN => `${NN} FPS`,
      keys: "Keys",
      unboundKey: NN => `${NN} does nothing here`,
      unboundKeys: NN => `${NN} did nothing`
    };

    function we(NN) {
      let {
        path: nN
      } = NN;
      return (0, TN.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, TN.jsx)("path", {
          d: nN
        })
      })
    }
    const Ze = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function be(NN) {
      let {
        label: nN,
        onClick: eN,
        children: tN
      } = NN;
      return (0, TN.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: nN,
        "aria-label": nN,
        onClick: eN,
        children: tN
      })
    }

    function Ge(NN) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === NN ? document.exitFullscreen() : NN.requestFullscreen()).catch((NN => {
        console.warn("Couldn't toggle fullscreen.", NN)
      }))
    }

    function se(NN) {
      let {
        data: nN,
        className: eN,
        autoPlay: ON = !1,
        options: VN,
        labels: uN = ie,
        onController: KN
      } = NN;
      const HN = (0, tN.useRef)(null),
        FN = (0, tN.useRef)(null),
        fN = (0, tN.useRef)(VN);
      fN.current = VN;
      const rN = (0, tN.useRef)(ON);
      rN.current = ON;
      const dN = (0, tN.useRef)(KN);
      dN.current = KN;
      const [LN, BN] = (0, tN.useState)(null), [jN, hN] = (0, tN.useState)(null), [XN, YN] = (0, tN.useState)(!0), gN = () => {
        YN((NN => !NN))
      };
      (0, tN.useEffect)((() => {
        var NN;
        ! function(NN) {
          if (null !== NN.getElementById(Wn)) return;
          const nN = NN.createElement("style");
          nN.id = Wn, nN.textContent = qn, NN.head.appendChild(nN)
        }(document);
        const eN = new Te(HN.current, nN, fN.current),
          tN = eN.subscribe(hN);
        return BN(eN), null === (NN = dN.current) || void 0 === NN || NN.call(dN, eN), rN.current && eN.play(), FN.current.focus({
          preventScroll: !0
        }), () => {
          var NN;
          tN(), eN.destroy(), null === (NN = dN.current) || void 0 === NN || NN.call(dN, null)
        }
      }), [nN]);
      const iN = null !== LN && LN.input.inputRecorded,
        wN = null === LN || null === jN ? void 0 : LN.chapters.findLast((NN => LN.timeline.toPosition(NN.startMs) <= jN.positionMs));
      return (0, TN.jsxs)("div", {
        ref: FN,
        className: void 0 === eN ? "brv-player" : `brv-player ${eN}`,
        tabIndex: 0,
        onKeyDown: NN => {
          if (NN.target instanceof HTMLSelectElement) return;
          if (" " === NN.key && NN.target !== NN.currentTarget && NN.target instanceof HTMLButtonElement) return;
          const nN = function(NN) {
            let {
              key: nN,
              shiftKey: eN,
              ctrlKey: tN,
              metaKey: ON,
              altKey: VN
            } = NN;
            if (tN || ON || VN) return null;
            const uN = Number(nN) - 1;
            if (/^[1-9]$/.test(nN) && uN < CN.length) return {
              type: "setSpeed",
              speed: CN[uN]
            };
            switch (nN.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: eN ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: eN ? 1e3 : 5e3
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
                  type: "chapter", direction: eN ? -1 : 1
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
          }(NN);
          null !== nN && null !== LN && null !== jN && (NN.preventDefault(), function(NN, nN, eN, tN) {
            switch (nN.type) {
              case "togglePlay":
                NN.togglePlay();
                break;
              case "seekBy":
                NN.seekBy(nN.deltaMs);
                break;
              case "stepFrame":
                NN.stepFrame(nN.direction);
                break;
              case "setSpeed":
                NN.setSpeed(nN.speed);
                break;
              case "chapter":
                NN.goToChapter(nN.direction);
                break;
              case "toggleSkipInactive":
                NN.setSkipInactive(!eN.skipInactive);
                break;
              case "toggleFullscreen":
                Ge(tN.root);
                break;
              case "toggleKeys":
                tN.toggleKeys()
            }
          }(LN, nN, jN, {
            root: NN.currentTarget,
            toggleKeys: gN
          }))
        },
        children: [(0, TN.jsxs)("div", {
          ref: HN,
          className: "brv-viewport",
          onClick: () => {
            null === LN || void 0 === LN || LN.togglePlay()
          },
          children: [null !== jN && null !== jN.notice && (0, TN.jsx)("div", {
            className: "brv-overlay",
            children: uN[jN.notice]
          }), null !== LN && XN && iN && (0, TN.jsx)(Je, {
            controller: LN,
            labels: uN
          })]
        }), null !== LN && null !== jN && (0, TN.jsxs)(TN.Fragment, {
          children: [(0, TN.jsx)(JN, {
            controller: LN,
            frames: LN.frames,
            input: LN.input,
            markers: LN.markers,
            inactiveRanges: LN.inactiveRanges,
            videoGaps: LN.videoGaps,
            labels: uN
          }), LN.chapters.length > 1 && (0, TN.jsx)("div", {
            className: "brv-chapters",
            children: LN.chapters.map((NN => (0, TN.jsxs)("button", {
              type: "button",
              className: NN === wN ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                LN.seekToPosition(LN.timeline.toPosition(NN.startMs))
              },
              children: [NN.label, " \xb7 ", RN(NN.endMs - NN.startMs)]
            }, NN.startMs)))
          }), (0, TN.jsxs)("div", {
            className: "brv-controls",
            children: [(0, TN.jsx)(be, {
              label: jN.playing ? uN.pause : uN.play,
              onClick: () => {
                LN.togglePlay()
              },
              children: (0, TN.jsx)(we, {
                path: jN.playing ? Ze.pause : Ze.play
              })
            }), (0, TN.jsxs)("span", {
              className: "brv-time",
              children: [RN(jN.positionMs), " / ", RN(jN.durationMs)]
            }), (0, TN.jsx)("select", {
              className: "brv-speed",
              value: jN.speed,
              title: `${uN.speed} (1-${CN.length})`,
              "aria-label": uN.speed,
              onChange: NN => {
                LN.setSpeed(Number(NN.target.value))
              },
              children: CN.map((NN => (0, TN.jsxs)("option", {
                value: NN,
                children: [NN, "x"]
              }, NN)))
            }), (0, TN.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": jN.skipInactive,
              title: `${uN.skipInactive} (S)`,
              onClick: () => {
                LN.setSkipInactive(!jN.skipInactive)
              },
              children: [(0, TN.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), uN.skipInactive]
            }), iN && (0, TN.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": XN,
              title: `${uN.keys} (I)`,
              onClick: gN,
              children: [(0, TN.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), uN.keys]
            }), document.fullscreenEnabled && (0, TN.jsx)(be, {
              label: uN.fullscreen,
              onClick: () => {
                Ge(FN.current)
              },
              children: (0, TN.jsx)(we, {
                path: Ze.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var ce = eN(7485);
    const oe = ["bloxd.io", window.location.hostname];

    function ye(NN) {
      let {
        gameAnalyticsId: nN,
        recordingId: eN,
        userContext: ON,
        autoPlay: VN
      } = NN;
      const {
        t: uN
      } = (0, wN.D)(), [KN, HN] = (0, tN.useState)({
        status: "loading"
      }), [FN, fN] = (0, tN.useState)(0), rN = (0, tN.useMemo)((() => function(NN) {
        return {
          play: NN("studio:replayPlay"),
          pause: NN("studio:replayPause"),
          speed: NN("studio:replaySpeed"),
          skipInactive: NN("studio:replaySkipIdle"),
          fullscreen: NN("studio:replayFullscreen"),
          tabHidden: NN("studio:replayTabHidden"),
          videoFailed: NN("studio:replayVideoFailed"),
          nothingToShow: NN("studio:replayNothingToShow"),
          videoGap: NN("studio:replayVideoGap"),
          error: NN("general:error"),
          graphicsCrash: NN("studio:replayMarkerGraphicsCrash"),
          death: NN("studio:replayMarkerDeath"),
          fps: nN => NN("studio:replayFps", {
            fps: nN
          }),
          keys: NN("studio:replayKeys"),
          unboundKey: nN => NN("studio:replayUnboundKey", {
            key: nN
          }),
          unboundKeys: nN => NN("studio:replayUnboundKeys", {
            keys: nN
          })
        }
      }(uN)), [uN]), dN = (0, tN.useMemo)((() => ({
        resourceHosts: oe,
        loadTelemetryChunk: cN.v,
        refreshUrls: async () => (0, cN.p)(await ce.b.getReplay(ON, nN, eN)),
        segmentUrls: {
          load: async NN => (await ce.b.getReplaySegmentUrls(ON, nN, eN, NN, [])).videoSegments,
          maxSequences: yN.b
        },
        telemetryUrls: {
          load: async NN => (await ce.b.getReplaySegmentUrls(ON, nN, eN, [], NN)).telemetrySegments,
          maxSequences: yN.e
        }
      })), [nN, eN]);
      return (0, tN.useEffect)((() => {
        let NN = !1;
        return HN({
          status: "loading"
        }), (0, cN.w)({
          getReplay: () => ce.b.getReplay(ON, nN, eN),
          loadDomEvents: cN.s,
          onPreparing: () => {
            HN({
              status: "preparing"
            })
          },
          wait: NN => new Promise((nN => {
            setTimeout(nN, NN)
          })),
          isCancelled: () => NN
        }).then((nN => {
          if (!NN && null !== nN) {
            const NN = (0, cN.r)(nN.replay, nN.domEvents, (NN => uN("studio:replayVisit", {
              number: NN
            })));
            HN({
              status: "loaded",
              value: NN
            })
          }
        })).catch((nN => {
          console.error("Failed to load studio replay", nN), NN || HN({
            status: "error",
            message: (0, cN.k)(nN, uN("studio:replayLoadFailed"))
          })
        })), () => {
          NN = !0
        }
      }), [nN, eN, FN]), "loading" === KN.status ? (0, TN.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, TN.jsx)(bN.c, {})
      }) : "preparing" === KN.status ? (0, TN.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, TN.jsx)(bN.c, {}), uN("studio:replayPreparing")]
      }) : "error" === KN.status ? (0, TN.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [KN.message, (0, TN.jsx)(GN.bb, {
          onClick: () => {
            fN((NN => NN + 1))
          },
          children: uN("general:tryAgain")
        })]
      }) : (0, TN.jsx)(se, {
        className: "StudioReplayPlayer",
        data: KN.value,
        labels: rN,
        options: dN,
        autoPlay: VN || FN > 0
      })
    }

    function Ce(NN) {
      let {
        onPlay: nN
      } = NN;
      const {
        t: eN
      } = (0, wN.D)();
      return (0, TN.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": eN("general:play"),
        onClick: nN,
        children: (0, TN.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, TN.jsx)(sN.d, {
            name: "play"
          })
        })
      })
    }
    const Me = cN.G.replay,
      De = cN.G.filters,
      pe = cN.G.endedAt,
      ve = {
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
      Ie = {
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

    function Se(NN) {
      let {
        item: nN,
        selected: eN,
        onSelect: tN
      } = NN;
      const {
        t: ON
      } = (0, wN.D)(), uN = (0, cN.m)(nN);
      return (0, TN.jsxs)("button", {
        type: "button",
        className: VN()("StudioReplayListItem", {
          StudioReplayListItemSelected: eN
        }),
        onClick: tN,
        children: [(0, TN.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, TN.jsx)("span", {
            children: (0, cN.j)(nN.startedAtMs)
          }), (0, TN.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: RN(nN.inGameDurationMs)
          })]
        }), uN.length > 0 && (0, TN.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: uN.map((NN => (0, TN.jsx)("span", {
            className: VN()("StudioReplayTag", `StudioReplayTag-${NN}`),
            children: ON(Ie[NN])
          }, NN)))
        })]
      })
    }

    function ke(NN) {
      let {
        gameAnalyticsId: nN,
        userContext: eN,
        availability: tN
      } = NN;
      const {
        t: ON
      } = (0, wN.D)();
      return "on" === tN ? (0, TN.jsx)(Ue, {
        gameAnalyticsId: nN,
        userContext: eN
      }) : "failed" === tN ? (0, TN.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, TN.jsx)(sN.d, {
          name: "face-dizzy"
        }), ON("studio:replaysStartFailed"), (0, TN.jsx)(GN.bb, {
          onClick: () => {
            iN.c.startNow()
          },
          children: ON("general:tryAgain")
        })]
      }) : (0, TN.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, TN.jsx)(bN.c, {})
      })
    }

    function Ue(NN) {
      var nN, eN;
      let {
        gameAnalyticsId: ON,
        userContext: uN
      } = NN;
      const {
        t: KN
      } = (0, wN.D)(), HN = function(NN, nN) {
        const {
          t: eN
        } = (0, wN.D)(), [ON, VN] = (0, tN.useState)({
          status: "loading"
        });
        return (0, tN.useEffect)((() => {
          let tN = !1;
          return VN({
            status: "loading"
          }), ce.b.listReplays(nN, NN).then((NN => {
            tN || VN({
              status: "loaded",
              value: NN
            })
          })).catch((NN => {
            console.error("Failed to list studio replays", NN), tN || VN({
              status: "error",
              message: (0, cN.k)(NN, eN("studio:replaysLoadFailed"))
            })
          })), () => {
            tN = !0
          }
        }), [NN]), ON
      }(ON, uN), [FN, fN] = (0, ZN.k)(), rN = (0, cN.B)(FN.get(De)), dN = (0, cN.y)(FN.get(pe)), LN = FN.get(Me), BN = "loaded" === HN.status ? (0, cN.b)(HN.value.recordings, rN, dN) : [], jN = "loaded" === HN.status ? (0, cN.H)(HN.value.recordings, BN, LN) : [], hN = null !== (nN = null !== LN && void 0 !== LN ? LN : null === (eN = jN[0]) || void 0 === eN ? void 0 : eN.recordingId) && void 0 !== nN ? nN : null, [RN, XN] = (0, tN.useState)(LN), [YN, gN] = (0, tN.useState)(!1), JN = (0, tN.useRef)(null), iN = (0, tN.useRef)(null !== LN), yN = (0, tN.useRef)(null);

      function CN(NN) {
        NN === RN && NN === hN || (yN.current = null, iN.current = !0, gN(!0), XN(NN), fN((nN => {
          (0, ZN.g)(nN, Me, NN)
        }), {
          push: !0
        }))
      }

      function MN(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        hN !== RN && (yN.current = hN), fN((eN => {
          (0, ZN.g)(eN, Me, hN), (0, ZN.g)(eN, De, (0, cN.h)(NN)), nN && (0, ZN.g)(eN, pe, null)
        }))
      }
      if ((0, tN.useEffect)((() => {
          null !== LN && LN !== yN.current && XN(LN)
        }), [LN]), (0, tN.useEffect)((() => {
          iN.current && null !== JN.current && (iN.current = !1, JN.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [RN, HN.status]), "loading" === HN.status) return (0, TN.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, TN.jsx)(bN.c, {})
      });
      if ("error" === HN.status) return (0, TN.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, TN.jsx)(sN.d, {
          name: "face-dizzy"
        }), HN.message]
      });
      const {
        recordings: DN,
        dailyQuota: pN
      } = HN.value;
      if (0 === DN.length) return (0, TN.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, TN.jsx)(sN.d, {
          name: "video"
        }), KN(0 === pN ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const vN = cN.E.filter((NN => DN.some((nN => (0, cN.x)(nN, NN))))),
        IN = hN !== RN;
      return (0, TN.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, TN.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== dN && (0, TN.jsxs)(GN.bb, {
            active: !0,
            onClick: () => {
              MN(rN, !0)
            },
            children: [KN("studio:replaysFilterEndedAt", {
              minutes: (0, oN.B)(dN.minute, dN.orLonger ? dN.minute : 1 / 0)
            }), (0, TN.jsx)(sN.d, {
              name: "xmark"
            })]
          }), vN.map((NN => (0, TN.jsx)(GN.bb, {
            active: rN.includes(NN),
            onClick: () => {
              ! function(NN) {
                MN(rN.includes(NN) ? rN.filter((nN => nN !== NN)) : [...rN, NN])
              }(NN)
            },
            children: KN(ve[NN])
          }, NN))), pN > 0 && (0, TN.jsx)("span", {
            className: "StudioReplaysQuota",
            children: KN("studio:replaysQuota", {
              count: pN
            })
          })]
        }), (0, TN.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, TN.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === BN.length && (0, TN.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [KN("studio:replaysNoMatch"), (0, TN.jsx)(GN.bb, {
                onClick: () => {
                  MN([], !0)
                },
                children: KN("studio:replaysClearFilters")
              })]
            }), jN.map((NN => (0, TN.jsx)(Se, {
              item: NN,
              selected: NN.recordingId === hN,
              onSelect: () => {
                CN(NN.recordingId)
              }
            }, NN.recordingId)))]
          }), null !== hN && (0, TN.jsxs)("div", {
            ref: JN,
            className: VN()("StudioReplayViewer", {
              StudioReplayViewerWaiting: IN
            }),
            children: [!IN && (0, TN.jsx)(ye, {
              gameAnalyticsId: ON,
              recordingId: hN,
              userContext: uN,
              autoPlay: YN
            }, hN), IN && (0, TN.jsx)(Ce, {
              onPlay: () => {
                CN(hN)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);