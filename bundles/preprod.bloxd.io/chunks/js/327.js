export const id = 327;
export const ids = [327];
export const modules = {
  44133: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => Ls
    });
    var WI = sI(73),
      QI = sI(1368),
      TI = sI.n(QI);
    const eI = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      gI = 3e3;

    function MI(II) {
      return II.down && II.inPlay && !II.bound
    }

    function OI(II, RI) {
      let sI = 0,
        WI = II.length;
      for (; sI < WI;) {
        const QI = sI + WI >> 1;
        II[QI].atMs <= RI ? sI = QI + 1 : WI = QI
      }
      return sI - 1
    }

    function lI(II) {
      let {
        code: RI,
        unbound: sI
      } = II;
      return `${RI}:${sI}`
    }

    function AI(II, RI) {
      return RI[1] - II[1] || (II[0] < RI[0] ? -1 : 1)
    }
    const cI = {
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

    function zI(II) {
      var RI;
      const sI = cI[II];
      if (void 0 !== sI) return sI;
      const WI = null !== (RI = /^(?:Key|Digit)(.)$/.exec(II)) && void 0 !== RI ? RI : /^Numpad(.+)$/.exec(II);
      return null !== WI ? II.startsWith("Numpad") ? `Num ${WI[1]}` : WI[1] : II
    }
    const JI = 250,
      qI = 60;
    var XI = sI(1575);
    const wI = 6;

    function EI(II) {
      const RI = Math.max(0, Math.floor(II / 1e3)),
        sI = Math.floor(RI / 3600),
        WI = Math.floor(RI % 3600 / 60),
        QI = String(RI % 60).padStart(2, "0");
      return sI > 0 ? `${sI}:${String(WI).padStart(2,"0")}:${QI}` : `${WI}:${QI}`
    }

    function kI(II, RI) {
      return getComputedStyle(II).getPropertyValue(RI).trim()
    }

    function bI(II, RI) {
      switch (II.kind) {
        case "note":
          return II.label;
        case "hidden":
          return RI.tabHidden;
        default:
          return RI[II.kind]
      }
    }

    function xI(II) {
      let {
        draw: RI,
        className: sI
      } = II;
      const QI = (0, WI.useRef)(null);
      return (0, WI.useEffect)((() => {
        const II = QI.current,
          sI = II.getContext("2d");
        if (null === RI || null === sI) return;
        const {
          clientWidth: WI,
          clientHeight: TI
        } = II, eI = window.devicePixelRatio;
        II.width = Math.round(WI * eI), II.height = Math.round(TI * eI), sI.setTransform(eI, 0, 0, eI, 0, 0), RI(sI, WI, TI, II)
      }), [RI]), (0, XI.jsx)("canvas", {
        ref: QI,
        className: sI
      })
    }

    function SI(II) {
      let {
        controller: RI,
        frames: sI,
        input: QI,
        markers: TI,
        inactiveRanges: eI,
        videoGaps: OI,
        labels: lI
      } = II;
      const {
        timeline: cI
      } = RI, SI = (0, WI.useRef)(null), [HI, pI] = (0, WI.useState)(0), [vI, KI] = (0, WI.useState)(null), rI = (0, WI.useRef)(null), dI = Math.max(1, cI.durationMs);
      ! function(II, RI, sI) {
        (0, WI.useEffect)((() => {
          let WI = 0,
            QI = NaN;
          const TI = () => {
            var eI;
            WI = requestAnimationFrame(TI);
            const gI = (null !== (eI = RI.current) && void 0 !== eI ? eI : II.getPositionMs()) / Math.max(1, II.timeline.durationMs) * 100;
            gI !== QI && (QI = gI, sI.current.style.setProperty("--brv-position", `${gI}%`))
          };
          return TI(), () => {
            cancelAnimationFrame(WI)
          }
        }), [II])
      }(RI, rI, SI), (0, WI.useEffect)((() => {
        const II = SI.current,
          RI = new ResizeObserver((() => {
            pI(II.clientWidth)
          }));
        return RI.observe(II), () => {
          RI.disconnect()
        }
      }), []);
      const jI = (0, WI.useMemo)((() => 0 === HI ? null : function(II, RI, sI) {
          const WI = Math.max(1, Math.min(sI, Math.floor(RI.durationMs / JI))),
            QI = RI.durationMs / WI,
            TI = new Array(WI).fill(0);
          for (const eI of II) RI.contains(eI.atMs) && TI[Math.min(WI - 1, Math.floor(RI.toPosition(eI.atMs) / QI))]++;
          return {
            bucketMs: QI,
            fps: TI.map((II => 0 === II ? null : 1e3 * II / QI))
          }
        }(sI, cI, Math.round(HI))), [sI, cI, HI]),
        nI = RI.lowFps,
        ZI = (0, WI.useMemo)((() => null === jI ? null : (II, RI, sI, WI) => {
          ! function(II, RI, sI, WI, QI, TI) {
            II.clearRect(0, 0, sI, WI);
            const eI = sI / RI.fps.length;
            RI.fps.forEach(((RI, sI) => {
              if (null === RI) return;
              const gI = Math.max(1, Math.min(RI, qI) / qI * WI);
              II.fillStyle = RI < QI ? TI.lowFps : TI.fps, II.fillRect(sI * eI, WI - gI, Math.max(1, eI), gI)
            }))
          }(II, jI, RI, sI, nI, {
            fps: kI(WI, "--brv-fps"),
            lowFps: kI(WI, "--brv-low-fps")
          })
        }), [jI, nI]),
        LI = (0, WI.useMemo)((() => {
          if (0 === HI || !QI.inputRecorded) return null;
          const II = function(II, RI, sI) {
            const WI = Math.max(1, RI.durationMs) / sI,
              QI = new Array(sI).fill(0),
              TI = new Array(sI).fill(0);
            for (const eI of II) {
              if (!eI.down || !RI.contains(eI.atMs)) continue;
              const II = Math.min(sI - 1, Math.floor(RI.toPosition(eI.atMs) / WI));
              QI[II]++, MI(eI) && TI[II]++
            }
            return {
              presses: QI,
              unbound: TI
            }
          }(QI.keys, cI, Math.max(1, Math.round(HI)));
          return (RI, sI, WI, QI) => {
            ! function(II, RI, sI, WI, QI) {
              II.clearRect(0, 0, sI, WI);
              const TI = sI / RI.presses.length;
              RI.presses.forEach(((sI, eI) => {
                if (0 === sI) return;
                const gI = RI.unbound[eI] > 0;
                II.globalAlpha = gI ? 1 : Math.min(1, .35 + .15 * sI), II.fillStyle = gI ? QI.unbound : QI.presses, II.fillRect(eI * TI, 0, Math.max(gI ? 2 : 1, TI), WI)
              })), II.globalAlpha = 1
            }(RI, II, sI, WI, {
              presses: kI(QI, "--brv-key-press"),
              unbound: kI(QI, "--brv-key-unbound")
            })
          }
        }), [QI, cI, HI]),
        CI = (0, WI.useMemo)((() => function(II) {
          const RI = [];
          for (const WI of II) {
            var sI;
            if (!MI(WI)) continue;
            let II = RI.at(-1);
            (void 0 === II || WI.atMs - II.endMs > gI) && (II = {
              startMs: WI.atMs,
              endMs: WI.atMs,
              counts: new Map
            }, RI.push(II)), II.endMs = WI.atMs, II.counts.set(WI.code, (null !== (sI = II.counts.get(WI.code)) && void 0 !== sI ? sI : 0) + 1)
          }
          return RI.map((II => {
            let {
              startMs: RI,
              endMs: sI,
              counts: WI
            } = II;
            return {
              startMs: RI,
              endMs: sI,
              keys: [...WI].sort(AI)
            }
          }))
        }(QI.keys.filter((II => cI.contains(II.atMs))))), [QI.keys, cI]),
        FI = II => cI.toPosition(II) / dI * 100,
        iI = II => FI(II) / 100 * HI,
        mI = II => {
          const RI = SI.current.getBoundingClientRect();
          return {
            px: II - RI.left,
            positionMs: Math.max(0, Math.min(RI.width, II - RI.left)) / RI.width * dI
          }
        },
        VI = null === vI || 0 === HI ? null : {
          px: vI,
          positionMs: Math.max(0, Math.min(HI, vI)) / HI * dI
        },
        DI = null === VI || null === jI ? null : function(II, RI) {
          const sI = Math.max(0, Math.min(II.fps.length - 1, Math.floor(RI / II.bucketMs))),
            WI = II.fps[sI];
          return null === WI ? null : Math.round(WI)
        }(jI, VI.positionMs),
        BI = null !== VI && OI.some((II => VI.px >= iI(II.startMs) && VI.px < iI(II.endMs))),
        tI = null === VI ? void 0 : TI.find((II => {
          var RI;
          return VI.px >= iI(II.atMs) - wI && VI.px <= iI(null !== (RI = II.endMs) && void 0 !== RI ? RI : II.atMs) + wI
        })),
        fI = null === VI ? void 0 : CI.find((II => VI.px >= iI(II.startMs) - wI && VI.px <= iI(II.endMs) + wI));
      return (0, XI.jsxs)("div", {
        ref: SI,
        className: QI.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: II => {
          II.currentTarget.setPointerCapture(II.pointerId);
          const RI = mI(II.clientX);
          KI(RI.px), rI.current = RI.positionMs
        },
        onPointerMove: II => {
          const RI = mI(II.clientX);
          KI(RI.px), null !== rI.current && (rI.current = RI.positionMs)
        },
        onPointerUp: II => {
          null !== rI.current && (RI.seekToPosition(mI(II.clientX).positionMs), rI.current = null)
        },
        onPointerCancel: () => {
          rI.current = null, KI(null)
        },
        onPointerLeave: () => {
          KI(null)
        },
        children: [(0, XI.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, XI.jsx)(xI, {
            draw: ZI,
            className: "brv-seekbar-canvas"
          }), eI.map((II => {
            const RI = FI(II.startMs);
            return (0, XI.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${RI}%`,
                width: FI(II.endMs) - RI + "%"
              }
            }, II.startMs)
          })), OI.map((II => {
            const RI = FI(II.startMs);
            return (0, XI.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${RI}%`,
                width: FI(II.endMs) - RI + "%"
              }
            }, II.startMs)
          })), (0, XI.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== VI && (0, XI.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: VI.px
            }
          })]
        }), QI.inputRecorded && (0, XI.jsx)(xI, {
          draw: LI,
          className: "brv-seekbar-input"
        }), (0, XI.jsx)("div", {
          className: "brv-seekbar-markers",
          children: TI.map(((II, RI) => {
            var sI;
            const WI = FI(II.atMs),
              QI = void 0 !== II.endMs;
            return (0, XI.jsx)("div", {
              className: `brv-marker brv-marker-${II.kind}${QI?" brv-marker-range":""}`,
              style: {
                left: `${WI}%`,
                width: QI ? FI(null !== (sI = II.endMs) && void 0 !== sI ? sI : II.atMs) - WI + "%" : void 0
              }
            }, RI)
          }))
        }), (0, XI.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== VI && (0, XI.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: VI.px
          },
          children: [EI(VI.positionMs), null !== DI && ` \xb7 ${lI.fps(DI)}`, void 0 !== tI && ` \xb7 ${bI(tI,lI)}`, BI && ` \xb7 ${lI.videoGap}`, void 0 !== fI && ` \xb7 ${lI.unboundKeys((YI=fI.keys,YI.map((II=>{let[RI,sI]=II;return sI>1?`${zI(RI)} \xd7${sI}`:zI(RI)})).join(", ")))}`]
        })]
      });
      var YI
    }
    var HI = sI(6208),
      pI = sI(1468),
      vI = sI(6051),
      KI = sI(1845),
      rI = sI(1829),
      dI = sI(1747),
      jI = sI(8257),
      nI = sI(6737),
      ZI = sI(6735);
    const LI = [.5, 1, 2, 4, 8, 16];
    var CI = sI(44137);

    function FI(II) {
      const RI = II.filter((II => II.endMs > II.startMs)).sort(((II, RI) => II.startMs - RI.startMs)),
        sI = [];
      for (const WI of RI) {
        const II = sI.at(-1);
        void 0 !== II && WI.startMs <= II.endMs ? II.endMs = Math.max(II.endMs, WI.endMs) : sI.push({
          ...WI
        })
      }
      return sI
    }
    class iI {
      constructor(II) {
        this.AX = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.AX = FI(II), this.positionStarts = [];
        let RI = 0;
        for (const sI of this.AX) this.positionStarts.push(RI), RI += sI.endMs - sI.startMs;
        this.durationMs = RI
      }
      get startMs() {
        var II, RI;
        return null !== (II = null === (RI = this.AX[0]) || void 0 === RI ? void 0 : RI.startMs) && void 0 !== II ? II : 0
      }
      get endMs() {
        var II, RI;
        return null !== (II = null === (RI = this.AX.at(-1)) || void 0 === RI ? void 0 : RI.endMs) && void 0 !== II ? II : 0
      }
      toPosition(II) {
        for (let RI = 0; RI < this.AX.length; RI++) {
          const sI = this.AX[RI];
          if (II < sI.endMs) return this.positionStarts[RI] + Math.max(0, II - sI.startMs)
        }
        return this.durationMs
      }
      toTime(II) {
        const RI = Math.max(0, Math.min(this.durationMs, II));
        for (let sI = this.AX.length - 1; sI >= 0; sI--)
          if (RI >= this.positionStarts[sI]) return this.AX[sI].startMs + (RI - this.positionStarts[sI]);
        return this.startMs
      }
      contains(II) {
        return this.AX.some((RI => II >= RI.startMs && II < RI.endMs))
      }
      nextPlayableTime(II) {
        for (const RI of this.AX) {
          if (II < RI.startMs) return RI.startMs;
          if (II < RI.endMs) return II
        }
        return null
      }
    }

    function mI(II) {
      return [...II].sort(((II, RI) => II.startMs - RI.startMs))
    }

    function VI(II, RI) {
      let sI = 1 / 0,
        WI = -1 / 0;
      const QI = II => {
        sI = Math.min(sI, II), WI = Math.max(WI, II)
      };
      for (const TI of [...II.videoSegments, ...II.telemetryChunks]) QI(TI.startMs), QI(TI.endMs);
      for (const TI of II.domEvents) QI(RI.toEpoch(TI.timestamp));
      return sI < WI ? {
        startMs: sI,
        endMs: WI
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class DI {
      constructor(II, RI) {
        this.wallNowMs = RI, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = II, this.anchorWallMs = RI()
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
    const BI = "bloxd-clock";
    class tI {
      constructor(II) {
        this.samples = void 0, this.samples = [];
        for (const sI of II) {
          var RI;
          const II = sI.data;
          sI.type === CI.e.Custom && (null === II || void 0 === II ? void 0 : II.tag) === BI && "number" === typeof(null === (RI = II.payload) || void 0 === RI ? void 0 : RI.epochMs) && this.samples.push({
            domMs: sI.timestamp,
            offsetMs: II.payload.epochMs - sI.timestamp
          })
        }
        this.samples.sort(((II, RI) => II.domMs - RI.domMs))
      }
      toEpoch(II) {
        return II + this.offsetAtDom(II)
      }
      toDom(II) {
        return II - this.offsetAtDom(II)
      }
      offsetAtDom(II) {
        var RI, sI;
        let WI = 0,
          QI = this.samples.length - 1;
        for (; WI < QI;) {
          const RI = Math.ceil((WI + QI) / 2);
          this.samples[RI].domMs <= II ? WI = RI : QI = RI - 1
        }
        return null !== (RI = null === (sI = this.samples[WI]) || void 0 === sI ? void 0 : sI.offsetMs) && void 0 !== RI ? RI : 0
      }
    }
    const fI = new Set([CI.h.MouseMove, CI.h.MouseInteraction, CI.h.Scroll, CI.h.Input, CI.h.TouchMove, CI.h.Drag]),
      YI = "bloxd-active",
      UI = "player_death",
      GI = "error",
      uI = {
        $exception: "error",
        [GI]: "error",
        death: "death",
        [UI]: "death"
      };

    function NI(II, RI, sI) {
      return function(II, RI) {
        const sI = [];
        for (const WI of II) {
          let II = WI.startMs;
          for (const QI of RI) QI.endMs <= II || QI.startMs >= WI.endMs || (QI.startMs > II && sI.push({
            startMs: II,
            endMs: QI.startMs
          }), II = Math.max(II, QI.endMs));
          II < WI.endMs && sI.push({
            startMs: II,
            endMs: WI.endMs
          })
        }
        return sI
      }(function(II) {
        const RI = [];
        for (const sI of II) {
          const II = RI.at(-1);
          void 0 !== II && sI.atMs - II.endMs <= 5e3 ? II.endMs = sI.atMs : RI.push({
            startMs: sI.atMs,
            endMs: sI.atMs
          })
        }
        return RI
      }(II), FI([...RI, ...sI])).filter((II => II.endMs - II.startMs >= 1e3))
    }

    function aI(II) {
      var RI, sI, WI;
      return II.type === CI.e.IncrementalSnapshot ? fI.has(null !== (sI = null === (WI = II.data) || void 0 === WI ? void 0 : WI.source) && void 0 !== sI ? sI : -1) : II.type === CI.e.Custom && (null === (RI = II.data) || void 0 === RI ? void 0 : RI.tag) === YI
    }

    function oI(II, RI) {
      const sI = [];
      for (const eI of II)
        if (eI.type === CI.e.Custom) {
          var WI;
          const II = null === (WI = eI.data) || void 0 === WI ? void 0 : WI.tag,
            QI = void 0 === II ? void 0 : uI[II];
          void 0 !== QI && sI.push({
            kind: QI,
            atMs: RI.toEpoch(eI.timestamp)
          })
        } else if (eI.type === CI.e.Plugin) {
        var QI, TI;
        const II = eI.data;
        "rrweb/console@1" !== (null === II || void 0 === II ? void 0 : II.plugin) || "error" !== (null === (QI = II.payload) || void 0 === QI ? void 0 : QI.level) && "assert" !== (null === (TI = II.payload) || void 0 === TI ? void 0 : TI.level) || sI.push({
          kind: "error",
          atMs: RI.toEpoch(eI.timestamp)
        })
      }
      return sI
    }
    const PI = 3e6;
    class yI {
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : PI;
        this.fetchUrls = II, this.onUrls = RI, this.wallNowMs = sI, this.refreshableAfterMs = WI, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = sI()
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
        const RI = this.wallNowMs();
        this.lastRefreshWallMs = RI;
        let sI = !1;
        II().then((II => {
          this.destroyed || (this.urlsFetchedAtWallMs = RI, this.onUrls(II))
        })).catch((II => {
          console.error("Failed to refresh the replay's URLs.", II), sI = !0
        })).finally((() => {
          this.inFlight = !1, sI && this.request()
        }))
      }
    }
    class hI {
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : PI;
        this.source = II, this.description = RI, this.wallNowMs = sI, this.refreshableAfterMs = WI, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(II) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const RI = this.wallNowMs();
        for (const sI of II) this.entries.set(sI.sequence, {
          urls: sI,
          fetchedAtWallMs: RI
        })
      }
      get(II) {
        const RI = this.getFresh(II);
        return null !== RI ? RI : null === this.source || this.unavailable.has(II) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(II) {
        return null === this.getFresh(II) && !this.unavailable.has(II)
      }
      request(II) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const RI = II.filter((II => this.needs(II)));
        RI.length > 0 && this.fetch(this.source, RI.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(II) {
        const RI = this.entries.get(II);
        return void 0 === RI ? null : null === this.source || this.wallNowMs() - RI.fetchedAtWallMs < this.refreshableAfterMs ? RI.urls : null
      }
      fetch(II, RI) {
        this.inFlight = !0;
        const sI = this.wallNowMs();
        II.load(RI).then((II => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const WI = new Set;
          for (const RI of II) this.entries.set(RI.sequence, {
            urls: RI,
            fetchedAtWallMs: sI
          }), WI.add(RI.sequence);
          for (const sI of RI) WI.has(sI) || (console.warn(`Replay sequence ${sI} has no ${this.description}.`), this.unavailable.add(sI))
        })).catch((II => {
          console.error(`Failed to fetch the replay's ${this.description}.`, II), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class IR {
      constructor(II, RI, sI, WI) {
        let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          eI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : PI;
        this.load = RI, this.onLoaded = sI, this.onFailed = WI, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = RR([]), this.hidden = [], this.destroyed = !1, this.chunks = [...II].sort(((II, RI) => II.startMs - RI.startMs)).map((II => ({
          chunk: II,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new hI(QI, "telemetry URLs", TI, eI), this.urls.reset(WR(II))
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
      update(II, RI, sI) {
        if (null === this.load || this.destroyed) return;
        const WI = RI.toPosition(II),
          QI = RI.toTime(WI - 1e4),
          TI = RI.toTime(WI + 6e4 * Math.max(1, sI)),
          eI = RI.toTime(WI + 12e4 * Math.max(1, sI)),
          gI = this.chunks.filter((II => "idle" === II.status && II.chunk.endMs >= QI && II.chunk.startMs <= eI)).sort(((RI, sI) => QR(II, RI.chunk) - QR(II, sI.chunk)));
        this.urls.request(gI.flatMap((II => {
          var RI;
          let {
            chunk: sI
          } = II;
          return null !== (RI = sI.sequence) && void 0 !== RI ? RI : []
        })));
        for (const MI of gI) {
          if (this.loading >= 3) return;
          const II = MI.chunk.startMs <= TI ? this.getUrl(MI.chunk) : null;
          null !== II && this.startLoad(MI, II, this.load)
        }
      }
      replaceUrls(II) {
        this.urls.reset(WR(II));
        for (const RI of this.chunks) {
          const sI = II.find((II => II.startMs === RI.chunk.startMs && II.endMs === RI.chunk.endMs));
          void 0 !== sI && (RI.chunk = sI, "failed" === RI.status && (RI.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(II) {
        var RI;
        if (void 0 === II.sequence) return null !== (RI = II.url) && void 0 !== RI ? RI : null;
        const sI = this.urls.get(II.sequence);
        return "string" === typeof sI ? null : sI.url
      }
      startLoad(II, RI, sI) {
        II.status = "loading", II.attempts++, this.loading++, sI(RI).then((RI => {
          this.destroyed || (II.status = "loaded", II.telemetry = RI, this.merge(), this.onLoaded())
        })).catch((RI => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${II.chunk.startMs}-${II.chunk.endMs}.`, RI), II.status = II.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const II = [];
        let RI = !1;
        for (const WI of this.chunks) {
          const sI = II.at(-1);
          if (null === WI.telemetry) {
            RI = !1;
            continue
          }
          const QI = sR(WI.telemetry, WI.chunk);
          void 0 !== sI && RI && WI.chunk.startMs <= sI.endMs + 1e3 ? (sI.telemetry.push(QI), sI.endMs = WI.chunk.endMs) : (II.push({
            telemetry: [QI],
            endMs: WI.chunk.endMs
          }), RI = !0)
        }
        const sI = II.map((II => function(II, RI) {
          const sI = II.actions.at(-1);
          if (void 0 === sI || 0 === sI.bits) return II;
          return {
            ...II,
            actions: [...II.actions, {
              atMs: RI,
              bits: 0
            }]
          }
        }(RR(II.telemetry), II.endMs)));
        this.merged = RR(sI), this.hidden = sI.flatMap(((RI, sI) => function(II, RI) {
          const sI = [];
          let WI = null;
          for (const {
              atMs: QI,
              event: TI
            }
            of II.events) "hidden" === TI && null === WI ? WI = QI : "visible" === TI && null !== WI && (sI.push({
            startMs: WI,
            endMs: QI
          }), WI = null);
          return null !== WI && sI.push({
            startMs: WI,
            endMs: RI
          }), FI(sI)
        }(RI, II[sI].endMs)))
      }
    }

    function RR(II) {
      return {
        inputRecorded: II.some((II => II.keys.length > 0)),
        frames: II.flatMap((II => II.frames)),
        states: II.flatMap((II => II.states)),
        events: II.flatMap((II => II.events)),
        actions: II.flatMap((II => II.actions)),
        keys: II.flatMap((II => II.keys))
      }
    }

    function sR(II, RI) {
      const {
        actions: sI
      } = II;
      return !II.inputRecorded || sI.length > 0 && sI[0].atMs <= RI.startMs + 1 ? II : {
        ...II,
        actions: [{
          atMs: RI.startMs,
          bits: 0
        }, ...sI]
      }
    }

    function WR(II) {
      return II.flatMap((II => {
        let {
          sequence: RI,
          url: sI
        } = II;
        return void 0 === RI || void 0 === sI ? [] : [{
          sequence: RI,
          url: sI
        }]
      }))
    }

    function QR(II, RI) {
      return II < RI.startMs ? RI.startMs - II : II > RI.endMs ? 2 * (II - RI.endMs) : 0
    }
    class TR {
      constructor(II, RI, sI, WI) {
        this.data = II, this.domClock = RI, this.timeline = sI, this.options = WI, this.telemetry = void 0, this.activityTimes = void 0, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.activityTimes = function(II, RI) {
          return II.filter(aI).map((II => RI.toEpoch(II.timestamp)))
        }(II.domEvents, RI), this.telemetry = new IR(II.telemetryChunks, WI.loadTelemetryChunk, (() => {
          this.rebuild()
        }), WI.onTelemetryFailed, WI.telemetryUrls), this.rebuild()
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
      update(II, RI) {
        this.telemetry.update(II, this.timeline, RI)
      }
      replaceTelemetryUrls(II) {
        this.telemetry.replaceUrls(II)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(II) {
        return this.telemetry.hiddenRanges.some(eR(II))
      }
      isVideoGapAt(II) {
        return this.videoGapRanges.some(eR(II))
      }
      rebuild() {
        const II = this.telemetry.telemetry,
          RI = this.telemetry.hiddenRanges;
        this.videoGapRanges = NI(II.frames, this.data.videoSegments, RI), this.inactiveRangeList = function(II, RI, sI, WI) {
          const QI = [...RI];
          if (II.length > 0) {
            const RI = [sI.startMs, ...II, sI.endMs];
            for (let II = 1; II < RI.length; II++) {
              const sI = RI[II - 1],
                TI = RI[II] - 1e3;
              TI - sI >= WI && QI.push({
                startMs: sI,
                endMs: TI
              })
            }
          }
          return FI(QI).filter((II => II.endMs - II.startMs >= WI))
        }(this.activityTimes, RI, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(II) {
          const {
            timeline: RI
          } = II;
          return [...oI(II.domEvents, II.domClock), ...II.telemetry.events.filter((II => {
            let {
              event: RI
            } = II;
            return "contextLost" === RI
          })).map((II => {
            let {
              atMs: RI
            } = II;
            return {
              kind: "graphicsCrash",
              atMs: RI
            }
          })), ...II.hidden.map((II => ({
            kind: "hidden",
            atMs: II.startMs,
            endMs: II.endMs
          }))), ...II.extraMarkers].filter((II => II.atMs >= RI.startMs && II.atMs <= RI.endMs && (RI.contains(II.atMs) || RI.contains(II.atMs - 1)))).sort(((II, RI) => II.atMs - RI.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: II,
          extraMarkers: this.data.markers,
          hidden: RI,
          timeline: this.timeline
        })
      }
    }

    function eR(II) {
      return RI => II >= RI.startMs && II < RI.endMs
    }
    class gR {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (II, RI, sI) => {
            let {
              replayer: WI
            } = sI;
            this.record(II), RI && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(WI)
            })))
          }
        }
      }
      settle(II) {
        const RI = II.iframe.contentDocument;
        if (null === RI || void 0 === RI || !RI.documentElement.classList.contains("rrweb-paused")) return;
        const sI = II.getMetaData().startTime + II.getCurrentTime();
        ! function(II, RI, sI, WI) {
          for (const QI of II) {
            const II = QI.effect,
              TI = sI.get(RI.getId(II.target)),
              eI = void 0 === TI ? 1 / 0 : WI - TI,
              gI = Math.min(Math.max(eI, Number(QI.currentTime)), Number(II.getComputedTiming().endTime));
            Number.isFinite(gI) && (QI.currentTime = gI)
          }
        }(RI.getAnimations(), II.getMirror(), this.addedAt, sI)
      }
      record(II) {
        if (II.type === CI.e.FullSnapshot) this.addedAt.clear();
        else if (II.type === CI.e.IncrementalSnapshot && II.data.source === CI.h.Mutation) {
          for (const {
              id: RI
            }
            of II.data.removes) this.addedAt.delete(RI);
          for (const {
              node: RI
            }
            of II.data.adds) this.addedAt.set(RI.id, II.timestamp)
        }
      }
    }
    const MR = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      OR = new Set(["srcset", "imagesrcset"]),
      lR = new Set(["to", "from", "by", "values"]),
      AR = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      cR = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      zR = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      JR = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      qR = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      XR = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      wR = /^data:image\/(?!svg)/i,
      ER = "about:invalid";

    function kR(II, RI) {
      let {
        hosts: sI
      } = RI, WI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const QI = II.trim();
      if (/[\\\u0000-\u001f]/.test(QI)) return !1;
      if (!XR.test(QI)) return !0;
      let TI;
      try {
        TI = new URL(QI.startsWith("//") ? `https:${QI}` : QI)
      } catch {
        return !1
      }
      return "data:" === TI.protocol ? WI ? "text/css" !== QI.slice(5).split(/[,;]/)[0].trim().toLowerCase() : wR.test(QI) : "blob:" === TI.protocol || ("http:" === TI.protocol || "https:" === TI.protocol) && sI.some((II => TI.hostname === II || TI.hostname.endsWith(`.${II}`)))
    }

    function bR(II, RI) {
      return II.replace(cR, (function(II) {
        for (var sI = arguments.length, WI = new Array(sI > 1 ? sI - 1 : 0), QI = 1; QI < sI; QI++) WI[QI - 1] = arguments[QI];
        if (kR(WI.slice(0, 7).find((II => "string" === typeof II)), RI, !0)) return II;
        const TI = II.slice(0, 4).toLowerCase();
        return "url(" === TI ? `url("${ER}")` : "@imp" === TI ? `@import "${ER}"` : `"${ER}"`
      }))
    }

    function xR(II) {
      return qR.test(II.replace(cR, '""'))
    }

    function SR(II) {
      let RI = "between";
      for (let sI = 0; sI < II.length; sI++) {
        const WI = II[sI];
        if ("/" === WI && "*" === II[sI + 1]) {
          if (sI = II.indexOf("*/", sI + 2), -1 === sI) return "open";
          sI++, RI = "between"
        } else if ('"' === WI || "'" === WI) {
          for (sI++; sI < II.length && II[sI] !== WI && !/[\n\r\f]/.test(II[sI]); sI++) "\\" === II[sI] && sI++;
          if (sI >= II.length) return "open";
          RI = "token"
        } else "\\" === WI ? (sI++, RI = "token") : ";" === WI || "{" === WI || "}" === WI ? RI = "between" : /\s/.test(WI) || (RI = "token")
      }
      return RI
    }

    function HR(II, RI) {
      const sI = bR(II, RI);
      if (xR(sI) || "open" === SR(sI)) return "";
      if (!sI.includes("\\")) return sI;
      const WI = function(II) {
        return II.replace(JR, ((II, RI, sI) => void 0 !== RI ? String.fromCodePoint(Math.min(parseInt(RI, 16), 1114111)) : null !== sI && void 0 !== sI ? sI : ""))
      }(sI);
      return bR(WI, RI) !== WI || xR(WI) ? "" : sI
    }

    function pR(II, RI) {
      const sI = zR.test(II) ? HR(II, RI) : II;
      return sI.split("/* rr_split */").every((II => "between" === SR(II))) ? sI : ""
    }

    function vR(II, RI, sI) {
      if ("string" === typeof RI) {
        const WI = II.toLowerCase();
        if (AR.has(WI)) return null;
        if (OR.has(WI)) return function(II, RI) {
          return II.split(",").every((II => {
            const sI = II.trim().split(/\s+/)[0];
            return void 0 === sI || "" === sI || kR(sI, RI)
          }))
        }(RI, sI) ? RI : null;
        if (lR.has(WI)) {
          return RI.split(";").every((II => kR(II, sI))) ? vR("", RI, sI) : null
        }
        return MR.has(WI) ? kR(RI, sI) ? RI : null : "_csstext" === WI ? pR(RI, sI) : zR.test(RI) ? HR(RI, sI) : RI
      }
      if (Array.isArray(RI)) return RI.map((II => vR("", II, sI)));
      if (null !== RI && "object" === typeof RI) {
        const WI = "style" === II.toLowerCase(),
          QI = {};
        for (const [II, eI] of Object.entries(RI)) QI[II] = vR(WI ? "" : II, eI, sI);
        const {
          id: TI
        } = QI;
        if ("number" === typeof TI && sI.styleTextIds.has(TI))
          for (const II of ["textContent", "value"]) {
            const RI = QI[II];
            "string" === typeof RI && (QI[II] = pR(RI, sI))
          }
        return QI
      }
      return RI
    }

    function KR(II, RI) {
      const sI = (II, WI) => {
        if (null === II || "object" !== typeof II) return;
        const QI = II;
        if (RI(QI, WI), Array.isArray(QI.childNodes))
          for (const RI of QI.childNodes) sI(RI, QI.id)
      };
      for (const WI of II) {
        const II = WI.data;
        if (WI.type === CI.e.FullSnapshot) sI(null === II || void 0 === II ? void 0 : II.node, null);
        else if (WI.type === CI.e.IncrementalSnapshot && Array.isArray(null === II || void 0 === II ? void 0 : II.adds))
          for (const RI of II.adds) sI(null === RI || void 0 === RI ? void 0 : RI.node, null === RI || void 0 === RI ? void 0 : RI.parentId)
      }
    }

    function rR(II) {
      const RI = new Set,
        sI = [];
      KR(II, ((II, WI) => {
        let {
          id: QI,
          tagName: TI
        } = II;
        "number" === typeof QI && ("string" === typeof TI && "style" === TI.toLowerCase() && RI.add(QI), sI.push({
          id: QI,
          parentId: WI
        }))
      }));
      const WI = new Set;
      for (const {
          id: QI,
          parentId: TI
        }
        of sI) "number" === typeof TI && RI.has(TI) && WI.add(QI);
      return WI
    }
    const dR = {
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
      jR = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      nR = "(min-width: 0px)",
      ZR = "(not (min-width: 0px))",
      LR = /@media\b[^{;]*/gi,
      CR = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      FR = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      iR = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function mR(II) {
      const RI = II.attributes,
        sI = null === RI || void 0 === RI ? void 0 : RI.rel,
        WI = null === RI || void 0 === RI ? void 0 : RI.href;
      return "link" === II.tagName && "string" === typeof sI && sI.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof WI ? WI : null
    }

    function VR(II) {
      const RI = new Map;
      KR(II, (II => {
        const sI = mR(II);
        null !== sI && RI.set(II.id, sI)
      }));
      const sI = new Map;
      for (const QI of II) {
        const II = QI.data;
        if (QI.type === CI.e.IncrementalSnapshot && (null === II || void 0 === II ? void 0 : II.source) === CI.h.Mutation)
          for (const QI of null !== (WI = II.attributes) && void 0 !== WI ? WI : []) {
            var WI;
            const II = QI.attributes._cssText,
              TI = RI.get(QI.id);
            "string" !== typeof II || void 0 === TI || sI.has(TI) || sI.set(TI, II)
          }
      }
      return sI
    }

    function DR(II, RI, sI) {
      var WI;
      if ("string" === typeof II) {
        if (!RI) return II;
        const WI = function(II) {
          return II.replace(FR, "$1-webkit-mask-clip: $3; $2")
        }(II);
        return null === sI.pointer ? WI : function(II, RI) {
          return II.replace(LR, (II => II.replace(CR, ((II, sI, WI) => {
            const QI = sI.toLowerCase(),
              TI = dR[RI][QI];
            if (void 0 === WI) return "none" === TI ? ZR : nR;
            const eI = WI.toLowerCase();
            return jR[QI].includes(eI) ? eI === TI ? nR : ZR : II
          }))))
        }(WI, sI.pointer)
      }
      if (Array.isArray(II)) {
        let RI = !1;
        const WI = II.map((II => {
          const WI = DR(II, !1, sI);
          return RI ||= WI !== II, WI
        }));
        return RI ? WI : II
      }
      if (null === II || "object" !== typeof II) return II;
      const QI = function(II, RI) {
          const sI = II.attributes,
            WI = mR(II),
            QI = null !== WI && void 0 === (null === sI || void 0 === sI ? void 0 : sI._cssText) ? RI.sheets.get(WI) : void 0;
          return void 0 === QI ? II : {
            ...II,
            attributes: {
              ...sI,
              _cssText: QI
            }
          }
        }(II, sI),
        {
          id: TI
        } = QI,
        eI = "number" === typeof TI && sI.styleTextIds.has(TI);
      let gI = null;
      for (const [MI, OI] of Object.entries(QI)) {
        const II = DR(OI, iR.has(MI) || eI && ("textContent" === MI || "value" === MI), sI);
        II !== OI && (gI ??= {
          ...QI
        }, gI[MI] = II)
      }
      return null !== (WI = gI) && void 0 !== WI ? WI : QI
    }
    const BR = "brv-styles",
      tR = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      fR = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${tR.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class YR {
      static create(II, RI, sI, WI, QI, TI, eI, gI) {
        if (!RI.some((II => II.type === CI.e.FullSnapshot))) return null;
        const MI = function(II, RI) {
          const sI = {
            sheets: VR(II),
            styleTextIds: rR(II),
            pointer: RI
          };
          return II.map((II => {
            if (II.type !== CI.e.FullSnapshot && II.type !== CI.e.IncrementalSnapshot) return II;
            const RI = DR(II.data, !1, sI);
            return RI === II.data ? II : {
              ...II,
              data: RI
            }
          }))
        }(function(II, RI) {
          const sI = {
            hosts: RI,
            styleTextIds: rR(II)
          };
          return II.map((II => II.type === CI.e.Meta ? II : {
            ...II,
            data: vR("data", II.data, sI)
          }))
        }(RI, TI), sI);
        return new YR(II, MI, WI, QI, eI, gI)
      }
      constructor(II, RI, sI, WI, QI, TI) {
        var eI, gI, MI, OI;
        this.domClock = sI, this.canvasSelectors = WI, this.videoLayer = QI, this.replayer = void 0, this.pausedAnimations = new gR, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (eI = null === (gI = RI[0]) || void 0 === gI ? void 0 : gI.timestamp) && void 0 !== eI ? eI : 0, this.lastDomMs = null !== (MI = null === (OI = RI.at(-1)) || void 0 === OI ? void 0 : OI.timestamp) && void 0 !== MI ? MI : 0, this.replayer = new CI.l(RI, {
          root: II,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: tR
        }), this.replayer.on("resize", (II => {
          const {
            width: RI,
            height: sI
          } = II;
          TI({
            width: RI,
            height: sI
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(II, RI) {
        const sI = this.domOffsetAt(II);
        RI ? this.replayer.play(sI) : this.replayer.pause(sI), this.lastDomCheckMs = performance.now()
      }
      update(II, RI, sI) {
        sI - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = sI, this.placeVideoOverCanvas()), RI && sI - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = sI, this.checkDrift(II))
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
        const RI = this.domOffsetAt(II);
        RI >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - RI) > 400 && this.replayer.play(RI)
      }
      placeVideoOverCanvas() {
        const II = this.replayer.iframe.contentDocument,
          RI = null === II ? null : function(II, RI) {
            for (const sI of RI) {
              const RI = II.querySelector(sI);
              if (null !== RI) return RI
            }
            return null
          }(II, this.canvasSelectors),
          sI = this.videoLayer.element;
        null !== RI ? (sI.previousSibling !== RI && RI.after(sI), sI.style.display = "", sI.style.left = `${RI.offsetLeft}px`, sI.style.top = `${RI.offsetTop}px`, sI.style.width = `${RI.offsetWidth}px`, sI.style.height = `${RI.offsetHeight}px`) : sI.style.display = "none"
      }
    }
    const UR = {
      width: 1280,
      height: 720
    };
    class GR {
      constructor(II, RI) {
        this.root = II, this.onViewportChanged = RI, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", II.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(II)
      }
      setViewport(II) {
        var RI;
        null === II || II.width <= 0 || II.height <= 0 || II.width === (null === (RI = this.viewport) || void 0 === RI ? void 0 : RI.width) && II.height === this.viewport.height || (this.viewport = II, this.element.style.width = `${II.width}px`, this.element.style.height = `${II.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var II;
        const RI = null !== (II = this.viewport) && void 0 !== II ? II : UR,
          sI = this.root.getBoundingClientRect(),
          WI = Math.min(sI.width / RI.width, sI.height / RI.height),
          QI = (sI.width - RI.width * WI) / 2,
          TI = (sI.height - RI.height * WI) / 2;
        this.element.style.transform = `translate(${QI}px, ${TI}px) scale(${WI})`
      }
    }
    class uR {
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : PI;
        this.urls = void 0, this.urls = new hI(II, "video URLs", RI, sI)
      }
      reset(II) {
        this.urls.reset(II.flatMap((II => {
          var RI;
          return null !== (RI = function(II) {
            return "url" in II ? null === II.url ? null : {
              sequence: II.sequence,
              url: II.url
            } : void 0 === II.partUrls ? null : {
              sequence: II.sequence,
              partUrls: II.partUrls
            }
          }(II)) && void 0 !== RI ? RI : []
        })))
      }
      get(II) {
        return this.urls.get(II)
      }
      update(II, RI, sI) {
        this.urls.request(function(II, RI, sI, WI) {
          return II.filter((II => II.endMs > RI && II.startMs < RI + sI && WI(II.sequence))).map((II => II.sequence))
        }(II, RI, 12e4 * Math.max(1, sI), (II => this.urls.needs(II))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function NR(II, RI, sI) {
      const WI = [];
      let QI = II.length,
        TI = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, II.length)
      }, (() => (async () => {
        for (; TI < QI;) {
          const gI = TI++;
          try {
            WI[gI] = await RI(II[gI], sI)
          } catch (eI) {
            if (sI.aborted) throw eI;
            console.warn(`Replay video part ${gI} failed to load; playing the parts before it.`, eI), QI = Math.min(QI, gI)
          }
        }
      })()))), WI.slice(0, QI)
    }

    function aR(II) {
      const RI = [];
      let sI = 0;
      for (const lI of II) RI.push(sI), sI += lI.byteLength;
      let WI = 0;
      const QI = sI => {
          for (; RI[WI] > sI;) WI--;
          for (; WI + 1 < RI.length && RI[WI + 1] <= sI;) WI++;
          return II[WI][sI - RI[WI]]
        },
        TI = II => QI(II) * 2 ** 24 + 65536 * QI(II + 1) + 256 * QI(II + 2) + QI(II + 3);
      let eI = 0,
        gI = !1,
        MI = !1,
        OI = 0;
      for (; eI + 8 <= sI;) {
        const II = String.fromCharCode(QI(eI + 4), QI(eI + 5), QI(eI + 6), QI(eI + 7));
        let RI = TI(eI);
        if (1 === RI) {
          if (eI + 16 > sI) break;
          RI = TI(eI + 8) * 2 ** 32 + TI(eI + 12)
        } else 0 === RI && (RI = sI - eI);
        if (RI < 8 || eI + RI > sI) break;
        eI += RI, "moov" === II ? gI = !0 : "moof" === II ? MI = !0 : "mdat" === II && MI ? (MI = !1, OI = eI) : !MI && OI > 0 && (OI = eI)
      }
      return gI && OI > 0 ? OI : null
    }
    async function oR(II, RI) {
      const sI = await fetch(II, {
        signal: RI
      });
      if (!sI.ok) throw new Error(`HTTP ${sI.status}`);
      return sI.arrayBuffer()
    }
    class PR {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : oR,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = II, this.capacity = RI, this.blobs = new Map
      }
      get(II, RI) {
        const sI = yR(II, RI),
          WI = this.blobs.get(sI);
        return void 0 === WI ? null : (this.remember(sI, WI), WI)
      }
      async load(II, RI, sI) {
        const WI = await NR(RI, this.fetchPart, sI),
          QI = function(II) {
            const RI = II.map((II => new Uint8Array(II))),
              sI = aR(RI);
            return null === sI ? null : new Blob(function(II, RI) {
              const sI = [];
              let WI = RI;
              for (const QI of II) {
                if (WI <= 0) break;
                sI.push(QI.byteLength <= WI ? QI : QI.subarray(0, WI)), WI -= QI.byteLength
              }
              return sI
            }(RI, sI), {
              type: "video/mp4"
            })
          }(WI);
        return null !== QI && WI.length === RI.length && this.remember(yR(II, RI.length), QI), QI
      }
      remember(II, RI) {
        this.blobs.delete(II), this.blobs.set(II, RI), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function yR(II, RI) {
      return `${II}/${RI}`
    }

    function hR(II) {
      const RI = function(II) {
        return II.map(((RI, sI) => {
          const WI = II[sI + 1];
          return void 0 === WI ? RI.endMs : Math.min(RI.endMs, WI.startMs)
        }))
      }(II);
      return II.map(((II, sI) => ({
        ...II,
        endMs: RI[sI]
      }))).filter((II => II.endMs > II.startMs))
    }

    function Is(II, RI) {
      let sI = 0,
        WI = II.length - 1;
      for (; sI <= WI;) {
        const QI = sI + WI >> 1,
          TI = II[QI];
        if (RI < TI.startMs) WI = QI - 1;
        else {
          if (!(RI >= TI.endMs)) return TI;
          sI = QI + 1
        }
      }
      return null
    }

    function Rs(II, RI) {
      return (RI - II.startMs) / 1e3
    }

    function ss(II) {
      return Math.max(.4, .1 * II)
    }

    function Ws(II) {
      return Math.max(.0625, Math.min(16, II))
    }
    class Qs {
      constructor(II, RI, sI, WI, QI, TI, eI) {
        this.still = RI, this.clock = sI, this.frameDurationS = WI, this.wallNowMs = QI, this.onLoadFailed = eI, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new PR, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = hR(II), this.segmentUrls = new uR(TI), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(II) {
        var RI, sI;
        const WI = null !== (RI = null !== (sI = Is(this.segments, II)) && void 0 !== sI ? sI : this.segments.find((RI => RI.startMs > II))) && void 0 !== RI ? RI : this.segments.at(-1);
        return void 0 === WI ? null : {
          width: WI.width,
          height: WI.height
        }
      }
      failedAt(II) {
        const RI = Is(this.segments, II);
        return null !== RI && this.failed.has(RI.sequence)
      }
      replaceSegments(II, RI) {
        for (const sI of this.slots.values()) this.release(sI);
        this.slots.clear(), this.failed.clear(), this.segments = hR(II), this.segmentUrls.reset(this.segments), this.still = RI
      }
      update(II) {
        var RI, sI;
        this.segmentUrls.update(this.segments, II, this.clock.speed);
        const WI = Is(this.segments, II),
          QI = function(II, RI) {
            const sI = II.find((II => II.startMs > RI));
            return void 0 === sI ? null : sI.startMs - RI <= ("parts" in sI ? 15e3 : 8e3) ? sI : null
          }(this.segments, II);
        this.evictExcept([WI, QI, null !== (RI = null === (sI = this.shown) || void 0 === sI ? void 0 : sI.segment) && void 0 !== RI ? RI : null]), null !== QI && this.getSlot(QI), this.showStill(null === WI ? function(II, RI, sI) {
          if (null === RI) return null;
          const WI = II.at(-1);
          return void 0 === WI ? sI >= RI.atMs - 1e4 ? RI : null : sI >= WI.endMs && Math.abs(RI.atMs - WI.endMs) <= 1e4 ? RI : null
        }(this.segments, this.still, II) : null);
        const TI = null === WI ? null : this.getSlot(WI);
        if (null !== TI) {
          this.sync(TI, Rs(TI.segment, II)), TI.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !TI.video.seeking && this.show(TI);
          for (const II of this.slots.values()) II === TI || II.video.paused || II.video.pause()
        } else {
          null === WI && this.show(null);
          for (const II of this.slots.values()) II.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: II,
          sumAbsDriftMs: RI,
          maxAbsDriftMs: sI,
          withinOneFrame: WI,
          seeks: QI
        } = this.stats;
        return {
          frames: II,
          meanAbsDriftMs: 0 === II ? 0 : RI / II,
          maxAbsDriftMs: sI,
          withinOneFrame: 0 === II ? 1 : WI / II,
          seeks: QI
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
      sync(II, RI) {
        const {
          video: sI
        } = II;
        if (sI.seeking) return;
        const {
          playing: WI,
          speed: QI
        } = this.clock, TI = WI && QI < 16, eI = function(II) {
          let {
            targetS: RI,
            currentS: sI,
            playing: WI,
            speed: QI,
            frameDurationS: TI
          } = II;
          const eI = sI - RI;
          if (!WI) return Math.abs(eI) > TI / 2 ? {
            kind: "seek",
            mediaTimeS: RI
          } : {
            kind: "none"
          };
          if (Math.abs(eI) > ss(QI)) return {
            kind: "seek",
            mediaTimeS: RI
          };
          if (Math.abs(eI) < TI / 4) return {
            kind: "rate",
            playbackRate: Ws(QI)
          };
          const gI = QI - eI / .5;
          return {
            kind: "rate",
            playbackRate: Ws(Math.max(.5 * QI, Math.min(1.5 * QI, gI)))
          }
        }({
          targetS: RI,
          currentS: sI.currentTime,
          playing: TI,
          speed: QI,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === eI.kind) {
          const RI = this.seekLatencyS * QI,
            gI = WI ? TI ? Math.min(RI, ss(QI) / 2) : RI : 0;
          II.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, TI && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), sI.currentTime = Math.max(0, eI.mediaTimeS + gI)
        } else "rate" === eI.kind && Math.abs(sI.playbackRate - eI.playbackRate) > .001 && (sI.playbackRate = eI.playbackRate);
        TI && sI.paused && sI.currentTime < sI.duration ? (sI.playbackRate = Ws(QI), sI.play().catch((II => {
          console.warn("Replay video refused to play.", II)
        }))) : TI || sI.paused || sI.pause()
      }
      getSlot(II) {
        const RI = this.slots.get(II.sequence);
        if (void 0 !== RI) return RI;
        const sI = "parts" in II ? this.blobs.get(II.sequence, II.parts) : null,
          WI = null === sI ? this.segmentUrls.get(II.sequence) : null;
        if ("pending" === WI) return null;
        if ("failed" === WI) return this.failed.has(II.sequence) || (console.error(`Replay video segment ${II.sequence} has no URLs to load.`), this.markFailed(II)), null;
        const QI = document.createElement("video");
        QI.className = "brv-video", QI.muted = !0, QI.playsInline = !0, QI.preload = "auto", QI.disablePictureInPicture = !0;
        const TI = {
          segment: II,
          video: QI,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== sI ? this.playBlob(TI, sI) : null !== WI && ("url" in WI ? QI.src = WI.url : this.loadParts(TI, WI.partUrls)), QI.addEventListener("seeked", (() => {
          if (null !== TI.seekStartedWallMs) {
            const II = (this.wallNowMs() - TI.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, II), TI.seekStartedWallMs = null
          }
        })), QI.addEventListener("loadeddata", (() => {
          this.slots.get(II.sequence) === TI && this.failed.delete(II.sequence)
        })), QI.addEventListener("error", (() => {
          this.slots.get(II.sequence) === TI && (console.error(`Replay video segment ${II.sequence} failed to load.`, QI.error), this.markFailed(II))
        })), this.watchFrames(TI), this.element.appendChild(QI), this.slots.set(II.sequence, TI), TI
      }
      loadParts(II, RI) {
        this.blobs.load(II.segment.sequence, RI, II.abort.signal).then((RI => {
          if (this.slots.get(II.segment.sequence) === II) return null === RI ? (console.error(`Replay video segment ${II.segment.sequence} has no playable parts.`), void this.markFailed(II.segment)) : void this.playBlob(II, RI)
        }), (RI => {
          this.slots.get(II.segment.sequence) === II && (console.error(`Replay video segment ${II.segment.sequence} failed to load.`, RI), this.markFailed(II.segment))
        }))
      }
      playBlob(II, RI) {
        II.objectUrl = URL.createObjectURL(RI), II.video.src = II.objectUrl
      }
      markFailed(II) {
        this.failed.add(II.sequence), this.onLoadFailed()
      }
      showStill(II) {
        const RI = null !== II && II.url !== this.failedStillUrl ? II : null;
        null !== RI && this.stillImage.getAttribute("src") !== RI.url && (this.stillImage.src = RI.url);
        const sI = null !== RI && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        sI !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", sI), this.stillShown = sI)
      }
      show(II) {
        var RI;
        this.shown !== II && (null === (RI = this.shown) || void 0 === RI || RI.video.classList.remove("brv-video-shown"), null === II || void 0 === II || II.video.classList.add("brv-video-shown"), this.shown = II)
      }
      evictExcept(II) {
        for (const [RI, sI] of this.slots) II.includes(sI.segment) || (this.release(sI), this.slots.delete(RI))
      }
      release(II) {
        this.shown === II && (this.shown = null), II.abort.abort(), II.video.pause(), II.video.removeAttribute("src"), II.video.load(), II.video.remove(), null !== II.objectUrl && URL.revokeObjectURL(II.objectUrl)
      }
      watchFrames(II) {
        const {
          video: RI
        } = II;
        if ("function" !== typeof RI.requestVideoFrameCallback) return;
        const sI = (WI, QI) => {
          if (!this.slots.has(II.segment.sequence)) return;
          const TI = RI.ownerDocument.defaultView,
            eI = null === TI ? 0 : TI.performance.timeOrigin - performance.timeOrigin,
            gI = Rs(II.segment, this.clock.timeAtWall(QI.expectedDisplayTime + eI)),
            MI = this.lastPresented,
            OI = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== MI && MI.slot === II && OI && this.clock.playing && QI.mediaTime > MI.mediaTimeS) {
            const II = Math.abs(function(II, RI, sI) {
              return sI < II ? 1e3 * (sI - II) : 1e3 * Math.max(0, sI - RI)
            }(MI.mediaTimeS, QI.mediaTime, MI.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += II, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, II), II <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: II,
            mediaTimeS: QI.mediaTime,
            clockMediaTimeS: gI
          }, RI.requestVideoFrameCallback(sI)
        };
        RI.requestVideoFrameCallback(sI)
      }
    }
    const Ts = 1 / 30,
      es = ["#noa-canvas", "#noa-container"];
    class gs {
      constructor(II, RI) {
        var sI, WI, QI, TI, eI, gI, MI, OI;
        let lI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.nA = () => {
          this.frame = requestAnimationFrame(this.nA);
          const II = performance.now();
          this.applySkips();
          const RI = this.clock.timeMs();
          this.annotations.update(RI, this.clock.speed), this.videoLayer.update(RI), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(RI)) : this.domLayer.update(RI, this.clock.playing, II);
          const sI = this.getState();
          (null === this.lastState || function(II, RI) {
            return Object.keys(II).some((sI => "positionMs" === sI ? Math.floor(II.positionMs / 1e3) !== Math.floor(RI.positionMs / 1e3) : II[sI] !== RI[sI]))
          }(sI, this.lastState)) && this.emitState(sI)
        };
        const AI = () => performance.now();
        this.lowFps = null !== (sI = lI.lowFps) && void 0 !== sI ? sI : 25;
        const cI = new tI(RI.domEvents);
        this.timeline = new iI(RI.windows.length > 0 ? RI.windows : [VI(RI, cI)]), this.chapters = [...RI.chapters].sort(((II, RI) => II.startMs - RI.startMs)), this.annotations = new TR(RI, cI, this.timeline, {
          inactivityThresholdMs: null !== (WI = lI.inactivityThresholdMs) && void 0 !== WI ? WI : 1e4,
          loadTelemetryChunk: null !== (QI = lI.loadTelemetryChunk) && void 0 !== QI ? QI : null,
          telemetryUrls: null !== (TI = lI.telemetryUrls) && void 0 !== TI ? TI : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new yI(null !== (eI = lI.refreshUrls) && void 0 !== eI ? eI : null, (II => {
          this.videoLayer.replaceSegments(mI(II.videoSegments), II.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(II.telemetryChunks)
        })), this.clock = new DI(this.timeline.startMs, AI), this.stage = new GR(II, (() => {
          var II;
          null === (II = this.domLayer) || void 0 === II || II.invalidateCanvasRect()
        })), this.videoLayer = new Qs(mI(RI.videoSegments), RI.still, this.clock, Ts, AI, null !== (gI = lI.segmentUrls) && void 0 !== gI ? gI : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = YR.create(this.stage.element, RI.domEvents, RI.recordedPointer, cI, null !== (MI = lI.canvasSelectors) && void 0 !== MI ? MI : es, null !== (OI = lI.resourceHosts) && void 0 !== OI ? OI : [], this.videoLayer, (II => {
          this.stage.setViewport(II)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.nA()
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
        this.clock.pause(), this.seekBy(II * Ts * 1e3)
      }
      setSpeed(II) {
        var RI;
        this.clock.setSpeed(II), null === (RI = this.domLayer) || void 0 === RI || RI.setSpeed(II), this.emit()
      }
      setSkipInactive(II) {
        this.skipInactive = II, this.emit()
      }
      goToChapter(II) {
        const RI = this.clock.timeMs(),
          sI = 1 === II ? this.chapters.find((II => II.startMs > RI + 500)) : this.chapters.findLast((II => II.startMs < RI - 2e3));
        void 0 !== sI && this.seekToTime(sI.startMs)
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
        const RI = this.clock.timeMs(),
          sI = this.timeline.nextPlayableTime(RI);
        if (null === sI) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const WI = this.skipInactive ? this.annotations.inactiveRanges.find((II => sI >= II.startMs && sI < II.endMs - 500)) : void 0,
          QI = null !== (II = null === WI || void 0 === WI ? void 0 : WI.endMs) && void 0 !== II ? II : sI;
        QI !== RI && this.seekToTime(QI)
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
        for (const RI of this.listeners) RI(II)
      }
    }
    const Ms = 2500,
      Os = 5;

    function ls(II) {
      let {
        label: RI,
        GO: sI,
        wide: WI = !1
      } = II;
      return (0, XI.jsx)("span", {
        className: `brv-key${sI?" brv-key-held":""}${WI?" brv-key-wide":""}`,
        children: RI
      })
    }
    const As = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function cs(II) {
      const [RI, sI] = (0, WI.useState)({
        bits: 0,
        presses: []
      });
      return (0, WI.useEffect)((() => {
        let RI = 0,
          WI = "";
        const QI = () => {
          RI = requestAnimationFrame(QI);
          const TI = II.timeline.toTime(II.getPositionMs()),
            {
              actions: eI,
              keys: gI
            } = II.input,
            cI = function(II, RI) {
              const sI = OI(II, RI);
              return sI < 0 ? 0 : II[sI].bits
            }(eI, TI),
            zI = function(II, RI, sI, WI) {
              const QI = Math.floor(RI / sI) * sI,
                TI = new Map;
              for (let eI = OI(II, QI + sI); eI >= 0 && II[eI].atMs >= QI; eI--) {
                const RI = II[eI];
                if (!RI.down || !RI.inPlay || RI.atMs === QI + sI) continue;
                const WI = {
                    code: RI.code,
                    unbound: MI(RI)
                  },
                  gI = lI(WI),
                  OI = TI.get(gI);
                void 0 === OI ? TI.set(gI, {
                  key: WI,
                  presses: 1
                }) : OI.presses++
              }
              return [...TI].sort(((II, RI) => AI([II[0], II[1].presses], [RI[0], RI[1].presses]))).slice(0, WI).map((II => {
                let [, {
                  key: RI
                }] = II;
                return RI
              }))
            }(gI, TI, Ms, Os),
            JI = `${cI};${zI.map((II=>lI(II))).join(",")}`;
          JI !== WI && (WI = JI, sI({
            bits: cI,
            presses: zI
          }))
        };
        return QI(), () => {
          cancelAnimationFrame(RI)
        }
      }), [II]), RI
    }

    function zs(II) {
      let {
        controller: RI,
        labels: sI
      } = II;
      const {
        bits: WI,
        presses: QI
      } = cs(RI), TI = II => function(II, RI) {
        return 0 !== (II & 1 << eI.indexOf(RI))
      }(WI, II);
      return (0, XI.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, XI.jsx)("div", {
          className: "brv-input-slot",
          children: QI.map((II => {
            const RI = zI(II.code);
            return (0, XI.jsx)("span", {
              className: II.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: II.unbound ? sI.unboundKey(RI) : RI
            }, lI(II))
          }))
        }), (0, XI.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, XI.jsxs)("div", {
            className: "brv-keys",
            children: [(0, XI.jsx)("div", {
              className: "brv-keys-row",
              children: (0, XI.jsx)(ls, {
                label: "W",
                GO: TI("forward")
              })
            }), (0, XI.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, XI.jsx)(ls, {
                label: "A",
                GO: TI("left")
              }), (0, XI.jsx)(ls, {
                label: "S",
                GO: TI("backward")
              }), (0, XI.jsx)(ls, {
                label: "D",
                GO: TI("right")
              })]
            }), (0, XI.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, XI.jsx)(ls, {
                label: "Shift",
                GO: TI("sprint")
              }), (0, XI.jsx)(ls, {
                label: "Ctrl",
                GO: TI("crouch")
              }), (0, XI.jsx)(ls, {
                label: "Space",
                GO: TI("jump"),
                wide: !0
              })]
            })]
          }), (0, XI.jsx)("div", {
            className: "brv-mouse",
            children: As.map((II => {
              let {
                action: RI,
                className: sI
              } = II;
              return (0, XI.jsx)("span", {
                className: `${sI}${TI(RI)?" brv-key-held":""}`
              }, RI)
            }))
          })]
        })]
      })
    }
    const qs = {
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

    function Xs(II) {
      let {
        path: RI
      } = II;
      return (0, XI.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, XI.jsx)("path", {
          d: RI
        })
      })
    }
    const ws = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function Es(II) {
      let {
        label: RI,
        onClick: sI,
        children: WI
      } = II;
      return (0, XI.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: RI,
        "aria-label": RI,
        onClick: sI,
        children: WI
      })
    }

    function ks(II) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === II ? document.exitFullscreen() : II.requestFullscreen()).catch((II => {
        console.warn("Couldn't toggle fullscreen.", II)
      }))
    }

    function bs(II) {
      let {
        data: RI,
        className: sI,
        autoPlay: QI = !1,
        options: TI,
        labels: eI = qs,
        onController: gI
      } = II;
      const MI = (0, WI.useRef)(null),
        OI = (0, WI.useRef)(null),
        lI = (0, WI.useRef)(TI);
      lI.current = TI;
      const AI = (0, WI.useRef)(QI);
      AI.current = QI;
      const cI = (0, WI.useRef)(gI);
      cI.current = gI;
      const [zI, JI] = (0, WI.useState)(null), [qI, wI] = (0, WI.useState)(null), [kI, bI] = (0, WI.useState)(!0), xI = () => {
        bI((II => !II))
      };
      (0, WI.useEffect)((() => {
        var II;
        ! function(II) {
          if (null !== II.getElementById(BR)) return;
          const RI = II.createElement("style");
          RI.id = BR, RI.textContent = fR, II.head.appendChild(RI)
        }(document);
        const sI = new gs(MI.current, RI, lI.current),
          WI = sI.subscribe(wI);
        return JI(sI), null === (II = cI.current) || void 0 === II || II.call(cI, sI), AI.current && sI.play(), OI.current.focus({
          preventScroll: !0
        }), () => {
          var II;
          WI(), sI.destroy(), null === (II = cI.current) || void 0 === II || II.call(cI, null)
        }
      }), [RI]);
      const HI = null !== zI && zI.input.inputRecorded,
        pI = null === zI || null === qI ? void 0 : zI.chapters.findLast((II => zI.timeline.toPosition(II.startMs) <= qI.positionMs));
      return (0, XI.jsxs)("div", {
        ref: OI,
        className: void 0 === sI ? "brv-player" : `brv-player ${sI}`,
        tabIndex: 0,
        onKeyDown: II => {
          if (II.target instanceof HTMLSelectElement) return;
          if (" " === II.key && II.target !== II.currentTarget && II.target instanceof HTMLButtonElement) return;
          const RI = function(II) {
            let {
              key: RI,
              shiftKey: sI,
              ctrlKey: WI,
              metaKey: QI,
              altKey: TI
            } = II;
            if (WI || QI || TI) return null;
            const eI = Number(RI) - 1;
            if (/^[1-9]$/.test(RI) && eI < LI.length) return {
              type: "setSpeed",
              speed: LI[eI]
            };
            switch (RI.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: sI ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: sI ? 1e3 : 5e3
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
                  type: "chapter", direction: sI ? -1 : 1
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
          null !== RI && null !== zI && null !== qI && (II.preventDefault(), function(II, RI, sI, WI) {
            switch (RI.type) {
              case "togglePlay":
                II.togglePlay();
                break;
              case "seekBy":
                II.seekBy(RI.deltaMs);
                break;
              case "stepFrame":
                II.stepFrame(RI.direction);
                break;
              case "setSpeed":
                II.setSpeed(RI.speed);
                break;
              case "chapter":
                II.goToChapter(RI.direction);
                break;
              case "toggleSkipInactive":
                II.setSkipInactive(!sI.skipInactive);
                break;
              case "toggleFullscreen":
                ks(WI.root);
                break;
              case "toggleKeys":
                WI.toggleKeys()
            }
          }(zI, RI, qI, {
            root: II.currentTarget,
            toggleKeys: xI
          }))
        },
        children: [(0, XI.jsxs)("div", {
          ref: MI,
          className: "brv-viewport",
          onClick: () => {
            null === zI || void 0 === zI || zI.togglePlay()
          },
          children: [null !== qI && null !== qI.notice && (0, XI.jsx)("div", {
            className: "brv-overlay",
            children: eI[qI.notice]
          }), null !== zI && kI && HI && (0, XI.jsx)(zs, {
            controller: zI,
            labels: eI
          })]
        }), null !== zI && null !== qI && (0, XI.jsxs)(XI.Fragment, {
          children: [(0, XI.jsx)(SI, {
            controller: zI,
            frames: zI.frames,
            input: zI.input,
            markers: zI.markers,
            inactiveRanges: zI.inactiveRanges,
            videoGaps: zI.videoGaps,
            labels: eI
          }), zI.chapters.length > 1 && (0, XI.jsx)("div", {
            className: "brv-chapters",
            children: zI.chapters.map((II => (0, XI.jsxs)("button", {
              type: "button",
              className: II === pI ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                zI.seekToPosition(zI.timeline.toPosition(II.startMs))
              },
              children: [II.label, " \xb7 ", EI(II.endMs - II.startMs)]
            }, II.startMs)))
          }), (0, XI.jsxs)("div", {
            className: "brv-controls",
            children: [(0, XI.jsx)(Es, {
              label: qI.playing ? eI.pause : eI.play,
              onClick: () => {
                zI.togglePlay()
              },
              children: (0, XI.jsx)(Xs, {
                path: qI.playing ? ws.pause : ws.play
              })
            }), (0, XI.jsxs)("span", {
              className: "brv-time",
              children: [EI(qI.positionMs), " / ", EI(qI.durationMs)]
            }), (0, XI.jsx)("select", {
              className: "brv-speed",
              value: qI.speed,
              title: `${eI.speed} (1-${LI.length})`,
              "aria-label": eI.speed,
              onChange: II => {
                zI.setSpeed(Number(II.target.value))
              },
              children: LI.map((II => (0, XI.jsxs)("option", {
                value: II,
                children: [II, "x"]
              }, II)))
            }), (0, XI.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": qI.skipInactive,
              title: `${eI.skipInactive} (S)`,
              onClick: () => {
                zI.setSkipInactive(!qI.skipInactive)
              },
              children: [(0, XI.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), eI.skipInactive]
            }), HI && (0, XI.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": kI,
              title: `${eI.keys} (I)`,
              onClick: xI,
              children: [(0, XI.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), eI.keys]
            }), document.fullscreenEnabled && (0, XI.jsx)(Es, {
              label: eI.fullscreen,
              onClick: () => {
                ks(OI.current)
              },
              children: (0, XI.jsx)(Xs, {
                path: ws.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var xs = sI(6727);
    const Ss = ["bloxd.io", window.location.hostname];

    function Hs(II) {
      let {
        gameAnalyticsId: RI,
        recordingId: sI,
        userContext: QI,
        autoPlay: TI
      } = II;
      const {
        t: eI
      } = (0, pI.H)(), [gI, MI] = (0, WI.useState)({
        status: "loading"
      }), [OI, lI] = (0, WI.useState)(0), AI = (0, WI.useMemo)((() => function(II) {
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
          fps: RI => II("studio:replayFps", {
            fps: RI
          }),
          keys: II("studio:replayKeys"),
          unboundKey: RI => II("studio:replayUnboundKey", {
            key: RI
          }),
          unboundKeys: RI => II("studio:replayUnboundKeys", {
            keys: RI
          })
        }
      }(eI)), [eI]), cI = (0, WI.useMemo)((() => ({
        resourceHosts: Ss,
        loadTelemetryChunk: jI.A,
        refreshUrls: async () => (0, jI.r)(await xs.d.getReplay(QI, RI, sI)),
        segmentUrls: {
          load: async II => (await xs.d.getReplaySegmentUrls(QI, RI, sI, II, [])).videoSegments,
          maxSequences: ZI.b
        },
        telemetryUrls: {
          load: async II => (await xs.d.getReplaySegmentUrls(QI, RI, sI, [], II)).telemetrySegments,
          maxSequences: ZI.f
        }
      })), [RI, sI]);
      return (0, WI.useEffect)((() => {
        let II = !1;
        return MI({
          status: "loading"
        }), (0, jI.B)({
          getReplay: () => xs.d.getReplay(QI, RI, sI),
          loadDomEvents: jI.x,
          onPreparing: () => {
            MI({
              status: "preparing"
            })
          },
          wait: II => new Promise((RI => {
            setTimeout(RI, II)
          })),
          isCancelled: () => II
        }).then((RI => {
          if (!II && null !== RI) {
            const II = (0, jI.t)(RI.replay, RI.domEvents, (II => eI("studio:replayVisit", {
              number: II
            })));
            MI({
              status: "loaded",
              value: II
            })
          }
        })).catch((RI => {
          console.error("Failed to load studio replay", RI), II || MI({
            status: "error",
            message: (0, jI.l)(RI, eI("studio:replayLoadFailed"))
          })
        })), () => {
          II = !0
        }
      }), [RI, sI, OI]), "loading" === gI.status ? (0, XI.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, XI.jsx)(KI.b, {})
      }) : "preparing" === gI.status ? (0, XI.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, XI.jsx)(KI.b, {}), eI("studio:replayPreparing")]
      }) : "error" === gI.status ? (0, XI.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [gI.message, (0, XI.jsx)(rI.V, {
          onClick: () => {
            lI((II => II + 1))
          },
          children: eI("general:tryAgain")
        })]
      }) : (0, XI.jsx)(bs, {
        className: "StudioReplayPlayer",
        data: gI.value,
        labels: AI,
        options: cI,
        autoPlay: TI || OI > 0
      })
    }

    function ps(II) {
      let {
        onPlay: RI
      } = II;
      const {
        t: sI
      } = (0, pI.H)();
      return (0, XI.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": sI("general:play"),
        onClick: RI,
        children: (0, XI.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, XI.jsx)(dI.b, {
            name: "play"
          })
        })
      })
    }
    const vs = jI.R.replay,
      Ks = jI.R.filters,
      rs = jI.R.endedAt,
      ds = {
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
      ns = {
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

    function Zs(II) {
      let {
        item: RI,
        selected: sI,
        onSelect: WI
      } = II;
      const {
        t: QI
      } = (0, pI.H)(), eI = (0, jI.n)(RI);
      return (0, XI.jsxs)("button", {
        type: "button",
        className: TI()("StudioReplayListItem", {
          StudioReplayListItemSelected: sI
        }),
        onClick: WI,
        children: [(0, XI.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, XI.jsx)("span", {
            children: (0, jI.h)(RI.startedAtMs)
          }), (0, XI.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: EI(RI.inGameDurationMs)
          })]
        }), eI.length > 0 && (0, XI.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: eI.map((II => (0, XI.jsx)("span", {
            className: TI()("StudioReplayTag", `StudioReplayTag-${II}`),
            children: QI(ns[II])
          }, II)))
        })]
      })
    }

    function Ls(II) {
      let {
        gameAnalyticsId: RI,
        userContext: sI,
        availability: WI
      } = II;
      const {
        t: QI
      } = (0, pI.H)();
      return "on" === WI ? (0, XI.jsx)(Cs, {
        gameAnalyticsId: RI,
        userContext: sI
      }) : "failed" === WI ? (0, XI.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, XI.jsx)(dI.b, {
          name: "face-dizzy"
        }), QI("studio:replaysStartFailed"), (0, XI.jsx)(rI.V, {
          onClick: () => {
            HI.d.startNow()
          },
          children: QI("general:tryAgain")
        })]
      }) : (0, XI.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, XI.jsx)(KI.b, {})
      })
    }

    function Cs(II) {
      var RI, sI;
      let {
        gameAnalyticsId: QI,
        userContext: eI
      } = II;
      const {
        t: gI
      } = (0, pI.H)(), MI = function(II, RI) {
        const {
          t: sI
        } = (0, pI.H)(), [QI, TI] = (0, WI.useState)({
          status: "loading"
        });
        return (0, WI.useEffect)((() => {
          let WI = !1;
          return TI({
            status: "loading"
          }), xs.d.listReplays(RI, II).then((II => {
            WI || TI({
              status: "loaded",
              value: II
            })
          })).catch((II => {
            console.error("Failed to list studio replays", II), WI || TI({
              status: "error",
              message: (0, jI.l)(II, sI("studio:replaysLoadFailed"))
            })
          })), () => {
            WI = !0
          }
        }), [II]), QI
      }(QI, eI), [OI, lI] = (0, vI.o)(), AI = (0, jI.J)(OI.get(Ks)), cI = (0, jI.H)(OI.get(rs)), zI = OI.get(vs), JI = "loaded" === MI.status ? (0, jI.c)(MI.value.recordings, AI, cI) : [], qI = "loaded" === MI.status ? (0, jI.U)(MI.value.recordings, JI, zI) : [], wI = null !== (RI = null !== zI && void 0 !== zI ? zI : null === (sI = qI[0]) || void 0 === sI ? void 0 : sI.recordingId) && void 0 !== RI ? RI : null, [EI, kI] = (0, WI.useState)(zI), [bI, xI] = (0, WI.useState)(!1), SI = (0, WI.useRef)(null), HI = (0, WI.useRef)(null !== zI), ZI = (0, WI.useRef)(null);

      function LI(II) {
        II === EI && II === wI || (ZI.current = null, HI.current = !0, xI(!0), kI(II), lI((RI => {
          (0, vI.h)(RI, vs, II)
        }), {
          push: !0
        }))
      }

      function CI(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        wI !== EI && (ZI.current = wI), lI((sI => {
          (0, vI.h)(sI, vs, wI), (0, vI.h)(sI, Ks, (0, jI.g)(II)), RI && (0, vI.h)(sI, rs, null)
        }))
      }
      if ((0, WI.useEffect)((() => {
          null !== zI && zI !== ZI.current && kI(zI)
        }), [zI]), (0, WI.useEffect)((() => {
          HI.current && null !== SI.current && (HI.current = !1, SI.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [EI, MI.status]), "loading" === MI.status) return (0, XI.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, XI.jsx)(KI.b, {})
      });
      if ("error" === MI.status) return (0, XI.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, XI.jsx)(dI.b, {
          name: "face-dizzy"
        }), MI.message]
      });
      const {
        recordings: FI,
        dailyQuota: iI
      } = MI.value;
      if (0 === FI.length) return (0, XI.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, XI.jsx)(dI.b, {
          name: "video"
        }), gI(0 === iI ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const mI = jI.N.filter((II => FI.some((RI => (0, jI.D)(RI, II))))),
        VI = wI !== EI;
      return (0, XI.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, XI.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== cI && (0, XI.jsxs)(rI.V, {
            active: !0,
            onClick: () => {
              CI(AI, !0)
            },
            children: [gI("studio:replaysFilterEndedAt", {
              minutes: (0, nI.u)(cI.minute, cI.orLonger ? cI.minute : 1 / 0)
            }), (0, XI.jsx)(dI.b, {
              name: "xmark"
            })]
          }), mI.map((II => (0, XI.jsx)(rI.V, {
            active: AI.includes(II),
            onClick: () => {
              ! function(II) {
                CI(AI.includes(II) ? AI.filter((RI => RI !== II)) : [...AI, II])
              }(II)
            },
            children: gI(ds[II])
          }, II))), iI > 0 && (0, XI.jsx)("span", {
            className: "StudioReplaysQuota",
            children: gI("studio:replaysQuota", {
              count: iI
            })
          })]
        }), (0, XI.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, XI.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === JI.length && (0, XI.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [gI("studio:replaysNoMatch"), (0, XI.jsx)(rI.V, {
                onClick: () => {
                  CI([], !0)
                },
                children: gI("studio:replaysClearFilters")
              })]
            }), qI.map((II => (0, XI.jsx)(Zs, {
              item: II,
              selected: II.recordingId === wI,
              onSelect: () => {
                LI(II.recordingId)
              }
            }, II.recordingId)))]
          }), null !== wI && (0, XI.jsxs)("div", {
            ref: SI,
            className: TI()("StudioReplayViewer", {
              StudioReplayViewerWaiting: VI
            }),
            children: [!VI && (0, XI.jsx)(Hs, {
              gameAnalyticsId: QI,
              recordingId: wI,
              userContext: eI,
              autoPlay: bI
            }, wI), VI && (0, XI.jsx)(ps, {
              onPlay: () => {
                LI(wI)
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