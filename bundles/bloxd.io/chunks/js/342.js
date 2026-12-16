export const id = 342;
export const ids = [342];
export const modules = {
  44102: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => Si
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI);
    const EI = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      gI = 3e3;

    function wI(II) {
      return II.down && II.inPlay && !II.bound
    }

    function MI(II, JI) {
      let iI = 0,
        pI = II.length;
      for (; iI < pI;) {
        const rI = iI + pI >> 1;
        II[rI].atMs <= JI ? iI = rI + 1 : pI = rI
      }
      return iI - 1
    }

    function uI(II) {
      let {
        code: JI,
        unbound: iI
      } = II;
      return `${JI}:${iI}`
    }

    function xI(II, JI) {
      return JI[1] - II[1] || (II[0] < JI[0] ? -1 : 1)
    }
    const kI = {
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

    function eI(II) {
      var JI;
      const iI = kI[II];
      if (void 0 !== iI) return iI;
      const pI = null !== (JI = /^(?:Key|Digit)(.)$/.exec(II)) && void 0 !== JI ? JI : /^Numpad(.+)$/.exec(II);
      return null !== pI ? II.startsWith("Numpad") ? `Num ${pI[1]}` : pI[1] : II
    }
    const PI = 250,
      DI = 60;
    var LI = iI(1453);
    const XI = 6;

    function HI(II) {
      const JI = Math.max(0, Math.floor(II / 1e3)),
        iI = Math.floor(JI / 3600),
        pI = Math.floor(JI % 3600 / 60),
        rI = String(JI % 60).padStart(2, "0");
      return iI > 0 ? `${iI}:${String(pI).padStart(2,"0")}:${rI}` : `${pI}:${rI}`
    }

    function qI(II, JI) {
      return getComputedStyle(II).getPropertyValue(JI).trim()
    }

    function hI(II, JI) {
      switch (II.kind) {
        case "note":
          return II.label;
        case "hidden":
          return JI.tabHidden;
        default:
          return JI[II.kind]
      }
    }

    function ZI(II) {
      let {
        draw: JI,
        className: iI
      } = II;
      const rI = (0, pI.useRef)(null);
      return (0, pI.useEffect)((() => {
        const II = rI.current,
          iI = II.getContext("2d");
        if (null === JI || null === iI) return;
        const {
          clientWidth: pI,
          clientHeight: mI
        } = II, EI = window.devicePixelRatio;
        II.width = Math.round(pI * EI), II.height = Math.round(mI * EI), iI.setTransform(EI, 0, 0, EI, 0, 0), JI(iI, pI, mI, II)
      }), [JI]), (0, LI.jsx)("canvas", {
        ref: rI,
        className: iI
      })
    }

    function KI(II) {
      let {
        controller: JI,
        frames: iI,
        input: rI,
        markers: mI,
        inactiveRanges: EI,
        videoGaps: MI,
        labels: uI
      } = II;
      const {
        timeline: kI
      } = JI, KI = (0, pI.useRef)(null), [yI, cI] = (0, pI.useState)(0), [nI, CI] = (0, pI.useState)(null), FI = (0, pI.useRef)(null), NI = Math.max(1, kI.durationMs);
      ! function(II, JI, iI) {
        (0, pI.useEffect)((() => {
          let pI = 0,
            rI = NaN;
          const mI = () => {
            var EI;
            pI = requestAnimationFrame(mI);
            const gI = (null !== (EI = JI.current) && void 0 !== EI ? EI : II.getPositionMs()) / Math.max(1, II.timeline.durationMs) * 100;
            gI !== rI && (rI = gI, iI.current.style.setProperty("--brv-position", `${gI}%`))
          };
          return mI(), () => {
            cancelAnimationFrame(pI)
          }
        }), [II])
      }(JI, FI, KI), (0, pI.useEffect)((() => {
        const II = KI.current,
          JI = new ResizeObserver((() => {
            cI(II.clientWidth)
          }));
        return JI.observe(II), () => {
          JI.disconnect()
        }
      }), []);
      const AI = (0, pI.useMemo)((() => 0 === yI ? null : function(II, JI, iI) {
          const pI = Math.max(1, Math.min(iI, Math.floor(JI.durationMs / PI))),
            rI = JI.durationMs / pI,
            mI = new Array(pI).fill(0);
          for (const EI of II) JI.contains(EI.atMs) && mI[Math.min(pI - 1, Math.floor(JI.toPosition(EI.atMs) / rI))]++;
          return {
            bucketMs: rI,
            fps: mI.map((II => 0 === II ? null : 1e3 * II / rI))
          }
        }(iI, kI, Math.round(yI))), [iI, kI, yI]),
        VI = JI.lowFps,
        bI = (0, pI.useMemo)((() => null === AI ? null : (II, JI, iI, pI) => {
          ! function(II, JI, iI, pI, rI, mI) {
            II.clearRect(0, 0, iI, pI);
            const EI = iI / JI.fps.length;
            JI.fps.forEach(((JI, iI) => {
              if (null === JI) return;
              const gI = Math.max(1, Math.min(JI, DI) / DI * pI);
              II.fillStyle = JI < rI ? mI.lowFps : mI.fps, II.fillRect(iI * EI, pI - gI, Math.max(1, EI), gI)
            }))
          }(II, AI, JI, iI, VI, {
            fps: qI(pI, "--brv-fps"),
            lowFps: qI(pI, "--brv-low-fps")
          })
        }), [AI, VI]),
        WI = (0, pI.useMemo)((() => {
          if (0 === yI || !rI.inputRecorded) return null;
          const II = function(II, JI, iI) {
            const pI = Math.max(1, JI.durationMs) / iI,
              rI = new Array(iI).fill(0),
              mI = new Array(iI).fill(0);
            for (const EI of II) {
              if (!EI.down || !JI.contains(EI.atMs)) continue;
              const II = Math.min(iI - 1, Math.floor(JI.toPosition(EI.atMs) / pI));
              rI[II]++, wI(EI) && mI[II]++
            }
            return {
              presses: rI,
              unbound: mI
            }
          }(rI.keys, kI, Math.max(1, Math.round(yI)));
          return (JI, iI, pI, rI) => {
            ! function(II, JI, iI, pI, rI) {
              II.clearRect(0, 0, iI, pI);
              const mI = iI / JI.presses.length;
              JI.presses.forEach(((iI, EI) => {
                if (0 === iI) return;
                const gI = JI.unbound[EI] > 0;
                II.globalAlpha = gI ? 1 : Math.min(1, .35 + .15 * iI), II.fillStyle = gI ? rI.unbound : rI.presses, II.fillRect(EI * mI, 0, Math.max(gI ? 2 : 1, mI), pI)
              })), II.globalAlpha = 1
            }(JI, II, iI, pI, {
              presses: qI(rI, "--brv-key-press"),
              unbound: qI(rI, "--brv-key-unbound")
            })
          }
        }), [rI, kI, yI]),
        GI = (0, pI.useMemo)((() => function(II) {
          const JI = [];
          for (const pI of II) {
            var iI;
            if (!wI(pI)) continue;
            let II = JI.at(-1);
            (void 0 === II || pI.atMs - II.endMs > gI) && (II = {
              startMs: pI.atMs,
              endMs: pI.atMs,
              counts: new Map
            }, JI.push(II)), II.endMs = pI.atMs, II.counts.set(pI.code, (null !== (iI = II.counts.get(pI.code)) && void 0 !== iI ? iI : 0) + 1)
          }
          return JI.map((II => {
            let {
              startMs: JI,
              endMs: iI,
              counts: pI
            } = II;
            return {
              startMs: JI,
              endMs: iI,
              keys: [...pI].sort(xI)
            }
          }))
        }(rI.keys.filter((II => kI.contains(II.atMs))))), [rI.keys, kI]),
        jI = II => kI.toPosition(II) / NI * 100,
        oI = II => jI(II) / 100 * yI,
        fI = II => {
          const JI = KI.current.getBoundingClientRect();
          return {
            px: II - JI.left,
            positionMs: Math.max(0, Math.min(JI.width, II - JI.left)) / JI.width * NI
          }
        },
        sI = null === nI || 0 === yI ? null : {
          px: nI,
          positionMs: Math.max(0, Math.min(yI, nI)) / yI * NI
        },
        tI = null === sI || null === AI ? null : function(II, JI) {
          const iI = Math.max(0, Math.min(II.fps.length - 1, Math.floor(JI / II.bucketMs))),
            pI = II.fps[iI];
          return null === pI ? null : Math.round(pI)
        }(AI, sI.positionMs),
        SI = null !== sI && MI.some((II => sI.px >= oI(II.startMs) && sI.px < oI(II.endMs))),
        TI = null === sI ? void 0 : mI.find((II => {
          var JI;
          return sI.px >= oI(II.atMs) - XI && sI.px <= oI(null !== (JI = II.endMs) && void 0 !== JI ? JI : II.atMs) + XI
        })),
        dI = null === sI ? void 0 : GI.find((II => sI.px >= oI(II.startMs) - XI && sI.px <= oI(II.endMs) + XI));
      return (0, LI.jsxs)("div", {
        ref: KI,
        className: rI.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: II => {
          II.currentTarget.setPointerCapture(II.pointerId);
          const JI = fI(II.clientX);
          CI(JI.px), FI.current = JI.positionMs
        },
        onPointerMove: II => {
          const JI = fI(II.clientX);
          CI(JI.px), null !== FI.current && (FI.current = JI.positionMs)
        },
        onPointerUp: II => {
          null !== FI.current && (JI.seekToPosition(fI(II.clientX).positionMs), FI.current = null)
        },
        onPointerCancel: () => {
          FI.current = null, CI(null)
        },
        onPointerLeave: () => {
          CI(null)
        },
        children: [(0, LI.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, LI.jsx)(ZI, {
            draw: bI,
            className: "brv-seekbar-canvas"
          }), EI.map((II => {
            const JI = jI(II.startMs);
            return (0, LI.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${JI}%`,
                width: jI(II.endMs) - JI + "%"
              }
            }, II.startMs)
          })), MI.map((II => {
            const JI = jI(II.startMs);
            return (0, LI.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${JI}%`,
                width: jI(II.endMs) - JI + "%"
              }
            }, II.startMs)
          })), (0, LI.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== sI && (0, LI.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: sI.px
            }
          })]
        }), rI.inputRecorded && (0, LI.jsx)(ZI, {
          draw: WI,
          className: "brv-seekbar-input"
        }), (0, LI.jsx)("div", {
          className: "brv-seekbar-markers",
          children: mI.map(((II, JI) => {
            var iI;
            const pI = jI(II.atMs),
              rI = void 0 !== II.endMs;
            return (0, LI.jsx)("div", {
              className: `brv-marker brv-marker-${II.kind}${rI?" brv-marker-range":""}`,
              style: {
                left: `${pI}%`,
                width: rI ? jI(null !== (iI = II.endMs) && void 0 !== iI ? iI : II.atMs) - pI + "%" : void 0
              }
            }, JI)
          }))
        }), (0, LI.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== sI && (0, LI.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: sI.px
          },
          children: [HI(sI.positionMs), null !== tI && ` \xb7 ${uI.fps(tI)}`, void 0 !== TI && ` \xb7 ${hI(TI,uI)}`, SI && ` \xb7 ${uI.videoGap}`, void 0 !== dI && ` \xb7 ${uI.unboundKeys((aI=dI.keys,aI.map((II=>{let[JI,iI]=II;return iI>1?`${eI(JI)} \xd7${iI}`:eI(JI)})).join(", ")))}`]
        })]
      });
      var aI
    }
    var yI = iI(7332),
      cI = iI(1566),
      nI = iI(7121),
      CI = iI(2021),
      FI = iI(2008),
      NI = iI(1908),
      AI = iI(9694),
      VI = iI(8113),
      bI = iI(8110);
    const WI = [.5, 1, 2, 4, 8, 16];
    var GI = iI(44106);

    function jI(II) {
      const JI = II.filter((II => II.endMs > II.startMs)).sort(((II, JI) => II.startMs - JI.startMs)),
        iI = [];
      for (const pI of JI) {
        const II = iI.at(-1);
        void 0 !== II && pI.startMs <= II.endMs ? II.endMs = Math.max(II.endMs, pI.endMs) : iI.push({
          ...pI
        })
      }
      return iI
    }
    class oI {
      constructor(II) {
        this.Lk = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.Lk = jI(II), this.positionStarts = [];
        let JI = 0;
        for (const iI of this.Lk) this.positionStarts.push(JI), JI += iI.endMs - iI.startMs;
        this.durationMs = JI
      }
      get startMs() {
        var II, JI;
        return null !== (II = null === (JI = this.Lk[0]) || void 0 === JI ? void 0 : JI.startMs) && void 0 !== II ? II : 0
      }
      get endMs() {
        var II, JI;
        return null !== (II = null === (JI = this.Lk.at(-1)) || void 0 === JI ? void 0 : JI.endMs) && void 0 !== II ? II : 0
      }
      toPosition(II) {
        for (let JI = 0; JI < this.Lk.length; JI++) {
          const iI = this.Lk[JI];
          if (II < iI.endMs) return this.positionStarts[JI] + Math.max(0, II - iI.startMs)
        }
        return this.durationMs
      }
      toTime(II) {
        const JI = Math.max(0, Math.min(this.durationMs, II));
        for (let iI = this.Lk.length - 1; iI >= 0; iI--)
          if (JI >= this.positionStarts[iI]) return this.Lk[iI].startMs + (JI - this.positionStarts[iI]);
        return this.startMs
      }
      contains(II) {
        return this.Lk.some((JI => II >= JI.startMs && II < JI.endMs))
      }
      nextPlayableTime(II) {
        for (const JI of this.Lk) {
          if (II < JI.startMs) return JI.startMs;
          if (II < JI.endMs) return II
        }
        return null
      }
    }

    function fI(II) {
      return [...II].sort(((II, JI) => II.startMs - JI.startMs))
    }

    function sI(II, JI) {
      let iI = 1 / 0,
        pI = -1 / 0;
      const rI = II => {
        iI = Math.min(iI, II), pI = Math.max(pI, II)
      };
      for (const mI of [...II.videoSegments, ...II.telemetryChunks]) rI(mI.startMs), rI(mI.endMs);
      for (const mI of II.domEvents) rI(JI.toEpoch(mI.timestamp));
      return iI < pI ? {
        startMs: iI,
        endMs: pI
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class tI {
      constructor(II, JI) {
        this.wallNowMs = JI, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = II, this.anchorWallMs = JI()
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
      timeAtWall(II) {
        return this.playingState ? this.anchorTimeMs + (II - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(II) {
        this.anchorTimeMs = II, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(II) {
        this.reanchor(), this.speedState = II
      }
      reanchor() {
        const II = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(II), this.anchorWallMs = II
      }
    }
    const SI = "bloxd-clock";
    class TI {
      constructor(II) {
        this.samples = void 0, this.samples = [];
        for (const iI of II) {
          var JI;
          const II = iI.data;
          iI.type === GI.d.Custom && (null === II || void 0 === II ? void 0 : II.tag) === SI && "number" === typeof(null === (JI = II.payload) || void 0 === JI ? void 0 : JI.epochMs) && this.samples.push({
            domMs: iI.timestamp,
            offsetMs: II.payload.epochMs - iI.timestamp
          })
        }
        this.samples.sort(((II, JI) => II.domMs - JI.domMs))
      }
      toEpoch(II) {
        return II + this.offsetAtDom(II)
      }
      toDom(II) {
        return II - this.offsetAtDom(II)
      }
      offsetAtDom(II) {
        var JI, iI;
        let pI = 0,
          rI = this.samples.length - 1;
        for (; pI < rI;) {
          const JI = Math.ceil((pI + rI) / 2);
          this.samples[JI].domMs <= II ? pI = JI : rI = JI - 1
        }
        return null !== (JI = null === (iI = this.samples[pI]) || void 0 === iI ? void 0 : iI.offsetMs) && void 0 !== JI ? JI : 0
      }
    }
    const dI = new Set([GI.h.MouseMove, GI.h.MouseInteraction, GI.h.Scroll, GI.h.Input, GI.h.TouchMove, GI.h.Drag]),
      aI = "bloxd-active",
      OI = "player_death",
      YI = "error",
      RI = {
        $exception: "error",
        [YI]: "error",
        death: "death",
        [OI]: "death"
      };

    function QI(II, JI, iI) {
      return function(II, JI) {
        const iI = [];
        for (const pI of II) {
          let II = pI.startMs;
          for (const rI of JI) rI.endMs <= II || rI.startMs >= pI.endMs || (rI.startMs > II && iI.push({
            startMs: II,
            endMs: rI.startMs
          }), II = Math.max(II, rI.endMs));
          II < pI.endMs && iI.push({
            startMs: II,
            endMs: pI.endMs
          })
        }
        return iI
      }(function(II) {
        const JI = [];
        for (const iI of II) {
          const II = JI.at(-1);
          void 0 !== II && iI.atMs - II.endMs <= 5e3 ? II.endMs = iI.atMs : JI.push({
            startMs: iI.atMs,
            endMs: iI.atMs
          })
        }
        return JI
      }(II), jI([...JI, ...iI])).filter((II => II.endMs - II.startMs >= 1e3))
    }

    function UI(II) {
      var JI, iI, pI;
      return II.type === GI.d.IncrementalSnapshot ? dI.has(null !== (iI = null === (pI = II.data) || void 0 === pI ? void 0 : pI.source) && void 0 !== iI ? iI : -1) : II.type === GI.d.Custom && (null === (JI = II.data) || void 0 === JI ? void 0 : JI.tag) === aI
    }
    const lI = {
        [GI.j.MouseDown]: "mouse",
        [GI.j.TouchStart]: "touch"
      },
      vI = {
        [GI.j.MouseUp]: "mouse",
        [GI.j.TouchEnd]: "touch",
        [GI.j.TouchCancel]: "touch"
      };

    function zI(II) {
      var JI, iI;
      const pI = II.data;
      if (II.type !== GI.d.IncrementalSnapshot || (null === pI || void 0 === pI ? void 0 : pI.source) !== GI.h.MouseInteraction) return null;
      const rI = lI[null !== (JI = pI.type) && void 0 !== JI ? JI : -1],
        mI = null !== rI && void 0 !== rI ? rI : vI[null !== (iI = pI.type) && void 0 !== iI ? iI : -1];
      return void 0 === mI ? null : {
        kind: 1 === pI.pointerType ? "touch" : mI,
        change: void 0 === rI ? -1 : 1
      }
    }

    function BI(II) {
      var JI;
      return II.type === GI.d.IncrementalSnapshot && (null === (JI = II.data) || void 0 === JI ? void 0 : JI.source) === GI.h.Scroll
    }

    function IJ(II, JI, iI) {
      const pI = [],
        rI = {},
        mI = (II, JI) => {
          const iI = rI[II];
          void 0 !== iI && (pI.push({
            startMs: iI.sinceMs,
            endMs: Math.min(JI, iI.sinceMs + 6e4)
          }), delete rI[II])
        };
      let EI = 0;
      const gI = II => {
        for (; EI < iI.length && iI[EI].startMs <= II; EI++) mI("mouse", iI[EI].startMs), mI("touch", iI[EI].startMs)
      };
      for (const wI of II) {
        const II = JI.toEpoch(wI.timestamp);
        gI(II);
        for (const JI of ["mouse", "touch"]) void 0 !== rI[JI] && II - rI[JI].sinceMs > 6e4 && mI(JI, II);
        if (BI(wI)) mI("touch", II);
        else {
          const JI = zI(wI),
            iI = null === JI ? void 0 : rI[JI.kind];
          1 === (null === JI || void 0 === JI ? void 0 : JI.change) && void 0 === iI ? rI[JI.kind] = {
            count: 1,
            sinceMs: II
          } : null !== JI && void 0 !== iI && (iI.count += JI.change, 0 === iI.count && mI(JI.kind, II))
        }
        UI(wI) && pI.push({
          startMs: II,
          endMs: II
        })
      }
      return gI(1 / 0), mI("mouse", 1 / 0), mI("touch", 1 / 0), pI.sort(((II, JI) => II.startMs - JI.startMs))
    }

    function JJ(II, JI) {
      const iI = [];
      for (const EI of II)
        if (EI.type === GI.d.Custom) {
          var pI;
          const II = null === (pI = EI.data) || void 0 === pI ? void 0 : pI.tag,
            rI = void 0 === II ? void 0 : RI[II];
          void 0 !== rI && iI.push({
            kind: rI,
            atMs: JI.toEpoch(EI.timestamp)
          })
        } else if (EI.type === GI.d.Plugin) {
        var rI, mI;
        const II = EI.data;
        "rrweb/console@1" !== (null === II || void 0 === II ? void 0 : II.plugin) || "error" !== (null === (rI = II.payload) || void 0 === rI ? void 0 : rI.level) && "assert" !== (null === (mI = II.payload) || void 0 === mI ? void 0 : mI.level) || iI.push({
          kind: "error",
          atMs: JI.toEpoch(EI.timestamp)
        })
      }
      return iI
    }
    const iJ = 3e6;
    class pJ {
      constructor(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : iJ;
        this.fetchUrls = II, this.onUrls = JI, this.wallNowMs = iI, this.refreshableAfterMs = pI, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = iI()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const II = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        II > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), II) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(II) {
        this.inFlight = !0;
        const JI = this.wallNowMs();
        this.lastRefreshWallMs = JI;
        let iI = !1;
        II().then((II => {
          this.destroyed || (this.urlsFetchedAtWallMs = JI, this.onUrls(II))
        })).catch((II => {
          console.error("Failed to refresh the replay's URLs.", II), iI = !0
        })).finally((() => {
          this.inFlight = !1, iI && this.request()
        }))
      }
    }
    class rJ {
      constructor(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : iJ;
        this.source = II, this.description = JI, this.wallNowMs = iI, this.refreshableAfterMs = pI, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(II) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const JI = this.wallNowMs();
        for (const iI of II) this.entries.set(iI.sequence, {
          urls: iI,
          fetchedAtWallMs: JI
        })
      }
      get(II) {
        const JI = this.getFresh(II);
        return null !== JI ? JI : null === this.source || this.unavailable.has(II) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(II) {
        return null === this.getFresh(II) && !this.unavailable.has(II)
      }
      request(II) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const JI = II.filter((II => this.needs(II)));
        JI.length > 0 && this.fetch(this.source, JI.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(II) {
        const JI = this.entries.get(II);
        return void 0 === JI ? null : null === this.source || this.wallNowMs() - JI.fetchedAtWallMs < this.refreshableAfterMs ? JI.urls : null
      }
      fetch(II, JI) {
        this.inFlight = !0;
        const iI = this.wallNowMs();
        II.load(JI).then((II => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const pI = new Set;
          for (const JI of II) this.entries.set(JI.sequence, {
            urls: JI,
            fetchedAtWallMs: iI
          }), pI.add(JI.sequence);
          for (const iI of JI) pI.has(iI) || (console.warn(`Replay sequence ${iI} has no ${this.description}.`), this.unavailable.add(iI))
        })).catch((II => {
          console.error(`Failed to fetch the replay's ${this.description}.`, II), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class mJ {
      constructor(II, JI, iI, pI) {
        let rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          mI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          EI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : iJ;
        this.load = JI, this.onLoaded = iI, this.onFailed = pI, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = EJ([]), this.hidden = [], this.destroyed = !1, this.chunks = [...II].sort(((II, JI) => II.startMs - JI.startMs)).map((II => ({
          chunk: II,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new rJ(rI, "telemetry URLs", mI, EI), this.urls.reset(MJ(II))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((II => "loaded" === II.status)).length
      }
      update(II, JI, iI) {
        if (null === this.load || this.destroyed) return;
        const pI = JI.toPosition(II),
          rI = JI.toTime(pI - 1e4),
          mI = JI.toTime(pI + 6e4 * Math.max(1, iI)),
          EI = JI.toTime(pI + 12e4 * Math.max(1, iI)),
          gI = this.chunks.filter((II => "idle" === II.status && II.chunk.endMs >= rI && II.chunk.startMs <= EI)).sort(((JI, iI) => uJ(II, JI.chunk) - uJ(II, iI.chunk)));
        this.urls.request(gI.flatMap((II => {
          var JI;
          let {
            chunk: iI
          } = II;
          return null !== (JI = iI.sequence) && void 0 !== JI ? JI : []
        })));
        for (const wI of gI) {
          if (this.loading >= 3) return;
          const II = wI.chunk.startMs <= mI ? this.getUrl(wI.chunk) : null;
          null !== II && this.startLoad(wI, II, this.load)
        }
      }
      replaceUrls(II) {
        this.urls.reset(MJ(II));
        for (const JI of this.chunks) {
          const iI = II.find((II => II.startMs === JI.chunk.startMs && II.endMs === JI.chunk.endMs));
          void 0 !== iI && (JI.chunk = iI, "failed" === JI.status && (JI.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(II) {
        var JI;
        if (void 0 === II.sequence) return null !== (JI = II.url) && void 0 !== JI ? JI : null;
        const iI = this.urls.get(II.sequence);
        return "string" === typeof iI ? null : iI.url
      }
      startLoad(II, JI, iI) {
        II.status = "loading", II.attempts++, this.loading++, iI(JI).then((JI => {
          this.destroyed || (II.status = "loaded", II.telemetry = JI, this.merge(), this.onLoaded())
        })).catch((JI => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${II.chunk.startMs}-${II.chunk.endMs}.`, JI), II.status = II.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const II = function(II) {
          const JI = [];
          let iI = !1;
          for (const pI of II) {
            const II = JI.at(-1);
            if (null === pI.telemetry) {
              iI = !1;
              continue
            }
            const rI = gJ(pI.telemetry, pI.chunk);
            void 0 !== II && iI && pI.chunk.startMs <= II.endMs + 1e3 ? (II.telemetry.push(rI), II.endMs = pI.chunk.endMs) : (JI.push({
              telemetry: [rI],
              endMs: pI.chunk.endMs
            }), iI = !0)
          }
          return JI.map((II => ({
            telemetry: wJ(EJ(II.telemetry), II.endMs),
            endMs: II.endMs
          })))
        }(this.chunks);
        this.merged = EJ(II.map((II => II.telemetry))), this.hidden = II.flatMap((II => function(II, JI) {
          const iI = [];
          let pI = null;
          for (const {
              atMs: rI,
              event: mI
            }
            of II.events) "hidden" === mI && null === pI ? pI = rI : "visible" === mI && null !== pI && (iI.push({
            startMs: pI,
            endMs: rI
          }), pI = null);
          return null !== pI && iI.push({
            startMs: pI,
            endMs: JI
          }), jI(iI)
        }(II.telemetry, II.endMs)))
      }
    }

    function EJ(II) {
      return {
        inputRecorded: II.some((II => II.keys.length > 0)),
        frames: II.flatMap((II => II.frames)),
        states: II.flatMap((II => II.states)),
        events: II.flatMap((II => II.events)),
        actions: II.flatMap((II => II.actions)),
        keys: II.flatMap((II => II.keys))
      }
    }

    function gJ(II, JI) {
      const {
        actions: iI
      } = II;
      return !II.inputRecorded || iI.length > 0 && iI[0].atMs <= JI.startMs + 1 ? II : {
        ...II,
        actions: [{
          atMs: JI.startMs,
          bits: 0
        }, ...iI]
      }
    }

    function wJ(II, JI) {
      const iI = II.actions.at(-1);
      return void 0 === iI || 0 === iI.bits ? II : {
        ...II,
        actions: [...II.actions, {
          atMs: JI,
          bits: 0
        }]
      }
    }

    function MJ(II) {
      return II.flatMap((II => {
        let {
          sequence: JI,
          url: iI
        } = II;
        return void 0 === JI || void 0 === iI ? [] : [{
          sequence: JI,
          url: iI
        }]
      }))
    }

    function uJ(II, JI) {
      return II < JI.startMs ? JI.startMs - II : II > JI.endMs ? 2 * (II - JI.endMs) : 0
    }
    class xJ {
      constructor(II, JI, iI, pI) {
        this.data = II, this.domClock = JI, this.timeline = iI, this.options = pI, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new mJ(II.telemetryChunks, pI.loadTelemetryChunk, (() => {
          this.rebuild()
        }), pI.onTelemetryFailed, pI.telemetryUrls), this.rebuild()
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
      update(II, JI) {
        this.telemetry.update(II, this.timeline, JI)
      }
      replaceTelemetryUrls(II) {
        this.telemetry.replaceUrls(II)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(II) {
        return this.telemetry.hiddenRanges.some(kJ(II))
      }
      isVideoGapAt(II) {
        return this.videoGapRanges.some(kJ(II))
      }
      rebuild() {
        const II = this.telemetry.telemetry,
          JI = this.telemetry.hiddenRanges;
        var iI, pI;
        this.videoGapRanges = QI(II.frames, this.data.videoSegments, JI), null !== this.activity && (iI = this.activity.hidden, pI = JI, iI.length === pI.length && iI.every(((II, JI) => II.startMs === pI[JI].startMs && II.endMs === pI[JI].endMs))) || (this.activity = {
          hidden: JI,
          Lk: IJ(this.data.domEvents, this.domClock, JI)
        }), this.inactiveRangeList = function(II, JI, iI, pI) {
          const rI = [...JI];
          if (II.length > 0) {
            let JI = iI.startMs;
            for (const mI of [...II, {
                startMs: iI.endMs,
                endMs: iI.endMs
              }]) {
              const II = mI.startMs - 1e3;
              II - JI >= pI && rI.push({
                startMs: JI,
                endMs: II
              }), JI = Math.max(JI, mI.endMs)
            }
          }
          return jI(rI).filter((II => II.endMs - II.startMs >= pI))
        }(this.activity.Lk, JI, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(II) {
          const {
            timeline: JI
          } = II;
          return [...JJ(II.domEvents, II.domClock), ...II.telemetry.events.filter((II => {
            let {
              event: JI
            } = II;
            return "contextLost" === JI
          })).map((II => {
            let {
              atMs: JI
            } = II;
            return {
              kind: "graphicsCrash",
              atMs: JI
            }
          })), ...II.hidden.map((II => ({
            kind: "hidden",
            atMs: II.startMs,
            endMs: II.endMs
          }))), ...II.extraMarkers].filter((II => II.atMs >= JI.startMs && II.atMs <= JI.endMs && (JI.contains(II.atMs) || JI.contains(II.atMs - 1)))).sort(((II, JI) => II.atMs - JI.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: II,
          extraMarkers: this.data.markers,
          hidden: JI,
          timeline: this.timeline
        })
      }
    }

    function kJ(II) {
      return JI => II >= JI.startMs && II < JI.endMs
    }
    class eJ {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (II, JI, iI) => {
            let {
              replayer: pI
            } = iI;
            this.record(II), JI && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(pI)
            })))
          }
        }
      }
      settle(II) {
        const JI = II.iframe.contentDocument;
        if (null === JI || void 0 === JI || !JI.documentElement.classList.contains("rrweb-paused")) return;
        const iI = II.getMetaData().startTime + II.getCurrentTime();
        ! function(II, JI, iI, pI) {
          for (const rI of II) {
            const II = rI.effect,
              mI = iI.get(JI.getId(II.target)),
              EI = void 0 === mI ? 1 / 0 : pI - mI,
              gI = Math.min(Math.max(EI, Number(rI.currentTime)), Number(II.getComputedTiming().endTime));
            Number.isFinite(gI) && (rI.currentTime = gI)
          }
        }(JI.getAnimations(), II.getMirror(), this.addedAt, iI)
      }
      record(II) {
        if (II.type === GI.d.FullSnapshot) this.addedAt.clear();
        else if (II.type === GI.d.IncrementalSnapshot && II.data.source === GI.h.Mutation) {
          for (const {
              id: JI
            }
            of II.data.removes) this.addedAt.delete(JI);
          for (const {
              node: JI
            }
            of II.data.adds) this.addedAt.set(JI.id, II.timestamp)
        }
      }
    }
    const PJ = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      DJ = new Set(["srcset", "imagesrcset"]),
      LJ = new Set(["to", "from", "by", "values"]),
      XJ = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      HJ = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      qJ = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      hJ = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      ZJ = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      KJ = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      yJ = /^data:image\/(?!svg)/i,
      cJ = "about:invalid";

    function nJ(II, JI) {
      let {
        hosts: iI
      } = JI, pI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const rI = II.trim();
      if (/[\\\u0000-\u001f]/.test(rI)) return !1;
      if (!KJ.test(rI)) return !0;
      let mI;
      try {
        mI = new URL(rI.startsWith("//") ? `https:${rI}` : rI)
      } catch {
        return !1
      }
      return "data:" === mI.protocol ? pI ? "text/css" !== rI.slice(5).split(/[,;]/)[0].trim().toLowerCase() : yJ.test(rI) : "blob:" === mI.protocol || ("http:" === mI.protocol || "https:" === mI.protocol) && iI.some((II => mI.hostname === II || mI.hostname.endsWith(`.${II}`)))
    }

    function CJ(II, JI) {
      return II.replace(HJ, (function(II) {
        for (var iI = arguments.length, pI = new Array(iI > 1 ? iI - 1 : 0), rI = 1; rI < iI; rI++) pI[rI - 1] = arguments[rI];
        if (nJ(pI.slice(0, 7).find((II => "string" === typeof II)), JI, !0)) return II;
        const mI = II.slice(0, 4).toLowerCase();
        return "url(" === mI ? `url("${cJ}")` : "@imp" === mI ? `@import "${cJ}"` : `"${cJ}"`
      }))
    }

    function FJ(II) {
      return ZJ.test(II.replace(HJ, '""'))
    }

    function NJ(II) {
      let JI = "between";
      for (let iI = 0; iI < II.length; iI++) {
        const pI = II[iI];
        if ("/" === pI && "*" === II[iI + 1]) {
          if (iI = II.indexOf("*/", iI + 2), -1 === iI) return "open";
          iI++, JI = "between"
        } else if ('"' === pI || "'" === pI) {
          for (iI++; iI < II.length && II[iI] !== pI && !/[\n\r\f]/.test(II[iI]); iI++) "\\" === II[iI] && iI++;
          if (iI >= II.length) return "open";
          JI = "token"
        } else "\\" === pI ? (iI++, JI = "token") : ";" === pI || "{" === pI || "}" === pI ? JI = "between" : /\s/.test(pI) || (JI = "token")
      }
      return JI
    }

    function AJ(II, JI) {
      const iI = CJ(II, JI);
      if (FJ(iI) || "open" === NJ(iI)) return "";
      if (!iI.includes("\\")) return iI;
      const pI = function(II) {
        return II.replace(hJ, ((II, JI, iI) => void 0 !== JI ? String.fromCodePoint(Math.min(parseInt(JI, 16), 1114111)) : null !== iI && void 0 !== iI ? iI : ""))
      }(iI);
      return CJ(pI, JI) !== pI || FJ(pI) ? "" : iI
    }

    function VJ(II, JI) {
      const iI = qJ.test(II) ? AJ(II, JI) : II;
      return iI.split("/* rr_split */").every((II => "between" === NJ(II))) ? iI : ""
    }

    function bJ(II, JI, iI) {
      if ("string" === typeof JI) {
        const pI = II.toLowerCase();
        if (XJ.has(pI)) return null;
        if (DJ.has(pI)) return function(II, JI) {
          return II.split(",").every((II => {
            const iI = II.trim().split(/\s+/)[0];
            return void 0 === iI || "" === iI || nJ(iI, JI)
          }))
        }(JI, iI) ? JI : null;
        if (LJ.has(pI)) {
          return JI.split(";").every((II => nJ(II, iI))) ? bJ("", JI, iI) : null
        }
        return PJ.has(pI) ? nJ(JI, iI) ? JI : null : "_csstext" === pI ? VJ(JI, iI) : qJ.test(JI) ? AJ(JI, iI) : JI
      }
      if (Array.isArray(JI)) return JI.map((II => bJ("", II, iI)));
      if (null !== JI && "object" === typeof JI) {
        const pI = "style" === II.toLowerCase(),
          rI = {};
        for (const [II, EI] of Object.entries(JI)) rI[II] = bJ(pI ? "" : II, EI, iI);
        const {
          id: mI
        } = rI;
        if ("number" === typeof mI && iI.styleTextIds.has(mI))
          for (const II of ["textContent", "value"]) {
            const JI = rI[II];
            "string" === typeof JI && (rI[II] = VJ(JI, iI))
          }
        return rI
      }
      return JI
    }

    function WJ(II, JI) {
      const iI = (II, pI) => {
        if (null === II || "object" !== typeof II) return;
        const rI = II;
        if (JI(rI, pI), Array.isArray(rI.childNodes))
          for (const JI of rI.childNodes) iI(JI, rI.id)
      };
      for (const pI of II) {
        const II = pI.data;
        if (pI.type === GI.d.FullSnapshot) iI(null === II || void 0 === II ? void 0 : II.node, null);
        else if (pI.type === GI.d.IncrementalSnapshot && Array.isArray(null === II || void 0 === II ? void 0 : II.adds))
          for (const JI of II.adds) iI(null === JI || void 0 === JI ? void 0 : JI.node, null === JI || void 0 === JI ? void 0 : JI.parentId)
      }
    }

    function GJ(II) {
      const JI = new Set,
        iI = [];
      WJ(II, ((II, pI) => {
        let {
          id: rI,
          tagName: mI
        } = II;
        "number" === typeof rI && ("string" === typeof mI && "style" === mI.toLowerCase() && JI.add(rI), iI.push({
          id: rI,
          parentId: pI
        }))
      }));
      const pI = new Set;
      for (const {
          id: rI,
          parentId: mI
        }
        of iI) "number" === typeof mI && JI.has(mI) && pI.add(rI);
      return pI
    }
    const jJ = {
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
      oJ = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      fJ = "(min-width: 0px)",
      sJ = "(not (min-width: 0px))",
      tJ = /@media\b[^{;]*/gi,
      SJ = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      TJ = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      dJ = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function aJ(II) {
      const JI = II.attributes,
        iI = null === JI || void 0 === JI ? void 0 : JI.rel,
        pI = null === JI || void 0 === JI ? void 0 : JI.href;
      return "link" === II.tagName && "string" === typeof iI && iI.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof pI ? pI : null
    }

    function OJ(II) {
      const JI = new Map;
      WJ(II, (II => {
        const iI = aJ(II);
        null !== iI && JI.set(II.id, iI)
      }));
      const iI = new Map;
      for (const rI of II) {
        const II = rI.data;
        if (rI.type === GI.d.IncrementalSnapshot && (null === II || void 0 === II ? void 0 : II.source) === GI.h.Mutation)
          for (const rI of null !== (pI = II.attributes) && void 0 !== pI ? pI : []) {
            var pI;
            const II = rI.attributes._cssText,
              mI = JI.get(rI.id);
            "string" !== typeof II || void 0 === mI || iI.has(mI) || iI.set(mI, II)
          }
      }
      return iI
    }

    function YJ(II, JI, iI) {
      var pI;
      if ("string" === typeof II) {
        if (!JI) return II;
        const pI = function(II) {
          return II.replace(TJ, "$1-webkit-mask-clip: $3; $2")
        }(II);
        return null === iI.pointer ? pI : function(II, JI) {
          return II.replace(tJ, (II => II.replace(SJ, ((II, iI, pI) => {
            const rI = iI.toLowerCase(),
              mI = jJ[JI][rI];
            if (void 0 === pI) return "none" === mI ? sJ : fJ;
            const EI = pI.toLowerCase();
            return oJ[rI].includes(EI) ? EI === mI ? fJ : sJ : II
          }))))
        }(pI, iI.pointer)
      }
      if (Array.isArray(II)) {
        let JI = !1;
        const pI = II.map((II => {
          const pI = YJ(II, !1, iI);
          return JI ||= pI !== II, pI
        }));
        return JI ? pI : II
      }
      if (null === II || "object" !== typeof II) return II;
      const rI = function(II, JI) {
          const iI = II.attributes,
            pI = aJ(II),
            rI = null !== pI && void 0 === (null === iI || void 0 === iI ? void 0 : iI._cssText) ? JI.sheets.get(pI) : void 0;
          return void 0 === rI ? II : {
            ...II,
            attributes: {
              ...iI,
              _cssText: rI
            }
          }
        }(II, iI),
        {
          id: mI
        } = rI,
        EI = "number" === typeof mI && iI.styleTextIds.has(mI);
      let gI = null;
      for (const [wI, MI] of Object.entries(rI)) {
        const II = YJ(MI, dJ.has(wI) || EI && ("textContent" === wI || "value" === wI), iI);
        II !== MI && (gI ??= {
          ...rI
        }, gI[wI] = II)
      }
      return null !== (pI = gI) && void 0 !== pI ? pI : rI
    }
    const RJ = "brv-styles",
      QJ = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      UJ = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${QJ.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class lJ {
      static create(II, JI, iI, pI, rI, mI, EI, gI) {
        if (!JI.some((II => II.type === GI.d.FullSnapshot))) return null;
        const wI = function(II, JI) {
          const iI = {
            sheets: OJ(II),
            styleTextIds: GJ(II),
            pointer: JI
          };
          return II.map((II => {
            if (II.type !== GI.d.FullSnapshot && II.type !== GI.d.IncrementalSnapshot) return II;
            const JI = YJ(II.data, !1, iI);
            return JI === II.data ? II : {
              ...II,
              data: JI
            }
          }))
        }(function(II, JI) {
          const iI = {
            hosts: JI,
            styleTextIds: GJ(II)
          };
          return II.map((II => II.type === GI.d.Meta ? II : {
            ...II,
            data: bJ("data", II.data, iI)
          }))
        }(JI, mI), iI);
        return new lJ(II, wI, pI, rI, EI, gI)
      }
      constructor(II, JI, iI, pI, rI, mI) {
        var EI, gI, wI, MI;
        this.domClock = iI, this.canvasSelectors = pI, this.videoLayer = rI, this.replayer = void 0, this.pausedAnimations = new eJ, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (EI = null === (gI = JI[0]) || void 0 === gI ? void 0 : gI.timestamp) && void 0 !== EI ? EI : 0, this.lastDomMs = null !== (wI = null === (MI = JI.at(-1)) || void 0 === MI ? void 0 : MI.timestamp) && void 0 !== wI ? wI : 0, this.replayer = new GI.n(JI, {
          root: II,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: QJ
        }), this.replayer.on("resize", (II => {
          const {
            width: JI,
            height: iI
          } = II;
          mI({
            width: JI,
            height: iI
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(II, JI) {
        const iI = this.domOffsetAt(II);
        JI ? this.replayer.play(iI) : this.replayer.pause(iI), this.lastDomCheckMs = performance.now()
      }
      update(II, JI, iI) {
        iI - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = iI, this.placeVideoOverCanvas()), JI && iI - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = iI, this.checkDrift(II))
      }
      setSpeed(II) {
        this.replayer.setConfig({
          speed: II
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(II) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(II)) - this.firstDomMs)
      }
      checkDrift(II) {
        const JI = this.domOffsetAt(II);
        JI >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - JI) > 400 && this.replayer.play(JI)
      }
      placeVideoOverCanvas() {
        const II = this.replayer.iframe.contentDocument,
          JI = null === II ? null : function(II, JI) {
            for (const iI of JI) {
              const JI = II.querySelector(iI);
              if (null !== JI) return JI
            }
            return null
          }(II, this.canvasSelectors),
          iI = this.videoLayer.element;
        null !== JI ? (iI.previousSibling !== JI && JI.after(iI), iI.style.display = "", iI.style.left = `${JI.offsetLeft}px`, iI.style.top = `${JI.offsetTop}px`, iI.style.width = `${JI.offsetWidth}px`, iI.style.height = `${JI.offsetHeight}px`) : iI.style.display = "none"
      }
    }
    const vJ = {
      width: 1280,
      height: 720
    };
    class zJ {
      constructor(II, JI) {
        this.root = II, this.onViewportChanged = JI, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", II.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(II)
      }
      setViewport(II) {
        var JI;
        null === II || II.width <= 0 || II.height <= 0 || II.width === (null === (JI = this.viewport) || void 0 === JI ? void 0 : JI.width) && II.height === this.viewport.height || (this.viewport = II, this.element.style.width = `${II.width}px`, this.element.style.height = `${II.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var II;
        const JI = null !== (II = this.viewport) && void 0 !== II ? II : vJ,
          iI = this.root.getBoundingClientRect(),
          pI = Math.min(iI.width / JI.width, iI.height / JI.height),
          rI = (iI.width - JI.width * pI) / 2,
          mI = (iI.height - JI.height * pI) / 2;
        this.element.style.transform = `translate(${rI}px, ${mI}px) scale(${pI})`
      }
    }
    class BJ {
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : iJ;
        this.urls = void 0, this.urls = new rJ(II, "video URLs", JI, iI)
      }
      reset(II) {
        this.urls.reset(II.flatMap((II => {
          var JI;
          return null !== (JI = function(II) {
            return "url" in II ? null === II.url ? null : {
              sequence: II.sequence,
              url: II.url
            } : void 0 === II.partUrls ? null : {
              sequence: II.sequence,
              partUrls: II.partUrls
            }
          }(II)) && void 0 !== JI ? JI : []
        })))
      }
      get(II) {
        return this.urls.get(II)
      }
      update(II, JI, iI) {
        this.urls.request(function(II, JI, iI, pI) {
          return II.filter((II => II.endMs > JI && II.startMs < JI + iI && pI(II.sequence))).map((II => II.sequence))
        }(II, JI, 12e4 * Math.max(1, iI), (II => this.urls.needs(II))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function Ii(II, JI, iI) {
      const pI = [];
      let rI = II.length,
        mI = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, II.length)
      }, (() => (async () => {
        for (; mI < rI;) {
          const gI = mI++;
          try {
            pI[gI] = await JI(II[gI], iI)
          } catch (EI) {
            if (iI.aborted) throw EI;
            console.warn(`Replay video part ${gI} failed to load; playing the parts before it.`, EI), rI = Math.min(rI, gI)
          }
        }
      })()))), pI.slice(0, rI)
    }

    function Ji(II) {
      const JI = [];
      let iI = 0;
      for (const uI of II) JI.push(iI), iI += uI.byteLength;
      let pI = 0;
      const rI = iI => {
          for (; JI[pI] > iI;) pI--;
          for (; pI + 1 < JI.length && JI[pI + 1] <= iI;) pI++;
          return II[pI][iI - JI[pI]]
        },
        mI = II => rI(II) * 2 ** 24 + 65536 * rI(II + 1) + 256 * rI(II + 2) + rI(II + 3);
      let EI = 0,
        gI = !1,
        wI = !1,
        MI = 0;
      for (; EI + 8 <= iI;) {
        const II = String.fromCharCode(rI(EI + 4), rI(EI + 5), rI(EI + 6), rI(EI + 7));
        let JI = mI(EI);
        if (1 === JI) {
          if (EI + 16 > iI) break;
          JI = mI(EI + 8) * 2 ** 32 + mI(EI + 12)
        } else 0 === JI && (JI = iI - EI);
        if (JI < 8 || EI + JI > iI) break;
        EI += JI, "moov" === II ? gI = !0 : "moof" === II ? wI = !0 : "mdat" === II && wI ? (wI = !1, MI = EI) : !wI && MI > 0 && (MI = EI)
      }
      return gI && MI > 0 ? MI : null
    }
    async function ii(II, JI) {
      const iI = await fetch(II, {
        signal: JI
      });
      if (!iI.ok) throw new Error(`HTTP ${iI.status}`);
      return iI.arrayBuffer()
    }
    class ri {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ii,
          JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = II, this.capacity = JI, this.blobs = new Map
      }
      get(II, JI) {
        const iI = mi(II, JI),
          pI = this.blobs.get(iI);
        return void 0 === pI ? null : (this.remember(iI, pI), pI)
      }
      async load(II, JI, iI) {
        const pI = await Ii(JI, this.fetchPart, iI),
          rI = function(II) {
            const JI = II.map((II => new Uint8Array(II))),
              iI = Ji(JI);
            return null === iI ? null : new Blob(function(II, JI) {
              const iI = [];
              let pI = JI;
              for (const rI of II) {
                if (pI <= 0) break;
                iI.push(rI.byteLength <= pI ? rI : rI.subarray(0, pI)), pI -= rI.byteLength
              }
              return iI
            }(JI, iI), {
              type: "video/mp4"
            })
          }(pI);
        return null !== rI && pI.length === JI.length && this.remember(mi(II, JI.length), rI), rI
      }
      remember(II, JI) {
        this.blobs.delete(II), this.blobs.set(II, JI), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function mi(II, JI) {
      return `${II}/${JI}`
    }

    function Ei(II) {
      const JI = function(II) {
        return II.map(((JI, iI) => {
          const pI = II[iI + 1];
          return void 0 === pI ? JI.endMs : Math.min(JI.endMs, pI.startMs)
        }))
      }(II);
      return II.map(((II, iI) => ({
        ...II,
        endMs: JI[iI]
      }))).filter((II => II.endMs > II.startMs))
    }

    function gi(II, JI) {
      let iI = 0,
        pI = II.length - 1;
      for (; iI <= pI;) {
        const rI = iI + pI >> 1,
          mI = II[rI];
        if (JI < mI.startMs) pI = rI - 1;
        else {
          if (!(JI >= mI.endMs)) return mI;
          iI = rI + 1
        }
      }
      return null
    }

    function wi(II, JI) {
      return (JI - II.startMs) / 1e3
    }

    function Mi(II) {
      return Math.max(.4, .1 * II)
    }

    function ui(II) {
      return Math.max(.0625, Math.min(16, II))
    }
    class xi {
      constructor(II, JI, iI, pI, rI, mI, EI) {
        this.still = JI, this.clock = iI, this.frameDurationS = pI, this.wallNowMs = rI, this.onLoadFailed = EI, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new ri, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = Ei(II), this.segmentUrls = new BJ(mI), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(II) {
        var JI, iI;
        const pI = null !== (JI = null !== (iI = gi(this.segments, II)) && void 0 !== iI ? iI : this.segments.find((JI => JI.startMs > II))) && void 0 !== JI ? JI : this.segments.at(-1);
        return void 0 === pI ? null : {
          width: pI.width,
          height: pI.height
        }
      }
      failedAt(II) {
        const JI = gi(this.segments, II);
        return null !== JI && this.failed.has(JI.sequence)
      }
      replaceSegments(II, JI) {
        for (const iI of this.slots.values()) this.release(iI);
        this.slots.clear(), this.failed.clear(), this.segments = Ei(II), this.segmentUrls.reset(this.segments), this.still = JI
      }
      update(II) {
        var JI, iI;
        this.segmentUrls.update(this.segments, II, this.clock.speed);
        const pI = gi(this.segments, II),
          rI = function(II, JI) {
            const iI = II.find((II => II.startMs > JI));
            return void 0 === iI ? null : iI.startMs - JI <= ("parts" in iI ? 15e3 : 8e3) ? iI : null
          }(this.segments, II);
        this.evictExcept([pI, rI, null !== (JI = null === (iI = this.shown) || void 0 === iI ? void 0 : iI.segment) && void 0 !== JI ? JI : null]), null !== rI && this.getSlot(rI), this.showStill(null === pI ? function(II, JI, iI) {
          if (null === JI) return null;
          const pI = II.at(-1);
          return void 0 === pI ? iI >= JI.atMs - 1e4 ? JI : null : iI >= pI.endMs && Math.abs(JI.atMs - pI.endMs) <= 1e4 ? JI : null
        }(this.segments, this.still, II) : null);
        const mI = null === pI ? null : this.getSlot(pI);
        if (null !== mI) {
          this.sync(mI, wi(mI.segment, II)), mI.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !mI.video.seeking && this.show(mI);
          for (const II of this.slots.values()) II === mI || II.video.paused || II.video.pause()
        } else {
          null === pI && this.show(null);
          for (const II of this.slots.values()) II.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: II,
          sumAbsDriftMs: JI,
          maxAbsDriftMs: iI,
          withinOneFrame: pI,
          seeks: rI
        } = this.stats;
        return {
          frames: II,
          meanAbsDriftMs: 0 === II ? 0 : JI / II,
          maxAbsDriftMs: iI,
          withinOneFrame: 0 === II ? 1 : pI / II,
          seeks: rI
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
        for (const II of this.slots.values()) this.release(II);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(II, JI) {
        const {
          video: iI
        } = II;
        if (iI.seeking) return;
        const {
          playing: pI,
          speed: rI
        } = this.clock, mI = pI && rI < 16, EI = function(II) {
          let {
            targetS: JI,
            currentS: iI,
            playing: pI,
            speed: rI,
            frameDurationS: mI
          } = II;
          const EI = iI - JI;
          if (!pI) return Math.abs(EI) > mI / 2 ? {
            kind: "seek",
            mediaTimeS: JI
          } : {
            kind: "none"
          };
          if (Math.abs(EI) > Mi(rI)) return {
            kind: "seek",
            mediaTimeS: JI
          };
          if (Math.abs(EI) < mI / 4) return {
            kind: "rate",
            playbackRate: ui(rI)
          };
          const gI = rI - EI / .5;
          return {
            kind: "rate",
            playbackRate: ui(Math.max(.5 * rI, Math.min(1.5 * rI, gI)))
          }
        }({
          targetS: JI,
          currentS: iI.currentTime,
          playing: mI,
          speed: rI,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === EI.kind) {
          const JI = this.seekLatencyS * rI,
            gI = pI ? mI ? Math.min(JI, Mi(rI) / 2) : JI : 0;
          II.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, mI && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), iI.currentTime = Math.max(0, EI.mediaTimeS + gI)
        } else "rate" === EI.kind && Math.abs(iI.playbackRate - EI.playbackRate) > .001 && (iI.playbackRate = EI.playbackRate);
        mI && iI.paused && iI.currentTime < iI.duration ? (iI.playbackRate = ui(rI), iI.play().catch((II => {
          console.warn("Replay video refused to play.", II)
        }))) : mI || iI.paused || iI.pause()
      }
      getSlot(II) {
        const JI = this.slots.get(II.sequence);
        if (void 0 !== JI) return JI;
        const iI = "parts" in II ? this.blobs.get(II.sequence, II.parts) : null,
          pI = null === iI ? this.segmentUrls.get(II.sequence) : null;
        if ("pending" === pI) return null;
        if ("failed" === pI) return this.failed.has(II.sequence) || (console.error(`Replay video segment ${II.sequence} has no URLs to load.`), this.markFailed(II)), null;
        const rI = document.createElement("video");
        rI.className = "brv-video", rI.muted = !0, rI.playsInline = !0, rI.preload = "auto", rI.disablePictureInPicture = !0;
        const mI = {
          segment: II,
          video: rI,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== iI ? this.playBlob(mI, iI) : null !== pI && ("url" in pI ? rI.src = pI.url : this.loadParts(mI, pI.partUrls)), rI.addEventListener("seeked", (() => {
          if (null !== mI.seekStartedWallMs) {
            const II = (this.wallNowMs() - mI.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, II), mI.seekStartedWallMs = null
          }
        })), rI.addEventListener("loadeddata", (() => {
          this.slots.get(II.sequence) === mI && this.failed.delete(II.sequence)
        })), rI.addEventListener("error", (() => {
          this.slots.get(II.sequence) === mI && (console.error(`Replay video segment ${II.sequence} failed to load.`, rI.error), this.markFailed(II))
        })), this.watchFrames(mI), this.element.appendChild(rI), this.slots.set(II.sequence, mI), mI
      }
      loadParts(II, JI) {
        this.blobs.load(II.segment.sequence, JI, II.abort.signal).then((JI => {
          if (this.slots.get(II.segment.sequence) === II) return null === JI ? (console.error(`Replay video segment ${II.segment.sequence} has no playable parts.`), void this.markFailed(II.segment)) : void this.playBlob(II, JI)
        }), (JI => {
          this.slots.get(II.segment.sequence) === II && (console.error(`Replay video segment ${II.segment.sequence} failed to load.`, JI), this.markFailed(II.segment))
        }))
      }
      playBlob(II, JI) {
        II.objectUrl = URL.createObjectURL(JI), II.video.src = II.objectUrl
      }
      markFailed(II) {
        this.failed.add(II.sequence), this.onLoadFailed()
      }
      showStill(II) {
        const JI = null !== II && II.url !== this.failedStillUrl ? II : null;
        null !== JI && this.stillImage.getAttribute("src") !== JI.url && (this.stillImage.src = JI.url);
        const iI = null !== JI && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        iI !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", iI), this.stillShown = iI)
      }
      show(II) {
        var JI;
        this.shown !== II && (null === (JI = this.shown) || void 0 === JI || JI.video.classList.remove("brv-video-shown"), null === II || void 0 === II || II.video.classList.add("brv-video-shown"), this.shown = II)
      }
      evictExcept(II) {
        for (const [JI, iI] of this.slots) II.includes(iI.segment) || (this.release(iI), this.slots.delete(JI))
      }
      release(II) {
        this.shown === II && (this.shown = null), II.abort.abort(), II.video.pause(), II.video.removeAttribute("src"), II.video.load(), II.video.remove(), null !== II.objectUrl && URL.revokeObjectURL(II.objectUrl)
      }
      watchFrames(II) {
        const {
          video: JI
        } = II;
        if ("function" !== typeof JI.requestVideoFrameCallback) return;
        const iI = (pI, rI) => {
          if (!this.slots.has(II.segment.sequence)) return;
          const mI = JI.ownerDocument.defaultView,
            EI = null === mI ? 0 : mI.performance.timeOrigin - performance.timeOrigin,
            gI = wi(II.segment, this.clock.timeAtWall(rI.expectedDisplayTime + EI)),
            wI = this.lastPresented,
            MI = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== wI && wI.slot === II && MI && this.clock.playing && rI.mediaTime > wI.mediaTimeS) {
            const II = Math.abs(function(II, JI, iI) {
              return iI < II ? 1e3 * (iI - II) : 1e3 * Math.max(0, iI - JI)
            }(wI.mediaTimeS, rI.mediaTime, wI.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += II, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, II), II <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: II,
            mediaTimeS: rI.mediaTime,
            clockMediaTimeS: gI
          }, JI.requestVideoFrameCallback(iI)
        };
        JI.requestVideoFrameCallback(iI)
      }
    }
    const ki = 1 / 30,
      ei = ["#noa-canvas", "#noa-container"];
    class Pi {
      constructor(II, JI) {
        var iI, pI, rI, mI, EI, gI, wI, MI;
        let uI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.Tx = () => {
          this.frame = requestAnimationFrame(this.Tx);
          const II = performance.now();
          this.applySkips();
          const JI = this.clock.timeMs();
          this.annotations.update(JI, this.clock.speed), this.videoLayer.update(JI), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(JI)) : this.domLayer.update(JI, this.clock.playing, II);
          const iI = this.getState();
          (null === this.lastState || function(II, JI) {
            return Object.keys(II).some((iI => "positionMs" === iI ? Math.floor(II.positionMs / 1e3) !== Math.floor(JI.positionMs / 1e3) : II[iI] !== JI[iI]))
          }(iI, this.lastState)) && this.emitState(iI)
        };
        const xI = () => performance.now();
        this.lowFps = null !== (iI = uI.lowFps) && void 0 !== iI ? iI : 25;
        const kI = new TI(JI.domEvents);
        this.timeline = new oI(JI.windows.length > 0 ? JI.windows : [sI(JI, kI)]), this.chapters = [...JI.chapters].sort(((II, JI) => II.startMs - JI.startMs)), this.annotations = new xJ(JI, kI, this.timeline, {
          inactivityThresholdMs: null !== (pI = uI.inactivityThresholdMs) && void 0 !== pI ? pI : 1e4,
          loadTelemetryChunk: null !== (rI = uI.loadTelemetryChunk) && void 0 !== rI ? rI : null,
          telemetryUrls: null !== (mI = uI.telemetryUrls) && void 0 !== mI ? mI : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new pJ(null !== (EI = uI.refreshUrls) && void 0 !== EI ? EI : null, (II => {
          this.videoLayer.replaceSegments(fI(II.videoSegments), II.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(II.telemetryChunks)
        })), this.clock = new tI(this.timeline.startMs, xI), this.stage = new zJ(II, (() => {
          var II;
          null === (II = this.domLayer) || void 0 === II || II.invalidateCanvasRect()
        })), this.videoLayer = new xi(fI(JI.videoSegments), JI.still, this.clock, ki, xI, null !== (gI = uI.segmentUrls) && void 0 !== gI ? gI : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = lJ.create(this.stage.element, JI.domEvents, JI.recordedPointer, kI, null !== (wI = uI.canvasSelectors) && void 0 !== wI ? wI : ei, null !== (MI = uI.resourceHosts) && void 0 !== MI ? MI : [], this.videoLayer, (II => {
          this.stage.setViewport(II)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.Tx()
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
      subscribe(II) {
        return this.listeners.add(II), II(this.getState()), () => {
          this.listeners.delete(II)
        }
      }
      getState() {
        const II = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(II),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(II),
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
      seekToPosition(II) {
        this.seekToTime(this.timeline.toTime(II))
      }
      seekBy(II) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + II)
      }
      stepFrame(II) {
        this.clock.pause(), this.seekBy(II * ki * 1e3)
      }
      setSpeed(II) {
        var JI;
        this.clock.setSpeed(II), null === (JI = this.domLayer) || void 0 === JI || JI.setSpeed(II), this.emit()
      }
      setSkipInactive(II) {
        this.skipInactive = II, this.emit()
      }
      goToChapter(II) {
        const JI = this.clock.timeMs(),
          iI = 1 === II ? this.chapters.find((II => II.startMs > JI + 500)) : this.chapters.findLast((II => II.startMs < JI - 2e3));
        void 0 !== iI && this.seekToTime(iI.startMs)
      }
      destroy() {
        var II;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (II = this.domLayer) || void 0 === II || II.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(II) {
        return this.annotations.isHiddenAt(II) ? "tabHidden" : this.videoLayer.failedAt(II) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(II) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var II;
        if (!this.clock.playing) return;
        const JI = this.clock.timeMs(),
          iI = this.timeline.nextPlayableTime(JI);
        if (null === iI) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const pI = this.skipInactive ? this.annotations.inactiveRanges.find((II => iI >= II.startMs && iI < II.endMs - 500)) : void 0,
          rI = null !== (II = null === pI || void 0 === pI ? void 0 : pI.endMs) && void 0 !== II ? II : iI;
        rI !== JI && this.seekToTime(rI)
      }
      seekToTime(II) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, II))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var II;
        null === (II = this.domLayer) || void 0 === II || II.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(II) {
        this.lastState = II;
        for (const JI of this.listeners) JI(II)
      }
    }
    const Di = 2500,
      Li = 5;

    function Xi(II) {
      let {
        label: JI,
        held: iI,
        wide: pI = !1
      } = II;
      return (0, LI.jsx)("span", {
        className: `brv-key${iI?" brv-key-held":""}${pI?" brv-key-wide":""}`,
        children: JI
      })
    }
    const Hi = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function qi(II) {
      const [JI, iI] = (0, pI.useState)({
        bits: 0,
        presses: []
      });
      return (0, pI.useEffect)((() => {
        let JI = 0,
          pI = "";
        const rI = () => {
          JI = requestAnimationFrame(rI);
          const mI = II.timeline.toTime(II.getPositionMs()),
            {
              actions: EI,
              keys: gI
            } = II.input,
            kI = function(II, JI) {
              const iI = MI(II, JI);
              return iI < 0 ? 0 : II[iI].bits
            }(EI, mI),
            eI = function(II, JI, iI, pI) {
              const rI = Math.floor(JI / iI) * iI,
                mI = new Map;
              for (let EI = MI(II, rI + iI); EI >= 0 && II[EI].atMs >= rI; EI--) {
                const JI = II[EI];
                if (!JI.down || !JI.inPlay || JI.atMs === rI + iI) continue;
                const pI = {
                    code: JI.code,
                    unbound: wI(JI)
                  },
                  gI = uI(pI),
                  MI = mI.get(gI);
                void 0 === MI ? mI.set(gI, {
                  key: pI,
                  presses: 1
                }) : MI.presses++
              }
              return [...mI].sort(((II, JI) => xI([II[0], II[1].presses], [JI[0], JI[1].presses]))).slice(0, pI).map((II => {
                let [, {
                  key: JI
                }] = II;
                return JI
              }))
            }(gI, mI, Di, Li),
            PI = `${kI};${eI.map((II=>uI(II))).join(",")}`;
          PI !== pI && (pI = PI, iI({
            bits: kI,
            presses: eI
          }))
        };
        return rI(), () => {
          cancelAnimationFrame(JI)
        }
      }), [II]), JI
    }

    function Zi(II) {
      let {
        controller: JI,
        labels: iI
      } = II;
      const {
        bits: pI,
        presses: rI
      } = qi(JI), mI = II => function(II, JI) {
        return 0 !== (II & 1 << EI.indexOf(JI))
      }(pI, II);
      return (0, LI.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, LI.jsx)("div", {
          className: "brv-input-slot",
          children: rI.map((II => {
            const JI = eI(II.code);
            return (0, LI.jsx)("span", {
              className: II.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: II.unbound ? iI.unboundKey(JI) : JI
            }, uI(II))
          }))
        }), (0, LI.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, LI.jsxs)("div", {
            className: "brv-keys",
            children: [(0, LI.jsx)("div", {
              className: "brv-keys-row",
              children: (0, LI.jsx)(Xi, {
                label: "W",
                held: mI("forward")
              })
            }), (0, LI.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, LI.jsx)(Xi, {
                label: "A",
                held: mI("left")
              }), (0, LI.jsx)(Xi, {
                label: "S",
                held: mI("backward")
              }), (0, LI.jsx)(Xi, {
                label: "D",
                held: mI("right")
              })]
            }), (0, LI.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, LI.jsx)(Xi, {
                label: "Shift",
                held: mI("sprint")
              }), (0, LI.jsx)(Xi, {
                label: "Ctrl",
                held: mI("crouch")
              }), (0, LI.jsx)(Xi, {
                label: "Space",
                held: mI("jump"),
                wide: !0
              })]
            })]
          }), (0, LI.jsx)("div", {
            className: "brv-mouse",
            children: Hi.map((II => {
              let {
                action: JI,
                className: iI
              } = II;
              return (0, LI.jsx)("span", {
                className: `${iI}${mI(JI)?" brv-key-held":""}`
              }, JI)
            }))
          })]
        })]
      })
    }
    const Ki = {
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
      fps: II => `${II} FPS`,
      keys: "Keys",
      unboundKey: II => `${II} does nothing here`,
      unboundKeys: II => `${II} did nothing`
    };

    function yi(II) {
      let {
        path: JI
      } = II;
      return (0, LI.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, LI.jsx)("path", {
          d: JI
        })
      })
    }
    const ci = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function ni(II) {
      let {
        label: JI,
        onClick: iI,
        children: pI
      } = II;
      return (0, LI.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: JI,
        "aria-label": JI,
        onClick: iI,
        children: pI
      })
    }

    function Ci(II) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === II ? document.exitFullscreen() : II.requestFullscreen()).catch((II => {
        console.warn("Couldn't toggle fullscreen.", II)
      }))
    }

    function Fi(II) {
      let {
        data: JI,
        className: iI,
        autoPlay: rI = !1,
        options: mI,
        labels: EI = Ki,
        onController: gI
      } = II;
      const wI = (0, pI.useRef)(null),
        MI = (0, pI.useRef)(null),
        uI = (0, pI.useRef)(mI);
      uI.current = mI;
      const xI = (0, pI.useRef)(rI);
      xI.current = rI;
      const kI = (0, pI.useRef)(gI);
      kI.current = gI;
      const [eI, PI] = (0, pI.useState)(null), [DI, XI] = (0, pI.useState)(null), [qI, hI] = (0, pI.useState)(!0), ZI = () => {
        hI((II => !II))
      };
      (0, pI.useEffect)((() => {
        var II;
        ! function(II) {
          if (null !== II.getElementById(RJ)) return;
          const JI = II.createElement("style");
          JI.id = RJ, JI.textContent = UJ, II.head.appendChild(JI)
        }(document);
        const iI = new Pi(wI.current, JI, uI.current),
          pI = iI.subscribe(XI);
        return PI(iI), null === (II = kI.current) || void 0 === II || II.call(kI, iI), xI.current && iI.play(), MI.current.focus({
          preventScroll: !0
        }), () => {
          var II;
          pI(), iI.destroy(), null === (II = kI.current) || void 0 === II || II.call(kI, null)
        }
      }), [JI]);
      const yI = null !== eI && eI.input.inputRecorded,
        cI = null === eI || null === DI ? void 0 : eI.chapters.findLast((II => eI.timeline.toPosition(II.startMs) <= DI.positionMs));
      return (0, LI.jsxs)("div", {
        ref: MI,
        className: void 0 === iI ? "brv-player" : `brv-player ${iI}`,
        tabIndex: 0,
        onKeyDown: II => {
          if (II.target instanceof HTMLSelectElement) return;
          if (" " === II.key && II.target !== II.currentTarget && II.target instanceof HTMLButtonElement) return;
          const JI = function(II) {
            let {
              key: JI,
              shiftKey: iI,
              ctrlKey: pI,
              metaKey: rI,
              altKey: mI
            } = II;
            if (pI || rI || mI) return null;
            const EI = Number(JI) - 1;
            if (/^[1-9]$/.test(JI) && EI < WI.length) return {
              type: "setSpeed",
              speed: WI[EI]
            };
            switch (JI.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: iI ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: iI ? 1e3 : 5e3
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
                  type: "chapter", direction: iI ? -1 : 1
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
          }(II);
          null !== JI && null !== eI && null !== DI && (II.preventDefault(), function(II, JI, iI, pI) {
            switch (JI.type) {
              case "togglePlay":
                II.togglePlay();
                break;
              case "seekBy":
                II.seekBy(JI.deltaMs);
                break;
              case "stepFrame":
                II.stepFrame(JI.direction);
                break;
              case "setSpeed":
                II.setSpeed(JI.speed);
                break;
              case "chapter":
                II.goToChapter(JI.direction);
                break;
              case "toggleSkipInactive":
                II.setSkipInactive(!iI.skipInactive);
                break;
              case "toggleFullscreen":
                Ci(pI.root);
                break;
              case "toggleKeys":
                pI.toggleKeys()
            }
          }(eI, JI, DI, {
            root: II.currentTarget,
            toggleKeys: ZI
          }))
        },
        children: [(0, LI.jsxs)("div", {
          ref: wI,
          className: "brv-viewport",
          onClick: () => {
            null === eI || void 0 === eI || eI.togglePlay()
          },
          children: [null !== DI && null !== DI.notice && (0, LI.jsx)("div", {
            className: "brv-overlay",
            children: EI[DI.notice]
          }), null !== eI && qI && yI && (0, LI.jsx)(Zi, {
            controller: eI,
            labels: EI
          })]
        }), null !== eI && null !== DI && (0, LI.jsxs)(LI.Fragment, {
          children: [(0, LI.jsx)(KI, {
            controller: eI,
            frames: eI.frames,
            input: eI.input,
            markers: eI.markers,
            inactiveRanges: eI.inactiveRanges,
            videoGaps: eI.videoGaps,
            labels: EI
          }), eI.chapters.length > 1 && (0, LI.jsx)("div", {
            className: "brv-chapters",
            children: eI.chapters.map((II => (0, LI.jsxs)("button", {
              type: "button",
              className: II === cI ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                eI.seekToPosition(eI.timeline.toPosition(II.startMs))
              },
              children: [II.label, " \xb7 ", HI(II.endMs - II.startMs)]
            }, II.startMs)))
          }), (0, LI.jsxs)("div", {
            className: "brv-controls",
            children: [(0, LI.jsx)(ni, {
              label: DI.playing ? EI.pause : EI.play,
              onClick: () => {
                eI.togglePlay()
              },
              children: (0, LI.jsx)(yi, {
                path: DI.playing ? ci.pause : ci.play
              })
            }), (0, LI.jsxs)("span", {
              className: "brv-time",
              children: [HI(DI.positionMs), " / ", HI(DI.durationMs)]
            }), (0, LI.jsx)("select", {
              className: "brv-speed",
              value: DI.speed,
              title: `${EI.speed} (1-${WI.length})`,
              "aria-label": EI.speed,
              onChange: II => {
                eI.setSpeed(Number(II.target.value))
              },
              children: WI.map((II => (0, LI.jsxs)("option", {
                value: II,
                children: [II, "x"]
              }, II)))
            }), (0, LI.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": DI.skipInactive,
              title: `${EI.skipInactive} (S)`,
              onClick: () => {
                eI.setSkipInactive(!DI.skipInactive)
              },
              children: [(0, LI.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), EI.skipInactive]
            }), yI && (0, LI.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": qI,
              title: `${EI.keys} (I)`,
              onClick: ZI,
              children: [(0, LI.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), EI.keys]
            }), document.fullscreenEnabled && (0, LI.jsx)(ni, {
              label: EI.fullscreen,
              onClick: () => {
                Ci(MI.current)
              },
              children: (0, LI.jsx)(yi, {
                path: ci.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var Ni = iI(8106);
    const Ai = ["bloxd.io", window.location.hostname];

    function Vi(II) {
      let {
        gameAnalyticsId: JI,
        recordingId: iI,
        userContext: rI,
        autoPlay: mI
      } = II;
      const {
        t: EI
      } = (0, cI.D)(), [gI, wI] = (0, pI.useState)({
        status: "loading"
      }), [MI, uI] = (0, pI.useState)(0), xI = (0, pI.useMemo)((() => function(II) {
        return {
          play: II("studio:replayPlay"),
          pause: II("studio:replayPause"),
          speed: II("studio:replaySpeed"),
          skipInactive: II("studio:replaySkipIdle"),
          fullscreen: II("studio:replayFullscreen"),
          tabHidden: II("studio:replayTabHidden"),
          videoFailed: II("studio:replayVideoFailed"),
          nothingToShow: II("studio:replayNothingToShow"),
          videoGap: II("studio:replayVideoGap"),
          error: II("general:error"),
          graphicsCrash: II("studio:replayMarkerGraphicsCrash"),
          death: II("studio:replayMarkerDeath"),
          fps: JI => II("studio:replayFps", {
            fps: JI
          }),
          keys: II("studio:replayKeys"),
          unboundKey: JI => II("studio:replayUnboundKey", {
            key: JI
          }),
          unboundKeys: JI => II("studio:replayUnboundKeys", {
            keys: JI
          })
        }
      }(EI)), [EI]), kI = (0, pI.useMemo)((() => ({
        resourceHosts: Ai,
        loadTelemetryChunk: AI.v,
        refreshUrls: async () => (0, AI.q)(await Ni.e.getReplay(rI, JI, iI)),
        segmentUrls: {
          load: async II => (await Ni.e.getReplaySegmentUrls(rI, JI, iI, II, [])).videoSegments,
          maxSequences: bI.e
        },
        telemetryUrls: {
          load: async II => (await Ni.e.getReplaySegmentUrls(rI, JI, iI, [], II)).telemetrySegments,
          maxSequences: bI.h
        }
      })), [JI, iI]);
      return (0, pI.useEffect)((() => {
        let II = !1;
        return wI({
          status: "loading"
        }), (0, AI.z)({
          getReplay: () => Ni.e.getReplay(rI, JI, iI),
          loadDomEvents: AI.t,
          onPreparing: () => {
            wI({
              status: "preparing"
            })
          },
          wait: II => new Promise((JI => {
            setTimeout(JI, II)
          })),
          isCancelled: () => II
        }).then((JI => {
          if (!II && null !== JI) {
            const II = (0, AI.s)(JI.replay, JI.domEvents, (II => EI("studio:replayVisit", {
              number: II
            })));
            wI({
              status: "loaded",
              value: II
            })
          }
        })).catch((JI => {
          console.error("Failed to load studio replay", JI), II || wI({
            status: "error",
            message: (0, AI.k)(JI, EI("studio:replayLoadFailed"))
          })
        })), () => {
          II = !0
        }
      }), [JI, iI, MI]), "loading" === gI.status ? (0, LI.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, LI.jsx)(CI.d, {})
      }) : "preparing" === gI.status ? (0, LI.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, LI.jsx)(CI.d, {}), EI("studio:replayPreparing")]
      }) : "error" === gI.status ? (0, LI.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [gI.message, (0, LI.jsx)(FI.V, {
          onClick: () => {
            uI((II => II + 1))
          },
          children: EI("general:tryAgain")
        })]
      }) : (0, LI.jsx)(Fi, {
        className: "StudioReplayPlayer",
        data: gI.value,
        labels: xI,
        options: kI,
        autoPlay: mI || MI > 0
      })
    }

    function bi(II) {
      let {
        onPlay: JI
      } = II;
      const {
        t: iI
      } = (0, cI.D)();
      return (0, LI.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": iI("general:play"),
        onClick: JI,
        children: (0, LI.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, LI.jsx)(NI.d, {
            name: "play"
          })
        })
      })
    }
    var Wi = iI(1639);
    const Gi = AI.L.replay,
      ji = AI.L.filters,
      oi = AI.L.endedAt,
      fi = {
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
      si = {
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

    function ti(II) {
      let {
        item: JI,
        selected: iI,
        onSelect: pI
      } = II;
      const {
        t: rI
      } = (0, cI.D)(), EI = (0, AI.m)(JI);
      return (0, LI.jsxs)("button", {
        type: "button",
        className: mI()("StudioReplayListItem", {
          StudioReplayListItemSelected: iI
        }),
        onClick: pI,
        children: [(0, LI.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, LI.jsx)("span", {
            children: (0, AI.j)(JI.startedAtMs)
          }), (0, LI.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: HI(JI.inGameDurationMs)
          })]
        }), EI.length > 0 && (0, LI.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: EI.map((II => (0, LI.jsx)("span", {
            className: mI()("StudioReplayTag", `StudioReplayTag-${II}`),
            children: rI(si[II])
          }, II)))
        })]
      })
    }

    function Si(II) {
      let {
        gameAnalyticsId: JI,
        userContext: iI,
        availability: pI
      } = II;
      const {
        t: rI
      } = (0, cI.D)();
      return "on" === pI ? (0, LI.jsx)(Ti, {
        gameAnalyticsId: JI,
        userContext: iI
      }) : "failed" === pI ? (0, LI.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, LI.jsx)(NI.d, {
          name: "face-dizzy"
        }), rI("studio:replaysStartFailed"), (0, LI.jsx)(FI.V, {
          onClick: () => {
            yI.e.startNow()
          },
          children: rI("general:tryAgain")
        })]
      }) : (0, LI.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, LI.jsx)(CI.d, {})
      })
    }

    function Ti(II) {
      var JI, iI;
      let {
        gameAnalyticsId: rI,
        userContext: EI
      } = II;
      const {
        t: gI
      } = (0, cI.D)(), wI = function(II, JI) {
        const {
          t: iI
        } = (0, cI.D)(), [rI, mI] = (0, pI.useState)({
          status: "loading"
        });
        return (0, pI.useEffect)((() => {
          let pI = !1;
          return mI({
            status: "loading"
          }), Ni.e.listReplays(JI, II).then((II => {
            pI || mI({
              status: "loaded",
              value: II
            })
          })).catch((II => {
            console.error("Failed to list studio replays", II), pI || mI({
              status: "error",
              message: (0, AI.k)(II, iI("studio:replaysLoadFailed"))
            })
          })), () => {
            pI = !0
          }
        }), [II]), rI
      }(rI, EI), [MI, uI] = (0, nI.m)(), xI = (0, AI.D)(MI.get(ji)), kI = (0, AI.C)(MI.get(oi)), eI = MI.get(Gi), PI = "loaded" === wI.status ? (0, AI.d)(wI.value.recordings, xI, kI) : [], DI = "loaded" === wI.status ? (0, AI.P)(wI.value.recordings, PI, eI) : [], XI = null !== (JI = null !== eI && void 0 !== eI ? eI : null === (iI = DI[0]) || void 0 === iI ? void 0 : iI.recordingId) && void 0 !== JI ? JI : null, [HI, qI] = (0, pI.useState)(eI), [hI, ZI] = (0, pI.useState)(!1), KI = (0, pI.useRef)(null), yI = (0, pI.useRef)(null !== eI), bI = (0, pI.useRef)(null);

      function WI(II) {
        II === HI && II === XI || (bI.current = null, yI.current = !0, ZI(!0), qI(II), uI((JI => {
          (0, nI.i)(JI, Gi, II)
        }), {
          push: !0
        }))
      }

      function GI(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        XI !== HI && (bI.current = XI), uI((iI => {
          (0, nI.i)(iI, Gi, XI), (0, nI.i)(iI, ji, (0, AI.i)(II)), JI && (0, nI.i)(iI, oi, null)
        }))
      }
      if ((0, pI.useEffect)((() => {
          null !== eI && eI !== bI.current && qI(eI)
        }), [eI]), (0, pI.useEffect)((() => {
          yI.current && null !== KI.current && (yI.current = !1, KI.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [HI, wI.status]), "loading" === wI.status) return (0, LI.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, LI.jsx)(CI.d, {})
      });
      if ("error" === wI.status) return (0, LI.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, LI.jsx)(NI.d, {
          name: "face-dizzy"
        }), wI.message]
      });
      const {
        recordings: jI,
        dailyQuota: oI
      } = wI.value;
      if (0 === jI.length) return (0, LI.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, LI.jsx)(NI.d, {
          name: "video"
        }), gI(0 === oI ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const fI = AI.H.filter((II => jI.some((JI => (0, AI.A)(JI, II))))),
        sI = XI !== HI;
      return (0, LI.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, LI.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== kI && (0, LI.jsxs)(FI.V, {
            active: !0,
            onClick: () => {
              GI(xI, !0)
            },
            children: [gI("studio:replaysFilterEndedAt", {
              minutes: (0, VI.v)(kI.minute, kI.orLonger ? kI.minute : 1 / 0)
            }), (0, LI.jsx)(NI.d, {
              name: "xmark"
            })]
          }), fI.map((II => (0, LI.jsx)(FI.V, {
            active: xI.includes(II),
            onClick: () => {
              ! function(II) {
                GI(xI.includes(II) ? xI.filter((JI => JI !== II)) : [...xI, II])
              }(II)
            },
            children: gI(fi[II])
          }, II))), oI > 0 && (0, LI.jsx)("span", {
            className: "StudioReplaysQuota",
            children: gI("studio:replaysQuota", {
              count: oI
            })
          })]
        }), (0, LI.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, LI.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === PI.length && (0, LI.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [gI("studio:replaysNoMatch"), (0, LI.jsx)(FI.V, {
                onClick: () => {
                  GI([], !0)
                },
                children: gI("studio:replaysClearFilters")
              })]
            }), DI.map((II => (0, LI.jsx)(ti, {
              item: II,
              selected: II.recordingId === XI,
              onSelect: () => {
                WI(II.recordingId)
              }
            }, II.recordingId)))]
          }), null !== XI && (0, LI.jsxs)(Wi.d, {
            level: 2,
            surface: "page",
            ref: KI,
            className: mI()("StudioReplayViewer", {
              StudioReplayViewerWaiting: sI
            }),
            children: [!sI && (0, LI.jsx)(Vi, {
              gameAnalyticsId: rI,
              recordingId: XI,
              userContext: EI,
              autoPlay: hI
            }, XI), sI && (0, LI.jsx)(bi, {
              onPlay: () => {
                WI(XI)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);