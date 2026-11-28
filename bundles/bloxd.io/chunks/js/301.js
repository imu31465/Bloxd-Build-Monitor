export const id = 301;
export const ids = [301];
export const modules = {
  42462: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      default: () => Qc
    });
    var eJ = cJ(45),
      sJ = cJ(1116),
      nJ = cJ.n(sJ);
    const WJ = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      PJ = 3e3;

    function xJ(JJ) {
      return JJ.down && JJ.inPlay && !JJ.bound
    }

    function FJ(JJ, ZJ) {
      let cJ = 0,
        eJ = JJ.length;
      for (; cJ < eJ;) {
        const sJ = cJ + eJ >> 1;
        JJ[sJ].atMs <= ZJ ? cJ = sJ + 1 : eJ = sJ
      }
      return cJ - 1
    }

    function iJ(JJ) {
      let {
        code: ZJ,
        unbound: cJ
      } = JJ;
      return `${ZJ}:${cJ}`
    }

    function hJ(JJ, ZJ) {
      return ZJ[1] - JJ[1] || (JJ[0] < ZJ[0] ? -1 : 1)
    }
    const SJ = {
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

    function RJ(JJ) {
      var ZJ;
      const cJ = SJ[JJ];
      if (void 0 !== cJ) return cJ;
      const eJ = null !== (ZJ = /^(?:Key|Digit)(.)$/.exec(JJ)) && void 0 !== ZJ ? ZJ : /^Numpad(.+)$/.exec(JJ);
      return null !== eJ ? JJ.startsWith("Numpad") ? `Num ${eJ[1]}` : eJ[1] : JJ
    }
    const CJ = 250,
      tJ = 60;
    var gJ = cJ(1317);
    const pJ = 6;

    function qJ(JJ) {
      const ZJ = Math.max(0, Math.floor(JJ / 1e3)),
        cJ = Math.floor(ZJ / 3600),
        eJ = Math.floor(ZJ % 3600 / 60),
        sJ = String(ZJ % 60).padStart(2, "0");
      return cJ > 0 ? `${cJ}:${String(eJ).padStart(2,"0")}:${sJ}` : `${eJ}:${sJ}`
    }

    function jJ(JJ, ZJ) {
      return getComputedStyle(JJ).getPropertyValue(ZJ).trim()
    }

    function IJ(JJ, ZJ) {
      switch (JJ.kind) {
        case "note":
          return JJ.label;
        case "hidden":
          return ZJ.tabHidden;
        default:
          return ZJ[JJ.kind]
      }
    }

    function wJ(JJ) {
      let {
        draw: ZJ,
        className: cJ
      } = JJ;
      const sJ = (0, eJ.useRef)(null);
      return (0, eJ.useEffect)((() => {
        const JJ = sJ.current,
          cJ = JJ.getContext("2d");
        if (null === ZJ || null === cJ) return;
        const {
          clientWidth: eJ,
          clientHeight: nJ
        } = JJ, WJ = window.devicePixelRatio;
        JJ.width = Math.round(eJ * WJ), JJ.height = Math.round(nJ * WJ), cJ.setTransform(WJ, 0, 0, WJ, 0, 0), ZJ(cJ, eJ, nJ, JJ)
      }), [ZJ]), (0, gJ.jsx)("canvas", {
        ref: sJ,
        className: cJ
      })
    }

    function LJ(JJ) {
      let {
        controller: ZJ,
        frames: cJ,
        input: sJ,
        markers: nJ,
        inactiveRanges: WJ,
        videoGaps: FJ,
        labels: iJ
      } = JJ;
      const {
        timeline: SJ
      } = ZJ, LJ = (0, eJ.useRef)(null), [AJ, bJ] = (0, eJ.useState)(0), [EJ, HJ] = (0, eJ.useState)(null), aJ = (0, eJ.useRef)(null), vJ = Math.max(1, SJ.durationMs);
      ! function(JJ, ZJ, cJ) {
        (0, eJ.useEffect)((() => {
          let eJ = 0,
            sJ = NaN;
          const nJ = () => {
            var WJ;
            eJ = requestAnimationFrame(nJ);
            const PJ = (null !== (WJ = ZJ.current) && void 0 !== WJ ? WJ : JJ.getPositionMs()) / Math.max(1, JJ.timeline.durationMs) * 100;
            PJ !== sJ && (sJ = PJ, cJ.current.style.setProperty("--brv-position", `${PJ}%`))
          };
          return nJ(), () => {
            cancelAnimationFrame(eJ)
          }
        }), [JJ])
      }(ZJ, aJ, LJ), (0, eJ.useEffect)((() => {
        const JJ = LJ.current,
          ZJ = new ResizeObserver((() => {
            bJ(JJ.clientWidth)
          }));
        return ZJ.observe(JJ), () => {
          ZJ.disconnect()
        }
      }), []);
      const zJ = (0, eJ.useMemo)((() => 0 === AJ ? null : function(JJ, ZJ, cJ) {
          const eJ = Math.max(1, Math.min(cJ, Math.floor(ZJ.durationMs / CJ))),
            sJ = ZJ.durationMs / eJ,
            nJ = new Array(eJ).fill(0);
          for (const WJ of JJ) ZJ.contains(WJ.atMs) && nJ[Math.min(eJ - 1, Math.floor(ZJ.toPosition(WJ.atMs) / sJ))]++;
          return {
            bucketMs: sJ,
            fps: nJ.map((JJ => 0 === JJ ? null : 1e3 * JJ / sJ))
          }
        }(cJ, SJ, Math.round(AJ))), [cJ, SJ, AJ]),
        QJ = ZJ.lowFps,
        VJ = (0, eJ.useMemo)((() => null === zJ ? null : (JJ, ZJ, cJ, eJ) => {
          ! function(JJ, ZJ, cJ, eJ, sJ, nJ) {
            JJ.clearRect(0, 0, cJ, eJ);
            const WJ = cJ / ZJ.fps.length;
            ZJ.fps.forEach(((ZJ, cJ) => {
              if (null === ZJ) return;
              const PJ = Math.max(1, Math.min(ZJ, tJ) / tJ * eJ);
              JJ.fillStyle = ZJ < sJ ? nJ.lowFps : nJ.fps, JJ.fillRect(cJ * WJ, eJ - PJ, Math.max(1, WJ), PJ)
            }))
          }(JJ, zJ, ZJ, cJ, QJ, {
            fps: jJ(eJ, "--brv-fps"),
            lowFps: jJ(eJ, "--brv-low-fps")
          })
        }), [zJ, QJ]),
        GJ = (0, eJ.useMemo)((() => {
          if (0 === AJ || !sJ.inputRecorded) return null;
          const JJ = function(JJ, ZJ, cJ) {
            const eJ = Math.max(1, ZJ.durationMs) / cJ,
              sJ = new Array(cJ).fill(0),
              nJ = new Array(cJ).fill(0);
            for (const WJ of JJ) {
              if (!WJ.down || !ZJ.contains(WJ.atMs)) continue;
              const JJ = Math.min(cJ - 1, Math.floor(ZJ.toPosition(WJ.atMs) / eJ));
              sJ[JJ]++, xJ(WJ) && nJ[JJ]++
            }
            return {
              presses: sJ,
              unbound: nJ
            }
          }(sJ.keys, SJ, Math.max(1, Math.round(AJ)));
          return (ZJ, cJ, eJ, sJ) => {
            ! function(JJ, ZJ, cJ, eJ, sJ) {
              JJ.clearRect(0, 0, cJ, eJ);
              const nJ = cJ / ZJ.presses.length;
              ZJ.presses.forEach(((cJ, WJ) => {
                if (0 === cJ) return;
                const PJ = ZJ.unbound[WJ] > 0;
                JJ.globalAlpha = PJ ? 1 : Math.min(1, .35 + .15 * cJ), JJ.fillStyle = PJ ? sJ.unbound : sJ.presses, JJ.fillRect(WJ * nJ, 0, Math.max(PJ ? 2 : 1, nJ), eJ)
              })), JJ.globalAlpha = 1
            }(ZJ, JJ, cJ, eJ, {
              presses: jJ(sJ, "--brv-key-press"),
              unbound: jJ(sJ, "--brv-key-unbound")
            })
          }
        }), [sJ, SJ, AJ]),
        kJ = (0, eJ.useMemo)((() => function(JJ) {
          const ZJ = [];
          for (const eJ of JJ) {
            var cJ;
            if (!xJ(eJ)) continue;
            let JJ = ZJ.at(-1);
            (void 0 === JJ || eJ.atMs - JJ.endMs > PJ) && (JJ = {
              startMs: eJ.atMs,
              endMs: eJ.atMs,
              counts: new Map
            }, ZJ.push(JJ)), JJ.endMs = eJ.atMs, JJ.counts.set(eJ.code, (null !== (cJ = JJ.counts.get(eJ.code)) && void 0 !== cJ ? cJ : 0) + 1)
          }
          return ZJ.map((JJ => {
            let {
              startMs: ZJ,
              endMs: cJ,
              counts: eJ
            } = JJ;
            return {
              startMs: ZJ,
              endMs: cJ,
              keys: [...eJ].sort(hJ)
            }
          }))
        }(sJ.keys.filter((JJ => SJ.contains(JJ.atMs))))), [sJ.keys, SJ]),
        dJ = JJ => SJ.toPosition(JJ) / vJ * 100,
        MJ = JJ => dJ(JJ) / 100 * AJ,
        YJ = JJ => {
          const ZJ = LJ.current.getBoundingClientRect();
          return {
            px: JJ - ZJ.left,
            positionMs: Math.max(0, Math.min(ZJ.width, JJ - ZJ.left)) / ZJ.width * vJ
          }
        },
        uJ = null === EJ || 0 === AJ ? null : {
          px: EJ,
          positionMs: Math.max(0, Math.min(AJ, EJ)) / AJ * vJ
        },
        OJ = null === uJ || null === zJ ? null : function(JJ, ZJ) {
          const cJ = Math.max(0, Math.min(JJ.fps.length - 1, Math.floor(ZJ / JJ.bucketMs))),
            eJ = JJ.fps[cJ];
          return null === eJ ? null : Math.round(eJ)
        }(zJ, uJ.positionMs),
        KJ = null !== uJ && FJ.some((JJ => uJ.px >= MJ(JJ.startMs) && uJ.px < MJ(JJ.endMs))),
        lJ = null === uJ ? void 0 : nJ.find((JJ => {
          var ZJ;
          return uJ.px >= MJ(JJ.atMs) - pJ && uJ.px <= MJ(null !== (ZJ = JJ.endMs) && void 0 !== ZJ ? ZJ : JJ.atMs) + pJ
        })),
        NJ = null === uJ ? void 0 : kJ.find((JJ => uJ.px >= MJ(JJ.startMs) - pJ && uJ.px <= MJ(JJ.endMs) + pJ));
      return (0, gJ.jsxs)("div", {
        ref: LJ,
        className: sJ.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: JJ => {
          JJ.currentTarget.setPointerCapture(JJ.pointerId);
          const ZJ = YJ(JJ.clientX);
          HJ(ZJ.px), aJ.current = ZJ.positionMs
        },
        onPointerMove: JJ => {
          const ZJ = YJ(JJ.clientX);
          HJ(ZJ.px), null !== aJ.current && (aJ.current = ZJ.positionMs)
        },
        onPointerUp: JJ => {
          null !== aJ.current && (ZJ.seekToPosition(YJ(JJ.clientX).positionMs), aJ.current = null)
        },
        onPointerCancel: () => {
          aJ.current = null, HJ(null)
        },
        onPointerLeave: () => {
          HJ(null)
        },
        children: [(0, gJ.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, gJ.jsx)(wJ, {
            draw: VJ,
            className: "brv-seekbar-canvas"
          }), WJ.map((JJ => {
            const ZJ = dJ(JJ.startMs);
            return (0, gJ.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${ZJ}%`,
                width: dJ(JJ.endMs) - ZJ + "%"
              }
            }, JJ.startMs)
          })), FJ.map((JJ => {
            const ZJ = dJ(JJ.startMs);
            return (0, gJ.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${ZJ}%`,
                width: dJ(JJ.endMs) - ZJ + "%"
              }
            }, JJ.startMs)
          })), (0, gJ.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== uJ && (0, gJ.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: uJ.px
            }
          })]
        }), sJ.inputRecorded && (0, gJ.jsx)(wJ, {
          draw: GJ,
          className: "brv-seekbar-input"
        }), (0, gJ.jsx)("div", {
          className: "brv-seekbar-markers",
          children: nJ.map(((JJ, ZJ) => {
            var cJ;
            const eJ = dJ(JJ.atMs),
              sJ = void 0 !== JJ.endMs;
            return (0, gJ.jsx)("div", {
              className: `brv-marker brv-marker-${JJ.kind}${sJ?" brv-marker-range":""}`,
              style: {
                left: `${eJ}%`,
                width: sJ ? dJ(null !== (cJ = JJ.endMs) && void 0 !== cJ ? cJ : JJ.atMs) - eJ + "%" : void 0
              }
            }, ZJ)
          }))
        }), (0, gJ.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== uJ && (0, gJ.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: uJ.px
          },
          children: [qJ(uJ.positionMs), null !== OJ && ` \xb7 ${iJ.fps(OJ)}`, void 0 !== lJ && ` \xb7 ${IJ(lJ,iJ)}`, KJ && ` \xb7 ${iJ.videoGap}`, void 0 !== NJ && ` \xb7 ${iJ.unboundKeys((yJ=NJ.keys,yJ.map((JJ=>{let[ZJ,cJ]=JJ;return cJ>1?`${RJ(ZJ)} \xd7${cJ}`:RJ(ZJ)})).join(", ")))}`]
        })]
      });
      var yJ
    }
    var AJ = cJ(5499),
      bJ = cJ(1201),
      EJ = cJ(5375),
      HJ = cJ(1400),
      aJ = cJ(1536),
      vJ = cJ(1409),
      zJ = cJ(7574),
      QJ = cJ(6082),
      VJ = cJ(6076);
    const GJ = [.5, 1, 2, 4, 8, 16];
    var kJ = cJ(42467);

    function dJ(JJ) {
      const ZJ = JJ.filter((JJ => JJ.endMs > JJ.startMs)).sort(((JJ, ZJ) => JJ.startMs - ZJ.startMs)),
        cJ = [];
      for (const eJ of ZJ) {
        const JJ = cJ.at(-1);
        void 0 !== JJ && eJ.startMs <= JJ.endMs ? JJ.endMs = Math.max(JJ.endMs, eJ.endMs) : cJ.push({
          ...eJ
        })
      }
      return cJ
    }
    class MJ {
      constructor(JJ) {
        this.Mg = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.Mg = dJ(JJ), this.positionStarts = [];
        let ZJ = 0;
        for (const cJ of this.Mg) this.positionStarts.push(ZJ), ZJ += cJ.endMs - cJ.startMs;
        this.durationMs = ZJ
      }
      get startMs() {
        var JJ, ZJ;
        return null !== (JJ = null === (ZJ = this.Mg[0]) || void 0 === ZJ ? void 0 : ZJ.startMs) && void 0 !== JJ ? JJ : 0
      }
      get endMs() {
        var JJ, ZJ;
        return null !== (JJ = null === (ZJ = this.Mg.at(-1)) || void 0 === ZJ ? void 0 : ZJ.endMs) && void 0 !== JJ ? JJ : 0
      }
      toPosition(JJ) {
        for (let ZJ = 0; ZJ < this.Mg.length; ZJ++) {
          const cJ = this.Mg[ZJ];
          if (JJ < cJ.endMs) return this.positionStarts[ZJ] + Math.max(0, JJ - cJ.startMs)
        }
        return this.durationMs
      }
      toTime(JJ) {
        const ZJ = Math.max(0, Math.min(this.durationMs, JJ));
        for (let cJ = this.Mg.length - 1; cJ >= 0; cJ--)
          if (ZJ >= this.positionStarts[cJ]) return this.Mg[cJ].startMs + (ZJ - this.positionStarts[cJ]);
        return this.startMs
      }
      contains(JJ) {
        return this.Mg.some((ZJ => JJ >= ZJ.startMs && JJ < ZJ.endMs))
      }
      nextPlayableTime(JJ) {
        for (const ZJ of this.Mg) {
          if (JJ < ZJ.startMs) return ZJ.startMs;
          if (JJ < ZJ.endMs) return JJ
        }
        return null
      }
    }

    function YJ(JJ) {
      return [...JJ].sort(((JJ, ZJ) => JJ.startMs - ZJ.startMs))
    }

    function uJ(JJ, ZJ) {
      let cJ = 1 / 0,
        eJ = -1 / 0;
      const sJ = JJ => {
        cJ = Math.min(cJ, JJ), eJ = Math.max(eJ, JJ)
      };
      for (const nJ of [...JJ.videoSegments, ...JJ.telemetryChunks]) sJ(nJ.startMs), sJ(nJ.endMs);
      for (const nJ of JJ.domEvents) sJ(ZJ.toEpoch(nJ.timestamp));
      return cJ < eJ ? {
        startMs: cJ,
        endMs: eJ
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class OJ {
      constructor(JJ, ZJ) {
        this.wallNowMs = ZJ, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = JJ, this.anchorWallMs = ZJ()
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
      timeAtWall(JJ) {
        return this.playingState ? this.anchorTimeMs + (JJ - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(JJ) {
        this.anchorTimeMs = JJ, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(JJ) {
        this.reanchor(), this.speedState = JJ
      }
      reanchor() {
        const JJ = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(JJ), this.anchorWallMs = JJ
      }
    }
    const KJ = "bloxd-clock";
    class lJ {
      constructor(JJ) {
        this.samples = void 0, this.samples = [];
        for (const cJ of JJ) {
          var ZJ;
          const JJ = cJ.data;
          cJ.type === kJ.b.Custom && (null === JJ || void 0 === JJ ? void 0 : JJ.tag) === KJ && "number" === typeof(null === (ZJ = JJ.payload) || void 0 === ZJ ? void 0 : ZJ.epochMs) && this.samples.push({
            domMs: cJ.timestamp,
            offsetMs: JJ.payload.epochMs - cJ.timestamp
          })
        }
        this.samples.sort(((JJ, ZJ) => JJ.domMs - ZJ.domMs))
      }
      toEpoch(JJ) {
        return JJ + this.offsetAtDom(JJ)
      }
      toDom(JJ) {
        return JJ - this.offsetAtDom(JJ)
      }
      offsetAtDom(JJ) {
        var ZJ, cJ;
        let eJ = 0,
          sJ = this.samples.length - 1;
        for (; eJ < sJ;) {
          const ZJ = Math.ceil((eJ + sJ) / 2);
          this.samples[ZJ].domMs <= JJ ? eJ = ZJ : sJ = ZJ - 1
        }
        return null !== (ZJ = null === (cJ = this.samples[eJ]) || void 0 === cJ ? void 0 : cJ.offsetMs) && void 0 !== ZJ ? ZJ : 0
      }
    }
    const NJ = new Set([kJ.e.MouseMove, kJ.e.MouseInteraction, kJ.e.Scroll, kJ.e.Input, kJ.e.TouchMove, kJ.e.Drag]),
      yJ = "bloxd-active",
      DJ = "player_death",
      BJ = "error",
      rJ = {
        $exception: "error",
        [BJ]: "error",
        death: "death",
        [DJ]: "death"
      };

    function mJ(JJ, ZJ, cJ) {
      return function(JJ, ZJ) {
        const cJ = [];
        for (const eJ of JJ) {
          let JJ = eJ.startMs;
          for (const sJ of ZJ) sJ.endMs <= JJ || sJ.startMs >= eJ.endMs || (sJ.startMs > JJ && cJ.push({
            startMs: JJ,
            endMs: sJ.startMs
          }), JJ = Math.max(JJ, sJ.endMs));
          JJ < eJ.endMs && cJ.push({
            startMs: JJ,
            endMs: eJ.endMs
          })
        }
        return cJ
      }(function(JJ) {
        const ZJ = [];
        for (const cJ of JJ) {
          const JJ = ZJ.at(-1);
          void 0 !== JJ && cJ.atMs - JJ.endMs <= 5e3 ? JJ.endMs = cJ.atMs : ZJ.push({
            startMs: cJ.atMs,
            endMs: cJ.atMs
          })
        }
        return ZJ
      }(JJ), dJ([...ZJ, ...cJ])).filter((JJ => JJ.endMs - JJ.startMs >= 1e3))
    }

    function fJ(JJ) {
      var ZJ, cJ, eJ;
      return JJ.type === kJ.b.IncrementalSnapshot ? NJ.has(null !== (cJ = null === (eJ = JJ.data) || void 0 === eJ ? void 0 : eJ.source) && void 0 !== cJ ? cJ : -1) : JJ.type === kJ.b.Custom && (null === (ZJ = JJ.data) || void 0 === ZJ ? void 0 : ZJ.tag) === yJ
    }

    function XJ(JJ, ZJ) {
      const cJ = [];
      for (const WJ of JJ)
        if (WJ.type === kJ.b.Custom) {
          var eJ;
          const JJ = null === (eJ = WJ.data) || void 0 === eJ ? void 0 : eJ.tag,
            sJ = void 0 === JJ ? void 0 : rJ[JJ];
          void 0 !== sJ && cJ.push({
            kind: sJ,
            atMs: ZJ.toEpoch(WJ.timestamp)
          })
        } else if (WJ.type === kJ.b.Plugin) {
        var sJ, nJ;
        const JJ = WJ.data;
        "rrweb/console@1" !== (null === JJ || void 0 === JJ ? void 0 : JJ.plugin) || "error" !== (null === (sJ = JJ.payload) || void 0 === sJ ? void 0 : sJ.level) && "assert" !== (null === (nJ = JJ.payload) || void 0 === nJ ? void 0 : nJ.level) || cJ.push({
          kind: "error",
          atMs: ZJ.toEpoch(WJ.timestamp)
        })
      }
      return cJ
    }
    const UJ = 3e6;
    class TJ {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UJ;
        this.fetchUrls = JJ, this.onUrls = ZJ, this.wallNowMs = cJ, this.refreshableAfterMs = eJ, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = cJ()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const JJ = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        JJ > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), JJ) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(JJ) {
        this.inFlight = !0;
        const ZJ = this.wallNowMs();
        this.lastRefreshWallMs = ZJ;
        let cJ = !1;
        JJ().then((JJ => {
          this.destroyed || (this.urlsFetchedAtWallMs = ZJ, this.onUrls(JJ))
        })).catch((JJ => {
          console.error("Failed to refresh the replay's URLs.", JJ), cJ = !0
        })).finally((() => {
          this.inFlight = !1, cJ && this.request()
        }))
      }
    }
    class oJ {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UJ;
        this.source = JJ, this.description = ZJ, this.wallNowMs = cJ, this.refreshableAfterMs = eJ, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(JJ) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const ZJ = this.wallNowMs();
        for (const cJ of JJ) this.entries.set(cJ.sequence, {
          urls: cJ,
          fetchedAtWallMs: ZJ
        })
      }
      get(JJ) {
        const ZJ = this.getFresh(JJ);
        return null !== ZJ ? ZJ : null === this.source || this.unavailable.has(JJ) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(JJ) {
        return null === this.getFresh(JJ) && !this.unavailable.has(JJ)
      }
      request(JJ) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const ZJ = JJ.filter((JJ => this.needs(JJ)));
        ZJ.length > 0 && this.fetch(this.source, ZJ.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(JJ) {
        const ZJ = this.entries.get(JJ);
        return void 0 === ZJ ? null : null === this.source || this.wallNowMs() - ZJ.fetchedAtWallMs < this.refreshableAfterMs ? ZJ.urls : null
      }
      fetch(JJ, ZJ) {
        this.inFlight = !0;
        const cJ = this.wallNowMs();
        JJ.load(ZJ).then((JJ => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const eJ = new Set;
          for (const ZJ of JJ) this.entries.set(ZJ.sequence, {
            urls: ZJ,
            fetchedAtWallMs: cJ
          }), eJ.add(ZJ.sequence);
          for (const cJ of ZJ) eJ.has(cJ) || (console.warn(`Replay sequence ${cJ} has no ${this.description}.`), this.unavailable.add(cJ))
        })).catch((JJ => {
          console.error(`Failed to fetch the replay's ${this.description}.`, JJ), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class JZ {
      constructor(JJ, ZJ, cJ, eJ) {
        let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          WJ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : UJ;
        this.load = ZJ, this.onLoaded = cJ, this.onFailed = eJ, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = ZZ([]), this.hidden = [], this.destroyed = !1, this.chunks = [...JJ].sort(((JJ, ZJ) => JJ.startMs - ZJ.startMs)).map((JJ => ({
          chunk: JJ,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new oJ(sJ, "telemetry URLs", nJ, WJ), this.urls.reset(eZ(JJ))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((JJ => "loaded" === JJ.status)).length
      }
      update(JJ, ZJ, cJ) {
        if (null === this.load || this.destroyed) return;
        const eJ = ZJ.toPosition(JJ),
          sJ = ZJ.toTime(eJ - 1e4),
          nJ = ZJ.toTime(eJ + 6e4 * Math.max(1, cJ)),
          WJ = ZJ.toTime(eJ + 12e4 * Math.max(1, cJ)),
          PJ = this.chunks.filter((JJ => "idle" === JJ.status && JJ.chunk.endMs >= sJ && JJ.chunk.startMs <= WJ)).sort(((ZJ, cJ) => sZ(JJ, ZJ.chunk) - sZ(JJ, cJ.chunk)));
        this.urls.request(PJ.flatMap((JJ => {
          var ZJ;
          let {
            chunk: cJ
          } = JJ;
          return null !== (ZJ = cJ.sequence) && void 0 !== ZJ ? ZJ : []
        })));
        for (const xJ of PJ) {
          if (this.loading >= 3) return;
          const JJ = xJ.chunk.startMs <= nJ ? this.getUrl(xJ.chunk) : null;
          null !== JJ && this.startLoad(xJ, JJ, this.load)
        }
      }
      replaceUrls(JJ) {
        this.urls.reset(eZ(JJ));
        for (const ZJ of this.chunks) {
          const cJ = JJ.find((JJ => JJ.startMs === ZJ.chunk.startMs && JJ.endMs === ZJ.chunk.endMs));
          void 0 !== cJ && (ZJ.chunk = cJ, "failed" === ZJ.status && (ZJ.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(JJ) {
        var ZJ;
        if (void 0 === JJ.sequence) return null !== (ZJ = JJ.url) && void 0 !== ZJ ? ZJ : null;
        const cJ = this.urls.get(JJ.sequence);
        return "string" === typeof cJ ? null : cJ.url
      }
      startLoad(JJ, ZJ, cJ) {
        JJ.status = "loading", JJ.attempts++, this.loading++, cJ(ZJ).then((ZJ => {
          this.destroyed || (JJ.status = "loaded", JJ.telemetry = ZJ, this.merge(), this.onLoaded())
        })).catch((ZJ => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${JJ.chunk.startMs}-${JJ.chunk.endMs}.`, ZJ), JJ.status = JJ.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const JJ = [];
        let ZJ = !1;
        for (const eJ of this.chunks) {
          const cJ = JJ.at(-1);
          if (null === eJ.telemetry) {
            ZJ = !1;
            continue
          }
          const sJ = cZ(eJ.telemetry, eJ.chunk);
          void 0 !== cJ && ZJ && eJ.chunk.startMs <= cJ.endMs + 1e3 ? (cJ.telemetry.push(sJ), cJ.endMs = eJ.chunk.endMs) : (JJ.push({
            telemetry: [sJ],
            endMs: eJ.chunk.endMs
          }), ZJ = !0)
        }
        const cJ = JJ.map((JJ => function(JJ, ZJ) {
          const cJ = JJ.actions.at(-1);
          if (void 0 === cJ || 0 === cJ.bits) return JJ;
          return {
            ...JJ,
            actions: [...JJ.actions, {
              atMs: ZJ,
              bits: 0
            }]
          }
        }(ZZ(JJ.telemetry), JJ.endMs)));
        this.merged = ZZ(cJ), this.hidden = cJ.flatMap(((ZJ, cJ) => function(JJ, ZJ) {
          const cJ = [];
          let eJ = null;
          for (const {
              atMs: sJ,
              event: nJ
            }
            of JJ.events) "hidden" === nJ && null === eJ ? eJ = sJ : "visible" === nJ && null !== eJ && (cJ.push({
            startMs: eJ,
            endMs: sJ
          }), eJ = null);
          return null !== eJ && cJ.push({
            startMs: eJ,
            endMs: ZJ
          }), dJ(cJ)
        }(ZJ, JJ[cJ].endMs)))
      }
    }

    function ZZ(JJ) {
      return {
        inputRecorded: JJ.some((JJ => JJ.keys.length > 0)),
        frames: JJ.flatMap((JJ => JJ.frames)),
        states: JJ.flatMap((JJ => JJ.states)),
        events: JJ.flatMap((JJ => JJ.events)),
        actions: JJ.flatMap((JJ => JJ.actions)),
        keys: JJ.flatMap((JJ => JJ.keys))
      }
    }

    function cZ(JJ, ZJ) {
      const {
        actions: cJ
      } = JJ;
      return !JJ.inputRecorded || cJ.length > 0 && cJ[0].atMs <= ZJ.startMs + 1 ? JJ : {
        ...JJ,
        actions: [{
          atMs: ZJ.startMs,
          bits: 0
        }, ...cJ]
      }
    }

    function eZ(JJ) {
      return JJ.flatMap((JJ => {
        let {
          sequence: ZJ,
          url: cJ
        } = JJ;
        return void 0 === ZJ || void 0 === cJ ? [] : [{
          sequence: ZJ,
          url: cJ
        }]
      }))
    }

    function sZ(JJ, ZJ) {
      return JJ < ZJ.startMs ? ZJ.startMs - JJ : JJ > ZJ.endMs ? 2 * (JJ - ZJ.endMs) : 0
    }
    class nZ {
      constructor(JJ, ZJ, cJ, eJ) {
        this.data = JJ, this.domClock = ZJ, this.timeline = cJ, this.options = eJ, this.telemetry = void 0, this.activityTimes = void 0, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.activityTimes = function(JJ, ZJ) {
          return JJ.filter(fJ).map((JJ => ZJ.toEpoch(JJ.timestamp)))
        }(JJ.domEvents, ZJ), this.telemetry = new JZ(JJ.telemetryChunks, eJ.loadTelemetryChunk, (() => {
          this.rebuild()
        }), eJ.onTelemetryFailed, eJ.telemetryUrls), this.rebuild()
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
      update(JJ, ZJ) {
        this.telemetry.update(JJ, this.timeline, ZJ)
      }
      replaceTelemetryUrls(JJ) {
        this.telemetry.replaceUrls(JJ)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(JJ) {
        return this.telemetry.hiddenRanges.some(WZ(JJ))
      }
      isVideoGapAt(JJ) {
        return this.videoGapRanges.some(WZ(JJ))
      }
      rebuild() {
        const JJ = this.telemetry.telemetry,
          ZJ = this.telemetry.hiddenRanges;
        this.videoGapRanges = mJ(JJ.frames, this.data.videoSegments, ZJ), this.inactiveRangeList = function(JJ, ZJ, cJ, eJ) {
          const sJ = [...ZJ];
          if (JJ.length > 0) {
            const ZJ = [cJ.startMs, ...JJ, cJ.endMs];
            for (let JJ = 1; JJ < ZJ.length; JJ++) {
              const cJ = ZJ[JJ - 1],
                nJ = ZJ[JJ] - 1e3;
              nJ - cJ >= eJ && sJ.push({
                startMs: cJ,
                endMs: nJ
              })
            }
          }
          return dJ(sJ).filter((JJ => JJ.endMs - JJ.startMs >= eJ))
        }(this.activityTimes, ZJ, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(JJ) {
          const {
            timeline: ZJ
          } = JJ;
          return [...XJ(JJ.domEvents, JJ.domClock), ...JJ.telemetry.events.filter((JJ => {
            let {
              event: ZJ
            } = JJ;
            return "contextLost" === ZJ
          })).map((JJ => {
            let {
              atMs: ZJ
            } = JJ;
            return {
              kind: "graphicsCrash",
              atMs: ZJ
            }
          })), ...JJ.hidden.map((JJ => ({
            kind: "hidden",
            atMs: JJ.startMs,
            endMs: JJ.endMs
          }))), ...JJ.extraMarkers].filter((JJ => JJ.atMs >= ZJ.startMs && JJ.atMs <= ZJ.endMs && (ZJ.contains(JJ.atMs) || ZJ.contains(JJ.atMs - 1)))).sort(((JJ, ZJ) => JJ.atMs - ZJ.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: JJ,
          extraMarkers: this.data.markers,
          hidden: ZJ,
          timeline: this.timeline
        })
      }
    }

    function WZ(JJ) {
      return ZJ => JJ >= ZJ.startMs && JJ < ZJ.endMs
    }
    class PZ {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (JJ, ZJ, cJ) => {
            let {
              replayer: eJ
            } = cJ;
            this.record(JJ), ZJ && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(eJ)
            })))
          }
        }
      }
      settle(JJ) {
        const ZJ = JJ.iframe.contentDocument;
        if (null === ZJ || void 0 === ZJ || !ZJ.documentElement.classList.contains("rrweb-paused")) return;
        const cJ = JJ.getMetaData().startTime + JJ.getCurrentTime();
        ! function(JJ, ZJ, cJ, eJ) {
          for (const sJ of JJ) {
            const JJ = sJ.effect,
              nJ = cJ.get(ZJ.getId(JJ.target)),
              WJ = void 0 === nJ ? 1 / 0 : eJ - nJ,
              PJ = Math.min(Math.max(WJ, Number(sJ.currentTime)), Number(JJ.getComputedTiming().endTime));
            Number.isFinite(PJ) && (sJ.currentTime = PJ)
          }
        }(ZJ.getAnimations(), JJ.getMirror(), this.addedAt, cJ)
      }
      record(JJ) {
        if (JJ.type === kJ.b.FullSnapshot) this.addedAt.clear();
        else if (JJ.type === kJ.b.IncrementalSnapshot && JJ.data.source === kJ.e.Mutation) {
          for (const {
              id: ZJ
            }
            of JJ.data.removes) this.addedAt.delete(ZJ);
          for (const {
              node: ZJ
            }
            of JJ.data.adds) this.addedAt.set(ZJ.id, JJ.timestamp)
        }
      }
    }
    const xZ = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      FZ = new Set(["srcset", "imagesrcset"]),
      iZ = new Set(["to", "from", "by", "values"]),
      hZ = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      SZ = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      RZ = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      CZ = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      tZ = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      gZ = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      pZ = /^data:image\/(?!svg)/i,
      qZ = "about:invalid";

    function jZ(JJ, ZJ) {
      let {
        hosts: cJ
      } = ZJ, eJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const sJ = JJ.trim();
      if (/[\\\u0000-\u001f]/.test(sJ)) return !1;
      if (!gZ.test(sJ)) return !0;
      let nJ;
      try {
        nJ = new URL(sJ.startsWith("//") ? `https:${sJ}` : sJ)
      } catch {
        return !1
      }
      return "data:" === nJ.protocol ? eJ ? "text/css" !== sJ.slice(5).split(/[,;]/)[0].trim().toLowerCase() : pZ.test(sJ) : "blob:" === nJ.protocol || ("http:" === nJ.protocol || "https:" === nJ.protocol) && cJ.some((JJ => nJ.hostname === JJ || nJ.hostname.endsWith(`.${JJ}`)))
    }

    function IZ(JJ, ZJ) {
      return JJ.replace(SZ, (function(JJ) {
        for (var cJ = arguments.length, eJ = new Array(cJ > 1 ? cJ - 1 : 0), sJ = 1; sJ < cJ; sJ++) eJ[sJ - 1] = arguments[sJ];
        if (jZ(eJ.slice(0, 7).find((JJ => "string" === typeof JJ)), ZJ, !0)) return JJ;
        const nJ = JJ.slice(0, 4).toLowerCase();
        return "url(" === nJ ? `url("${qZ}")` : "@imp" === nJ ? `@import "${qZ}"` : `"${qZ}"`
      }))
    }

    function wZ(JJ) {
      return tZ.test(JJ.replace(SZ, '""'))
    }

    function LZ(JJ) {
      let ZJ = "between";
      for (let cJ = 0; cJ < JJ.length; cJ++) {
        const eJ = JJ[cJ];
        if ("/" === eJ && "*" === JJ[cJ + 1]) {
          if (cJ = JJ.indexOf("*/", cJ + 2), -1 === cJ) return "open";
          cJ++, ZJ = "between"
        } else if ('"' === eJ || "'" === eJ) {
          for (cJ++; cJ < JJ.length && JJ[cJ] !== eJ && !/[\n\r\f]/.test(JJ[cJ]); cJ++) "\\" === JJ[cJ] && cJ++;
          if (cJ >= JJ.length) return "open";
          ZJ = "token"
        } else "\\" === eJ ? (cJ++, ZJ = "token") : ";" === eJ || "{" === eJ || "}" === eJ ? ZJ = "between" : /\s/.test(eJ) || (ZJ = "token")
      }
      return ZJ
    }

    function AZ(JJ, ZJ) {
      const cJ = IZ(JJ, ZJ);
      if (wZ(cJ) || "open" === LZ(cJ)) return "";
      if (!cJ.includes("\\")) return cJ;
      const eJ = function(JJ) {
        return JJ.replace(CZ, ((JJ, ZJ, cJ) => void 0 !== ZJ ? String.fromCodePoint(Math.min(parseInt(ZJ, 16), 1114111)) : null !== cJ && void 0 !== cJ ? cJ : ""))
      }(cJ);
      return IZ(eJ, ZJ) !== eJ || wZ(eJ) ? "" : cJ
    }

    function bZ(JJ, ZJ) {
      const cJ = RZ.test(JJ) ? AZ(JJ, ZJ) : JJ;
      return cJ.split("/* rr_split */").every((JJ => "between" === LZ(JJ))) ? cJ : ""
    }

    function EZ(JJ, ZJ, cJ) {
      if ("string" === typeof ZJ) {
        const eJ = JJ.toLowerCase();
        if (hZ.has(eJ)) return null;
        if (FZ.has(eJ)) return function(JJ, ZJ) {
          return JJ.split(",").every((JJ => {
            const cJ = JJ.trim().split(/\s+/)[0];
            return void 0 === cJ || "" === cJ || jZ(cJ, ZJ)
          }))
        }(ZJ, cJ) ? ZJ : null;
        if (iZ.has(eJ)) {
          return ZJ.split(";").every((JJ => jZ(JJ, cJ))) ? EZ("", ZJ, cJ) : null
        }
        return xZ.has(eJ) ? jZ(ZJ, cJ) ? ZJ : null : "_csstext" === eJ ? bZ(ZJ, cJ) : RZ.test(ZJ) ? AZ(ZJ, cJ) : ZJ
      }
      if (Array.isArray(ZJ)) return ZJ.map((JJ => EZ("", JJ, cJ)));
      if (null !== ZJ && "object" === typeof ZJ) {
        const eJ = "style" === JJ.toLowerCase(),
          sJ = {};
        for (const [JJ, WJ] of Object.entries(ZJ)) sJ[JJ] = EZ(eJ ? "" : JJ, WJ, cJ);
        const {
          id: nJ
        } = sJ;
        if ("number" === typeof nJ && cJ.styleTextIds.has(nJ))
          for (const JJ of ["textContent", "value"]) {
            const ZJ = sJ[JJ];
            "string" === typeof ZJ && (sJ[JJ] = bZ(ZJ, cJ))
          }
        return sJ
      }
      return ZJ
    }

    function HZ(JJ, ZJ) {
      const cJ = (JJ, eJ) => {
        if (null === JJ || "object" !== typeof JJ) return;
        const sJ = JJ;
        if (ZJ(sJ, eJ), Array.isArray(sJ.childNodes))
          for (const ZJ of sJ.childNodes) cJ(ZJ, sJ.id)
      };
      for (const eJ of JJ) {
        const JJ = eJ.data;
        if (eJ.type === kJ.b.FullSnapshot) cJ(null === JJ || void 0 === JJ ? void 0 : JJ.node, null);
        else if (eJ.type === kJ.b.IncrementalSnapshot && Array.isArray(null === JJ || void 0 === JJ ? void 0 : JJ.adds))
          for (const ZJ of JJ.adds) cJ(null === ZJ || void 0 === ZJ ? void 0 : ZJ.node, null === ZJ || void 0 === ZJ ? void 0 : ZJ.parentId)
      }
    }

    function aZ(JJ) {
      const ZJ = new Set,
        cJ = [];
      HZ(JJ, ((JJ, eJ) => {
        let {
          id: sJ,
          tagName: nJ
        } = JJ;
        "number" === typeof sJ && ("string" === typeof nJ && "style" === nJ.toLowerCase() && ZJ.add(sJ), cJ.push({
          id: sJ,
          parentId: eJ
        }))
      }));
      const eJ = new Set;
      for (const {
          id: sJ,
          parentId: nJ
        }
        of cJ) "number" === typeof nJ && ZJ.has(nJ) && eJ.add(sJ);
      return eJ
    }
    const vZ = {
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
      zZ = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      QZ = "(min-width: 0px)",
      VZ = "(not (min-width: 0px))",
      GZ = /@media\b[^{;]*/gi,
      kZ = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      dZ = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function MZ(JJ, ZJ) {
      return JJ.replace(GZ, (JJ => JJ.replace(kZ, ((JJ, cJ, eJ) => {
        const sJ = cJ.toLowerCase(),
          nJ = vZ[ZJ][sJ];
        if (void 0 === eJ) return "none" === nJ ? VZ : QZ;
        const WJ = eJ.toLowerCase();
        return zZ[sJ].includes(WJ) ? WJ === nJ ? QZ : VZ : JJ
      }))))
    }

    function YZ(JJ) {
      const ZJ = JJ.attributes,
        cJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.rel,
        eJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.href;
      return "link" === JJ.tagName && "string" === typeof cJ && cJ.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof eJ ? eJ : null
    }

    function uZ(JJ) {
      const ZJ = new Map;
      HZ(JJ, (JJ => {
        const cJ = YZ(JJ);
        null !== cJ && ZJ.set(JJ.id, cJ)
      }));
      const cJ = new Map;
      for (const sJ of JJ) {
        const JJ = sJ.data;
        if (sJ.type === kJ.b.IncrementalSnapshot && (null === JJ || void 0 === JJ ? void 0 : JJ.source) === kJ.e.Mutation)
          for (const sJ of null !== (eJ = JJ.attributes) && void 0 !== eJ ? eJ : []) {
            var eJ;
            const JJ = sJ.attributes._cssText,
              nJ = ZJ.get(sJ.id);
            "string" !== typeof JJ || void 0 === nJ || cJ.has(nJ) || cJ.set(nJ, JJ)
          }
      }
      return cJ
    }

    function OZ(JJ, ZJ, cJ) {
      var eJ;
      if ("string" === typeof JJ) return null !== cJ.pointer && dZ.has(ZJ) ? MZ(JJ, cJ.pointer) : JJ;
      if (Array.isArray(JJ)) {
        let ZJ = !1;
        const eJ = JJ.map((JJ => {
          const eJ = OZ(JJ, "", cJ);
          return ZJ ||= eJ !== JJ, eJ
        }));
        return ZJ ? eJ : JJ
      }
      if (null === JJ || "object" !== typeof JJ) return JJ;
      const sJ = function(JJ, ZJ) {
        const cJ = JJ.attributes,
          eJ = YZ(JJ),
          sJ = null !== eJ && void 0 === (null === cJ || void 0 === cJ ? void 0 : cJ._cssText) ? ZJ.sheets.get(eJ) : void 0;
        return void 0 === sJ ? JJ : {
          ...JJ,
          attributes: {
            ...cJ,
            _cssText: sJ
          }
        }
      }(JJ, cJ);
      let nJ = null;
      for (const [PJ, xJ] of Object.entries(sJ)) {
        const JJ = OZ(xJ, PJ, cJ);
        JJ !== xJ && (nJ ??= {
          ...sJ
        }, nJ[PJ] = JJ)
      }
      const {
        id: WJ
      } = sJ;
      if (null !== cJ.pointer && "number" === typeof WJ && cJ.styleTextIds.has(WJ))
        for (const PJ of ["textContent", "value"]) {
          const JJ = sJ[PJ],
            ZJ = "string" === typeof JJ ? MZ(JJ, cJ.pointer) : JJ;
          ZJ !== JJ && (nJ ??= {
            ...sJ
          }, nJ[PJ] = ZJ)
        }
      return null !== (eJ = nJ) && void 0 !== eJ ? eJ : sJ
    }
    const KZ = "brv-styles",
      lZ = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      NZ = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${lZ.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class yZ {
      static create(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ) {
        if (!ZJ.some((JJ => JJ.type === kJ.b.FullSnapshot))) return null;
        const xJ = function(JJ, ZJ) {
          const cJ = {
            sheets: uZ(JJ),
            styleTextIds: aZ(JJ),
            pointer: ZJ
          };
          return JJ.map((JJ => {
            if (JJ.type !== kJ.b.FullSnapshot && JJ.type !== kJ.b.IncrementalSnapshot) return JJ;
            const ZJ = OZ(JJ.data, "data", cJ);
            return ZJ === JJ.data ? JJ : {
              ...JJ,
              data: ZJ
            }
          }))
        }(function(JJ, ZJ) {
          const cJ = {
            hosts: ZJ,
            styleTextIds: aZ(JJ)
          };
          return JJ.map((JJ => JJ.type === kJ.b.Meta ? JJ : {
            ...JJ,
            data: EZ("data", JJ.data, cJ)
          }))
        }(ZJ, nJ), cJ);
        return new yZ(JJ, xJ, eJ, sJ, WJ, PJ)
      }
      constructor(JJ, ZJ, cJ, eJ, sJ, nJ) {
        var WJ, PJ, xJ, FJ;
        this.domClock = cJ, this.canvasSelectors = eJ, this.videoLayer = sJ, this.replayer = void 0, this.pausedAnimations = new PZ, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (WJ = null === (PJ = ZJ[0]) || void 0 === PJ ? void 0 : PJ.timestamp) && void 0 !== WJ ? WJ : 0, this.lastDomMs = null !== (xJ = null === (FJ = ZJ.at(-1)) || void 0 === FJ ? void 0 : FJ.timestamp) && void 0 !== xJ ? xJ : 0, this.replayer = new kJ.g(ZJ, {
          root: JJ,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: lZ
        }), this.replayer.on("resize", (JJ => {
          const {
            width: ZJ,
            height: cJ
          } = JJ;
          nJ({
            width: ZJ,
            height: cJ
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(JJ, ZJ) {
        const cJ = this.domOffsetAt(JJ);
        ZJ ? this.replayer.play(cJ) : this.replayer.pause(cJ), this.lastDomCheckMs = performance.now()
      }
      update(JJ, ZJ, cJ) {
        cJ - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = cJ, this.placeVideoOverCanvas()), ZJ && cJ - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = cJ, this.checkDrift(JJ))
      }
      setSpeed(JJ) {
        this.replayer.setConfig({
          speed: JJ
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(JJ) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(JJ)) - this.firstDomMs)
      }
      checkDrift(JJ) {
        const ZJ = this.domOffsetAt(JJ);
        ZJ >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - ZJ) > 400 && this.replayer.play(ZJ)
      }
      placeVideoOverCanvas() {
        const JJ = this.replayer.iframe.contentDocument,
          ZJ = null === JJ ? null : function(JJ, ZJ) {
            for (const cJ of ZJ) {
              const ZJ = JJ.querySelector(cJ);
              if (null !== ZJ) return ZJ
            }
            return null
          }(JJ, this.canvasSelectors),
          cJ = this.videoLayer.element;
        null !== ZJ ? (cJ.previousSibling !== ZJ && ZJ.after(cJ), cJ.style.display = "", cJ.style.left = `${ZJ.offsetLeft}px`, cJ.style.top = `${ZJ.offsetTop}px`, cJ.style.width = `${ZJ.offsetWidth}px`, cJ.style.height = `${ZJ.offsetHeight}px`) : cJ.style.display = "none"
      }
    }
    const DZ = {
      width: 1280,
      height: 720
    };
    class BZ {
      constructor(JJ, ZJ) {
        this.root = JJ, this.onViewportChanged = ZJ, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", JJ.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(JJ)
      }
      setViewport(JJ) {
        var ZJ;
        null === JJ || JJ.width <= 0 || JJ.height <= 0 || JJ.width === (null === (ZJ = this.viewport) || void 0 === ZJ ? void 0 : ZJ.width) && JJ.height === this.viewport.height || (this.viewport = JJ, this.element.style.width = `${JJ.width}px`, this.element.style.height = `${JJ.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var JJ;
        const ZJ = null !== (JJ = this.viewport) && void 0 !== JJ ? JJ : DZ,
          cJ = this.root.getBoundingClientRect(),
          eJ = Math.min(cJ.width / ZJ.width, cJ.height / ZJ.height),
          sJ = (cJ.width - ZJ.width * eJ) / 2,
          nJ = (cJ.height - ZJ.height * eJ) / 2;
        this.element.style.transform = `translate(${sJ}px, ${nJ}px) scale(${eJ})`
      }
    }
    class rZ {
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : UJ;
        this.urls = void 0, this.urls = new oJ(JJ, "video URLs", ZJ, cJ)
      }
      reset(JJ) {
        this.urls.reset(JJ.flatMap((JJ => {
          var ZJ;
          return null !== (ZJ = function(JJ) {
            return "url" in JJ ? null === JJ.url ? null : {
              sequence: JJ.sequence,
              url: JJ.url
            } : void 0 === JJ.partUrls ? null : {
              sequence: JJ.sequence,
              partUrls: JJ.partUrls
            }
          }(JJ)) && void 0 !== ZJ ? ZJ : []
        })))
      }
      get(JJ) {
        return this.urls.get(JJ)
      }
      update(JJ, ZJ, cJ) {
        this.urls.request(function(JJ, ZJ, cJ, eJ) {
          return JJ.filter((JJ => JJ.endMs > ZJ && JJ.startMs < ZJ + cJ && eJ(JJ.sequence))).map((JJ => JJ.sequence))
        }(JJ, ZJ, 12e4 * Math.max(1, cJ), (JJ => this.urls.needs(JJ))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function mZ(JJ, ZJ, cJ) {
      const eJ = [];
      let sJ = JJ.length,
        nJ = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, JJ.length)
      }, (() => (async () => {
        for (; nJ < sJ;) {
          const PJ = nJ++;
          try {
            eJ[PJ] = await ZJ(JJ[PJ], cJ)
          } catch (WJ) {
            if (cJ.aborted) throw WJ;
            console.warn(`Replay video part ${PJ} failed to load; playing the parts before it.`, WJ), sJ = Math.min(sJ, PJ)
          }
        }
      })()))), eJ.slice(0, sJ)
    }

    function fZ(JJ) {
      const ZJ = [];
      let cJ = 0;
      for (const iJ of JJ) ZJ.push(cJ), cJ += iJ.byteLength;
      let eJ = 0;
      const sJ = cJ => {
          for (; ZJ[eJ] > cJ;) eJ--;
          for (; eJ + 1 < ZJ.length && ZJ[eJ + 1] <= cJ;) eJ++;
          return JJ[eJ][cJ - ZJ[eJ]]
        },
        nJ = JJ => sJ(JJ) * 2 ** 24 + 65536 * sJ(JJ + 1) + 256 * sJ(JJ + 2) + sJ(JJ + 3);
      let WJ = 0,
        PJ = !1,
        xJ = !1,
        FJ = 0;
      for (; WJ + 8 <= cJ;) {
        const JJ = String.fromCharCode(sJ(WJ + 4), sJ(WJ + 5), sJ(WJ + 6), sJ(WJ + 7));
        let ZJ = nJ(WJ);
        if (1 === ZJ) {
          if (WJ + 16 > cJ) break;
          ZJ = nJ(WJ + 8) * 2 ** 32 + nJ(WJ + 12)
        } else 0 === ZJ && (ZJ = cJ - WJ);
        if (ZJ < 8 || WJ + ZJ > cJ) break;
        WJ += ZJ, "moov" === JJ ? PJ = !0 : "moof" === JJ ? xJ = !0 : "mdat" === JJ && xJ ? (xJ = !1, FJ = WJ) : !xJ && FJ > 0 && (FJ = WJ)
      }
      return PJ && FJ > 0 ? FJ : null
    }
    async function XZ(JJ, ZJ) {
      const cJ = await fetch(JJ, {
        signal: ZJ
      });
      if (!cJ.ok) throw new Error(`HTTP ${cJ.status}`);
      return cJ.arrayBuffer()
    }
    class UZ {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XZ,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = JJ, this.tS = ZJ, this.blobs = new Map
      }
      get(JJ, ZJ) {
        const cJ = TZ(JJ, ZJ),
          eJ = this.blobs.get(cJ);
        return void 0 === eJ ? null : (this.remember(cJ, eJ), eJ)
      }
      async load(JJ, ZJ, cJ) {
        const eJ = await mZ(ZJ, this.fetchPart, cJ),
          sJ = function(JJ) {
            const ZJ = JJ.map((JJ => new Uint8Array(JJ))),
              cJ = fZ(ZJ);
            return null === cJ ? null : new Blob(function(JJ, ZJ) {
              const cJ = [];
              let eJ = ZJ;
              for (const sJ of JJ) {
                if (eJ <= 0) break;
                cJ.push(sJ.byteLength <= eJ ? sJ : sJ.subarray(0, eJ)), eJ -= sJ.byteLength
              }
              return cJ
            }(ZJ, cJ), {
              type: "video/mp4"
            })
          }(eJ);
        return null !== sJ && eJ.length === ZJ.length && this.remember(TZ(JJ, ZJ.length), sJ), sJ
      }
      remember(JJ, ZJ) {
        this.blobs.delete(JJ), this.blobs.set(JJ, ZJ), this.blobs.size > this.tS && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function TZ(JJ, ZJ) {
      return `${JJ}/${ZJ}`
    }

    function oZ(JJ) {
      const ZJ = function(JJ) {
        return JJ.map(((ZJ, cJ) => {
          const eJ = JJ[cJ + 1];
          return void 0 === eJ ? ZJ.endMs : Math.min(ZJ.endMs, eJ.startMs)
        }))
      }(JJ);
      return JJ.map(((JJ, cJ) => ({
        ...JJ,
        endMs: ZJ[cJ]
      }))).filter((JJ => JJ.endMs > JJ.startMs))
    }

    function Jc(JJ, ZJ) {
      let cJ = 0,
        eJ = JJ.length - 1;
      for (; cJ <= eJ;) {
        const sJ = cJ + eJ >> 1,
          nJ = JJ[sJ];
        if (ZJ < nJ.startMs) eJ = sJ - 1;
        else {
          if (!(ZJ >= nJ.endMs)) return nJ;
          cJ = sJ + 1
        }
      }
      return null
    }

    function Zc(JJ, ZJ) {
      return (ZJ - JJ.startMs) / 1e3
    }

    function cc(JJ) {
      return Math.max(.4, .1 * JJ)
    }

    function ec(JJ) {
      return Math.max(.0625, Math.min(16, JJ))
    }
    class sc {
      constructor(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
        this.still = ZJ, this.clock = cJ, this.frameDurationS = eJ, this.wallNowMs = sJ, this.onLoadFailed = WJ, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new UZ, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = oZ(JJ), this.segmentUrls = new rZ(nJ), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(JJ) {
        var ZJ, cJ;
        const eJ = null !== (ZJ = null !== (cJ = Jc(this.segments, JJ)) && void 0 !== cJ ? cJ : this.segments.find((ZJ => ZJ.startMs > JJ))) && void 0 !== ZJ ? ZJ : this.segments.at(-1);
        return void 0 === eJ ? null : {
          width: eJ.width,
          height: eJ.height
        }
      }
      failedAt(JJ) {
        const ZJ = Jc(this.segments, JJ);
        return null !== ZJ && this.failed.has(ZJ.sequence)
      }
      replaceSegments(JJ, ZJ) {
        for (const cJ of this.slots.values()) this.release(cJ);
        this.slots.clear(), this.failed.clear(), this.segments = oZ(JJ), this.segmentUrls.reset(this.segments), this.still = ZJ
      }
      update(JJ) {
        var ZJ, cJ;
        this.segmentUrls.update(this.segments, JJ, this.clock.speed);
        const eJ = Jc(this.segments, JJ),
          sJ = function(JJ, ZJ) {
            const cJ = JJ.find((JJ => JJ.startMs > ZJ));
            return void 0 === cJ ? null : cJ.startMs - ZJ <= ("parts" in cJ ? 15e3 : 8e3) ? cJ : null
          }(this.segments, JJ);
        this.evictExcept([eJ, sJ, null !== (ZJ = null === (cJ = this.shown) || void 0 === cJ ? void 0 : cJ.segment) && void 0 !== ZJ ? ZJ : null]), null !== sJ && this.getSlot(sJ), this.showStill(null === eJ ? function(JJ, ZJ, cJ) {
          if (null === ZJ) return null;
          const eJ = JJ.at(-1);
          return void 0 === eJ ? cJ >= ZJ.atMs - 1e4 ? ZJ : null : cJ >= eJ.endMs && Math.abs(ZJ.atMs - eJ.endMs) <= 1e4 ? ZJ : null
        }(this.segments, this.still, JJ) : null);
        const nJ = null === eJ ? null : this.getSlot(eJ);
        if (null !== nJ) {
          this.sync(nJ, Zc(nJ.segment, JJ)), nJ.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !nJ.video.seeking && this.show(nJ);
          for (const JJ of this.slots.values()) JJ === nJ || JJ.video.paused || JJ.video.pause()
        } else {
          null === eJ && this.show(null);
          for (const JJ of this.slots.values()) JJ.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: JJ,
          sumAbsDriftMs: ZJ,
          maxAbsDriftMs: cJ,
          withinOneFrame: eJ,
          seeks: sJ
        } = this.stats;
        return {
          frames: JJ,
          meanAbsDriftMs: 0 === JJ ? 0 : ZJ / JJ,
          maxAbsDriftMs: cJ,
          withinOneFrame: 0 === JJ ? 1 : eJ / JJ,
          seeks: sJ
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
        for (const JJ of this.slots.values()) this.release(JJ);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(JJ, ZJ) {
        const {
          video: cJ
        } = JJ;
        if (cJ.seeking) return;
        const {
          playing: eJ,
          speed: sJ
        } = this.clock, nJ = eJ && sJ < 16, WJ = function(JJ) {
          let {
            targetS: ZJ,
            currentS: cJ,
            playing: eJ,
            speed: sJ,
            frameDurationS: nJ
          } = JJ;
          const WJ = cJ - ZJ;
          if (!eJ) return Math.abs(WJ) > nJ / 2 ? {
            kind: "seek",
            mediaTimeS: ZJ
          } : {
            kind: "none"
          };
          if (Math.abs(WJ) > cc(sJ)) return {
            kind: "seek",
            mediaTimeS: ZJ
          };
          if (Math.abs(WJ) < nJ / 4) return {
            kind: "rate",
            playbackRate: ec(sJ)
          };
          const PJ = sJ - WJ / .5;
          return {
            kind: "rate",
            playbackRate: ec(Math.max(.5 * sJ, Math.min(1.5 * sJ, PJ)))
          }
        }({
          targetS: ZJ,
          currentS: cJ.currentTime,
          playing: nJ,
          speed: sJ,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === WJ.kind) {
          const ZJ = this.seekLatencyS * sJ,
            PJ = eJ ? nJ ? Math.min(ZJ, cc(sJ) / 2) : ZJ : 0;
          JJ.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, nJ && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), cJ.currentTime = Math.max(0, WJ.mediaTimeS + PJ)
        } else "rate" === WJ.kind && Math.abs(cJ.playbackRate - WJ.playbackRate) > .001 && (cJ.playbackRate = WJ.playbackRate);
        nJ && cJ.paused && cJ.currentTime < cJ.duration ? (cJ.playbackRate = ec(sJ), cJ.play().catch((JJ => {
          console.warn("Replay video refused to play.", JJ)
        }))) : nJ || cJ.paused || cJ.pause()
      }
      getSlot(JJ) {
        const ZJ = this.slots.get(JJ.sequence);
        if (void 0 !== ZJ) return ZJ;
        const cJ = "parts" in JJ ? this.blobs.get(JJ.sequence, JJ.parts) : null,
          eJ = null === cJ ? this.segmentUrls.get(JJ.sequence) : null;
        if ("pending" === eJ) return null;
        if ("failed" === eJ) return this.failed.has(JJ.sequence) || (console.error(`Replay video segment ${JJ.sequence} has no URLs to load.`), this.markFailed(JJ)), null;
        const sJ = document.createElement("video");
        sJ.className = "brv-video", sJ.muted = !0, sJ.playsInline = !0, sJ.preload = "auto", sJ.disablePictureInPicture = !0;
        const nJ = {
          segment: JJ,
          video: sJ,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== cJ ? this.playBlob(nJ, cJ) : null !== eJ && ("url" in eJ ? sJ.src = eJ.url : this.loadParts(nJ, eJ.partUrls)), sJ.addEventListener("seeked", (() => {
          if (null !== nJ.seekStartedWallMs) {
            const JJ = (this.wallNowMs() - nJ.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, JJ), nJ.seekStartedWallMs = null
          }
        })), sJ.addEventListener("loadeddata", (() => {
          this.slots.get(JJ.sequence) === nJ && this.failed.delete(JJ.sequence)
        })), sJ.addEventListener("error", (() => {
          this.slots.get(JJ.sequence) === nJ && (console.error(`Replay video segment ${JJ.sequence} failed to load.`, sJ.error), this.markFailed(JJ))
        })), this.watchFrames(nJ), this.element.appendChild(sJ), this.slots.set(JJ.sequence, nJ), nJ
      }
      loadParts(JJ, ZJ) {
        this.blobs.load(JJ.segment.sequence, ZJ, JJ.abort.signal).then((ZJ => {
          if (this.slots.get(JJ.segment.sequence) === JJ) return null === ZJ ? (console.error(`Replay video segment ${JJ.segment.sequence} has no playable parts.`), void this.markFailed(JJ.segment)) : void this.playBlob(JJ, ZJ)
        }), (ZJ => {
          this.slots.get(JJ.segment.sequence) === JJ && (console.error(`Replay video segment ${JJ.segment.sequence} failed to load.`, ZJ), this.markFailed(JJ.segment))
        }))
      }
      playBlob(JJ, ZJ) {
        JJ.objectUrl = URL.createObjectURL(ZJ), JJ.video.src = JJ.objectUrl
      }
      markFailed(JJ) {
        this.failed.add(JJ.sequence), this.onLoadFailed()
      }
      showStill(JJ) {
        const ZJ = null !== JJ && JJ.url !== this.failedStillUrl ? JJ : null;
        null !== ZJ && this.stillImage.getAttribute("src") !== ZJ.url && (this.stillImage.src = ZJ.url);
        const cJ = null !== ZJ && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        cJ !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", cJ), this.stillShown = cJ)
      }
      show(JJ) {
        var ZJ;
        this.shown !== JJ && (null === (ZJ = this.shown) || void 0 === ZJ || ZJ.video.classList.remove("brv-video-shown"), null === JJ || void 0 === JJ || JJ.video.classList.add("brv-video-shown"), this.shown = JJ)
      }
      evictExcept(JJ) {
        for (const [ZJ, cJ] of this.slots) JJ.includes(cJ.segment) || (this.release(cJ), this.slots.delete(ZJ))
      }
      release(JJ) {
        this.shown === JJ && (this.shown = null), JJ.abort.abort(), JJ.video.pause(), JJ.video.removeAttribute("src"), JJ.video.load(), JJ.video.remove(), null !== JJ.objectUrl && URL.revokeObjectURL(JJ.objectUrl)
      }
      watchFrames(JJ) {
        const {
          video: ZJ
        } = JJ;
        if ("function" !== typeof ZJ.requestVideoFrameCallback) return;
        const cJ = (eJ, sJ) => {
          if (!this.slots.has(JJ.segment.sequence)) return;
          const nJ = ZJ.ownerDocument.defaultView,
            WJ = null === nJ ? 0 : nJ.performance.timeOrigin - performance.timeOrigin,
            PJ = Zc(JJ.segment, this.clock.timeAtWall(sJ.expectedDisplayTime + WJ)),
            xJ = this.lastPresented,
            FJ = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== xJ && xJ.slot === JJ && FJ && this.clock.playing && sJ.mediaTime > xJ.mediaTimeS) {
            const JJ = Math.abs(function(JJ, ZJ, cJ) {
              return cJ < JJ ? 1e3 * (cJ - JJ) : 1e3 * Math.max(0, cJ - ZJ)
            }(xJ.mediaTimeS, sJ.mediaTime, xJ.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += JJ, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, JJ), JJ <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: JJ,
            mediaTimeS: sJ.mediaTime,
            clockMediaTimeS: PJ
          }, ZJ.requestVideoFrameCallback(cJ)
        };
        ZJ.requestVideoFrameCallback(cJ)
      }
    }
    const nc = 1 / 30,
      Wc = ["#noa-canvas", "#noa-container"];
    class Pc {
      constructor(JJ, ZJ) {
        var cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ;
        let iJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.rh = () => {
          this.frame = requestAnimationFrame(this.rh);
          const JJ = performance.now();
          this.applySkips();
          const ZJ = this.clock.timeMs();
          this.annotations.update(ZJ, this.clock.speed), this.videoLayer.update(ZJ), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(ZJ)) : this.domLayer.update(ZJ, this.clock.playing, JJ);
          const cJ = this.getState();
          (null === this.lastState || function(JJ, ZJ) {
            return Object.keys(JJ).some((cJ => "positionMs" === cJ ? Math.floor(JJ.positionMs / 1e3) !== Math.floor(ZJ.positionMs / 1e3) : JJ[cJ] !== ZJ[cJ]))
          }(cJ, this.lastState)) && this.emitState(cJ)
        };
        const hJ = () => performance.now();
        this.lowFps = null !== (cJ = iJ.lowFps) && void 0 !== cJ ? cJ : 25;
        const SJ = new lJ(ZJ.domEvents);
        this.timeline = new MJ(ZJ.windows.length > 0 ? ZJ.windows : [uJ(ZJ, SJ)]), this.chapters = [...ZJ.chapters].sort(((JJ, ZJ) => JJ.startMs - ZJ.startMs)), this.annotations = new nZ(ZJ, SJ, this.timeline, {
          inactivityThresholdMs: null !== (eJ = iJ.inactivityThresholdMs) && void 0 !== eJ ? eJ : 1e4,
          loadTelemetryChunk: null !== (sJ = iJ.loadTelemetryChunk) && void 0 !== sJ ? sJ : null,
          telemetryUrls: null !== (nJ = iJ.telemetryUrls) && void 0 !== nJ ? nJ : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new TJ(null !== (WJ = iJ.refreshUrls) && void 0 !== WJ ? WJ : null, (JJ => {
          this.videoLayer.replaceSegments(YJ(JJ.videoSegments), JJ.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(JJ.telemetryChunks)
        })), this.clock = new OJ(this.timeline.startMs, hJ), this.stage = new BZ(JJ, (() => {
          var JJ;
          null === (JJ = this.domLayer) || void 0 === JJ || JJ.invalidateCanvasRect()
        })), this.videoLayer = new sc(YJ(ZJ.videoSegments), ZJ.still, this.clock, nc, hJ, null !== (PJ = iJ.segmentUrls) && void 0 !== PJ ? PJ : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = yZ.create(this.stage.element, ZJ.domEvents, ZJ.recordedPointer, SJ, null !== (xJ = iJ.canvasSelectors) && void 0 !== xJ ? xJ : Wc, null !== (FJ = iJ.resourceHosts) && void 0 !== FJ ? FJ : [], this.videoLayer, (JJ => {
          this.stage.setViewport(JJ)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.rh()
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
      subscribe(JJ) {
        return this.listeners.add(JJ), JJ(this.getState()), () => {
          this.listeners.delete(JJ)
        }
      }
      getState() {
        const JJ = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(JJ),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(JJ),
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
      seekToPosition(JJ) {
        this.seekToTime(this.timeline.toTime(JJ))
      }
      seekBy(JJ) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + JJ)
      }
      stepFrame(JJ) {
        this.clock.pause(), this.seekBy(JJ * nc * 1e3)
      }
      setSpeed(JJ) {
        var ZJ;
        this.clock.setSpeed(JJ), null === (ZJ = this.domLayer) || void 0 === ZJ || ZJ.setSpeed(JJ), this.emit()
      }
      setSkipInactive(JJ) {
        this.skipInactive = JJ, this.emit()
      }
      goToChapter(JJ) {
        const ZJ = this.clock.timeMs(),
          cJ = 1 === JJ ? this.chapters.find((JJ => JJ.startMs > ZJ + 500)) : this.chapters.findLast((JJ => JJ.startMs < ZJ - 2e3));
        void 0 !== cJ && this.seekToTime(cJ.startMs)
      }
      destroy() {
        var JJ;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (JJ = this.domLayer) || void 0 === JJ || JJ.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(JJ) {
        return this.annotations.isHiddenAt(JJ) ? "tabHidden" : this.videoLayer.failedAt(JJ) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(JJ) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var JJ;
        if (!this.clock.playing) return;
        const ZJ = this.clock.timeMs(),
          cJ = this.timeline.nextPlayableTime(ZJ);
        if (null === cJ) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const eJ = this.skipInactive ? this.annotations.inactiveRanges.find((JJ => cJ >= JJ.startMs && cJ < JJ.endMs - 500)) : void 0,
          sJ = null !== (JJ = null === eJ || void 0 === eJ ? void 0 : eJ.endMs) && void 0 !== JJ ? JJ : cJ;
        sJ !== ZJ && this.seekToTime(sJ)
      }
      seekToTime(JJ) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, JJ))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var JJ;
        null === (JJ = this.domLayer) || void 0 === JJ || JJ.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(JJ) {
        this.lastState = JJ;
        for (const ZJ of this.listeners) ZJ(JJ)
      }
    }
    const xc = 2500,
      Fc = 5;

    function ic(JJ) {
      let {
        label: ZJ,
        xx: cJ,
        wide: eJ = !1
      } = JJ;
      return (0, gJ.jsx)("span", {
        className: `brv-key${cJ?" brv-key-held":""}${eJ?" brv-key-wide":""}`,
        children: ZJ
      })
    }
    const hc = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function Sc(JJ) {
      const [ZJ, cJ] = (0, eJ.useState)({
        bits: 0,
        presses: []
      });
      return (0, eJ.useEffect)((() => {
        let ZJ = 0,
          eJ = "";
        const sJ = () => {
          ZJ = requestAnimationFrame(sJ);
          const nJ = JJ.timeline.toTime(JJ.getPositionMs()),
            {
              actions: WJ,
              keys: PJ
            } = JJ.input,
            SJ = function(JJ, ZJ) {
              const cJ = FJ(JJ, ZJ);
              return cJ < 0 ? 0 : JJ[cJ].bits
            }(WJ, nJ),
            RJ = function(JJ, ZJ, cJ, eJ) {
              const sJ = Math.floor(ZJ / cJ) * cJ,
                nJ = new Map;
              for (let WJ = FJ(JJ, sJ + cJ); WJ >= 0 && JJ[WJ].atMs >= sJ; WJ--) {
                const ZJ = JJ[WJ];
                if (!ZJ.down || !ZJ.inPlay || ZJ.atMs === sJ + cJ) continue;
                const eJ = {
                    code: ZJ.code,
                    unbound: xJ(ZJ)
                  },
                  PJ = iJ(eJ),
                  FJ = nJ.get(PJ);
                void 0 === FJ ? nJ.set(PJ, {
                  key: eJ,
                  presses: 1
                }) : FJ.presses++
              }
              return [...nJ].sort(((JJ, ZJ) => hJ([JJ[0], JJ[1].presses], [ZJ[0], ZJ[1].presses]))).slice(0, eJ).map((JJ => {
                let [, {
                  key: ZJ
                }] = JJ;
                return ZJ
              }))
            }(PJ, nJ, xc, Fc),
            CJ = `${SJ};${RJ.map((JJ=>iJ(JJ))).join(",")}`;
          CJ !== eJ && (eJ = CJ, cJ({
            bits: SJ,
            presses: RJ
          }))
        };
        return sJ(), () => {
          cancelAnimationFrame(ZJ)
        }
      }), [JJ]), ZJ
    }

    function Rc(JJ) {
      let {
        controller: ZJ,
        labels: cJ
      } = JJ;
      const {
        bits: eJ,
        presses: sJ
      } = Sc(ZJ), nJ = JJ => function(JJ, ZJ) {
        return 0 !== (JJ & 1 << WJ.indexOf(ZJ))
      }(eJ, JJ);
      return (0, gJ.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, gJ.jsx)("div", {
          className: "brv-input-slot",
          children: sJ.map((JJ => {
            const ZJ = RJ(JJ.code);
            return (0, gJ.jsx)("span", {
              className: JJ.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: JJ.unbound ? cJ.unboundKey(ZJ) : ZJ
            }, iJ(JJ))
          }))
        }), (0, gJ.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, gJ.jsxs)("div", {
            className: "brv-keys",
            children: [(0, gJ.jsx)("div", {
              className: "brv-keys-row",
              children: (0, gJ.jsx)(ic, {
                label: "W",
                xx: nJ("forward")
              })
            }), (0, gJ.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, gJ.jsx)(ic, {
                label: "A",
                xx: nJ("left")
              }), (0, gJ.jsx)(ic, {
                label: "S",
                xx: nJ("backward")
              }), (0, gJ.jsx)(ic, {
                label: "D",
                xx: nJ("right")
              })]
            }), (0, gJ.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, gJ.jsx)(ic, {
                label: "Shift",
                xx: nJ("sprint")
              }), (0, gJ.jsx)(ic, {
                label: "Ctrl",
                xx: nJ("crouch")
              }), (0, gJ.jsx)(ic, {
                label: "Space",
                xx: nJ("jump"),
                wide: !0
              })]
            })]
          }), (0, gJ.jsx)("div", {
            className: "brv-mouse",
            children: hc.map((JJ => {
              let {
                action: ZJ,
                className: cJ
              } = JJ;
              return (0, gJ.jsx)("span", {
                className: `${cJ}${nJ(ZJ)?" brv-key-held":""}`
              }, ZJ)
            }))
          })]
        })]
      })
    }
    const Cc = {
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
      fps: JJ => `${JJ} FPS`,
      keys: "Keys",
      unboundKey: JJ => `${JJ} does nothing here`,
      unboundKeys: JJ => `${JJ} did nothing`
    };

    function tc(JJ) {
      let {
        path: ZJ
      } = JJ;
      return (0, gJ.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, gJ.jsx)("path", {
          d: ZJ
        })
      })
    }
    const gc = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function pc(JJ) {
      let {
        label: ZJ,
        onClick: cJ,
        children: eJ
      } = JJ;
      return (0, gJ.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: ZJ,
        "aria-label": ZJ,
        onClick: cJ,
        children: eJ
      })
    }

    function qc(JJ) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === JJ ? document.exitFullscreen() : JJ.requestFullscreen()).catch((JJ => {
        console.warn("Couldn't toggle fullscreen.", JJ)
      }))
    }

    function jc(JJ) {
      let {
        data: ZJ,
        className: cJ,
        autoPlay: sJ = !1,
        options: nJ,
        labels: WJ = Cc,
        onController: PJ
      } = JJ;
      const xJ = (0, eJ.useRef)(null),
        FJ = (0, eJ.useRef)(null),
        iJ = (0, eJ.useRef)(nJ);
      iJ.current = nJ;
      const hJ = (0, eJ.useRef)(sJ);
      hJ.current = sJ;
      const SJ = (0, eJ.useRef)(PJ);
      SJ.current = PJ;
      const [RJ, CJ] = (0, eJ.useState)(null), [tJ, pJ] = (0, eJ.useState)(null), [jJ, IJ] = (0, eJ.useState)(!0), wJ = () => {
        IJ((JJ => !JJ))
      };
      (0, eJ.useEffect)((() => {
        var JJ;
        ! function(JJ) {
          if (null !== JJ.getElementById(KZ)) return;
          const ZJ = JJ.createElement("style");
          ZJ.id = KZ, ZJ.textContent = NZ, JJ.head.appendChild(ZJ)
        }(document);
        const cJ = new Pc(xJ.current, ZJ, iJ.current),
          eJ = cJ.subscribe(pJ);
        return CJ(cJ), null === (JJ = SJ.current) || void 0 === JJ || JJ.call(SJ, cJ), hJ.current && cJ.play(), FJ.current.focus({
          preventScroll: !0
        }), () => {
          var JJ;
          eJ(), cJ.destroy(), null === (JJ = SJ.current) || void 0 === JJ || JJ.call(SJ, null)
        }
      }), [ZJ]);
      const AJ = null !== RJ && RJ.input.inputRecorded,
        bJ = null === RJ || null === tJ ? void 0 : RJ.chapters.findLast((JJ => RJ.timeline.toPosition(JJ.startMs) <= tJ.positionMs));
      return (0, gJ.jsxs)("div", {
        ref: FJ,
        className: void 0 === cJ ? "brv-player" : `brv-player ${cJ}`,
        tabIndex: 0,
        onKeyDown: JJ => {
          if (JJ.target instanceof HTMLSelectElement) return;
          if (" " === JJ.key && JJ.target !== JJ.currentTarget && JJ.target instanceof HTMLButtonElement) return;
          const ZJ = function(JJ) {
            let {
              key: ZJ,
              shiftKey: cJ,
              ctrlKey: eJ,
              metaKey: sJ,
              altKey: nJ
            } = JJ;
            if (eJ || sJ || nJ) return null;
            const WJ = Number(ZJ) - 1;
            if (/^[1-9]$/.test(ZJ) && WJ < GJ.length) return {
              type: "setSpeed",
              speed: GJ[WJ]
            };
            switch (ZJ.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: cJ ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: cJ ? 1e3 : 5e3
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
                  type: "chapter", direction: cJ ? -1 : 1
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
          }(JJ);
          null !== ZJ && null !== RJ && null !== tJ && (JJ.preventDefault(), function(JJ, ZJ, cJ, eJ) {
            switch (ZJ.type) {
              case "togglePlay":
                JJ.togglePlay();
                break;
              case "seekBy":
                JJ.seekBy(ZJ.deltaMs);
                break;
              case "stepFrame":
                JJ.stepFrame(ZJ.direction);
                break;
              case "setSpeed":
                JJ.setSpeed(ZJ.speed);
                break;
              case "chapter":
                JJ.goToChapter(ZJ.direction);
                break;
              case "toggleSkipInactive":
                JJ.setSkipInactive(!cJ.skipInactive);
                break;
              case "toggleFullscreen":
                qc(eJ.root);
                break;
              case "toggleKeys":
                eJ.toggleKeys()
            }
          }(RJ, ZJ, tJ, {
            root: JJ.currentTarget,
            toggleKeys: wJ
          }))
        },
        children: [(0, gJ.jsxs)("div", {
          ref: xJ,
          className: "brv-viewport",
          onClick: () => {
            null === RJ || void 0 === RJ || RJ.togglePlay()
          },
          children: [null !== tJ && null !== tJ.notice && (0, gJ.jsx)("div", {
            className: "brv-overlay",
            children: WJ[tJ.notice]
          }), null !== RJ && jJ && AJ && (0, gJ.jsx)(Rc, {
            controller: RJ,
            labels: WJ
          })]
        }), null !== RJ && null !== tJ && (0, gJ.jsxs)(gJ.Fragment, {
          children: [(0, gJ.jsx)(LJ, {
            controller: RJ,
            frames: RJ.frames,
            input: RJ.input,
            markers: RJ.markers,
            inactiveRanges: RJ.inactiveRanges,
            videoGaps: RJ.videoGaps,
            labels: WJ
          }), RJ.chapters.length > 1 && (0, gJ.jsx)("div", {
            className: "brv-chapters",
            children: RJ.chapters.map((JJ => (0, gJ.jsxs)("button", {
              type: "button",
              className: JJ === bJ ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                RJ.seekToPosition(RJ.timeline.toPosition(JJ.startMs))
              },
              children: [JJ.label, " \xb7 ", qJ(JJ.endMs - JJ.startMs)]
            }, JJ.startMs)))
          }), (0, gJ.jsxs)("div", {
            className: "brv-controls",
            children: [(0, gJ.jsx)(pc, {
              label: tJ.playing ? WJ.pause : WJ.play,
              onClick: () => {
                RJ.togglePlay()
              },
              children: (0, gJ.jsx)(tc, {
                path: tJ.playing ? gc.pause : gc.play
              })
            }), (0, gJ.jsxs)("span", {
              className: "brv-time",
              children: [qJ(tJ.positionMs), " / ", qJ(tJ.durationMs)]
            }), (0, gJ.jsx)("select", {
              className: "brv-speed",
              value: tJ.speed,
              title: `${WJ.speed} (1-${GJ.length})`,
              "aria-label": WJ.speed,
              onChange: JJ => {
                RJ.setSpeed(Number(JJ.target.value))
              },
              children: GJ.map((JJ => (0, gJ.jsxs)("option", {
                value: JJ,
                children: [JJ, "x"]
              }, JJ)))
            }), (0, gJ.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": tJ.skipInactive,
              title: `${WJ.skipInactive} (S)`,
              onClick: () => {
                RJ.setSkipInactive(!tJ.skipInactive)
              },
              children: [(0, gJ.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), WJ.skipInactive]
            }), AJ && (0, gJ.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": jJ,
              title: `${WJ.keys} (I)`,
              onClick: wJ,
              children: [(0, gJ.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), WJ.keys]
            }), document.fullscreenEnabled && (0, gJ.jsx)(pc, {
              label: WJ.fullscreen,
              onClick: () => {
                qc(FJ.current)
              },
              children: (0, gJ.jsx)(tc, {
                path: gc.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var Ic = cJ(6067);
    const wc = ["bloxd.io", window.location.hostname];

    function Lc(JJ) {
      let {
        gameAnalyticsId: ZJ,
        recordingId: cJ,
        userContext: sJ,
        autoPlay: nJ
      } = JJ;
      const {
        t: WJ
      } = (0, bJ.y)(), [PJ, xJ] = (0, eJ.useState)({
        status: "loading"
      }), [FJ, iJ] = (0, eJ.useState)(0), hJ = (0, eJ.useMemo)((() => function(JJ) {
        return {
          play: JJ("studio:replayPlay"),
          pause: JJ("studio:replayPause"),
          speed: JJ("studio:replaySpeed"),
          skipInactive: JJ("studio:replaySkipIdle"),
          fullscreen: JJ("studio:replayFullscreen"),
          tabHidden: JJ("studio:replayTabHidden"),
          videoFailed: JJ("studio:replayVideoFailed"),
          nothingToShow: JJ("studio:replayNothingToShow"),
          videoGap: JJ("studio:replayVideoGap"),
          error: JJ("general:error"),
          graphicsCrash: JJ("studio:replayMarkerGraphicsCrash"),
          death: JJ("studio:replayMarkerDeath"),
          fps: ZJ => JJ("studio:replayFps", {
            fps: ZJ
          }),
          keys: JJ("studio:replayKeys"),
          unboundKey: ZJ => JJ("studio:replayUnboundKey", {
            key: ZJ
          }),
          unboundKeys: ZJ => JJ("studio:replayUnboundKeys", {
            keys: ZJ
          })
        }
      }(WJ)), [WJ]), SJ = (0, eJ.useMemo)((() => ({
        resourceHosts: wc,
        loadTelemetryChunk: zJ.w,
        refreshUrls: async () => (0, zJ.r)(await Ic.e.getReplay(sJ, ZJ, cJ)),
        segmentUrls: {
          load: async JJ => (await Ic.e.getReplaySegmentUrls(sJ, ZJ, cJ, JJ, [])).videoSegments,
          maxSequences: VJ.e
        },
        telemetryUrls: {
          load: async JJ => (await Ic.e.getReplaySegmentUrls(sJ, ZJ, cJ, [], JJ)).telemetrySegments,
          maxSequences: VJ.l
        }
      })), [ZJ, cJ]);
      return (0, eJ.useEffect)((() => {
        let JJ = !1;
        return xJ({
          status: "loading"
        }), (0, zJ.A)({
          getReplay: () => Ic.e.getReplay(sJ, ZJ, cJ),
          loadDomEvents: zJ.u,
          onPreparing: () => {
            xJ({
              status: "preparing"
            })
          },
          wait: JJ => new Promise((ZJ => {
            setTimeout(ZJ, JJ)
          })),
          isCancelled: () => JJ
        }).then((ZJ => {
          if (!JJ && null !== ZJ) {
            const JJ = (0, zJ.s)(ZJ.replay, ZJ.domEvents, (JJ => WJ("studio:replayVisit", {
              number: JJ
            })));
            xJ({
              status: "loaded",
              value: JJ
            })
          }
        })).catch((ZJ => {
          console.error("Failed to load studio replay", ZJ), JJ || xJ({
            status: "error",
            message: (0, zJ.k)(ZJ, WJ("studio:replayLoadFailed"))
          })
        })), () => {
          JJ = !0
        }
      }), [ZJ, cJ, FJ]), "loading" === PJ.status ? (0, gJ.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, gJ.jsx)(HJ.d, {})
      }) : "preparing" === PJ.status ? (0, gJ.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, gJ.jsx)(HJ.d, {}), WJ("studio:replayPreparing")]
      }) : "error" === PJ.status ? (0, gJ.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [PJ.message, (0, gJ.jsx)(aJ.X, {
          onClick: () => {
            iJ((JJ => JJ + 1))
          },
          children: WJ("general:tryAgain")
        })]
      }) : (0, gJ.jsx)(jc, {
        className: "StudioReplayPlayer",
        data: PJ.value,
        labels: hJ,
        options: SJ,
        autoPlay: nJ || FJ > 0
      })
    }

    function Ac(JJ) {
      let {
        onPlay: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, bJ.y)();
      return (0, gJ.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": cJ("general:play"),
        onClick: ZJ,
        children: (0, gJ.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, gJ.jsx)(vJ.e, {
            name: "play"
          })
        })
      })
    }
    const bc = zJ.J.replay,
      Ec = zJ.J.filters,
      Hc = zJ.J.endedAt,
      ac = {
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
      vc = {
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

    function zc(JJ) {
      let {
        item: ZJ,
        selected: cJ,
        onSelect: eJ
      } = JJ;
      const {
        t: sJ
      } = (0, bJ.y)(), WJ = (0, zJ.n)(ZJ);
      return (0, gJ.jsxs)("button", {
        type: "button",
        className: nJ()("StudioReplayListItem", {
          StudioReplayListItemSelected: cJ
        }),
        onClick: eJ,
        children: [(0, gJ.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, gJ.jsx)("span", {
            children: (0, zJ.g)(ZJ.startedAtMs)
          }), (0, gJ.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: qJ(ZJ.inGameDurationMs)
          })]
        }), WJ.length > 0 && (0, gJ.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: WJ.map((JJ => (0, gJ.jsx)("span", {
            className: nJ()("StudioReplayTag", `StudioReplayTag-${JJ}`),
            children: sJ(vc[JJ])
          }, JJ)))
        })]
      })
    }

    function Qc(JJ) {
      let {
        gameAnalyticsId: ZJ,
        userContext: cJ,
        availability: eJ
      } = JJ;
      const {
        t: sJ
      } = (0, bJ.y)();
      return "on" === eJ ? (0, gJ.jsx)(Vc, {
        gameAnalyticsId: ZJ,
        userContext: cJ
      }) : "failed" === eJ ? (0, gJ.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, gJ.jsx)(vJ.e, {
          name: "face-dizzy"
        }), sJ("studio:replaysStartFailed"), (0, gJ.jsx)(aJ.X, {
          onClick: () => {
            AJ.c.startNow()
          },
          children: sJ("general:tryAgain")
        })]
      }) : (0, gJ.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, gJ.jsx)(HJ.d, {})
      })
    }

    function Vc(JJ) {
      var ZJ, cJ;
      let {
        gameAnalyticsId: sJ,
        userContext: WJ
      } = JJ;
      const {
        t: PJ
      } = (0, bJ.y)(), xJ = function(JJ, ZJ) {
        const {
          t: cJ
        } = (0, bJ.y)(), [sJ, nJ] = (0, eJ.useState)({
          status: "loading"
        });
        return (0, eJ.useEffect)((() => {
          let eJ = !1;
          return nJ({
            status: "loading"
          }), Ic.e.listReplays(ZJ, JJ).then((JJ => {
            eJ || nJ({
              status: "loaded",
              value: JJ
            })
          })).catch((JJ => {
            console.error("Failed to list studio replays", JJ), eJ || nJ({
              status: "error",
              message: (0, zJ.k)(JJ, cJ("studio:replaysLoadFailed"))
            })
          })), () => {
            eJ = !0
          }
        }), [JJ]), sJ
      }(sJ, WJ), [FJ, iJ] = (0, EJ.k)(), hJ = (0, zJ.G)(FJ.get(Ec)), SJ = (0, zJ.F)(FJ.get(Hc)), RJ = FJ.get(bc), CJ = "loaded" === xJ.status ? (0, zJ.c)(xJ.value.recordings, hJ, SJ) : [], tJ = "loaded" === xJ.status ? (0, zJ.L)(xJ.value.recordings, CJ, RJ) : [], pJ = null !== (ZJ = null !== RJ && void 0 !== RJ ? RJ : null === (cJ = tJ[0]) || void 0 === cJ ? void 0 : cJ.recordingId) && void 0 !== ZJ ? ZJ : null, [qJ, jJ] = (0, eJ.useState)(RJ), [IJ, wJ] = (0, eJ.useState)(!1), LJ = (0, eJ.useRef)(null), AJ = (0, eJ.useRef)(null !== RJ), VJ = (0, eJ.useRef)(null);

      function GJ(JJ) {
        JJ === qJ && JJ === pJ || (VJ.current = null, AJ.current = !0, wJ(!0), jJ(JJ), iJ((ZJ => {
          (0, EJ.g)(ZJ, bc, JJ)
        }), {
          push: !0
        }))
      }

      function kJ(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        pJ !== qJ && (VJ.current = pJ), iJ((cJ => {
          (0, EJ.g)(cJ, bc, pJ), (0, EJ.g)(cJ, Ec, (0, zJ.f)(JJ)), ZJ && (0, EJ.g)(cJ, Hc, null)
        }))
      }
      if ((0, eJ.useEffect)((() => {
          null !== RJ && RJ !== VJ.current && jJ(RJ)
        }), [RJ]), (0, eJ.useEffect)((() => {
          AJ.current && null !== LJ.current && (AJ.current = !1, LJ.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [qJ, xJ.status]), "loading" === xJ.status) return (0, gJ.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, gJ.jsx)(HJ.d, {})
      });
      if ("error" === xJ.status) return (0, gJ.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, gJ.jsx)(vJ.e, {
          name: "face-dizzy"
        }), xJ.message]
      });
      const {
        recordings: dJ,
        dailyQuota: MJ
      } = xJ.value;
      if (0 === dJ.length) return (0, gJ.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, gJ.jsx)(vJ.e, {
          name: "video"
        }), PJ(0 === MJ ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const YJ = zJ.H.filter((JJ => dJ.some((ZJ => (0, zJ.E)(ZJ, JJ))))),
        uJ = pJ !== qJ;
      return (0, gJ.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, gJ.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== SJ && (0, gJ.jsxs)(aJ.X, {
            active: !0,
            onClick: () => {
              kJ(hJ, !0)
            },
            children: [PJ("studio:replaysFilterEndedAt", {
              minutes: (0, QJ.y)(SJ.minute, SJ.orLonger ? SJ.minute : 1 / 0)
            }), (0, gJ.jsx)(vJ.e, {
              name: "xmark"
            })]
          }), YJ.map((JJ => (0, gJ.jsx)(aJ.X, {
            active: hJ.includes(JJ),
            onClick: () => {
              ! function(JJ) {
                kJ(hJ.includes(JJ) ? hJ.filter((ZJ => ZJ !== JJ)) : [...hJ, JJ])
              }(JJ)
            },
            children: PJ(ac[JJ])
          }, JJ))), MJ > 0 && (0, gJ.jsx)("span", {
            className: "StudioReplaysQuota",
            children: PJ("studio:replaysQuota", {
              count: MJ
            })
          })]
        }), (0, gJ.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, gJ.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === CJ.length && (0, gJ.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [PJ("studio:replaysNoMatch"), (0, gJ.jsx)(aJ.X, {
                onClick: () => {
                  kJ([], !0)
                },
                children: PJ("studio:replaysClearFilters")
              })]
            }), tJ.map((JJ => (0, gJ.jsx)(zc, {
              item: JJ,
              selected: JJ.recordingId === pJ,
              onSelect: () => {
                GJ(JJ.recordingId)
              }
            }, JJ.recordingId)))]
          }), null !== pJ && (0, gJ.jsxs)("div", {
            ref: LJ,
            className: nJ()("StudioReplayViewer", {
              StudioReplayViewerWaiting: uJ
            }),
            children: [!uJ && (0, gJ.jsx)(Lc, {
              gameAnalyticsId: sJ,
              recordingId: pJ,
              userContext: WJ,
              autoPlay: IJ
            }, pJ), uJ && (0, gJ.jsx)(Ac, {
              onPlay: () => {
                GJ(pJ)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);