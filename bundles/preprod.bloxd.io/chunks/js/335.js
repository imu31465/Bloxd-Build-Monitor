export const id = 335;
export const ids = [335];
export const modules = {
  45032: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => FR
    });
    var AP = RP(71),
      fP = RP(1337),
      sP = RP.n(fP);
    const SP = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      GP = 3e3;

    function lP(PP) {
      return PP.down && PP.inPlay && !PP.bound
    }

    function wP(PP, JP) {
      let RP = 0,
        AP = PP.length;
      for (; RP < AP;) {
        const fP = RP + AP >> 1;
        PP[fP].atMs <= JP ? RP = fP + 1 : AP = fP
      }
      return RP - 1
    }

    function IP(PP) {
      let {
        code: JP,
        unbound: RP
      } = PP;
      return `${JP}:${RP}`
    }

    function gP(PP, JP) {
      return JP[1] - PP[1] || (PP[0] < JP[0] ? -1 : 1)
    }
    const jP = {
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

    function vP(PP) {
      var JP;
      const RP = jP[PP];
      if (void 0 !== RP) return RP;
      const AP = null !== (JP = /^(?:Key|Digit)(.)$/.exec(PP)) && void 0 !== JP ? JP : /^Numpad(.+)$/.exec(PP);
      return null !== AP ? PP.startsWith("Numpad") ? `Num ${AP[1]}` : AP[1] : PP
    }
    const yP = 250,
      zP = 60;
    var pP = RP(1536);
    const xP = 6;

    function LP(PP) {
      const JP = Math.max(0, Math.floor(PP / 1e3)),
        RP = Math.floor(JP / 3600),
        AP = Math.floor(JP % 3600 / 60),
        fP = String(JP % 60).padStart(2, "0");
      return RP > 0 ? `${RP}:${String(AP).padStart(2,"0")}:${fP}` : `${AP}:${fP}`
    }

    function HP(PP, JP) {
      return getComputedStyle(PP).getPropertyValue(JP).trim()
    }

    function ZP(PP, JP) {
      switch (PP.kind) {
        case "note":
          return PP.label;
        case "hidden":
          return JP.tabHidden;
        default:
          return JP[PP.kind]
      }
    }

    function nP(PP) {
      let {
        draw: JP,
        className: RP
      } = PP;
      const fP = (0, AP.useRef)(null);
      return (0, AP.useEffect)((() => {
        const PP = fP.current,
          RP = PP.getContext("2d");
        if (null === JP || null === RP) return;
        const {
          clientWidth: AP,
          clientHeight: sP
        } = PP, SP = window.devicePixelRatio;
        PP.width = Math.round(AP * SP), PP.height = Math.round(sP * SP), RP.setTransform(SP, 0, 0, SP, 0, 0), JP(RP, AP, sP, PP)
      }), [JP]), (0, pP.jsx)("canvas", {
        ref: fP,
        className: RP
      })
    }

    function DP(PP) {
      let {
        controller: JP,
        frames: RP,
        input: fP,
        markers: sP,
        inactiveRanges: SP,
        videoGaps: wP,
        labels: IP
      } = PP;
      const {
        timeline: jP
      } = JP, DP = (0, AP.useRef)(null), [TP, hP] = (0, AP.useState)(0), [aP, YP] = (0, AP.useState)(null), iP = (0, AP.useRef)(null), WP = Math.max(1, jP.durationMs);
      ! function(PP, JP, RP) {
        (0, AP.useEffect)((() => {
          let AP = 0,
            fP = NaN;
          const sP = () => {
            var SP;
            AP = requestAnimationFrame(sP);
            const GP = (null !== (SP = JP.current) && void 0 !== SP ? SP : PP.getPositionMs()) / Math.max(1, PP.timeline.durationMs) * 100;
            GP !== fP && (fP = GP, RP.current.style.setProperty("--brv-position", `${GP}%`))
          };
          return sP(), () => {
            cancelAnimationFrame(AP)
          }
        }), [PP])
      }(JP, iP, DP), (0, AP.useEffect)((() => {
        const PP = DP.current,
          JP = new ResizeObserver((() => {
            hP(PP.clientWidth)
          }));
        return JP.observe(PP), () => {
          JP.disconnect()
        }
      }), []);
      const mP = (0, AP.useMemo)((() => 0 === TP ? null : function(PP, JP, RP) {
          const AP = Math.max(1, Math.min(RP, Math.floor(JP.durationMs / yP))),
            fP = JP.durationMs / AP,
            sP = new Array(AP).fill(0);
          for (const SP of PP) JP.contains(SP.atMs) && sP[Math.min(AP - 1, Math.floor(JP.toPosition(SP.atMs) / fP))]++;
          return {
            bucketMs: fP,
            fps: sP.map((PP => 0 === PP ? null : 1e3 * PP / fP))
          }
        }(RP, jP, Math.round(TP))), [RP, jP, TP]),
        OP = JP.lowFps,
        rP = (0, AP.useMemo)((() => null === mP ? null : (PP, JP, RP, AP) => {
          ! function(PP, JP, RP, AP, fP, sP) {
            PP.clearRect(0, 0, RP, AP);
            const SP = RP / JP.fps.length;
            JP.fps.forEach(((JP, RP) => {
              if (null === JP) return;
              const GP = Math.max(1, Math.min(JP, zP) / zP * AP);
              PP.fillStyle = JP < fP ? sP.lowFps : sP.fps, PP.fillRect(RP * SP, AP - GP, Math.max(1, SP), GP)
            }))
          }(PP, mP, JP, RP, OP, {
            fps: HP(AP, "--brv-fps"),
            lowFps: HP(AP, "--brv-low-fps")
          })
        }), [mP, OP]),
        XP = (0, AP.useMemo)((() => {
          if (0 === TP || !fP.inputRecorded) return null;
          const PP = function(PP, JP, RP) {
            const AP = Math.max(1, JP.durationMs) / RP,
              fP = new Array(RP).fill(0),
              sP = new Array(RP).fill(0);
            for (const SP of PP) {
              if (!SP.down || !JP.contains(SP.atMs)) continue;
              const PP = Math.min(RP - 1, Math.floor(JP.toPosition(SP.atMs) / AP));
              fP[PP]++, lP(SP) && sP[PP]++
            }
            return {
              presses: fP,
              unbound: sP
            }
          }(fP.keys, jP, Math.max(1, Math.round(TP)));
          return (JP, RP, AP, fP) => {
            ! function(PP, JP, RP, AP, fP) {
              PP.clearRect(0, 0, RP, AP);
              const sP = RP / JP.presses.length;
              JP.presses.forEach(((RP, SP) => {
                if (0 === RP) return;
                const GP = JP.unbound[SP] > 0;
                PP.globalAlpha = GP ? 1 : Math.min(1, .35 + .15 * RP), PP.fillStyle = GP ? fP.unbound : fP.presses, PP.fillRect(SP * sP, 0, Math.max(GP ? 2 : 1, sP), AP)
              })), PP.globalAlpha = 1
            }(JP, PP, RP, AP, {
              presses: HP(fP, "--brv-key-press"),
              unbound: HP(fP, "--brv-key-unbound")
            })
          }
        }), [fP, jP, TP]),
        oP = (0, AP.useMemo)((() => function(PP) {
          const JP = [];
          for (const AP of PP) {
            var RP;
            if (!lP(AP)) continue;
            let PP = JP.at(-1);
            (void 0 === PP || AP.atMs - PP.endMs > GP) && (PP = {
              startMs: AP.atMs,
              endMs: AP.atMs,
              counts: new Map
            }, JP.push(PP)), PP.endMs = AP.atMs, PP.counts.set(AP.code, (null !== (RP = PP.counts.get(AP.code)) && void 0 !== RP ? RP : 0) + 1)
          }
          return JP.map((PP => {
            let {
              startMs: JP,
              endMs: RP,
              counts: AP
            } = PP;
            return {
              startMs: JP,
              endMs: RP,
              keys: [...AP].sort(gP)
            }
          }))
        }(fP.keys.filter((PP => jP.contains(PP.atMs))))), [fP.keys, jP]),
        NP = PP => jP.toPosition(PP) / WP * 100,
        cP = PP => NP(PP) / 100 * TP,
        FP = PP => {
          const JP = DP.current.getBoundingClientRect();
          return {
            px: PP - JP.left,
            positionMs: Math.max(0, Math.min(JP.width, PP - JP.left)) / JP.width * WP
          }
        },
        kP = null === aP || 0 === TP ? null : {
          px: aP,
          positionMs: Math.max(0, Math.min(TP, aP)) / TP * WP
        },
        qP = null === kP || null === mP ? null : function(PP, JP) {
          const RP = Math.max(0, Math.min(PP.fps.length - 1, Math.floor(JP / PP.bucketMs))),
            AP = PP.fps[RP];
          return null === AP ? null : Math.round(AP)
        }(mP, kP.positionMs),
        eP = null !== kP && wP.some((PP => kP.px >= cP(PP.startMs) && kP.px < cP(PP.endMs))),
        dP = null === kP ? void 0 : sP.find((PP => {
          var JP;
          return kP.px >= cP(PP.atMs) - xP && kP.px <= cP(null !== (JP = PP.endMs) && void 0 !== JP ? JP : PP.atMs) + xP
        })),
        KP = null === kP ? void 0 : oP.find((PP => kP.px >= cP(PP.startMs) - xP && kP.px <= cP(PP.endMs) + xP));
      return (0, pP.jsxs)("div", {
        ref: DP,
        className: fP.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: PP => {
          PP.currentTarget.setPointerCapture(PP.pointerId);
          const JP = FP(PP.clientX);
          YP(JP.px), iP.current = JP.positionMs
        },
        onPointerMove: PP => {
          const JP = FP(PP.clientX);
          YP(JP.px), null !== iP.current && (iP.current = JP.positionMs)
        },
        onPointerUp: PP => {
          null !== iP.current && (JP.seekToPosition(FP(PP.clientX).positionMs), iP.current = null)
        },
        onPointerCancel: () => {
          iP.current = null, YP(null)
        },
        onPointerLeave: () => {
          YP(null)
        },
        children: [(0, pP.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, pP.jsx)(nP, {
            draw: rP,
            className: "brv-seekbar-canvas"
          }), SP.map((PP => {
            const JP = NP(PP.startMs);
            return (0, pP.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${JP}%`,
                width: NP(PP.endMs) - JP + "%"
              }
            }, PP.startMs)
          })), wP.map((PP => {
            const JP = NP(PP.startMs);
            return (0, pP.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${JP}%`,
                width: NP(PP.endMs) - JP + "%"
              }
            }, PP.startMs)
          })), (0, pP.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== kP && (0, pP.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: kP.px
            }
          })]
        }), fP.inputRecorded && (0, pP.jsx)(nP, {
          draw: XP,
          className: "brv-seekbar-input"
        }), (0, pP.jsx)("div", {
          className: "brv-seekbar-markers",
          children: sP.map(((PP, JP) => {
            var RP;
            const AP = NP(PP.atMs),
              fP = void 0 !== PP.endMs;
            return (0, pP.jsx)("div", {
              className: `brv-marker brv-marker-${PP.kind}${fP?" brv-marker-range":""}`,
              style: {
                left: `${AP}%`,
                width: fP ? NP(null !== (RP = PP.endMs) && void 0 !== RP ? RP : PP.atMs) - AP + "%" : void 0
              }
            }, JP)
          }))
        }), (0, pP.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== kP && (0, pP.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: kP.px
          },
          children: [LP(kP.positionMs), null !== qP && ` \xb7 ${IP.fps(qP)}`, void 0 !== dP && ` \xb7 ${ZP(dP,IP)}`, eP && ` \xb7 ${IP.videoGap}`, void 0 !== KP && ` \xb7 ${IP.unboundKeys((BP=KP.keys,BP.map((PP=>{let[JP,RP]=PP;return RP>1?`${vP(JP)} \xd7${RP}`:vP(JP)})).join(", ")))}`]
        })]
      });
      var BP
    }
    var TP = RP(6364),
      hP = RP(1442),
      aP = RP(6212),
      YP = RP(1797),
      iP = RP(1784),
      WP = RP(1706),
      mP = RP(8576),
      OP = RP(7154),
      rP = RP(7145);
    const XP = [.5, 1, 2, 4, 8, 16];
    var oP = RP(45034);

    function NP(PP) {
      const JP = PP.filter((PP => PP.endMs > PP.startMs)).sort(((PP, JP) => PP.startMs - JP.startMs)),
        RP = [];
      for (const AP of JP) {
        const PP = RP.at(-1);
        void 0 !== PP && AP.startMs <= PP.endMs ? PP.endMs = Math.max(PP.endMs, AP.endMs) : RP.push({
          ...AP
        })
      }
      return RP
    }
    class cP {
      constructor(PP) {
        this.Dp = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.Dp = NP(PP), this.positionStarts = [];
        let JP = 0;
        for (const RP of this.Dp) this.positionStarts.push(JP), JP += RP.endMs - RP.startMs;
        this.durationMs = JP
      }
      get startMs() {
        var PP, JP;
        return null !== (PP = null === (JP = this.Dp[0]) || void 0 === JP ? void 0 : JP.startMs) && void 0 !== PP ? PP : 0
      }
      get endMs() {
        var PP, JP;
        return null !== (PP = null === (JP = this.Dp.at(-1)) || void 0 === JP ? void 0 : JP.endMs) && void 0 !== PP ? PP : 0
      }
      toPosition(PP) {
        for (let JP = 0; JP < this.Dp.length; JP++) {
          const RP = this.Dp[JP];
          if (PP < RP.endMs) return this.positionStarts[JP] + Math.max(0, PP - RP.startMs)
        }
        return this.durationMs
      }
      toTime(PP) {
        const JP = Math.max(0, Math.min(this.durationMs, PP));
        for (let RP = this.Dp.length - 1; RP >= 0; RP--)
          if (JP >= this.positionStarts[RP]) return this.Dp[RP].startMs + (JP - this.positionStarts[RP]);
        return this.startMs
      }
      contains(PP) {
        return this.Dp.some((JP => PP >= JP.startMs && PP < JP.endMs))
      }
      nextPlayableTime(PP) {
        for (const JP of this.Dp) {
          if (PP < JP.startMs) return JP.startMs;
          if (PP < JP.endMs) return PP
        }
        return null
      }
    }

    function FP(PP) {
      return [...PP].sort(((PP, JP) => PP.startMs - JP.startMs))
    }

    function kP(PP, JP) {
      let RP = 1 / 0,
        AP = -1 / 0;
      const fP = PP => {
        RP = Math.min(RP, PP), AP = Math.max(AP, PP)
      };
      for (const sP of [...PP.videoSegments, ...PP.telemetryChunks]) fP(sP.startMs), fP(sP.endMs);
      for (const sP of PP.domEvents) fP(JP.toEpoch(sP.timestamp));
      return RP < AP ? {
        startMs: RP,
        endMs: AP
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class qP {
      constructor(PP, JP) {
        this.wallNowMs = JP, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = PP, this.anchorWallMs = JP()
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
      timeAtWall(PP) {
        return this.playingState ? this.anchorTimeMs + (PP - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(PP) {
        this.anchorTimeMs = PP, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(PP) {
        this.reanchor(), this.speedState = PP
      }
      reanchor() {
        const PP = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(PP), this.anchorWallMs = PP
      }
    }
    const eP = "bloxd-clock";
    class dP {
      constructor(PP) {
        this.samples = void 0, this.samples = [];
        for (const RP of PP) {
          var JP;
          const PP = RP.data;
          RP.type === oP.c.Custom && (null === PP || void 0 === PP ? void 0 : PP.tag) === eP && "number" === typeof(null === (JP = PP.payload) || void 0 === JP ? void 0 : JP.epochMs) && this.samples.push({
            domMs: RP.timestamp,
            offsetMs: PP.payload.epochMs - RP.timestamp
          })
        }
        this.samples.sort(((PP, JP) => PP.domMs - JP.domMs))
      }
      toEpoch(PP) {
        return PP + this.offsetAtDom(PP)
      }
      toDom(PP) {
        return PP - this.offsetAtDom(PP)
      }
      offsetAtDom(PP) {
        var JP, RP;
        let AP = 0,
          fP = this.samples.length - 1;
        for (; AP < fP;) {
          const JP = Math.ceil((AP + fP) / 2);
          this.samples[JP].domMs <= PP ? AP = JP : fP = JP - 1
        }
        return null !== (JP = null === (RP = this.samples[AP]) || void 0 === RP ? void 0 : RP.offsetMs) && void 0 !== JP ? JP : 0
      }
    }
    const KP = new Set([oP.g.MouseMove, oP.g.MouseInteraction, oP.g.Scroll, oP.g.Input, oP.g.TouchMove, oP.g.Drag]),
      BP = "bloxd-active",
      QP = "player_death",
      CP = "error",
      MP = {
        $exception: "error",
        [CP]: "error",
        death: "death",
        [QP]: "death"
      };

    function UP(PP, JP, RP) {
      return function(PP, JP) {
        const RP = [];
        for (const AP of PP) {
          let PP = AP.startMs;
          for (const fP of JP) fP.endMs <= PP || fP.startMs >= AP.endMs || (fP.startMs > PP && RP.push({
            startMs: PP,
            endMs: fP.startMs
          }), PP = Math.max(PP, fP.endMs));
          PP < AP.endMs && RP.push({
            startMs: PP,
            endMs: AP.endMs
          })
        }
        return RP
      }(function(PP) {
        const JP = [];
        for (const RP of PP) {
          const PP = JP.at(-1);
          void 0 !== PP && RP.atMs - PP.endMs <= 5e3 ? PP.endMs = RP.atMs : JP.push({
            startMs: RP.atMs,
            endMs: RP.atMs
          })
        }
        return JP
      }(PP), NP([...JP, ...RP])).filter((PP => PP.endMs - PP.startMs >= 1e3))
    }

    function tP(PP) {
      var JP, RP, AP;
      return PP.type === oP.c.IncrementalSnapshot ? KP.has(null !== (RP = null === (AP = PP.data) || void 0 === AP ? void 0 : AP.source) && void 0 !== RP ? RP : -1) : PP.type === oP.c.Custom && (null === (JP = PP.data) || void 0 === JP ? void 0 : JP.tag) === BP
    }
    const bP = {
        [oP.i.MouseDown]: "mouse",
        [oP.i.TouchStart]: "touch"
      },
      VP = {
        [oP.i.MouseUp]: "mouse",
        [oP.i.TouchEnd]: "touch",
        [oP.i.TouchCancel]: "touch"
      };

    function EP(PP) {
      var JP, RP;
      const AP = PP.data;
      if (PP.type !== oP.c.IncrementalSnapshot || (null === AP || void 0 === AP ? void 0 : AP.source) !== oP.g.MouseInteraction) return null;
      const fP = bP[null !== (JP = AP.type) && void 0 !== JP ? JP : -1],
        sP = null !== fP && void 0 !== fP ? fP : VP[null !== (RP = AP.type) && void 0 !== RP ? RP : -1];
      return void 0 === sP ? null : {
        kind: 1 === AP.pointerType ? "touch" : sP,
        change: void 0 === fP ? -1 : 1
      }
    }

    function uP(PP) {
      var JP;
      return PP.type === oP.c.IncrementalSnapshot && (null === (JP = PP.data) || void 0 === JP ? void 0 : JP.source) === oP.g.Scroll
    }

    function PJ(PP, JP, RP) {
      const AP = [],
        fP = {},
        sP = (PP, JP) => {
          const RP = fP[PP];
          void 0 !== RP && (AP.push({
            startMs: RP.sinceMs,
            endMs: Math.min(JP, RP.sinceMs + 6e4)
          }), delete fP[PP])
        };
      let SP = 0;
      const GP = PP => {
        for (; SP < RP.length && RP[SP].startMs <= PP; SP++) sP("mouse", RP[SP].startMs), sP("touch", RP[SP].startMs)
      };
      for (const lP of PP) {
        const PP = JP.toEpoch(lP.timestamp);
        GP(PP);
        for (const JP of ["mouse", "touch"]) void 0 !== fP[JP] && PP - fP[JP].sinceMs > 6e4 && sP(JP, PP);
        if (uP(lP)) sP("touch", PP);
        else {
          const JP = EP(lP),
            RP = null === JP ? void 0 : fP[JP.kind];
          1 === (null === JP || void 0 === JP ? void 0 : JP.change) && void 0 === RP ? fP[JP.kind] = {
            count: 1,
            sinceMs: PP
          } : null !== JP && void 0 !== RP && (RP.count += JP.change, 0 === RP.count && sP(JP.kind, PP))
        }
        tP(lP) && AP.push({
          startMs: PP,
          endMs: PP
        })
      }
      return GP(1 / 0), sP("mouse", 1 / 0), sP("touch", 1 / 0), AP.sort(((PP, JP) => PP.startMs - JP.startMs))
    }

    function JJ(PP, JP) {
      const RP = [];
      for (const SP of PP)
        if (SP.type === oP.c.Custom) {
          var AP;
          const PP = null === (AP = SP.data) || void 0 === AP ? void 0 : AP.tag,
            fP = void 0 === PP ? void 0 : MP[PP];
          void 0 !== fP && RP.push({
            kind: fP,
            atMs: JP.toEpoch(SP.timestamp)
          })
        } else if (SP.type === oP.c.Plugin) {
        var fP, sP;
        const PP = SP.data;
        "rrweb/console@1" !== (null === PP || void 0 === PP ? void 0 : PP.plugin) || "error" !== (null === (fP = PP.payload) || void 0 === fP ? void 0 : fP.level) && "assert" !== (null === (sP = PP.payload) || void 0 === sP ? void 0 : sP.level) || RP.push({
          kind: "error",
          atMs: JP.toEpoch(SP.timestamp)
        })
      }
      return RP
    }
    const RJ = 3e6;
    class AJ {
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : RJ;
        this.fetchUrls = PP, this.onUrls = JP, this.wallNowMs = RP, this.refreshableAfterMs = AP, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = RP()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const PP = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        PP > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), PP) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(PP) {
        this.inFlight = !0;
        const JP = this.wallNowMs();
        this.lastRefreshWallMs = JP;
        let RP = !1;
        PP().then((PP => {
          this.destroyed || (this.urlsFetchedAtWallMs = JP, this.onUrls(PP))
        })).catch((PP => {
          console.error("Failed to refresh the replay's URLs.", PP), RP = !0
        })).finally((() => {
          this.inFlight = !1, RP && this.request()
        }))
      }
    }
    class fJ {
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : RJ;
        this.source = PP, this.description = JP, this.wallNowMs = RP, this.refreshableAfterMs = AP, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(PP) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const JP = this.wallNowMs();
        for (const RP of PP) this.entries.set(RP.sequence, {
          urls: RP,
          fetchedAtWallMs: JP
        })
      }
      get(PP) {
        const JP = this.getFresh(PP);
        return null !== JP ? JP : null === this.source || this.unavailable.has(PP) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(PP) {
        return null === this.getFresh(PP) && !this.unavailable.has(PP)
      }
      request(PP) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const JP = PP.filter((PP => this.needs(PP)));
        JP.length > 0 && this.fetch(this.source, JP.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(PP) {
        const JP = this.entries.get(PP);
        return void 0 === JP ? null : null === this.source || this.wallNowMs() - JP.fetchedAtWallMs < this.refreshableAfterMs ? JP.urls : null
      }
      fetch(PP, JP) {
        this.inFlight = !0;
        const RP = this.wallNowMs();
        PP.load(JP).then((PP => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const AP = new Set;
          for (const JP of PP) this.entries.set(JP.sequence, {
            urls: JP,
            fetchedAtWallMs: RP
          }), AP.add(JP.sequence);
          for (const RP of JP) AP.has(RP) || (console.warn(`Replay sequence ${RP} has no ${this.description}.`), this.unavailable.add(RP))
        })).catch((PP => {
          console.error(`Failed to fetch the replay's ${this.description}.`, PP), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class sJ {
      constructor(PP, JP, RP, AP) {
        let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          SP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : RJ;
        this.load = JP, this.onLoaded = RP, this.onFailed = AP, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = SJ([]), this.hidden = [], this.destroyed = !1, this.chunks = [...PP].sort(((PP, JP) => PP.startMs - JP.startMs)).map((PP => ({
          chunk: PP,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new fJ(fP, "telemetry URLs", sP, SP), this.urls.reset(wJ(PP))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((PP => "loaded" === PP.status)).length
      }
      update(PP, JP, RP) {
        if (null === this.load || this.destroyed) return;
        const AP = JP.toPosition(PP),
          fP = JP.toTime(AP - 1e4),
          sP = JP.toTime(AP + 6e4 * Math.max(1, RP)),
          SP = JP.toTime(AP + 12e4 * Math.max(1, RP)),
          GP = this.chunks.filter((PP => "idle" === PP.status && PP.chunk.endMs >= fP && PP.chunk.startMs <= SP)).sort(((JP, RP) => IJ(PP, JP.chunk) - IJ(PP, RP.chunk)));
        this.urls.request(GP.flatMap((PP => {
          var JP;
          let {
            chunk: RP
          } = PP;
          return null !== (JP = RP.sequence) && void 0 !== JP ? JP : []
        })));
        for (const lP of GP) {
          if (this.loading >= 3) return;
          const PP = lP.chunk.startMs <= sP ? this.getUrl(lP.chunk) : null;
          null !== PP && this.startLoad(lP, PP, this.load)
        }
      }
      replaceUrls(PP) {
        this.urls.reset(wJ(PP));
        for (const JP of this.chunks) {
          const RP = PP.find((PP => PP.startMs === JP.chunk.startMs && PP.endMs === JP.chunk.endMs));
          void 0 !== RP && (JP.chunk = RP, "failed" === JP.status && (JP.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(PP) {
        var JP;
        if (void 0 === PP.sequence) return null !== (JP = PP.url) && void 0 !== JP ? JP : null;
        const RP = this.urls.get(PP.sequence);
        return "string" === typeof RP ? null : RP.url
      }
      startLoad(PP, JP, RP) {
        PP.status = "loading", PP.attempts++, this.loading++, RP(JP).then((JP => {
          this.destroyed || (PP.status = "loaded", PP.telemetry = JP, this.merge(), this.onLoaded())
        })).catch((JP => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${PP.chunk.startMs}-${PP.chunk.endMs}.`, JP), PP.status = PP.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const PP = function(PP) {
          const JP = [];
          let RP = !1;
          for (const AP of PP) {
            const PP = JP.at(-1);
            if (null === AP.telemetry) {
              RP = !1;
              continue
            }
            const fP = GJ(AP.telemetry, AP.chunk);
            void 0 !== PP && RP && AP.chunk.startMs <= PP.endMs + 1e3 ? (PP.telemetry.push(fP), PP.endMs = AP.chunk.endMs) : (JP.push({
              telemetry: [fP],
              endMs: AP.chunk.endMs
            }), RP = !0)
          }
          return JP.map((PP => ({
            telemetry: lJ(SJ(PP.telemetry), PP.endMs),
            endMs: PP.endMs
          })))
        }(this.chunks);
        this.merged = SJ(PP.map((PP => PP.telemetry))), this.hidden = PP.flatMap((PP => function(PP, JP) {
          const RP = [];
          let AP = null;
          for (const {
              atMs: fP,
              event: sP
            }
            of PP.events) "hidden" === sP && null === AP ? AP = fP : "visible" === sP && null !== AP && (RP.push({
            startMs: AP,
            endMs: fP
          }), AP = null);
          return null !== AP && RP.push({
            startMs: AP,
            endMs: JP
          }), NP(RP)
        }(PP.telemetry, PP.endMs)))
      }
    }

    function SJ(PP) {
      return {
        inputRecorded: PP.some((PP => PP.keys.length > 0)),
        frames: PP.flatMap((PP => PP.frames)),
        states: PP.flatMap((PP => PP.states)),
        events: PP.flatMap((PP => PP.events)),
        actions: PP.flatMap((PP => PP.actions)),
        keys: PP.flatMap((PP => PP.keys))
      }
    }

    function GJ(PP, JP) {
      const {
        actions: RP
      } = PP;
      return !PP.inputRecorded || RP.length > 0 && RP[0].atMs <= JP.startMs + 1 ? PP : {
        ...PP,
        actions: [{
          atMs: JP.startMs,
          bits: 0
        }, ...RP]
      }
    }

    function lJ(PP, JP) {
      const RP = PP.actions.at(-1);
      return void 0 === RP || 0 === RP.bits ? PP : {
        ...PP,
        actions: [...PP.actions, {
          atMs: JP,
          bits: 0
        }]
      }
    }

    function wJ(PP) {
      return PP.flatMap((PP => {
        let {
          sequence: JP,
          url: RP
        } = PP;
        return void 0 === JP || void 0 === RP ? [] : [{
          sequence: JP,
          url: RP
        }]
      }))
    }

    function IJ(PP, JP) {
      return PP < JP.startMs ? JP.startMs - PP : PP > JP.endMs ? 2 * (PP - JP.endMs) : 0
    }
    class gJ {
      constructor(PP, JP, RP, AP) {
        this.data = PP, this.domClock = JP, this.timeline = RP, this.options = AP, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new sJ(PP.telemetryChunks, AP.loadTelemetryChunk, (() => {
          this.rebuild()
        }), AP.onTelemetryFailed, AP.telemetryUrls), this.rebuild()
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
      update(PP, JP) {
        this.telemetry.update(PP, this.timeline, JP)
      }
      replaceTelemetryUrls(PP) {
        this.telemetry.replaceUrls(PP)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(PP) {
        return this.telemetry.hiddenRanges.some(jJ(PP))
      }
      isVideoGapAt(PP) {
        return this.videoGapRanges.some(jJ(PP))
      }
      rebuild() {
        const PP = this.telemetry.telemetry,
          JP = this.telemetry.hiddenRanges;
        var RP, AP;
        this.videoGapRanges = UP(PP.frames, this.data.videoSegments, JP), null !== this.activity && (RP = this.activity.hidden, AP = JP, RP.length === AP.length && RP.every(((PP, JP) => PP.startMs === AP[JP].startMs && PP.endMs === AP[JP].endMs))) || (this.activity = {
          hidden: JP,
          Dp: PJ(this.data.domEvents, this.domClock, JP)
        }), this.inactiveRangeList = function(PP, JP, RP, AP) {
          const fP = [...JP];
          if (PP.length > 0) {
            let JP = RP.startMs;
            for (const sP of [...PP, {
                startMs: RP.endMs,
                endMs: RP.endMs
              }]) {
              const PP = sP.startMs - 1e3;
              PP - JP >= AP && fP.push({
                startMs: JP,
                endMs: PP
              }), JP = Math.max(JP, sP.endMs)
            }
          }
          return NP(fP).filter((PP => PP.endMs - PP.startMs >= AP))
        }(this.activity.Dp, JP, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(PP) {
          const {
            timeline: JP
          } = PP;
          return [...JJ(PP.domEvents, PP.domClock), ...PP.telemetry.events.filter((PP => {
            let {
              event: JP
            } = PP;
            return "contextLost" === JP
          })).map((PP => {
            let {
              atMs: JP
            } = PP;
            return {
              kind: "graphicsCrash",
              atMs: JP
            }
          })), ...PP.hidden.map((PP => ({
            kind: "hidden",
            atMs: PP.startMs,
            endMs: PP.endMs
          }))), ...PP.extraMarkers].filter((PP => PP.atMs >= JP.startMs && PP.atMs <= JP.endMs && (JP.contains(PP.atMs) || JP.contains(PP.atMs - 1)))).sort(((PP, JP) => PP.atMs - JP.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: PP,
          extraMarkers: this.data.markers,
          hidden: JP,
          timeline: this.timeline
        })
      }
    }

    function jJ(PP) {
      return JP => PP >= JP.startMs && PP < JP.endMs
    }
    class vJ {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (PP, JP, RP) => {
            let {
              replayer: AP
            } = RP;
            this.record(PP), JP && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(AP)
            })))
          }
        }
      }
      settle(PP) {
        const JP = PP.iframe.contentDocument;
        if (null === JP || void 0 === JP || !JP.documentElement.classList.contains("rrweb-paused")) return;
        const RP = PP.getMetaData().startTime + PP.getCurrentTime();
        ! function(PP, JP, RP, AP) {
          for (const fP of PP) {
            const PP = fP.effect,
              sP = RP.get(JP.getId(PP.target)),
              SP = void 0 === sP ? 1 / 0 : AP - sP,
              GP = Math.min(Math.max(SP, Number(fP.currentTime)), Number(PP.getComputedTiming().endTime));
            Number.isFinite(GP) && (fP.currentTime = GP)
          }
        }(JP.getAnimations(), PP.getMirror(), this.addedAt, RP)
      }
      record(PP) {
        if (PP.type === oP.c.FullSnapshot) this.addedAt.clear();
        else if (PP.type === oP.c.IncrementalSnapshot && PP.data.source === oP.g.Mutation) {
          for (const {
              id: JP
            }
            of PP.data.removes) this.addedAt.delete(JP);
          for (const {
              node: JP
            }
            of PP.data.adds) this.addedAt.set(JP.id, PP.timestamp)
        }
      }
    }
    const yJ = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      zJ = new Set(["srcset", "imagesrcset"]),
      pJ = new Set(["to", "from", "by", "values"]),
      xJ = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      LJ = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      HJ = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      ZJ = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      nJ = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      DJ = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      TJ = /^data:image\/(?!svg)/i,
      hJ = "about:invalid";

    function aJ(PP, JP) {
      let {
        hosts: RP
      } = JP, AP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const fP = PP.trim();
      if (/[\\\u0000-\u001f]/.test(fP)) return !1;
      if (!DJ.test(fP)) return !0;
      let sP;
      try {
        sP = new URL(fP.startsWith("//") ? `https:${fP}` : fP)
      } catch {
        return !1
      }
      return "data:" === sP.protocol ? AP ? "text/css" !== fP.slice(5).split(/[,;]/)[0].trim().toLowerCase() : TJ.test(fP) : "blob:" === sP.protocol || ("http:" === sP.protocol || "https:" === sP.protocol) && RP.some((PP => sP.hostname === PP || sP.hostname.endsWith(`.${PP}`)))
    }

    function YJ(PP, JP) {
      return PP.replace(LJ, (function(PP) {
        for (var RP = arguments.length, AP = new Array(RP > 1 ? RP - 1 : 0), fP = 1; fP < RP; fP++) AP[fP - 1] = arguments[fP];
        if (aJ(AP.slice(0, 7).find((PP => "string" === typeof PP)), JP, !0)) return PP;
        const sP = PP.slice(0, 4).toLowerCase();
        return "url(" === sP ? `url("${hJ}")` : "@imp" === sP ? `@import "${hJ}"` : `"${hJ}"`
      }))
    }

    function iJ(PP) {
      return nJ.test(PP.replace(LJ, '""'))
    }

    function WJ(PP) {
      let JP = "between";
      for (let RP = 0; RP < PP.length; RP++) {
        const AP = PP[RP];
        if ("/" === AP && "*" === PP[RP + 1]) {
          if (RP = PP.indexOf("*/", RP + 2), -1 === RP) return "open";
          RP++, JP = "between"
        } else if ('"' === AP || "'" === AP) {
          for (RP++; RP < PP.length && PP[RP] !== AP && !/[\n\r\f]/.test(PP[RP]); RP++) "\\" === PP[RP] && RP++;
          if (RP >= PP.length) return "open";
          JP = "token"
        } else "\\" === AP ? (RP++, JP = "token") : ";" === AP || "{" === AP || "}" === AP ? JP = "between" : /\s/.test(AP) || (JP = "token")
      }
      return JP
    }

    function mJ(PP, JP) {
      const RP = YJ(PP, JP);
      if (iJ(RP) || "open" === WJ(RP)) return "";
      if (!RP.includes("\\")) return RP;
      const AP = function(PP) {
        return PP.replace(ZJ, ((PP, JP, RP) => void 0 !== JP ? String.fromCodePoint(Math.min(parseInt(JP, 16), 1114111)) : null !== RP && void 0 !== RP ? RP : ""))
      }(RP);
      return YJ(AP, JP) !== AP || iJ(AP) ? "" : RP
    }

    function OJ(PP, JP) {
      const RP = HJ.test(PP) ? mJ(PP, JP) : PP;
      return RP.split("/* rr_split */").every((PP => "between" === WJ(PP))) ? RP : ""
    }

    function rJ(PP, JP, RP) {
      if ("string" === typeof JP) {
        const AP = PP.toLowerCase();
        if (xJ.has(AP)) return null;
        if (zJ.has(AP)) return function(PP, JP) {
          return PP.split(",").every((PP => {
            const RP = PP.trim().split(/\s+/)[0];
            return void 0 === RP || "" === RP || aJ(RP, JP)
          }))
        }(JP, RP) ? JP : null;
        if (pJ.has(AP)) {
          return JP.split(";").every((PP => aJ(PP, RP))) ? rJ("", JP, RP) : null
        }
        return yJ.has(AP) ? aJ(JP, RP) ? JP : null : "_csstext" === AP ? OJ(JP, RP) : HJ.test(JP) ? mJ(JP, RP) : JP
      }
      if (Array.isArray(JP)) return JP.map((PP => rJ("", PP, RP)));
      if (null !== JP && "object" === typeof JP) {
        const AP = "style" === PP.toLowerCase(),
          fP = {};
        for (const [PP, SP] of Object.entries(JP)) fP[PP] = rJ(AP ? "" : PP, SP, RP);
        const {
          id: sP
        } = fP;
        if ("number" === typeof sP && RP.styleTextIds.has(sP))
          for (const PP of ["textContent", "value"]) {
            const JP = fP[PP];
            "string" === typeof JP && (fP[PP] = OJ(JP, RP))
          }
        return fP
      }
      return JP
    }

    function XJ(PP, JP) {
      const RP = (PP, AP) => {
        if (null === PP || "object" !== typeof PP) return;
        const fP = PP;
        if (JP(fP, AP), Array.isArray(fP.childNodes))
          for (const JP of fP.childNodes) RP(JP, fP.id)
      };
      for (const AP of PP) {
        const PP = AP.data;
        if (AP.type === oP.c.FullSnapshot) RP(null === PP || void 0 === PP ? void 0 : PP.node, null);
        else if (AP.type === oP.c.IncrementalSnapshot && Array.isArray(null === PP || void 0 === PP ? void 0 : PP.adds))
          for (const JP of PP.adds) RP(null === JP || void 0 === JP ? void 0 : JP.node, null === JP || void 0 === JP ? void 0 : JP.parentId)
      }
    }

    function oJ(PP) {
      const JP = new Set,
        RP = [];
      XJ(PP, ((PP, AP) => {
        let {
          id: fP,
          tagName: sP
        } = PP;
        "number" === typeof fP && ("string" === typeof sP && "style" === sP.toLowerCase() && JP.add(fP), RP.push({
          id: fP,
          parentId: AP
        }))
      }));
      const AP = new Set;
      for (const {
          id: fP,
          parentId: sP
        }
        of RP) "number" === typeof sP && JP.has(sP) && AP.add(fP);
      return AP
    }
    const NJ = {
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
      cJ = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      FJ = "(min-width: 0px)",
      kJ = "(not (min-width: 0px))",
      qJ = /@media\b[^{;]*/gi,
      eJ = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      dJ = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      KJ = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function BJ(PP) {
      const JP = PP.attributes,
        RP = null === JP || void 0 === JP ? void 0 : JP.rel,
        AP = null === JP || void 0 === JP ? void 0 : JP.href;
      return "link" === PP.tagName && "string" === typeof RP && RP.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof AP ? AP : null
    }

    function QJ(PP) {
      const JP = new Map;
      XJ(PP, (PP => {
        const RP = BJ(PP);
        null !== RP && JP.set(PP.id, RP)
      }));
      const RP = new Map;
      for (const fP of PP) {
        const PP = fP.data;
        if (fP.type === oP.c.IncrementalSnapshot && (null === PP || void 0 === PP ? void 0 : PP.source) === oP.g.Mutation)
          for (const fP of null !== (AP = PP.attributes) && void 0 !== AP ? AP : []) {
            var AP;
            const PP = fP.attributes._cssText,
              sP = JP.get(fP.id);
            "string" !== typeof PP || void 0 === sP || RP.has(sP) || RP.set(sP, PP)
          }
      }
      return RP
    }

    function CJ(PP, JP, RP) {
      var AP;
      if ("string" === typeof PP) {
        if (!JP) return PP;
        const AP = function(PP) {
          return PP.replace(dJ, "$1-webkit-mask-clip: $3; $2")
        }(PP);
        return null === RP.pointer ? AP : function(PP, JP) {
          return PP.replace(qJ, (PP => PP.replace(eJ, ((PP, RP, AP) => {
            const fP = RP.toLowerCase(),
              sP = NJ[JP][fP];
            if (void 0 === AP) return "none" === sP ? kJ : FJ;
            const SP = AP.toLowerCase();
            return cJ[fP].includes(SP) ? SP === sP ? FJ : kJ : PP
          }))))
        }(AP, RP.pointer)
      }
      if (Array.isArray(PP)) {
        let JP = !1;
        const AP = PP.map((PP => {
          const AP = CJ(PP, !1, RP);
          return JP ||= AP !== PP, AP
        }));
        return JP ? AP : PP
      }
      if (null === PP || "object" !== typeof PP) return PP;
      const fP = function(PP, JP) {
          const RP = PP.attributes,
            AP = BJ(PP),
            fP = null !== AP && void 0 === (null === RP || void 0 === RP ? void 0 : RP._cssText) ? JP.sheets.get(AP) : void 0;
          return void 0 === fP ? PP : {
            ...PP,
            attributes: {
              ...RP,
              _cssText: fP
            }
          }
        }(PP, RP),
        {
          id: sP
        } = fP,
        SP = "number" === typeof sP && RP.styleTextIds.has(sP);
      let GP = null;
      for (const [lP, wP] of Object.entries(fP)) {
        const PP = CJ(wP, KJ.has(lP) || SP && ("textContent" === lP || "value" === lP), RP);
        PP !== wP && (GP ??= {
          ...fP
        }, GP[lP] = PP)
      }
      return null !== (AP = GP) && void 0 !== AP ? AP : fP
    }
    const MJ = "brv-styles",
      UJ = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      tJ = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${UJ.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class bJ {
      static create(PP, JP, RP, AP, fP, sP, SP, GP) {
        if (!JP.some((PP => PP.type === oP.c.FullSnapshot))) return null;
        const lP = function(PP, JP) {
          const RP = {
            sheets: QJ(PP),
            styleTextIds: oJ(PP),
            pointer: JP
          };
          return PP.map((PP => {
            if (PP.type !== oP.c.FullSnapshot && PP.type !== oP.c.IncrementalSnapshot) return PP;
            const JP = CJ(PP.data, !1, RP);
            return JP === PP.data ? PP : {
              ...PP,
              data: JP
            }
          }))
        }(function(PP, JP) {
          const RP = {
            hosts: JP,
            styleTextIds: oJ(PP)
          };
          return PP.map((PP => PP.type === oP.c.Meta ? PP : {
            ...PP,
            data: rJ("data", PP.data, RP)
          }))
        }(JP, sP), RP);
        return new bJ(PP, lP, AP, fP, SP, GP)
      }
      constructor(PP, JP, RP, AP, fP, sP) {
        var SP, GP, lP, wP;
        this.domClock = RP, this.canvasSelectors = AP, this.videoLayer = fP, this.replayer = void 0, this.pausedAnimations = new vJ, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (SP = null === (GP = JP[0]) || void 0 === GP ? void 0 : GP.timestamp) && void 0 !== SP ? SP : 0, this.lastDomMs = null !== (lP = null === (wP = JP.at(-1)) || void 0 === wP ? void 0 : wP.timestamp) && void 0 !== lP ? lP : 0, this.replayer = new oP.m(JP, {
          root: PP,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: UJ
        }), this.replayer.on("resize", (PP => {
          const {
            width: JP,
            height: RP
          } = PP;
          sP({
            width: JP,
            height: RP
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(PP, JP) {
        const RP = this.domOffsetAt(PP);
        JP ? this.replayer.play(RP) : this.replayer.pause(RP), this.lastDomCheckMs = performance.now()
      }
      update(PP, JP, RP) {
        RP - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = RP, this.placeVideoOverCanvas()), JP && RP - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = RP, this.checkDrift(PP))
      }
      setSpeed(PP) {
        this.replayer.setConfig({
          speed: PP
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(PP) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(PP)) - this.firstDomMs)
      }
      checkDrift(PP) {
        const JP = this.domOffsetAt(PP);
        JP >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - JP) > 400 && this.replayer.play(JP)
      }
      placeVideoOverCanvas() {
        const PP = this.replayer.iframe.contentDocument,
          JP = null === PP ? null : function(PP, JP) {
            for (const RP of JP) {
              const JP = PP.querySelector(RP);
              if (null !== JP) return JP
            }
            return null
          }(PP, this.canvasSelectors),
          RP = this.videoLayer.element;
        null !== JP ? (RP.previousSibling !== JP && JP.after(RP), RP.style.display = "", RP.style.left = `${JP.offsetLeft}px`, RP.style.top = `${JP.offsetTop}px`, RP.style.width = `${JP.offsetWidth}px`, RP.style.height = `${JP.offsetHeight}px`) : RP.style.display = "none"
      }
    }
    const VJ = {
      width: 1280,
      height: 720
    };
    class EJ {
      constructor(PP, JP) {
        this.root = PP, this.onViewportChanged = JP, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", PP.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(PP)
      }
      setViewport(PP) {
        var JP;
        null === PP || PP.width <= 0 || PP.height <= 0 || PP.width === (null === (JP = this.viewport) || void 0 === JP ? void 0 : JP.width) && PP.height === this.viewport.height || (this.viewport = PP, this.element.style.width = `${PP.width}px`, this.element.style.height = `${PP.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var PP;
        const JP = null !== (PP = this.viewport) && void 0 !== PP ? PP : VJ,
          RP = this.root.getBoundingClientRect(),
          AP = Math.min(RP.width / JP.width, RP.height / JP.height),
          fP = (RP.width - JP.width * AP) / 2,
          sP = (RP.height - JP.height * AP) / 2;
        this.element.style.transform = `translate(${fP}px, ${sP}px) scale(${AP})`
      }
    }
    class uJ {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : RJ;
        this.urls = void 0, this.urls = new fJ(PP, "video URLs", JP, RP)
      }
      reset(PP) {
        this.urls.reset(PP.flatMap((PP => {
          var JP;
          return null !== (JP = function(PP) {
            return "url" in PP ? null === PP.url ? null : {
              sequence: PP.sequence,
              url: PP.url
            } : void 0 === PP.partUrls ? null : {
              sequence: PP.sequence,
              partUrls: PP.partUrls
            }
          }(PP)) && void 0 !== JP ? JP : []
        })))
      }
      get(PP) {
        return this.urls.get(PP)
      }
      update(PP, JP, RP) {
        this.urls.request(function(PP, JP, RP, AP) {
          return PP.filter((PP => PP.endMs > JP && PP.startMs < JP + RP && AP(PP.sequence))).map((PP => PP.sequence))
        }(PP, JP, 12e4 * Math.max(1, RP), (PP => this.urls.needs(PP))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function PR(PP, JP, RP) {
      const AP = [];
      let fP = PP.length,
        sP = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, PP.length)
      }, (() => (async () => {
        for (; sP < fP;) {
          const GP = sP++;
          try {
            AP[GP] = await JP(PP[GP], RP)
          } catch (SP) {
            if (RP.aborted) throw SP;
            console.warn(`Replay video part ${GP} failed to load; playing the parts before it.`, SP), fP = Math.min(fP, GP)
          }
        }
      })()))), AP.slice(0, fP)
    }

    function JR(PP) {
      const JP = [];
      let RP = 0;
      for (const IP of PP) JP.push(RP), RP += IP.byteLength;
      let AP = 0;
      const fP = RP => {
          for (; JP[AP] > RP;) AP--;
          for (; AP + 1 < JP.length && JP[AP + 1] <= RP;) AP++;
          return PP[AP][RP - JP[AP]]
        },
        sP = PP => fP(PP) * 2 ** 24 + 65536 * fP(PP + 1) + 256 * fP(PP + 2) + fP(PP + 3);
      let SP = 0,
        GP = !1,
        lP = !1,
        wP = 0;
      for (; SP + 8 <= RP;) {
        const PP = String.fromCharCode(fP(SP + 4), fP(SP + 5), fP(SP + 6), fP(SP + 7));
        let JP = sP(SP);
        if (1 === JP) {
          if (SP + 16 > RP) break;
          JP = sP(SP + 8) * 2 ** 32 + sP(SP + 12)
        } else 0 === JP && (JP = RP - SP);
        if (JP < 8 || SP + JP > RP) break;
        SP += JP, "moov" === PP ? GP = !0 : "moof" === PP ? lP = !0 : "mdat" === PP && lP ? (lP = !1, wP = SP) : !lP && wP > 0 && (wP = SP)
      }
      return GP && wP > 0 ? wP : null
    }
    async function RR(PP, JP) {
      const RP = await fetch(PP, {
        signal: JP
      });
      if (!RP.ok) throw new Error(`HTTP ${RP.status}`);
      return RP.arrayBuffer()
    }
    class AR {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : RR,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = PP, this.capacity = JP, this.blobs = new Map
      }
      get(PP, JP) {
        const RP = fR(PP, JP),
          AP = this.blobs.get(RP);
        return void 0 === AP ? null : (this.remember(RP, AP), AP)
      }
      async load(PP, JP, RP) {
        const AP = await PR(JP, this.fetchPart, RP),
          fP = function(PP) {
            const JP = PP.map((PP => new Uint8Array(PP))),
              RP = JR(JP);
            return null === RP ? null : new Blob(function(PP, JP) {
              const RP = [];
              let AP = JP;
              for (const fP of PP) {
                if (AP <= 0) break;
                RP.push(fP.byteLength <= AP ? fP : fP.subarray(0, AP)), AP -= fP.byteLength
              }
              return RP
            }(JP, RP), {
              type: "video/mp4"
            })
          }(AP);
        return null !== fP && AP.length === JP.length && this.remember(fR(PP, JP.length), fP), fP
      }
      remember(PP, JP) {
        this.blobs.delete(PP), this.blobs.set(PP, JP), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function fR(PP, JP) {
      return `${PP}/${JP}`
    }

    function sR(PP) {
      const JP = function(PP) {
        return PP.map(((JP, RP) => {
          const AP = PP[RP + 1];
          return void 0 === AP ? JP.endMs : Math.min(JP.endMs, AP.startMs)
        }))
      }(PP);
      return PP.map(((PP, RP) => ({
        ...PP,
        endMs: JP[RP]
      }))).filter((PP => PP.endMs > PP.startMs))
    }

    function SR(PP, JP) {
      let RP = 0,
        AP = PP.length - 1;
      for (; RP <= AP;) {
        const fP = RP + AP >> 1,
          sP = PP[fP];
        if (JP < sP.startMs) AP = fP - 1;
        else {
          if (!(JP >= sP.endMs)) return sP;
          RP = fP + 1
        }
      }
      return null
    }

    function GR(PP, JP) {
      return (JP - PP.startMs) / 1e3
    }

    function lR(PP) {
      return Math.max(.4, .1 * PP)
    }

    function wR(PP) {
      return Math.max(.0625, Math.min(16, PP))
    }
    class IR {
      constructor(PP, JP, RP, AP, fP, sP, SP) {
        this.still = JP, this.clock = RP, this.frameDurationS = AP, this.wallNowMs = fP, this.onLoadFailed = SP, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new AR, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = sR(PP), this.segmentUrls = new uJ(sP), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(PP) {
        var JP, RP;
        const AP = null !== (JP = null !== (RP = SR(this.segments, PP)) && void 0 !== RP ? RP : this.segments.find((JP => JP.startMs > PP))) && void 0 !== JP ? JP : this.segments.at(-1);
        return void 0 === AP ? null : {
          width: AP.width,
          height: AP.height
        }
      }
      failedAt(PP) {
        const JP = SR(this.segments, PP);
        return null !== JP && this.failed.has(JP.sequence)
      }
      replaceSegments(PP, JP) {
        for (const RP of this.slots.values()) this.release(RP);
        this.slots.clear(), this.failed.clear(), this.segments = sR(PP), this.segmentUrls.reset(this.segments), this.still = JP
      }
      update(PP) {
        var JP, RP;
        this.segmentUrls.update(this.segments, PP, this.clock.speed);
        const AP = SR(this.segments, PP),
          fP = function(PP, JP) {
            const RP = PP.find((PP => PP.startMs > JP));
            return void 0 === RP ? null : RP.startMs - JP <= ("parts" in RP ? 15e3 : 8e3) ? RP : null
          }(this.segments, PP);
        this.evictExcept([AP, fP, null !== (JP = null === (RP = this.shown) || void 0 === RP ? void 0 : RP.segment) && void 0 !== JP ? JP : null]), null !== fP && this.getSlot(fP), this.showStill(null === AP ? function(PP, JP, RP) {
          if (null === JP) return null;
          const AP = PP.at(-1);
          return void 0 === AP ? RP >= JP.atMs - 1e4 ? JP : null : RP >= AP.endMs && Math.abs(JP.atMs - AP.endMs) <= 1e4 ? JP : null
        }(this.segments, this.still, PP) : null);
        const sP = null === AP ? null : this.getSlot(AP);
        if (null !== sP) {
          this.sync(sP, GR(sP.segment, PP)), sP.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !sP.video.seeking && this.show(sP);
          for (const PP of this.slots.values()) PP === sP || PP.video.paused || PP.video.pause()
        } else {
          null === AP && this.show(null);
          for (const PP of this.slots.values()) PP.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: PP,
          sumAbsDriftMs: JP,
          maxAbsDriftMs: RP,
          withinOneFrame: AP,
          seeks: fP
        } = this.stats;
        return {
          frames: PP,
          meanAbsDriftMs: 0 === PP ? 0 : JP / PP,
          maxAbsDriftMs: RP,
          withinOneFrame: 0 === PP ? 1 : AP / PP,
          seeks: fP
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
        for (const PP of this.slots.values()) this.release(PP);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(PP, JP) {
        const {
          video: RP
        } = PP;
        if (RP.seeking) return;
        const {
          playing: AP,
          speed: fP
        } = this.clock, sP = AP && fP < 16, SP = function(PP) {
          let {
            targetS: JP,
            currentS: RP,
            playing: AP,
            speed: fP,
            frameDurationS: sP
          } = PP;
          const SP = RP - JP;
          if (!AP) return Math.abs(SP) > sP / 2 ? {
            kind: "seek",
            mediaTimeS: JP
          } : {
            kind: "none"
          };
          if (Math.abs(SP) > lR(fP)) return {
            kind: "seek",
            mediaTimeS: JP
          };
          if (Math.abs(SP) < sP / 4) return {
            kind: "rate",
            playbackRate: wR(fP)
          };
          const GP = fP - SP / .5;
          return {
            kind: "rate",
            playbackRate: wR(Math.max(.5 * fP, Math.min(1.5 * fP, GP)))
          }
        }({
          targetS: JP,
          currentS: RP.currentTime,
          playing: sP,
          speed: fP,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === SP.kind) {
          const JP = this.seekLatencyS * fP,
            GP = AP ? sP ? Math.min(JP, lR(fP) / 2) : JP : 0;
          PP.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, sP && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), RP.currentTime = Math.max(0, SP.mediaTimeS + GP)
        } else "rate" === SP.kind && Math.abs(RP.playbackRate - SP.playbackRate) > .001 && (RP.playbackRate = SP.playbackRate);
        sP && RP.paused && RP.currentTime < RP.duration ? (RP.playbackRate = wR(fP), RP.play().catch((PP => {
          console.warn("Replay video refused to play.", PP)
        }))) : sP || RP.paused || RP.pause()
      }
      getSlot(PP) {
        const JP = this.slots.get(PP.sequence);
        if (void 0 !== JP) return JP;
        const RP = "parts" in PP ? this.blobs.get(PP.sequence, PP.parts) : null,
          AP = null === RP ? this.segmentUrls.get(PP.sequence) : null;
        if ("pending" === AP) return null;
        if ("failed" === AP) return this.failed.has(PP.sequence) || (console.error(`Replay video segment ${PP.sequence} has no URLs to load.`), this.markFailed(PP)), null;
        const fP = document.createElement("video");
        fP.className = "brv-video", fP.muted = !0, fP.playsInline = !0, fP.preload = "auto", fP.disablePictureInPicture = !0;
        const sP = {
          segment: PP,
          video: fP,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== RP ? this.playBlob(sP, RP) : null !== AP && ("url" in AP ? fP.src = AP.url : this.loadParts(sP, AP.partUrls)), fP.addEventListener("seeked", (() => {
          if (null !== sP.seekStartedWallMs) {
            const PP = (this.wallNowMs() - sP.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, PP), sP.seekStartedWallMs = null
          }
        })), fP.addEventListener("loadeddata", (() => {
          this.slots.get(PP.sequence) === sP && this.failed.delete(PP.sequence)
        })), fP.addEventListener("error", (() => {
          this.slots.get(PP.sequence) === sP && (console.error(`Replay video segment ${PP.sequence} failed to load.`, fP.error), this.markFailed(PP))
        })), this.watchFrames(sP), this.element.appendChild(fP), this.slots.set(PP.sequence, sP), sP
      }
      loadParts(PP, JP) {
        this.blobs.load(PP.segment.sequence, JP, PP.abort.signal).then((JP => {
          if (this.slots.get(PP.segment.sequence) === PP) return null === JP ? (console.error(`Replay video segment ${PP.segment.sequence} has no playable parts.`), void this.markFailed(PP.segment)) : void this.playBlob(PP, JP)
        }), (JP => {
          this.slots.get(PP.segment.sequence) === PP && (console.error(`Replay video segment ${PP.segment.sequence} failed to load.`, JP), this.markFailed(PP.segment))
        }))
      }
      playBlob(PP, JP) {
        PP.objectUrl = URL.createObjectURL(JP), PP.video.src = PP.objectUrl
      }
      markFailed(PP) {
        this.failed.add(PP.sequence), this.onLoadFailed()
      }
      showStill(PP) {
        const JP = null !== PP && PP.url !== this.failedStillUrl ? PP : null;
        null !== JP && this.stillImage.getAttribute("src") !== JP.url && (this.stillImage.src = JP.url);
        const RP = null !== JP && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        RP !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", RP), this.stillShown = RP)
      }
      show(PP) {
        var JP;
        this.shown !== PP && (null === (JP = this.shown) || void 0 === JP || JP.video.classList.remove("brv-video-shown"), null === PP || void 0 === PP || PP.video.classList.add("brv-video-shown"), this.shown = PP)
      }
      evictExcept(PP) {
        for (const [JP, RP] of this.slots) PP.includes(RP.segment) || (this.release(RP), this.slots.delete(JP))
      }
      release(PP) {
        this.shown === PP && (this.shown = null), PP.abort.abort(), PP.video.pause(), PP.video.removeAttribute("src"), PP.video.load(), PP.video.remove(), null !== PP.objectUrl && URL.revokeObjectURL(PP.objectUrl)
      }
      watchFrames(PP) {
        const {
          video: JP
        } = PP;
        if ("function" !== typeof JP.requestVideoFrameCallback) return;
        const RP = (AP, fP) => {
          if (!this.slots.has(PP.segment.sequence)) return;
          const sP = JP.ownerDocument.defaultView,
            SP = null === sP ? 0 : sP.performance.timeOrigin - performance.timeOrigin,
            GP = GR(PP.segment, this.clock.timeAtWall(fP.expectedDisplayTime + SP)),
            lP = this.lastPresented,
            wP = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== lP && lP.slot === PP && wP && this.clock.playing && fP.mediaTime > lP.mediaTimeS) {
            const PP = Math.abs(function(PP, JP, RP) {
              return RP < PP ? 1e3 * (RP - PP) : 1e3 * Math.max(0, RP - JP)
            }(lP.mediaTimeS, fP.mediaTime, lP.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += PP, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, PP), PP <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: PP,
            mediaTimeS: fP.mediaTime,
            clockMediaTimeS: GP
          }, JP.requestVideoFrameCallback(RP)
        };
        JP.requestVideoFrameCallback(RP)
      }
    }
    const gR = 1 / 30,
      jR = ["#noa-canvas", "#noa-container"];
    class vR {
      constructor(PP, JP) {
        var RP, AP, fP, sP, SP, GP, lP, wP;
        let IP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.cg = () => {
          this.frame = requestAnimationFrame(this.cg);
          const PP = performance.now();
          this.applySkips();
          const JP = this.clock.timeMs();
          this.annotations.update(JP, this.clock.speed), this.videoLayer.update(JP), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(JP)) : this.domLayer.update(JP, this.clock.playing, PP);
          const RP = this.getState();
          (null === this.lastState || function(PP, JP) {
            return Object.keys(PP).some((RP => "positionMs" === RP ? Math.floor(PP.positionMs / 1e3) !== Math.floor(JP.positionMs / 1e3) : PP[RP] !== JP[RP]))
          }(RP, this.lastState)) && this.emitState(RP)
        };
        const gP = () => performance.now();
        this.lowFps = null !== (RP = IP.lowFps) && void 0 !== RP ? RP : 25;
        const jP = new dP(JP.domEvents);
        this.timeline = new cP(JP.windows.length > 0 ? JP.windows : [kP(JP, jP)]), this.chapters = [...JP.chapters].sort(((PP, JP) => PP.startMs - JP.startMs)), this.annotations = new gJ(JP, jP, this.timeline, {
          inactivityThresholdMs: null !== (AP = IP.inactivityThresholdMs) && void 0 !== AP ? AP : 1e4,
          loadTelemetryChunk: null !== (fP = IP.loadTelemetryChunk) && void 0 !== fP ? fP : null,
          telemetryUrls: null !== (sP = IP.telemetryUrls) && void 0 !== sP ? sP : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new AJ(null !== (SP = IP.refreshUrls) && void 0 !== SP ? SP : null, (PP => {
          this.videoLayer.replaceSegments(FP(PP.videoSegments), PP.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(PP.telemetryChunks)
        })), this.clock = new qP(this.timeline.startMs, gP), this.stage = new EJ(PP, (() => {
          var PP;
          null === (PP = this.domLayer) || void 0 === PP || PP.invalidateCanvasRect()
        })), this.videoLayer = new IR(FP(JP.videoSegments), JP.still, this.clock, gR, gP, null !== (GP = IP.segmentUrls) && void 0 !== GP ? GP : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = bJ.create(this.stage.element, JP.domEvents, JP.recordedPointer, jP, null !== (lP = IP.canvasSelectors) && void 0 !== lP ? lP : jR, null !== (wP = IP.resourceHosts) && void 0 !== wP ? wP : [], this.videoLayer, (PP => {
          this.stage.setViewport(PP)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.cg()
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
      subscribe(PP) {
        return this.listeners.add(PP), PP(this.getState()), () => {
          this.listeners.delete(PP)
        }
      }
      getState() {
        const PP = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(PP),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(PP),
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
      seekToPosition(PP) {
        this.seekToTime(this.timeline.toTime(PP))
      }
      seekBy(PP) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + PP)
      }
      stepFrame(PP) {
        this.clock.pause(), this.seekBy(PP * gR * 1e3)
      }
      setSpeed(PP) {
        var JP;
        this.clock.setSpeed(PP), null === (JP = this.domLayer) || void 0 === JP || JP.setSpeed(PP), this.emit()
      }
      setSkipInactive(PP) {
        this.skipInactive = PP, this.emit()
      }
      goToChapter(PP) {
        const JP = this.clock.timeMs(),
          RP = 1 === PP ? this.chapters.find((PP => PP.startMs > JP + 500)) : this.chapters.findLast((PP => PP.startMs < JP - 2e3));
        void 0 !== RP && this.seekToTime(RP.startMs)
      }
      destroy() {
        var PP;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (PP = this.domLayer) || void 0 === PP || PP.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(PP) {
        return this.annotations.isHiddenAt(PP) ? "tabHidden" : this.videoLayer.failedAt(PP) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(PP) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var PP;
        if (!this.clock.playing) return;
        const JP = this.clock.timeMs(),
          RP = this.timeline.nextPlayableTime(JP);
        if (null === RP) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const AP = this.skipInactive ? this.annotations.inactiveRanges.find((PP => RP >= PP.startMs && RP < PP.endMs - 500)) : void 0,
          fP = null !== (PP = null === AP || void 0 === AP ? void 0 : AP.endMs) && void 0 !== PP ? PP : RP;
        fP !== JP && this.seekToTime(fP)
      }
      seekToTime(PP) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, PP))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var PP;
        null === (PP = this.domLayer) || void 0 === PP || PP.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(PP) {
        this.lastState = PP;
        for (const JP of this.listeners) JP(PP)
      }
    }
    const yR = 2500,
      zR = 5;

    function pR(PP) {
      let {
        label: JP,
        held: RP,
        wide: AP = !1
      } = PP;
      return (0, pP.jsx)("span", {
        className: `brv-key${RP?" brv-key-held":""}${AP?" brv-key-wide":""}`,
        children: JP
      })
    }
    const xR = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function LR(PP) {
      const [JP, RP] = (0, AP.useState)({
        bits: 0,
        presses: []
      });
      return (0, AP.useEffect)((() => {
        let JP = 0,
          AP = "";
        const fP = () => {
          JP = requestAnimationFrame(fP);
          const sP = PP.timeline.toTime(PP.getPositionMs()),
            {
              actions: SP,
              keys: GP
            } = PP.input,
            jP = function(PP, JP) {
              const RP = wP(PP, JP);
              return RP < 0 ? 0 : PP[RP].bits
            }(SP, sP),
            vP = function(PP, JP, RP, AP) {
              const fP = Math.floor(JP / RP) * RP,
                sP = new Map;
              for (let SP = wP(PP, fP + RP); SP >= 0 && PP[SP].atMs >= fP; SP--) {
                const JP = PP[SP];
                if (!JP.down || !JP.inPlay || JP.atMs === fP + RP) continue;
                const AP = {
                    code: JP.code,
                    unbound: lP(JP)
                  },
                  GP = IP(AP),
                  wP = sP.get(GP);
                void 0 === wP ? sP.set(GP, {
                  key: AP,
                  presses: 1
                }) : wP.presses++
              }
              return [...sP].sort(((PP, JP) => gP([PP[0], PP[1].presses], [JP[0], JP[1].presses]))).slice(0, AP).map((PP => {
                let [, {
                  key: JP
                }] = PP;
                return JP
              }))
            }(GP, sP, yR, zR),
            yP = `${jP};${vP.map((PP=>IP(PP))).join(",")}`;
          yP !== AP && (AP = yP, RP({
            bits: jP,
            presses: vP
          }))
        };
        return fP(), () => {
          cancelAnimationFrame(JP)
        }
      }), [PP]), JP
    }

    function HR(PP) {
      let {
        controller: JP,
        labels: RP
      } = PP;
      const {
        bits: AP,
        presses: fP
      } = LR(JP), sP = PP => function(PP, JP) {
        return 0 !== (PP & 1 << SP.indexOf(JP))
      }(AP, PP);
      return (0, pP.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, pP.jsx)("div", {
          className: "brv-input-slot",
          children: fP.map((PP => {
            const JP = vP(PP.code);
            return (0, pP.jsx)("span", {
              className: PP.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: PP.unbound ? RP.unboundKey(JP) : JP
            }, IP(PP))
          }))
        }), (0, pP.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, pP.jsxs)("div", {
            className: "brv-keys",
            children: [(0, pP.jsx)("div", {
              className: "brv-keys-row",
              children: (0, pP.jsx)(pR, {
                label: "W",
                held: sP("forward")
              })
            }), (0, pP.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, pP.jsx)(pR, {
                label: "A",
                held: sP("left")
              }), (0, pP.jsx)(pR, {
                label: "S",
                held: sP("backward")
              }), (0, pP.jsx)(pR, {
                label: "D",
                held: sP("right")
              })]
            }), (0, pP.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, pP.jsx)(pR, {
                label: "Shift",
                held: sP("sprint")
              }), (0, pP.jsx)(pR, {
                label: "Ctrl",
                held: sP("crouch")
              }), (0, pP.jsx)(pR, {
                label: "Space",
                held: sP("jump"),
                wide: !0
              })]
            })]
          }), (0, pP.jsx)("div", {
            className: "brv-mouse",
            children: xR.map((PP => {
              let {
                action: JP,
                className: RP
              } = PP;
              return (0, pP.jsx)("span", {
                className: `${RP}${sP(JP)?" brv-key-held":""}`
              }, JP)
            }))
          })]
        })]
      })
    }
    const ZR = {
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
      fps: PP => `${PP} FPS`,
      keys: "Keys",
      unboundKey: PP => `${PP} does nothing here`,
      unboundKeys: PP => `${PP} did nothing`
    };

    function nR(PP) {
      let {
        path: JP
      } = PP;
      return (0, pP.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, pP.jsx)("path", {
          d: JP
        })
      })
    }
    const DR = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function TR(PP) {
      let {
        label: JP,
        onClick: RP,
        children: AP
      } = PP;
      return (0, pP.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: JP,
        "aria-label": JP,
        onClick: RP,
        children: AP
      })
    }

    function hR(PP) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === PP ? document.exitFullscreen() : PP.requestFullscreen()).catch((PP => {
        console.warn("Couldn't toggle fullscreen.", PP)
      }))
    }

    function aR(PP) {
      let {
        data: JP,
        className: RP,
        autoPlay: fP = !1,
        options: sP,
        labels: SP = ZR,
        onController: GP
      } = PP;
      const lP = (0, AP.useRef)(null),
        wP = (0, AP.useRef)(null),
        IP = (0, AP.useRef)(sP);
      IP.current = sP;
      const gP = (0, AP.useRef)(fP);
      gP.current = fP;
      const jP = (0, AP.useRef)(GP);
      jP.current = GP;
      const [vP, yP] = (0, AP.useState)(null), [zP, xP] = (0, AP.useState)(null), [HP, ZP] = (0, AP.useState)(!0), nP = () => {
        ZP((PP => !PP))
      };
      (0, AP.useEffect)((() => {
        var PP;
        ! function(PP) {
          if (null !== PP.getElementById(MJ)) return;
          const JP = PP.createElement("style");
          JP.id = MJ, JP.textContent = tJ, PP.head.appendChild(JP)
        }(document);
        const RP = new vR(lP.current, JP, IP.current),
          AP = RP.subscribe(xP);
        return yP(RP), null === (PP = jP.current) || void 0 === PP || PP.call(jP, RP), gP.current && RP.play(), wP.current.focus({
          preventScroll: !0
        }), () => {
          var PP;
          AP(), RP.destroy(), null === (PP = jP.current) || void 0 === PP || PP.call(jP, null)
        }
      }), [JP]);
      const TP = null !== vP && vP.input.inputRecorded,
        hP = null === vP || null === zP ? void 0 : vP.chapters.findLast((PP => vP.timeline.toPosition(PP.startMs) <= zP.positionMs));
      return (0, pP.jsxs)("div", {
        ref: wP,
        className: void 0 === RP ? "brv-player" : `brv-player ${RP}`,
        tabIndex: 0,
        onKeyDown: PP => {
          if (PP.target instanceof HTMLSelectElement) return;
          if (" " === PP.key && PP.target !== PP.currentTarget && PP.target instanceof HTMLButtonElement) return;
          const JP = function(PP) {
            let {
              key: JP,
              shiftKey: RP,
              ctrlKey: AP,
              metaKey: fP,
              altKey: sP
            } = PP;
            if (AP || fP || sP) return null;
            const SP = Number(JP) - 1;
            if (/^[1-9]$/.test(JP) && SP < XP.length) return {
              type: "setSpeed",
              speed: XP[SP]
            };
            switch (JP.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: RP ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: RP ? 1e3 : 5e3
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
                  type: "chapter", direction: RP ? -1 : 1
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
          }(PP);
          null !== JP && null !== vP && null !== zP && (PP.preventDefault(), function(PP, JP, RP, AP) {
            switch (JP.type) {
              case "togglePlay":
                PP.togglePlay();
                break;
              case "seekBy":
                PP.seekBy(JP.deltaMs);
                break;
              case "stepFrame":
                PP.stepFrame(JP.direction);
                break;
              case "setSpeed":
                PP.setSpeed(JP.speed);
                break;
              case "chapter":
                PP.goToChapter(JP.direction);
                break;
              case "toggleSkipInactive":
                PP.setSkipInactive(!RP.skipInactive);
                break;
              case "toggleFullscreen":
                hR(AP.root);
                break;
              case "toggleKeys":
                AP.toggleKeys()
            }
          }(vP, JP, zP, {
            root: PP.currentTarget,
            toggleKeys: nP
          }))
        },
        children: [(0, pP.jsxs)("div", {
          ref: lP,
          className: "brv-viewport",
          onClick: () => {
            null === vP || void 0 === vP || vP.togglePlay()
          },
          children: [null !== zP && null !== zP.notice && (0, pP.jsx)("div", {
            className: "brv-overlay",
            children: SP[zP.notice]
          }), null !== vP && HP && TP && (0, pP.jsx)(HR, {
            controller: vP,
            labels: SP
          })]
        }), null !== vP && null !== zP && (0, pP.jsxs)(pP.Fragment, {
          children: [(0, pP.jsx)(DP, {
            controller: vP,
            frames: vP.frames,
            input: vP.input,
            markers: vP.markers,
            inactiveRanges: vP.inactiveRanges,
            videoGaps: vP.videoGaps,
            labels: SP
          }), vP.chapters.length > 1 && (0, pP.jsx)("div", {
            className: "brv-chapters",
            children: vP.chapters.map((PP => (0, pP.jsxs)("button", {
              type: "button",
              className: PP === hP ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                vP.seekToPosition(vP.timeline.toPosition(PP.startMs))
              },
              children: [PP.label, " \xb7 ", LP(PP.endMs - PP.startMs)]
            }, PP.startMs)))
          }), (0, pP.jsxs)("div", {
            className: "brv-controls",
            children: [(0, pP.jsx)(TR, {
              label: zP.playing ? SP.pause : SP.play,
              onClick: () => {
                vP.togglePlay()
              },
              children: (0, pP.jsx)(nR, {
                path: zP.playing ? DR.pause : DR.play
              })
            }), (0, pP.jsxs)("span", {
              className: "brv-time",
              children: [LP(zP.positionMs), " / ", LP(zP.durationMs)]
            }), (0, pP.jsx)("select", {
              className: "brv-speed",
              value: zP.speed,
              title: `${SP.speed} (1-${XP.length})`,
              "aria-label": SP.speed,
              onChange: PP => {
                vP.setSpeed(Number(PP.target.value))
              },
              children: XP.map((PP => (0, pP.jsxs)("option", {
                value: PP,
                children: [PP, "x"]
              }, PP)))
            }), (0, pP.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": zP.skipInactive,
              title: `${SP.skipInactive} (S)`,
              onClick: () => {
                vP.setSkipInactive(!zP.skipInactive)
              },
              children: [(0, pP.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), SP.skipInactive]
            }), TP && (0, pP.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": HP,
              title: `${SP.keys} (I)`,
              onClick: nP,
              children: [(0, pP.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), SP.keys]
            }), document.fullscreenEnabled && (0, pP.jsx)(TR, {
              label: SP.fullscreen,
              onClick: () => {
                hR(wP.current)
              },
              children: (0, pP.jsx)(nR, {
                path: DR.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var YR = RP(7137);
    const iR = ["bloxd.io", window.location.hostname];

    function WR(PP) {
      let {
        gameAnalyticsId: JP,
        recordingId: RP,
        userContext: fP,
        autoPlay: sP
      } = PP;
      const {
        t: SP
      } = (0, hP.A)(), [GP, lP] = (0, AP.useState)({
        status: "loading"
      }), [wP, IP] = (0, AP.useState)(0), gP = (0, AP.useMemo)((() => function(PP) {
        return {
          play: PP("studio:replayPlay"),
          pause: PP("studio:replayPause"),
          speed: PP("studio:replaySpeed"),
          skipInactive: PP("studio:replaySkipIdle"),
          fullscreen: PP("studio:replayFullscreen"),
          tabHidden: PP("studio:replayTabHidden"),
          videoFailed: PP("studio:replayVideoFailed"),
          nothingToShow: PP("studio:replayNothingToShow"),
          videoGap: PP("studio:replayVideoGap"),
          error: PP("general:error"),
          graphicsCrash: PP("studio:replayMarkerGraphicsCrash"),
          death: PP("studio:replayMarkerDeath"),
          fps: JP => PP("studio:replayFps", {
            fps: JP
          }),
          keys: PP("studio:replayKeys"),
          unboundKey: JP => PP("studio:replayUnboundKey", {
            key: JP
          }),
          unboundKeys: JP => PP("studio:replayUnboundKeys", {
            keys: JP
          })
        }
      }(SP)), [SP]), jP = (0, AP.useMemo)((() => ({
        resourceHosts: iR,
        loadTelemetryChunk: mP.w,
        refreshUrls: async () => (0, mP.o)(await YR.e.getReplay(fP, JP, RP)),
        segmentUrls: {
          load: async PP => (await YR.e.getReplaySegmentUrls(fP, JP, RP, PP, [])).videoSegments,
          maxSequences: rP.b
        },
        telemetryUrls: {
          load: async PP => (await YR.e.getReplaySegmentUrls(fP, JP, RP, [], PP)).telemetrySegments,
          maxSequences: rP.f
        }
      })), [JP, RP]);
      return (0, AP.useEffect)((() => {
        let PP = !1;
        return lP({
          status: "loading"
        }), (0, mP.x)({
          getReplay: () => YR.e.getReplay(fP, JP, RP),
          loadDomEvents: mP.t,
          onPreparing: () => {
            lP({
              status: "preparing"
            })
          },
          wait: PP => new Promise((JP => {
            setTimeout(JP, PP)
          })),
          isCancelled: () => PP
        }).then((JP => {
          if (!PP && null !== JP) {
            const PP = (0, mP.r)(JP.replay, JP.domEvents, (PP => SP("studio:replayVisit", {
              number: PP
            })));
            lP({
              status: "loaded",
              value: PP
            })
          }
        })).catch((JP => {
          console.error("Failed to load studio replay", JP), PP || lP({
            status: "error",
            message: (0, mP.k)(JP, SP("studio:replayLoadFailed"))
          })
        })), () => {
          PP = !0
        }
      }), [JP, RP, wP]), "loading" === GP.status ? (0, pP.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, pP.jsx)(YP.b, {})
      }) : "preparing" === GP.status ? (0, pP.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, pP.jsx)(YP.b, {}), SP("studio:replayPreparing")]
      }) : "error" === GP.status ? (0, pP.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [GP.message, (0, pP.jsx)(iP.O, {
          onClick: () => {
            IP((PP => PP + 1))
          },
          children: SP("general:tryAgain")
        })]
      }) : (0, pP.jsx)(aR, {
        className: "StudioReplayPlayer",
        data: GP.value,
        labels: gP,
        options: jP,
        autoPlay: sP || wP > 0
      })
    }

    function mR(PP) {
      let {
        onPlay: JP
      } = PP;
      const {
        t: RP
      } = (0, hP.A)();
      return (0, pP.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": RP("general:play"),
        onClick: JP,
        children: (0, pP.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, pP.jsx)(WP.b, {
            name: "play"
          })
        })
      })
    }
    const OR = mP.J.replay,
      rR = mP.J.filters,
      XR = mP.J.endedAt,
      oR = {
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
      NR = {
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

    function cR(PP) {
      let {
        item: JP,
        selected: RP,
        onSelect: AP
      } = PP;
      const {
        t: fP
      } = (0, hP.A)(), SP = (0, mP.l)(JP);
      return (0, pP.jsxs)("button", {
        type: "button",
        className: sP()("StudioReplayListItem", {
          StudioReplayListItemSelected: RP
        }),
        onClick: AP,
        children: [(0, pP.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, pP.jsx)("span", {
            children: (0, mP.j)(JP.startedAtMs)
          }), (0, pP.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: LP(JP.inGameDurationMs)
          })]
        }), SP.length > 0 && (0, pP.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: SP.map((PP => (0, pP.jsx)("span", {
            className: sP()("StudioReplayTag", `StudioReplayTag-${PP}`),
            children: fP(NR[PP])
          }, PP)))
        })]
      })
    }

    function FR(PP) {
      let {
        gameAnalyticsId: JP,
        userContext: RP,
        availability: AP
      } = PP;
      const {
        t: fP
      } = (0, hP.A)();
      return "on" === AP ? (0, pP.jsx)(kR, {
        gameAnalyticsId: JP,
        userContext: RP
      }) : "failed" === AP ? (0, pP.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, pP.jsx)(WP.b, {
          name: "face-dizzy"
        }), fP("studio:replaysStartFailed"), (0, pP.jsx)(iP.O, {
          onClick: () => {
            TP.d.startNow()
          },
          children: fP("general:tryAgain")
        })]
      }) : (0, pP.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, pP.jsx)(YP.b, {})
      })
    }

    function kR(PP) {
      var JP, RP;
      let {
        gameAnalyticsId: fP,
        userContext: SP
      } = PP;
      const {
        t: GP
      } = (0, hP.A)(), lP = function(PP, JP) {
        const {
          t: RP
        } = (0, hP.A)(), [fP, sP] = (0, AP.useState)({
          status: "loading"
        });
        return (0, AP.useEffect)((() => {
          let AP = !1;
          return sP({
            status: "loading"
          }), YR.e.listReplays(JP, PP).then((PP => {
            AP || sP({
              status: "loaded",
              value: PP
            })
          })).catch((PP => {
            console.error("Failed to list studio replays", PP), AP || sP({
              status: "error",
              message: (0, mP.k)(PP, RP("studio:replaysLoadFailed"))
            })
          })), () => {
            AP = !0
          }
        }), [PP]), fP
      }(fP, SP), [wP, IP] = (0, aP.q)(), gP = (0, mP.D)(wP.get(rR)), jP = (0, mP.B)(wP.get(XR)), vP = wP.get(OR), yP = "loaded" === lP.status ? (0, mP.c)(lP.value.recordings, gP, jP) : [], zP = "loaded" === lP.status ? (0, mP.N)(lP.value.recordings, yP, vP) : [], xP = null !== (JP = null !== vP && void 0 !== vP ? vP : null === (RP = zP[0]) || void 0 === RP ? void 0 : RP.recordingId) && void 0 !== JP ? JP : null, [LP, HP] = (0, AP.useState)(vP), [ZP, nP] = (0, AP.useState)(!1), DP = (0, AP.useRef)(null), TP = (0, AP.useRef)(null !== vP), rP = (0, AP.useRef)(null);

      function XP(PP) {
        PP === LP && PP === xP || (rP.current = null, TP.current = !0, nP(!0), HP(PP), IP((JP => {
          (0, aP.i)(JP, OR, PP)
        }), {
          push: !0
        }))
      }

      function oP(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        xP !== LP && (rP.current = xP), IP((RP => {
          (0, aP.i)(RP, OR, xP), (0, aP.i)(RP, rR, (0, mP.i)(PP)), JP && (0, aP.i)(RP, XR, null)
        }))
      }
      if ((0, AP.useEffect)((() => {
          null !== vP && vP !== rP.current && HP(vP)
        }), [vP]), (0, AP.useEffect)((() => {
          TP.current && null !== DP.current && (TP.current = !1, DP.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [LP, lP.status]), "loading" === lP.status) return (0, pP.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, pP.jsx)(YP.b, {})
      });
      if ("error" === lP.status) return (0, pP.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, pP.jsx)(WP.b, {
          name: "face-dizzy"
        }), lP.message]
      });
      const {
        recordings: NP,
        dailyQuota: cP
      } = lP.value;
      if (0 === NP.length) return (0, pP.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, pP.jsx)(WP.b, {
          name: "video"
        }), GP(0 === cP ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const FP = mP.G.filter((PP => NP.some((JP => (0, mP.z)(JP, PP))))),
        kP = xP !== LP;
      return (0, pP.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, pP.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== jP && (0, pP.jsxs)(iP.O, {
            active: !0,
            onClick: () => {
              oP(gP, !0)
            },
            children: [GP("studio:replaysFilterEndedAt", {
              minutes: (0, OP.F)(jP.minute, jP.orLonger ? jP.minute : 1 / 0)
            }), (0, pP.jsx)(WP.b, {
              name: "xmark"
            })]
          }), FP.map((PP => (0, pP.jsx)(iP.O, {
            active: gP.includes(PP),
            onClick: () => {
              ! function(PP) {
                oP(gP.includes(PP) ? gP.filter((JP => JP !== PP)) : [...gP, PP])
              }(PP)
            },
            children: GP(oR[PP])
          }, PP))), cP > 0 && (0, pP.jsx)("span", {
            className: "StudioReplaysQuota",
            children: GP("studio:replaysQuota", {
              count: cP
            })
          })]
        }), (0, pP.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, pP.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === yP.length && (0, pP.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [GP("studio:replaysNoMatch"), (0, pP.jsx)(iP.O, {
                onClick: () => {
                  oP([], !0)
                },
                children: GP("studio:replaysClearFilters")
              })]
            }), zP.map((PP => (0, pP.jsx)(cR, {
              item: PP,
              selected: PP.recordingId === xP,
              onSelect: () => {
                XP(PP.recordingId)
              }
            }, PP.recordingId)))]
          }), null !== xP && (0, pP.jsxs)("div", {
            ref: DP,
            className: sP()("StudioReplayViewer", {
              StudioReplayViewerWaiting: kP
            }),
            children: [!kP && (0, pP.jsx)(WR, {
              gameAnalyticsId: fP,
              recordingId: xP,
              userContext: SP,
              autoPlay: ZP
            }, xP), kP && (0, pP.jsx)(mR, {
              onPlay: () => {
                XP(xP)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);