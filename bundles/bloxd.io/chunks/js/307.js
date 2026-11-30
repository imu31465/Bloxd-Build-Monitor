export const id = 307;
export const ids = [307];
export const modules = {
  43010: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      default: () => Ul
    });
    var oC = lC(81),
      aC = lC(1214),
      PC = lC.n(aC);
    const AC = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      KC = 3e3;

    function LC(CC) {
      return CC.down && CC.inPlay && !CC.bound
    }

    function vC(CC, DC) {
      let lC = 0,
        oC = CC.length;
      for (; lC < oC;) {
        const aC = lC + oC >> 1;
        CC[aC].atMs <= DC ? lC = aC + 1 : oC = aC
      }
      return lC - 1
    }

    function bC(CC) {
      let {
        code: DC,
        unbound: lC
      } = CC;
      return `${DC}:${lC}`
    }

    function cC(CC, DC) {
      return DC[1] - CC[1] || (CC[0] < DC[0] ? -1 : 1)
    }
    const hC = {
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

    function kC(CC) {
      var DC;
      const lC = hC[CC];
      if (void 0 !== lC) return lC;
      const oC = null !== (DC = /^(?:Key|Digit)(.)$/.exec(CC)) && void 0 !== DC ? DC : /^Numpad(.+)$/.exec(CC);
      return null !== oC ? CC.startsWith("Numpad") ? `Num ${oC[1]}` : oC[1] : CC
    }
    const QC = 250,
      rC = 60;
    var yC = lC(1431);
    const iC = 6;

    function XC(CC) {
      const DC = Math.max(0, Math.floor(CC / 1e3)),
        lC = Math.floor(DC / 3600),
        oC = Math.floor(DC % 3600 / 60),
        aC = String(DC % 60).padStart(2, "0");
      return lC > 0 ? `${lC}:${String(oC).padStart(2,"0")}:${aC}` : `${oC}:${aC}`
    }

    function RC(CC, DC) {
      return getComputedStyle(CC).getPropertyValue(DC).trim()
    }

    function EC(CC, DC) {
      switch (CC.kind) {
        case "note":
          return CC.label;
        case "hidden":
          return DC.tabHidden;
        default:
          return DC[CC.kind]
      }
    }

    function xC(CC) {
      let {
        draw: DC,
        className: lC
      } = CC;
      const aC = (0, oC.useRef)(null);
      return (0, oC.useEffect)((() => {
        const CC = aC.current,
          lC = CC.getContext("2d");
        if (null === DC || null === lC) return;
        const {
          clientWidth: oC,
          clientHeight: PC
        } = CC, AC = window.devicePixelRatio;
        CC.width = Math.round(oC * AC), CC.height = Math.round(PC * AC), lC.setTransform(AC, 0, 0, AC, 0, 0), DC(lC, oC, PC, CC)
      }), [DC]), (0, yC.jsx)("canvas", {
        ref: aC,
        className: lC
      })
    }

    function nC(CC) {
      let {
        controller: DC,
        frames: lC,
        input: aC,
        markers: PC,
        inactiveRanges: AC,
        videoGaps: vC,
        labels: bC
      } = CC;
      const {
        timeline: hC
      } = DC, nC = (0, oC.useRef)(null), [wC, uC] = (0, oC.useState)(0), [jC, SC] = (0, oC.useState)(null), BC = (0, oC.useRef)(null), sC = Math.max(1, hC.durationMs);
      ! function(CC, DC, lC) {
        (0, oC.useEffect)((() => {
          let oC = 0,
            aC = NaN;
          const PC = () => {
            var AC;
            oC = requestAnimationFrame(PC);
            const KC = (null !== (AC = DC.current) && void 0 !== AC ? AC : CC.getPositionMs()) / Math.max(1, CC.timeline.durationMs) * 100;
            KC !== aC && (aC = KC, lC.current.style.setProperty("--brv-position", `${KC}%`))
          };
          return PC(), () => {
            cancelAnimationFrame(oC)
          }
        }), [CC])
      }(DC, BC, nC), (0, oC.useEffect)((() => {
        const CC = nC.current,
          DC = new ResizeObserver((() => {
            uC(CC.clientWidth)
          }));
        return DC.observe(CC), () => {
          DC.disconnect()
        }
      }), []);
      const ZC = (0, oC.useMemo)((() => 0 === wC ? null : function(CC, DC, lC) {
          const oC = Math.max(1, Math.min(lC, Math.floor(DC.durationMs / QC))),
            aC = DC.durationMs / oC,
            PC = new Array(oC).fill(0);
          for (const AC of CC) DC.contains(AC.atMs) && PC[Math.min(oC - 1, Math.floor(DC.toPosition(AC.atMs) / aC))]++;
          return {
            bucketMs: aC,
            fps: PC.map((CC => 0 === CC ? null : 1e3 * CC / aC))
          }
        }(lC, hC, Math.round(wC))), [lC, hC, wC]),
        UC = DC.lowFps,
        TC = (0, oC.useMemo)((() => null === ZC ? null : (CC, DC, lC, oC) => {
          ! function(CC, DC, lC, oC, aC, PC) {
            CC.clearRect(0, 0, lC, oC);
            const AC = lC / DC.fps.length;
            DC.fps.forEach(((DC, lC) => {
              if (null === DC) return;
              const KC = Math.max(1, Math.min(DC, rC) / rC * oC);
              CC.fillStyle = DC < aC ? PC.lowFps : PC.fps, CC.fillRect(lC * AC, oC - KC, Math.max(1, AC), KC)
            }))
          }(CC, ZC, DC, lC, UC, {
            fps: RC(oC, "--brv-fps"),
            lowFps: RC(oC, "--brv-low-fps")
          })
        }), [ZC, UC]),
        dC = (0, oC.useMemo)((() => {
          if (0 === wC || !aC.inputRecorded) return null;
          const CC = function(CC, DC, lC) {
            const oC = Math.max(1, DC.durationMs) / lC,
              aC = new Array(lC).fill(0),
              PC = new Array(lC).fill(0);
            for (const AC of CC) {
              if (!AC.down || !DC.contains(AC.atMs)) continue;
              const CC = Math.min(lC - 1, Math.floor(DC.toPosition(AC.atMs) / oC));
              aC[CC]++, LC(AC) && PC[CC]++
            }
            return {
              presses: aC,
              unbound: PC
            }
          }(aC.keys, hC, Math.max(1, Math.round(wC)));
          return (DC, lC, oC, aC) => {
            ! function(CC, DC, lC, oC, aC) {
              CC.clearRect(0, 0, lC, oC);
              const PC = lC / DC.presses.length;
              DC.presses.forEach(((lC, AC) => {
                if (0 === lC) return;
                const KC = DC.unbound[AC] > 0;
                CC.globalAlpha = KC ? 1 : Math.min(1, .35 + .15 * lC), CC.fillStyle = KC ? aC.unbound : aC.presses, CC.fillRect(AC * PC, 0, Math.max(KC ? 2 : 1, PC), oC)
              })), CC.globalAlpha = 1
            }(DC, CC, lC, oC, {
              presses: RC(aC, "--brv-key-press"),
              unbound: RC(aC, "--brv-key-unbound")
            })
          }
        }), [aC, hC, wC]),
        MC = (0, oC.useMemo)((() => function(CC) {
          const DC = [];
          for (const oC of CC) {
            var lC;
            if (!LC(oC)) continue;
            let CC = DC.at(-1);
            (void 0 === CC || oC.atMs - CC.endMs > KC) && (CC = {
              startMs: oC.atMs,
              endMs: oC.atMs,
              counts: new Map
            }, DC.push(CC)), CC.endMs = oC.atMs, CC.counts.set(oC.code, (null !== (lC = CC.counts.get(oC.code)) && void 0 !== lC ? lC : 0) + 1)
          }
          return DC.map((CC => {
            let {
              startMs: DC,
              endMs: lC,
              counts: oC
            } = CC;
            return {
              startMs: DC,
              endMs: lC,
              keys: [...oC].sort(cC)
            }
          }))
        }(aC.keys.filter((CC => hC.contains(CC.atMs))))), [aC.keys, hC]),
        IC = CC => hC.toPosition(CC) / sC * 100,
        eC = CC => IC(CC) / 100 * wC,
        qC = CC => {
          const DC = nC.current.getBoundingClientRect();
          return {
            px: CC - DC.left,
            positionMs: Math.max(0, Math.min(DC.width, CC - DC.left)) / DC.width * sC
          }
        },
        tC = null === jC || 0 === wC ? null : {
          px: jC,
          positionMs: Math.max(0, Math.min(wC, jC)) / wC * sC
        },
        FC = null === tC || null === ZC ? null : function(CC, DC) {
          const lC = Math.max(0, Math.min(CC.fps.length - 1, Math.floor(DC / CC.bucketMs))),
            oC = CC.fps[lC];
          return null === oC ? null : Math.round(oC)
        }(ZC, tC.positionMs),
        JC = null !== tC && vC.some((CC => tC.px >= eC(CC.startMs) && tC.px < eC(CC.endMs))),
        OC = null === tC ? void 0 : PC.find((CC => {
          var DC;
          return tC.px >= eC(CC.atMs) - iC && tC.px <= eC(null !== (DC = CC.endMs) && void 0 !== DC ? DC : CC.atMs) + iC
        })),
        VC = null === tC ? void 0 : MC.find((CC => tC.px >= eC(CC.startMs) - iC && tC.px <= eC(CC.endMs) + iC));
      return (0, yC.jsxs)("div", {
        ref: nC,
        className: aC.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: CC => {
          CC.currentTarget.setPointerCapture(CC.pointerId);
          const DC = qC(CC.clientX);
          SC(DC.px), BC.current = DC.positionMs
        },
        onPointerMove: CC => {
          const DC = qC(CC.clientX);
          SC(DC.px), null !== BC.current && (BC.current = DC.positionMs)
        },
        onPointerUp: CC => {
          null !== BC.current && (DC.seekToPosition(qC(CC.clientX).positionMs), BC.current = null)
        },
        onPointerCancel: () => {
          BC.current = null, SC(null)
        },
        onPointerLeave: () => {
          SC(null)
        },
        children: [(0, yC.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, yC.jsx)(xC, {
            draw: TC,
            className: "brv-seekbar-canvas"
          }), AC.map((CC => {
            const DC = IC(CC.startMs);
            return (0, yC.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${DC}%`,
                width: IC(CC.endMs) - DC + "%"
              }
            }, CC.startMs)
          })), vC.map((CC => {
            const DC = IC(CC.startMs);
            return (0, yC.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${DC}%`,
                width: IC(CC.endMs) - DC + "%"
              }
            }, CC.startMs)
          })), (0, yC.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== tC && (0, yC.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: tC.px
            }
          })]
        }), aC.inputRecorded && (0, yC.jsx)(xC, {
          draw: dC,
          className: "brv-seekbar-input"
        }), (0, yC.jsx)("div", {
          className: "brv-seekbar-markers",
          children: PC.map(((CC, DC) => {
            var lC;
            const oC = IC(CC.atMs),
              aC = void 0 !== CC.endMs;
            return (0, yC.jsx)("div", {
              className: `brv-marker brv-marker-${CC.kind}${aC?" brv-marker-range":""}`,
              style: {
                left: `${oC}%`,
                width: aC ? IC(null !== (lC = CC.endMs) && void 0 !== lC ? lC : CC.atMs) - oC + "%" : void 0
              }
            }, DC)
          }))
        }), (0, yC.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== tC && (0, yC.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: tC.px
          },
          children: [XC(tC.positionMs), null !== FC && ` \xb7 ${bC.fps(FC)}`, void 0 !== OC && ` \xb7 ${EC(OC,bC)}`, JC && ` \xb7 ${bC.videoGap}`, void 0 !== VC && ` \xb7 ${bC.unboundKeys((HC=VC.keys,HC.map((CC=>{let[DC,lC]=CC;return lC>1?`${kC(DC)} \xd7${lC}`:kC(DC)})).join(", ")))}`]
        })]
      });
      var HC
    }
    var wC = lC(5737),
      uC = lC(1312),
      jC = lC(5614),
      SC = lC(1572),
      BC = lC(1700),
      sC = lC(1581),
      ZC = lC(7705),
      UC = lC(6259),
      TC = lC(6251);
    const dC = [.5, 1, 2, 4, 8, 16];
    var MC = lC(43015);

    function IC(CC) {
      const DC = CC.filter((CC => CC.endMs > CC.startMs)).sort(((CC, DC) => CC.startMs - DC.startMs)),
        lC = [];
      for (const oC of DC) {
        const CC = lC.at(-1);
        void 0 !== CC && oC.startMs <= CC.endMs ? CC.endMs = Math.max(CC.endMs, oC.endMs) : lC.push({
          ...oC
        })
      }
      return lC
    }
    class eC {
      constructor(CC) {
        this.Ey = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.Ey = IC(CC), this.positionStarts = [];
        let DC = 0;
        for (const lC of this.Ey) this.positionStarts.push(DC), DC += lC.endMs - lC.startMs;
        this.durationMs = DC
      }
      get startMs() {
        var CC, DC;
        return null !== (CC = null === (DC = this.Ey[0]) || void 0 === DC ? void 0 : DC.startMs) && void 0 !== CC ? CC : 0
      }
      get endMs() {
        var CC, DC;
        return null !== (CC = null === (DC = this.Ey.at(-1)) || void 0 === DC ? void 0 : DC.endMs) && void 0 !== CC ? CC : 0
      }
      toPosition(CC) {
        for (let DC = 0; DC < this.Ey.length; DC++) {
          const lC = this.Ey[DC];
          if (CC < lC.endMs) return this.positionStarts[DC] + Math.max(0, CC - lC.startMs)
        }
        return this.durationMs
      }
      toTime(CC) {
        const DC = Math.max(0, Math.min(this.durationMs, CC));
        for (let lC = this.Ey.length - 1; lC >= 0; lC--)
          if (DC >= this.positionStarts[lC]) return this.Ey[lC].startMs + (DC - this.positionStarts[lC]);
        return this.startMs
      }
      contains(CC) {
        return this.Ey.some((DC => CC >= DC.startMs && CC < DC.endMs))
      }
      nextPlayableTime(CC) {
        for (const DC of this.Ey) {
          if (CC < DC.startMs) return DC.startMs;
          if (CC < DC.endMs) return CC
        }
        return null
      }
    }

    function qC(CC) {
      return [...CC].sort(((CC, DC) => CC.startMs - DC.startMs))
    }

    function tC(CC, DC) {
      let lC = 1 / 0,
        oC = -1 / 0;
      const aC = CC => {
        lC = Math.min(lC, CC), oC = Math.max(oC, CC)
      };
      for (const PC of [...CC.videoSegments, ...CC.telemetryChunks]) aC(PC.startMs), aC(PC.endMs);
      for (const PC of CC.domEvents) aC(DC.toEpoch(PC.timestamp));
      return lC < oC ? {
        startMs: lC,
        endMs: oC
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class FC {
      constructor(CC, DC) {
        this.wallNowMs = DC, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = CC, this.anchorWallMs = DC()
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
      timeAtWall(CC) {
        return this.playingState ? this.anchorTimeMs + (CC - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(CC) {
        this.anchorTimeMs = CC, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(CC) {
        this.reanchor(), this.speedState = CC
      }
      reanchor() {
        const CC = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(CC), this.anchorWallMs = CC
      }
    }
    const JC = "bloxd-clock";
    class OC {
      constructor(CC) {
        this.samples = void 0, this.samples = [];
        for (const lC of CC) {
          var DC;
          const CC = lC.data;
          lC.type === MC.d.Custom && (null === CC || void 0 === CC ? void 0 : CC.tag) === JC && "number" === typeof(null === (DC = CC.payload) || void 0 === DC ? void 0 : DC.epochMs) && this.samples.push({
            domMs: lC.timestamp,
            offsetMs: CC.payload.epochMs - lC.timestamp
          })
        }
        this.samples.sort(((CC, DC) => CC.domMs - DC.domMs))
      }
      toEpoch(CC) {
        return CC + this.offsetAtDom(CC)
      }
      toDom(CC) {
        return CC - this.offsetAtDom(CC)
      }
      offsetAtDom(CC) {
        var DC, lC;
        let oC = 0,
          aC = this.samples.length - 1;
        for (; oC < aC;) {
          const DC = Math.ceil((oC + aC) / 2);
          this.samples[DC].domMs <= CC ? oC = DC : aC = DC - 1
        }
        return null !== (DC = null === (lC = this.samples[oC]) || void 0 === lC ? void 0 : lC.offsetMs) && void 0 !== DC ? DC : 0
      }
    }
    const VC = new Set([MC.h.MouseMove, MC.h.MouseInteraction, MC.h.Scroll, MC.h.Input, MC.h.TouchMove, MC.h.Drag]),
      HC = "bloxd-active",
      WC = "player_death",
      mC = "error",
      fC = {
        $exception: "error",
        [mC]: "error",
        death: "death",
        [WC]: "death"
      };

    function GC(CC, DC, lC) {
      return function(CC, DC) {
        const lC = [];
        for (const oC of CC) {
          let CC = oC.startMs;
          for (const aC of DC) aC.endMs <= CC || aC.startMs >= oC.endMs || (aC.startMs > CC && lC.push({
            startMs: CC,
            endMs: aC.startMs
          }), CC = Math.max(CC, aC.endMs));
          CC < oC.endMs && lC.push({
            startMs: CC,
            endMs: oC.endMs
          })
        }
        return lC
      }(function(CC) {
        const DC = [];
        for (const lC of CC) {
          const CC = DC.at(-1);
          void 0 !== CC && lC.atMs - CC.endMs <= 5e3 ? CC.endMs = lC.atMs : DC.push({
            startMs: lC.atMs,
            endMs: lC.atMs
          })
        }
        return DC
      }(CC), IC([...DC, ...lC])).filter((CC => CC.endMs - CC.startMs >= 1e3))
    }

    function gC(CC) {
      var DC, lC, oC;
      return CC.type === MC.d.IncrementalSnapshot ? VC.has(null !== (lC = null === (oC = CC.data) || void 0 === oC ? void 0 : oC.source) && void 0 !== lC ? lC : -1) : CC.type === MC.d.Custom && (null === (DC = CC.data) || void 0 === DC ? void 0 : DC.tag) === HC
    }

    function zC(CC, DC) {
      const lC = [];
      for (const AC of CC)
        if (AC.type === MC.d.Custom) {
          var oC;
          const CC = null === (oC = AC.data) || void 0 === oC ? void 0 : oC.tag,
            aC = void 0 === CC ? void 0 : fC[CC];
          void 0 !== aC && lC.push({
            kind: aC,
            atMs: DC.toEpoch(AC.timestamp)
          })
        } else if (AC.type === MC.d.Plugin) {
        var aC, PC;
        const CC = AC.data;
        "rrweb/console@1" !== (null === CC || void 0 === CC ? void 0 : CC.plugin) || "error" !== (null === (aC = CC.payload) || void 0 === aC ? void 0 : aC.level) && "assert" !== (null === (PC = CC.payload) || void 0 === PC ? void 0 : PC.level) || lC.push({
          kind: "error",
          atMs: DC.toEpoch(AC.timestamp)
        })
      }
      return lC
    }
    const YC = 3e6;
    class NC {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : YC;
        this.fetchUrls = CC, this.onUrls = DC, this.wallNowMs = lC, this.refreshableAfterMs = oC, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = lC()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const CC = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        CC > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), CC) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(CC) {
        this.inFlight = !0;
        const DC = this.wallNowMs();
        this.lastRefreshWallMs = DC;
        let lC = !1;
        CC().then((CC => {
          this.destroyed || (this.urlsFetchedAtWallMs = DC, this.onUrls(CC))
        })).catch((CC => {
          console.error("Failed to refresh the replay's URLs.", CC), lC = !0
        })).finally((() => {
          this.inFlight = !1, lC && this.request()
        }))
      }
    }
    class pC {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : YC;
        this.source = CC, this.description = DC, this.wallNowMs = lC, this.refreshableAfterMs = oC, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(CC) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const DC = this.wallNowMs();
        for (const lC of CC) this.entries.set(lC.sequence, {
          urls: lC,
          fetchedAtWallMs: DC
        })
      }
      get(CC) {
        const DC = this.getFresh(CC);
        return null !== DC ? DC : null === this.source || this.unavailable.has(CC) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(CC) {
        return null === this.getFresh(CC) && !this.unavailable.has(CC)
      }
      request(CC) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const DC = CC.filter((CC => this.needs(CC)));
        DC.length > 0 && this.fetch(this.source, DC.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(CC) {
        const DC = this.entries.get(CC);
        return void 0 === DC ? null : null === this.source || this.wallNowMs() - DC.fetchedAtWallMs < this.refreshableAfterMs ? DC.urls : null
      }
      fetch(CC, DC) {
        this.inFlight = !0;
        const lC = this.wallNowMs();
        CC.load(DC).then((CC => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const oC = new Set;
          for (const DC of CC) this.entries.set(DC.sequence, {
            urls: DC,
            fetchedAtWallMs: lC
          }), oC.add(DC.sequence);
          for (const lC of DC) oC.has(lC) || (console.warn(`Replay sequence ${lC} has no ${this.description}.`), this.unavailable.add(lC))
        })).catch((CC => {
          console.error(`Failed to fetch the replay's ${this.description}.`, CC), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class CD {
      constructor(CC, DC, lC, oC) {
        let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          AC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : YC;
        this.load = DC, this.onLoaded = lC, this.onFailed = oC, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = DD([]), this.hidden = [], this.destroyed = !1, this.chunks = [...CC].sort(((CC, DC) => CC.startMs - DC.startMs)).map((CC => ({
          chunk: CC,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new pC(aC, "telemetry URLs", PC, AC), this.urls.reset(oD(CC))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((CC => "loaded" === CC.status)).length
      }
      update(CC, DC, lC) {
        if (null === this.load || this.destroyed) return;
        const oC = DC.toPosition(CC),
          aC = DC.toTime(oC - 1e4),
          PC = DC.toTime(oC + 6e4 * Math.max(1, lC)),
          AC = DC.toTime(oC + 12e4 * Math.max(1, lC)),
          KC = this.chunks.filter((CC => "idle" === CC.status && CC.chunk.endMs >= aC && CC.chunk.startMs <= AC)).sort(((DC, lC) => aD(CC, DC.chunk) - aD(CC, lC.chunk)));
        this.urls.request(KC.flatMap((CC => {
          var DC;
          let {
            chunk: lC
          } = CC;
          return null !== (DC = lC.sequence) && void 0 !== DC ? DC : []
        })));
        for (const LC of KC) {
          if (this.loading >= 3) return;
          const CC = LC.chunk.startMs <= PC ? this.getUrl(LC.chunk) : null;
          null !== CC && this.startLoad(LC, CC, this.load)
        }
      }
      replaceUrls(CC) {
        this.urls.reset(oD(CC));
        for (const DC of this.chunks) {
          const lC = CC.find((CC => CC.startMs === DC.chunk.startMs && CC.endMs === DC.chunk.endMs));
          void 0 !== lC && (DC.chunk = lC, "failed" === DC.status && (DC.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(CC) {
        var DC;
        if (void 0 === CC.sequence) return null !== (DC = CC.url) && void 0 !== DC ? DC : null;
        const lC = this.urls.get(CC.sequence);
        return "string" === typeof lC ? null : lC.url
      }
      startLoad(CC, DC, lC) {
        CC.status = "loading", CC.attempts++, this.loading++, lC(DC).then((DC => {
          this.destroyed || (CC.status = "loaded", CC.telemetry = DC, this.merge(), this.onLoaded())
        })).catch((DC => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${CC.chunk.startMs}-${CC.chunk.endMs}.`, DC), CC.status = CC.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const CC = [];
        let DC = !1;
        for (const oC of this.chunks) {
          const lC = CC.at(-1);
          if (null === oC.telemetry) {
            DC = !1;
            continue
          }
          const aC = lD(oC.telemetry, oC.chunk);
          void 0 !== lC && DC && oC.chunk.startMs <= lC.endMs + 1e3 ? (lC.telemetry.push(aC), lC.endMs = oC.chunk.endMs) : (CC.push({
            telemetry: [aC],
            endMs: oC.chunk.endMs
          }), DC = !0)
        }
        const lC = CC.map((CC => function(CC, DC) {
          const lC = CC.actions.at(-1);
          if (void 0 === lC || 0 === lC.bits) return CC;
          return {
            ...CC,
            actions: [...CC.actions, {
              atMs: DC,
              bits: 0
            }]
          }
        }(DD(CC.telemetry), CC.endMs)));
        this.merged = DD(lC), this.hidden = lC.flatMap(((DC, lC) => function(CC, DC) {
          const lC = [];
          let oC = null;
          for (const {
              atMs: aC,
              event: PC
            }
            of CC.events) "hidden" === PC && null === oC ? oC = aC : "visible" === PC && null !== oC && (lC.push({
            startMs: oC,
            endMs: aC
          }), oC = null);
          return null !== oC && lC.push({
            startMs: oC,
            endMs: DC
          }), IC(lC)
        }(DC, CC[lC].endMs)))
      }
    }

    function DD(CC) {
      return {
        inputRecorded: CC.some((CC => CC.keys.length > 0)),
        frames: CC.flatMap((CC => CC.frames)),
        states: CC.flatMap((CC => CC.states)),
        events: CC.flatMap((CC => CC.events)),
        actions: CC.flatMap((CC => CC.actions)),
        keys: CC.flatMap((CC => CC.keys))
      }
    }

    function lD(CC, DC) {
      const {
        actions: lC
      } = CC;
      return !CC.inputRecorded || lC.length > 0 && lC[0].atMs <= DC.startMs + 1 ? CC : {
        ...CC,
        actions: [{
          atMs: DC.startMs,
          bits: 0
        }, ...lC]
      }
    }

    function oD(CC) {
      return CC.flatMap((CC => {
        let {
          sequence: DC,
          url: lC
        } = CC;
        return void 0 === DC || void 0 === lC ? [] : [{
          sequence: DC,
          url: lC
        }]
      }))
    }

    function aD(CC, DC) {
      return CC < DC.startMs ? DC.startMs - CC : CC > DC.endMs ? 2 * (CC - DC.endMs) : 0
    }
    class PD {
      constructor(CC, DC, lC, oC) {
        this.data = CC, this.domClock = DC, this.timeline = lC, this.options = oC, this.telemetry = void 0, this.activityTimes = void 0, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.activityTimes = function(CC, DC) {
          return CC.filter(gC).map((CC => DC.toEpoch(CC.timestamp)))
        }(CC.domEvents, DC), this.telemetry = new CD(CC.telemetryChunks, oC.loadTelemetryChunk, (() => {
          this.rebuild()
        }), oC.onTelemetryFailed, oC.telemetryUrls), this.rebuild()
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
      update(CC, DC) {
        this.telemetry.update(CC, this.timeline, DC)
      }
      replaceTelemetryUrls(CC) {
        this.telemetry.replaceUrls(CC)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(CC) {
        return this.telemetry.hiddenRanges.some(AD(CC))
      }
      isVideoGapAt(CC) {
        return this.videoGapRanges.some(AD(CC))
      }
      rebuild() {
        const CC = this.telemetry.telemetry,
          DC = this.telemetry.hiddenRanges;
        this.videoGapRanges = GC(CC.frames, this.data.videoSegments, DC), this.inactiveRangeList = function(CC, DC, lC, oC) {
          const aC = [...DC];
          if (CC.length > 0) {
            const DC = [lC.startMs, ...CC, lC.endMs];
            for (let CC = 1; CC < DC.length; CC++) {
              const lC = DC[CC - 1],
                PC = DC[CC] - 1e3;
              PC - lC >= oC && aC.push({
                startMs: lC,
                endMs: PC
              })
            }
          }
          return IC(aC).filter((CC => CC.endMs - CC.startMs >= oC))
        }(this.activityTimes, DC, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(CC) {
          const {
            timeline: DC
          } = CC;
          return [...zC(CC.domEvents, CC.domClock), ...CC.telemetry.events.filter((CC => {
            let {
              event: DC
            } = CC;
            return "contextLost" === DC
          })).map((CC => {
            let {
              atMs: DC
            } = CC;
            return {
              kind: "graphicsCrash",
              atMs: DC
            }
          })), ...CC.hidden.map((CC => ({
            kind: "hidden",
            atMs: CC.startMs,
            endMs: CC.endMs
          }))), ...CC.extraMarkers].filter((CC => CC.atMs >= DC.startMs && CC.atMs <= DC.endMs && (DC.contains(CC.atMs) || DC.contains(CC.atMs - 1)))).sort(((CC, DC) => CC.atMs - DC.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: CC,
          extraMarkers: this.data.markers,
          hidden: DC,
          timeline: this.timeline
        })
      }
    }

    function AD(CC) {
      return DC => CC >= DC.startMs && CC < DC.endMs
    }
    class KD {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (CC, DC, lC) => {
            let {
              replayer: oC
            } = lC;
            this.record(CC), DC && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(oC)
            })))
          }
        }
      }
      settle(CC) {
        const DC = CC.iframe.contentDocument;
        if (null === DC || void 0 === DC || !DC.documentElement.classList.contains("rrweb-paused")) return;
        const lC = CC.getMetaData().startTime + CC.getCurrentTime();
        ! function(CC, DC, lC, oC) {
          for (const aC of CC) {
            const CC = aC.effect,
              PC = lC.get(DC.getId(CC.target)),
              AC = void 0 === PC ? 1 / 0 : oC - PC,
              KC = Math.min(Math.max(AC, Number(aC.currentTime)), Number(CC.getComputedTiming().endTime));
            Number.isFinite(KC) && (aC.currentTime = KC)
          }
        }(DC.getAnimations(), CC.getMirror(), this.addedAt, lC)
      }
      record(CC) {
        if (CC.type === MC.d.FullSnapshot) this.addedAt.clear();
        else if (CC.type === MC.d.IncrementalSnapshot && CC.data.source === MC.h.Mutation) {
          for (const {
              id: DC
            }
            of CC.data.removes) this.addedAt.delete(DC);
          for (const {
              node: DC
            }
            of CC.data.adds) this.addedAt.set(DC.id, CC.timestamp)
        }
      }
    }
    const LD = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      vD = new Set(["srcset", "imagesrcset"]),
      bD = new Set(["to", "from", "by", "values"]),
      cD = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      hD = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      kD = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      QD = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      rD = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      yD = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      iD = /^data:image\/(?!svg)/i,
      XD = "about:invalid";

    function RD(CC, DC) {
      let {
        hosts: lC
      } = DC, oC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const aC = CC.trim();
      if (/[\\\u0000-\u001f]/.test(aC)) return !1;
      if (!yD.test(aC)) return !0;
      let PC;
      try {
        PC = new URL(aC.startsWith("//") ? `https:${aC}` : aC)
      } catch {
        return !1
      }
      return "data:" === PC.protocol ? oC ? "text/css" !== aC.slice(5).split(/[,;]/)[0].trim().toLowerCase() : iD.test(aC) : "blob:" === PC.protocol || ("http:" === PC.protocol || "https:" === PC.protocol) && lC.some((CC => PC.hostname === CC || PC.hostname.endsWith(`.${CC}`)))
    }

    function ED(CC, DC) {
      return CC.replace(hD, (function(CC) {
        for (var lC = arguments.length, oC = new Array(lC > 1 ? lC - 1 : 0), aC = 1; aC < lC; aC++) oC[aC - 1] = arguments[aC];
        if (RD(oC.slice(0, 7).find((CC => "string" === typeof CC)), DC, !0)) return CC;
        const PC = CC.slice(0, 4).toLowerCase();
        return "url(" === PC ? `url("${XD}")` : "@imp" === PC ? `@import "${XD}"` : `"${XD}"`
      }))
    }

    function xD(CC) {
      return rD.test(CC.replace(hD, '""'))
    }

    function nD(CC) {
      let DC = "between";
      for (let lC = 0; lC < CC.length; lC++) {
        const oC = CC[lC];
        if ("/" === oC && "*" === CC[lC + 1]) {
          if (lC = CC.indexOf("*/", lC + 2), -1 === lC) return "open";
          lC++, DC = "between"
        } else if ('"' === oC || "'" === oC) {
          for (lC++; lC < CC.length && CC[lC] !== oC && !/[\n\r\f]/.test(CC[lC]); lC++) "\\" === CC[lC] && lC++;
          if (lC >= CC.length) return "open";
          DC = "token"
        } else "\\" === oC ? (lC++, DC = "token") : ";" === oC || "{" === oC || "}" === oC ? DC = "between" : /\s/.test(oC) || (DC = "token")
      }
      return DC
    }

    function wD(CC, DC) {
      const lC = ED(CC, DC);
      if (xD(lC) || "open" === nD(lC)) return "";
      if (!lC.includes("\\")) return lC;
      const oC = function(CC) {
        return CC.replace(QD, ((CC, DC, lC) => void 0 !== DC ? String.fromCodePoint(Math.min(parseInt(DC, 16), 1114111)) : null !== lC && void 0 !== lC ? lC : ""))
      }(lC);
      return ED(oC, DC) !== oC || xD(oC) ? "" : lC
    }

    function uD(CC, DC) {
      const lC = kD.test(CC) ? wD(CC, DC) : CC;
      return lC.split("/* rr_split */").every((CC => "between" === nD(CC))) ? lC : ""
    }

    function jD(CC, DC, lC) {
      if ("string" === typeof DC) {
        const oC = CC.toLowerCase();
        if (cD.has(oC)) return null;
        if (vD.has(oC)) return function(CC, DC) {
          return CC.split(",").every((CC => {
            const lC = CC.trim().split(/\s+/)[0];
            return void 0 === lC || "" === lC || RD(lC, DC)
          }))
        }(DC, lC) ? DC : null;
        if (bD.has(oC)) {
          return DC.split(";").every((CC => RD(CC, lC))) ? jD("", DC, lC) : null
        }
        return LD.has(oC) ? RD(DC, lC) ? DC : null : "_csstext" === oC ? uD(DC, lC) : kD.test(DC) ? wD(DC, lC) : DC
      }
      if (Array.isArray(DC)) return DC.map((CC => jD("", CC, lC)));
      if (null !== DC && "object" === typeof DC) {
        const oC = "style" === CC.toLowerCase(),
          aC = {};
        for (const [CC, AC] of Object.entries(DC)) aC[CC] = jD(oC ? "" : CC, AC, lC);
        const {
          id: PC
        } = aC;
        if ("number" === typeof PC && lC.styleTextIds.has(PC))
          for (const CC of ["textContent", "value"]) {
            const DC = aC[CC];
            "string" === typeof DC && (aC[CC] = uD(DC, lC))
          }
        return aC
      }
      return DC
    }

    function SD(CC, DC) {
      const lC = (CC, oC) => {
        if (null === CC || "object" !== typeof CC) return;
        const aC = CC;
        if (DC(aC, oC), Array.isArray(aC.childNodes))
          for (const DC of aC.childNodes) lC(DC, aC.id)
      };
      for (const oC of CC) {
        const CC = oC.data;
        if (oC.type === MC.d.FullSnapshot) lC(null === CC || void 0 === CC ? void 0 : CC.node, null);
        else if (oC.type === MC.d.IncrementalSnapshot && Array.isArray(null === CC || void 0 === CC ? void 0 : CC.adds))
          for (const DC of CC.adds) lC(null === DC || void 0 === DC ? void 0 : DC.node, null === DC || void 0 === DC ? void 0 : DC.parentId)
      }
    }

    function BD(CC) {
      const DC = new Set,
        lC = [];
      SD(CC, ((CC, oC) => {
        let {
          id: aC,
          tagName: PC
        } = CC;
        "number" === typeof aC && ("string" === typeof PC && "style" === PC.toLowerCase() && DC.add(aC), lC.push({
          id: aC,
          parentId: oC
        }))
      }));
      const oC = new Set;
      for (const {
          id: aC,
          parentId: PC
        }
        of lC) "number" === typeof PC && DC.has(PC) && oC.add(aC);
      return oC
    }
    const sD = {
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
      ZD = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      UD = "(min-width: 0px)",
      TD = "(not (min-width: 0px))",
      dD = /@media\b[^{;]*/gi,
      MD = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      ID = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function eD(CC, DC) {
      return CC.replace(dD, (CC => CC.replace(MD, ((CC, lC, oC) => {
        const aC = lC.toLowerCase(),
          PC = sD[DC][aC];
        if (void 0 === oC) return "none" === PC ? TD : UD;
        const AC = oC.toLowerCase();
        return ZD[aC].includes(AC) ? AC === PC ? UD : TD : CC
      }))))
    }

    function qD(CC) {
      const DC = CC.attributes,
        lC = null === DC || void 0 === DC ? void 0 : DC.rel,
        oC = null === DC || void 0 === DC ? void 0 : DC.href;
      return "link" === CC.tagName && "string" === typeof lC && lC.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof oC ? oC : null
    }

    function tD(CC) {
      const DC = new Map;
      SD(CC, (CC => {
        const lC = qD(CC);
        null !== lC && DC.set(CC.id, lC)
      }));
      const lC = new Map;
      for (const aC of CC) {
        const CC = aC.data;
        if (aC.type === MC.d.IncrementalSnapshot && (null === CC || void 0 === CC ? void 0 : CC.source) === MC.h.Mutation)
          for (const aC of null !== (oC = CC.attributes) && void 0 !== oC ? oC : []) {
            var oC;
            const CC = aC.attributes._cssText,
              PC = DC.get(aC.id);
            "string" !== typeof CC || void 0 === PC || lC.has(PC) || lC.set(PC, CC)
          }
      }
      return lC
    }

    function FD(CC, DC, lC) {
      var oC;
      if ("string" === typeof CC) return null !== lC.pointer && ID.has(DC) ? eD(CC, lC.pointer) : CC;
      if (Array.isArray(CC)) {
        let DC = !1;
        const oC = CC.map((CC => {
          const oC = FD(CC, "", lC);
          return DC ||= oC !== CC, oC
        }));
        return DC ? oC : CC
      }
      if (null === CC || "object" !== typeof CC) return CC;
      const aC = function(CC, DC) {
        const lC = CC.attributes,
          oC = qD(CC),
          aC = null !== oC && void 0 === (null === lC || void 0 === lC ? void 0 : lC._cssText) ? DC.sheets.get(oC) : void 0;
        return void 0 === aC ? CC : {
          ...CC,
          attributes: {
            ...lC,
            _cssText: aC
          }
        }
      }(CC, lC);
      let PC = null;
      for (const [KC, LC] of Object.entries(aC)) {
        const CC = FD(LC, KC, lC);
        CC !== LC && (PC ??= {
          ...aC
        }, PC[KC] = CC)
      }
      const {
        id: AC
      } = aC;
      if (null !== lC.pointer && "number" === typeof AC && lC.styleTextIds.has(AC))
        for (const KC of ["textContent", "value"]) {
          const CC = aC[KC],
            DC = "string" === typeof CC ? eD(CC, lC.pointer) : CC;
          DC !== CC && (PC ??= {
            ...aC
          }, PC[KC] = DC)
        }
      return null !== (oC = PC) && void 0 !== oC ? oC : aC
    }
    const JD = "brv-styles",
      OD = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      VD = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${OD.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class HD {
      static create(CC, DC, lC, oC, aC, PC, AC, KC) {
        if (!DC.some((CC => CC.type === MC.d.FullSnapshot))) return null;
        const LC = function(CC, DC) {
          const lC = {
            sheets: tD(CC),
            styleTextIds: BD(CC),
            pointer: DC
          };
          return CC.map((CC => {
            if (CC.type !== MC.d.FullSnapshot && CC.type !== MC.d.IncrementalSnapshot) return CC;
            const DC = FD(CC.data, "data", lC);
            return DC === CC.data ? CC : {
              ...CC,
              data: DC
            }
          }))
        }(function(CC, DC) {
          const lC = {
            hosts: DC,
            styleTextIds: BD(CC)
          };
          return CC.map((CC => CC.type === MC.d.Meta ? CC : {
            ...CC,
            data: jD("data", CC.data, lC)
          }))
        }(DC, PC), lC);
        return new HD(CC, LC, oC, aC, AC, KC)
      }
      constructor(CC, DC, lC, oC, aC, PC) {
        var AC, KC, LC, vC;
        this.domClock = lC, this.canvasSelectors = oC, this.videoLayer = aC, this.replayer = void 0, this.pausedAnimations = new KD, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (AC = null === (KC = DC[0]) || void 0 === KC ? void 0 : KC.timestamp) && void 0 !== AC ? AC : 0, this.lastDomMs = null !== (LC = null === (vC = DC.at(-1)) || void 0 === vC ? void 0 : vC.timestamp) && void 0 !== LC ? LC : 0, this.replayer = new MC.l(DC, {
          root: CC,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: OD
        }), this.replayer.on("resize", (CC => {
          const {
            width: DC,
            height: lC
          } = CC;
          PC({
            width: DC,
            height: lC
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(CC, DC) {
        const lC = this.domOffsetAt(CC);
        DC ? this.replayer.play(lC) : this.replayer.pause(lC), this.lastDomCheckMs = performance.now()
      }
      update(CC, DC, lC) {
        lC - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = lC, this.placeVideoOverCanvas()), DC && lC - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = lC, this.checkDrift(CC))
      }
      setSpeed(CC) {
        this.replayer.setConfig({
          speed: CC
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(CC) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(CC)) - this.firstDomMs)
      }
      checkDrift(CC) {
        const DC = this.domOffsetAt(CC);
        DC >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - DC) > 400 && this.replayer.play(DC)
      }
      placeVideoOverCanvas() {
        const CC = this.replayer.iframe.contentDocument,
          DC = null === CC ? null : function(CC, DC) {
            for (const lC of DC) {
              const DC = CC.querySelector(lC);
              if (null !== DC) return DC
            }
            return null
          }(CC, this.canvasSelectors),
          lC = this.videoLayer.element;
        null !== DC ? (lC.previousSibling !== DC && DC.after(lC), lC.style.display = "", lC.style.left = `${DC.offsetLeft}px`, lC.style.top = `${DC.offsetTop}px`, lC.style.width = `${DC.offsetWidth}px`, lC.style.height = `${DC.offsetHeight}px`) : lC.style.display = "none"
      }
    }
    const WD = {
      width: 1280,
      height: 720
    };
    class mD {
      constructor(CC, DC) {
        this.root = CC, this.onViewportChanged = DC, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", CC.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(CC)
      }
      setViewport(CC) {
        var DC;
        null === CC || CC.width <= 0 || CC.height <= 0 || CC.width === (null === (DC = this.viewport) || void 0 === DC ? void 0 : DC.width) && CC.height === this.viewport.height || (this.viewport = CC, this.element.style.width = `${CC.width}px`, this.element.style.height = `${CC.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var CC;
        const DC = null !== (CC = this.viewport) && void 0 !== CC ? CC : WD,
          lC = this.root.getBoundingClientRect(),
          oC = Math.min(lC.width / DC.width, lC.height / DC.height),
          aC = (lC.width - DC.width * oC) / 2,
          PC = (lC.height - DC.height * oC) / 2;
        this.element.style.transform = `translate(${aC}px, ${PC}px) scale(${oC})`
      }
    }
    class fD {
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : YC;
        this.urls = void 0, this.urls = new pC(CC, "video URLs", DC, lC)
      }
      reset(CC) {
        this.urls.reset(CC.flatMap((CC => {
          var DC;
          return null !== (DC = function(CC) {
            return "url" in CC ? null === CC.url ? null : {
              sequence: CC.sequence,
              url: CC.url
            } : void 0 === CC.partUrls ? null : {
              sequence: CC.sequence,
              partUrls: CC.partUrls
            }
          }(CC)) && void 0 !== DC ? DC : []
        })))
      }
      get(CC) {
        return this.urls.get(CC)
      }
      update(CC, DC, lC) {
        this.urls.request(function(CC, DC, lC, oC) {
          return CC.filter((CC => CC.endMs > DC && CC.startMs < DC + lC && oC(CC.sequence))).map((CC => CC.sequence))
        }(CC, DC, 12e4 * Math.max(1, lC), (CC => this.urls.needs(CC))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function GD(CC, DC, lC) {
      const oC = [];
      let aC = CC.length,
        PC = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, CC.length)
      }, (() => (async () => {
        for (; PC < aC;) {
          const KC = PC++;
          try {
            oC[KC] = await DC(CC[KC], lC)
          } catch (AC) {
            if (lC.aborted) throw AC;
            console.warn(`Replay video part ${KC} failed to load; playing the parts before it.`, AC), aC = Math.min(aC, KC)
          }
        }
      })()))), oC.slice(0, aC)
    }

    function gD(CC) {
      const DC = [];
      let lC = 0;
      for (const bC of CC) DC.push(lC), lC += bC.byteLength;
      let oC = 0;
      const aC = lC => {
          for (; DC[oC] > lC;) oC--;
          for (; oC + 1 < DC.length && DC[oC + 1] <= lC;) oC++;
          return CC[oC][lC - DC[oC]]
        },
        PC = CC => aC(CC) * 2 ** 24 + 65536 * aC(CC + 1) + 256 * aC(CC + 2) + aC(CC + 3);
      let AC = 0,
        KC = !1,
        LC = !1,
        vC = 0;
      for (; AC + 8 <= lC;) {
        const CC = String.fromCharCode(aC(AC + 4), aC(AC + 5), aC(AC + 6), aC(AC + 7));
        let DC = PC(AC);
        if (1 === DC) {
          if (AC + 16 > lC) break;
          DC = PC(AC + 8) * 2 ** 32 + PC(AC + 12)
        } else 0 === DC && (DC = lC - AC);
        if (DC < 8 || AC + DC > lC) break;
        AC += DC, "moov" === CC ? KC = !0 : "moof" === CC ? LC = !0 : "mdat" === CC && LC ? (LC = !1, vC = AC) : !LC && vC > 0 && (vC = AC)
      }
      return KC && vC > 0 ? vC : null
    }
    async function zD(CC, DC) {
      const lC = await fetch(CC, {
        signal: DC
      });
      if (!lC.ok) throw new Error(`HTTP ${lC.status}`);
      return lC.arrayBuffer()
    }
    class YD {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zD,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = CC, this.mc = DC, this.blobs = new Map
      }
      get(CC, DC) {
        const lC = ND(CC, DC),
          oC = this.blobs.get(lC);
        return void 0 === oC ? null : (this.remember(lC, oC), oC)
      }
      async load(CC, DC, lC) {
        const oC = await GD(DC, this.fetchPart, lC),
          aC = function(CC) {
            const DC = CC.map((CC => new Uint8Array(CC))),
              lC = gD(DC);
            return null === lC ? null : new Blob(function(CC, DC) {
              const lC = [];
              let oC = DC;
              for (const aC of CC) {
                if (oC <= 0) break;
                lC.push(aC.byteLength <= oC ? aC : aC.subarray(0, oC)), oC -= aC.byteLength
              }
              return lC
            }(DC, lC), {
              type: "video/mp4"
            })
          }(oC);
        return null !== aC && oC.length === DC.length && this.remember(ND(CC, DC.length), aC), aC
      }
      remember(CC, DC) {
        this.blobs.delete(CC), this.blobs.set(CC, DC), this.blobs.size > this.mc && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function ND(CC, DC) {
      return `${CC}/${DC}`
    }

    function pD(CC) {
      const DC = function(CC) {
        return CC.map(((DC, lC) => {
          const oC = CC[lC + 1];
          return void 0 === oC ? DC.endMs : Math.min(DC.endMs, oC.startMs)
        }))
      }(CC);
      return CC.map(((CC, lC) => ({
        ...CC,
        endMs: DC[lC]
      }))).filter((CC => CC.endMs > CC.startMs))
    }

    function Cl(CC, DC) {
      let lC = 0,
        oC = CC.length - 1;
      for (; lC <= oC;) {
        const aC = lC + oC >> 1,
          PC = CC[aC];
        if (DC < PC.startMs) oC = aC - 1;
        else {
          if (!(DC >= PC.endMs)) return PC;
          lC = aC + 1
        }
      }
      return null
    }

    function Dl(CC, DC) {
      return (DC - CC.startMs) / 1e3
    }

    function ll(CC) {
      return Math.max(.4, .1 * CC)
    }

    function ol(CC) {
      return Math.max(.0625, Math.min(16, CC))
    }
    class al {
      constructor(CC, DC, lC, oC, aC, PC, AC) {
        this.still = DC, this.clock = lC, this.frameDurationS = oC, this.wallNowMs = aC, this.onLoadFailed = AC, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new YD, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = pD(CC), this.segmentUrls = new fD(PC), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(CC) {
        var DC, lC;
        const oC = null !== (DC = null !== (lC = Cl(this.segments, CC)) && void 0 !== lC ? lC : this.segments.find((DC => DC.startMs > CC))) && void 0 !== DC ? DC : this.segments.at(-1);
        return void 0 === oC ? null : {
          width: oC.width,
          height: oC.height
        }
      }
      failedAt(CC) {
        const DC = Cl(this.segments, CC);
        return null !== DC && this.failed.has(DC.sequence)
      }
      replaceSegments(CC, DC) {
        for (const lC of this.slots.values()) this.release(lC);
        this.slots.clear(), this.failed.clear(), this.segments = pD(CC), this.segmentUrls.reset(this.segments), this.still = DC
      }
      update(CC) {
        var DC, lC;
        this.segmentUrls.update(this.segments, CC, this.clock.speed);
        const oC = Cl(this.segments, CC),
          aC = function(CC, DC) {
            const lC = CC.find((CC => CC.startMs > DC));
            return void 0 === lC ? null : lC.startMs - DC <= ("parts" in lC ? 15e3 : 8e3) ? lC : null
          }(this.segments, CC);
        this.evictExcept([oC, aC, null !== (DC = null === (lC = this.shown) || void 0 === lC ? void 0 : lC.segment) && void 0 !== DC ? DC : null]), null !== aC && this.getSlot(aC), this.showStill(null === oC ? function(CC, DC, lC) {
          if (null === DC) return null;
          const oC = CC.at(-1);
          return void 0 === oC ? lC >= DC.atMs - 1e4 ? DC : null : lC >= oC.endMs && Math.abs(DC.atMs - oC.endMs) <= 1e4 ? DC : null
        }(this.segments, this.still, CC) : null);
        const PC = null === oC ? null : this.getSlot(oC);
        if (null !== PC) {
          this.sync(PC, Dl(PC.segment, CC)), PC.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !PC.video.seeking && this.show(PC);
          for (const CC of this.slots.values()) CC === PC || CC.video.paused || CC.video.pause()
        } else {
          null === oC && this.show(null);
          for (const CC of this.slots.values()) CC.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: CC,
          sumAbsDriftMs: DC,
          maxAbsDriftMs: lC,
          withinOneFrame: oC,
          seeks: aC
        } = this.stats;
        return {
          frames: CC,
          meanAbsDriftMs: 0 === CC ? 0 : DC / CC,
          maxAbsDriftMs: lC,
          withinOneFrame: 0 === CC ? 1 : oC / CC,
          seeks: aC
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
        for (const CC of this.slots.values()) this.release(CC);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(CC, DC) {
        const {
          video: lC
        } = CC;
        if (lC.seeking) return;
        const {
          playing: oC,
          speed: aC
        } = this.clock, PC = oC && aC < 16, AC = function(CC) {
          let {
            targetS: DC,
            currentS: lC,
            playing: oC,
            speed: aC,
            frameDurationS: PC
          } = CC;
          const AC = lC - DC;
          if (!oC) return Math.abs(AC) > PC / 2 ? {
            kind: "seek",
            mediaTimeS: DC
          } : {
            kind: "none"
          };
          if (Math.abs(AC) > ll(aC)) return {
            kind: "seek",
            mediaTimeS: DC
          };
          if (Math.abs(AC) < PC / 4) return {
            kind: "rate",
            playbackRate: ol(aC)
          };
          const KC = aC - AC / .5;
          return {
            kind: "rate",
            playbackRate: ol(Math.max(.5 * aC, Math.min(1.5 * aC, KC)))
          }
        }({
          targetS: DC,
          currentS: lC.currentTime,
          playing: PC,
          speed: aC,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === AC.kind) {
          const DC = this.seekLatencyS * aC,
            KC = oC ? PC ? Math.min(DC, ll(aC) / 2) : DC : 0;
          CC.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, PC && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), lC.currentTime = Math.max(0, AC.mediaTimeS + KC)
        } else "rate" === AC.kind && Math.abs(lC.playbackRate - AC.playbackRate) > .001 && (lC.playbackRate = AC.playbackRate);
        PC && lC.paused && lC.currentTime < lC.duration ? (lC.playbackRate = ol(aC), lC.play().catch((CC => {
          console.warn("Replay video refused to play.", CC)
        }))) : PC || lC.paused || lC.pause()
      }
      getSlot(CC) {
        const DC = this.slots.get(CC.sequence);
        if (void 0 !== DC) return DC;
        const lC = "parts" in CC ? this.blobs.get(CC.sequence, CC.parts) : null,
          oC = null === lC ? this.segmentUrls.get(CC.sequence) : null;
        if ("pending" === oC) return null;
        if ("failed" === oC) return this.failed.has(CC.sequence) || (console.error(`Replay video segment ${CC.sequence} has no URLs to load.`), this.markFailed(CC)), null;
        const aC = document.createElement("video");
        aC.className = "brv-video", aC.muted = !0, aC.playsInline = !0, aC.preload = "auto", aC.disablePictureInPicture = !0;
        const PC = {
          segment: CC,
          video: aC,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== lC ? this.playBlob(PC, lC) : null !== oC && ("url" in oC ? aC.src = oC.url : this.loadParts(PC, oC.partUrls)), aC.addEventListener("seeked", (() => {
          if (null !== PC.seekStartedWallMs) {
            const CC = (this.wallNowMs() - PC.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, CC), PC.seekStartedWallMs = null
          }
        })), aC.addEventListener("loadeddata", (() => {
          this.slots.get(CC.sequence) === PC && this.failed.delete(CC.sequence)
        })), aC.addEventListener("error", (() => {
          this.slots.get(CC.sequence) === PC && (console.error(`Replay video segment ${CC.sequence} failed to load.`, aC.error), this.markFailed(CC))
        })), this.watchFrames(PC), this.element.appendChild(aC), this.slots.set(CC.sequence, PC), PC
      }
      loadParts(CC, DC) {
        this.blobs.load(CC.segment.sequence, DC, CC.abort.signal).then((DC => {
          if (this.slots.get(CC.segment.sequence) === CC) return null === DC ? (console.error(`Replay video segment ${CC.segment.sequence} has no playable parts.`), void this.markFailed(CC.segment)) : void this.playBlob(CC, DC)
        }), (DC => {
          this.slots.get(CC.segment.sequence) === CC && (console.error(`Replay video segment ${CC.segment.sequence} failed to load.`, DC), this.markFailed(CC.segment))
        }))
      }
      playBlob(CC, DC) {
        CC.objectUrl = URL.createObjectURL(DC), CC.video.src = CC.objectUrl
      }
      markFailed(CC) {
        this.failed.add(CC.sequence), this.onLoadFailed()
      }
      showStill(CC) {
        const DC = null !== CC && CC.url !== this.failedStillUrl ? CC : null;
        null !== DC && this.stillImage.getAttribute("src") !== DC.url && (this.stillImage.src = DC.url);
        const lC = null !== DC && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        lC !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", lC), this.stillShown = lC)
      }
      show(CC) {
        var DC;
        this.shown !== CC && (null === (DC = this.shown) || void 0 === DC || DC.video.classList.remove("brv-video-shown"), null === CC || void 0 === CC || CC.video.classList.add("brv-video-shown"), this.shown = CC)
      }
      evictExcept(CC) {
        for (const [DC, lC] of this.slots) CC.includes(lC.segment) || (this.release(lC), this.slots.delete(DC))
      }
      release(CC) {
        this.shown === CC && (this.shown = null), CC.abort.abort(), CC.video.pause(), CC.video.removeAttribute("src"), CC.video.load(), CC.video.remove(), null !== CC.objectUrl && URL.revokeObjectURL(CC.objectUrl)
      }
      watchFrames(CC) {
        const {
          video: DC
        } = CC;
        if ("function" !== typeof DC.requestVideoFrameCallback) return;
        const lC = (oC, aC) => {
          if (!this.slots.has(CC.segment.sequence)) return;
          const PC = DC.ownerDocument.defaultView,
            AC = null === PC ? 0 : PC.performance.timeOrigin - performance.timeOrigin,
            KC = Dl(CC.segment, this.clock.timeAtWall(aC.expectedDisplayTime + AC)),
            LC = this.lastPresented,
            vC = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== LC && LC.slot === CC && vC && this.clock.playing && aC.mediaTime > LC.mediaTimeS) {
            const CC = Math.abs(function(CC, DC, lC) {
              return lC < CC ? 1e3 * (lC - CC) : 1e3 * Math.max(0, lC - DC)
            }(LC.mediaTimeS, aC.mediaTime, LC.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += CC, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, CC), CC <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: CC,
            mediaTimeS: aC.mediaTime,
            clockMediaTimeS: KC
          }, DC.requestVideoFrameCallback(lC)
        };
        DC.requestVideoFrameCallback(lC)
      }
    }
    const Pl = 1 / 30,
      Al = ["#noa-canvas", "#noa-container"];
    class Kl {
      constructor(CC, DC) {
        var lC, oC, aC, PC, AC, KC, LC, vC;
        let bC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.jc = () => {
          this.frame = requestAnimationFrame(this.jc);
          const CC = performance.now();
          this.applySkips();
          const DC = this.clock.timeMs();
          this.annotations.update(DC, this.clock.speed), this.videoLayer.update(DC), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(DC)) : this.domLayer.update(DC, this.clock.playing, CC);
          const lC = this.getState();
          (null === this.lastState || function(CC, DC) {
            return Object.keys(CC).some((lC => "positionMs" === lC ? Math.floor(CC.positionMs / 1e3) !== Math.floor(DC.positionMs / 1e3) : CC[lC] !== DC[lC]))
          }(lC, this.lastState)) && this.emitState(lC)
        };
        const cC = () => performance.now();
        this.lowFps = null !== (lC = bC.lowFps) && void 0 !== lC ? lC : 25;
        const hC = new OC(DC.domEvents);
        this.timeline = new eC(DC.windows.length > 0 ? DC.windows : [tC(DC, hC)]), this.chapters = [...DC.chapters].sort(((CC, DC) => CC.startMs - DC.startMs)), this.annotations = new PD(DC, hC, this.timeline, {
          inactivityThresholdMs: null !== (oC = bC.inactivityThresholdMs) && void 0 !== oC ? oC : 1e4,
          loadTelemetryChunk: null !== (aC = bC.loadTelemetryChunk) && void 0 !== aC ? aC : null,
          telemetryUrls: null !== (PC = bC.telemetryUrls) && void 0 !== PC ? PC : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new NC(null !== (AC = bC.refreshUrls) && void 0 !== AC ? AC : null, (CC => {
          this.videoLayer.replaceSegments(qC(CC.videoSegments), CC.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(CC.telemetryChunks)
        })), this.clock = new FC(this.timeline.startMs, cC), this.stage = new mD(CC, (() => {
          var CC;
          null === (CC = this.domLayer) || void 0 === CC || CC.invalidateCanvasRect()
        })), this.videoLayer = new al(qC(DC.videoSegments), DC.still, this.clock, Pl, cC, null !== (KC = bC.segmentUrls) && void 0 !== KC ? KC : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = HD.create(this.stage.element, DC.domEvents, DC.recordedPointer, hC, null !== (LC = bC.canvasSelectors) && void 0 !== LC ? LC : Al, null !== (vC = bC.resourceHosts) && void 0 !== vC ? vC : [], this.videoLayer, (CC => {
          this.stage.setViewport(CC)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.jc()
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
      subscribe(CC) {
        return this.listeners.add(CC), CC(this.getState()), () => {
          this.listeners.delete(CC)
        }
      }
      getState() {
        const CC = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(CC),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(CC),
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
      seekToPosition(CC) {
        this.seekToTime(this.timeline.toTime(CC))
      }
      seekBy(CC) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + CC)
      }
      stepFrame(CC) {
        this.clock.pause(), this.seekBy(CC * Pl * 1e3)
      }
      setSpeed(CC) {
        var DC;
        this.clock.setSpeed(CC), null === (DC = this.domLayer) || void 0 === DC || DC.setSpeed(CC), this.emit()
      }
      setSkipInactive(CC) {
        this.skipInactive = CC, this.emit()
      }
      goToChapter(CC) {
        const DC = this.clock.timeMs(),
          lC = 1 === CC ? this.chapters.find((CC => CC.startMs > DC + 500)) : this.chapters.findLast((CC => CC.startMs < DC - 2e3));
        void 0 !== lC && this.seekToTime(lC.startMs)
      }
      destroy() {
        var CC;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (CC = this.domLayer) || void 0 === CC || CC.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(CC) {
        return this.annotations.isHiddenAt(CC) ? "tabHidden" : this.videoLayer.failedAt(CC) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(CC) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var CC;
        if (!this.clock.playing) return;
        const DC = this.clock.timeMs(),
          lC = this.timeline.nextPlayableTime(DC);
        if (null === lC) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const oC = this.skipInactive ? this.annotations.inactiveRanges.find((CC => lC >= CC.startMs && lC < CC.endMs - 500)) : void 0,
          aC = null !== (CC = null === oC || void 0 === oC ? void 0 : oC.endMs) && void 0 !== CC ? CC : lC;
        aC !== DC && this.seekToTime(aC)
      }
      seekToTime(CC) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, CC))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var CC;
        null === (CC = this.domLayer) || void 0 === CC || CC.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(CC) {
        this.lastState = CC;
        for (const DC of this.listeners) DC(CC)
      }
    }
    const Ll = 2500,
      vl = 5;

    function bl(CC) {
      let {
        label: DC,
        eK: lC,
        wide: oC = !1
      } = CC;
      return (0, yC.jsx)("span", {
        className: `brv-key${lC?" brv-key-held":""}${oC?" brv-key-wide":""}`,
        children: DC
      })
    }
    const cl = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function hl(CC) {
      const [DC, lC] = (0, oC.useState)({
        bits: 0,
        presses: []
      });
      return (0, oC.useEffect)((() => {
        let DC = 0,
          oC = "";
        const aC = () => {
          DC = requestAnimationFrame(aC);
          const PC = CC.timeline.toTime(CC.getPositionMs()),
            {
              actions: AC,
              keys: KC
            } = CC.input,
            hC = function(CC, DC) {
              const lC = vC(CC, DC);
              return lC < 0 ? 0 : CC[lC].bits
            }(AC, PC),
            kC = function(CC, DC, lC, oC) {
              const aC = Math.floor(DC / lC) * lC,
                PC = new Map;
              for (let AC = vC(CC, aC + lC); AC >= 0 && CC[AC].atMs >= aC; AC--) {
                const DC = CC[AC];
                if (!DC.down || !DC.inPlay || DC.atMs === aC + lC) continue;
                const oC = {
                    code: DC.code,
                    unbound: LC(DC)
                  },
                  KC = bC(oC),
                  vC = PC.get(KC);
                void 0 === vC ? PC.set(KC, {
                  key: oC,
                  presses: 1
                }) : vC.presses++
              }
              return [...PC].sort(((CC, DC) => cC([CC[0], CC[1].presses], [DC[0], DC[1].presses]))).slice(0, oC).map((CC => {
                let [, {
                  key: DC
                }] = CC;
                return DC
              }))
            }(KC, PC, Ll, vl),
            QC = `${hC};${kC.map((CC=>bC(CC))).join(",")}`;
          QC !== oC && (oC = QC, lC({
            bits: hC,
            presses: kC
          }))
        };
        return aC(), () => {
          cancelAnimationFrame(DC)
        }
      }), [CC]), DC
    }

    function kl(CC) {
      let {
        controller: DC,
        labels: lC
      } = CC;
      const {
        bits: oC,
        presses: aC
      } = hl(DC), PC = CC => function(CC, DC) {
        return 0 !== (CC & 1 << AC.indexOf(DC))
      }(oC, CC);
      return (0, yC.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, yC.jsx)("div", {
          className: "brv-input-slot",
          children: aC.map((CC => {
            const DC = kC(CC.code);
            return (0, yC.jsx)("span", {
              className: CC.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: CC.unbound ? lC.unboundKey(DC) : DC
            }, bC(CC))
          }))
        }), (0, yC.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, yC.jsxs)("div", {
            className: "brv-keys",
            children: [(0, yC.jsx)("div", {
              className: "brv-keys-row",
              children: (0, yC.jsx)(bl, {
                label: "W",
                eK: PC("forward")
              })
            }), (0, yC.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, yC.jsx)(bl, {
                label: "A",
                eK: PC("left")
              }), (0, yC.jsx)(bl, {
                label: "S",
                eK: PC("backward")
              }), (0, yC.jsx)(bl, {
                label: "D",
                eK: PC("right")
              })]
            }), (0, yC.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, yC.jsx)(bl, {
                label: "Shift",
                eK: PC("sprint")
              }), (0, yC.jsx)(bl, {
                label: "Ctrl",
                eK: PC("crouch")
              }), (0, yC.jsx)(bl, {
                label: "Space",
                eK: PC("jump"),
                wide: !0
              })]
            })]
          }), (0, yC.jsx)("div", {
            className: "brv-mouse",
            children: cl.map((CC => {
              let {
                action: DC,
                className: lC
              } = CC;
              return (0, yC.jsx)("span", {
                className: `${lC}${PC(DC)?" brv-key-held":""}`
              }, DC)
            }))
          })]
        })]
      })
    }
    const Ql = {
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
      fps: CC => `${CC} FPS`,
      keys: "Keys",
      unboundKey: CC => `${CC} does nothing here`,
      unboundKeys: CC => `${CC} did nothing`
    };

    function rl(CC) {
      let {
        path: DC
      } = CC;
      return (0, yC.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, yC.jsx)("path", {
          d: DC
        })
      })
    }
    const yl = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function il(CC) {
      let {
        label: DC,
        onClick: lC,
        children: oC
      } = CC;
      return (0, yC.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: DC,
        "aria-label": DC,
        onClick: lC,
        children: oC
      })
    }

    function Xl(CC) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === CC ? document.exitFullscreen() : CC.requestFullscreen()).catch((CC => {
        console.warn("Couldn't toggle fullscreen.", CC)
      }))
    }

    function Rl(CC) {
      let {
        data: DC,
        className: lC,
        autoPlay: aC = !1,
        options: PC,
        labels: AC = Ql,
        onController: KC
      } = CC;
      const LC = (0, oC.useRef)(null),
        vC = (0, oC.useRef)(null),
        bC = (0, oC.useRef)(PC);
      bC.current = PC;
      const cC = (0, oC.useRef)(aC);
      cC.current = aC;
      const hC = (0, oC.useRef)(KC);
      hC.current = KC;
      const [kC, QC] = (0, oC.useState)(null), [rC, iC] = (0, oC.useState)(null), [RC, EC] = (0, oC.useState)(!0), xC = () => {
        EC((CC => !CC))
      };
      (0, oC.useEffect)((() => {
        var CC;
        ! function(CC) {
          if (null !== CC.getElementById(JD)) return;
          const DC = CC.createElement("style");
          DC.id = JD, DC.textContent = VD, CC.head.appendChild(DC)
        }(document);
        const lC = new Kl(LC.current, DC, bC.current),
          oC = lC.subscribe(iC);
        return QC(lC), null === (CC = hC.current) || void 0 === CC || CC.call(hC, lC), cC.current && lC.play(), vC.current.focus({
          preventScroll: !0
        }), () => {
          var CC;
          oC(), lC.destroy(), null === (CC = hC.current) || void 0 === CC || CC.call(hC, null)
        }
      }), [DC]);
      const wC = null !== kC && kC.input.inputRecorded,
        uC = null === kC || null === rC ? void 0 : kC.chapters.findLast((CC => kC.timeline.toPosition(CC.startMs) <= rC.positionMs));
      return (0, yC.jsxs)("div", {
        ref: vC,
        className: void 0 === lC ? "brv-player" : `brv-player ${lC}`,
        tabIndex: 0,
        onKeyDown: CC => {
          if (CC.target instanceof HTMLSelectElement) return;
          if (" " === CC.key && CC.target !== CC.currentTarget && CC.target instanceof HTMLButtonElement) return;
          const DC = function(CC) {
            let {
              key: DC,
              shiftKey: lC,
              ctrlKey: oC,
              metaKey: aC,
              altKey: PC
            } = CC;
            if (oC || aC || PC) return null;
            const AC = Number(DC) - 1;
            if (/^[1-9]$/.test(DC) && AC < dC.length) return {
              type: "setSpeed",
              speed: dC[AC]
            };
            switch (DC.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: lC ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: lC ? 1e3 : 5e3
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
                  type: "chapter", direction: lC ? -1 : 1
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
          }(CC);
          null !== DC && null !== kC && null !== rC && (CC.preventDefault(), function(CC, DC, lC, oC) {
            switch (DC.type) {
              case "togglePlay":
                CC.togglePlay();
                break;
              case "seekBy":
                CC.seekBy(DC.deltaMs);
                break;
              case "stepFrame":
                CC.stepFrame(DC.direction);
                break;
              case "setSpeed":
                CC.setSpeed(DC.speed);
                break;
              case "chapter":
                CC.goToChapter(DC.direction);
                break;
              case "toggleSkipInactive":
                CC.setSkipInactive(!lC.skipInactive);
                break;
              case "toggleFullscreen":
                Xl(oC.root);
                break;
              case "toggleKeys":
                oC.toggleKeys()
            }
          }(kC, DC, rC, {
            root: CC.currentTarget,
            toggleKeys: xC
          }))
        },
        children: [(0, yC.jsxs)("div", {
          ref: LC,
          className: "brv-viewport",
          onClick: () => {
            null === kC || void 0 === kC || kC.togglePlay()
          },
          children: [null !== rC && null !== rC.notice && (0, yC.jsx)("div", {
            className: "brv-overlay",
            children: AC[rC.notice]
          }), null !== kC && RC && wC && (0, yC.jsx)(kl, {
            controller: kC,
            labels: AC
          })]
        }), null !== kC && null !== rC && (0, yC.jsxs)(yC.Fragment, {
          children: [(0, yC.jsx)(nC, {
            controller: kC,
            frames: kC.frames,
            input: kC.input,
            markers: kC.markers,
            inactiveRanges: kC.inactiveRanges,
            videoGaps: kC.videoGaps,
            labels: AC
          }), kC.chapters.length > 1 && (0, yC.jsx)("div", {
            className: "brv-chapters",
            children: kC.chapters.map((CC => (0, yC.jsxs)("button", {
              type: "button",
              className: CC === uC ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                kC.seekToPosition(kC.timeline.toPosition(CC.startMs))
              },
              children: [CC.label, " \xb7 ", XC(CC.endMs - CC.startMs)]
            }, CC.startMs)))
          }), (0, yC.jsxs)("div", {
            className: "brv-controls",
            children: [(0, yC.jsx)(il, {
              label: rC.playing ? AC.pause : AC.play,
              onClick: () => {
                kC.togglePlay()
              },
              children: (0, yC.jsx)(rl, {
                path: rC.playing ? yl.pause : yl.play
              })
            }), (0, yC.jsxs)("span", {
              className: "brv-time",
              children: [XC(rC.positionMs), " / ", XC(rC.durationMs)]
            }), (0, yC.jsx)("select", {
              className: "brv-speed",
              value: rC.speed,
              title: `${AC.speed} (1-${dC.length})`,
              "aria-label": AC.speed,
              onChange: CC => {
                kC.setSpeed(Number(CC.target.value))
              },
              children: dC.map((CC => (0, yC.jsxs)("option", {
                value: CC,
                children: [CC, "x"]
              }, CC)))
            }), (0, yC.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": rC.skipInactive,
              title: `${AC.skipInactive} (S)`,
              onClick: () => {
                kC.setSkipInactive(!rC.skipInactive)
              },
              children: [(0, yC.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), AC.skipInactive]
            }), wC && (0, yC.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": RC,
              title: `${AC.keys} (I)`,
              onClick: xC,
              children: [(0, yC.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), AC.keys]
            }), document.fullscreenEnabled && (0, yC.jsx)(il, {
              label: AC.fullscreen,
              onClick: () => {
                Xl(vC.current)
              },
              children: (0, yC.jsx)(rl, {
                path: yl.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var El = lC(6245);
    const xl = ["bloxd.io", window.location.hostname];

    function nl(CC) {
      let {
        gameAnalyticsId: DC,
        recordingId: lC,
        userContext: aC,
        autoPlay: PC
      } = CC;
      const {
        t: AC
      } = (0, uC.E)(), [KC, LC] = (0, oC.useState)({
        status: "loading"
      }), [vC, bC] = (0, oC.useState)(0), cC = (0, oC.useMemo)((() => function(CC) {
        return {
          play: CC("studio:replayPlay"),
          pause: CC("studio:replayPause"),
          speed: CC("studio:replaySpeed"),
          skipInactive: CC("studio:replaySkipIdle"),
          fullscreen: CC("studio:replayFullscreen"),
          tabHidden: CC("studio:replayTabHidden"),
          videoFailed: CC("studio:replayVideoFailed"),
          nothingToShow: CC("studio:replayNothingToShow"),
          videoGap: CC("studio:replayVideoGap"),
          error: CC("general:error"),
          graphicsCrash: CC("studio:replayMarkerGraphicsCrash"),
          death: CC("studio:replayMarkerDeath"),
          fps: DC => CC("studio:replayFps", {
            fps: DC
          }),
          keys: CC("studio:replayKeys"),
          unboundKey: DC => CC("studio:replayUnboundKey", {
            key: DC
          }),
          unboundKeys: DC => CC("studio:replayUnboundKeys", {
            keys: DC
          })
        }
      }(AC)), [AC]), hC = (0, oC.useMemo)((() => ({
        resourceHosts: xl,
        loadTelemetryChunk: ZC.u,
        refreshUrls: async () => (0, ZC.p)(await El.e.getReplay(aC, DC, lC)),
        segmentUrls: {
          load: async CC => (await El.e.getReplaySegmentUrls(aC, DC, lC, CC, [])).videoSegments,
          maxSequences: TC.c
        },
        telemetryUrls: {
          load: async CC => (await El.e.getReplaySegmentUrls(aC, DC, lC, [], CC)).telemetrySegments,
          maxSequences: TC.j
        }
      })), [DC, lC]);
      return (0, oC.useEffect)((() => {
        let CC = !1;
        return LC({
          status: "loading"
        }), (0, ZC.x)({
          getReplay: () => El.e.getReplay(aC, DC, lC),
          loadDomEvents: ZC.t,
          onPreparing: () => {
            LC({
              status: "preparing"
            })
          },
          wait: CC => new Promise((DC => {
            setTimeout(DC, CC)
          })),
          isCancelled: () => CC
        }).then((DC => {
          if (!CC && null !== DC) {
            const CC = (0, ZC.q)(DC.replay, DC.domEvents, (CC => AC("studio:replayVisit", {
              number: CC
            })));
            LC({
              status: "loaded",
              value: CC
            })
          }
        })).catch((DC => {
          console.error("Failed to load studio replay", DC), CC || LC({
            status: "error",
            message: (0, ZC.n)(DC, AC("studio:replayLoadFailed"))
          })
        })), () => {
          CC = !0
        }
      }), [DC, lC, vC]), "loading" === KC.status ? (0, yC.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, yC.jsx)(SC.e, {})
      }) : "preparing" === KC.status ? (0, yC.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, yC.jsx)(SC.e, {}), AC("studio:replayPreparing")]
      }) : "error" === KC.status ? (0, yC.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [KC.message, (0, yC.jsx)(BC.P, {
          onClick: () => {
            bC((CC => CC + 1))
          },
          children: AC("general:tryAgain")
        })]
      }) : (0, yC.jsx)(Rl, {
        className: "StudioReplayPlayer",
        data: KC.value,
        labels: cC,
        options: hC,
        autoPlay: PC || vC > 0
      })
    }

    function wl(CC) {
      let {
        onPlay: DC
      } = CC;
      const {
        t: lC
      } = (0, uC.E)();
      return (0, yC.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": lC("general:play"),
        onClick: DC,
        children: (0, yC.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, yC.jsx)(sC.b, {
            name: "play"
          })
        })
      })
    }
    const ul = ZC.K.replay,
      jl = ZC.K.filters,
      Sl = ZC.K.endedAt,
      Bl = {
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
      sl = {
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

    function Zl(CC) {
      let {
        item: DC,
        selected: lC,
        onSelect: oC
      } = CC;
      const {
        t: aC
      } = (0, uC.E)(), AC = (0, ZC.o)(DC);
      return (0, yC.jsxs)("button", {
        type: "button",
        className: PC()("StudioReplayListItem", {
          StudioReplayListItemSelected: lC
        }),
        onClick: oC,
        children: [(0, yC.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, yC.jsx)("span", {
            children: (0, ZC.m)(DC.startedAtMs)
          }), (0, yC.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: XC(DC.inGameDurationMs)
          })]
        }), AC.length > 0 && (0, yC.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: AC.map((CC => (0, yC.jsx)("span", {
            className: PC()("StudioReplayTag", `StudioReplayTag-${CC}`),
            children: aC(sl[CC])
          }, CC)))
        })]
      })
    }

    function Ul(CC) {
      let {
        gameAnalyticsId: DC,
        userContext: lC,
        availability: oC
      } = CC;
      const {
        t: aC
      } = (0, uC.E)();
      return "on" === oC ? (0, yC.jsx)(Tl, {
        gameAnalyticsId: DC,
        userContext: lC
      }) : "failed" === oC ? (0, yC.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, yC.jsx)(sC.b, {
          name: "face-dizzy"
        }), aC("studio:replaysStartFailed"), (0, yC.jsx)(BC.P, {
          onClick: () => {
            wC.e.startNow()
          },
          children: aC("general:tryAgain")
        })]
      }) : (0, yC.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, yC.jsx)(SC.e, {})
      })
    }

    function Tl(CC) {
      var DC, lC;
      let {
        gameAnalyticsId: aC,
        userContext: AC
      } = CC;
      const {
        t: KC
      } = (0, uC.E)(), LC = function(CC, DC) {
        const {
          t: lC
        } = (0, uC.E)(), [aC, PC] = (0, oC.useState)({
          status: "loading"
        });
        return (0, oC.useEffect)((() => {
          let oC = !1;
          return PC({
            status: "loading"
          }), El.e.listReplays(DC, CC).then((CC => {
            oC || PC({
              status: "loaded",
              value: CC
            })
          })).catch((CC => {
            console.error("Failed to list studio replays", CC), oC || PC({
              status: "error",
              message: (0, ZC.n)(CC, lC("studio:replaysLoadFailed"))
            })
          })), () => {
            oC = !0
          }
        }), [CC]), aC
      }(aC, AC), [vC, bC] = (0, jC.m)(), cC = (0, ZC.D)(vC.get(jl)), hC = (0, ZC.C)(vC.get(Sl)), kC = vC.get(ul), QC = "loaded" === LC.status ? (0, ZC.c)(LC.value.recordings, cC, hC) : [], rC = "loaded" === LC.status ? (0, ZC.L)(LC.value.recordings, QC, kC) : [], iC = null !== (DC = null !== kC && void 0 !== kC ? kC : null === (lC = rC[0]) || void 0 === lC ? void 0 : lC.recordingId) && void 0 !== DC ? DC : null, [XC, RC] = (0, oC.useState)(kC), [EC, xC] = (0, oC.useState)(!1), nC = (0, oC.useRef)(null), wC = (0, oC.useRef)(null !== kC), TC = (0, oC.useRef)(null);

      function dC(CC) {
        CC === XC && CC === iC || (TC.current = null, wC.current = !0, xC(!0), RC(CC), bC((DC => {
          (0, jC.h)(DC, ul, CC)
        }), {
          push: !0
        }))
      }

      function MC(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        iC !== XC && (TC.current = iC), bC((lC => {
          (0, jC.h)(lC, ul, iC), (0, jC.h)(lC, jl, (0, ZC.k)(CC)), DC && (0, jC.h)(lC, Sl, null)
        }))
      }
      if ((0, oC.useEffect)((() => {
          null !== kC && kC !== TC.current && RC(kC)
        }), [kC]), (0, oC.useEffect)((() => {
          wC.current && null !== nC.current && (wC.current = !1, nC.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [XC, LC.status]), "loading" === LC.status) return (0, yC.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, yC.jsx)(SC.e, {})
      });
      if ("error" === LC.status) return (0, yC.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, yC.jsx)(sC.b, {
          name: "face-dizzy"
        }), LC.message]
      });
      const {
        recordings: IC,
        dailyQuota: eC
      } = LC.value;
      if (0 === IC.length) return (0, yC.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, yC.jsx)(sC.b, {
          name: "video"
        }), KC(0 === eC ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const qC = ZC.H.filter((CC => IC.some((DC => (0, ZC.y)(DC, CC))))),
        tC = iC !== XC;
      return (0, yC.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, yC.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== hC && (0, yC.jsxs)(BC.P, {
            active: !0,
            onClick: () => {
              MC(cC, !0)
            },
            children: [KC("studio:replaysFilterEndedAt", {
              minutes: (0, UC.x)(hC.minute, hC.orLonger ? hC.minute : 1 / 0)
            }), (0, yC.jsx)(sC.b, {
              name: "xmark"
            })]
          }), qC.map((CC => (0, yC.jsx)(BC.P, {
            active: cC.includes(CC),
            onClick: () => {
              ! function(CC) {
                MC(cC.includes(CC) ? cC.filter((DC => DC !== CC)) : [...cC, CC])
              }(CC)
            },
            children: KC(Bl[CC])
          }, CC))), eC > 0 && (0, yC.jsx)("span", {
            className: "StudioReplaysQuota",
            children: KC("studio:replaysQuota", {
              count: eC
            })
          })]
        }), (0, yC.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, yC.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === QC.length && (0, yC.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [KC("studio:replaysNoMatch"), (0, yC.jsx)(BC.P, {
                onClick: () => {
                  MC([], !0)
                },
                children: KC("studio:replaysClearFilters")
              })]
            }), rC.map((CC => (0, yC.jsx)(Zl, {
              item: CC,
              selected: CC.recordingId === iC,
              onSelect: () => {
                dC(CC.recordingId)
              }
            }, CC.recordingId)))]
          }), null !== iC && (0, yC.jsxs)("div", {
            ref: nC,
            className: PC()("StudioReplayViewer", {
              StudioReplayViewerWaiting: tC
            }),
            children: [!tC && (0, yC.jsx)(nl, {
              gameAnalyticsId: aC,
              recordingId: iC,
              userContext: AC,
              autoPlay: EC
            }, iC), tC && (0, yC.jsx)(wl, {
              onPlay: () => {
                dC(iC)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);