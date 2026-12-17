export const id = 343;
export const ids = [343];
export const modules = {
  44051: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => Ve
    });
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU);
    const pU = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      KU = 3e3;

    function TU(UU) {
      return UU.down && UU.inPlay && !UU.bound
    }

    function wU(UU, jU) {
      let eU = 0,
        nU = UU.length;
      for (; eU < nU;) {
        const FU = eU + nU >> 1;
        UU[FU].atMs <= jU ? eU = FU + 1 : nU = FU
      }
      return eU - 1
    }

    function qU(UU) {
      let {
        code: jU,
        unbound: eU
      } = UU;
      return `${jU}:${eU}`
    }

    function uU(UU, jU) {
      return jU[1] - UU[1] || (UU[0] < jU[0] ? -1 : 1)
    }
    const AU = {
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

    function lU(UU) {
      var jU;
      const eU = AU[UU];
      if (void 0 !== eU) return eU;
      const nU = null !== (jU = /^(?:Key|Digit)(.)$/.exec(UU)) && void 0 !== jU ? jU : /^Numpad(.+)$/.exec(UU);
      return null !== nU ? UU.startsWith("Numpad") ? `Num ${nU[1]}` : nU[1] : UU
    }
    const JU = 250,
      WU = 60;
    var aU = eU(1435);
    const zU = 6;

    function fU(UU) {
      const jU = Math.max(0, Math.floor(UU / 1e3)),
        eU = Math.floor(jU / 3600),
        nU = Math.floor(jU % 3600 / 60),
        FU = String(jU % 60).padStart(2, "0");
      return eU > 0 ? `${eU}:${String(nU).padStart(2,"0")}:${FU}` : `${nU}:${FU}`
    }

    function tU(UU, jU) {
      return getComputedStyle(UU).getPropertyValue(jU).trim()
    }

    function HU(UU, jU) {
      switch (UU.kind) {
        case "note":
          return UU.label;
        case "hidden":
          return jU.tabHidden;
        default:
          return jU[UU.kind]
      }
    }

    function DU(UU) {
      let {
        draw: jU,
        className: eU
      } = UU;
      const FU = (0, nU.useRef)(null);
      return (0, nU.useEffect)((() => {
        const UU = FU.current,
          eU = UU.getContext("2d");
        if (null === jU || null === eU) return;
        const {
          clientWidth: nU,
          clientHeight: OU
        } = UU, pU = window.devicePixelRatio;
        UU.width = Math.round(nU * pU), UU.height = Math.round(OU * pU), eU.setTransform(pU, 0, 0, pU, 0, 0), jU(eU, nU, OU, UU)
      }), [jU]), (0, aU.jsx)("canvas", {
        ref: FU,
        className: eU
      })
    }

    function RU(UU) {
      let {
        controller: jU,
        frames: eU,
        input: FU,
        markers: OU,
        inactiveRanges: pU,
        videoGaps: wU,
        labels: qU
      } = UU;
      const {
        timeline: AU
      } = jU, RU = (0, nU.useRef)(null), [LU, SU] = (0, nU.useState)(0), [cU, NU] = (0, nU.useState)(null), XU = (0, nU.useRef)(null), oU = Math.max(1, AU.durationMs);
      ! function(UU, jU, eU) {
        (0, nU.useEffect)((() => {
          let nU = 0,
            FU = NaN;
          const OU = () => {
            var pU;
            nU = requestAnimationFrame(OU);
            const KU = (null !== (pU = jU.current) && void 0 !== pU ? pU : UU.getPositionMs()) / Math.max(1, UU.timeline.durationMs) * 100;
            KU !== FU && (FU = KU, eU.current.style.setProperty("--brv-position", `${KU}%`))
          };
          return OU(), () => {
            cancelAnimationFrame(nU)
          }
        }), [UU])
      }(jU, XU, RU), (0, nU.useEffect)((() => {
        const UU = RU.current,
          jU = new ResizeObserver((() => {
            SU(UU.clientWidth)
          }));
        return jU.observe(UU), () => {
          jU.disconnect()
        }
      }), []);
      const EU = (0, nU.useMemo)((() => 0 === LU ? null : function(UU, jU, eU) {
          const nU = Math.max(1, Math.min(eU, Math.floor(jU.durationMs / JU))),
            FU = jU.durationMs / nU,
            OU = new Array(nU).fill(0);
          for (const pU of UU) jU.contains(pU.atMs) && OU[Math.min(nU - 1, Math.floor(jU.toPosition(pU.atMs) / FU))]++;
          return {
            bucketMs: FU,
            fps: OU.map((UU => 0 === UU ? null : 1e3 * UU / FU))
          }
        }(eU, AU, Math.round(LU))), [eU, AU, LU]),
        BU = jU.lowFps,
        ZU = (0, nU.useMemo)((() => null === EU ? null : (UU, jU, eU, nU) => {
          ! function(UU, jU, eU, nU, FU, OU) {
            UU.clearRect(0, 0, eU, nU);
            const pU = eU / jU.fps.length;
            jU.fps.forEach(((jU, eU) => {
              if (null === jU) return;
              const KU = Math.max(1, Math.min(jU, WU) / WU * nU);
              UU.fillStyle = jU < FU ? OU.lowFps : OU.fps, UU.fillRect(eU * pU, nU - KU, Math.max(1, pU), KU)
            }))
          }(UU, EU, jU, eU, BU, {
            fps: tU(nU, "--brv-fps"),
            lowFps: tU(nU, "--brv-low-fps")
          })
        }), [EU, BU]),
        rU = (0, nU.useMemo)((() => {
          if (0 === LU || !FU.inputRecorded) return null;
          const UU = function(UU, jU, eU) {
            const nU = Math.max(1, jU.durationMs) / eU,
              FU = new Array(eU).fill(0),
              OU = new Array(eU).fill(0);
            for (const pU of UU) {
              if (!pU.down || !jU.contains(pU.atMs)) continue;
              const UU = Math.min(eU - 1, Math.floor(jU.toPosition(pU.atMs) / nU));
              FU[UU]++, TU(pU) && OU[UU]++
            }
            return {
              presses: FU,
              unbound: OU
            }
          }(FU.keys, AU, Math.max(1, Math.round(LU)));
          return (jU, eU, nU, FU) => {
            ! function(UU, jU, eU, nU, FU) {
              UU.clearRect(0, 0, eU, nU);
              const OU = eU / jU.presses.length;
              jU.presses.forEach(((eU, pU) => {
                if (0 === eU) return;
                const KU = jU.unbound[pU] > 0;
                UU.globalAlpha = KU ? 1 : Math.min(1, .35 + .15 * eU), UU.fillStyle = KU ? FU.unbound : FU.presses, UU.fillRect(pU * OU, 0, Math.max(KU ? 2 : 1, OU), nU)
              })), UU.globalAlpha = 1
            }(jU, UU, eU, nU, {
              presses: tU(FU, "--brv-key-press"),
              unbound: tU(FU, "--brv-key-unbound")
            })
          }
        }), [FU, AU, LU]),
        YU = (0, nU.useMemo)((() => function(UU) {
          const jU = [];
          for (const nU of UU) {
            var eU;
            if (!TU(nU)) continue;
            let UU = jU.at(-1);
            (void 0 === UU || nU.atMs - UU.endMs > KU) && (UU = {
              startMs: nU.atMs,
              endMs: nU.atMs,
              counts: new Map
            }, jU.push(UU)), UU.endMs = nU.atMs, UU.counts.set(nU.code, (null !== (eU = UU.counts.get(nU.code)) && void 0 !== eU ? eU : 0) + 1)
          }
          return jU.map((UU => {
            let {
              startMs: jU,
              endMs: eU,
              counts: nU
            } = UU;
            return {
              startMs: jU,
              endMs: eU,
              keys: [...nU].sort(uU)
            }
          }))
        }(FU.keys.filter((UU => AU.contains(UU.atMs))))), [FU.keys, AU]),
        IU = UU => AU.toPosition(UU) / oU * 100,
        GU = UU => IU(UU) / 100 * LU,
        hU = UU => {
          const jU = RU.current.getBoundingClientRect();
          return {
            px: UU - jU.left,
            positionMs: Math.max(0, Math.min(jU.width, UU - jU.left)) / jU.width * oU
          }
        },
        VU = null === cU || 0 === LU ? null : {
          px: cU,
          positionMs: Math.max(0, Math.min(LU, cU)) / LU * oU
        },
        yU = null === VU || null === EU ? null : function(UU, jU) {
          const eU = Math.max(0, Math.min(UU.fps.length - 1, Math.floor(jU / UU.bucketMs))),
            nU = UU.fps[eU];
          return null === nU ? null : Math.round(nU)
        }(EU, VU.positionMs),
        iU = null !== VU && wU.some((UU => VU.px >= GU(UU.startMs) && VU.px < GU(UU.endMs))),
        gU = null === VU ? void 0 : OU.find((UU => {
          var jU;
          return VU.px >= GU(UU.atMs) - zU && VU.px <= GU(null !== (jU = UU.endMs) && void 0 !== jU ? jU : UU.atMs) + zU
        })),
        QU = null === VU ? void 0 : YU.find((UU => VU.px >= GU(UU.startMs) - zU && VU.px <= GU(UU.endMs) + zU));
      return (0, aU.jsxs)("div", {
        ref: RU,
        className: FU.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: UU => {
          UU.currentTarget.setPointerCapture(UU.pointerId);
          const jU = hU(UU.clientX);
          NU(jU.px), XU.current = jU.positionMs
        },
        onPointerMove: UU => {
          const jU = hU(UU.clientX);
          NU(jU.px), null !== XU.current && (XU.current = jU.positionMs)
        },
        onPointerUp: UU => {
          null !== XU.current && (jU.seekToPosition(hU(UU.clientX).positionMs), XU.current = null)
        },
        onPointerCancel: () => {
          XU.current = null, NU(null)
        },
        onPointerLeave: () => {
          NU(null)
        },
        children: [(0, aU.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, aU.jsx)(DU, {
            draw: ZU,
            className: "brv-seekbar-canvas"
          }), pU.map((UU => {
            const jU = IU(UU.startMs);
            return (0, aU.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${jU}%`,
                width: IU(UU.endMs) - jU + "%"
              }
            }, UU.startMs)
          })), wU.map((UU => {
            const jU = IU(UU.startMs);
            return (0, aU.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${jU}%`,
                width: IU(UU.endMs) - jU + "%"
              }
            }, UU.startMs)
          })), (0, aU.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== VU && (0, aU.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: VU.px
            }
          })]
        }), FU.inputRecorded && (0, aU.jsx)(DU, {
          draw: rU,
          className: "brv-seekbar-input"
        }), (0, aU.jsx)("div", {
          className: "brv-seekbar-markers",
          children: OU.map(((UU, jU) => {
            var eU;
            const nU = IU(UU.atMs),
              FU = void 0 !== UU.endMs;
            return (0, aU.jsx)("div", {
              className: `brv-marker brv-marker-${UU.kind}${FU?" brv-marker-range":""}`,
              style: {
                left: `${nU}%`,
                width: FU ? IU(null !== (eU = UU.endMs) && void 0 !== eU ? eU : UU.atMs) - nU + "%" : void 0
              }
            }, jU)
          }))
        }), (0, aU.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== VU && (0, aU.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: VU.px
          },
          children: [fU(VU.positionMs), null !== yU && ` \xb7 ${qU.fps(yU)}`, void 0 !== gU && ` \xb7 ${HU(gU,qU)}`, iU && ` \xb7 ${qU.videoGap}`, void 0 !== QU && ` \xb7 ${qU.unboundKeys((CU=QU.keys,CU.map((UU=>{let[jU,eU]=UU;return eU>1?`${lU(jU)} \xd7${eU}`:lU(jU)})).join(", ")))}`]
        })]
      });
      var CU
    }
    var LU = eU(7428),
      SU = eU(1527),
      cU = eU(7179),
      NU = eU(1985),
      XU = eU(1979),
      oU = eU(1899),
      EU = eU(9855),
      BU = eU(8267),
      ZU = eU(8260);
    const rU = [.5, 1, 2, 4, 8, 16];
    var YU = eU(44058);

    function IU(UU) {
      const jU = UU.filter((UU => UU.endMs > UU.startMs)).sort(((UU, jU) => UU.startMs - jU.startMs)),
        eU = [];
      for (const nU of jU) {
        const UU = eU.at(-1);
        void 0 !== UU && nU.startMs <= UU.endMs ? UU.endMs = Math.max(UU.endMs, nU.endMs) : eU.push({
          ...nU
        })
      }
      return eU
    }
    class GU {
      constructor(UU) {
        this.pA = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.pA = IU(UU), this.positionStarts = [];
        let jU = 0;
        for (const eU of this.pA) this.positionStarts.push(jU), jU += eU.endMs - eU.startMs;
        this.durationMs = jU
      }
      get startMs() {
        var UU, jU;
        return null !== (UU = null === (jU = this.pA[0]) || void 0 === jU ? void 0 : jU.startMs) && void 0 !== UU ? UU : 0
      }
      get endMs() {
        var UU, jU;
        return null !== (UU = null === (jU = this.pA.at(-1)) || void 0 === jU ? void 0 : jU.endMs) && void 0 !== UU ? UU : 0
      }
      toPosition(UU) {
        for (let jU = 0; jU < this.pA.length; jU++) {
          const eU = this.pA[jU];
          if (UU < eU.endMs) return this.positionStarts[jU] + Math.max(0, UU - eU.startMs)
        }
        return this.durationMs
      }
      toTime(UU) {
        const jU = Math.max(0, Math.min(this.durationMs, UU));
        for (let eU = this.pA.length - 1; eU >= 0; eU--)
          if (jU >= this.positionStarts[eU]) return this.pA[eU].startMs + (jU - this.positionStarts[eU]);
        return this.startMs
      }
      contains(UU) {
        return this.pA.some((jU => UU >= jU.startMs && UU < jU.endMs))
      }
      nextPlayableTime(UU) {
        for (const jU of this.pA) {
          if (UU < jU.startMs) return jU.startMs;
          if (UU < jU.endMs) return UU
        }
        return null
      }
    }

    function hU(UU) {
      return [...UU].sort(((UU, jU) => UU.startMs - jU.startMs))
    }

    function VU(UU, jU) {
      let eU = 1 / 0,
        nU = -1 / 0;
      const FU = UU => {
        eU = Math.min(eU, UU), nU = Math.max(nU, UU)
      };
      for (const OU of [...UU.videoSegments, ...UU.telemetryChunks]) FU(OU.startMs), FU(OU.endMs);
      for (const OU of UU.domEvents) FU(jU.toEpoch(OU.timestamp));
      return eU < nU ? {
        startMs: eU,
        endMs: nU
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class yU {
      constructor(UU, jU) {
        this.wallNowMs = jU, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = UU, this.anchorWallMs = jU()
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
      timeAtWall(UU) {
        return this.playingState ? this.anchorTimeMs + (UU - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(UU) {
        this.anchorTimeMs = UU, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(UU) {
        this.reanchor(), this.speedState = UU
      }
      reanchor() {
        const UU = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(UU), this.anchorWallMs = UU
      }
    }
    const iU = "bloxd-clock";
    class gU {
      constructor(UU) {
        this.samples = void 0, this.samples = [];
        for (const eU of UU) {
          var jU;
          const UU = eU.data;
          eU.type === YU.e.Custom && (null === UU || void 0 === UU ? void 0 : UU.tag) === iU && "number" === typeof(null === (jU = UU.payload) || void 0 === jU ? void 0 : jU.epochMs) && this.samples.push({
            domMs: eU.timestamp,
            offsetMs: UU.payload.epochMs - eU.timestamp
          })
        }
        this.samples.sort(((UU, jU) => UU.domMs - jU.domMs))
      }
      toEpoch(UU) {
        return UU + this.offsetAtDom(UU)
      }
      toDom(UU) {
        return UU - this.offsetAtDom(UU)
      }
      offsetAtDom(UU) {
        var jU, eU;
        let nU = 0,
          FU = this.samples.length - 1;
        for (; nU < FU;) {
          const jU = Math.ceil((nU + FU) / 2);
          this.samples[jU].domMs <= UU ? nU = jU : FU = jU - 1
        }
        return null !== (jU = null === (eU = this.samples[nU]) || void 0 === eU ? void 0 : eU.offsetMs) && void 0 !== jU ? jU : 0
      }
    }
    const QU = new Set([YU.i.MouseMove, YU.i.MouseInteraction, YU.i.Scroll, YU.i.Input, YU.i.TouchMove, YU.i.Drag]),
      CU = "bloxd-active",
      mU = "player_death",
      kU = "error",
      sU = {
        $exception: "error",
        [kU]: "error",
        death: "death",
        [mU]: "death"
      };

    function bU(UU, jU, eU) {
      return function(UU, jU) {
        const eU = [];
        for (const nU of UU) {
          let UU = nU.startMs;
          for (const FU of jU) FU.endMs <= UU || FU.startMs >= nU.endMs || (FU.startMs > UU && eU.push({
            startMs: UU,
            endMs: FU.startMs
          }), UU = Math.max(UU, FU.endMs));
          UU < nU.endMs && eU.push({
            startMs: UU,
            endMs: nU.endMs
          })
        }
        return eU
      }(function(UU) {
        const jU = [];
        for (const eU of UU) {
          const UU = jU.at(-1);
          void 0 !== UU && eU.atMs - UU.endMs <= 5e3 ? UU.endMs = eU.atMs : jU.push({
            startMs: eU.atMs,
            endMs: eU.atMs
          })
        }
        return jU
      }(UU), IU([...jU, ...eU])).filter((UU => UU.endMs - UU.startMs >= 1e3))
    }

    function MU(UU) {
      var jU, eU, nU;
      return UU.type === YU.e.IncrementalSnapshot ? QU.has(null !== (eU = null === (nU = UU.data) || void 0 === nU ? void 0 : nU.source) && void 0 !== eU ? eU : -1) : UU.type === YU.e.Custom && (null === (jU = UU.data) || void 0 === jU ? void 0 : jU.tag) === CU
    }
    const xU = {
        [YU.j.MouseDown]: "mouse",
        [YU.j.TouchStart]: "touch"
      },
      vU = {
        [YU.j.MouseUp]: "mouse",
        [YU.j.TouchEnd]: "touch",
        [YU.j.TouchCancel]: "touch"
      };

    function PU(UU) {
      var jU, eU;
      const nU = UU.data;
      if (UU.type !== YU.e.IncrementalSnapshot || (null === nU || void 0 === nU ? void 0 : nU.source) !== YU.i.MouseInteraction) return null;
      const FU = xU[null !== (jU = nU.type) && void 0 !== jU ? jU : -1],
        OU = null !== FU && void 0 !== FU ? FU : vU[null !== (eU = nU.type) && void 0 !== eU ? eU : -1];
      return void 0 === OU ? null : {
        kind: 1 === nU.pointerType ? "touch" : OU,
        change: void 0 === FU ? -1 : 1
      }
    }

    function dU(UU) {
      var jU;
      return UU.type === YU.e.IncrementalSnapshot && (null === (jU = UU.data) || void 0 === jU ? void 0 : jU.source) === YU.i.Scroll
    }

    function Uj(UU, jU, eU) {
      const nU = [],
        FU = {},
        OU = (UU, jU) => {
          const eU = FU[UU];
          void 0 !== eU && (nU.push({
            startMs: eU.sinceMs,
            endMs: Math.min(jU, eU.sinceMs + 6e4)
          }), delete FU[UU])
        };
      let pU = 0;
      const KU = UU => {
        for (; pU < eU.length && eU[pU].startMs <= UU; pU++) OU("mouse", eU[pU].startMs), OU("touch", eU[pU].startMs)
      };
      for (const TU of UU) {
        const UU = jU.toEpoch(TU.timestamp);
        KU(UU);
        for (const jU of ["mouse", "touch"]) void 0 !== FU[jU] && UU - FU[jU].sinceMs > 6e4 && OU(jU, UU);
        if (dU(TU)) OU("touch", UU);
        else {
          const jU = PU(TU),
            eU = null === jU ? void 0 : FU[jU.kind];
          1 === (null === jU || void 0 === jU ? void 0 : jU.change) && void 0 === eU ? FU[jU.kind] = {
            count: 1,
            sinceMs: UU
          } : null !== jU && void 0 !== eU && (eU.count += jU.change, 0 === eU.count && OU(jU.kind, UU))
        }
        MU(TU) && nU.push({
          startMs: UU,
          endMs: UU
        })
      }
      return KU(1 / 0), OU("mouse", 1 / 0), OU("touch", 1 / 0), nU.sort(((UU, jU) => UU.startMs - jU.startMs))
    }

    function jj(UU, jU) {
      const eU = [];
      for (const pU of UU)
        if (pU.type === YU.e.Custom) {
          var nU;
          const UU = null === (nU = pU.data) || void 0 === nU ? void 0 : nU.tag,
            FU = void 0 === UU ? void 0 : sU[UU];
          void 0 !== FU && eU.push({
            kind: FU,
            atMs: jU.toEpoch(pU.timestamp)
          })
        } else if (pU.type === YU.e.Plugin) {
        var FU, OU;
        const UU = pU.data;
        "rrweb/console@1" !== (null === UU || void 0 === UU ? void 0 : UU.plugin) || "error" !== (null === (FU = UU.payload) || void 0 === FU ? void 0 : FU.level) && "assert" !== (null === (OU = UU.payload) || void 0 === OU ? void 0 : OU.level) || eU.push({
          kind: "error",
          atMs: jU.toEpoch(pU.timestamp)
        })
      }
      return eU
    }
    const ej = 3e6;
    class nj {
      constructor(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ej;
        this.fetchUrls = UU, this.onUrls = jU, this.wallNowMs = eU, this.refreshableAfterMs = nU, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = eU()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const UU = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        UU > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), UU) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(UU) {
        this.inFlight = !0;
        const jU = this.wallNowMs();
        this.lastRefreshWallMs = jU;
        let eU = !1;
        UU().then((UU => {
          this.destroyed || (this.urlsFetchedAtWallMs = jU, this.onUrls(UU))
        })).catch((UU => {
          console.error("Failed to refresh the replay's URLs.", UU), eU = !0
        })).finally((() => {
          this.inFlight = !1, eU && this.request()
        }))
      }
    }
    class Fj {
      constructor(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ej;
        this.source = UU, this.description = jU, this.wallNowMs = eU, this.refreshableAfterMs = nU, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(UU) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const jU = this.wallNowMs();
        for (const eU of UU) this.entries.set(eU.sequence, {
          urls: eU,
          fetchedAtWallMs: jU
        })
      }
      get(UU) {
        const jU = this.getFresh(UU);
        return null !== jU ? jU : null === this.source || this.unavailable.has(UU) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(UU) {
        return null === this.getFresh(UU) && !this.unavailable.has(UU)
      }
      request(UU) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const jU = UU.filter((UU => this.needs(UU)));
        jU.length > 0 && this.fetch(this.source, jU.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(UU) {
        const jU = this.entries.get(UU);
        return void 0 === jU ? null : null === this.source || this.wallNowMs() - jU.fetchedAtWallMs < this.refreshableAfterMs ? jU.urls : null
      }
      fetch(UU, jU) {
        this.inFlight = !0;
        const eU = this.wallNowMs();
        UU.load(jU).then((UU => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const nU = new Set;
          for (const jU of UU) this.entries.set(jU.sequence, {
            urls: jU,
            fetchedAtWallMs: eU
          }), nU.add(jU.sequence);
          for (const eU of jU) nU.has(eU) || (console.warn(`Replay sequence ${eU} has no ${this.description}.`), this.unavailable.add(eU))
        })).catch((UU => {
          console.error(`Failed to fetch the replay's ${this.description}.`, UU), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class Oj {
      constructor(UU, jU, eU, nU) {
        let FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          OU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          pU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : ej;
        this.load = jU, this.onLoaded = eU, this.onFailed = nU, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = pj([]), this.hidden = [], this.destroyed = !1, this.chunks = [...UU].sort(((UU, jU) => UU.startMs - jU.startMs)).map((UU => ({
          chunk: UU,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new Fj(FU, "telemetry URLs", OU, pU), this.urls.reset(wj(UU))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((UU => "loaded" === UU.status)).length
      }
      update(UU, jU, eU) {
        if (null === this.load || this.destroyed) return;
        const nU = jU.toPosition(UU),
          FU = jU.toTime(nU - 1e4),
          OU = jU.toTime(nU + 6e4 * Math.max(1, eU)),
          pU = jU.toTime(nU + 12e4 * Math.max(1, eU)),
          KU = this.chunks.filter((UU => "idle" === UU.status && UU.chunk.endMs >= FU && UU.chunk.startMs <= pU)).sort(((jU, eU) => qj(UU, jU.chunk) - qj(UU, eU.chunk)));
        this.urls.request(KU.flatMap((UU => {
          var jU;
          let {
            chunk: eU
          } = UU;
          return null !== (jU = eU.sequence) && void 0 !== jU ? jU : []
        })));
        for (const TU of KU) {
          if (this.loading >= 3) return;
          const UU = TU.chunk.startMs <= OU ? this.getUrl(TU.chunk) : null;
          null !== UU && this.startLoad(TU, UU, this.load)
        }
      }
      replaceUrls(UU) {
        this.urls.reset(wj(UU));
        for (const jU of this.chunks) {
          const eU = UU.find((UU => UU.startMs === jU.chunk.startMs && UU.endMs === jU.chunk.endMs));
          void 0 !== eU && (jU.chunk = eU, "failed" === jU.status && (jU.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(UU) {
        var jU;
        if (void 0 === UU.sequence) return null !== (jU = UU.url) && void 0 !== jU ? jU : null;
        const eU = this.urls.get(UU.sequence);
        return "string" === typeof eU ? null : eU.url
      }
      startLoad(UU, jU, eU) {
        UU.status = "loading", UU.attempts++, this.loading++, eU(jU).then((jU => {
          this.destroyed || (UU.status = "loaded", UU.telemetry = jU, this.merge(), this.onLoaded())
        })).catch((jU => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${UU.chunk.startMs}-${UU.chunk.endMs}.`, jU), UU.status = UU.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const UU = function(UU) {
          const jU = [];
          let eU = !1;
          for (const nU of UU) {
            const UU = jU.at(-1);
            if (null === nU.telemetry) {
              eU = !1;
              continue
            }
            const FU = Kj(nU.telemetry, nU.chunk);
            void 0 !== UU && eU && nU.chunk.startMs <= UU.endMs + 1e3 ? (UU.telemetry.push(FU), UU.endMs = nU.chunk.endMs) : (jU.push({
              telemetry: [FU],
              endMs: nU.chunk.endMs
            }), eU = !0)
          }
          return jU.map((UU => ({
            telemetry: Tj(pj(UU.telemetry), UU.endMs),
            endMs: UU.endMs
          })))
        }(this.chunks);
        this.merged = pj(UU.map((UU => UU.telemetry))), this.hidden = UU.flatMap((UU => function(UU, jU) {
          const eU = [];
          let nU = null;
          for (const {
              atMs: FU,
              event: OU
            }
            of UU.events) "hidden" === OU && null === nU ? nU = FU : "visible" === OU && null !== nU && (eU.push({
            startMs: nU,
            endMs: FU
          }), nU = null);
          return null !== nU && eU.push({
            startMs: nU,
            endMs: jU
          }), IU(eU)
        }(UU.telemetry, UU.endMs)))
      }
    }

    function pj(UU) {
      return {
        inputRecorded: UU.some((UU => UU.keys.length > 0)),
        frames: UU.flatMap((UU => UU.frames)),
        states: UU.flatMap((UU => UU.states)),
        events: UU.flatMap((UU => UU.events)),
        actions: UU.flatMap((UU => UU.actions)),
        keys: UU.flatMap((UU => UU.keys))
      }
    }

    function Kj(UU, jU) {
      const {
        actions: eU
      } = UU;
      return !UU.inputRecorded || eU.length > 0 && eU[0].atMs <= jU.startMs + 1 ? UU : {
        ...UU,
        actions: [{
          atMs: jU.startMs,
          bits: 0
        }, ...eU]
      }
    }

    function Tj(UU, jU) {
      const eU = UU.actions.at(-1);
      return void 0 === eU || 0 === eU.bits ? UU : {
        ...UU,
        actions: [...UU.actions, {
          atMs: jU,
          bits: 0
        }]
      }
    }

    function wj(UU) {
      return UU.flatMap((UU => {
        let {
          sequence: jU,
          url: eU
        } = UU;
        return void 0 === jU || void 0 === eU ? [] : [{
          sequence: jU,
          url: eU
        }]
      }))
    }

    function qj(UU, jU) {
      return UU < jU.startMs ? jU.startMs - UU : UU > jU.endMs ? 2 * (UU - jU.endMs) : 0
    }
    class uj {
      constructor(UU, jU, eU, nU) {
        this.data = UU, this.domClock = jU, this.timeline = eU, this.options = nU, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new Oj(UU.telemetryChunks, nU.loadTelemetryChunk, (() => {
          this.rebuild()
        }), nU.onTelemetryFailed, nU.telemetryUrls), this.rebuild()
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
      update(UU, jU) {
        this.telemetry.update(UU, this.timeline, jU)
      }
      replaceTelemetryUrls(UU) {
        this.telemetry.replaceUrls(UU)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(UU) {
        return this.telemetry.hiddenRanges.some(Aj(UU))
      }
      isVideoGapAt(UU) {
        return this.videoGapRanges.some(Aj(UU))
      }
      rebuild() {
        const UU = this.telemetry.telemetry,
          jU = this.telemetry.hiddenRanges;
        var eU, nU;
        this.videoGapRanges = bU(UU.frames, this.data.videoSegments, jU), null !== this.activity && (eU = this.activity.hidden, nU = jU, eU.length === nU.length && eU.every(((UU, jU) => UU.startMs === nU[jU].startMs && UU.endMs === nU[jU].endMs))) || (this.activity = {
          hidden: jU,
          pA: Uj(this.data.domEvents, this.domClock, jU)
        }), this.inactiveRangeList = function(UU, jU, eU, nU) {
          const FU = [...jU];
          if (UU.length > 0) {
            let jU = eU.startMs;
            for (const OU of [...UU, {
                startMs: eU.endMs,
                endMs: eU.endMs
              }]) {
              const UU = OU.startMs - 1e3;
              UU - jU >= nU && FU.push({
                startMs: jU,
                endMs: UU
              }), jU = Math.max(jU, OU.endMs)
            }
          }
          return IU(FU).filter((UU => UU.endMs - UU.startMs >= nU))
        }(this.activity.pA, jU, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(UU) {
          const {
            timeline: jU
          } = UU;
          return [...jj(UU.domEvents, UU.domClock), ...UU.telemetry.events.filter((UU => {
            let {
              event: jU
            } = UU;
            return "contextLost" === jU
          })).map((UU => {
            let {
              atMs: jU
            } = UU;
            return {
              kind: "graphicsCrash",
              atMs: jU
            }
          })), ...UU.hidden.map((UU => ({
            kind: "hidden",
            atMs: UU.startMs,
            endMs: UU.endMs
          }))), ...UU.extraMarkers].filter((UU => UU.atMs >= jU.startMs && UU.atMs <= jU.endMs && (jU.contains(UU.atMs) || jU.contains(UU.atMs - 1)))).sort(((UU, jU) => UU.atMs - jU.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: UU,
          extraMarkers: this.data.markers,
          hidden: jU,
          timeline: this.timeline
        })
      }
    }

    function Aj(UU) {
      return jU => UU >= jU.startMs && UU < jU.endMs
    }
    class lj {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (UU, jU, eU) => {
            let {
              replayer: nU
            } = eU;
            this.record(UU), jU && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(nU)
            })))
          }
        }
      }
      settle(UU) {
        const jU = UU.iframe.contentDocument;
        if (null === jU || void 0 === jU || !jU.documentElement.classList.contains("rrweb-paused")) return;
        const eU = UU.getMetaData().startTime + UU.getCurrentTime();
        ! function(UU, jU, eU, nU) {
          for (const FU of UU) {
            const UU = FU.effect,
              OU = eU.get(jU.getId(UU.target)),
              pU = void 0 === OU ? 1 / 0 : nU - OU,
              KU = Math.min(Math.max(pU, Number(FU.currentTime)), Number(UU.getComputedTiming().endTime));
            Number.isFinite(KU) && (FU.currentTime = KU)
          }
        }(jU.getAnimations(), UU.getMirror(), this.addedAt, eU)
      }
      record(UU) {
        if (UU.type === YU.e.FullSnapshot) this.addedAt.clear();
        else if (UU.type === YU.e.IncrementalSnapshot && UU.data.source === YU.i.Mutation) {
          for (const {
              id: jU
            }
            of UU.data.removes) this.addedAt.delete(jU);
          for (const {
              node: jU
            }
            of UU.data.adds) this.addedAt.set(jU.id, UU.timestamp)
        }
      }
    }
    const Jj = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      Wj = new Set(["srcset", "imagesrcset"]),
      aj = new Set(["to", "from", "by", "values"]),
      zj = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      fj = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      tj = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      Hj = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      Dj = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      Rj = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      Lj = /^data:image\/(?!svg)/i,
      Sj = "about:invalid";

    function cj(UU, jU) {
      let {
        hosts: eU
      } = jU, nU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const FU = UU.trim();
      if (/[\\\u0000-\u001f]/.test(FU)) return !1;
      if (!Rj.test(FU)) return !0;
      let OU;
      try {
        OU = new URL(FU.startsWith("//") ? `https:${FU}` : FU)
      } catch {
        return !1
      }
      return "data:" === OU.protocol ? nU ? "text/css" !== FU.slice(5).split(/[,;]/)[0].trim().toLowerCase() : Lj.test(FU) : "blob:" === OU.protocol || ("http:" === OU.protocol || "https:" === OU.protocol) && eU.some((UU => OU.hostname === UU || OU.hostname.endsWith(`.${UU}`)))
    }

    function Nj(UU, jU) {
      return UU.replace(fj, (function(UU) {
        for (var eU = arguments.length, nU = new Array(eU > 1 ? eU - 1 : 0), FU = 1; FU < eU; FU++) nU[FU - 1] = arguments[FU];
        if (cj(nU.slice(0, 7).find((UU => "string" === typeof UU)), jU, !0)) return UU;
        const OU = UU.slice(0, 4).toLowerCase();
        return "url(" === OU ? `url("${Sj}")` : "@imp" === OU ? `@import "${Sj}"` : `"${Sj}"`
      }))
    }

    function Xj(UU) {
      return Dj.test(UU.replace(fj, '""'))
    }

    function oj(UU) {
      let jU = "between";
      for (let eU = 0; eU < UU.length; eU++) {
        const nU = UU[eU];
        if ("/" === nU && "*" === UU[eU + 1]) {
          if (eU = UU.indexOf("*/", eU + 2), -1 === eU) return "open";
          eU++, jU = "between"
        } else if ('"' === nU || "'" === nU) {
          for (eU++; eU < UU.length && UU[eU] !== nU && !/[\n\r\f]/.test(UU[eU]); eU++) "\\" === UU[eU] && eU++;
          if (eU >= UU.length) return "open";
          jU = "token"
        } else "\\" === nU ? (eU++, jU = "token") : ";" === nU || "{" === nU || "}" === nU ? jU = "between" : /\s/.test(nU) || (jU = "token")
      }
      return jU
    }

    function Ej(UU, jU) {
      const eU = Nj(UU, jU);
      if (Xj(eU) || "open" === oj(eU)) return "";
      if (!eU.includes("\\")) return eU;
      const nU = function(UU) {
        return UU.replace(Hj, ((UU, jU, eU) => void 0 !== jU ? String.fromCodePoint(Math.min(parseInt(jU, 16), 1114111)) : null !== eU && void 0 !== eU ? eU : ""))
      }(eU);
      return Nj(nU, jU) !== nU || Xj(nU) ? "" : eU
    }

    function Bj(UU, jU) {
      const eU = tj.test(UU) ? Ej(UU, jU) : UU;
      return eU.split("/* rr_split */").every((UU => "between" === oj(UU))) ? eU : ""
    }

    function Zj(UU, jU, eU) {
      if ("string" === typeof jU) {
        const nU = UU.toLowerCase();
        if (zj.has(nU)) return null;
        if (Wj.has(nU)) return function(UU, jU) {
          return UU.split(",").every((UU => {
            const eU = UU.trim().split(/\s+/)[0];
            return void 0 === eU || "" === eU || cj(eU, jU)
          }))
        }(jU, eU) ? jU : null;
        if (aj.has(nU)) {
          return jU.split(";").every((UU => cj(UU, eU))) ? Zj("", jU, eU) : null
        }
        return Jj.has(nU) ? cj(jU, eU) ? jU : null : "_csstext" === nU ? Bj(jU, eU) : tj.test(jU) ? Ej(jU, eU) : jU
      }
      if (Array.isArray(jU)) return jU.map((UU => Zj("", UU, eU)));
      if (null !== jU && "object" === typeof jU) {
        const nU = "style" === UU.toLowerCase(),
          FU = {};
        for (const [UU, pU] of Object.entries(jU)) FU[UU] = Zj(nU ? "" : UU, pU, eU);
        const {
          id: OU
        } = FU;
        if ("number" === typeof OU && eU.styleTextIds.has(OU))
          for (const UU of ["textContent", "value"]) {
            const jU = FU[UU];
            "string" === typeof jU && (FU[UU] = Bj(jU, eU))
          }
        return FU
      }
      return jU
    }

    function rj(UU, jU) {
      const eU = (UU, nU) => {
        if (null === UU || "object" !== typeof UU) return;
        const FU = UU;
        if (jU(FU, nU), Array.isArray(FU.childNodes))
          for (const jU of FU.childNodes) eU(jU, FU.id)
      };
      for (const nU of UU) {
        const UU = nU.data;
        if (nU.type === YU.e.FullSnapshot) eU(null === UU || void 0 === UU ? void 0 : UU.node, null);
        else if (nU.type === YU.e.IncrementalSnapshot && Array.isArray(null === UU || void 0 === UU ? void 0 : UU.adds))
          for (const jU of UU.adds) eU(null === jU || void 0 === jU ? void 0 : jU.node, null === jU || void 0 === jU ? void 0 : jU.parentId)
      }
    }

    function Yj(UU) {
      const jU = new Set,
        eU = [];
      rj(UU, ((UU, nU) => {
        let {
          id: FU,
          tagName: OU
        } = UU;
        "number" === typeof FU && ("string" === typeof OU && "style" === OU.toLowerCase() && jU.add(FU), eU.push({
          id: FU,
          parentId: nU
        }))
      }));
      const nU = new Set;
      for (const {
          id: FU,
          parentId: OU
        }
        of eU) "number" === typeof OU && jU.has(OU) && nU.add(FU);
      return nU
    }
    const Ij = {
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
      Gj = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      hj = "(min-width: 0px)",
      Vj = "(not (min-width: 0px))",
      yj = /@media\b[^{;]*/gi,
      ij = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      gj = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      Qj = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function Cj(UU) {
      const jU = UU.attributes,
        eU = null === jU || void 0 === jU ? void 0 : jU.rel,
        nU = null === jU || void 0 === jU ? void 0 : jU.href;
      return "link" === UU.tagName && "string" === typeof eU && eU.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof nU ? nU : null
    }

    function mj(UU) {
      const jU = new Map;
      rj(UU, (UU => {
        const eU = Cj(UU);
        null !== eU && jU.set(UU.id, eU)
      }));
      const eU = new Map;
      for (const FU of UU) {
        const UU = FU.data;
        if (FU.type === YU.e.IncrementalSnapshot && (null === UU || void 0 === UU ? void 0 : UU.source) === YU.i.Mutation)
          for (const FU of null !== (nU = UU.attributes) && void 0 !== nU ? nU : []) {
            var nU;
            const UU = FU.attributes._cssText,
              OU = jU.get(FU.id);
            "string" !== typeof UU || void 0 === OU || eU.has(OU) || eU.set(OU, UU)
          }
      }
      return eU
    }

    function kj(UU, jU, eU) {
      var nU;
      if ("string" === typeof UU) {
        if (!jU) return UU;
        const nU = function(UU) {
          return UU.replace(gj, "$1-webkit-mask-clip: $3; $2")
        }(UU);
        return null === eU.pointer ? nU : function(UU, jU) {
          return UU.replace(yj, (UU => UU.replace(ij, ((UU, eU, nU) => {
            const FU = eU.toLowerCase(),
              OU = Ij[jU][FU];
            if (void 0 === nU) return "none" === OU ? Vj : hj;
            const pU = nU.toLowerCase();
            return Gj[FU].includes(pU) ? pU === OU ? hj : Vj : UU
          }))))
        }(nU, eU.pointer)
      }
      if (Array.isArray(UU)) {
        let jU = !1;
        const nU = UU.map((UU => {
          const nU = kj(UU, !1, eU);
          return jU ||= nU !== UU, nU
        }));
        return jU ? nU : UU
      }
      if (null === UU || "object" !== typeof UU) return UU;
      const FU = function(UU, jU) {
          const eU = UU.attributes,
            nU = Cj(UU),
            FU = null !== nU && void 0 === (null === eU || void 0 === eU ? void 0 : eU._cssText) ? jU.sheets.get(nU) : void 0;
          return void 0 === FU ? UU : {
            ...UU,
            attributes: {
              ...eU,
              _cssText: FU
            }
          }
        }(UU, eU),
        {
          id: OU
        } = FU,
        pU = "number" === typeof OU && eU.styleTextIds.has(OU);
      let KU = null;
      for (const [TU, wU] of Object.entries(FU)) {
        const UU = kj(wU, Qj.has(TU) || pU && ("textContent" === TU || "value" === TU), eU);
        UU !== wU && (KU ??= {
          ...FU
        }, KU[TU] = UU)
      }
      return null !== (nU = KU) && void 0 !== nU ? nU : FU
    }
    const sj = "brv-styles",
      bj = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      Mj = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${bj.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class xj {
      static create(UU, jU, eU, nU, FU, OU, pU, KU) {
        if (!jU.some((UU => UU.type === YU.e.FullSnapshot))) return null;
        const TU = function(UU, jU) {
          const eU = {
            sheets: mj(UU),
            styleTextIds: Yj(UU),
            pointer: jU
          };
          return UU.map((UU => {
            if (UU.type !== YU.e.FullSnapshot && UU.type !== YU.e.IncrementalSnapshot) return UU;
            const jU = kj(UU.data, !1, eU);
            return jU === UU.data ? UU : {
              ...UU,
              data: jU
            }
          }))
        }(function(UU, jU) {
          const eU = {
            hosts: jU,
            styleTextIds: Yj(UU)
          };
          return UU.map((UU => UU.type === YU.e.Meta ? UU : {
            ...UU,
            data: Zj("data", UU.data, eU)
          }))
        }(jU, OU), eU);
        return new xj(UU, TU, nU, FU, pU, KU)
      }
      constructor(UU, jU, eU, nU, FU, OU) {
        var pU, KU, TU, wU;
        this.domClock = eU, this.canvasSelectors = nU, this.videoLayer = FU, this.replayer = void 0, this.pausedAnimations = new lj, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (pU = null === (KU = jU[0]) || void 0 === KU ? void 0 : KU.timestamp) && void 0 !== pU ? pU : 0, this.lastDomMs = null !== (TU = null === (wU = jU.at(-1)) || void 0 === wU ? void 0 : wU.timestamp) && void 0 !== TU ? TU : 0, this.replayer = new YU.m(jU, {
          root: UU,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: bj
        }), this.replayer.on("resize", (UU => {
          const {
            width: jU,
            height: eU
          } = UU;
          OU({
            width: jU,
            height: eU
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(UU, jU) {
        const eU = this.domOffsetAt(UU);
        jU ? this.replayer.play(eU) : this.replayer.pause(eU), this.lastDomCheckMs = performance.now()
      }
      update(UU, jU, eU) {
        eU - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = eU, this.placeVideoOverCanvas()), jU && eU - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = eU, this.checkDrift(UU))
      }
      setSpeed(UU) {
        this.replayer.setConfig({
          speed: UU
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(UU) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(UU)) - this.firstDomMs)
      }
      checkDrift(UU) {
        const jU = this.domOffsetAt(UU);
        jU >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - jU) > 400 && this.replayer.play(jU)
      }
      placeVideoOverCanvas() {
        const UU = this.replayer.iframe.contentDocument,
          jU = null === UU ? null : function(UU, jU) {
            for (const eU of jU) {
              const jU = UU.querySelector(eU);
              if (null !== jU) return jU
            }
            return null
          }(UU, this.canvasSelectors),
          eU = this.videoLayer.element;
        null !== jU ? (eU.previousSibling !== jU && jU.after(eU), eU.style.display = "", eU.style.left = `${jU.offsetLeft}px`, eU.style.top = `${jU.offsetTop}px`, eU.style.width = `${jU.offsetWidth}px`, eU.style.height = `${jU.offsetHeight}px`) : eU.style.display = "none"
      }
    }
    const vj = {
      width: 1280,
      height: 720
    };
    class Pj {
      constructor(UU, jU) {
        this.root = UU, this.onViewportChanged = jU, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", UU.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(UU)
      }
      setViewport(UU) {
        var jU;
        null === UU || UU.width <= 0 || UU.height <= 0 || UU.width === (null === (jU = this.viewport) || void 0 === jU ? void 0 : jU.width) && UU.height === this.viewport.height || (this.viewport = UU, this.element.style.width = `${UU.width}px`, this.element.style.height = `${UU.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var UU;
        const jU = null !== (UU = this.viewport) && void 0 !== UU ? UU : vj,
          eU = this.root.getBoundingClientRect(),
          nU = Math.min(eU.width / jU.width, eU.height / jU.height),
          FU = (eU.width - jU.width * nU) / 2,
          OU = (eU.height - jU.height * nU) / 2;
        this.element.style.transform = `translate(${FU}px, ${OU}px) scale(${nU})`
      }
    }
    class dj {
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ej;
        this.urls = void 0, this.urls = new Fj(UU, "video URLs", jU, eU)
      }
      reset(UU) {
        this.urls.reset(UU.flatMap((UU => {
          var jU;
          return null !== (jU = function(UU) {
            return "url" in UU ? null === UU.url ? null : {
              sequence: UU.sequence,
              url: UU.url
            } : void 0 === UU.partUrls ? null : {
              sequence: UU.sequence,
              partUrls: UU.partUrls
            }
          }(UU)) && void 0 !== jU ? jU : []
        })))
      }
      get(UU) {
        return this.urls.get(UU)
      }
      update(UU, jU, eU) {
        this.urls.request(function(UU, jU, eU, nU) {
          return UU.filter((UU => UU.endMs > jU && UU.startMs < jU + eU && nU(UU.sequence))).map((UU => UU.sequence))
        }(UU, jU, 12e4 * Math.max(1, eU), (UU => this.urls.needs(UU))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function Ue(UU, jU, eU) {
      const nU = [];
      let FU = UU.length,
        OU = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, UU.length)
      }, (() => (async () => {
        for (; OU < FU;) {
          const KU = OU++;
          try {
            nU[KU] = await jU(UU[KU], eU)
          } catch (pU) {
            if (eU.aborted) throw pU;
            console.warn(`Replay video part ${KU} failed to load; playing the parts before it.`, pU), FU = Math.min(FU, KU)
          }
        }
      })()))), nU.slice(0, FU)
    }

    function je(UU) {
      const jU = [];
      let eU = 0;
      for (const qU of UU) jU.push(eU), eU += qU.byteLength;
      let nU = 0;
      const FU = eU => {
          for (; jU[nU] > eU;) nU--;
          for (; nU + 1 < jU.length && jU[nU + 1] <= eU;) nU++;
          return UU[nU][eU - jU[nU]]
        },
        OU = UU => FU(UU) * 2 ** 24 + 65536 * FU(UU + 1) + 256 * FU(UU + 2) + FU(UU + 3);
      let pU = 0,
        KU = !1,
        TU = !1,
        wU = 0;
      for (; pU + 8 <= eU;) {
        const UU = String.fromCharCode(FU(pU + 4), FU(pU + 5), FU(pU + 6), FU(pU + 7));
        let jU = OU(pU);
        if (1 === jU) {
          if (pU + 16 > eU) break;
          jU = OU(pU + 8) * 2 ** 32 + OU(pU + 12)
        } else 0 === jU && (jU = eU - pU);
        if (jU < 8 || pU + jU > eU) break;
        pU += jU, "moov" === UU ? KU = !0 : "moof" === UU ? TU = !0 : "mdat" === UU && TU ? (TU = !1, wU = pU) : !TU && wU > 0 && (wU = pU)
      }
      return KU && wU > 0 ? wU : null
    }
    async function ee(UU, jU) {
      const eU = await fetch(UU, {
        signal: jU
      });
      if (!eU.ok) throw new Error(`HTTP ${eU.status}`);
      return eU.arrayBuffer()
    }
    class ne {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ee,
          jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = UU, this.capacity = jU, this.blobs = new Map
      }
      get(UU, jU) {
        const eU = Fe(UU, jU),
          nU = this.blobs.get(eU);
        return void 0 === nU ? null : (this.remember(eU, nU), nU)
      }
      async load(UU, jU, eU) {
        const nU = await Ue(jU, this.fetchPart, eU),
          FU = function(UU) {
            const jU = UU.map((UU => new Uint8Array(UU))),
              eU = je(jU);
            return null === eU ? null : new Blob(function(UU, jU) {
              const eU = [];
              let nU = jU;
              for (const FU of UU) {
                if (nU <= 0) break;
                eU.push(FU.byteLength <= nU ? FU : FU.subarray(0, nU)), nU -= FU.byteLength
              }
              return eU
            }(jU, eU), {
              type: "video/mp4"
            })
          }(nU);
        return null !== FU && nU.length === jU.length && this.remember(Fe(UU, jU.length), FU), FU
      }
      remember(UU, jU) {
        this.blobs.delete(UU), this.blobs.set(UU, jU), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function Fe(UU, jU) {
      return `${UU}/${jU}`
    }

    function Oe(UU) {
      const jU = function(UU) {
        return UU.map(((jU, eU) => {
          const nU = UU[eU + 1];
          return void 0 === nU ? jU.endMs : Math.min(jU.endMs, nU.startMs)
        }))
      }(UU);
      return UU.map(((UU, eU) => ({
        ...UU,
        endMs: jU[eU]
      }))).filter((UU => UU.endMs > UU.startMs))
    }

    function pe(UU, jU) {
      let eU = 0,
        nU = UU.length - 1;
      for (; eU <= nU;) {
        const FU = eU + nU >> 1,
          OU = UU[FU];
        if (jU < OU.startMs) nU = FU - 1;
        else {
          if (!(jU >= OU.endMs)) return OU;
          eU = FU + 1
        }
      }
      return null
    }

    function Ke(UU, jU) {
      return (jU - UU.startMs) / 1e3
    }

    function Te(UU) {
      return Math.max(.4, .1 * UU)
    }

    function we(UU) {
      return Math.max(.0625, Math.min(16, UU))
    }
    class qe {
      constructor(UU, jU, eU, nU, FU, OU, pU) {
        this.still = jU, this.clock = eU, this.frameDurationS = nU, this.wallNowMs = FU, this.onLoadFailed = pU, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new ne, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = Oe(UU), this.segmentUrls = new dj(OU), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(UU) {
        var jU, eU;
        const nU = null !== (jU = null !== (eU = pe(this.segments, UU)) && void 0 !== eU ? eU : this.segments.find((jU => jU.startMs > UU))) && void 0 !== jU ? jU : this.segments.at(-1);
        return void 0 === nU ? null : {
          width: nU.width,
          height: nU.height
        }
      }
      failedAt(UU) {
        const jU = pe(this.segments, UU);
        return null !== jU && this.failed.has(jU.sequence)
      }
      replaceSegments(UU, jU) {
        for (const eU of this.slots.values()) this.release(eU);
        this.slots.clear(), this.failed.clear(), this.segments = Oe(UU), this.segmentUrls.reset(this.segments), this.still = jU
      }
      update(UU) {
        var jU, eU;
        this.segmentUrls.update(this.segments, UU, this.clock.speed);
        const nU = pe(this.segments, UU),
          FU = function(UU, jU) {
            const eU = UU.find((UU => UU.startMs > jU));
            return void 0 === eU ? null : eU.startMs - jU <= ("parts" in eU ? 15e3 : 8e3) ? eU : null
          }(this.segments, UU);
        this.evictExcept([nU, FU, null !== (jU = null === (eU = this.shown) || void 0 === eU ? void 0 : eU.segment) && void 0 !== jU ? jU : null]), null !== FU && this.getSlot(FU), this.showStill(null === nU ? function(UU, jU, eU) {
          if (null === jU) return null;
          const nU = UU.at(-1);
          return void 0 === nU ? eU >= jU.atMs - 1e4 ? jU : null : eU >= nU.endMs && Math.abs(jU.atMs - nU.endMs) <= 1e4 ? jU : null
        }(this.segments, this.still, UU) : null);
        const OU = null === nU ? null : this.getSlot(nU);
        if (null !== OU) {
          this.sync(OU, Ke(OU.segment, UU)), OU.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !OU.video.seeking && this.show(OU);
          for (const UU of this.slots.values()) UU === OU || UU.video.paused || UU.video.pause()
        } else {
          null === nU && this.show(null);
          for (const UU of this.slots.values()) UU.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: UU,
          sumAbsDriftMs: jU,
          maxAbsDriftMs: eU,
          withinOneFrame: nU,
          seeks: FU
        } = this.stats;
        return {
          frames: UU,
          meanAbsDriftMs: 0 === UU ? 0 : jU / UU,
          maxAbsDriftMs: eU,
          withinOneFrame: 0 === UU ? 1 : nU / UU,
          seeks: FU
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
        for (const UU of this.slots.values()) this.release(UU);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(UU, jU) {
        const {
          video: eU
        } = UU;
        if (eU.seeking) return;
        const {
          playing: nU,
          speed: FU
        } = this.clock, OU = nU && FU < 16, pU = function(UU) {
          let {
            targetS: jU,
            currentS: eU,
            playing: nU,
            speed: FU,
            frameDurationS: OU
          } = UU;
          const pU = eU - jU;
          if (!nU) return Math.abs(pU) > OU / 2 ? {
            kind: "seek",
            mediaTimeS: jU
          } : {
            kind: "none"
          };
          if (Math.abs(pU) > Te(FU)) return {
            kind: "seek",
            mediaTimeS: jU
          };
          if (Math.abs(pU) < OU / 4) return {
            kind: "rate",
            playbackRate: we(FU)
          };
          const KU = FU - pU / .5;
          return {
            kind: "rate",
            playbackRate: we(Math.max(.5 * FU, Math.min(1.5 * FU, KU)))
          }
        }({
          targetS: jU,
          currentS: eU.currentTime,
          playing: OU,
          speed: FU,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === pU.kind) {
          const jU = this.seekLatencyS * FU,
            KU = nU ? OU ? Math.min(jU, Te(FU) / 2) : jU : 0;
          UU.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, OU && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), eU.currentTime = Math.max(0, pU.mediaTimeS + KU)
        } else "rate" === pU.kind && Math.abs(eU.playbackRate - pU.playbackRate) > .001 && (eU.playbackRate = pU.playbackRate);
        OU && eU.paused && eU.currentTime < eU.duration ? (eU.playbackRate = we(FU), eU.play().catch((UU => {
          console.warn("Replay video refused to play.", UU)
        }))) : OU || eU.paused || eU.pause()
      }
      getSlot(UU) {
        const jU = this.slots.get(UU.sequence);
        if (void 0 !== jU) return jU;
        const eU = "parts" in UU ? this.blobs.get(UU.sequence, UU.parts) : null,
          nU = null === eU ? this.segmentUrls.get(UU.sequence) : null;
        if ("pending" === nU) return null;
        if ("failed" === nU) return this.failed.has(UU.sequence) || (console.error(`Replay video segment ${UU.sequence} has no URLs to load.`), this.markFailed(UU)), null;
        const FU = document.createElement("video");
        FU.className = "brv-video", FU.muted = !0, FU.playsInline = !0, FU.preload = "auto", FU.disablePictureInPicture = !0;
        const OU = {
          segment: UU,
          video: FU,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== eU ? this.playBlob(OU, eU) : null !== nU && ("url" in nU ? FU.src = nU.url : this.loadParts(OU, nU.partUrls)), FU.addEventListener("seeked", (() => {
          if (null !== OU.seekStartedWallMs) {
            const UU = (this.wallNowMs() - OU.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, UU), OU.seekStartedWallMs = null
          }
        })), FU.addEventListener("loadeddata", (() => {
          this.slots.get(UU.sequence) === OU && this.failed.delete(UU.sequence)
        })), FU.addEventListener("error", (() => {
          this.slots.get(UU.sequence) === OU && (console.error(`Replay video segment ${UU.sequence} failed to load.`, FU.error), this.markFailed(UU))
        })), this.watchFrames(OU), this.element.appendChild(FU), this.slots.set(UU.sequence, OU), OU
      }
      loadParts(UU, jU) {
        this.blobs.load(UU.segment.sequence, jU, UU.abort.signal).then((jU => {
          if (this.slots.get(UU.segment.sequence) === UU) return null === jU ? (console.error(`Replay video segment ${UU.segment.sequence} has no playable parts.`), void this.markFailed(UU.segment)) : void this.playBlob(UU, jU)
        }), (jU => {
          this.slots.get(UU.segment.sequence) === UU && (console.error(`Replay video segment ${UU.segment.sequence} failed to load.`, jU), this.markFailed(UU.segment))
        }))
      }
      playBlob(UU, jU) {
        UU.objectUrl = URL.createObjectURL(jU), UU.video.src = UU.objectUrl
      }
      markFailed(UU) {
        this.failed.add(UU.sequence), this.onLoadFailed()
      }
      showStill(UU) {
        const jU = null !== UU && UU.url !== this.failedStillUrl ? UU : null;
        null !== jU && this.stillImage.getAttribute("src") !== jU.url && (this.stillImage.src = jU.url);
        const eU = null !== jU && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        eU !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", eU), this.stillShown = eU)
      }
      show(UU) {
        var jU;
        this.shown !== UU && (null === (jU = this.shown) || void 0 === jU || jU.video.classList.remove("brv-video-shown"), null === UU || void 0 === UU || UU.video.classList.add("brv-video-shown"), this.shown = UU)
      }
      evictExcept(UU) {
        for (const [jU, eU] of this.slots) UU.includes(eU.segment) || (this.release(eU), this.slots.delete(jU))
      }
      release(UU) {
        this.shown === UU && (this.shown = null), UU.abort.abort(), UU.video.pause(), UU.video.removeAttribute("src"), UU.video.load(), UU.video.remove(), null !== UU.objectUrl && URL.revokeObjectURL(UU.objectUrl)
      }
      watchFrames(UU) {
        const {
          video: jU
        } = UU;
        if ("function" !== typeof jU.requestVideoFrameCallback) return;
        const eU = (nU, FU) => {
          if (!this.slots.has(UU.segment.sequence)) return;
          const OU = jU.ownerDocument.defaultView,
            pU = null === OU ? 0 : OU.performance.timeOrigin - performance.timeOrigin,
            KU = Ke(UU.segment, this.clock.timeAtWall(FU.expectedDisplayTime + pU)),
            TU = this.lastPresented,
            wU = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== TU && TU.slot === UU && wU && this.clock.playing && FU.mediaTime > TU.mediaTimeS) {
            const UU = Math.abs(function(UU, jU, eU) {
              return eU < UU ? 1e3 * (eU - UU) : 1e3 * Math.max(0, eU - jU)
            }(TU.mediaTimeS, FU.mediaTime, TU.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += UU, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, UU), UU <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: UU,
            mediaTimeS: FU.mediaTime,
            clockMediaTimeS: KU
          }, jU.requestVideoFrameCallback(eU)
        };
        jU.requestVideoFrameCallback(eU)
      }
    }
    const ue = 1 / 30,
      Ae = ["#noa-canvas", "#noa-container"];
    class le {
      constructor(UU, jU) {
        var eU, nU, FU, OU, pU, KU, TU, wU;
        let qU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.yu = () => {
          this.frame = requestAnimationFrame(this.yu);
          const UU = performance.now();
          this.applySkips();
          const jU = this.clock.timeMs();
          this.annotations.update(jU, this.clock.speed), this.videoLayer.update(jU), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(jU)) : this.domLayer.update(jU, this.clock.playing, UU);
          const eU = this.getState();
          (null === this.lastState || function(UU, jU) {
            return Object.keys(UU).some((eU => "positionMs" === eU ? Math.floor(UU.positionMs / 1e3) !== Math.floor(jU.positionMs / 1e3) : UU[eU] !== jU[eU]))
          }(eU, this.lastState)) && this.emitState(eU)
        };
        const uU = () => performance.now();
        this.lowFps = null !== (eU = qU.lowFps) && void 0 !== eU ? eU : 25;
        const AU = new gU(jU.domEvents);
        this.timeline = new GU(jU.windows.length > 0 ? jU.windows : [VU(jU, AU)]), this.chapters = [...jU.chapters].sort(((UU, jU) => UU.startMs - jU.startMs)), this.annotations = new uj(jU, AU, this.timeline, {
          inactivityThresholdMs: null !== (nU = qU.inactivityThresholdMs) && void 0 !== nU ? nU : 1e4,
          loadTelemetryChunk: null !== (FU = qU.loadTelemetryChunk) && void 0 !== FU ? FU : null,
          telemetryUrls: null !== (OU = qU.telemetryUrls) && void 0 !== OU ? OU : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new nj(null !== (pU = qU.refreshUrls) && void 0 !== pU ? pU : null, (UU => {
          this.videoLayer.replaceSegments(hU(UU.videoSegments), UU.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(UU.telemetryChunks)
        })), this.clock = new yU(this.timeline.startMs, uU), this.stage = new Pj(UU, (() => {
          var UU;
          null === (UU = this.domLayer) || void 0 === UU || UU.invalidateCanvasRect()
        })), this.videoLayer = new qe(hU(jU.videoSegments), jU.still, this.clock, ue, uU, null !== (KU = qU.segmentUrls) && void 0 !== KU ? KU : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = xj.create(this.stage.element, jU.domEvents, jU.recordedPointer, AU, null !== (TU = qU.canvasSelectors) && void 0 !== TU ? TU : Ae, null !== (wU = qU.resourceHosts) && void 0 !== wU ? wU : [], this.videoLayer, (UU => {
          this.stage.setViewport(UU)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.yu()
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
      subscribe(UU) {
        return this.listeners.add(UU), UU(this.getState()), () => {
          this.listeners.delete(UU)
        }
      }
      getState() {
        const UU = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(UU),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(UU),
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
      seekToPosition(UU) {
        this.seekToTime(this.timeline.toTime(UU))
      }
      seekBy(UU) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + UU)
      }
      stepFrame(UU) {
        this.clock.pause(), this.seekBy(UU * ue * 1e3)
      }
      setSpeed(UU) {
        var jU;
        this.clock.setSpeed(UU), null === (jU = this.domLayer) || void 0 === jU || jU.setSpeed(UU), this.emit()
      }
      setSkipInactive(UU) {
        this.skipInactive = UU, this.emit()
      }
      goToChapter(UU) {
        const jU = this.clock.timeMs(),
          eU = 1 === UU ? this.chapters.find((UU => UU.startMs > jU + 500)) : this.chapters.findLast((UU => UU.startMs < jU - 2e3));
        void 0 !== eU && this.seekToTime(eU.startMs)
      }
      destroy() {
        var UU;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (UU = this.domLayer) || void 0 === UU || UU.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(UU) {
        return this.annotations.isHiddenAt(UU) ? "tabHidden" : this.videoLayer.failedAt(UU) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(UU) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var UU;
        if (!this.clock.playing) return;
        const jU = this.clock.timeMs(),
          eU = this.timeline.nextPlayableTime(jU);
        if (null === eU) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const nU = this.skipInactive ? this.annotations.inactiveRanges.find((UU => eU >= UU.startMs && eU < UU.endMs - 500)) : void 0,
          FU = null !== (UU = null === nU || void 0 === nU ? void 0 : nU.endMs) && void 0 !== UU ? UU : eU;
        FU !== jU && this.seekToTime(FU)
      }
      seekToTime(UU) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, UU))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var UU;
        null === (UU = this.domLayer) || void 0 === UU || UU.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(UU) {
        this.lastState = UU;
        for (const jU of this.listeners) jU(UU)
      }
    }
    const Je = 2500,
      We = 5;

    function ae(UU) {
      let {
        label: jU,
        held: eU,
        wide: nU = !1
      } = UU;
      return (0, aU.jsx)("span", {
        className: `brv-key${eU?" brv-key-held":""}${nU?" brv-key-wide":""}`,
        children: jU
      })
    }
    const ze = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function fe(UU) {
      const [jU, eU] = (0, nU.useState)({
        bits: 0,
        presses: []
      });
      return (0, nU.useEffect)((() => {
        let jU = 0,
          nU = "";
        const FU = () => {
          jU = requestAnimationFrame(FU);
          const OU = UU.timeline.toTime(UU.getPositionMs()),
            {
              actions: pU,
              keys: KU
            } = UU.input,
            AU = function(UU, jU) {
              const eU = wU(UU, jU);
              return eU < 0 ? 0 : UU[eU].bits
            }(pU, OU),
            lU = function(UU, jU, eU, nU) {
              const FU = Math.floor(jU / eU) * eU,
                OU = new Map;
              for (let pU = wU(UU, FU + eU); pU >= 0 && UU[pU].atMs >= FU; pU--) {
                const jU = UU[pU];
                if (!jU.down || !jU.inPlay || jU.atMs === FU + eU) continue;
                const nU = {
                    code: jU.code,
                    unbound: TU(jU)
                  },
                  KU = qU(nU),
                  wU = OU.get(KU);
                void 0 === wU ? OU.set(KU, {
                  key: nU,
                  presses: 1
                }) : wU.presses++
              }
              return [...OU].sort(((UU, jU) => uU([UU[0], UU[1].presses], [jU[0], jU[1].presses]))).slice(0, nU).map((UU => {
                let [, {
                  key: jU
                }] = UU;
                return jU
              }))
            }(KU, OU, Je, We),
            JU = `${AU};${lU.map((UU=>qU(UU))).join(",")}`;
          JU !== nU && (nU = JU, eU({
            bits: AU,
            presses: lU
          }))
        };
        return FU(), () => {
          cancelAnimationFrame(jU)
        }
      }), [UU]), jU
    }

    function te(UU) {
      let {
        controller: jU,
        labels: eU
      } = UU;
      const {
        bits: nU,
        presses: FU
      } = fe(jU), OU = UU => function(UU, jU) {
        return 0 !== (UU & 1 << pU.indexOf(jU))
      }(nU, UU);
      return (0, aU.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, aU.jsx)("div", {
          className: "brv-input-slot",
          children: FU.map((UU => {
            const jU = lU(UU.code);
            return (0, aU.jsx)("span", {
              className: UU.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: UU.unbound ? eU.unboundKey(jU) : jU
            }, qU(UU))
          }))
        }), (0, aU.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, aU.jsxs)("div", {
            className: "brv-keys",
            children: [(0, aU.jsx)("div", {
              className: "brv-keys-row",
              children: (0, aU.jsx)(ae, {
                label: "W",
                held: OU("forward")
              })
            }), (0, aU.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, aU.jsx)(ae, {
                label: "A",
                held: OU("left")
              }), (0, aU.jsx)(ae, {
                label: "S",
                held: OU("backward")
              }), (0, aU.jsx)(ae, {
                label: "D",
                held: OU("right")
              })]
            }), (0, aU.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, aU.jsx)(ae, {
                label: "Shift",
                held: OU("sprint")
              }), (0, aU.jsx)(ae, {
                label: "Ctrl",
                held: OU("crouch")
              }), (0, aU.jsx)(ae, {
                label: "Space",
                held: OU("jump"),
                wide: !0
              })]
            })]
          }), (0, aU.jsx)("div", {
            className: "brv-mouse",
            children: ze.map((UU => {
              let {
                action: jU,
                className: eU
              } = UU;
              return (0, aU.jsx)("span", {
                className: `${eU}${OU(jU)?" brv-key-held":""}`
              }, jU)
            }))
          })]
        })]
      })
    }
    const He = {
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
      fps: UU => `${UU} FPS`,
      keys: "Keys",
      unboundKey: UU => `${UU} does nothing here`,
      unboundKeys: UU => `${UU} did nothing`
    };

    function De(UU) {
      let {
        path: jU
      } = UU;
      return (0, aU.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, aU.jsx)("path", {
          d: jU
        })
      })
    }
    const Re = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function Le(UU) {
      let {
        label: jU,
        onClick: eU,
        children: nU
      } = UU;
      return (0, aU.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: jU,
        "aria-label": jU,
        onClick: eU,
        children: nU
      })
    }

    function Se(UU) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === UU ? document.exitFullscreen() : UU.requestFullscreen()).catch((UU => {
        console.warn("Couldn't toggle fullscreen.", UU)
      }))
    }

    function ce(UU) {
      let {
        data: jU,
        className: eU,
        autoPlay: FU = !1,
        options: OU,
        labels: pU = He,
        onController: KU
      } = UU;
      const TU = (0, nU.useRef)(null),
        wU = (0, nU.useRef)(null),
        qU = (0, nU.useRef)(OU);
      qU.current = OU;
      const uU = (0, nU.useRef)(FU);
      uU.current = FU;
      const AU = (0, nU.useRef)(KU);
      AU.current = KU;
      const [lU, JU] = (0, nU.useState)(null), [WU, zU] = (0, nU.useState)(null), [tU, HU] = (0, nU.useState)(!0), DU = () => {
        HU((UU => !UU))
      };
      (0, nU.useEffect)((() => {
        var UU;
        ! function(UU) {
          if (null !== UU.getElementById(sj)) return;
          const jU = UU.createElement("style");
          jU.id = sj, jU.textContent = Mj, UU.head.appendChild(jU)
        }(document);
        const eU = new le(TU.current, jU, qU.current),
          nU = eU.subscribe(zU);
        return JU(eU), null === (UU = AU.current) || void 0 === UU || UU.call(AU, eU), uU.current && eU.play(), wU.current.focus({
          preventScroll: !0
        }), () => {
          var UU;
          nU(), eU.destroy(), null === (UU = AU.current) || void 0 === UU || UU.call(AU, null)
        }
      }), [jU]);
      const LU = null !== lU && lU.input.inputRecorded,
        SU = null === lU || null === WU ? void 0 : lU.chapters.findLast((UU => lU.timeline.toPosition(UU.startMs) <= WU.positionMs));
      return (0, aU.jsxs)("div", {
        ref: wU,
        className: void 0 === eU ? "brv-player" : `brv-player ${eU}`,
        tabIndex: 0,
        onKeyDown: UU => {
          if (UU.target instanceof HTMLSelectElement) return;
          if (" " === UU.key && UU.target !== UU.currentTarget && UU.target instanceof HTMLButtonElement) return;
          const jU = function(UU) {
            let {
              key: jU,
              shiftKey: eU,
              ctrlKey: nU,
              metaKey: FU,
              altKey: OU
            } = UU;
            if (nU || FU || OU) return null;
            const pU = Number(jU) - 1;
            if (/^[1-9]$/.test(jU) && pU < rU.length) return {
              type: "setSpeed",
              speed: rU[pU]
            };
            switch (jU.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: eU ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: eU ? 1e3 : 5e3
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
                  type: "chapter", direction: eU ? -1 : 1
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
          }(UU);
          null !== jU && null !== lU && null !== WU && (UU.preventDefault(), function(UU, jU, eU, nU) {
            switch (jU.type) {
              case "togglePlay":
                UU.togglePlay();
                break;
              case "seekBy":
                UU.seekBy(jU.deltaMs);
                break;
              case "stepFrame":
                UU.stepFrame(jU.direction);
                break;
              case "setSpeed":
                UU.setSpeed(jU.speed);
                break;
              case "chapter":
                UU.goToChapter(jU.direction);
                break;
              case "toggleSkipInactive":
                UU.setSkipInactive(!eU.skipInactive);
                break;
              case "toggleFullscreen":
                Se(nU.root);
                break;
              case "toggleKeys":
                nU.toggleKeys()
            }
          }(lU, jU, WU, {
            root: UU.currentTarget,
            toggleKeys: DU
          }))
        },
        children: [(0, aU.jsxs)("div", {
          ref: TU,
          className: "brv-viewport",
          onClick: () => {
            null === lU || void 0 === lU || lU.togglePlay()
          },
          children: [null !== WU && null !== WU.notice && (0, aU.jsx)("div", {
            className: "brv-overlay",
            children: pU[WU.notice]
          }), null !== lU && tU && LU && (0, aU.jsx)(te, {
            controller: lU,
            labels: pU
          })]
        }), null !== lU && null !== WU && (0, aU.jsxs)(aU.Fragment, {
          children: [(0, aU.jsx)(RU, {
            controller: lU,
            frames: lU.frames,
            input: lU.input,
            markers: lU.markers,
            inactiveRanges: lU.inactiveRanges,
            videoGaps: lU.videoGaps,
            labels: pU
          }), lU.chapters.length > 1 && (0, aU.jsx)("div", {
            className: "brv-chapters",
            children: lU.chapters.map((UU => (0, aU.jsxs)("button", {
              type: "button",
              className: UU === SU ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                lU.seekToPosition(lU.timeline.toPosition(UU.startMs))
              },
              children: [UU.label, " \xb7 ", fU(UU.endMs - UU.startMs)]
            }, UU.startMs)))
          }), (0, aU.jsxs)("div", {
            className: "brv-controls",
            children: [(0, aU.jsx)(Le, {
              label: WU.playing ? pU.pause : pU.play,
              onClick: () => {
                lU.togglePlay()
              },
              children: (0, aU.jsx)(De, {
                path: WU.playing ? Re.pause : Re.play
              })
            }), (0, aU.jsxs)("span", {
              className: "brv-time",
              children: [fU(WU.positionMs), " / ", fU(WU.durationMs)]
            }), (0, aU.jsx)("select", {
              className: "brv-speed",
              value: WU.speed,
              title: `${pU.speed} (1-${rU.length})`,
              "aria-label": pU.speed,
              onChange: UU => {
                lU.setSpeed(Number(UU.target.value))
              },
              children: rU.map((UU => (0, aU.jsxs)("option", {
                value: UU,
                children: [UU, "x"]
              }, UU)))
            }), (0, aU.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": WU.skipInactive,
              title: `${pU.skipInactive} (S)`,
              onClick: () => {
                lU.setSkipInactive(!WU.skipInactive)
              },
              children: [(0, aU.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), pU.skipInactive]
            }), LU && (0, aU.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": tU,
              title: `${pU.keys} (I)`,
              onClick: DU,
              children: [(0, aU.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), pU.keys]
            }), document.fullscreenEnabled && (0, aU.jsx)(Le, {
              label: pU.fullscreen,
              onClick: () => {
                Se(wU.current)
              },
              children: (0, aU.jsx)(De, {
                path: Re.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var Ne = eU(8254);
    const Xe = ["bloxd.io", window.location.hostname];

    function oe(UU) {
      let {
        gameAnalyticsId: jU,
        recordingId: eU,
        userContext: FU,
        autoPlay: OU
      } = UU;
      const {
        t: pU
      } = (0, SU.P)(), [KU, TU] = (0, nU.useState)({
        status: "loading"
      }), [wU, qU] = (0, nU.useState)(0), uU = (0, nU.useMemo)((() => function(UU) {
        return {
          play: UU("studio:replayPlay"),
          pause: UU("studio:replayPause"),
          speed: UU("studio:replaySpeed"),
          skipInactive: UU("studio:replaySkipIdle"),
          fullscreen: UU("studio:replayFullscreen"),
          tabHidden: UU("studio:replayTabHidden"),
          videoFailed: UU("studio:replayVideoFailed"),
          nothingToShow: UU("studio:replayNothingToShow"),
          videoGap: UU("studio:replayVideoGap"),
          error: UU("general:error"),
          graphicsCrash: UU("studio:replayMarkerGraphicsCrash"),
          death: UU("studio:replayMarkerDeath"),
          fps: jU => UU("studio:replayFps", {
            fps: jU
          }),
          keys: UU("studio:replayKeys"),
          unboundKey: jU => UU("studio:replayUnboundKey", {
            key: jU
          }),
          unboundKeys: jU => UU("studio:replayUnboundKeys", {
            keys: jU
          })
        }
      }(pU)), [pU]), AU = (0, nU.useMemo)((() => ({
        resourceHosts: Xe,
        loadTelemetryChunk: EU.B,
        refreshUrls: async () => (0, EU.u)(await Ne.d.getReplay(FU, jU, eU)),
        segmentUrls: {
          load: async UU => (await Ne.d.getReplaySegmentUrls(FU, jU, eU, UU, [])).videoSegments,
          maxSequences: ZU.e
        },
        telemetryUrls: {
          load: async UU => (await Ne.d.getReplaySegmentUrls(FU, jU, eU, [], UU)).telemetrySegments,
          maxSequences: ZU.j
        }
      })), [jU, eU]);
      return (0, nU.useEffect)((() => {
        let UU = !1;
        return TU({
          status: "loading"
        }), (0, EU.C)({
          getReplay: () => Ne.d.getReplay(FU, jU, eU),
          loadDomEvents: EU.A,
          onPreparing: () => {
            TU({
              status: "preparing"
            })
          },
          wait: UU => new Promise((jU => {
            setTimeout(jU, UU)
          })),
          isCancelled: () => UU
        }).then((jU => {
          if (!UU && null !== jU) {
            const UU = (0, EU.w)(jU.replay, jU.domEvents, (UU => pU("studio:replayVisit", {
              number: UU
            })));
            TU({
              status: "loaded",
              value: UU
            })
          }
        })).catch((jU => {
          console.error("Failed to load studio replay", jU), UU || TU({
            status: "error",
            message: (0, EU.o)(jU, pU("studio:replayLoadFailed"))
          })
        })), () => {
          UU = !0
        }
      }), [jU, eU, wU]), "loading" === KU.status ? (0, aU.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, aU.jsx)(NU.e, {})
      }) : "preparing" === KU.status ? (0, aU.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, aU.jsx)(NU.e, {}), pU("studio:replayPreparing")]
      }) : "error" === KU.status ? (0, aU.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [KU.message, (0, aU.jsx)(XU.Z, {
          onClick: () => {
            qU((UU => UU + 1))
          },
          children: pU("general:tryAgain")
        })]
      }) : (0, aU.jsx)(ce, {
        className: "StudioReplayPlayer",
        data: KU.value,
        labels: uU,
        options: AU,
        autoPlay: OU || wU > 0
      })
    }

    function Ee(UU) {
      let {
        onPlay: jU
      } = UU;
      const {
        t: eU
      } = (0, SU.P)();
      return (0, aU.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": eU("general:play"),
        onClick: jU,
        children: (0, aU.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, aU.jsx)(oU.c, {
            name: "play"
          })
        })
      })
    }
    var Be = eU(1621);
    const Ze = EU.O.replay,
      re = EU.O.filters,
      Ye = EU.O.endedAt,
      Ie = {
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
      Ge = {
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

    function he(UU) {
      let {
        item: jU,
        selected: eU,
        onSelect: nU
      } = UU;
      const {
        t: FU
      } = (0, SU.P)(), pU = (0, EU.s)(jU);
      return (0, aU.jsxs)("button", {
        type: "button",
        className: OU()("StudioReplayListItem", {
          StudioReplayListItemSelected: eU
        }),
        onClick: nU,
        children: [(0, aU.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, aU.jsx)("span", {
            children: (0, EU.l)(jU.startedAtMs)
          }), (0, aU.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: fU(jU.inGameDurationMs)
          })]
        }), pU.length > 0 && (0, aU.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: pU.map((UU => (0, aU.jsx)("span", {
            className: OU()("StudioReplayTag", `StudioReplayTag-${UU}`),
            children: FU(Ge[UU])
          }, UU)))
        })]
      })
    }

    function Ve(UU) {
      let {
        gameAnalyticsId: jU,
        userContext: eU,
        availability: nU
      } = UU;
      const {
        t: FU
      } = (0, SU.P)();
      return "on" === nU ? (0, aU.jsx)(ye, {
        gameAnalyticsId: jU,
        userContext: eU
      }) : "failed" === nU ? (0, aU.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, aU.jsx)(oU.c, {
          name: "face-dizzy"
        }), FU("studio:replaysStartFailed"), (0, aU.jsx)(XU.Z, {
          onClick: () => {
            LU.b.startNow()
          },
          children: FU("general:tryAgain")
        })]
      }) : (0, aU.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, aU.jsx)(NU.e, {})
      })
    }

    function ye(UU) {
      var jU, eU;
      let {
        gameAnalyticsId: FU,
        userContext: pU
      } = UU;
      const {
        t: KU
      } = (0, SU.P)(), TU = function(UU, jU) {
        const {
          t: eU
        } = (0, SU.P)(), [FU, OU] = (0, nU.useState)({
          status: "loading"
        });
        return (0, nU.useEffect)((() => {
          let nU = !1;
          return OU({
            status: "loading"
          }), Ne.d.listReplays(jU, UU).then((UU => {
            nU || OU({
              status: "loaded",
              value: UU
            })
          })).catch((UU => {
            console.error("Failed to list studio replays", UU), nU || OU({
              status: "error",
              message: (0, EU.o)(UU, eU("studio:replaysLoadFailed"))
            })
          })), () => {
            nU = !0
          }
        }), [UU]), FU
      }(FU, pU), [wU, qU] = (0, cU.r)(), uU = (0, EU.J)(wU.get(re)), AU = (0, EU.G)(wU.get(Ye)), lU = wU.get(Ze), JU = "loaded" === TU.status ? (0, EU.c)(TU.value.recordings, uU, AU) : [], WU = "loaded" === TU.status ? (0, EU.S)(TU.value.recordings, JU, lU) : [], zU = null !== (jU = null !== lU && void 0 !== lU ? lU : null === (eU = WU[0]) || void 0 === eU ? void 0 : eU.recordingId) && void 0 !== jU ? jU : null, [fU, tU] = (0, nU.useState)(lU), [HU, DU] = (0, nU.useState)(!1), RU = (0, nU.useRef)(null), LU = (0, nU.useRef)(null !== lU), ZU = (0, nU.useRef)(null);

      function rU(UU) {
        UU === fU && UU === zU || (ZU.current = null, LU.current = !0, DU(!0), tU(UU), qU((jU => {
          (0, cU.j)(jU, Ze, UU)
        }), {
          push: !0
        }))
      }

      function YU(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        zU !== fU && (ZU.current = zU), qU((eU => {
          (0, cU.j)(eU, Ze, zU), (0, cU.j)(eU, re, (0, EU.h)(UU)), jU && (0, cU.j)(eU, Ye, null)
        }))
      }
      if ((0, nU.useEffect)((() => {
          null !== lU && lU !== ZU.current && tU(lU)
        }), [lU]), (0, nU.useEffect)((() => {
          LU.current && null !== RU.current && (LU.current = !1, RU.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [fU, TU.status]), "loading" === TU.status) return (0, aU.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, aU.jsx)(NU.e, {})
      });
      if ("error" === TU.status) return (0, aU.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, aU.jsx)(oU.c, {
          name: "face-dizzy"
        }), TU.message]
      });
      const {
        recordings: IU,
        dailyQuota: GU
      } = TU.value;
      if (0 === IU.length) return (0, aU.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, aU.jsx)(oU.c, {
          name: "video"
        }), KU(0 === GU ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const hU = EU.N.filter((UU => IU.some((jU => (0, EU.E)(jU, UU))))),
        VU = zU !== fU;
      return (0, aU.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, aU.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== AU && (0, aU.jsxs)(XU.Z, {
            active: !0,
            onClick: () => {
              YU(uU, !0)
            },
            children: [KU("studio:replaysFilterEndedAt", {
              minutes: (0, BU.D)(AU.minute, AU.orLonger ? AU.minute : 1 / 0)
            }), (0, aU.jsx)(oU.c, {
              name: "xmark"
            })]
          }), hU.map((UU => (0, aU.jsx)(XU.Z, {
            active: uU.includes(UU),
            onClick: () => {
              ! function(UU) {
                YU(uU.includes(UU) ? uU.filter((jU => jU !== UU)) : [...uU, UU])
              }(UU)
            },
            children: KU(Ie[UU])
          }, UU))), GU > 0 && (0, aU.jsx)("span", {
            className: "StudioReplaysQuota",
            children: KU("studio:replaysQuota", {
              count: GU
            })
          })]
        }), (0, aU.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, aU.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === JU.length && (0, aU.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [KU("studio:replaysNoMatch"), (0, aU.jsx)(XU.Z, {
                onClick: () => {
                  YU([], !0)
                },
                children: KU("studio:replaysClearFilters")
              })]
            }), WU.map((UU => (0, aU.jsx)(he, {
              item: UU,
              selected: UU.recordingId === zU,
              onSelect: () => {
                rU(UU.recordingId)
              }
            }, UU.recordingId)))]
          }), null !== zU && (0, aU.jsxs)(Be.c, {
            level: 2,
            surface: "page",
            ref: RU,
            className: OU()("StudioReplayViewer", {
              StudioReplayViewerWaiting: VU
            }),
            children: [!VU && (0, aU.jsx)(oe, {
              gameAnalyticsId: FU,
              recordingId: zU,
              userContext: pU,
              autoPlay: HU
            }, zU), VU && (0, aU.jsx)(Ee, {
              onPlay: () => {
                rU(zU)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);