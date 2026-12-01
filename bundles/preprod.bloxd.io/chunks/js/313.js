export const id = 313;
export const ids = [313];
export const modules = {
  43258: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => Tp
    });
    var HF = pF(51),
      oF = pF(1233),
      vF = pF.n(oF);
    const WF = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      tF = 3e3;

    function KF(FF) {
      return FF.down && FF.inPlay && !FF.bound
    }

    function zF(FF, jF) {
      let pF = 0,
        HF = FF.length;
      for (; pF < HF;) {
        const oF = pF + HF >> 1;
        FF[oF].atMs <= jF ? pF = oF + 1 : HF = oF
      }
      return pF - 1
    }

    function CF(FF) {
      let {
        code: jF,
        unbound: pF
      } = FF;
      return `${jF}:${pF}`
    }

    function qF(FF, jF) {
      return jF[1] - FF[1] || (FF[0] < jF[0] ? -1 : 1)
    }
    const gF = {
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

    function iF(FF) {
      var jF;
      const pF = gF[FF];
      if (void 0 !== pF) return pF;
      const HF = null !== (jF = /^(?:Key|Digit)(.)$/.exec(FF)) && void 0 !== jF ? jF : /^Numpad(.+)$/.exec(FF);
      return null !== HF ? FF.startsWith("Numpad") ? `Num ${HF[1]}` : HF[1] : FF
    }
    const lF = 250,
      sF = 60;
    var ZF = pF(1429);
    const yF = 6;

    function JF(FF) {
      const jF = Math.max(0, Math.floor(FF / 1e3)),
        pF = Math.floor(jF / 3600),
        HF = Math.floor(jF % 3600 / 60),
        oF = String(jF % 60).padStart(2, "0");
      return pF > 0 ? `${pF}:${String(HF).padStart(2,"0")}:${oF}` : `${HF}:${oF}`
    }

    function RF(FF, jF) {
      return getComputedStyle(FF).getPropertyValue(jF).trim()
    }

    function DF(FF, jF) {
      switch (FF.kind) {
        case "note":
          return FF.label;
        case "hidden":
          return jF.tabHidden;
        default:
          return jF[FF.kind]
      }
    }

    function hF(FF) {
      let {
        draw: jF,
        className: pF
      } = FF;
      const oF = (0, HF.useRef)(null);
      return (0, HF.useEffect)((() => {
        const FF = oF.current,
          pF = FF.getContext("2d");
        if (null === jF || null === pF) return;
        const {
          clientWidth: HF,
          clientHeight: vF
        } = FF, WF = window.devicePixelRatio;
        FF.width = Math.round(HF * WF), FF.height = Math.round(vF * WF), pF.setTransform(WF, 0, 0, WF, 0, 0), jF(pF, HF, vF, FF)
      }), [jF]), (0, ZF.jsx)("canvas", {
        ref: oF,
        className: pF
      })
    }

    function bF(FF) {
      let {
        controller: jF,
        frames: pF,
        input: oF,
        markers: vF,
        inactiveRanges: WF,
        videoGaps: zF,
        labels: CF
      } = FF;
      const {
        timeline: gF
      } = jF, bF = (0, HF.useRef)(null), [OF, YF] = (0, HF.useState)(0), [XF, QF] = (0, HF.useState)(null), mF = (0, HF.useRef)(null), IF = Math.max(1, gF.durationMs);
      ! function(FF, jF, pF) {
        (0, HF.useEffect)((() => {
          let HF = 0,
            oF = NaN;
          const vF = () => {
            var WF;
            HF = requestAnimationFrame(vF);
            const tF = (null !== (WF = jF.current) && void 0 !== WF ? WF : FF.getPositionMs()) / Math.max(1, FF.timeline.durationMs) * 100;
            tF !== oF && (oF = tF, pF.current.style.setProperty("--brv-position", `${tF}%`))
          };
          return vF(), () => {
            cancelAnimationFrame(HF)
          }
        }), [FF])
      }(jF, mF, bF), (0, HF.useEffect)((() => {
        const FF = bF.current,
          jF = new ResizeObserver((() => {
            YF(FF.clientWidth)
          }));
        return jF.observe(FF), () => {
          jF.disconnect()
        }
      }), []);
      const MF = (0, HF.useMemo)((() => 0 === OF ? null : function(FF, jF, pF) {
          const HF = Math.max(1, Math.min(pF, Math.floor(jF.durationMs / lF))),
            oF = jF.durationMs / HF,
            vF = new Array(HF).fill(0);
          for (const WF of FF) jF.contains(WF.atMs) && vF[Math.min(HF - 1, Math.floor(jF.toPosition(WF.atMs) / oF))]++;
          return {
            bucketMs: oF,
            fps: vF.map((FF => 0 === FF ? null : 1e3 * FF / oF))
          }
        }(pF, gF, Math.round(OF))), [pF, gF, OF]),
        TF = jF.lowFps,
        LF = (0, HF.useMemo)((() => null === MF ? null : (FF, jF, pF, HF) => {
          ! function(FF, jF, pF, HF, oF, vF) {
            FF.clearRect(0, 0, pF, HF);
            const WF = pF / jF.fps.length;
            jF.fps.forEach(((jF, pF) => {
              if (null === jF) return;
              const tF = Math.max(1, Math.min(jF, sF) / sF * HF);
              FF.fillStyle = jF < oF ? vF.lowFps : vF.fps, FF.fillRect(pF * WF, HF - tF, Math.max(1, WF), tF)
            }))
          }(FF, MF, jF, pF, TF, {
            fps: RF(HF, "--brv-fps"),
            lowFps: RF(HF, "--brv-low-fps")
          })
        }), [MF, TF]),
        xF = (0, HF.useMemo)((() => {
          if (0 === OF || !oF.inputRecorded) return null;
          const FF = function(FF, jF, pF) {
            const HF = Math.max(1, jF.durationMs) / pF,
              oF = new Array(pF).fill(0),
              vF = new Array(pF).fill(0);
            for (const WF of FF) {
              if (!WF.down || !jF.contains(WF.atMs)) continue;
              const FF = Math.min(pF - 1, Math.floor(jF.toPosition(WF.atMs) / HF));
              oF[FF]++, KF(WF) && vF[FF]++
            }
            return {
              presses: oF,
              unbound: vF
            }
          }(oF.keys, gF, Math.max(1, Math.round(OF)));
          return (jF, pF, HF, oF) => {
            ! function(FF, jF, pF, HF, oF) {
              FF.clearRect(0, 0, pF, HF);
              const vF = pF / jF.presses.length;
              jF.presses.forEach(((pF, WF) => {
                if (0 === pF) return;
                const tF = jF.unbound[WF] > 0;
                FF.globalAlpha = tF ? 1 : Math.min(1, .35 + .15 * pF), FF.fillStyle = tF ? oF.unbound : oF.presses, FF.fillRect(WF * vF, 0, Math.max(tF ? 2 : 1, vF), HF)
              })), FF.globalAlpha = 1
            }(jF, FF, pF, HF, {
              presses: RF(oF, "--brv-key-press"),
              unbound: RF(oF, "--brv-key-unbound")
            })
          }
        }), [oF, gF, OF]),
        fF = (0, HF.useMemo)((() => function(FF) {
          const jF = [];
          for (const HF of FF) {
            var pF;
            if (!KF(HF)) continue;
            let FF = jF.at(-1);
            (void 0 === FF || HF.atMs - FF.endMs > tF) && (FF = {
              startMs: HF.atMs,
              endMs: HF.atMs,
              counts: new Map
            }, jF.push(FF)), FF.endMs = HF.atMs, FF.counts.set(HF.code, (null !== (pF = FF.counts.get(HF.code)) && void 0 !== pF ? pF : 0) + 1)
          }
          return jF.map((FF => {
            let {
              startMs: jF,
              endMs: pF,
              counts: HF
            } = FF;
            return {
              startMs: jF,
              endMs: pF,
              keys: [...HF].sort(qF)
            }
          }))
        }(oF.keys.filter((FF => gF.contains(FF.atMs))))), [oF.keys, gF]),
        aF = FF => gF.toPosition(FF) / IF * 100,
        VF = FF => aF(FF) / 100 * OF,
        EF = FF => {
          const jF = bF.current.getBoundingClientRect();
          return {
            px: FF - jF.left,
            positionMs: Math.max(0, Math.min(jF.width, FF - jF.left)) / jF.width * IF
          }
        },
        dF = null === XF || 0 === OF ? null : {
          px: XF,
          positionMs: Math.max(0, Math.min(OF, XF)) / OF * IF
        },
        nF = null === dF || null === MF ? null : function(FF, jF) {
          const pF = Math.max(0, Math.min(FF.fps.length - 1, Math.floor(jF / FF.bucketMs))),
            HF = FF.fps[pF];
          return null === HF ? null : Math.round(HF)
        }(MF, dF.positionMs),
        BF = null !== dF && zF.some((FF => dF.px >= VF(FF.startMs) && dF.px < VF(FF.endMs))),
        AF = null === dF ? void 0 : vF.find((FF => {
          var jF;
          return dF.px >= VF(FF.atMs) - yF && dF.px <= VF(null !== (jF = FF.endMs) && void 0 !== jF ? jF : FF.atMs) + yF
        })),
        UF = null === dF ? void 0 : fF.find((FF => dF.px >= VF(FF.startMs) - yF && dF.px <= VF(FF.endMs) + yF));
      return (0, ZF.jsxs)("div", {
        ref: bF,
        className: oF.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: FF => {
          FF.currentTarget.setPointerCapture(FF.pointerId);
          const jF = EF(FF.clientX);
          QF(jF.px), mF.current = jF.positionMs
        },
        onPointerMove: FF => {
          const jF = EF(FF.clientX);
          QF(jF.px), null !== mF.current && (mF.current = jF.positionMs)
        },
        onPointerUp: FF => {
          null !== mF.current && (jF.seekToPosition(EF(FF.clientX).positionMs), mF.current = null)
        },
        onPointerCancel: () => {
          mF.current = null, QF(null)
        },
        onPointerLeave: () => {
          QF(null)
        },
        children: [(0, ZF.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, ZF.jsx)(hF, {
            draw: LF,
            className: "brv-seekbar-canvas"
          }), WF.map((FF => {
            const jF = aF(FF.startMs);
            return (0, ZF.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${jF}%`,
                width: aF(FF.endMs) - jF + "%"
              }
            }, FF.startMs)
          })), zF.map((FF => {
            const jF = aF(FF.startMs);
            return (0, ZF.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${jF}%`,
                width: aF(FF.endMs) - jF + "%"
              }
            }, FF.startMs)
          })), (0, ZF.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== dF && (0, ZF.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: dF.px
            }
          })]
        }), oF.inputRecorded && (0, ZF.jsx)(hF, {
          draw: xF,
          className: "brv-seekbar-input"
        }), (0, ZF.jsx)("div", {
          className: "brv-seekbar-markers",
          children: vF.map(((FF, jF) => {
            var pF;
            const HF = aF(FF.atMs),
              oF = void 0 !== FF.endMs;
            return (0, ZF.jsx)("div", {
              className: `brv-marker brv-marker-${FF.kind}${oF?" brv-marker-range":""}`,
              style: {
                left: `${HF}%`,
                width: oF ? aF(null !== (pF = FF.endMs) && void 0 !== pF ? pF : FF.atMs) - HF + "%" : void 0
              }
            }, jF)
          }))
        }), (0, ZF.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== dF && (0, ZF.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: dF.px
          },
          children: [JF(dF.positionMs), null !== nF && ` \xb7 ${CF.fps(nF)}`, void 0 !== AF && ` \xb7 ${DF(AF,CF)}`, BF && ` \xb7 ${CF.videoGap}`, void 0 !== UF && ` \xb7 ${CF.unboundKeys((eF=UF.keys,eF.map((FF=>{let[jF,pF]=FF;return pF>1?`${iF(jF)} \xd7${pF}`:iF(jF)})).join(", ")))}`]
        })]
      });
      var eF
    }
    var OF = pF(5857),
      YF = pF(1314),
      XF = pF(5716),
      QF = pF(1545),
      mF = pF(1665),
      IF = pF(1550),
      MF = pF(7813),
      TF = pF(6348),
      LF = pF(6345);
    const xF = [.5, 1, 2, 4, 8, 16];
    var fF = pF(43265);

    function aF(FF) {
      const jF = FF.filter((FF => FF.endMs > FF.startMs)).sort(((FF, jF) => FF.startMs - jF.startMs)),
        pF = [];
      for (const HF of jF) {
        const FF = pF.at(-1);
        void 0 !== FF && HF.startMs <= FF.endMs ? FF.endMs = Math.max(FF.endMs, HF.endMs) : pF.push({
          ...HF
        })
      }
      return pF
    }
    class VF {
      constructor(FF) {
        this.TZ = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.TZ = aF(FF), this.positionStarts = [];
        let jF = 0;
        for (const pF of this.TZ) this.positionStarts.push(jF), jF += pF.endMs - pF.startMs;
        this.durationMs = jF
      }
      get startMs() {
        var FF, jF;
        return null !== (FF = null === (jF = this.TZ[0]) || void 0 === jF ? void 0 : jF.startMs) && void 0 !== FF ? FF : 0
      }
      get endMs() {
        var FF, jF;
        return null !== (FF = null === (jF = this.TZ.at(-1)) || void 0 === jF ? void 0 : jF.endMs) && void 0 !== FF ? FF : 0
      }
      toPosition(FF) {
        for (let jF = 0; jF < this.TZ.length; jF++) {
          const pF = this.TZ[jF];
          if (FF < pF.endMs) return this.positionStarts[jF] + Math.max(0, FF - pF.startMs)
        }
        return this.durationMs
      }
      toTime(FF) {
        const jF = Math.max(0, Math.min(this.durationMs, FF));
        for (let pF = this.TZ.length - 1; pF >= 0; pF--)
          if (jF >= this.positionStarts[pF]) return this.TZ[pF].startMs + (jF - this.positionStarts[pF]);
        return this.startMs
      }
      contains(FF) {
        return this.TZ.some((jF => FF >= jF.startMs && FF < jF.endMs))
      }
      nextPlayableTime(FF) {
        for (const jF of this.TZ) {
          if (FF < jF.startMs) return jF.startMs;
          if (FF < jF.endMs) return FF
        }
        return null
      }
    }

    function EF(FF) {
      return [...FF].sort(((FF, jF) => FF.startMs - jF.startMs))
    }

    function dF(FF, jF) {
      let pF = 1 / 0,
        HF = -1 / 0;
      const oF = FF => {
        pF = Math.min(pF, FF), HF = Math.max(HF, FF)
      };
      for (const vF of [...FF.videoSegments, ...FF.telemetryChunks]) oF(vF.startMs), oF(vF.endMs);
      for (const vF of FF.domEvents) oF(jF.toEpoch(vF.timestamp));
      return pF < HF ? {
        startMs: pF,
        endMs: HF
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class nF {
      constructor(FF, jF) {
        this.wallNowMs = jF, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = FF, this.anchorWallMs = jF()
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
    const BF = "bloxd-clock";
    class AF {
      constructor(FF) {
        this.samples = void 0, this.samples = [];
        for (const pF of FF) {
          var jF;
          const FF = pF.data;
          pF.type === fF.c.Custom && (null === FF || void 0 === FF ? void 0 : FF.tag) === BF && "number" === typeof(null === (jF = FF.payload) || void 0 === jF ? void 0 : jF.epochMs) && this.samples.push({
            domMs: pF.timestamp,
            offsetMs: FF.payload.epochMs - pF.timestamp
          })
        }
        this.samples.sort(((FF, jF) => FF.domMs - jF.domMs))
      }
      toEpoch(FF) {
        return FF + this.offsetAtDom(FF)
      }
      toDom(FF) {
        return FF - this.offsetAtDom(FF)
      }
      offsetAtDom(FF) {
        var jF, pF;
        let HF = 0,
          oF = this.samples.length - 1;
        for (; HF < oF;) {
          const jF = Math.ceil((HF + oF) / 2);
          this.samples[jF].domMs <= FF ? HF = jF : oF = jF - 1
        }
        return null !== (jF = null === (pF = this.samples[HF]) || void 0 === pF ? void 0 : pF.offsetMs) && void 0 !== jF ? jF : 0
      }
    }
    const UF = new Set([fF.f.MouseMove, fF.f.MouseInteraction, fF.f.Scroll, fF.f.Input, fF.f.TouchMove, fF.f.Drag]),
      eF = "bloxd-active",
      GF = "player_death",
      SF = "error",
      wF = {
        $exception: "error",
        [SF]: "error",
        death: "death",
        [GF]: "death"
      };

    function cF(FF, jF, pF) {
      return function(FF, jF) {
        const pF = [];
        for (const HF of FF) {
          let FF = HF.startMs;
          for (const oF of jF) oF.endMs <= FF || oF.startMs >= HF.endMs || (oF.startMs > FF && pF.push({
            startMs: FF,
            endMs: oF.startMs
          }), FF = Math.max(FF, oF.endMs));
          FF < HF.endMs && pF.push({
            startMs: FF,
            endMs: HF.endMs
          })
        }
        return pF
      }(function(FF) {
        const jF = [];
        for (const pF of FF) {
          const FF = jF.at(-1);
          void 0 !== FF && pF.atMs - FF.endMs <= 5e3 ? FF.endMs = pF.atMs : jF.push({
            startMs: pF.atMs,
            endMs: pF.atMs
          })
        }
        return jF
      }(FF), aF([...jF, ...pF])).filter((FF => FF.endMs - FF.startMs >= 1e3))
    }

    function uF(FF) {
      var jF, pF, HF;
      return FF.type === fF.c.IncrementalSnapshot ? UF.has(null !== (pF = null === (HF = FF.data) || void 0 === HF ? void 0 : HF.source) && void 0 !== pF ? pF : -1) : FF.type === fF.c.Custom && (null === (jF = FF.data) || void 0 === jF ? void 0 : jF.tag) === eF
    }

    function rF(FF, jF) {
      const pF = [];
      for (const WF of FF)
        if (WF.type === fF.c.Custom) {
          var HF;
          const FF = null === (HF = WF.data) || void 0 === HF ? void 0 : HF.tag,
            oF = void 0 === FF ? void 0 : wF[FF];
          void 0 !== oF && pF.push({
            kind: oF,
            atMs: jF.toEpoch(WF.timestamp)
          })
        } else if (WF.type === fF.c.Plugin) {
        var oF, vF;
        const FF = WF.data;
        "rrweb/console@1" !== (null === FF || void 0 === FF ? void 0 : FF.plugin) || "error" !== (null === (oF = FF.payload) || void 0 === oF ? void 0 : oF.level) && "assert" !== (null === (vF = FF.payload) || void 0 === vF ? void 0 : vF.level) || pF.push({
          kind: "error",
          atMs: jF.toEpoch(WF.timestamp)
        })
      }
      return pF
    }
    const kF = 3e6;
    class PF {
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kF;
        this.fetchUrls = FF, this.onUrls = jF, this.wallNowMs = pF, this.refreshableAfterMs = HF, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = pF()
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
        const jF = this.wallNowMs();
        this.lastRefreshWallMs = jF;
        let pF = !1;
        FF().then((FF => {
          this.destroyed || (this.urlsFetchedAtWallMs = jF, this.onUrls(FF))
        })).catch((FF => {
          console.error("Failed to refresh the replay's URLs.", FF), pF = !0
        })).finally((() => {
          this.inFlight = !1, pF && this.request()
        }))
      }
    }
    class NF {
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kF;
        this.source = FF, this.description = jF, this.wallNowMs = pF, this.refreshableAfterMs = HF, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(FF) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const jF = this.wallNowMs();
        for (const pF of FF) this.entries.set(pF.sequence, {
          urls: pF,
          fetchedAtWallMs: jF
        })
      }
      get(FF) {
        const jF = this.getFresh(FF);
        return null !== jF ? jF : null === this.source || this.unavailable.has(FF) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(FF) {
        return null === this.getFresh(FF) && !this.unavailable.has(FF)
      }
      request(FF) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const jF = FF.filter((FF => this.needs(FF)));
        jF.length > 0 && this.fetch(this.source, jF.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(FF) {
        const jF = this.entries.get(FF);
        return void 0 === jF ? null : null === this.source || this.wallNowMs() - jF.fetchedAtWallMs < this.refreshableAfterMs ? jF.urls : null
      }
      fetch(FF, jF) {
        this.inFlight = !0;
        const pF = this.wallNowMs();
        FF.load(jF).then((FF => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const HF = new Set;
          for (const jF of FF) this.entries.set(jF.sequence, {
            urls: jF,
            fetchedAtWallMs: pF
          }), HF.add(jF.sequence);
          for (const pF of jF) HF.has(pF) || (console.warn(`Replay sequence ${pF} has no ${this.description}.`), this.unavailable.add(pF))
        })).catch((FF => {
          console.error(`Failed to fetch the replay's ${this.description}.`, FF), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class Fj {
      constructor(FF, jF, pF, HF) {
        let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          WF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : kF;
        this.load = jF, this.onLoaded = pF, this.onFailed = HF, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = jj([]), this.hidden = [], this.destroyed = !1, this.chunks = [...FF].sort(((FF, jF) => FF.startMs - jF.startMs)).map((FF => ({
          chunk: FF,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new NF(oF, "telemetry URLs", vF, WF), this.urls.reset(Hj(FF))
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
      update(FF, jF, pF) {
        if (null === this.load || this.destroyed) return;
        const HF = jF.toPosition(FF),
          oF = jF.toTime(HF - 1e4),
          vF = jF.toTime(HF + 6e4 * Math.max(1, pF)),
          WF = jF.toTime(HF + 12e4 * Math.max(1, pF)),
          tF = this.chunks.filter((FF => "idle" === FF.status && FF.chunk.endMs >= oF && FF.chunk.startMs <= WF)).sort(((jF, pF) => oj(FF, jF.chunk) - oj(FF, pF.chunk)));
        this.urls.request(tF.flatMap((FF => {
          var jF;
          let {
            chunk: pF
          } = FF;
          return null !== (jF = pF.sequence) && void 0 !== jF ? jF : []
        })));
        for (const KF of tF) {
          if (this.loading >= 3) return;
          const FF = KF.chunk.startMs <= vF ? this.getUrl(KF.chunk) : null;
          null !== FF && this.startLoad(KF, FF, this.load)
        }
      }
      replaceUrls(FF) {
        this.urls.reset(Hj(FF));
        for (const jF of this.chunks) {
          const pF = FF.find((FF => FF.startMs === jF.chunk.startMs && FF.endMs === jF.chunk.endMs));
          void 0 !== pF && (jF.chunk = pF, "failed" === jF.status && (jF.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(FF) {
        var jF;
        if (void 0 === FF.sequence) return null !== (jF = FF.url) && void 0 !== jF ? jF : null;
        const pF = this.urls.get(FF.sequence);
        return "string" === typeof pF ? null : pF.url
      }
      startLoad(FF, jF, pF) {
        FF.status = "loading", FF.attempts++, this.loading++, pF(jF).then((jF => {
          this.destroyed || (FF.status = "loaded", FF.telemetry = jF, this.merge(), this.onLoaded())
        })).catch((jF => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${FF.chunk.startMs}-${FF.chunk.endMs}.`, jF), FF.status = FF.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const FF = [];
        let jF = !1;
        for (const HF of this.chunks) {
          const pF = FF.at(-1);
          if (null === HF.telemetry) {
            jF = !1;
            continue
          }
          const oF = pj(HF.telemetry, HF.chunk);
          void 0 !== pF && jF && HF.chunk.startMs <= pF.endMs + 1e3 ? (pF.telemetry.push(oF), pF.endMs = HF.chunk.endMs) : (FF.push({
            telemetry: [oF],
            endMs: HF.chunk.endMs
          }), jF = !0)
        }
        const pF = FF.map((FF => function(FF, jF) {
          const pF = FF.actions.at(-1);
          if (void 0 === pF || 0 === pF.bits) return FF;
          return {
            ...FF,
            actions: [...FF.actions, {
              atMs: jF,
              bits: 0
            }]
          }
        }(jj(FF.telemetry), FF.endMs)));
        this.merged = jj(pF), this.hidden = pF.flatMap(((jF, pF) => function(FF, jF) {
          const pF = [];
          let HF = null;
          for (const {
              atMs: oF,
              event: vF
            }
            of FF.events) "hidden" === vF && null === HF ? HF = oF : "visible" === vF && null !== HF && (pF.push({
            startMs: HF,
            endMs: oF
          }), HF = null);
          return null !== HF && pF.push({
            startMs: HF,
            endMs: jF
          }), aF(pF)
        }(jF, FF[pF].endMs)))
      }
    }

    function jj(FF) {
      return {
        inputRecorded: FF.some((FF => FF.keys.length > 0)),
        frames: FF.flatMap((FF => FF.frames)),
        states: FF.flatMap((FF => FF.states)),
        events: FF.flatMap((FF => FF.events)),
        actions: FF.flatMap((FF => FF.actions)),
        keys: FF.flatMap((FF => FF.keys))
      }
    }

    function pj(FF, jF) {
      const {
        actions: pF
      } = FF;
      return !FF.inputRecorded || pF.length > 0 && pF[0].atMs <= jF.startMs + 1 ? FF : {
        ...FF,
        actions: [{
          atMs: jF.startMs,
          bits: 0
        }, ...pF]
      }
    }

    function Hj(FF) {
      return FF.flatMap((FF => {
        let {
          sequence: jF,
          url: pF
        } = FF;
        return void 0 === jF || void 0 === pF ? [] : [{
          sequence: jF,
          url: pF
        }]
      }))
    }

    function oj(FF, jF) {
      return FF < jF.startMs ? jF.startMs - FF : FF > jF.endMs ? 2 * (FF - jF.endMs) : 0
    }
    class vj {
      constructor(FF, jF, pF, HF) {
        this.data = FF, this.domClock = jF, this.timeline = pF, this.options = HF, this.telemetry = void 0, this.activityTimes = void 0, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.activityTimes = function(FF, jF) {
          return FF.filter(uF).map((FF => jF.toEpoch(FF.timestamp)))
        }(FF.domEvents, jF), this.telemetry = new Fj(FF.telemetryChunks, HF.loadTelemetryChunk, (() => {
          this.rebuild()
        }), HF.onTelemetryFailed, HF.telemetryUrls), this.rebuild()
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
      update(FF, jF) {
        this.telemetry.update(FF, this.timeline, jF)
      }
      replaceTelemetryUrls(FF) {
        this.telemetry.replaceUrls(FF)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(FF) {
        return this.telemetry.hiddenRanges.some(Wj(FF))
      }
      isVideoGapAt(FF) {
        return this.videoGapRanges.some(Wj(FF))
      }
      rebuild() {
        const FF = this.telemetry.telemetry,
          jF = this.telemetry.hiddenRanges;
        this.videoGapRanges = cF(FF.frames, this.data.videoSegments, jF), this.inactiveRangeList = function(FF, jF, pF, HF) {
          const oF = [...jF];
          if (FF.length > 0) {
            const jF = [pF.startMs, ...FF, pF.endMs];
            for (let FF = 1; FF < jF.length; FF++) {
              const pF = jF[FF - 1],
                vF = jF[FF] - 1e3;
              vF - pF >= HF && oF.push({
                startMs: pF,
                endMs: vF
              })
            }
          }
          return aF(oF).filter((FF => FF.endMs - FF.startMs >= HF))
        }(this.activityTimes, jF, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(FF) {
          const {
            timeline: jF
          } = FF;
          return [...rF(FF.domEvents, FF.domClock), ...FF.telemetry.events.filter((FF => {
            let {
              event: jF
            } = FF;
            return "contextLost" === jF
          })).map((FF => {
            let {
              atMs: jF
            } = FF;
            return {
              kind: "graphicsCrash",
              atMs: jF
            }
          })), ...FF.hidden.map((FF => ({
            kind: "hidden",
            atMs: FF.startMs,
            endMs: FF.endMs
          }))), ...FF.extraMarkers].filter((FF => FF.atMs >= jF.startMs && FF.atMs <= jF.endMs && (jF.contains(FF.atMs) || jF.contains(FF.atMs - 1)))).sort(((FF, jF) => FF.atMs - jF.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: FF,
          extraMarkers: this.data.markers,
          hidden: jF,
          timeline: this.timeline
        })
      }
    }

    function Wj(FF) {
      return jF => FF >= jF.startMs && FF < jF.endMs
    }
    class tj {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (FF, jF, pF) => {
            let {
              replayer: HF
            } = pF;
            this.record(FF), jF && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(HF)
            })))
          }
        }
      }
      settle(FF) {
        const jF = FF.iframe.contentDocument;
        if (null === jF || void 0 === jF || !jF.documentElement.classList.contains("rrweb-paused")) return;
        const pF = FF.getMetaData().startTime + FF.getCurrentTime();
        ! function(FF, jF, pF, HF) {
          for (const oF of FF) {
            const FF = oF.effect,
              vF = pF.get(jF.getId(FF.target)),
              WF = void 0 === vF ? 1 / 0 : HF - vF,
              tF = Math.min(Math.max(WF, Number(oF.currentTime)), Number(FF.getComputedTiming().endTime));
            Number.isFinite(tF) && (oF.currentTime = tF)
          }
        }(jF.getAnimations(), FF.getMirror(), this.addedAt, pF)
      }
      record(FF) {
        if (FF.type === fF.c.FullSnapshot) this.addedAt.clear();
        else if (FF.type === fF.c.IncrementalSnapshot && FF.data.source === fF.f.Mutation) {
          for (const {
              id: jF
            }
            of FF.data.removes) this.addedAt.delete(jF);
          for (const {
              node: jF
            }
            of FF.data.adds) this.addedAt.set(jF.id, FF.timestamp)
        }
      }
    }
    const Kj = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      zj = new Set(["srcset", "imagesrcset"]),
      Cj = new Set(["to", "from", "by", "values"]),
      qj = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      gj = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      ij = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      lj = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      sj = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      Zj = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      yj = /^data:image\/(?!svg)/i,
      Jj = "about:invalid";

    function Rj(FF, jF) {
      let {
        hosts: pF
      } = jF, HF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const oF = FF.trim();
      if (/[\\\u0000-\u001f]/.test(oF)) return !1;
      if (!Zj.test(oF)) return !0;
      let vF;
      try {
        vF = new URL(oF.startsWith("//") ? `https:${oF}` : oF)
      } catch {
        return !1
      }
      return "data:" === vF.protocol ? HF ? "text/css" !== oF.slice(5).split(/[,;]/)[0].trim().toLowerCase() : yj.test(oF) : "blob:" === vF.protocol || ("http:" === vF.protocol || "https:" === vF.protocol) && pF.some((FF => vF.hostname === FF || vF.hostname.endsWith(`.${FF}`)))
    }

    function Dj(FF, jF) {
      return FF.replace(gj, (function(FF) {
        for (var pF = arguments.length, HF = new Array(pF > 1 ? pF - 1 : 0), oF = 1; oF < pF; oF++) HF[oF - 1] = arguments[oF];
        if (Rj(HF.slice(0, 7).find((FF => "string" === typeof FF)), jF, !0)) return FF;
        const vF = FF.slice(0, 4).toLowerCase();
        return "url(" === vF ? `url("${Jj}")` : "@imp" === vF ? `@import "${Jj}"` : `"${Jj}"`
      }))
    }

    function hj(FF) {
      return sj.test(FF.replace(gj, '""'))
    }

    function bj(FF) {
      let jF = "between";
      for (let pF = 0; pF < FF.length; pF++) {
        const HF = FF[pF];
        if ("/" === HF && "*" === FF[pF + 1]) {
          if (pF = FF.indexOf("*/", pF + 2), -1 === pF) return "open";
          pF++, jF = "between"
        } else if ('"' === HF || "'" === HF) {
          for (pF++; pF < FF.length && FF[pF] !== HF && !/[\n\r\f]/.test(FF[pF]); pF++) "\\" === FF[pF] && pF++;
          if (pF >= FF.length) return "open";
          jF = "token"
        } else "\\" === HF ? (pF++, jF = "token") : ";" === HF || "{" === HF || "}" === HF ? jF = "between" : /\s/.test(HF) || (jF = "token")
      }
      return jF
    }

    function Oj(FF, jF) {
      const pF = Dj(FF, jF);
      if (hj(pF) || "open" === bj(pF)) return "";
      if (!pF.includes("\\")) return pF;
      const HF = function(FF) {
        return FF.replace(lj, ((FF, jF, pF) => void 0 !== jF ? String.fromCodePoint(Math.min(parseInt(jF, 16), 1114111)) : null !== pF && void 0 !== pF ? pF : ""))
      }(pF);
      return Dj(HF, jF) !== HF || hj(HF) ? "" : pF
    }

    function Yj(FF, jF) {
      const pF = ij.test(FF) ? Oj(FF, jF) : FF;
      return pF.split("/* rr_split */").every((FF => "between" === bj(FF))) ? pF : ""
    }

    function Xj(FF, jF, pF) {
      if ("string" === typeof jF) {
        const HF = FF.toLowerCase();
        if (qj.has(HF)) return null;
        if (zj.has(HF)) return function(FF, jF) {
          return FF.split(",").every((FF => {
            const pF = FF.trim().split(/\s+/)[0];
            return void 0 === pF || "" === pF || Rj(pF, jF)
          }))
        }(jF, pF) ? jF : null;
        if (Cj.has(HF)) {
          return jF.split(";").every((FF => Rj(FF, pF))) ? Xj("", jF, pF) : null
        }
        return Kj.has(HF) ? Rj(jF, pF) ? jF : null : "_csstext" === HF ? Yj(jF, pF) : ij.test(jF) ? Oj(jF, pF) : jF
      }
      if (Array.isArray(jF)) return jF.map((FF => Xj("", FF, pF)));
      if (null !== jF && "object" === typeof jF) {
        const HF = "style" === FF.toLowerCase(),
          oF = {};
        for (const [FF, WF] of Object.entries(jF)) oF[FF] = Xj(HF ? "" : FF, WF, pF);
        const {
          id: vF
        } = oF;
        if ("number" === typeof vF && pF.styleTextIds.has(vF))
          for (const FF of ["textContent", "value"]) {
            const jF = oF[FF];
            "string" === typeof jF && (oF[FF] = Yj(jF, pF))
          }
        return oF
      }
      return jF
    }

    function Qj(FF, jF) {
      const pF = (FF, HF) => {
        if (null === FF || "object" !== typeof FF) return;
        const oF = FF;
        if (jF(oF, HF), Array.isArray(oF.childNodes))
          for (const jF of oF.childNodes) pF(jF, oF.id)
      };
      for (const HF of FF) {
        const FF = HF.data;
        if (HF.type === fF.c.FullSnapshot) pF(null === FF || void 0 === FF ? void 0 : FF.node, null);
        else if (HF.type === fF.c.IncrementalSnapshot && Array.isArray(null === FF || void 0 === FF ? void 0 : FF.adds))
          for (const jF of FF.adds) pF(null === jF || void 0 === jF ? void 0 : jF.node, null === jF || void 0 === jF ? void 0 : jF.parentId)
      }
    }

    function mj(FF) {
      const jF = new Set,
        pF = [];
      Qj(FF, ((FF, HF) => {
        let {
          id: oF,
          tagName: vF
        } = FF;
        "number" === typeof oF && ("string" === typeof vF && "style" === vF.toLowerCase() && jF.add(oF), pF.push({
          id: oF,
          parentId: HF
        }))
      }));
      const HF = new Set;
      for (const {
          id: oF,
          parentId: vF
        }
        of pF) "number" === typeof vF && jF.has(vF) && HF.add(oF);
      return HF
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
      Mj = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      Tj = "(min-width: 0px)",
      Lj = "(not (min-width: 0px))",
      xj = /@media\b[^{;]*/gi,
      fj = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      aj = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      Vj = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function Ej(FF) {
      const jF = FF.attributes,
        pF = null === jF || void 0 === jF ? void 0 : jF.rel,
        HF = null === jF || void 0 === jF ? void 0 : jF.href;
      return "link" === FF.tagName && "string" === typeof pF && pF.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof HF ? HF : null
    }

    function dj(FF) {
      const jF = new Map;
      Qj(FF, (FF => {
        const pF = Ej(FF);
        null !== pF && jF.set(FF.id, pF)
      }));
      const pF = new Map;
      for (const oF of FF) {
        const FF = oF.data;
        if (oF.type === fF.c.IncrementalSnapshot && (null === FF || void 0 === FF ? void 0 : FF.source) === fF.f.Mutation)
          for (const oF of null !== (HF = FF.attributes) && void 0 !== HF ? HF : []) {
            var HF;
            const FF = oF.attributes._cssText,
              vF = jF.get(oF.id);
            "string" !== typeof FF || void 0 === vF || pF.has(vF) || pF.set(vF, FF)
          }
      }
      return pF
    }

    function nj(FF, jF, pF) {
      var HF;
      if ("string" === typeof FF) {
        if (!jF) return FF;
        const HF = function(FF) {
          return FF.replace(aj, "$1-webkit-mask-clip: $3; $2")
        }(FF);
        return null === pF.pointer ? HF : function(FF, jF) {
          return FF.replace(xj, (FF => FF.replace(fj, ((FF, pF, HF) => {
            const oF = pF.toLowerCase(),
              vF = Ij[jF][oF];
            if (void 0 === HF) return "none" === vF ? Lj : Tj;
            const WF = HF.toLowerCase();
            return Mj[oF].includes(WF) ? WF === vF ? Tj : Lj : FF
          }))))
        }(HF, pF.pointer)
      }
      if (Array.isArray(FF)) {
        let jF = !1;
        const HF = FF.map((FF => {
          const HF = nj(FF, !1, pF);
          return jF ||= HF !== FF, HF
        }));
        return jF ? HF : FF
      }
      if (null === FF || "object" !== typeof FF) return FF;
      const oF = function(FF, jF) {
          const pF = FF.attributes,
            HF = Ej(FF),
            oF = null !== HF && void 0 === (null === pF || void 0 === pF ? void 0 : pF._cssText) ? jF.sheets.get(HF) : void 0;
          return void 0 === oF ? FF : {
            ...FF,
            attributes: {
              ...pF,
              _cssText: oF
            }
          }
        }(FF, pF),
        {
          id: vF
        } = oF,
        WF = "number" === typeof vF && pF.styleTextIds.has(vF);
      let tF = null;
      for (const [KF, zF] of Object.entries(oF)) {
        const FF = nj(zF, Vj.has(KF) || WF && ("textContent" === KF || "value" === KF), pF);
        FF !== zF && (tF ??= {
          ...oF
        }, tF[KF] = FF)
      }
      return null !== (HF = tF) && void 0 !== HF ? HF : oF
    }
    const Bj = "brv-styles",
      Aj = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      Uj = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${Aj.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class ej {
      static create(FF, jF, pF, HF, oF, vF, WF, tF) {
        if (!jF.some((FF => FF.type === fF.c.FullSnapshot))) return null;
        const KF = function(FF, jF) {
          const pF = {
            sheets: dj(FF),
            styleTextIds: mj(FF),
            pointer: jF
          };
          return FF.map((FF => {
            if (FF.type !== fF.c.FullSnapshot && FF.type !== fF.c.IncrementalSnapshot) return FF;
            const jF = nj(FF.data, !1, pF);
            return jF === FF.data ? FF : {
              ...FF,
              data: jF
            }
          }))
        }(function(FF, jF) {
          const pF = {
            hosts: jF,
            styleTextIds: mj(FF)
          };
          return FF.map((FF => FF.type === fF.c.Meta ? FF : {
            ...FF,
            data: Xj("data", FF.data, pF)
          }))
        }(jF, vF), pF);
        return new ej(FF, KF, HF, oF, WF, tF)
      }
      constructor(FF, jF, pF, HF, oF, vF) {
        var WF, tF, KF, zF;
        this.domClock = pF, this.canvasSelectors = HF, this.videoLayer = oF, this.replayer = void 0, this.pausedAnimations = new tj, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (WF = null === (tF = jF[0]) || void 0 === tF ? void 0 : tF.timestamp) && void 0 !== WF ? WF : 0, this.lastDomMs = null !== (KF = null === (zF = jF.at(-1)) || void 0 === zF ? void 0 : zF.timestamp) && void 0 !== KF ? KF : 0, this.replayer = new fF.h(jF, {
          root: FF,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: Aj
        }), this.replayer.on("resize", (FF => {
          const {
            width: jF,
            height: pF
          } = FF;
          vF({
            width: jF,
            height: pF
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(FF, jF) {
        const pF = this.domOffsetAt(FF);
        jF ? this.replayer.play(pF) : this.replayer.pause(pF), this.lastDomCheckMs = performance.now()
      }
      update(FF, jF, pF) {
        pF - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = pF, this.placeVideoOverCanvas()), jF && pF - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = pF, this.checkDrift(FF))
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
        const jF = this.domOffsetAt(FF);
        jF >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - jF) > 400 && this.replayer.play(jF)
      }
      placeVideoOverCanvas() {
        const FF = this.replayer.iframe.contentDocument,
          jF = null === FF ? null : function(FF, jF) {
            for (const pF of jF) {
              const jF = FF.querySelector(pF);
              if (null !== jF) return jF
            }
            return null
          }(FF, this.canvasSelectors),
          pF = this.videoLayer.element;
        null !== jF ? (pF.previousSibling !== jF && jF.after(pF), pF.style.display = "", pF.style.left = `${jF.offsetLeft}px`, pF.style.top = `${jF.offsetTop}px`, pF.style.width = `${jF.offsetWidth}px`, pF.style.height = `${jF.offsetHeight}px`) : pF.style.display = "none"
      }
    }
    const Gj = {
      width: 1280,
      height: 720
    };
    class Sj {
      constructor(FF, jF) {
        this.root = FF, this.onViewportChanged = jF, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", FF.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(FF)
      }
      setViewport(FF) {
        var jF;
        null === FF || FF.width <= 0 || FF.height <= 0 || FF.width === (null === (jF = this.viewport) || void 0 === jF ? void 0 : jF.width) && FF.height === this.viewport.height || (this.viewport = FF, this.element.style.width = `${FF.width}px`, this.element.style.height = `${FF.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var FF;
        const jF = null !== (FF = this.viewport) && void 0 !== FF ? FF : Gj,
          pF = this.root.getBoundingClientRect(),
          HF = Math.min(pF.width / jF.width, pF.height / jF.height),
          oF = (pF.width - jF.width * HF) / 2,
          vF = (pF.height - jF.height * HF) / 2;
        this.element.style.transform = `translate(${oF}px, ${vF}px) scale(${HF})`
      }
    }
    class wj {
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kF;
        this.urls = void 0, this.urls = new NF(FF, "video URLs", jF, pF)
      }
      reset(FF) {
        this.urls.reset(FF.flatMap((FF => {
          var jF;
          return null !== (jF = function(FF) {
            return "url" in FF ? null === FF.url ? null : {
              sequence: FF.sequence,
              url: FF.url
            } : void 0 === FF.partUrls ? null : {
              sequence: FF.sequence,
              partUrls: FF.partUrls
            }
          }(FF)) && void 0 !== jF ? jF : []
        })))
      }
      get(FF) {
        return this.urls.get(FF)
      }
      update(FF, jF, pF) {
        this.urls.request(function(FF, jF, pF, HF) {
          return FF.filter((FF => FF.endMs > jF && FF.startMs < jF + pF && HF(FF.sequence))).map((FF => FF.sequence))
        }(FF, jF, 12e4 * Math.max(1, pF), (FF => this.urls.needs(FF))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function cj(FF, jF, pF) {
      const HF = [];
      let oF = FF.length,
        vF = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, FF.length)
      }, (() => (async () => {
        for (; vF < oF;) {
          const tF = vF++;
          try {
            HF[tF] = await jF(FF[tF], pF)
          } catch (WF) {
            if (pF.aborted) throw WF;
            console.warn(`Replay video part ${tF} failed to load; playing the parts before it.`, WF), oF = Math.min(oF, tF)
          }
        }
      })()))), HF.slice(0, oF)
    }

    function uj(FF) {
      const jF = [];
      let pF = 0;
      for (const CF of FF) jF.push(pF), pF += CF.byteLength;
      let HF = 0;
      const oF = pF => {
          for (; jF[HF] > pF;) HF--;
          for (; HF + 1 < jF.length && jF[HF + 1] <= pF;) HF++;
          return FF[HF][pF - jF[HF]]
        },
        vF = FF => oF(FF) * 2 ** 24 + 65536 * oF(FF + 1) + 256 * oF(FF + 2) + oF(FF + 3);
      let WF = 0,
        tF = !1,
        KF = !1,
        zF = 0;
      for (; WF + 8 <= pF;) {
        const FF = String.fromCharCode(oF(WF + 4), oF(WF + 5), oF(WF + 6), oF(WF + 7));
        let jF = vF(WF);
        if (1 === jF) {
          if (WF + 16 > pF) break;
          jF = vF(WF + 8) * 2 ** 32 + vF(WF + 12)
        } else 0 === jF && (jF = pF - WF);
        if (jF < 8 || WF + jF > pF) break;
        WF += jF, "moov" === FF ? tF = !0 : "moof" === FF ? KF = !0 : "mdat" === FF && KF ? (KF = !1, zF = WF) : !KF && zF > 0 && (zF = WF)
      }
      return tF && zF > 0 ? zF : null
    }
    async function rj(FF, jF) {
      const pF = await fetch(FF, {
        signal: jF
      });
      if (!pF.ok) throw new Error(`HTTP ${pF.status}`);
      return pF.arrayBuffer()
    }
    class kj {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rj,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = FF, this.Nq = jF, this.blobs = new Map
      }
      get(FF, jF) {
        const pF = Pj(FF, jF),
          HF = this.blobs.get(pF);
        return void 0 === HF ? null : (this.remember(pF, HF), HF)
      }
      async load(FF, jF, pF) {
        const HF = await cj(jF, this.fetchPart, pF),
          oF = function(FF) {
            const jF = FF.map((FF => new Uint8Array(FF))),
              pF = uj(jF);
            return null === pF ? null : new Blob(function(FF, jF) {
              const pF = [];
              let HF = jF;
              for (const oF of FF) {
                if (HF <= 0) break;
                pF.push(oF.byteLength <= HF ? oF : oF.subarray(0, HF)), HF -= oF.byteLength
              }
              return pF
            }(jF, pF), {
              type: "video/mp4"
            })
          }(HF);
        return null !== oF && HF.length === jF.length && this.remember(Pj(FF, jF.length), oF), oF
      }
      remember(FF, jF) {
        this.blobs.delete(FF), this.blobs.set(FF, jF), this.blobs.size > this.Nq && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function Pj(FF, jF) {
      return `${FF}/${jF}`
    }

    function Nj(FF) {
      const jF = function(FF) {
        return FF.map(((jF, pF) => {
          const HF = FF[pF + 1];
          return void 0 === HF ? jF.endMs : Math.min(jF.endMs, HF.startMs)
        }))
      }(FF);
      return FF.map(((FF, pF) => ({
        ...FF,
        endMs: jF[pF]
      }))).filter((FF => FF.endMs > FF.startMs))
    }

    function Fp(FF, jF) {
      let pF = 0,
        HF = FF.length - 1;
      for (; pF <= HF;) {
        const oF = pF + HF >> 1,
          vF = FF[oF];
        if (jF < vF.startMs) HF = oF - 1;
        else {
          if (!(jF >= vF.endMs)) return vF;
          pF = oF + 1
        }
      }
      return null
    }

    function jp(FF, jF) {
      return (jF - FF.startMs) / 1e3
    }

    function pp(FF) {
      return Math.max(.4, .1 * FF)
    }

    function Hp(FF) {
      return Math.max(.0625, Math.min(16, FF))
    }
    class op {
      constructor(FF, jF, pF, HF, oF, vF, WF) {
        this.still = jF, this.clock = pF, this.frameDurationS = HF, this.wallNowMs = oF, this.onLoadFailed = WF, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new kj, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = Nj(FF), this.segmentUrls = new wj(vF), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(FF) {
        var jF, pF;
        const HF = null !== (jF = null !== (pF = Fp(this.segments, FF)) && void 0 !== pF ? pF : this.segments.find((jF => jF.startMs > FF))) && void 0 !== jF ? jF : this.segments.at(-1);
        return void 0 === HF ? null : {
          width: HF.width,
          height: HF.height
        }
      }
      failedAt(FF) {
        const jF = Fp(this.segments, FF);
        return null !== jF && this.failed.has(jF.sequence)
      }
      replaceSegments(FF, jF) {
        for (const pF of this.slots.values()) this.release(pF);
        this.slots.clear(), this.failed.clear(), this.segments = Nj(FF), this.segmentUrls.reset(this.segments), this.still = jF
      }
      update(FF) {
        var jF, pF;
        this.segmentUrls.update(this.segments, FF, this.clock.speed);
        const HF = Fp(this.segments, FF),
          oF = function(FF, jF) {
            const pF = FF.find((FF => FF.startMs > jF));
            return void 0 === pF ? null : pF.startMs - jF <= ("parts" in pF ? 15e3 : 8e3) ? pF : null
          }(this.segments, FF);
        this.evictExcept([HF, oF, null !== (jF = null === (pF = this.shown) || void 0 === pF ? void 0 : pF.segment) && void 0 !== jF ? jF : null]), null !== oF && this.getSlot(oF), this.showStill(null === HF ? function(FF, jF, pF) {
          if (null === jF) return null;
          const HF = FF.at(-1);
          return void 0 === HF ? pF >= jF.atMs - 1e4 ? jF : null : pF >= HF.endMs && Math.abs(jF.atMs - HF.endMs) <= 1e4 ? jF : null
        }(this.segments, this.still, FF) : null);
        const vF = null === HF ? null : this.getSlot(HF);
        if (null !== vF) {
          this.sync(vF, jp(vF.segment, FF)), vF.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !vF.video.seeking && this.show(vF);
          for (const FF of this.slots.values()) FF === vF || FF.video.paused || FF.video.pause()
        } else {
          null === HF && this.show(null);
          for (const FF of this.slots.values()) FF.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: FF,
          sumAbsDriftMs: jF,
          maxAbsDriftMs: pF,
          withinOneFrame: HF,
          seeks: oF
        } = this.stats;
        return {
          frames: FF,
          meanAbsDriftMs: 0 === FF ? 0 : jF / FF,
          maxAbsDriftMs: pF,
          withinOneFrame: 0 === FF ? 1 : HF / FF,
          seeks: oF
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
      sync(FF, jF) {
        const {
          video: pF
        } = FF;
        if (pF.seeking) return;
        const {
          playing: HF,
          speed: oF
        } = this.clock, vF = HF && oF < 16, WF = function(FF) {
          let {
            targetS: jF,
            currentS: pF,
            playing: HF,
            speed: oF,
            frameDurationS: vF
          } = FF;
          const WF = pF - jF;
          if (!HF) return Math.abs(WF) > vF / 2 ? {
            kind: "seek",
            mediaTimeS: jF
          } : {
            kind: "none"
          };
          if (Math.abs(WF) > pp(oF)) return {
            kind: "seek",
            mediaTimeS: jF
          };
          if (Math.abs(WF) < vF / 4) return {
            kind: "rate",
            playbackRate: Hp(oF)
          };
          const tF = oF - WF / .5;
          return {
            kind: "rate",
            playbackRate: Hp(Math.max(.5 * oF, Math.min(1.5 * oF, tF)))
          }
        }({
          targetS: jF,
          currentS: pF.currentTime,
          playing: vF,
          speed: oF,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === WF.kind) {
          const jF = this.seekLatencyS * oF,
            tF = HF ? vF ? Math.min(jF, pp(oF) / 2) : jF : 0;
          FF.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, vF && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), pF.currentTime = Math.max(0, WF.mediaTimeS + tF)
        } else "rate" === WF.kind && Math.abs(pF.playbackRate - WF.playbackRate) > .001 && (pF.playbackRate = WF.playbackRate);
        vF && pF.paused && pF.currentTime < pF.duration ? (pF.playbackRate = Hp(oF), pF.play().catch((FF => {
          console.warn("Replay video refused to play.", FF)
        }))) : vF || pF.paused || pF.pause()
      }
      getSlot(FF) {
        const jF = this.slots.get(FF.sequence);
        if (void 0 !== jF) return jF;
        const pF = "parts" in FF ? this.blobs.get(FF.sequence, FF.parts) : null,
          HF = null === pF ? this.segmentUrls.get(FF.sequence) : null;
        if ("pending" === HF) return null;
        if ("failed" === HF) return this.failed.has(FF.sequence) || (console.error(`Replay video segment ${FF.sequence} has no URLs to load.`), this.markFailed(FF)), null;
        const oF = document.createElement("video");
        oF.className = "brv-video", oF.muted = !0, oF.playsInline = !0, oF.preload = "auto", oF.disablePictureInPicture = !0;
        const vF = {
          segment: FF,
          video: oF,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== pF ? this.playBlob(vF, pF) : null !== HF && ("url" in HF ? oF.src = HF.url : this.loadParts(vF, HF.partUrls)), oF.addEventListener("seeked", (() => {
          if (null !== vF.seekStartedWallMs) {
            const FF = (this.wallNowMs() - vF.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, FF), vF.seekStartedWallMs = null
          }
        })), oF.addEventListener("loadeddata", (() => {
          this.slots.get(FF.sequence) === vF && this.failed.delete(FF.sequence)
        })), oF.addEventListener("error", (() => {
          this.slots.get(FF.sequence) === vF && (console.error(`Replay video segment ${FF.sequence} failed to load.`, oF.error), this.markFailed(FF))
        })), this.watchFrames(vF), this.element.appendChild(oF), this.slots.set(FF.sequence, vF), vF
      }
      loadParts(FF, jF) {
        this.blobs.load(FF.segment.sequence, jF, FF.abort.signal).then((jF => {
          if (this.slots.get(FF.segment.sequence) === FF) return null === jF ? (console.error(`Replay video segment ${FF.segment.sequence} has no playable parts.`), void this.markFailed(FF.segment)) : void this.playBlob(FF, jF)
        }), (jF => {
          this.slots.get(FF.segment.sequence) === FF && (console.error(`Replay video segment ${FF.segment.sequence} failed to load.`, jF), this.markFailed(FF.segment))
        }))
      }
      playBlob(FF, jF) {
        FF.objectUrl = URL.createObjectURL(jF), FF.video.src = FF.objectUrl
      }
      markFailed(FF) {
        this.failed.add(FF.sequence), this.onLoadFailed()
      }
      showStill(FF) {
        const jF = null !== FF && FF.url !== this.failedStillUrl ? FF : null;
        null !== jF && this.stillImage.getAttribute("src") !== jF.url && (this.stillImage.src = jF.url);
        const pF = null !== jF && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        pF !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", pF), this.stillShown = pF)
      }
      show(FF) {
        var jF;
        this.shown !== FF && (null === (jF = this.shown) || void 0 === jF || jF.video.classList.remove("brv-video-shown"), null === FF || void 0 === FF || FF.video.classList.add("brv-video-shown"), this.shown = FF)
      }
      evictExcept(FF) {
        for (const [jF, pF] of this.slots) FF.includes(pF.segment) || (this.release(pF), this.slots.delete(jF))
      }
      release(FF) {
        this.shown === FF && (this.shown = null), FF.abort.abort(), FF.video.pause(), FF.video.removeAttribute("src"), FF.video.load(), FF.video.remove(), null !== FF.objectUrl && URL.revokeObjectURL(FF.objectUrl)
      }
      watchFrames(FF) {
        const {
          video: jF
        } = FF;
        if ("function" !== typeof jF.requestVideoFrameCallback) return;
        const pF = (HF, oF) => {
          if (!this.slots.has(FF.segment.sequence)) return;
          const vF = jF.ownerDocument.defaultView,
            WF = null === vF ? 0 : vF.performance.timeOrigin - performance.timeOrigin,
            tF = jp(FF.segment, this.clock.timeAtWall(oF.expectedDisplayTime + WF)),
            KF = this.lastPresented,
            zF = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== KF && KF.slot === FF && zF && this.clock.playing && oF.mediaTime > KF.mediaTimeS) {
            const FF = Math.abs(function(FF, jF, pF) {
              return pF < FF ? 1e3 * (pF - FF) : 1e3 * Math.max(0, pF - jF)
            }(KF.mediaTimeS, oF.mediaTime, KF.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += FF, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, FF), FF <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: FF,
            mediaTimeS: oF.mediaTime,
            clockMediaTimeS: tF
          }, jF.requestVideoFrameCallback(pF)
        };
        jF.requestVideoFrameCallback(pF)
      }
    }
    const vp = 1 / 30,
      Wp = ["#noa-canvas", "#noa-container"];
    class tp {
      constructor(FF, jF) {
        var pF, HF, oF, vF, WF, tF, KF, zF;
        let CF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.Mq = () => {
          this.frame = requestAnimationFrame(this.Mq);
          const FF = performance.now();
          this.applySkips();
          const jF = this.clock.timeMs();
          this.annotations.update(jF, this.clock.speed), this.videoLayer.update(jF), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(jF)) : this.domLayer.update(jF, this.clock.playing, FF);
          const pF = this.getState();
          (null === this.lastState || function(FF, jF) {
            return Object.keys(FF).some((pF => "positionMs" === pF ? Math.floor(FF.positionMs / 1e3) !== Math.floor(jF.positionMs / 1e3) : FF[pF] !== jF[pF]))
          }(pF, this.lastState)) && this.emitState(pF)
        };
        const qF = () => performance.now();
        this.lowFps = null !== (pF = CF.lowFps) && void 0 !== pF ? pF : 25;
        const gF = new AF(jF.domEvents);
        this.timeline = new VF(jF.windows.length > 0 ? jF.windows : [dF(jF, gF)]), this.chapters = [...jF.chapters].sort(((FF, jF) => FF.startMs - jF.startMs)), this.annotations = new vj(jF, gF, this.timeline, {
          inactivityThresholdMs: null !== (HF = CF.inactivityThresholdMs) && void 0 !== HF ? HF : 1e4,
          loadTelemetryChunk: null !== (oF = CF.loadTelemetryChunk) && void 0 !== oF ? oF : null,
          telemetryUrls: null !== (vF = CF.telemetryUrls) && void 0 !== vF ? vF : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new PF(null !== (WF = CF.refreshUrls) && void 0 !== WF ? WF : null, (FF => {
          this.videoLayer.replaceSegments(EF(FF.videoSegments), FF.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(FF.telemetryChunks)
        })), this.clock = new nF(this.timeline.startMs, qF), this.stage = new Sj(FF, (() => {
          var FF;
          null === (FF = this.domLayer) || void 0 === FF || FF.invalidateCanvasRect()
        })), this.videoLayer = new op(EF(jF.videoSegments), jF.still, this.clock, vp, qF, null !== (tF = CF.segmentUrls) && void 0 !== tF ? tF : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = ej.create(this.stage.element, jF.domEvents, jF.recordedPointer, gF, null !== (KF = CF.canvasSelectors) && void 0 !== KF ? KF : Wp, null !== (zF = CF.resourceHosts) && void 0 !== zF ? zF : [], this.videoLayer, (FF => {
          this.stage.setViewport(FF)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.Mq()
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
        this.clock.pause(), this.seekBy(FF * vp * 1e3)
      }
      setSpeed(FF) {
        var jF;
        this.clock.setSpeed(FF), null === (jF = this.domLayer) || void 0 === jF || jF.setSpeed(FF), this.emit()
      }
      setSkipInactive(FF) {
        this.skipInactive = FF, this.emit()
      }
      goToChapter(FF) {
        const jF = this.clock.timeMs(),
          pF = 1 === FF ? this.chapters.find((FF => FF.startMs > jF + 500)) : this.chapters.findLast((FF => FF.startMs < jF - 2e3));
        void 0 !== pF && this.seekToTime(pF.startMs)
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
        const jF = this.clock.timeMs(),
          pF = this.timeline.nextPlayableTime(jF);
        if (null === pF) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const HF = this.skipInactive ? this.annotations.inactiveRanges.find((FF => pF >= FF.startMs && pF < FF.endMs - 500)) : void 0,
          oF = null !== (FF = null === HF || void 0 === HF ? void 0 : HF.endMs) && void 0 !== FF ? FF : pF;
        oF !== jF && this.seekToTime(oF)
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
        for (const jF of this.listeners) jF(FF)
      }
    }
    const Kp = 2500,
      zp = 5;

    function Cp(FF) {
      let {
        label: jF,
        dz: pF,
        wide: HF = !1
      } = FF;
      return (0, ZF.jsx)("span", {
        className: `brv-key${pF?" brv-key-held":""}${HF?" brv-key-wide":""}`,
        children: jF
      })
    }
    const qp = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function gp(FF) {
      const [jF, pF] = (0, HF.useState)({
        bits: 0,
        presses: []
      });
      return (0, HF.useEffect)((() => {
        let jF = 0,
          HF = "";
        const oF = () => {
          jF = requestAnimationFrame(oF);
          const vF = FF.timeline.toTime(FF.getPositionMs()),
            {
              actions: WF,
              keys: tF
            } = FF.input,
            gF = function(FF, jF) {
              const pF = zF(FF, jF);
              return pF < 0 ? 0 : FF[pF].bits
            }(WF, vF),
            iF = function(FF, jF, pF, HF) {
              const oF = Math.floor(jF / pF) * pF,
                vF = new Map;
              for (let WF = zF(FF, oF + pF); WF >= 0 && FF[WF].atMs >= oF; WF--) {
                const jF = FF[WF];
                if (!jF.down || !jF.inPlay || jF.atMs === oF + pF) continue;
                const HF = {
                    code: jF.code,
                    unbound: KF(jF)
                  },
                  tF = CF(HF),
                  zF = vF.get(tF);
                void 0 === zF ? vF.set(tF, {
                  key: HF,
                  presses: 1
                }) : zF.presses++
              }
              return [...vF].sort(((FF, jF) => qF([FF[0], FF[1].presses], [jF[0], jF[1].presses]))).slice(0, HF).map((FF => {
                let [, {
                  key: jF
                }] = FF;
                return jF
              }))
            }(tF, vF, Kp, zp),
            lF = `${gF};${iF.map((FF=>CF(FF))).join(",")}`;
          lF !== HF && (HF = lF, pF({
            bits: gF,
            presses: iF
          }))
        };
        return oF(), () => {
          cancelAnimationFrame(jF)
        }
      }), [FF]), jF
    }

    function ip(FF) {
      let {
        controller: jF,
        labels: pF
      } = FF;
      const {
        bits: HF,
        presses: oF
      } = gp(jF), vF = FF => function(FF, jF) {
        return 0 !== (FF & 1 << WF.indexOf(jF))
      }(HF, FF);
      return (0, ZF.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, ZF.jsx)("div", {
          className: "brv-input-slot",
          children: oF.map((FF => {
            const jF = iF(FF.code);
            return (0, ZF.jsx)("span", {
              className: FF.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: FF.unbound ? pF.unboundKey(jF) : jF
            }, CF(FF))
          }))
        }), (0, ZF.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, ZF.jsxs)("div", {
            className: "brv-keys",
            children: [(0, ZF.jsx)("div", {
              className: "brv-keys-row",
              children: (0, ZF.jsx)(Cp, {
                label: "W",
                dz: vF("forward")
              })
            }), (0, ZF.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, ZF.jsx)(Cp, {
                label: "A",
                dz: vF("left")
              }), (0, ZF.jsx)(Cp, {
                label: "S",
                dz: vF("backward")
              }), (0, ZF.jsx)(Cp, {
                label: "D",
                dz: vF("right")
              })]
            }), (0, ZF.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, ZF.jsx)(Cp, {
                label: "Shift",
                dz: vF("sprint")
              }), (0, ZF.jsx)(Cp, {
                label: "Ctrl",
                dz: vF("crouch")
              }), (0, ZF.jsx)(Cp, {
                label: "Space",
                dz: vF("jump"),
                wide: !0
              })]
            })]
          }), (0, ZF.jsx)("div", {
            className: "brv-mouse",
            children: qp.map((FF => {
              let {
                action: jF,
                className: pF
              } = FF;
              return (0, ZF.jsx)("span", {
                className: `${pF}${vF(jF)?" brv-key-held":""}`
              }, jF)
            }))
          })]
        })]
      })
    }
    const lp = {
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

    function sp(FF) {
      let {
        path: jF
      } = FF;
      return (0, ZF.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, ZF.jsx)("path", {
          d: jF
        })
      })
    }
    const Zp = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function yp(FF) {
      let {
        label: jF,
        onClick: pF,
        children: HF
      } = FF;
      return (0, ZF.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: jF,
        "aria-label": jF,
        onClick: pF,
        children: HF
      })
    }

    function Jp(FF) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === FF ? document.exitFullscreen() : FF.requestFullscreen()).catch((FF => {
        console.warn("Couldn't toggle fullscreen.", FF)
      }))
    }

    function Rp(FF) {
      let {
        data: jF,
        className: pF,
        autoPlay: oF = !1,
        options: vF,
        labels: WF = lp,
        onController: tF
      } = FF;
      const KF = (0, HF.useRef)(null),
        zF = (0, HF.useRef)(null),
        CF = (0, HF.useRef)(vF);
      CF.current = vF;
      const qF = (0, HF.useRef)(oF);
      qF.current = oF;
      const gF = (0, HF.useRef)(tF);
      gF.current = tF;
      const [iF, lF] = (0, HF.useState)(null), [sF, yF] = (0, HF.useState)(null), [RF, DF] = (0, HF.useState)(!0), hF = () => {
        DF((FF => !FF))
      };
      (0, HF.useEffect)((() => {
        var FF;
        ! function(FF) {
          if (null !== FF.getElementById(Bj)) return;
          const jF = FF.createElement("style");
          jF.id = Bj, jF.textContent = Uj, FF.head.appendChild(jF)
        }(document);
        const pF = new tp(KF.current, jF, CF.current),
          HF = pF.subscribe(yF);
        return lF(pF), null === (FF = gF.current) || void 0 === FF || FF.call(gF, pF), qF.current && pF.play(), zF.current.focus({
          preventScroll: !0
        }), () => {
          var FF;
          HF(), pF.destroy(), null === (FF = gF.current) || void 0 === FF || FF.call(gF, null)
        }
      }), [jF]);
      const OF = null !== iF && iF.input.inputRecorded,
        YF = null === iF || null === sF ? void 0 : iF.chapters.findLast((FF => iF.timeline.toPosition(FF.startMs) <= sF.positionMs));
      return (0, ZF.jsxs)("div", {
        ref: zF,
        className: void 0 === pF ? "brv-player" : `brv-player ${pF}`,
        tabIndex: 0,
        onKeyDown: FF => {
          if (FF.target instanceof HTMLSelectElement) return;
          if (" " === FF.key && FF.target !== FF.currentTarget && FF.target instanceof HTMLButtonElement) return;
          const jF = function(FF) {
            let {
              key: jF,
              shiftKey: pF,
              ctrlKey: HF,
              metaKey: oF,
              altKey: vF
            } = FF;
            if (HF || oF || vF) return null;
            const WF = Number(jF) - 1;
            if (/^[1-9]$/.test(jF) && WF < xF.length) return {
              type: "setSpeed",
              speed: xF[WF]
            };
            switch (jF.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: pF ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: pF ? 1e3 : 5e3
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
                  type: "chapter", direction: pF ? -1 : 1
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
          null !== jF && null !== iF && null !== sF && (FF.preventDefault(), function(FF, jF, pF, HF) {
            switch (jF.type) {
              case "togglePlay":
                FF.togglePlay();
                break;
              case "seekBy":
                FF.seekBy(jF.deltaMs);
                break;
              case "stepFrame":
                FF.stepFrame(jF.direction);
                break;
              case "setSpeed":
                FF.setSpeed(jF.speed);
                break;
              case "chapter":
                FF.goToChapter(jF.direction);
                break;
              case "toggleSkipInactive":
                FF.setSkipInactive(!pF.skipInactive);
                break;
              case "toggleFullscreen":
                Jp(HF.root);
                break;
              case "toggleKeys":
                HF.toggleKeys()
            }
          }(iF, jF, sF, {
            root: FF.currentTarget,
            toggleKeys: hF
          }))
        },
        children: [(0, ZF.jsxs)("div", {
          ref: KF,
          className: "brv-viewport",
          onClick: () => {
            null === iF || void 0 === iF || iF.togglePlay()
          },
          children: [null !== sF && null !== sF.notice && (0, ZF.jsx)("div", {
            className: "brv-overlay",
            children: WF[sF.notice]
          }), null !== iF && RF && OF && (0, ZF.jsx)(ip, {
            controller: iF,
            labels: WF
          })]
        }), null !== iF && null !== sF && (0, ZF.jsxs)(ZF.Fragment, {
          children: [(0, ZF.jsx)(bF, {
            controller: iF,
            frames: iF.frames,
            input: iF.input,
            markers: iF.markers,
            inactiveRanges: iF.inactiveRanges,
            videoGaps: iF.videoGaps,
            labels: WF
          }), iF.chapters.length > 1 && (0, ZF.jsx)("div", {
            className: "brv-chapters",
            children: iF.chapters.map((FF => (0, ZF.jsxs)("button", {
              type: "button",
              className: FF === YF ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                iF.seekToPosition(iF.timeline.toPosition(FF.startMs))
              },
              children: [FF.label, " \xb7 ", JF(FF.endMs - FF.startMs)]
            }, FF.startMs)))
          }), (0, ZF.jsxs)("div", {
            className: "brv-controls",
            children: [(0, ZF.jsx)(yp, {
              label: sF.playing ? WF.pause : WF.play,
              onClick: () => {
                iF.togglePlay()
              },
              children: (0, ZF.jsx)(sp, {
                path: sF.playing ? Zp.pause : Zp.play
              })
            }), (0, ZF.jsxs)("span", {
              className: "brv-time",
              children: [JF(sF.positionMs), " / ", JF(sF.durationMs)]
            }), (0, ZF.jsx)("select", {
              className: "brv-speed",
              value: sF.speed,
              title: `${WF.speed} (1-${xF.length})`,
              "aria-label": WF.speed,
              onChange: FF => {
                iF.setSpeed(Number(FF.target.value))
              },
              children: xF.map((FF => (0, ZF.jsxs)("option", {
                value: FF,
                children: [FF, "x"]
              }, FF)))
            }), (0, ZF.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": sF.skipInactive,
              title: `${WF.skipInactive} (S)`,
              onClick: () => {
                iF.setSkipInactive(!sF.skipInactive)
              },
              children: [(0, ZF.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), WF.skipInactive]
            }), OF && (0, ZF.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": RF,
              title: `${WF.keys} (I)`,
              onClick: hF,
              children: [(0, ZF.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), WF.keys]
            }), document.fullscreenEnabled && (0, ZF.jsx)(yp, {
              label: WF.fullscreen,
              onClick: () => {
                Jp(zF.current)
              },
              children: (0, ZF.jsx)(sp, {
                path: Zp.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var Dp = pF(6341);
    const hp = ["bloxd.io", window.location.hostname];

    function bp(FF) {
      let {
        gameAnalyticsId: jF,
        recordingId: pF,
        userContext: oF,
        autoPlay: vF
      } = FF;
      const {
        t: WF
      } = (0, YF.C)(), [tF, KF] = (0, HF.useState)({
        status: "loading"
      }), [zF, CF] = (0, HF.useState)(0), qF = (0, HF.useMemo)((() => function(FF) {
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
          fps: jF => FF("studio:replayFps", {
            fps: jF
          }),
          keys: FF("studio:replayKeys"),
          unboundKey: jF => FF("studio:replayUnboundKey", {
            key: jF
          }),
          unboundKeys: jF => FF("studio:replayUnboundKeys", {
            keys: jF
          })
        }
      }(WF)), [WF]), gF = (0, HF.useMemo)((() => ({
        resourceHosts: hp,
        loadTelemetryChunk: MF.F,
        refreshUrls: async () => (0, MF.v)(await Dp.c.getReplay(oF, jF, pF)),
        segmentUrls: {
          load: async FF => (await Dp.c.getReplaySegmentUrls(oF, jF, pF, FF, [])).videoSegments,
          maxSequences: LF.d
        },
        telemetryUrls: {
          load: async FF => (await Dp.c.getReplaySegmentUrls(oF, jF, pF, [], FF)).telemetrySegments,
          maxSequences: LF.h
        }
      })), [jF, pF]);
      return (0, HF.useEffect)((() => {
        let FF = !1;
        return KF({
          status: "loading"
        }), (0, MF.H)({
          getReplay: () => Dp.c.getReplay(oF, jF, pF),
          loadDomEvents: MF.D,
          onPreparing: () => {
            KF({
              status: "preparing"
            })
          },
          wait: FF => new Promise((jF => {
            setTimeout(jF, FF)
          })),
          isCancelled: () => FF
        }).then((jF => {
          if (!FF && null !== jF) {
            const FF = (0, MF.z)(jF.replay, jF.domEvents, (FF => WF("studio:replayVisit", {
              number: FF
            })));
            KF({
              status: "loaded",
              value: FF
            })
          }
        })).catch((jF => {
          console.error("Failed to load studio replay", jF), FF || KF({
            status: "error",
            message: (0, MF.o)(jF, WF("studio:replayLoadFailed"))
          })
        })), () => {
          FF = !0
        }
      }), [jF, pF, zF]), "loading" === tF.status ? (0, ZF.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, ZF.jsx)(QF.b, {})
      }) : "preparing" === tF.status ? (0, ZF.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, ZF.jsx)(QF.b, {}), WF("studio:replayPreparing")]
      }) : "error" === tF.status ? (0, ZF.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [tF.message, (0, ZF.jsx)(mF.O, {
          onClick: () => {
            CF((FF => FF + 1))
          },
          children: WF("general:tryAgain")
        })]
      }) : (0, ZF.jsx)(Rp, {
        className: "StudioReplayPlayer",
        data: tF.value,
        labels: qF,
        options: gF,
        autoPlay: vF || zF > 0
      })
    }

    function Op(FF) {
      let {
        onPlay: jF
      } = FF;
      const {
        t: pF
      } = (0, YF.C)();
      return (0, ZF.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": pF("general:play"),
        onClick: jF,
        children: (0, ZF.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, ZF.jsx)(IF.e, {
            name: "play"
          })
        })
      })
    }
    const Yp = MF.R.replay,
      Xp = MF.R.filters,
      Qp = MF.R.endedAt,
      mp = {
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
      Ip = {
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

    function Mp(FF) {
      let {
        item: jF,
        selected: pF,
        onSelect: HF
      } = FF;
      const {
        t: oF
      } = (0, YF.C)(), WF = (0, MF.r)(jF);
      return (0, ZF.jsxs)("button", {
        type: "button",
        className: vF()("StudioReplayListItem", {
          StudioReplayListItemSelected: pF
        }),
        onClick: HF,
        children: [(0, ZF.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, ZF.jsx)("span", {
            children: (0, MF.l)(jF.startedAtMs)
          }), (0, ZF.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: JF(jF.inGameDurationMs)
          })]
        }), WF.length > 0 && (0, ZF.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: WF.map((FF => (0, ZF.jsx)("span", {
            className: vF()("StudioReplayTag", `StudioReplayTag-${FF}`),
            children: oF(Ip[FF])
          }, FF)))
        })]
      })
    }

    function Tp(FF) {
      let {
        gameAnalyticsId: jF,
        userContext: pF,
        availability: HF
      } = FF;
      const {
        t: oF
      } = (0, YF.C)();
      return "on" === HF ? (0, ZF.jsx)(Lp, {
        gameAnalyticsId: jF,
        userContext: pF
      }) : "failed" === HF ? (0, ZF.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, ZF.jsx)(IF.e, {
          name: "face-dizzy"
        }), oF("studio:replaysStartFailed"), (0, ZF.jsx)(mF.O, {
          onClick: () => {
            OF.e.startNow()
          },
          children: oF("general:tryAgain")
        })]
      }) : (0, ZF.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, ZF.jsx)(QF.b, {})
      })
    }

    function Lp(FF) {
      var jF, pF;
      let {
        gameAnalyticsId: oF,
        userContext: WF
      } = FF;
      const {
        t: tF
      } = (0, YF.C)(), KF = function(FF, jF) {
        const {
          t: pF
        } = (0, YF.C)(), [oF, vF] = (0, HF.useState)({
          status: "loading"
        });
        return (0, HF.useEffect)((() => {
          let HF = !1;
          return vF({
            status: "loading"
          }), Dp.c.listReplays(jF, FF).then((FF => {
            HF || vF({
              status: "loaded",
              value: FF
            })
          })).catch((FF => {
            console.error("Failed to list studio replays", FF), HF || vF({
              status: "error",
              message: (0, MF.o)(FF, pF("studio:replaysLoadFailed"))
            })
          })), () => {
            HF = !0
          }
        }), [FF]), oF
      }(oF, WF), [zF, CF] = (0, XF.l)(), qF = (0, MF.O)(zF.get(Xp)), gF = (0, MF.L)(zF.get(Qp)), iF = zF.get(Yp), lF = "loaded" === KF.status ? (0, MF.c)(KF.value.recordings, qF, gF) : [], sF = "loaded" === KF.status ? (0, MF.U)(KF.value.recordings, lF, iF) : [], yF = null !== (jF = null !== iF && void 0 !== iF ? iF : null === (pF = sF[0]) || void 0 === pF ? void 0 : pF.recordingId) && void 0 !== jF ? jF : null, [JF, RF] = (0, HF.useState)(iF), [DF, hF] = (0, HF.useState)(!1), bF = (0, HF.useRef)(null), OF = (0, HF.useRef)(null !== iF), LF = (0, HF.useRef)(null);

      function xF(FF) {
        FF === JF && FF === yF || (LF.current = null, OF.current = !0, hF(!0), RF(FF), CF((jF => {
          (0, XF.h)(jF, Yp, FF)
        }), {
          push: !0
        }))
      }

      function fF(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        yF !== JF && (LF.current = yF), CF((pF => {
          (0, XF.h)(pF, Yp, yF), (0, XF.h)(pF, Xp, (0, MF.h)(FF)), jF && (0, XF.h)(pF, Qp, null)
        }))
      }
      if ((0, HF.useEffect)((() => {
          null !== iF && iF !== LF.current && RF(iF)
        }), [iF]), (0, HF.useEffect)((() => {
          OF.current && null !== bF.current && (OF.current = !1, bF.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [JF, KF.status]), "loading" === KF.status) return (0, ZF.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, ZF.jsx)(QF.b, {})
      });
      if ("error" === KF.status) return (0, ZF.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, ZF.jsx)(IF.e, {
          name: "face-dizzy"
        }), KF.message]
      });
      const {
        recordings: aF,
        dailyQuota: VF
      } = KF.value;
      if (0 === aF.length) return (0, ZF.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, ZF.jsx)(IF.e, {
          name: "video"
        }), tF(0 === VF ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const EF = MF.Q.filter((FF => aF.some((jF => (0, MF.K)(jF, FF))))),
        dF = yF !== JF;
      return (0, ZF.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, ZF.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== gF && (0, ZF.jsxs)(mF.O, {
            active: !0,
            onClick: () => {
              fF(qF, !0)
            },
            children: [tF("studio:replaysFilterEndedAt", {
              minutes: (0, TF.A)(gF.minute, gF.orLonger ? gF.minute : 1 / 0)
            }), (0, ZF.jsx)(IF.e, {
              name: "xmark"
            })]
          }), EF.map((FF => (0, ZF.jsx)(mF.O, {
            active: qF.includes(FF),
            onClick: () => {
              ! function(FF) {
                fF(qF.includes(FF) ? qF.filter((jF => jF !== FF)) : [...qF, FF])
              }(FF)
            },
            children: tF(mp[FF])
          }, FF))), VF > 0 && (0, ZF.jsx)("span", {
            className: "StudioReplaysQuota",
            children: tF("studio:replaysQuota", {
              count: VF
            })
          })]
        }), (0, ZF.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, ZF.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === lF.length && (0, ZF.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [tF("studio:replaysNoMatch"), (0, ZF.jsx)(mF.O, {
                onClick: () => {
                  fF([], !0)
                },
                children: tF("studio:replaysClearFilters")
              })]
            }), sF.map((FF => (0, ZF.jsx)(Mp, {
              item: FF,
              selected: FF.recordingId === yF,
              onSelect: () => {
                xF(FF.recordingId)
              }
            }, FF.recordingId)))]
          }), null !== yF && (0, ZF.jsxs)("div", {
            ref: bF,
            className: vF()("StudioReplayViewer", {
              StudioReplayViewerWaiting: dF
            }),
            children: [!dF && (0, ZF.jsx)(bp, {
              gameAnalyticsId: oF,
              recordingId: yF,
              userContext: WF,
              autoPlay: DF
            }, yF), dF && (0, ZF.jsx)(Op, {
              onPlay: () => {
                xF(yF)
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