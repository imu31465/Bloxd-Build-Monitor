export const id = 326;
export const ids = [326];
export const modules = {
  43939: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => yI
    });
    var KF = IF(83),
      sF = IF(1294),
      AF = IF.n(sF);
    const uF = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      iF = 3e3;

    function bF(FF) {
      return FF.down && FF.inPlay && !FF.bound
    }

    function oF(FF, cF) {
      let IF = 0,
        KF = FF.length;
      for (; IF < KF;) {
        const sF = IF + KF >> 1;
        FF[sF].atMs <= cF ? IF = sF + 1 : KF = sF
      }
      return IF - 1
    }

    function rF(FF) {
      let {
        code: cF,
        unbound: IF
      } = FF;
      return `${cF}:${IF}`
    }

    function GF(FF, cF) {
      return cF[1] - FF[1] || (FF[0] < cF[0] ? -1 : 1)
    }
    const kF = {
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

    function QF(FF) {
      var cF;
      const IF = kF[FF];
      if (void 0 !== IF) return IF;
      const KF = null !== (cF = /^(?:Key|Digit)(.)$/.exec(FF)) && void 0 !== cF ? cF : /^Numpad(.+)$/.exec(FF);
      return null !== KF ? FF.startsWith("Numpad") ? `Num ${KF[1]}` : KF[1] : FF
    }
    const YF = 250,
      zF = 60;
    var BF = IF(1490);
    const JF = 6;

    function SF(FF) {
      const cF = Math.max(0, Math.floor(FF / 1e3)),
        IF = Math.floor(cF / 3600),
        KF = Math.floor(cF % 3600 / 60),
        sF = String(cF % 60).padStart(2, "0");
      return IF > 0 ? `${IF}:${String(KF).padStart(2,"0")}:${sF}` : `${KF}:${sF}`
    }

    function VF(FF, cF) {
      return getComputedStyle(FF).getPropertyValue(cF).trim()
    }

    function tF(FF, cF) {
      switch (FF.kind) {
        case "note":
          return FF.label;
        case "hidden":
          return cF.tabHidden;
        default:
          return cF[FF.kind]
      }
    }

    function RF(FF) {
      let {
        draw: cF,
        className: IF
      } = FF;
      const sF = (0, KF.useRef)(null);
      return (0, KF.useEffect)((() => {
        const FF = sF.current,
          IF = FF.getContext("2d");
        if (null === cF || null === IF) return;
        const {
          clientWidth: KF,
          clientHeight: AF
        } = FF, uF = window.devicePixelRatio;
        FF.width = Math.round(KF * uF), FF.height = Math.round(AF * uF), IF.setTransform(uF, 0, 0, uF, 0, 0), cF(IF, KF, AF, FF)
      }), [cF]), (0, BF.jsx)("canvas", {
        ref: sF,
        className: IF
      })
    }

    function pF(FF) {
      let {
        controller: cF,
        frames: IF,
        input: sF,
        markers: AF,
        inactiveRanges: uF,
        videoGaps: oF,
        labels: rF
      } = FF;
      const {
        timeline: kF
      } = cF, pF = (0, KF.useRef)(null), [fF, MF] = (0, KF.useState)(0), [eF, DF] = (0, KF.useState)(null), LF = (0, KF.useRef)(null), CF = Math.max(1, kF.durationMs);
      ! function(FF, cF, IF) {
        (0, KF.useEffect)((() => {
          let KF = 0,
            sF = NaN;
          const AF = () => {
            var uF;
            KF = requestAnimationFrame(AF);
            const iF = (null !== (uF = cF.current) && void 0 !== uF ? uF : FF.getPositionMs()) / Math.max(1, FF.timeline.durationMs) * 100;
            iF !== sF && (sF = iF, IF.current.style.setProperty("--brv-position", `${iF}%`))
          };
          return AF(), () => {
            cancelAnimationFrame(KF)
          }
        }), [FF])
      }(cF, LF, pF), (0, KF.useEffect)((() => {
        const FF = pF.current,
          cF = new ResizeObserver((() => {
            MF(FF.clientWidth)
          }));
        return cF.observe(FF), () => {
          cF.disconnect()
        }
      }), []);
      const xF = (0, KF.useMemo)((() => 0 === fF ? null : function(FF, cF, IF) {
          const KF = Math.max(1, Math.min(IF, Math.floor(cF.durationMs / YF))),
            sF = cF.durationMs / KF,
            AF = new Array(KF).fill(0);
          for (const uF of FF) cF.contains(uF.atMs) && AF[Math.min(KF - 1, Math.floor(cF.toPosition(uF.atMs) / sF))]++;
          return {
            bucketMs: sF,
            fps: AF.map((FF => 0 === FF ? null : 1e3 * FF / sF))
          }
        }(IF, kF, Math.round(fF))), [IF, kF, fF]),
        aF = cF.lowFps,
        qF = (0, KF.useMemo)((() => null === xF ? null : (FF, cF, IF, KF) => {
          ! function(FF, cF, IF, KF, sF, AF) {
            FF.clearRect(0, 0, IF, KF);
            const uF = IF / cF.fps.length;
            cF.fps.forEach(((cF, IF) => {
              if (null === cF) return;
              const iF = Math.max(1, Math.min(cF, zF) / zF * KF);
              FF.fillStyle = cF < sF ? AF.lowFps : AF.fps, FF.fillRect(IF * uF, KF - iF, Math.max(1, uF), iF)
            }))
          }(FF, xF, cF, IF, aF, {
            fps: VF(KF, "--brv-fps"),
            lowFps: VF(KF, "--brv-low-fps")
          })
        }), [xF, aF]),
        PF = (0, KF.useMemo)((() => {
          if (0 === fF || !sF.inputRecorded) return null;
          const FF = function(FF, cF, IF) {
            const KF = Math.max(1, cF.durationMs) / IF,
              sF = new Array(IF).fill(0),
              AF = new Array(IF).fill(0);
            for (const uF of FF) {
              if (!uF.down || !cF.contains(uF.atMs)) continue;
              const FF = Math.min(IF - 1, Math.floor(cF.toPosition(uF.atMs) / KF));
              sF[FF]++, bF(uF) && AF[FF]++
            }
            return {
              presses: sF,
              unbound: AF
            }
          }(sF.keys, kF, Math.max(1, Math.round(fF)));
          return (cF, IF, KF, sF) => {
            ! function(FF, cF, IF, KF, sF) {
              FF.clearRect(0, 0, IF, KF);
              const AF = IF / cF.presses.length;
              cF.presses.forEach(((IF, uF) => {
                if (0 === IF) return;
                const iF = cF.unbound[uF] > 0;
                FF.globalAlpha = iF ? 1 : Math.min(1, .35 + .15 * IF), FF.fillStyle = iF ? sF.unbound : sF.presses, FF.fillRect(uF * AF, 0, Math.max(iF ? 2 : 1, AF), KF)
              })), FF.globalAlpha = 1
            }(cF, FF, IF, KF, {
              presses: VF(sF, "--brv-key-press"),
              unbound: VF(sF, "--brv-key-unbound")
            })
          }
        }), [sF, kF, fF]),
        TF = (0, KF.useMemo)((() => function(FF) {
          const cF = [];
          for (const KF of FF) {
            var IF;
            if (!bF(KF)) continue;
            let FF = cF.at(-1);
            (void 0 === FF || KF.atMs - FF.endMs > iF) && (FF = {
              startMs: KF.atMs,
              endMs: KF.atMs,
              counts: new Map
            }, cF.push(FF)), FF.endMs = KF.atMs, FF.counts.set(KF.code, (null !== (IF = FF.counts.get(KF.code)) && void 0 !== IF ? IF : 0) + 1)
          }
          return cF.map((FF => {
            let {
              startMs: cF,
              endMs: IF,
              counts: KF
            } = FF;
            return {
              startMs: cF,
              endMs: IF,
              keys: [...KF].sort(GF)
            }
          }))
        }(sF.keys.filter((FF => kF.contains(FF.atMs))))), [sF.keys, kF]),
        dF = FF => kF.toPosition(FF) / CF * 100,
        XF = FF => dF(FF) / 100 * fF,
        yF = FF => {
          const cF = pF.current.getBoundingClientRect();
          return {
            px: FF - cF.left,
            positionMs: Math.max(0, Math.min(cF.width, FF - cF.left)) / cF.width * CF
          }
        },
        lF = null === eF || 0 === fF ? null : {
          px: eF,
          positionMs: Math.max(0, Math.min(fF, eF)) / fF * CF
        },
        HF = null === lF || null === xF ? null : function(FF, cF) {
          const IF = Math.max(0, Math.min(FF.fps.length - 1, Math.floor(cF / FF.bucketMs))),
            KF = FF.fps[IF];
          return null === KF ? null : Math.round(KF)
        }(xF, lF.positionMs),
        OF = null !== lF && oF.some((FF => lF.px >= XF(FF.startMs) && lF.px < XF(FF.endMs))),
        UF = null === lF ? void 0 : AF.find((FF => {
          var cF;
          return lF.px >= XF(FF.atMs) - JF && lF.px <= XF(null !== (cF = FF.endMs) && void 0 !== cF ? cF : FF.atMs) + JF
        })),
        hF = null === lF ? void 0 : TF.find((FF => lF.px >= XF(FF.startMs) - JF && lF.px <= XF(FF.endMs) + JF));
      return (0, BF.jsxs)("div", {
        ref: pF,
        className: sF.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: FF => {
          FF.currentTarget.setPointerCapture(FF.pointerId);
          const cF = yF(FF.clientX);
          DF(cF.px), LF.current = cF.positionMs
        },
        onPointerMove: FF => {
          const cF = yF(FF.clientX);
          DF(cF.px), null !== LF.current && (LF.current = cF.positionMs)
        },
        onPointerUp: FF => {
          null !== LF.current && (cF.seekToPosition(yF(FF.clientX).positionMs), LF.current = null)
        },
        onPointerCancel: () => {
          LF.current = null, DF(null)
        },
        onPointerLeave: () => {
          DF(null)
        },
        children: [(0, BF.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, BF.jsx)(RF, {
            draw: qF,
            className: "brv-seekbar-canvas"
          }), uF.map((FF => {
            const cF = dF(FF.startMs);
            return (0, BF.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${cF}%`,
                width: dF(FF.endMs) - cF + "%"
              }
            }, FF.startMs)
          })), oF.map((FF => {
            const cF = dF(FF.startMs);
            return (0, BF.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${cF}%`,
                width: dF(FF.endMs) - cF + "%"
              }
            }, FF.startMs)
          })), (0, BF.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== lF && (0, BF.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: lF.px
            }
          })]
        }), sF.inputRecorded && (0, BF.jsx)(RF, {
          draw: PF,
          className: "brv-seekbar-input"
        }), (0, BF.jsx)("div", {
          className: "brv-seekbar-markers",
          children: AF.map(((FF, cF) => {
            var IF;
            const KF = dF(FF.atMs),
              sF = void 0 !== FF.endMs;
            return (0, BF.jsx)("div", {
              className: `brv-marker brv-marker-${FF.kind}${sF?" brv-marker-range":""}`,
              style: {
                left: `${KF}%`,
                width: sF ? dF(null !== (IF = FF.endMs) && void 0 !== IF ? IF : FF.atMs) - KF + "%" : void 0
              }
            }, cF)
          }))
        }), (0, BF.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== lF && (0, BF.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: lF.px
          },
          children: [SF(lF.positionMs), null !== HF && ` \xb7 ${rF.fps(HF)}`, void 0 !== UF && ` \xb7 ${tF(UF,rF)}`, OF && ` \xb7 ${rF.videoGap}`, void 0 !== hF && ` \xb7 ${rF.unboundKeys((mF=hF.keys,mF.map((FF=>{let[cF,IF]=FF;return IF>1?`${QF(cF)} \xd7${IF}`:QF(cF)})).join(", ")))}`]
        })]
      });
      var mF
    }
    var fF = IF(6042),
      MF = IF(1393),
      eF = IF(5886),
      DF = IF(1722),
      LF = IF(1714),
      CF = IF(1625),
      xF = IF(8324),
      aF = IF(6792),
      qF = IF(6784);
    const PF = [.5, 1, 2, 4, 8, 16];
    var TF = IF(43945);

    function dF(FF) {
      const cF = FF.filter((FF => FF.endMs > FF.startMs)).sort(((FF, cF) => FF.startMs - cF.startMs)),
        IF = [];
      for (const KF of cF) {
        const FF = IF.at(-1);
        void 0 !== FF && KF.startMs <= FF.endMs ? FF.endMs = Math.max(FF.endMs, KF.endMs) : IF.push({
          ...KF
        })
      }
      return IF
    }
    class XF {
      constructor(FF) {
        this.xB = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.xB = dF(FF), this.positionStarts = [];
        let cF = 0;
        for (const IF of this.xB) this.positionStarts.push(cF), cF += IF.endMs - IF.startMs;
        this.durationMs = cF
      }
      get startMs() {
        var FF, cF;
        return null !== (FF = null === (cF = this.xB[0]) || void 0 === cF ? void 0 : cF.startMs) && void 0 !== FF ? FF : 0
      }
      get endMs() {
        var FF, cF;
        return null !== (FF = null === (cF = this.xB.at(-1)) || void 0 === cF ? void 0 : cF.endMs) && void 0 !== FF ? FF : 0
      }
      toPosition(FF) {
        for (let cF = 0; cF < this.xB.length; cF++) {
          const IF = this.xB[cF];
          if (FF < IF.endMs) return this.positionStarts[cF] + Math.max(0, FF - IF.startMs)
        }
        return this.durationMs
      }
      toTime(FF) {
        const cF = Math.max(0, Math.min(this.durationMs, FF));
        for (let IF = this.xB.length - 1; IF >= 0; IF--)
          if (cF >= this.positionStarts[IF]) return this.xB[IF].startMs + (cF - this.positionStarts[IF]);
        return this.startMs
      }
      contains(FF) {
        return this.xB.some((cF => FF >= cF.startMs && FF < cF.endMs))
      }
      nextPlayableTime(FF) {
        for (const cF of this.xB) {
          if (FF < cF.startMs) return cF.startMs;
          if (FF < cF.endMs) return FF
        }
        return null
      }
    }

    function yF(FF) {
      return [...FF].sort(((FF, cF) => FF.startMs - cF.startMs))
    }

    function lF(FF, cF) {
      let IF = 1 / 0,
        KF = -1 / 0;
      const sF = FF => {
        IF = Math.min(IF, FF), KF = Math.max(KF, FF)
      };
      for (const AF of [...FF.videoSegments, ...FF.telemetryChunks]) sF(AF.startMs), sF(AF.endMs);
      for (const AF of FF.domEvents) sF(cF.toEpoch(AF.timestamp));
      return IF < KF ? {
        startMs: IF,
        endMs: KF
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class HF {
      constructor(FF, cF) {
        this.wallNowMs = cF, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = FF, this.anchorWallMs = cF()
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
      timeAtWall(FF) {
        return this.playingState ? this.anchorTimeMs + (FF - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(FF) {
        this.anchorTimeMs = FF, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(FF) {
        this.reanchor(), this.speedState = FF
      }
      reanchor() {
        const FF = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(FF), this.anchorWallMs = FF
      }
    }
    const OF = "bloxd-clock";
    class UF {
      constructor(FF) {
        this.samples = void 0, this.samples = [];
        for (const IF of FF) {
          var cF;
          const FF = IF.data;
          IF.type === TF.d.Custom && (null === FF || void 0 === FF ? void 0 : FF.tag) === OF && "number" === typeof(null === (cF = FF.payload) || void 0 === cF ? void 0 : cF.epochMs) && this.samples.push({
            domMs: IF.timestamp,
            offsetMs: FF.payload.epochMs - IF.timestamp
          })
        }
        this.samples.sort(((FF, cF) => FF.domMs - cF.domMs))
      }
      toEpoch(FF) {
        return FF + this.offsetAtDom(FF)
      }
      toDom(FF) {
        return FF - this.offsetAtDom(FF)
      }
      offsetAtDom(FF) {
        var cF, IF;
        let KF = 0,
          sF = this.samples.length - 1;
        for (; KF < sF;) {
          const cF = Math.ceil((KF + sF) / 2);
          this.samples[cF].domMs <= FF ? KF = cF : sF = cF - 1
        }
        return null !== (cF = null === (IF = this.samples[KF]) || void 0 === IF ? void 0 : IF.offsetMs) && void 0 !== cF ? cF : 0
      }
    }
    const hF = new Set([TF.e.MouseMove, TF.e.MouseInteraction, TF.e.Scroll, TF.e.Input, TF.e.TouchMove, TF.e.Drag]),
      mF = "bloxd-active",
      nF = "player_death",
      ZF = "error",
      jF = {
        $exception: "error",
        [ZF]: "error",
        death: "death",
        [nF]: "death"
      };

    function NF(FF, cF, IF) {
      return function(FF, cF) {
        const IF = [];
        for (const KF of FF) {
          let FF = KF.startMs;
          for (const sF of cF) sF.endMs <= FF || sF.startMs >= KF.endMs || (sF.startMs > FF && IF.push({
            startMs: FF,
            endMs: sF.startMs
          }), FF = Math.max(FF, sF.endMs));
          FF < KF.endMs && IF.push({
            startMs: FF,
            endMs: KF.endMs
          })
        }
        return IF
      }(function(FF) {
        const cF = [];
        for (const IF of FF) {
          const FF = cF.at(-1);
          void 0 !== FF && IF.atMs - FF.endMs <= 5e3 ? FF.endMs = IF.atMs : cF.push({
            startMs: IF.atMs,
            endMs: IF.atMs
          })
        }
        return cF
      }(FF), dF([...cF, ...IF])).filter((FF => FF.endMs - FF.startMs >= 1e3))
    }

    function wF(FF) {
      var cF, IF, KF;
      return FF.type === TF.d.IncrementalSnapshot ? hF.has(null !== (IF = null === (KF = FF.data) || void 0 === KF ? void 0 : KF.source) && void 0 !== IF ? IF : -1) : FF.type === TF.d.Custom && (null === (cF = FF.data) || void 0 === cF ? void 0 : cF.tag) === mF
    }
    const EF = {
        [TF.f.MouseDown]: "mouse",
        [TF.f.TouchStart]: "touch"
      },
      gF = {
        [TF.f.MouseUp]: "mouse",
        [TF.f.TouchEnd]: "touch",
        [TF.f.TouchCancel]: "touch"
      };

    function WF(FF) {
      var cF, IF;
      const KF = FF.data;
      if (FF.type !== TF.d.IncrementalSnapshot || (null === KF || void 0 === KF ? void 0 : KF.source) !== TF.e.MouseInteraction) return null;
      const sF = EF[null !== (cF = KF.type) && void 0 !== cF ? cF : -1],
        AF = null !== sF && void 0 !== sF ? sF : gF[null !== (IF = KF.type) && void 0 !== IF ? IF : -1];
      return void 0 === AF ? null : {
        kind: 1 === KF.pointerType ? "touch" : AF,
        change: void 0 === sF ? -1 : 1
      }
    }

    function vF(FF) {
      var cF;
      return FF.type === TF.d.IncrementalSnapshot && (null === (cF = FF.data) || void 0 === cF ? void 0 : cF.source) === TF.e.Scroll
    }

    function Fc(FF, cF, IF) {
      const KF = [],
        sF = {},
        AF = (FF, cF) => {
          const IF = sF[FF];
          void 0 !== IF && (KF.push({
            startMs: IF.sinceMs,
            endMs: Math.min(cF, IF.sinceMs + 6e4)
          }), delete sF[FF])
        };
      let uF = 0;
      const iF = FF => {
        for (; uF < IF.length && IF[uF].startMs <= FF; uF++) AF("mouse", IF[uF].startMs), AF("touch", IF[uF].startMs)
      };
      for (const bF of FF) {
        const FF = cF.toEpoch(bF.timestamp);
        iF(FF);
        for (const cF of ["mouse", "touch"]) void 0 !== sF[cF] && FF - sF[cF].sinceMs > 6e4 && AF(cF, FF);
        if (vF(bF)) AF("touch", FF);
        else {
          const cF = WF(bF),
            IF = null === cF ? void 0 : sF[cF.kind];
          1 === (null === cF || void 0 === cF ? void 0 : cF.change) && void 0 === IF ? sF[cF.kind] = {
            count: 1,
            sinceMs: FF
          } : null !== cF && void 0 !== IF && (IF.count += cF.change, 0 === IF.count && AF(cF.kind, FF))
        }
        wF(bF) && KF.push({
          startMs: FF,
          endMs: FF
        })
      }
      return iF(1 / 0), AF("mouse", 1 / 0), AF("touch", 1 / 0), KF.sort(((FF, cF) => FF.startMs - cF.startMs))
    }

    function cc(FF, cF) {
      const IF = [];
      for (const uF of FF)
        if (uF.type === TF.d.Custom) {
          var KF;
          const FF = null === (KF = uF.data) || void 0 === KF ? void 0 : KF.tag,
            sF = void 0 === FF ? void 0 : jF[FF];
          void 0 !== sF && IF.push({
            kind: sF,
            atMs: cF.toEpoch(uF.timestamp)
          })
        } else if (uF.type === TF.d.Plugin) {
        var sF, AF;
        const FF = uF.data;
        "rrweb/console@1" !== (null === FF || void 0 === FF ? void 0 : FF.plugin) || "error" !== (null === (sF = FF.payload) || void 0 === sF ? void 0 : sF.level) && "assert" !== (null === (AF = FF.payload) || void 0 === AF ? void 0 : AF.level) || IF.push({
          kind: "error",
          atMs: cF.toEpoch(uF.timestamp)
        })
      }
      return IF
    }
    const Ic = 3e6;
    class Kc {
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ic;
        this.fetchUrls = FF, this.onUrls = cF, this.wallNowMs = IF, this.refreshableAfterMs = KF, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = IF()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const FF = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        FF > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), FF) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(FF) {
        this.inFlight = !0;
        const cF = this.wallNowMs();
        this.lastRefreshWallMs = cF;
        let IF = !1;
        FF().then((FF => {
          this.destroyed || (this.urlsFetchedAtWallMs = cF, this.onUrls(FF))
        })).catch((FF => {
          console.error("Failed to refresh the replay's URLs.", FF), IF = !0
        })).finally((() => {
          this.inFlight = !1, IF && this.request()
        }))
      }
    }
    class sc {
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ic;
        this.source = FF, this.description = cF, this.wallNowMs = IF, this.refreshableAfterMs = KF, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(FF) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const cF = this.wallNowMs();
        for (const IF of FF) this.entries.set(IF.sequence, {
          urls: IF,
          fetchedAtWallMs: cF
        })
      }
      get(FF) {
        const cF = this.getFresh(FF);
        return null !== cF ? cF : null === this.source || this.unavailable.has(FF) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(FF) {
        return null === this.getFresh(FF) && !this.unavailable.has(FF)
      }
      request(FF) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const cF = FF.filter((FF => this.needs(FF)));
        cF.length > 0 && this.fetch(this.source, cF.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(FF) {
        const cF = this.entries.get(FF);
        return void 0 === cF ? null : null === this.source || this.wallNowMs() - cF.fetchedAtWallMs < this.refreshableAfterMs ? cF.urls : null
      }
      fetch(FF, cF) {
        this.inFlight = !0;
        const IF = this.wallNowMs();
        FF.load(cF).then((FF => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const KF = new Set;
          for (const cF of FF) this.entries.set(cF.sequence, {
            urls: cF,
            fetchedAtWallMs: IF
          }), KF.add(cF.sequence);
          for (const IF of cF) KF.has(IF) || (console.warn(`Replay sequence ${IF} has no ${this.description}.`), this.unavailable.add(IF))
        })).catch((FF => {
          console.error(`Failed to fetch the replay's ${this.description}.`, FF), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class Ac {
      constructor(FF, cF, IF, KF) {
        let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          uF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Ic;
        this.load = cF, this.onLoaded = IF, this.onFailed = KF, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = uc([]), this.hidden = [], this.destroyed = !1, this.chunks = [...FF].sort(((FF, cF) => FF.startMs - cF.startMs)).map((FF => ({
          chunk: FF,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new sc(sF, "telemetry URLs", AF, uF), this.urls.reset(oc(FF))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((FF => "loaded" === FF.status)).length
      }
      update(FF, cF, IF) {
        if (null === this.load || this.destroyed) return;
        const KF = cF.toPosition(FF),
          sF = cF.toTime(KF - 1e4),
          AF = cF.toTime(KF + 6e4 * Math.max(1, IF)),
          uF = cF.toTime(KF + 12e4 * Math.max(1, IF)),
          iF = this.chunks.filter((FF => "idle" === FF.status && FF.chunk.endMs >= sF && FF.chunk.startMs <= uF)).sort(((cF, IF) => rc(FF, cF.chunk) - rc(FF, IF.chunk)));
        this.urls.request(iF.flatMap((FF => {
          var cF;
          let {
            chunk: IF
          } = FF;
          return null !== (cF = IF.sequence) && void 0 !== cF ? cF : []
        })));
        for (const bF of iF) {
          if (this.loading >= 3) return;
          const FF = bF.chunk.startMs <= AF ? this.getUrl(bF.chunk) : null;
          null !== FF && this.startLoad(bF, FF, this.load)
        }
      }
      replaceUrls(FF) {
        this.urls.reset(oc(FF));
        for (const cF of this.chunks) {
          const IF = FF.find((FF => FF.startMs === cF.chunk.startMs && FF.endMs === cF.chunk.endMs));
          void 0 !== IF && (cF.chunk = IF, "failed" === cF.status && (cF.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(FF) {
        var cF;
        if (void 0 === FF.sequence) return null !== (cF = FF.url) && void 0 !== cF ? cF : null;
        const IF = this.urls.get(FF.sequence);
        return "string" === typeof IF ? null : IF.url
      }
      startLoad(FF, cF, IF) {
        FF.status = "loading", FF.attempts++, this.loading++, IF(cF).then((cF => {
          this.destroyed || (FF.status = "loaded", FF.telemetry = cF, this.merge(), this.onLoaded())
        })).catch((cF => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${FF.chunk.startMs}-${FF.chunk.endMs}.`, cF), FF.status = FF.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const FF = function(FF) {
          const cF = [];
          let IF = !1;
          for (const KF of FF) {
            const FF = cF.at(-1);
            if (null === KF.telemetry) {
              IF = !1;
              continue
            }
            const sF = ic(KF.telemetry, KF.chunk);
            void 0 !== FF && IF && KF.chunk.startMs <= FF.endMs + 1e3 ? (FF.telemetry.push(sF), FF.endMs = KF.chunk.endMs) : (cF.push({
              telemetry: [sF],
              endMs: KF.chunk.endMs
            }), IF = !0)
          }
          return cF.map((FF => ({
            telemetry: bc(uc(FF.telemetry), FF.endMs),
            endMs: FF.endMs
          })))
        }(this.chunks);
        this.merged = uc(FF.map((FF => FF.telemetry))), this.hidden = FF.flatMap((FF => function(FF, cF) {
          const IF = [];
          let KF = null;
          for (const {
              atMs: sF,
              event: AF
            }
            of FF.events) "hidden" === AF && null === KF ? KF = sF : "visible" === AF && null !== KF && (IF.push({
            startMs: KF,
            endMs: sF
          }), KF = null);
          return null !== KF && IF.push({
            startMs: KF,
            endMs: cF
          }), dF(IF)
        }(FF.telemetry, FF.endMs)))
      }
    }

    function uc(FF) {
      return {
        inputRecorded: FF.some((FF => FF.keys.length > 0)),
        frames: FF.flatMap((FF => FF.frames)),
        states: FF.flatMap((FF => FF.states)),
        events: FF.flatMap((FF => FF.events)),
        actions: FF.flatMap((FF => FF.actions)),
        keys: FF.flatMap((FF => FF.keys))
      }
    }

    function ic(FF, cF) {
      const {
        actions: IF
      } = FF;
      return !FF.inputRecorded || IF.length > 0 && IF[0].atMs <= cF.startMs + 1 ? FF : {
        ...FF,
        actions: [{
          atMs: cF.startMs,
          bits: 0
        }, ...IF]
      }
    }

    function bc(FF, cF) {
      const IF = FF.actions.at(-1);
      return void 0 === IF || 0 === IF.bits ? FF : {
        ...FF,
        actions: [...FF.actions, {
          atMs: cF,
          bits: 0
        }]
      }
    }

    function oc(FF) {
      return FF.flatMap((FF => {
        let {
          sequence: cF,
          url: IF
        } = FF;
        return void 0 === cF || void 0 === IF ? [] : [{
          sequence: cF,
          url: IF
        }]
      }))
    }

    function rc(FF, cF) {
      return FF < cF.startMs ? cF.startMs - FF : FF > cF.endMs ? 2 * (FF - cF.endMs) : 0
    }
    class Gc {
      constructor(FF, cF, IF, KF) {
        this.data = FF, this.domClock = cF, this.timeline = IF, this.options = KF, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new Ac(FF.telemetryChunks, KF.loadTelemetryChunk, (() => {
          this.rebuild()
        }), KF.onTelemetryFailed, KF.telemetryUrls), this.rebuild()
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
      update(FF, cF) {
        this.telemetry.update(FF, this.timeline, cF)
      }
      replaceTelemetryUrls(FF) {
        this.telemetry.replaceUrls(FF)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(FF) {
        return this.telemetry.hiddenRanges.some(kc(FF))
      }
      isVideoGapAt(FF) {
        return this.videoGapRanges.some(kc(FF))
      }
      rebuild() {
        const FF = this.telemetry.telemetry,
          cF = this.telemetry.hiddenRanges;
        var IF, KF;
        this.videoGapRanges = NF(FF.frames, this.data.videoSegments, cF), null !== this.activity && (IF = this.activity.hidden, KF = cF, IF.length === KF.length && IF.every(((FF, cF) => FF.startMs === KF[cF].startMs && FF.endMs === KF[cF].endMs))) || (this.activity = {
          hidden: cF,
          xB: Fc(this.data.domEvents, this.domClock, cF)
        }), this.inactiveRangeList = function(FF, cF, IF, KF) {
          const sF = [...cF];
          if (FF.length > 0) {
            let cF = IF.startMs;
            for (const AF of [...FF, {
                startMs: IF.endMs,
                endMs: IF.endMs
              }]) {
              const FF = AF.startMs - 1e3;
              FF - cF >= KF && sF.push({
                startMs: cF,
                endMs: FF
              }), cF = Math.max(cF, AF.endMs)
            }
          }
          return dF(sF).filter((FF => FF.endMs - FF.startMs >= KF))
        }(this.activity.xB, cF, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(FF) {
          const {
            timeline: cF
          } = FF;
          return [...cc(FF.domEvents, FF.domClock), ...FF.telemetry.events.filter((FF => {
            let {
              event: cF
            } = FF;
            return "contextLost" === cF
          })).map((FF => {
            let {
              atMs: cF
            } = FF;
            return {
              kind: "graphicsCrash",
              atMs: cF
            }
          })), ...FF.hidden.map((FF => ({
            kind: "hidden",
            atMs: FF.startMs,
            endMs: FF.endMs
          }))), ...FF.extraMarkers].filter((FF => FF.atMs >= cF.startMs && FF.atMs <= cF.endMs && (cF.contains(FF.atMs) || cF.contains(FF.atMs - 1)))).sort(((FF, cF) => FF.atMs - cF.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: FF,
          extraMarkers: this.data.markers,
          hidden: cF,
          timeline: this.timeline
        })
      }
    }

    function kc(FF) {
      return cF => FF >= cF.startMs && FF < cF.endMs
    }
    class Qc {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (FF, cF, IF) => {
            let {
              replayer: KF
            } = IF;
            this.record(FF), cF && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(KF)
            })))
          }
        }
      }
      settle(FF) {
        const cF = FF.iframe.contentDocument;
        if (null === cF || void 0 === cF || !cF.documentElement.classList.contains("rrweb-paused")) return;
        const IF = FF.getMetaData().startTime + FF.getCurrentTime();
        ! function(FF, cF, IF, KF) {
          for (const sF of FF) {
            const FF = sF.effect,
              AF = IF.get(cF.getId(FF.target)),
              uF = void 0 === AF ? 1 / 0 : KF - AF,
              iF = Math.min(Math.max(uF, Number(sF.currentTime)), Number(FF.getComputedTiming().endTime));
            Number.isFinite(iF) && (sF.currentTime = iF)
          }
        }(cF.getAnimations(), FF.getMirror(), this.addedAt, IF)
      }
      record(FF) {
        if (FF.type === TF.d.FullSnapshot) this.addedAt.clear();
        else if (FF.type === TF.d.IncrementalSnapshot && FF.data.source === TF.e.Mutation) {
          for (const {
              id: cF
            }
            of FF.data.removes) this.addedAt.delete(cF);
          for (const {
              node: cF
            }
            of FF.data.adds) this.addedAt.set(cF.id, FF.timestamp)
        }
      }
    }
    const Yc = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      zc = new Set(["srcset", "imagesrcset"]),
      Bc = new Set(["to", "from", "by", "values"]),
      Jc = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      Sc = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      Vc = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      tc = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      Rc = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      pc = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      fc = /^data:image\/(?!svg)/i,
      Mc = "about:invalid";

    function ec(FF, cF) {
      let {
        hosts: IF
      } = cF, KF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const sF = FF.trim();
      if (/[\\\u0000-\u001f]/.test(sF)) return !1;
      if (!pc.test(sF)) return !0;
      let AF;
      try {
        AF = new URL(sF.startsWith("//") ? `https:${sF}` : sF)
      } catch {
        return !1
      }
      return "data:" === AF.protocol ? KF ? "text/css" !== sF.slice(5).split(/[,;]/)[0].trim().toLowerCase() : fc.test(sF) : "blob:" === AF.protocol || ("http:" === AF.protocol || "https:" === AF.protocol) && IF.some((FF => AF.hostname === FF || AF.hostname.endsWith(`.${FF}`)))
    }

    function Dc(FF, cF) {
      return FF.replace(Sc, (function(FF) {
        for (var IF = arguments.length, KF = new Array(IF > 1 ? IF - 1 : 0), sF = 1; sF < IF; sF++) KF[sF - 1] = arguments[sF];
        if (ec(KF.slice(0, 7).find((FF => "string" === typeof FF)), cF, !0)) return FF;
        const AF = FF.slice(0, 4).toLowerCase();
        return "url(" === AF ? `url("${Mc}")` : "@imp" === AF ? `@import "${Mc}"` : `"${Mc}"`
      }))
    }

    function Lc(FF) {
      return Rc.test(FF.replace(Sc, '""'))
    }

    function Cc(FF) {
      let cF = "between";
      for (let IF = 0; IF < FF.length; IF++) {
        const KF = FF[IF];
        if ("/" === KF && "*" === FF[IF + 1]) {
          if (IF = FF.indexOf("*/", IF + 2), -1 === IF) return "open";
          IF++, cF = "between"
        } else if ('"' === KF || "'" === KF) {
          for (IF++; IF < FF.length && FF[IF] !== KF && !/[\n\r\f]/.test(FF[IF]); IF++) "\\" === FF[IF] && IF++;
          if (IF >= FF.length) return "open";
          cF = "token"
        } else "\\" === KF ? (IF++, cF = "token") : ";" === KF || "{" === KF || "}" === KF ? cF = "between" : /\s/.test(KF) || (cF = "token")
      }
      return cF
    }

    function xc(FF, cF) {
      const IF = Dc(FF, cF);
      if (Lc(IF) || "open" === Cc(IF)) return "";
      if (!IF.includes("\\")) return IF;
      const KF = function(FF) {
        return FF.replace(tc, ((FF, cF, IF) => void 0 !== cF ? String.fromCodePoint(Math.min(parseInt(cF, 16), 1114111)) : null !== IF && void 0 !== IF ? IF : ""))
      }(IF);
      return Dc(KF, cF) !== KF || Lc(KF) ? "" : IF
    }

    function ac(FF, cF) {
      const IF = Vc.test(FF) ? xc(FF, cF) : FF;
      return IF.split("/* rr_split */").every((FF => "between" === Cc(FF))) ? IF : ""
    }

    function qc(FF, cF, IF) {
      if ("string" === typeof cF) {
        const KF = FF.toLowerCase();
        if (Jc.has(KF)) return null;
        if (zc.has(KF)) return function(FF, cF) {
          return FF.split(",").every((FF => {
            const IF = FF.trim().split(/\s+/)[0];
            return void 0 === IF || "" === IF || ec(IF, cF)
          }))
        }(cF, IF) ? cF : null;
        if (Bc.has(KF)) {
          return cF.split(";").every((FF => ec(FF, IF))) ? qc("", cF, IF) : null
        }
        return Yc.has(KF) ? ec(cF, IF) ? cF : null : "_csstext" === KF ? ac(cF, IF) : Vc.test(cF) ? xc(cF, IF) : cF
      }
      if (Array.isArray(cF)) return cF.map((FF => qc("", FF, IF)));
      if (null !== cF && "object" === typeof cF) {
        const KF = "style" === FF.toLowerCase(),
          sF = {};
        for (const [FF, uF] of Object.entries(cF)) sF[FF] = qc(KF ? "" : FF, uF, IF);
        const {
          id: AF
        } = sF;
        if ("number" === typeof AF && IF.styleTextIds.has(AF))
          for (const FF of ["textContent", "value"]) {
            const cF = sF[FF];
            "string" === typeof cF && (sF[FF] = ac(cF, IF))
          }
        return sF
      }
      return cF
    }

    function Pc(FF, cF) {
      const IF = (FF, KF) => {
        if (null === FF || "object" !== typeof FF) return;
        const sF = FF;
        if (cF(sF, KF), Array.isArray(sF.childNodes))
          for (const cF of sF.childNodes) IF(cF, sF.id)
      };
      for (const KF of FF) {
        const FF = KF.data;
        if (KF.type === TF.d.FullSnapshot) IF(null === FF || void 0 === FF ? void 0 : FF.node, null);
        else if (KF.type === TF.d.IncrementalSnapshot && Array.isArray(null === FF || void 0 === FF ? void 0 : FF.adds))
          for (const cF of FF.adds) IF(null === cF || void 0 === cF ? void 0 : cF.node, null === cF || void 0 === cF ? void 0 : cF.parentId)
      }
    }

    function Tc(FF) {
      const cF = new Set,
        IF = [];
      Pc(FF, ((FF, KF) => {
        let {
          id: sF,
          tagName: AF
        } = FF;
        "number" === typeof sF && ("string" === typeof AF && "style" === AF.toLowerCase() && cF.add(sF), IF.push({
          id: sF,
          parentId: KF
        }))
      }));
      const KF = new Set;
      for (const {
          id: sF,
          parentId: AF
        }
        of IF) "number" === typeof AF && cF.has(AF) && KF.add(sF);
      return KF
    }
    const dc = {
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
      Xc = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      yc = "(min-width: 0px)",
      lc = "(not (min-width: 0px))",
      Hc = /@media\b[^{;]*/gi,
      Oc = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      Uc = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      hc = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function mc(FF) {
      const cF = FF.attributes,
        IF = null === cF || void 0 === cF ? void 0 : cF.rel,
        KF = null === cF || void 0 === cF ? void 0 : cF.href;
      return "link" === FF.tagName && "string" === typeof IF && IF.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof KF ? KF : null
    }

    function nc(FF) {
      const cF = new Map;
      Pc(FF, (FF => {
        const IF = mc(FF);
        null !== IF && cF.set(FF.id, IF)
      }));
      const IF = new Map;
      for (const sF of FF) {
        const FF = sF.data;
        if (sF.type === TF.d.IncrementalSnapshot && (null === FF || void 0 === FF ? void 0 : FF.source) === TF.e.Mutation)
          for (const sF of null !== (KF = FF.attributes) && void 0 !== KF ? KF : []) {
            var KF;
            const FF = sF.attributes._cssText,
              AF = cF.get(sF.id);
            "string" !== typeof FF || void 0 === AF || IF.has(AF) || IF.set(AF, FF)
          }
      }
      return IF
    }

    function Zc(FF, cF, IF) {
      var KF;
      if ("string" === typeof FF) {
        if (!cF) return FF;
        const KF = function(FF) {
          return FF.replace(Uc, "$1-webkit-mask-clip: $3; $2")
        }(FF);
        return null === IF.pointer ? KF : function(FF, cF) {
          return FF.replace(Hc, (FF => FF.replace(Oc, ((FF, IF, KF) => {
            const sF = IF.toLowerCase(),
              AF = dc[cF][sF];
            if (void 0 === KF) return "none" === AF ? lc : yc;
            const uF = KF.toLowerCase();
            return Xc[sF].includes(uF) ? uF === AF ? yc : lc : FF
          }))))
        }(KF, IF.pointer)
      }
      if (Array.isArray(FF)) {
        let cF = !1;
        const KF = FF.map((FF => {
          const KF = Zc(FF, !1, IF);
          return cF ||= KF !== FF, KF
        }));
        return cF ? KF : FF
      }
      if (null === FF || "object" !== typeof FF) return FF;
      const sF = function(FF, cF) {
          const IF = FF.attributes,
            KF = mc(FF),
            sF = null !== KF && void 0 === (null === IF || void 0 === IF ? void 0 : IF._cssText) ? cF.sheets.get(KF) : void 0;
          return void 0 === sF ? FF : {
            ...FF,
            attributes: {
              ...IF,
              _cssText: sF
            }
          }
        }(FF, IF),
        {
          id: AF
        } = sF,
        uF = "number" === typeof AF && IF.styleTextIds.has(AF);
      let iF = null;
      for (const [bF, oF] of Object.entries(sF)) {
        const FF = Zc(oF, hc.has(bF) || uF && ("textContent" === bF || "value" === bF), IF);
        FF !== oF && (iF ??= {
          ...sF
        }, iF[bF] = FF)
      }
      return null !== (KF = iF) && void 0 !== KF ? KF : sF
    }
    const jc = "brv-styles",
      Nc = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      wc = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${Nc.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class Ec {
      static create(FF, cF, IF, KF, sF, AF, uF, iF) {
        if (!cF.some((FF => FF.type === TF.d.FullSnapshot))) return null;
        const bF = function(FF, cF) {
          const IF = {
            sheets: nc(FF),
            styleTextIds: Tc(FF),
            pointer: cF
          };
          return FF.map((FF => {
            if (FF.type !== TF.d.FullSnapshot && FF.type !== TF.d.IncrementalSnapshot) return FF;
            const cF = Zc(FF.data, !1, IF);
            return cF === FF.data ? FF : {
              ...FF,
              data: cF
            }
          }))
        }(function(FF, cF) {
          const IF = {
            hosts: cF,
            styleTextIds: Tc(FF)
          };
          return FF.map((FF => FF.type === TF.d.Meta ? FF : {
            ...FF,
            data: qc("data", FF.data, IF)
          }))
        }(cF, AF), IF);
        return new Ec(FF, bF, KF, sF, uF, iF)
      }
      constructor(FF, cF, IF, KF, sF, AF) {
        var uF, iF, bF, oF;
        this.domClock = IF, this.canvasSelectors = KF, this.videoLayer = sF, this.replayer = void 0, this.pausedAnimations = new Qc, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (uF = null === (iF = cF[0]) || void 0 === iF ? void 0 : iF.timestamp) && void 0 !== uF ? uF : 0, this.lastDomMs = null !== (bF = null === (oF = cF.at(-1)) || void 0 === oF ? void 0 : oF.timestamp) && void 0 !== bF ? bF : 0, this.replayer = new TF.j(cF, {
          root: FF,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: Nc
        }), this.replayer.on("resize", (FF => {
          const {
            width: cF,
            height: IF
          } = FF;
          AF({
            width: cF,
            height: IF
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(FF, cF) {
        const IF = this.domOffsetAt(FF);
        cF ? this.replayer.play(IF) : this.replayer.pause(IF), this.lastDomCheckMs = performance.now()
      }
      update(FF, cF, IF) {
        IF - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = IF, this.placeVideoOverCanvas()), cF && IF - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = IF, this.checkDrift(FF))
      }
      setSpeed(FF) {
        this.replayer.setConfig({
          speed: FF
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(FF) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(FF)) - this.firstDomMs)
      }
      checkDrift(FF) {
        const cF = this.domOffsetAt(FF);
        cF >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - cF) > 400 && this.replayer.play(cF)
      }
      placeVideoOverCanvas() {
        const FF = this.replayer.iframe.contentDocument,
          cF = null === FF ? null : function(FF, cF) {
            for (const IF of cF) {
              const cF = FF.querySelector(IF);
              if (null !== cF) return cF
            }
            return null
          }(FF, this.canvasSelectors),
          IF = this.videoLayer.element;
        null !== cF ? (IF.previousSibling !== cF && cF.after(IF), IF.style.display = "", IF.style.left = `${cF.offsetLeft}px`, IF.style.top = `${cF.offsetTop}px`, IF.style.width = `${cF.offsetWidth}px`, IF.style.height = `${cF.offsetHeight}px`) : IF.style.display = "none"
      }
    }
    const gc = {
      width: 1280,
      height: 720
    };
    class Wc {
      constructor(FF, cF) {
        this.root = FF, this.onViewportChanged = cF, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", FF.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(FF)
      }
      setViewport(FF) {
        var cF;
        null === FF || FF.width <= 0 || FF.height <= 0 || FF.width === (null === (cF = this.viewport) || void 0 === cF ? void 0 : cF.width) && FF.height === this.viewport.height || (this.viewport = FF, this.element.style.width = `${FF.width}px`, this.element.style.height = `${FF.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var FF;
        const cF = null !== (FF = this.viewport) && void 0 !== FF ? FF : gc,
          IF = this.root.getBoundingClientRect(),
          KF = Math.min(IF.width / cF.width, IF.height / cF.height),
          sF = (IF.width - cF.width * KF) / 2,
          AF = (IF.height - cF.height * KF) / 2;
        this.element.style.transform = `translate(${sF}px, ${AF}px) scale(${KF})`
      }
    }
    class vc {
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ic;
        this.urls = void 0, this.urls = new sc(FF, "video URLs", cF, IF)
      }
      reset(FF) {
        this.urls.reset(FF.flatMap((FF => {
          var cF;
          return null !== (cF = function(FF) {
            return "url" in FF ? null === FF.url ? null : {
              sequence: FF.sequence,
              url: FF.url
            } : void 0 === FF.partUrls ? null : {
              sequence: FF.sequence,
              partUrls: FF.partUrls
            }
          }(FF)) && void 0 !== cF ? cF : []
        })))
      }
      get(FF) {
        return this.urls.get(FF)
      }
      update(FF, cF, IF) {
        this.urls.request(function(FF, cF, IF, KF) {
          return FF.filter((FF => FF.endMs > cF && FF.startMs < cF + IF && KF(FF.sequence))).map((FF => FF.sequence))
        }(FF, cF, 12e4 * Math.max(1, IF), (FF => this.urls.needs(FF))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function FI(FF, cF, IF) {
      const KF = [];
      let sF = FF.length,
        AF = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, FF.length)
      }, (() => (async () => {
        for (; AF < sF;) {
          const iF = AF++;
          try {
            KF[iF] = await cF(FF[iF], IF)
          } catch (uF) {
            if (IF.aborted) throw uF;
            console.warn(`Replay video part ${iF} failed to load; playing the parts before it.`, uF), sF = Math.min(sF, iF)
          }
        }
      })()))), KF.slice(0, sF)
    }

    function cI(FF) {
      const cF = [];
      let IF = 0;
      for (const rF of FF) cF.push(IF), IF += rF.byteLength;
      let KF = 0;
      const sF = IF => {
          for (; cF[KF] > IF;) KF--;
          for (; KF + 1 < cF.length && cF[KF + 1] <= IF;) KF++;
          return FF[KF][IF - cF[KF]]
        },
        AF = FF => sF(FF) * 2 ** 24 + 65536 * sF(FF + 1) + 256 * sF(FF + 2) + sF(FF + 3);
      let uF = 0,
        iF = !1,
        bF = !1,
        oF = 0;
      for (; uF + 8 <= IF;) {
        const FF = String.fromCharCode(sF(uF + 4), sF(uF + 5), sF(uF + 6), sF(uF + 7));
        let cF = AF(uF);
        if (1 === cF) {
          if (uF + 16 > IF) break;
          cF = AF(uF + 8) * 2 ** 32 + AF(uF + 12)
        } else 0 === cF && (cF = IF - uF);
        if (cF < 8 || uF + cF > IF) break;
        uF += cF, "moov" === FF ? iF = !0 : "moof" === FF ? bF = !0 : "mdat" === FF && bF ? (bF = !1, oF = uF) : !bF && oF > 0 && (oF = uF)
      }
      return iF && oF > 0 ? oF : null
    }
    async function II(FF, cF) {
      const IF = await fetch(FF, {
        signal: cF
      });
      if (!IF.ok) throw new Error(`HTTP ${IF.status}`);
      return IF.arrayBuffer()
    }
    class KI {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : II,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = FF, this.capacity = cF, this.blobs = new Map
      }
      get(FF, cF) {
        const IF = sI(FF, cF),
          KF = this.blobs.get(IF);
        return void 0 === KF ? null : (this.remember(IF, KF), KF)
      }
      async load(FF, cF, IF) {
        const KF = await FI(cF, this.fetchPart, IF),
          sF = function(FF) {
            const cF = FF.map((FF => new Uint8Array(FF))),
              IF = cI(cF);
            return null === IF ? null : new Blob(function(FF, cF) {
              const IF = [];
              let KF = cF;
              for (const sF of FF) {
                if (KF <= 0) break;
                IF.push(sF.byteLength <= KF ? sF : sF.subarray(0, KF)), KF -= sF.byteLength
              }
              return IF
            }(cF, IF), {
              type: "video/mp4"
            })
          }(KF);
        return null !== sF && KF.length === cF.length && this.remember(sI(FF, cF.length), sF), sF
      }
      remember(FF, cF) {
        this.blobs.delete(FF), this.blobs.set(FF, cF), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function sI(FF, cF) {
      return `${FF}/${cF}`
    }

    function AI(FF) {
      const cF = function(FF) {
        return FF.map(((cF, IF) => {
          const KF = FF[IF + 1];
          return void 0 === KF ? cF.endMs : Math.min(cF.endMs, KF.startMs)
        }))
      }(FF);
      return FF.map(((FF, IF) => ({
        ...FF,
        endMs: cF[IF]
      }))).filter((FF => FF.endMs > FF.startMs))
    }

    function uI(FF, cF) {
      let IF = 0,
        KF = FF.length - 1;
      for (; IF <= KF;) {
        const sF = IF + KF >> 1,
          AF = FF[sF];
        if (cF < AF.startMs) KF = sF - 1;
        else {
          if (!(cF >= AF.endMs)) return AF;
          IF = sF + 1
        }
      }
      return null
    }

    function iI(FF, cF) {
      return (cF - FF.startMs) / 1e3
    }

    function bI(FF) {
      return Math.max(.4, .1 * FF)
    }

    function oI(FF) {
      return Math.max(.0625, Math.min(16, FF))
    }
    class rI {
      constructor(FF, cF, IF, KF, sF, AF, uF) {
        this.still = cF, this.clock = IF, this.frameDurationS = KF, this.wallNowMs = sF, this.onLoadFailed = uF, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new KI, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = AI(FF), this.segmentUrls = new vc(AF), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(FF) {
        var cF, IF;
        const KF = null !== (cF = null !== (IF = uI(this.segments, FF)) && void 0 !== IF ? IF : this.segments.find((cF => cF.startMs > FF))) && void 0 !== cF ? cF : this.segments.at(-1);
        return void 0 === KF ? null : {
          width: KF.width,
          height: KF.height
        }
      }
      failedAt(FF) {
        const cF = uI(this.segments, FF);
        return null !== cF && this.failed.has(cF.sequence)
      }
      replaceSegments(FF, cF) {
        for (const IF of this.slots.values()) this.release(IF);
        this.slots.clear(), this.failed.clear(), this.segments = AI(FF), this.segmentUrls.reset(this.segments), this.still = cF
      }
      update(FF) {
        var cF, IF;
        this.segmentUrls.update(this.segments, FF, this.clock.speed);
        const KF = uI(this.segments, FF),
          sF = function(FF, cF) {
            const IF = FF.find((FF => FF.startMs > cF));
            return void 0 === IF ? null : IF.startMs - cF <= ("parts" in IF ? 15e3 : 8e3) ? IF : null
          }(this.segments, FF);
        this.evictExcept([KF, sF, null !== (cF = null === (IF = this.shown) || void 0 === IF ? void 0 : IF.segment) && void 0 !== cF ? cF : null]), null !== sF && this.getSlot(sF), this.showStill(null === KF ? function(FF, cF, IF) {
          if (null === cF) return null;
          const KF = FF.at(-1);
          return void 0 === KF ? IF >= cF.atMs - 1e4 ? cF : null : IF >= KF.endMs && Math.abs(cF.atMs - KF.endMs) <= 1e4 ? cF : null
        }(this.segments, this.still, FF) : null);
        const AF = null === KF ? null : this.getSlot(KF);
        if (null !== AF) {
          this.sync(AF, iI(AF.segment, FF)), AF.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !AF.video.seeking && this.show(AF);
          for (const FF of this.slots.values()) FF === AF || FF.video.paused || FF.video.pause()
        } else {
          null === KF && this.show(null);
          for (const FF of this.slots.values()) FF.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: FF,
          sumAbsDriftMs: cF,
          maxAbsDriftMs: IF,
          withinOneFrame: KF,
          seeks: sF
        } = this.stats;
        return {
          frames: FF,
          meanAbsDriftMs: 0 === FF ? 0 : cF / FF,
          maxAbsDriftMs: IF,
          withinOneFrame: 0 === FF ? 1 : KF / FF,
          seeks: sF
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
        for (const FF of this.slots.values()) this.release(FF);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(FF, cF) {
        const {
          video: IF
        } = FF;
        if (IF.seeking) return;
        const {
          playing: KF,
          speed: sF
        } = this.clock, AF = KF && sF < 16, uF = function(FF) {
          let {
            targetS: cF,
            currentS: IF,
            playing: KF,
            speed: sF,
            frameDurationS: AF
          } = FF;
          const uF = IF - cF;
          if (!KF) return Math.abs(uF) > AF / 2 ? {
            kind: "seek",
            mediaTimeS: cF
          } : {
            kind: "none"
          };
          if (Math.abs(uF) > bI(sF)) return {
            kind: "seek",
            mediaTimeS: cF
          };
          if (Math.abs(uF) < AF / 4) return {
            kind: "rate",
            playbackRate: oI(sF)
          };
          const iF = sF - uF / .5;
          return {
            kind: "rate",
            playbackRate: oI(Math.max(.5 * sF, Math.min(1.5 * sF, iF)))
          }
        }({
          targetS: cF,
          currentS: IF.currentTime,
          playing: AF,
          speed: sF,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === uF.kind) {
          const cF = this.seekLatencyS * sF,
            iF = KF ? AF ? Math.min(cF, bI(sF) / 2) : cF : 0;
          FF.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, AF && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), IF.currentTime = Math.max(0, uF.mediaTimeS + iF)
        } else "rate" === uF.kind && Math.abs(IF.playbackRate - uF.playbackRate) > .001 && (IF.playbackRate = uF.playbackRate);
        AF && IF.paused && IF.currentTime < IF.duration ? (IF.playbackRate = oI(sF), IF.play().catch((FF => {
          console.warn("Replay video refused to play.", FF)
        }))) : AF || IF.paused || IF.pause()
      }
      getSlot(FF) {
        const cF = this.slots.get(FF.sequence);
        if (void 0 !== cF) return cF;
        const IF = "parts" in FF ? this.blobs.get(FF.sequence, FF.parts) : null,
          KF = null === IF ? this.segmentUrls.get(FF.sequence) : null;
        if ("pending" === KF) return null;
        if ("failed" === KF) return this.failed.has(FF.sequence) || (console.error(`Replay video segment ${FF.sequence} has no URLs to load.`), this.markFailed(FF)), null;
        const sF = document.createElement("video");
        sF.className = "brv-video", sF.muted = !0, sF.playsInline = !0, sF.preload = "auto", sF.disablePictureInPicture = !0;
        const AF = {
          segment: FF,
          video: sF,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== IF ? this.playBlob(AF, IF) : null !== KF && ("url" in KF ? sF.src = KF.url : this.loadParts(AF, KF.partUrls)), sF.addEventListener("seeked", (() => {
          if (null !== AF.seekStartedWallMs) {
            const FF = (this.wallNowMs() - AF.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, FF), AF.seekStartedWallMs = null
          }
        })), sF.addEventListener("loadeddata", (() => {
          this.slots.get(FF.sequence) === AF && this.failed.delete(FF.sequence)
        })), sF.addEventListener("error", (() => {
          this.slots.get(FF.sequence) === AF && (console.error(`Replay video segment ${FF.sequence} failed to load.`, sF.error), this.markFailed(FF))
        })), this.watchFrames(AF), this.element.appendChild(sF), this.slots.set(FF.sequence, AF), AF
      }
      loadParts(FF, cF) {
        this.blobs.load(FF.segment.sequence, cF, FF.abort.signal).then((cF => {
          if (this.slots.get(FF.segment.sequence) === FF) return null === cF ? (console.error(`Replay video segment ${FF.segment.sequence} has no playable parts.`), void this.markFailed(FF.segment)) : void this.playBlob(FF, cF)
        }), (cF => {
          this.slots.get(FF.segment.sequence) === FF && (console.error(`Replay video segment ${FF.segment.sequence} failed to load.`, cF), this.markFailed(FF.segment))
        }))
      }
      playBlob(FF, cF) {
        FF.objectUrl = URL.createObjectURL(cF), FF.video.src = FF.objectUrl
      }
      markFailed(FF) {
        this.failed.add(FF.sequence), this.onLoadFailed()
      }
      showStill(FF) {
        const cF = null !== FF && FF.url !== this.failedStillUrl ? FF : null;
        null !== cF && this.stillImage.getAttribute("src") !== cF.url && (this.stillImage.src = cF.url);
        const IF = null !== cF && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        IF !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", IF), this.stillShown = IF)
      }
      show(FF) {
        var cF;
        this.shown !== FF && (null === (cF = this.shown) || void 0 === cF || cF.video.classList.remove("brv-video-shown"), null === FF || void 0 === FF || FF.video.classList.add("brv-video-shown"), this.shown = FF)
      }
      evictExcept(FF) {
        for (const [cF, IF] of this.slots) FF.includes(IF.segment) || (this.release(IF), this.slots.delete(cF))
      }
      release(FF) {
        this.shown === FF && (this.shown = null), FF.abort.abort(), FF.video.pause(), FF.video.removeAttribute("src"), FF.video.load(), FF.video.remove(), null !== FF.objectUrl && URL.revokeObjectURL(FF.objectUrl)
      }
      watchFrames(FF) {
        const {
          video: cF
        } = FF;
        if ("function" !== typeof cF.requestVideoFrameCallback) return;
        const IF = (KF, sF) => {
          if (!this.slots.has(FF.segment.sequence)) return;
          const AF = cF.ownerDocument.defaultView,
            uF = null === AF ? 0 : AF.performance.timeOrigin - performance.timeOrigin,
            iF = iI(FF.segment, this.clock.timeAtWall(sF.expectedDisplayTime + uF)),
            bF = this.lastPresented,
            oF = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== bF && bF.slot === FF && oF && this.clock.playing && sF.mediaTime > bF.mediaTimeS) {
            const FF = Math.abs(function(FF, cF, IF) {
              return IF < FF ? 1e3 * (IF - FF) : 1e3 * Math.max(0, IF - cF)
            }(bF.mediaTimeS, sF.mediaTime, bF.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += FF, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, FF), FF <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: FF,
            mediaTimeS: sF.mediaTime,
            clockMediaTimeS: iF
          }, cF.requestVideoFrameCallback(IF)
        };
        cF.requestVideoFrameCallback(IF)
      }
    }
    const GI = 1 / 30,
      kI = ["#noa-canvas", "#noa-container"];
    class QI {
      constructor(FF, cF) {
        var IF, KF, sF, AF, uF, iF, bF, oF;
        let rF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.mG = () => {
          this.frame = requestAnimationFrame(this.mG);
          const FF = performance.now();
          this.applySkips();
          const cF = this.clock.timeMs();
          this.annotations.update(cF, this.clock.speed), this.videoLayer.update(cF), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(cF)) : this.domLayer.update(cF, this.clock.playing, FF);
          const IF = this.getState();
          (null === this.lastState || function(FF, cF) {
            return Object.keys(FF).some((IF => "positionMs" === IF ? Math.floor(FF.positionMs / 1e3) !== Math.floor(cF.positionMs / 1e3) : FF[IF] !== cF[IF]))
          }(IF, this.lastState)) && this.emitState(IF)
        };
        const GF = () => performance.now();
        this.lowFps = null !== (IF = rF.lowFps) && void 0 !== IF ? IF : 25;
        const kF = new UF(cF.domEvents);
        this.timeline = new XF(cF.windows.length > 0 ? cF.windows : [lF(cF, kF)]), this.chapters = [...cF.chapters].sort(((FF, cF) => FF.startMs - cF.startMs)), this.annotations = new Gc(cF, kF, this.timeline, {
          inactivityThresholdMs: null !== (KF = rF.inactivityThresholdMs) && void 0 !== KF ? KF : 1e4,
          loadTelemetryChunk: null !== (sF = rF.loadTelemetryChunk) && void 0 !== sF ? sF : null,
          telemetryUrls: null !== (AF = rF.telemetryUrls) && void 0 !== AF ? AF : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new Kc(null !== (uF = rF.refreshUrls) && void 0 !== uF ? uF : null, (FF => {
          this.videoLayer.replaceSegments(yF(FF.videoSegments), FF.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(FF.telemetryChunks)
        })), this.clock = new HF(this.timeline.startMs, GF), this.stage = new Wc(FF, (() => {
          var FF;
          null === (FF = this.domLayer) || void 0 === FF || FF.invalidateCanvasRect()
        })), this.videoLayer = new rI(yF(cF.videoSegments), cF.still, this.clock, GI, GF, null !== (iF = rF.segmentUrls) && void 0 !== iF ? iF : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = Ec.create(this.stage.element, cF.domEvents, cF.recordedPointer, kF, null !== (bF = rF.canvasSelectors) && void 0 !== bF ? bF : kI, null !== (oF = rF.resourceHosts) && void 0 !== oF ? oF : [], this.videoLayer, (FF => {
          this.stage.setViewport(FF)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.mG()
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
      subscribe(FF) {
        return this.listeners.add(FF), FF(this.getState()), () => {
          this.listeners.delete(FF)
        }
      }
      getState() {
        const FF = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(FF),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(FF),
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
      seekToPosition(FF) {
        this.seekToTime(this.timeline.toTime(FF))
      }
      seekBy(FF) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + FF)
      }
      stepFrame(FF) {
        this.clock.pause(), this.seekBy(FF * GI * 1e3)
      }
      setSpeed(FF) {
        var cF;
        this.clock.setSpeed(FF), null === (cF = this.domLayer) || void 0 === cF || cF.setSpeed(FF), this.emit()
      }
      setSkipInactive(FF) {
        this.skipInactive = FF, this.emit()
      }
      goToChapter(FF) {
        const cF = this.clock.timeMs(),
          IF = 1 === FF ? this.chapters.find((FF => FF.startMs > cF + 500)) : this.chapters.findLast((FF => FF.startMs < cF - 2e3));
        void 0 !== IF && this.seekToTime(IF.startMs)
      }
      destroy() {
        var FF;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (FF = this.domLayer) || void 0 === FF || FF.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(FF) {
        return this.annotations.isHiddenAt(FF) ? "tabHidden" : this.videoLayer.failedAt(FF) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(FF) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var FF;
        if (!this.clock.playing) return;
        const cF = this.clock.timeMs(),
          IF = this.timeline.nextPlayableTime(cF);
        if (null === IF) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const KF = this.skipInactive ? this.annotations.inactiveRanges.find((FF => IF >= FF.startMs && IF < FF.endMs - 500)) : void 0,
          sF = null !== (FF = null === KF || void 0 === KF ? void 0 : KF.endMs) && void 0 !== FF ? FF : IF;
        sF !== cF && this.seekToTime(sF)
      }
      seekToTime(FF) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, FF))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var FF;
        null === (FF = this.domLayer) || void 0 === FF || FF.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(FF) {
        this.lastState = FF;
        for (const cF of this.listeners) cF(FF)
      }
    }
    const YI = 2500,
      zI = 5;

    function BI(FF) {
      let {
        label: cF,
        nu: IF,
        wide: KF = !1
      } = FF;
      return (0, BF.jsx)("span", {
        className: `brv-key${IF?" brv-key-held":""}${KF?" brv-key-wide":""}`,
        children: cF
      })
    }
    const JI = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function SI(FF) {
      const [cF, IF] = (0, KF.useState)({
        bits: 0,
        presses: []
      });
      return (0, KF.useEffect)((() => {
        let cF = 0,
          KF = "";
        const sF = () => {
          cF = requestAnimationFrame(sF);
          const AF = FF.timeline.toTime(FF.getPositionMs()),
            {
              actions: uF,
              keys: iF
            } = FF.input,
            kF = function(FF, cF) {
              const IF = oF(FF, cF);
              return IF < 0 ? 0 : FF[IF].bits
            }(uF, AF),
            QF = function(FF, cF, IF, KF) {
              const sF = Math.floor(cF / IF) * IF,
                AF = new Map;
              for (let uF = oF(FF, sF + IF); uF >= 0 && FF[uF].atMs >= sF; uF--) {
                const cF = FF[uF];
                if (!cF.down || !cF.inPlay || cF.atMs === sF + IF) continue;
                const KF = {
                    code: cF.code,
                    unbound: bF(cF)
                  },
                  iF = rF(KF),
                  oF = AF.get(iF);
                void 0 === oF ? AF.set(iF, {
                  key: KF,
                  presses: 1
                }) : oF.presses++
              }
              return [...AF].sort(((FF, cF) => GF([FF[0], FF[1].presses], [cF[0], cF[1].presses]))).slice(0, KF).map((FF => {
                let [, {
                  key: cF
                }] = FF;
                return cF
              }))
            }(iF, AF, YI, zI),
            YF = `${kF};${QF.map((FF=>rF(FF))).join(",")}`;
          YF !== KF && (KF = YF, IF({
            bits: kF,
            presses: QF
          }))
        };
        return sF(), () => {
          cancelAnimationFrame(cF)
        }
      }), [FF]), cF
    }

    function VI(FF) {
      let {
        controller: cF,
        labels: IF
      } = FF;
      const {
        bits: KF,
        presses: sF
      } = SI(cF), AF = FF => function(FF, cF) {
        return 0 !== (FF & 1 << uF.indexOf(cF))
      }(KF, FF);
      return (0, BF.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, BF.jsx)("div", {
          className: "brv-input-slot",
          children: sF.map((FF => {
            const cF = QF(FF.code);
            return (0, BF.jsx)("span", {
              className: FF.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: FF.unbound ? IF.unboundKey(cF) : cF
            }, rF(FF))
          }))
        }), (0, BF.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, BF.jsxs)("div", {
            className: "brv-keys",
            children: [(0, BF.jsx)("div", {
              className: "brv-keys-row",
              children: (0, BF.jsx)(BI, {
                label: "W",
                nu: AF("forward")
              })
            }), (0, BF.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, BF.jsx)(BI, {
                label: "A",
                nu: AF("left")
              }), (0, BF.jsx)(BI, {
                label: "S",
                nu: AF("backward")
              }), (0, BF.jsx)(BI, {
                label: "D",
                nu: AF("right")
              })]
            }), (0, BF.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, BF.jsx)(BI, {
                label: "Shift",
                nu: AF("sprint")
              }), (0, BF.jsx)(BI, {
                label: "Ctrl",
                nu: AF("crouch")
              }), (0, BF.jsx)(BI, {
                label: "Space",
                nu: AF("jump"),
                wide: !0
              })]
            })]
          }), (0, BF.jsx)("div", {
            className: "brv-mouse",
            children: JI.map((FF => {
              let {
                action: cF,
                className: IF
              } = FF;
              return (0, BF.jsx)("span", {
                className: `${IF}${AF(cF)?" brv-key-held":""}`
              }, cF)
            }))
          })]
        })]
      })
    }
    const tI = {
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
      fps: FF => `${FF} FPS`,
      keys: "Keys",
      unboundKey: FF => `${FF} does nothing here`,
      unboundKeys: FF => `${FF} did nothing`
    };

    function RI(FF) {
      let {
        path: cF
      } = FF;
      return (0, BF.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, BF.jsx)("path", {
          d: cF
        })
      })
    }
    const pI = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function fI(FF) {
      let {
        label: cF,
        onClick: IF,
        children: KF
      } = FF;
      return (0, BF.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: cF,
        "aria-label": cF,
        onClick: IF,
        children: KF
      })
    }

    function MI(FF) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === FF ? document.exitFullscreen() : FF.requestFullscreen()).catch((FF => {
        console.warn("Couldn't toggle fullscreen.", FF)
      }))
    }

    function eI(FF) {
      let {
        data: cF,
        className: IF,
        autoPlay: sF = !1,
        options: AF,
        labels: uF = tI,
        onController: iF
      } = FF;
      const bF = (0, KF.useRef)(null),
        oF = (0, KF.useRef)(null),
        rF = (0, KF.useRef)(AF);
      rF.current = AF;
      const GF = (0, KF.useRef)(sF);
      GF.current = sF;
      const kF = (0, KF.useRef)(iF);
      kF.current = iF;
      const [QF, YF] = (0, KF.useState)(null), [zF, JF] = (0, KF.useState)(null), [VF, tF] = (0, KF.useState)(!0), RF = () => {
        tF((FF => !FF))
      };
      (0, KF.useEffect)((() => {
        var FF;
        ! function(FF) {
          if (null !== FF.getElementById(jc)) return;
          const cF = FF.createElement("style");
          cF.id = jc, cF.textContent = wc, FF.head.appendChild(cF)
        }(document);
        const IF = new QI(bF.current, cF, rF.current),
          KF = IF.subscribe(JF);
        return YF(IF), null === (FF = kF.current) || void 0 === FF || FF.call(kF, IF), GF.current && IF.play(), oF.current.focus({
          preventScroll: !0
        }), () => {
          var FF;
          KF(), IF.destroy(), null === (FF = kF.current) || void 0 === FF || FF.call(kF, null)
        }
      }), [cF]);
      const fF = null !== QF && QF.input.inputRecorded,
        MF = null === QF || null === zF ? void 0 : QF.chapters.findLast((FF => QF.timeline.toPosition(FF.startMs) <= zF.positionMs));
      return (0, BF.jsxs)("div", {
        ref: oF,
        className: void 0 === IF ? "brv-player" : `brv-player ${IF}`,
        tabIndex: 0,
        onKeyDown: FF => {
          if (FF.target instanceof HTMLSelectElement) return;
          if (" " === FF.key && FF.target !== FF.currentTarget && FF.target instanceof HTMLButtonElement) return;
          const cF = function(FF) {
            let {
              key: cF,
              shiftKey: IF,
              ctrlKey: KF,
              metaKey: sF,
              altKey: AF
            } = FF;
            if (KF || sF || AF) return null;
            const uF = Number(cF) - 1;
            if (/^[1-9]$/.test(cF) && uF < PF.length) return {
              type: "setSpeed",
              speed: PF[uF]
            };
            switch (cF.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: IF ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: IF ? 1e3 : 5e3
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
                  type: "chapter", direction: IF ? -1 : 1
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
          }(FF);
          null !== cF && null !== QF && null !== zF && (FF.preventDefault(), function(FF, cF, IF, KF) {
            switch (cF.type) {
              case "togglePlay":
                FF.togglePlay();
                break;
              case "seekBy":
                FF.seekBy(cF.deltaMs);
                break;
              case "stepFrame":
                FF.stepFrame(cF.direction);
                break;
              case "setSpeed":
                FF.setSpeed(cF.speed);
                break;
              case "chapter":
                FF.goToChapter(cF.direction);
                break;
              case "toggleSkipInactive":
                FF.setSkipInactive(!IF.skipInactive);
                break;
              case "toggleFullscreen":
                MI(KF.root);
                break;
              case "toggleKeys":
                KF.toggleKeys()
            }
          }(QF, cF, zF, {
            root: FF.currentTarget,
            toggleKeys: RF
          }))
        },
        children: [(0, BF.jsxs)("div", {
          ref: bF,
          className: "brv-viewport",
          onClick: () => {
            null === QF || void 0 === QF || QF.togglePlay()
          },
          children: [null !== zF && null !== zF.notice && (0, BF.jsx)("div", {
            className: "brv-overlay",
            children: uF[zF.notice]
          }), null !== QF && VF && fF && (0, BF.jsx)(VI, {
            controller: QF,
            labels: uF
          })]
        }), null !== QF && null !== zF && (0, BF.jsxs)(BF.Fragment, {
          children: [(0, BF.jsx)(pF, {
            controller: QF,
            frames: QF.frames,
            input: QF.input,
            markers: QF.markers,
            inactiveRanges: QF.inactiveRanges,
            videoGaps: QF.videoGaps,
            labels: uF
          }), QF.chapters.length > 1 && (0, BF.jsx)("div", {
            className: "brv-chapters",
            children: QF.chapters.map((FF => (0, BF.jsxs)("button", {
              type: "button",
              className: FF === MF ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                QF.seekToPosition(QF.timeline.toPosition(FF.startMs))
              },
              children: [FF.label, " \xb7 ", SF(FF.endMs - FF.startMs)]
            }, FF.startMs)))
          }), (0, BF.jsxs)("div", {
            className: "brv-controls",
            children: [(0, BF.jsx)(fI, {
              label: zF.playing ? uF.pause : uF.play,
              onClick: () => {
                QF.togglePlay()
              },
              children: (0, BF.jsx)(RI, {
                path: zF.playing ? pI.pause : pI.play
              })
            }), (0, BF.jsxs)("span", {
              className: "brv-time",
              children: [SF(zF.positionMs), " / ", SF(zF.durationMs)]
            }), (0, BF.jsx)("select", {
              className: "brv-speed",
              value: zF.speed,
              title: `${uF.speed} (1-${PF.length})`,
              "aria-label": uF.speed,
              onChange: FF => {
                QF.setSpeed(Number(FF.target.value))
              },
              children: PF.map((FF => (0, BF.jsxs)("option", {
                value: FF,
                children: [FF, "x"]
              }, FF)))
            }), (0, BF.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": zF.skipInactive,
              title: `${uF.skipInactive} (S)`,
              onClick: () => {
                QF.setSkipInactive(!zF.skipInactive)
              },
              children: [(0, BF.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), uF.skipInactive]
            }), fF && (0, BF.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": VF,
              title: `${uF.keys} (I)`,
              onClick: RF,
              children: [(0, BF.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), uF.keys]
            }), document.fullscreenEnabled && (0, BF.jsx)(fI, {
              label: uF.fullscreen,
              onClick: () => {
                MI(oF.current)
              },
              children: (0, BF.jsx)(RI, {
                path: pI.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var DI = IF(6782);
    const LI = ["bloxd.io", window.location.hostname];

    function CI(FF) {
      let {
        gameAnalyticsId: cF,
        recordingId: IF,
        userContext: sF,
        autoPlay: AF
      } = FF;
      const {
        t: uF
      } = (0, MF.F)(), [iF, bF] = (0, KF.useState)({
        status: "loading"
      }), [oF, rF] = (0, KF.useState)(0), GF = (0, KF.useMemo)((() => function(FF) {
        return {
          play: FF("studio:replayPlay"),
          pause: FF("studio:replayPause"),
          speed: FF("studio:replaySpeed"),
          skipInactive: FF("studio:replaySkipIdle"),
          fullscreen: FF("studio:replayFullscreen"),
          tabHidden: FF("studio:replayTabHidden"),
          videoFailed: FF("studio:replayVideoFailed"),
          nothingToShow: FF("studio:replayNothingToShow"),
          videoGap: FF("studio:replayVideoGap"),
          error: FF("general:error"),
          graphicsCrash: FF("studio:replayMarkerGraphicsCrash"),
          death: FF("studio:replayMarkerDeath"),
          fps: cF => FF("studio:replayFps", {
            fps: cF
          }),
          keys: FF("studio:replayKeys"),
          unboundKey: cF => FF("studio:replayUnboundKey", {
            key: cF
          }),
          unboundKeys: cF => FF("studio:replayUnboundKeys", {
            keys: cF
          })
        }
      }(uF)), [uF]), kF = (0, KF.useMemo)((() => ({
        resourceHosts: LI,
        loadTelemetryChunk: xF.C,
        refreshUrls: async () => (0, xF.t)(await DI.d.getReplay(sF, cF, IF)),
        segmentUrls: {
          load: async FF => (await DI.d.getReplaySegmentUrls(sF, cF, IF, FF, [])).videoSegments,
          maxSequences: qF.e
        },
        telemetryUrls: {
          load: async FF => (await DI.d.getReplaySegmentUrls(sF, cF, IF, [], FF)).telemetrySegments,
          maxSequences: qF.i
        }
      })), [cF, IF]);
      return (0, KF.useEffect)((() => {
        let FF = !1;
        return bF({
          status: "loading"
        }), (0, xF.F)({
          getReplay: () => DI.d.getReplay(sF, cF, IF),
          loadDomEvents: xF.y,
          onPreparing: () => {
            bF({
              status: "preparing"
            })
          },
          wait: FF => new Promise((cF => {
            setTimeout(cF, FF)
          })),
          isCancelled: () => FF
        }).then((cF => {
          if (!FF && null !== cF) {
            const FF = (0, xF.w)(cF.replay, cF.domEvents, (FF => uF("studio:replayVisit", {
              number: FF
            })));
            bF({
              status: "loaded",
              value: FF
            })
          }
        })).catch((cF => {
          console.error("Failed to load studio replay", cF), FF || bF({
            status: "error",
            message: (0, xF.n)(cF, uF("studio:replayLoadFailed"))
          })
        })), () => {
          FF = !0
        }
      }), [cF, IF, oF]), "loading" === iF.status ? (0, BF.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, BF.jsx)(DF.b, {})
      }) : "preparing" === iF.status ? (0, BF.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, BF.jsx)(DF.b, {}), uF("studio:replayPreparing")]
      }) : "error" === iF.status ? (0, BF.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [iF.message, (0, BF.jsx)(LF.T, {
          onClick: () => {
            rF((FF => FF + 1))
          },
          children: uF("general:tryAgain")
        })]
      }) : (0, BF.jsx)(eI, {
        className: "StudioReplayPlayer",
        data: iF.value,
        labels: GF,
        options: kF,
        autoPlay: AF || oF > 0
      })
    }

    function xI(FF) {
      let {
        onPlay: cF
      } = FF;
      const {
        t: IF
      } = (0, MF.F)();
      return (0, BF.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": IF("general:play"),
        onClick: cF,
        children: (0, BF.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, BF.jsx)(CF.b, {
            name: "play"
          })
        })
      })
    }
    const aI = xF.R.replay,
      qI = xF.R.filters,
      PI = xF.R.endedAt,
      TI = {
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
      dI = {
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

    function XI(FF) {
      let {
        item: cF,
        selected: IF,
        onSelect: KF
      } = FF;
      const {
        t: sF
      } = (0, MF.F)(), uF = (0, xF.p)(cF);
      return (0, BF.jsxs)("button", {
        type: "button",
        className: AF()("StudioReplayListItem", {
          StudioReplayListItemSelected: IF
        }),
        onClick: KF,
        children: [(0, BF.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, BF.jsx)("span", {
            children: (0, xF.l)(cF.startedAtMs)
          }), (0, BF.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: SF(cF.inGameDurationMs)
          })]
        }), uF.length > 0 && (0, BF.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: uF.map((FF => (0, BF.jsx)("span", {
            className: AF()("StudioReplayTag", `StudioReplayTag-${FF}`),
            children: sF(dI[FF])
          }, FF)))
        })]
      })
    }

    function yI(FF) {
      let {
        gameAnalyticsId: cF,
        userContext: IF,
        availability: KF
      } = FF;
      const {
        t: sF
      } = (0, MF.F)();
      return "on" === KF ? (0, BF.jsx)(lI, {
        gameAnalyticsId: cF,
        userContext: IF
      }) : "failed" === KF ? (0, BF.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, BF.jsx)(CF.b, {
          name: "face-dizzy"
        }), sF("studio:replaysStartFailed"), (0, BF.jsx)(LF.T, {
          onClick: () => {
            fF.d.startNow()
          },
          children: sF("general:tryAgain")
        })]
      }) : (0, BF.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, BF.jsx)(DF.b, {})
      })
    }

    function lI(FF) {
      var cF, IF;
      let {
        gameAnalyticsId: sF,
        userContext: uF
      } = FF;
      const {
        t: iF
      } = (0, MF.F)(), bF = function(FF, cF) {
        const {
          t: IF
        } = (0, MF.F)(), [sF, AF] = (0, KF.useState)({
          status: "loading"
        });
        return (0, KF.useEffect)((() => {
          let KF = !1;
          return AF({
            status: "loading"
          }), DI.d.listReplays(cF, FF).then((FF => {
            KF || AF({
              status: "loaded",
              value: FF
            })
          })).catch((FF => {
            console.error("Failed to list studio replays", FF), KF || AF({
              status: "error",
              message: (0, xF.n)(FF, IF("studio:replaysLoadFailed"))
            })
          })), () => {
            KF = !0
          }
        }), [FF]), sF
      }(sF, uF), [oF, rF] = (0, eF.o)(), GF = (0, xF.L)(oF.get(qI)), kF = (0, xF.K)(oF.get(PI)), QF = oF.get(aI), YF = "loaded" === bF.status ? (0, xF.c)(bF.value.recordings, GF, kF) : [], zF = "loaded" === bF.status ? (0, xF.V)(bF.value.recordings, YF, QF) : [], JF = null !== (cF = null !== QF && void 0 !== QF ? QF : null === (IF = zF[0]) || void 0 === IF ? void 0 : IF.recordingId) && void 0 !== cF ? cF : null, [SF, VF] = (0, KF.useState)(QF), [tF, RF] = (0, KF.useState)(!1), pF = (0, KF.useRef)(null), fF = (0, KF.useRef)(null !== QF), qF = (0, KF.useRef)(null);

      function PF(FF) {
        FF === SF && FF === JF || (qF.current = null, fF.current = !0, RF(!0), VF(FF), rF((cF => {
          (0, eF.j)(cF, aI, FF)
        }), {
          push: !0
        }))
      }

      function TF(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        JF !== SF && (qF.current = JF), rF((IF => {
          (0, eF.j)(IF, aI, JF), (0, eF.j)(IF, qI, (0, xF.h)(FF)), cF && (0, eF.j)(IF, PI, null)
        }))
      }
      if ((0, KF.useEffect)((() => {
          null !== QF && QF !== qF.current && VF(QF)
        }), [QF]), (0, KF.useEffect)((() => {
          fF.current && null !== pF.current && (fF.current = !1, pF.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [SF, bF.status]), "loading" === bF.status) return (0, BF.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, BF.jsx)(DF.b, {})
      });
      if ("error" === bF.status) return (0, BF.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, BF.jsx)(CF.b, {
          name: "face-dizzy"
        }), bF.message]
      });
      const {
        recordings: dF,
        dailyQuota: XF
      } = bF.value;
      if (0 === dF.length) return (0, BF.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, BF.jsx)(CF.b, {
          name: "video"
        }), iF(0 === XF ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const yF = xF.N.filter((FF => dF.some((cF => (0, xF.I)(cF, FF))))),
        lF = JF !== SF;
      return (0, BF.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, BF.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== kF && (0, BF.jsxs)(LF.T, {
            active: !0,
            onClick: () => {
              TF(GF, !0)
            },
            children: [iF("studio:replaysFilterEndedAt", {
              minutes: (0, aF.y)(kF.minute, kF.orLonger ? kF.minute : 1 / 0)
            }), (0, BF.jsx)(CF.b, {
              name: "xmark"
            })]
          }), yF.map((FF => (0, BF.jsx)(LF.T, {
            active: GF.includes(FF),
            onClick: () => {
              ! function(FF) {
                TF(GF.includes(FF) ? GF.filter((cF => cF !== FF)) : [...GF, FF])
              }(FF)
            },
            children: iF(TI[FF])
          }, FF))), XF > 0 && (0, BF.jsx)("span", {
            className: "StudioReplaysQuota",
            children: iF("studio:replaysQuota", {
              count: XF
            })
          })]
        }), (0, BF.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, BF.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === YF.length && (0, BF.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [iF("studio:replaysNoMatch"), (0, BF.jsx)(LF.T, {
                onClick: () => {
                  TF([], !0)
                },
                children: iF("studio:replaysClearFilters")
              })]
            }), zF.map((FF => (0, BF.jsx)(XI, {
              item: FF,
              selected: FF.recordingId === JF,
              onSelect: () => {
                PF(FF.recordingId)
              }
            }, FF.recordingId)))]
          }), null !== JF && (0, BF.jsxs)("div", {
            ref: pF,
            className: AF()("StudioReplayViewer", {
              StudioReplayViewerWaiting: lF
            }),
            children: [!lF && (0, BF.jsx)(CI, {
              gameAnalyticsId: sF,
              recordingId: JF,
              userContext: uF,
              autoPlay: tF
            }, JF), lF && (0, BF.jsx)(xI, {
              onPlay: () => {
                PF(JF)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);