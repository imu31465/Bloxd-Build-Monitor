export const id = 327;
export const ids = [327];
export const modules = {
  44273: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => JF
    });
    var tU = FU(55),
      aU = FU(1331),
      gU = FU.n(aU);
    const pU = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      nU = 3e3;

    function NU(UU) {
      return UU.down && UU.inPlay && !UU.bound
    }

    function dU(UU, uU) {
      let FU = 0,
        tU = UU.length;
      for (; FU < tU;) {
        const aU = FU + tU >> 1;
        UU[aU].atMs <= uU ? FU = aU + 1 : tU = aU
      }
      return FU - 1
    }

    function AU(UU) {
      let {
        code: uU,
        unbound: FU
      } = UU;
      return `${uU}:${FU}`
    }

    function oU(UU, uU) {
      return uU[1] - UU[1] || (UU[0] < uU[0] ? -1 : 1)
    }
    const WU = {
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

    function KU(UU) {
      var uU;
      const FU = WU[UU];
      if (void 0 !== FU) return FU;
      const tU = null !== (uU = /^(?:Key|Digit)(.)$/.exec(UU)) && void 0 !== uU ? uU : /^Numpad(.+)$/.exec(UU);
      return null !== tU ? UU.startsWith("Numpad") ? `Num ${tU[1]}` : tU[1] : UU
    }
    const xU = 250,
      LU = 60;
    var eU = FU(1548);
    const bU = 6;

    function qU(UU) {
      const uU = Math.max(0, Math.floor(UU / 1e3)),
        FU = Math.floor(uU / 3600),
        tU = Math.floor(uU % 3600 / 60),
        aU = String(uU % 60).padStart(2, "0");
      return FU > 0 ? `${FU}:${String(tU).padStart(2,"0")}:${aU}` : `${tU}:${aU}`
    }

    function CU(UU, uU) {
      return getComputedStyle(UU).getPropertyValue(uU).trim()
    }

    function vU(UU, uU) {
      switch (UU.kind) {
        case "note":
          return UU.label;
        case "hidden":
          return uU.tabHidden;
        default:
          return uU[UU.kind]
      }
    }

    function iU(UU) {
      let {
        draw: uU,
        className: FU
      } = UU;
      const aU = (0, tU.useRef)(null);
      return (0, tU.useEffect)((() => {
        const UU = aU.current,
          FU = UU.getContext("2d");
        if (null === uU || null === FU) return;
        const {
          clientWidth: tU,
          clientHeight: gU
        } = UU, pU = window.devicePixelRatio;
        UU.width = Math.round(tU * pU), UU.height = Math.round(gU * pU), FU.setTransform(pU, 0, 0, pU, 0, 0), uU(FU, tU, gU, UU)
      }), [uU]), (0, eU.jsx)("canvas", {
        ref: aU,
        className: FU
      })
    }

    function sU(UU) {
      let {
        controller: uU,
        frames: FU,
        input: aU,
        markers: gU,
        inactiveRanges: pU,
        videoGaps: dU,
        labels: AU
      } = UU;
      const {
        timeline: WU
      } = uU, sU = (0, tU.useRef)(null), [GU, PU] = (0, tU.useState)(0), [hU, EU] = (0, tU.useState)(null), yU = (0, tU.useRef)(null), cU = Math.max(1, WU.durationMs);
      ! function(UU, uU, FU) {
        (0, tU.useEffect)((() => {
          let tU = 0,
            aU = NaN;
          const gU = () => {
            var pU;
            tU = requestAnimationFrame(gU);
            const nU = (null !== (pU = uU.current) && void 0 !== pU ? pU : UU.getPositionMs()) / Math.max(1, UU.timeline.durationMs) * 100;
            nU !== aU && (aU = nU, FU.current.style.setProperty("--brv-position", `${nU}%`))
          };
          return gU(), () => {
            cancelAnimationFrame(tU)
          }
        }), [UU])
      }(uU, yU, sU), (0, tU.useEffect)((() => {
        const UU = sU.current,
          uU = new ResizeObserver((() => {
            PU(UU.clientWidth)
          }));
        return uU.observe(UU), () => {
          uU.disconnect()
        }
      }), []);
      const zU = (0, tU.useMemo)((() => 0 === GU ? null : function(UU, uU, FU) {
          const tU = Math.max(1, Math.min(FU, Math.floor(uU.durationMs / xU))),
            aU = uU.durationMs / tU,
            gU = new Array(tU).fill(0);
          for (const pU of UU) uU.contains(pU.atMs) && gU[Math.min(tU - 1, Math.floor(uU.toPosition(pU.atMs) / aU))]++;
          return {
            bucketMs: aU,
            fps: gU.map((UU => 0 === UU ? null : 1e3 * UU / aU))
          }
        }(FU, WU, Math.round(GU))), [FU, WU, GU]),
        JU = uU.lowFps,
        SU = (0, tU.useMemo)((() => null === zU ? null : (UU, uU, FU, tU) => {
          ! function(UU, uU, FU, tU, aU, gU) {
            UU.clearRect(0, 0, FU, tU);
            const pU = FU / uU.fps.length;
            uU.fps.forEach(((uU, FU) => {
              if (null === uU) return;
              const nU = Math.max(1, Math.min(uU, LU) / LU * tU);
              UU.fillStyle = uU < aU ? gU.lowFps : gU.fps, UU.fillRect(FU * pU, tU - nU, Math.max(1, pU), nU)
            }))
          }(UU, zU, uU, FU, JU, {
            fps: CU(tU, "--brv-fps"),
            lowFps: CU(tU, "--brv-low-fps")
          })
        }), [zU, JU]),
        ZU = (0, tU.useMemo)((() => {
          if (0 === GU || !aU.inputRecorded) return null;
          const UU = function(UU, uU, FU) {
            const tU = Math.max(1, uU.durationMs) / FU,
              aU = new Array(FU).fill(0),
              gU = new Array(FU).fill(0);
            for (const pU of UU) {
              if (!pU.down || !uU.contains(pU.atMs)) continue;
              const UU = Math.min(FU - 1, Math.floor(uU.toPosition(pU.atMs) / tU));
              aU[UU]++, NU(pU) && gU[UU]++
            }
            return {
              presses: aU,
              unbound: gU
            }
          }(aU.keys, WU, Math.max(1, Math.round(GU)));
          return (uU, FU, tU, aU) => {
            ! function(UU, uU, FU, tU, aU) {
              UU.clearRect(0, 0, FU, tU);
              const gU = FU / uU.presses.length;
              uU.presses.forEach(((FU, pU) => {
                if (0 === FU) return;
                const nU = uU.unbound[pU] > 0;
                UU.globalAlpha = nU ? 1 : Math.min(1, .35 + .15 * FU), UU.fillStyle = nU ? aU.unbound : aU.presses, UU.fillRect(pU * gU, 0, Math.max(nU ? 2 : 1, gU), tU)
              })), UU.globalAlpha = 1
            }(uU, UU, FU, tU, {
              presses: CU(aU, "--brv-key-press"),
              unbound: CU(aU, "--brv-key-unbound")
            })
          }
        }), [aU, WU, GU]),
        jU = (0, tU.useMemo)((() => function(UU) {
          const uU = [];
          for (const tU of UU) {
            var FU;
            if (!NU(tU)) continue;
            let UU = uU.at(-1);
            (void 0 === UU || tU.atMs - UU.endMs > nU) && (UU = {
              startMs: tU.atMs,
              endMs: tU.atMs,
              counts: new Map
            }, uU.push(UU)), UU.endMs = tU.atMs, UU.counts.set(tU.code, (null !== (FU = UU.counts.get(tU.code)) && void 0 !== FU ? FU : 0) + 1)
          }
          return uU.map((UU => {
            let {
              startMs: uU,
              endMs: FU,
              counts: tU
            } = UU;
            return {
              startMs: uU,
              endMs: FU,
              keys: [...tU].sort(oU)
            }
          }))
        }(aU.keys.filter((UU => WU.contains(UU.atMs))))), [aU.keys, WU]),
        QU = UU => WU.toPosition(UU) / cU * 100,
        rU = UU => QU(UU) / 100 * GU,
        IU = UU => {
          const uU = sU.current.getBoundingClientRect();
          return {
            px: UU - uU.left,
            positionMs: Math.max(0, Math.min(uU.width, UU - uU.left)) / uU.width * cU
          }
        },
        kU = null === hU || 0 === GU ? null : {
          px: hU,
          positionMs: Math.max(0, Math.min(GU, hU)) / GU * cU
        },
        BU = null === kU || null === zU ? null : function(UU, uU) {
          const FU = Math.max(0, Math.min(UU.fps.length - 1, Math.floor(uU / UU.bucketMs))),
            tU = UU.fps[FU];
          return null === tU ? null : Math.round(tU)
        }(zU, kU.positionMs),
        MU = null !== kU && dU.some((UU => kU.px >= rU(UU.startMs) && kU.px < rU(UU.endMs))),
        XU = null === kU ? void 0 : gU.find((UU => {
          var uU;
          return kU.px >= rU(UU.atMs) - bU && kU.px <= rU(null !== (uU = UU.endMs) && void 0 !== uU ? uU : UU.atMs) + bU
        })),
        RU = null === kU ? void 0 : jU.find((UU => kU.px >= rU(UU.startMs) - bU && kU.px <= rU(UU.endMs) + bU));
      return (0, eU.jsxs)("div", {
        ref: sU,
        className: aU.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: UU => {
          UU.currentTarget.setPointerCapture(UU.pointerId);
          const uU = IU(UU.clientX);
          EU(uU.px), yU.current = uU.positionMs
        },
        onPointerMove: UU => {
          const uU = IU(UU.clientX);
          EU(uU.px), null !== yU.current && (yU.current = uU.positionMs)
        },
        onPointerUp: UU => {
          null !== yU.current && (uU.seekToPosition(IU(UU.clientX).positionMs), yU.current = null)
        },
        onPointerCancel: () => {
          yU.current = null, EU(null)
        },
        onPointerLeave: () => {
          EU(null)
        },
        children: [(0, eU.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, eU.jsx)(iU, {
            draw: SU,
            className: "brv-seekbar-canvas"
          }), pU.map((UU => {
            const uU = QU(UU.startMs);
            return (0, eU.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${uU}%`,
                width: QU(UU.endMs) - uU + "%"
              }
            }, UU.startMs)
          })), dU.map((UU => {
            const uU = QU(UU.startMs);
            return (0, eU.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${uU}%`,
                width: QU(UU.endMs) - uU + "%"
              }
            }, UU.startMs)
          })), (0, eU.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== kU && (0, eU.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: kU.px
            }
          })]
        }), aU.inputRecorded && (0, eU.jsx)(iU, {
          draw: ZU,
          className: "brv-seekbar-input"
        }), (0, eU.jsx)("div", {
          className: "brv-seekbar-markers",
          children: gU.map(((UU, uU) => {
            var FU;
            const tU = QU(UU.atMs),
              aU = void 0 !== UU.endMs;
            return (0, eU.jsx)("div", {
              className: `brv-marker brv-marker-${UU.kind}${aU?" brv-marker-range":""}`,
              style: {
                left: `${tU}%`,
                width: aU ? QU(null !== (FU = UU.endMs) && void 0 !== FU ? FU : UU.atMs) - tU + "%" : void 0
              }
            }, uU)
          }))
        }), (0, eU.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== kU && (0, eU.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: kU.px
          },
          children: [qU(kU.positionMs), null !== BU && ` \xb7 ${AU.fps(BU)}`, void 0 !== XU && ` \xb7 ${vU(XU,AU)}`, MU && ` \xb7 ${AU.videoGap}`, void 0 !== RU && ` \xb7 ${AU.unboundKeys((fU=RU.keys,fU.map((UU=>{let[uU,FU]=UU;return FU>1?`${KU(uU)} \xd7${FU}`:KU(uU)})).join(", ")))}`]
        })]
      });
      var fU
    }
    var GU = FU(6215),
      PU = FU(1424),
      hU = FU(6072),
      EU = FU(1811),
      yU = FU(1796),
      cU = FU(1712),
      zU = FU(8182),
      JU = FU(6690),
      SU = FU(6686);
    const ZU = [.5, 1, 2, 4, 8, 16];
    var jU = FU(44280);

    function QU(UU) {
      const uU = UU.filter((UU => UU.endMs > UU.startMs)).sort(((UU, uU) => UU.startMs - uU.startMs)),
        FU = [];
      for (const tU of uU) {
        const UU = FU.at(-1);
        void 0 !== UU && tU.startMs <= UU.endMs ? UU.endMs = Math.max(UU.endMs, tU.endMs) : FU.push({
          ...tU
        })
      }
      return FU
    }
    class rU {
      constructor(UU) {
        this.Ie = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.Ie = QU(UU), this.positionStarts = [];
        let uU = 0;
        for (const FU of this.Ie) this.positionStarts.push(uU), uU += FU.endMs - FU.startMs;
        this.durationMs = uU
      }
      get startMs() {
        var UU, uU;
        return null !== (UU = null === (uU = this.Ie[0]) || void 0 === uU ? void 0 : uU.startMs) && void 0 !== UU ? UU : 0
      }
      get endMs() {
        var UU, uU;
        return null !== (UU = null === (uU = this.Ie.at(-1)) || void 0 === uU ? void 0 : uU.endMs) && void 0 !== UU ? UU : 0
      }
      toPosition(UU) {
        for (let uU = 0; uU < this.Ie.length; uU++) {
          const FU = this.Ie[uU];
          if (UU < FU.endMs) return this.positionStarts[uU] + Math.max(0, UU - FU.startMs)
        }
        return this.durationMs
      }
      toTime(UU) {
        const uU = Math.max(0, Math.min(this.durationMs, UU));
        for (let FU = this.Ie.length - 1; FU >= 0; FU--)
          if (uU >= this.positionStarts[FU]) return this.Ie[FU].startMs + (uU - this.positionStarts[FU]);
        return this.startMs
      }
      contains(UU) {
        return this.Ie.some((uU => UU >= uU.startMs && UU < uU.endMs))
      }
      nextPlayableTime(UU) {
        for (const uU of this.Ie) {
          if (UU < uU.startMs) return uU.startMs;
          if (UU < uU.endMs) return UU
        }
        return null
      }
    }

    function IU(UU) {
      return [...UU].sort(((UU, uU) => UU.startMs - uU.startMs))
    }

    function kU(UU, uU) {
      let FU = 1 / 0,
        tU = -1 / 0;
      const aU = UU => {
        FU = Math.min(FU, UU), tU = Math.max(tU, UU)
      };
      for (const gU of [...UU.videoSegments, ...UU.telemetryChunks]) aU(gU.startMs), aU(gU.endMs);
      for (const gU of UU.domEvents) aU(uU.toEpoch(gU.timestamp));
      return FU < tU ? {
        startMs: FU,
        endMs: tU
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class BU {
      constructor(UU, uU) {
        this.wallNowMs = uU, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = UU, this.anchorWallMs = uU()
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
    const MU = "bloxd-clock";
    class XU {
      constructor(UU) {
        this.samples = void 0, this.samples = [];
        for (const FU of UU) {
          var uU;
          const UU = FU.data;
          FU.type === jU.e.Custom && (null === UU || void 0 === UU ? void 0 : UU.tag) === MU && "number" === typeof(null === (uU = UU.payload) || void 0 === uU ? void 0 : uU.epochMs) && this.samples.push({
            domMs: FU.timestamp,
            offsetMs: UU.payload.epochMs - FU.timestamp
          })
        }
        this.samples.sort(((UU, uU) => UU.domMs - uU.domMs))
      }
      toEpoch(UU) {
        return UU + this.offsetAtDom(UU)
      }
      toDom(UU) {
        return UU - this.offsetAtDom(UU)
      }
      offsetAtDom(UU) {
        var uU, FU;
        let tU = 0,
          aU = this.samples.length - 1;
        for (; tU < aU;) {
          const uU = Math.ceil((tU + aU) / 2);
          this.samples[uU].domMs <= UU ? tU = uU : aU = uU - 1
        }
        return null !== (uU = null === (FU = this.samples[tU]) || void 0 === FU ? void 0 : FU.offsetMs) && void 0 !== uU ? uU : 0
      }
    }
    const RU = new Set([jU.i.MouseMove, jU.i.MouseInteraction, jU.i.Scroll, jU.i.Input, jU.i.TouchMove, jU.i.Drag]),
      fU = "bloxd-active",
      lU = "player_death",
      OU = "error",
      TU = {
        $exception: "error",
        [OU]: "error",
        death: "death",
        [lU]: "death"
      };

    function HU(UU, uU, FU) {
      return function(UU, uU) {
        const FU = [];
        for (const tU of UU) {
          let UU = tU.startMs;
          for (const aU of uU) aU.endMs <= UU || aU.startMs >= tU.endMs || (aU.startMs > UU && FU.push({
            startMs: UU,
            endMs: aU.startMs
          }), UU = Math.max(UU, aU.endMs));
          UU < tU.endMs && FU.push({
            startMs: UU,
            endMs: tU.endMs
          })
        }
        return FU
      }(function(UU) {
        const uU = [];
        for (const FU of UU) {
          const UU = uU.at(-1);
          void 0 !== UU && FU.atMs - UU.endMs <= 5e3 ? UU.endMs = FU.atMs : uU.push({
            startMs: FU.atMs,
            endMs: FU.atMs
          })
        }
        return uU
      }(UU), QU([...uU, ...FU])).filter((UU => UU.endMs - UU.startMs >= 1e3))
    }

    function mU(UU) {
      var uU, FU, tU;
      return UU.type === jU.e.IncrementalSnapshot ? RU.has(null !== (FU = null === (tU = UU.data) || void 0 === tU ? void 0 : tU.source) && void 0 !== FU ? FU : -1) : UU.type === jU.e.Custom && (null === (uU = UU.data) || void 0 === uU ? void 0 : uU.tag) === fU
    }

    function wU(UU, uU) {
      const FU = [];
      for (const pU of UU)
        if (pU.type === jU.e.Custom) {
          var tU;
          const UU = null === (tU = pU.data) || void 0 === tU ? void 0 : tU.tag,
            aU = void 0 === UU ? void 0 : TU[UU];
          void 0 !== aU && FU.push({
            kind: aU,
            atMs: uU.toEpoch(pU.timestamp)
          })
        } else if (pU.type === jU.e.Plugin) {
        var aU, gU;
        const UU = pU.data;
        "rrweb/console@1" !== (null === UU || void 0 === UU ? void 0 : UU.plugin) || "error" !== (null === (aU = UU.payload) || void 0 === aU ? void 0 : aU.level) && "assert" !== (null === (gU = UU.payload) || void 0 === gU ? void 0 : gU.level) || FU.push({
          kind: "error",
          atMs: uU.toEpoch(pU.timestamp)
        })
      }
      return FU
    }
    const YU = 3e6;
    class VU {
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : YU;
        this.fetchUrls = UU, this.onUrls = uU, this.wallNowMs = FU, this.refreshableAfterMs = tU, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = FU()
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
        const uU = this.wallNowMs();
        this.lastRefreshWallMs = uU;
        let FU = !1;
        UU().then((UU => {
          this.destroyed || (this.urlsFetchedAtWallMs = uU, this.onUrls(UU))
        })).catch((UU => {
          console.error("Failed to refresh the replay's URLs.", UU), FU = !0
        })).finally((() => {
          this.inFlight = !1, FU && this.request()
        }))
      }
    }
    class DU {
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : YU;
        this.source = UU, this.description = uU, this.wallNowMs = FU, this.refreshableAfterMs = tU, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(UU) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const uU = this.wallNowMs();
        for (const FU of UU) this.entries.set(FU.sequence, {
          urls: FU,
          fetchedAtWallMs: uU
        })
      }
      get(UU) {
        const uU = this.getFresh(UU);
        return null !== uU ? uU : null === this.source || this.unavailable.has(UU) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(UU) {
        return null === this.getFresh(UU) && !this.unavailable.has(UU)
      }
      request(UU) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const uU = UU.filter((UU => this.needs(UU)));
        uU.length > 0 && this.fetch(this.source, uU.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(UU) {
        const uU = this.entries.get(UU);
        return void 0 === uU ? null : null === this.source || this.wallNowMs() - uU.fetchedAtWallMs < this.refreshableAfterMs ? uU.urls : null
      }
      fetch(UU, uU) {
        this.inFlight = !0;
        const FU = this.wallNowMs();
        UU.load(uU).then((UU => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const tU = new Set;
          for (const uU of UU) this.entries.set(uU.sequence, {
            urls: uU,
            fetchedAtWallMs: FU
          }), tU.add(uU.sequence);
          for (const FU of uU) tU.has(FU) || (console.warn(`Replay sequence ${FU} has no ${this.description}.`), this.unavailable.add(FU))
        })).catch((UU => {
          console.error(`Failed to fetch the replay's ${this.description}.`, UU), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class Uu {
      constructor(UU, uU, FU, tU) {
        let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          pU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : YU;
        this.load = uU, this.onLoaded = FU, this.onFailed = tU, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = uu([]), this.hidden = [], this.destroyed = !1, this.chunks = [...UU].sort(((UU, uU) => UU.startMs - uU.startMs)).map((UU => ({
          chunk: UU,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new DU(aU, "telemetry URLs", gU, pU), this.urls.reset(tu(UU))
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
      update(UU, uU, FU) {
        if (null === this.load || this.destroyed) return;
        const tU = uU.toPosition(UU),
          aU = uU.toTime(tU - 1e4),
          gU = uU.toTime(tU + 6e4 * Math.max(1, FU)),
          pU = uU.toTime(tU + 12e4 * Math.max(1, FU)),
          nU = this.chunks.filter((UU => "idle" === UU.status && UU.chunk.endMs >= aU && UU.chunk.startMs <= pU)).sort(((uU, FU) => au(UU, uU.chunk) - au(UU, FU.chunk)));
        this.urls.request(nU.flatMap((UU => {
          var uU;
          let {
            chunk: FU
          } = UU;
          return null !== (uU = FU.sequence) && void 0 !== uU ? uU : []
        })));
        for (const NU of nU) {
          if (this.loading >= 3) return;
          const UU = NU.chunk.startMs <= gU ? this.getUrl(NU.chunk) : null;
          null !== UU && this.startLoad(NU, UU, this.load)
        }
      }
      replaceUrls(UU) {
        this.urls.reset(tu(UU));
        for (const uU of this.chunks) {
          const FU = UU.find((UU => UU.startMs === uU.chunk.startMs && UU.endMs === uU.chunk.endMs));
          void 0 !== FU && (uU.chunk = FU, "failed" === uU.status && (uU.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(UU) {
        var uU;
        if (void 0 === UU.sequence) return null !== (uU = UU.url) && void 0 !== uU ? uU : null;
        const FU = this.urls.get(UU.sequence);
        return "string" === typeof FU ? null : FU.url
      }
      startLoad(UU, uU, FU) {
        UU.status = "loading", UU.attempts++, this.loading++, FU(uU).then((uU => {
          this.destroyed || (UU.status = "loaded", UU.telemetry = uU, this.merge(), this.onLoaded())
        })).catch((uU => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${UU.chunk.startMs}-${UU.chunk.endMs}.`, uU), UU.status = UU.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const UU = [];
        let uU = !1;
        for (const tU of this.chunks) {
          const FU = UU.at(-1);
          if (null === tU.telemetry) {
            uU = !1;
            continue
          }
          const aU = Fu(tU.telemetry, tU.chunk);
          void 0 !== FU && uU && tU.chunk.startMs <= FU.endMs + 1e3 ? (FU.telemetry.push(aU), FU.endMs = tU.chunk.endMs) : (UU.push({
            telemetry: [aU],
            endMs: tU.chunk.endMs
          }), uU = !0)
        }
        const FU = UU.map((UU => function(UU, uU) {
          const FU = UU.actions.at(-1);
          if (void 0 === FU || 0 === FU.bits) return UU;
          return {
            ...UU,
            actions: [...UU.actions, {
              atMs: uU,
              bits: 0
            }]
          }
        }(uu(UU.telemetry), UU.endMs)));
        this.merged = uu(FU), this.hidden = FU.flatMap(((uU, FU) => function(UU, uU) {
          const FU = [];
          let tU = null;
          for (const {
              atMs: aU,
              event: gU
            }
            of UU.events) "hidden" === gU && null === tU ? tU = aU : "visible" === gU && null !== tU && (FU.push({
            startMs: tU,
            endMs: aU
          }), tU = null);
          return null !== tU && FU.push({
            startMs: tU,
            endMs: uU
          }), QU(FU)
        }(uU, UU[FU].endMs)))
      }
    }

    function uu(UU) {
      return {
        inputRecorded: UU.some((UU => UU.keys.length > 0)),
        frames: UU.flatMap((UU => UU.frames)),
        states: UU.flatMap((UU => UU.states)),
        events: UU.flatMap((UU => UU.events)),
        actions: UU.flatMap((UU => UU.actions)),
        keys: UU.flatMap((UU => UU.keys))
      }
    }

    function Fu(UU, uU) {
      const {
        actions: FU
      } = UU;
      return !UU.inputRecorded || FU.length > 0 && FU[0].atMs <= uU.startMs + 1 ? UU : {
        ...UU,
        actions: [{
          atMs: uU.startMs,
          bits: 0
        }, ...FU]
      }
    }

    function tu(UU) {
      return UU.flatMap((UU => {
        let {
          sequence: uU,
          url: FU
        } = UU;
        return void 0 === uU || void 0 === FU ? [] : [{
          sequence: uU,
          url: FU
        }]
      }))
    }

    function au(UU, uU) {
      return UU < uU.startMs ? uU.startMs - UU : UU > uU.endMs ? 2 * (UU - uU.endMs) : 0
    }
    class gu {
      constructor(UU, uU, FU, tU) {
        this.data = UU, this.domClock = uU, this.timeline = FU, this.options = tU, this.telemetry = void 0, this.activityTimes = void 0, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.activityTimes = function(UU, uU) {
          return UU.filter(mU).map((UU => uU.toEpoch(UU.timestamp)))
        }(UU.domEvents, uU), this.telemetry = new Uu(UU.telemetryChunks, tU.loadTelemetryChunk, (() => {
          this.rebuild()
        }), tU.onTelemetryFailed, tU.telemetryUrls), this.rebuild()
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
      update(UU, uU) {
        this.telemetry.update(UU, this.timeline, uU)
      }
      replaceTelemetryUrls(UU) {
        this.telemetry.replaceUrls(UU)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(UU) {
        return this.telemetry.hiddenRanges.some(pu(UU))
      }
      isVideoGapAt(UU) {
        return this.videoGapRanges.some(pu(UU))
      }
      rebuild() {
        const UU = this.telemetry.telemetry,
          uU = this.telemetry.hiddenRanges;
        this.videoGapRanges = HU(UU.frames, this.data.videoSegments, uU), this.inactiveRangeList = function(UU, uU, FU, tU) {
          const aU = [...uU];
          if (UU.length > 0) {
            const uU = [FU.startMs, ...UU, FU.endMs];
            for (let UU = 1; UU < uU.length; UU++) {
              const FU = uU[UU - 1],
                gU = uU[UU] - 1e3;
              gU - FU >= tU && aU.push({
                startMs: FU,
                endMs: gU
              })
            }
          }
          return QU(aU).filter((UU => UU.endMs - UU.startMs >= tU))
        }(this.activityTimes, uU, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(UU) {
          const {
            timeline: uU
          } = UU;
          return [...wU(UU.domEvents, UU.domClock), ...UU.telemetry.events.filter((UU => {
            let {
              event: uU
            } = UU;
            return "contextLost" === uU
          })).map((UU => {
            let {
              atMs: uU
            } = UU;
            return {
              kind: "graphicsCrash",
              atMs: uU
            }
          })), ...UU.hidden.map((UU => ({
            kind: "hidden",
            atMs: UU.startMs,
            endMs: UU.endMs
          }))), ...UU.extraMarkers].filter((UU => UU.atMs >= uU.startMs && UU.atMs <= uU.endMs && (uU.contains(UU.atMs) || uU.contains(UU.atMs - 1)))).sort(((UU, uU) => UU.atMs - uU.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: UU,
          extraMarkers: this.data.markers,
          hidden: uU,
          timeline: this.timeline
        })
      }
    }

    function pu(UU) {
      return uU => UU >= uU.startMs && UU < uU.endMs
    }
    class nu {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (UU, uU, FU) => {
            let {
              replayer: tU
            } = FU;
            this.record(UU), uU && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(tU)
            })))
          }
        }
      }
      settle(UU) {
        const uU = UU.iframe.contentDocument;
        if (null === uU || void 0 === uU || !uU.documentElement.classList.contains("rrweb-paused")) return;
        const FU = UU.getMetaData().startTime + UU.getCurrentTime();
        ! function(UU, uU, FU, tU) {
          for (const aU of UU) {
            const UU = aU.effect,
              gU = FU.get(uU.getId(UU.target)),
              pU = void 0 === gU ? 1 / 0 : tU - gU,
              nU = Math.min(Math.max(pU, Number(aU.currentTime)), Number(UU.getComputedTiming().endTime));
            Number.isFinite(nU) && (aU.currentTime = nU)
          }
        }(uU.getAnimations(), UU.getMirror(), this.addedAt, FU)
      }
      record(UU) {
        if (UU.type === jU.e.FullSnapshot) this.addedAt.clear();
        else if (UU.type === jU.e.IncrementalSnapshot && UU.data.source === jU.i.Mutation) {
          for (const {
              id: uU
            }
            of UU.data.removes) this.addedAt.delete(uU);
          for (const {
              node: uU
            }
            of UU.data.adds) this.addedAt.set(uU.id, UU.timestamp)
        }
      }
    }
    const Nu = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      du = new Set(["srcset", "imagesrcset"]),
      Au = new Set(["to", "from", "by", "values"]),
      ou = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      Wu = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      Ku = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      xu = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      Lu = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      eu = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      bu = /^data:image\/(?!svg)/i,
      qu = "about:invalid";

    function Cu(UU, uU) {
      let {
        hosts: FU
      } = uU, tU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const aU = UU.trim();
      if (/[\\\u0000-\u001f]/.test(aU)) return !1;
      if (!eu.test(aU)) return !0;
      let gU;
      try {
        gU = new URL(aU.startsWith("//") ? `https:${aU}` : aU)
      } catch {
        return !1
      }
      return "data:" === gU.protocol ? tU ? "text/css" !== aU.slice(5).split(/[,;]/)[0].trim().toLowerCase() : bu.test(aU) : "blob:" === gU.protocol || ("http:" === gU.protocol || "https:" === gU.protocol) && FU.some((UU => gU.hostname === UU || gU.hostname.endsWith(`.${UU}`)))
    }

    function vu(UU, uU) {
      return UU.replace(Wu, (function(UU) {
        for (var FU = arguments.length, tU = new Array(FU > 1 ? FU - 1 : 0), aU = 1; aU < FU; aU++) tU[aU - 1] = arguments[aU];
        if (Cu(tU.slice(0, 7).find((UU => "string" === typeof UU)), uU, !0)) return UU;
        const gU = UU.slice(0, 4).toLowerCase();
        return "url(" === gU ? `url("${qu}")` : "@imp" === gU ? `@import "${qu}"` : `"${qu}"`
      }))
    }

    function iu(UU) {
      return Lu.test(UU.replace(Wu, '""'))
    }

    function su(UU) {
      let uU = "between";
      for (let FU = 0; FU < UU.length; FU++) {
        const tU = UU[FU];
        if ("/" === tU && "*" === UU[FU + 1]) {
          if (FU = UU.indexOf("*/", FU + 2), -1 === FU) return "open";
          FU++, uU = "between"
        } else if ('"' === tU || "'" === tU) {
          for (FU++; FU < UU.length && UU[FU] !== tU && !/[\n\r\f]/.test(UU[FU]); FU++) "\\" === UU[FU] && FU++;
          if (FU >= UU.length) return "open";
          uU = "token"
        } else "\\" === tU ? (FU++, uU = "token") : ";" === tU || "{" === tU || "}" === tU ? uU = "between" : /\s/.test(tU) || (uU = "token")
      }
      return uU
    }

    function Gu(UU, uU) {
      const FU = vu(UU, uU);
      if (iu(FU) || "open" === su(FU)) return "";
      if (!FU.includes("\\")) return FU;
      const tU = function(UU) {
        return UU.replace(xu, ((UU, uU, FU) => void 0 !== uU ? String.fromCodePoint(Math.min(parseInt(uU, 16), 1114111)) : null !== FU && void 0 !== FU ? FU : ""))
      }(FU);
      return vu(tU, uU) !== tU || iu(tU) ? "" : FU
    }

    function Pu(UU, uU) {
      const FU = Ku.test(UU) ? Gu(UU, uU) : UU;
      return FU.split("/* rr_split */").every((UU => "between" === su(UU))) ? FU : ""
    }

    function hu(UU, uU, FU) {
      if ("string" === typeof uU) {
        const tU = UU.toLowerCase();
        if (ou.has(tU)) return null;
        if (du.has(tU)) return function(UU, uU) {
          return UU.split(",").every((UU => {
            const FU = UU.trim().split(/\s+/)[0];
            return void 0 === FU || "" === FU || Cu(FU, uU)
          }))
        }(uU, FU) ? uU : null;
        if (Au.has(tU)) {
          return uU.split(";").every((UU => Cu(UU, FU))) ? hu("", uU, FU) : null
        }
        return Nu.has(tU) ? Cu(uU, FU) ? uU : null : "_csstext" === tU ? Pu(uU, FU) : Ku.test(uU) ? Gu(uU, FU) : uU
      }
      if (Array.isArray(uU)) return uU.map((UU => hu("", UU, FU)));
      if (null !== uU && "object" === typeof uU) {
        const tU = "style" === UU.toLowerCase(),
          aU = {};
        for (const [UU, pU] of Object.entries(uU)) aU[UU] = hu(tU ? "" : UU, pU, FU);
        const {
          id: gU
        } = aU;
        if ("number" === typeof gU && FU.styleTextIds.has(gU))
          for (const UU of ["textContent", "value"]) {
            const uU = aU[UU];
            "string" === typeof uU && (aU[UU] = Pu(uU, FU))
          }
        return aU
      }
      return uU
    }

    function Eu(UU, uU) {
      const FU = (UU, tU) => {
        if (null === UU || "object" !== typeof UU) return;
        const aU = UU;
        if (uU(aU, tU), Array.isArray(aU.childNodes))
          for (const uU of aU.childNodes) FU(uU, aU.id)
      };
      for (const tU of UU) {
        const UU = tU.data;
        if (tU.type === jU.e.FullSnapshot) FU(null === UU || void 0 === UU ? void 0 : UU.node, null);
        else if (tU.type === jU.e.IncrementalSnapshot && Array.isArray(null === UU || void 0 === UU ? void 0 : UU.adds))
          for (const uU of UU.adds) FU(null === uU || void 0 === uU ? void 0 : uU.node, null === uU || void 0 === uU ? void 0 : uU.parentId)
      }
    }

    function yu(UU) {
      const uU = new Set,
        FU = [];
      Eu(UU, ((UU, tU) => {
        let {
          id: aU,
          tagName: gU
        } = UU;
        "number" === typeof aU && ("string" === typeof gU && "style" === gU.toLowerCase() && uU.add(aU), FU.push({
          id: aU,
          parentId: tU
        }))
      }));
      const tU = new Set;
      for (const {
          id: aU,
          parentId: gU
        }
        of FU) "number" === typeof gU && uU.has(gU) && tU.add(aU);
      return tU
    }
    const cu = {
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
      zu = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      Ju = "(min-width: 0px)",
      Su = "(not (min-width: 0px))",
      Zu = /@media\b[^{;]*/gi,
      ju = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      Qu = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      ru = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function Iu(UU) {
      const uU = UU.attributes,
        FU = null === uU || void 0 === uU ? void 0 : uU.rel,
        tU = null === uU || void 0 === uU ? void 0 : uU.href;
      return "link" === UU.tagName && "string" === typeof FU && FU.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof tU ? tU : null
    }

    function ku(UU) {
      const uU = new Map;
      Eu(UU, (UU => {
        const FU = Iu(UU);
        null !== FU && uU.set(UU.id, FU)
      }));
      const FU = new Map;
      for (const aU of UU) {
        const UU = aU.data;
        if (aU.type === jU.e.IncrementalSnapshot && (null === UU || void 0 === UU ? void 0 : UU.source) === jU.i.Mutation)
          for (const aU of null !== (tU = UU.attributes) && void 0 !== tU ? tU : []) {
            var tU;
            const UU = aU.attributes._cssText,
              gU = uU.get(aU.id);
            "string" !== typeof UU || void 0 === gU || FU.has(gU) || FU.set(gU, UU)
          }
      }
      return FU
    }

    function Bu(UU, uU, FU) {
      var tU;
      if ("string" === typeof UU) {
        if (!uU) return UU;
        const tU = function(UU) {
          return UU.replace(Qu, "$1-webkit-mask-clip: $3; $2")
        }(UU);
        return null === FU.pointer ? tU : function(UU, uU) {
          return UU.replace(Zu, (UU => UU.replace(ju, ((UU, FU, tU) => {
            const aU = FU.toLowerCase(),
              gU = cu[uU][aU];
            if (void 0 === tU) return "none" === gU ? Su : Ju;
            const pU = tU.toLowerCase();
            return zu[aU].includes(pU) ? pU === gU ? Ju : Su : UU
          }))))
        }(tU, FU.pointer)
      }
      if (Array.isArray(UU)) {
        let uU = !1;
        const tU = UU.map((UU => {
          const tU = Bu(UU, !1, FU);
          return uU ||= tU !== UU, tU
        }));
        return uU ? tU : UU
      }
      if (null === UU || "object" !== typeof UU) return UU;
      const aU = function(UU, uU) {
          const FU = UU.attributes,
            tU = Iu(UU),
            aU = null !== tU && void 0 === (null === FU || void 0 === FU ? void 0 : FU._cssText) ? uU.sheets.get(tU) : void 0;
          return void 0 === aU ? UU : {
            ...UU,
            attributes: {
              ...FU,
              _cssText: aU
            }
          }
        }(UU, FU),
        {
          id: gU
        } = aU,
        pU = "number" === typeof gU && FU.styleTextIds.has(gU);
      let nU = null;
      for (const [NU, dU] of Object.entries(aU)) {
        const UU = Bu(dU, ru.has(NU) || pU && ("textContent" === NU || "value" === NU), FU);
        UU !== dU && (nU ??= {
          ...aU
        }, nU[NU] = UU)
      }
      return null !== (tU = nU) && void 0 !== tU ? tU : aU
    }
    const Mu = "brv-styles",
      Xu = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      Ru = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${Xu.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class fu {
      static create(UU, uU, FU, tU, aU, gU, pU, nU) {
        if (!uU.some((UU => UU.type === jU.e.FullSnapshot))) return null;
        const NU = function(UU, uU) {
          const FU = {
            sheets: ku(UU),
            styleTextIds: yu(UU),
            pointer: uU
          };
          return UU.map((UU => {
            if (UU.type !== jU.e.FullSnapshot && UU.type !== jU.e.IncrementalSnapshot) return UU;
            const uU = Bu(UU.data, !1, FU);
            return uU === UU.data ? UU : {
              ...UU,
              data: uU
            }
          }))
        }(function(UU, uU) {
          const FU = {
            hosts: uU,
            styleTextIds: yu(UU)
          };
          return UU.map((UU => UU.type === jU.e.Meta ? UU : {
            ...UU,
            data: hu("data", UU.data, FU)
          }))
        }(uU, gU), FU);
        return new fu(UU, NU, tU, aU, pU, nU)
      }
      constructor(UU, uU, FU, tU, aU, gU) {
        var pU, nU, NU, dU;
        this.domClock = FU, this.canvasSelectors = tU, this.videoLayer = aU, this.replayer = void 0, this.pausedAnimations = new nu, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (pU = null === (nU = uU[0]) || void 0 === nU ? void 0 : nU.timestamp) && void 0 !== pU ? pU : 0, this.lastDomMs = null !== (NU = null === (dU = uU.at(-1)) || void 0 === dU ? void 0 : dU.timestamp) && void 0 !== NU ? NU : 0, this.replayer = new jU.l(uU, {
          root: UU,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: Xu
        }), this.replayer.on("resize", (UU => {
          const {
            width: uU,
            height: FU
          } = UU;
          gU({
            width: uU,
            height: FU
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(UU, uU) {
        const FU = this.domOffsetAt(UU);
        uU ? this.replayer.play(FU) : this.replayer.pause(FU), this.lastDomCheckMs = performance.now()
      }
      update(UU, uU, FU) {
        FU - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = FU, this.placeVideoOverCanvas()), uU && FU - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = FU, this.checkDrift(UU))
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
        const uU = this.domOffsetAt(UU);
        uU >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - uU) > 400 && this.replayer.play(uU)
      }
      placeVideoOverCanvas() {
        const UU = this.replayer.iframe.contentDocument,
          uU = null === UU ? null : function(UU, uU) {
            for (const FU of uU) {
              const uU = UU.querySelector(FU);
              if (null !== uU) return uU
            }
            return null
          }(UU, this.canvasSelectors),
          FU = this.videoLayer.element;
        null !== uU ? (FU.previousSibling !== uU && uU.after(FU), FU.style.display = "", FU.style.left = `${uU.offsetLeft}px`, FU.style.top = `${uU.offsetTop}px`, FU.style.width = `${uU.offsetWidth}px`, FU.style.height = `${uU.offsetHeight}px`) : FU.style.display = "none"
      }
    }
    const lu = {
      width: 1280,
      height: 720
    };
    class Ou {
      constructor(UU, uU) {
        this.root = UU, this.onViewportChanged = uU, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", UU.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(UU)
      }
      setViewport(UU) {
        var uU;
        null === UU || UU.width <= 0 || UU.height <= 0 || UU.width === (null === (uU = this.viewport) || void 0 === uU ? void 0 : uU.width) && UU.height === this.viewport.height || (this.viewport = UU, this.element.style.width = `${UU.width}px`, this.element.style.height = `${UU.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var UU;
        const uU = null !== (UU = this.viewport) && void 0 !== UU ? UU : lu,
          FU = this.root.getBoundingClientRect(),
          tU = Math.min(FU.width / uU.width, FU.height / uU.height),
          aU = (FU.width - uU.width * tU) / 2,
          gU = (FU.height - uU.height * tU) / 2;
        this.element.style.transform = `translate(${aU}px, ${gU}px) scale(${tU})`
      }
    }
    class Tu {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : YU;
        this.urls = void 0, this.urls = new DU(UU, "video URLs", uU, FU)
      }
      reset(UU) {
        this.urls.reset(UU.flatMap((UU => {
          var uU;
          return null !== (uU = function(UU) {
            return "url" in UU ? null === UU.url ? null : {
              sequence: UU.sequence,
              url: UU.url
            } : void 0 === UU.partUrls ? null : {
              sequence: UU.sequence,
              partUrls: UU.partUrls
            }
          }(UU)) && void 0 !== uU ? uU : []
        })))
      }
      get(UU) {
        return this.urls.get(UU)
      }
      update(UU, uU, FU) {
        this.urls.request(function(UU, uU, FU, tU) {
          return UU.filter((UU => UU.endMs > uU && UU.startMs < uU + FU && tU(UU.sequence))).map((UU => UU.sequence))
        }(UU, uU, 12e4 * Math.max(1, FU), (UU => this.urls.needs(UU))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function Hu(UU, uU, FU) {
      const tU = [];
      let aU = UU.length,
        gU = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, UU.length)
      }, (() => (async () => {
        for (; gU < aU;) {
          const nU = gU++;
          try {
            tU[nU] = await uU(UU[nU], FU)
          } catch (pU) {
            if (FU.aborted) throw pU;
            console.warn(`Replay video part ${nU} failed to load; playing the parts before it.`, pU), aU = Math.min(aU, nU)
          }
        }
      })()))), tU.slice(0, aU)
    }

    function mu(UU) {
      const uU = [];
      let FU = 0;
      for (const AU of UU) uU.push(FU), FU += AU.byteLength;
      let tU = 0;
      const aU = FU => {
          for (; uU[tU] > FU;) tU--;
          for (; tU + 1 < uU.length && uU[tU + 1] <= FU;) tU++;
          return UU[tU][FU - uU[tU]]
        },
        gU = UU => aU(UU) * 2 ** 24 + 65536 * aU(UU + 1) + 256 * aU(UU + 2) + aU(UU + 3);
      let pU = 0,
        nU = !1,
        NU = !1,
        dU = 0;
      for (; pU + 8 <= FU;) {
        const UU = String.fromCharCode(aU(pU + 4), aU(pU + 5), aU(pU + 6), aU(pU + 7));
        let uU = gU(pU);
        if (1 === uU) {
          if (pU + 16 > FU) break;
          uU = gU(pU + 8) * 2 ** 32 + gU(pU + 12)
        } else 0 === uU && (uU = FU - pU);
        if (uU < 8 || pU + uU > FU) break;
        pU += uU, "moov" === UU ? nU = !0 : "moof" === UU ? NU = !0 : "mdat" === UU && NU ? (NU = !1, dU = pU) : !NU && dU > 0 && (dU = pU)
      }
      return nU && dU > 0 ? dU : null
    }
    async function wu(UU, uU) {
      const FU = await fetch(UU, {
        signal: uU
      });
      if (!FU.ok) throw new Error(`HTTP ${FU.status}`);
      return FU.arrayBuffer()
    }
    class Yu {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wu,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = UU, this.capacity = uU, this.blobs = new Map
      }
      get(UU, uU) {
        const FU = Vu(UU, uU),
          tU = this.blobs.get(FU);
        return void 0 === tU ? null : (this.remember(FU, tU), tU)
      }
      async load(UU, uU, FU) {
        const tU = await Hu(uU, this.fetchPart, FU),
          aU = function(UU) {
            const uU = UU.map((UU => new Uint8Array(UU))),
              FU = mu(uU);
            return null === FU ? null : new Blob(function(UU, uU) {
              const FU = [];
              let tU = uU;
              for (const aU of UU) {
                if (tU <= 0) break;
                FU.push(aU.byteLength <= tU ? aU : aU.subarray(0, tU)), tU -= aU.byteLength
              }
              return FU
            }(uU, FU), {
              type: "video/mp4"
            })
          }(tU);
        return null !== aU && tU.length === uU.length && this.remember(Vu(UU, uU.length), aU), aU
      }
      remember(UU, uU) {
        this.blobs.delete(UU), this.blobs.set(UU, uU), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function Vu(UU, uU) {
      return `${UU}/${uU}`
    }

    function Du(UU) {
      const uU = function(UU) {
        return UU.map(((uU, FU) => {
          const tU = UU[FU + 1];
          return void 0 === tU ? uU.endMs : Math.min(uU.endMs, tU.startMs)
        }))
      }(UU);
      return UU.map(((UU, FU) => ({
        ...UU,
        endMs: uU[FU]
      }))).filter((UU => UU.endMs > UU.startMs))
    }

    function UF(UU, uU) {
      let FU = 0,
        tU = UU.length - 1;
      for (; FU <= tU;) {
        const aU = FU + tU >> 1,
          gU = UU[aU];
        if (uU < gU.startMs) tU = aU - 1;
        else {
          if (!(uU >= gU.endMs)) return gU;
          FU = aU + 1
        }
      }
      return null
    }

    function uF(UU, uU) {
      return (uU - UU.startMs) / 1e3
    }

    function FF(UU) {
      return Math.max(.4, .1 * UU)
    }

    function tF(UU) {
      return Math.max(.0625, Math.min(16, UU))
    }
    class aF {
      constructor(UU, uU, FU, tU, aU, gU, pU) {
        this.still = uU, this.clock = FU, this.frameDurationS = tU, this.wallNowMs = aU, this.onLoadFailed = pU, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new Yu, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = Du(UU), this.segmentUrls = new Tu(gU), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(UU) {
        var uU, FU;
        const tU = null !== (uU = null !== (FU = UF(this.segments, UU)) && void 0 !== FU ? FU : this.segments.find((uU => uU.startMs > UU))) && void 0 !== uU ? uU : this.segments.at(-1);
        return void 0 === tU ? null : {
          width: tU.width,
          height: tU.height
        }
      }
      failedAt(UU) {
        const uU = UF(this.segments, UU);
        return null !== uU && this.failed.has(uU.sequence)
      }
      replaceSegments(UU, uU) {
        for (const FU of this.slots.values()) this.release(FU);
        this.slots.clear(), this.failed.clear(), this.segments = Du(UU), this.segmentUrls.reset(this.segments), this.still = uU
      }
      update(UU) {
        var uU, FU;
        this.segmentUrls.update(this.segments, UU, this.clock.speed);
        const tU = UF(this.segments, UU),
          aU = function(UU, uU) {
            const FU = UU.find((UU => UU.startMs > uU));
            return void 0 === FU ? null : FU.startMs - uU <= ("parts" in FU ? 15e3 : 8e3) ? FU : null
          }(this.segments, UU);
        this.evictExcept([tU, aU, null !== (uU = null === (FU = this.shown) || void 0 === FU ? void 0 : FU.segment) && void 0 !== uU ? uU : null]), null !== aU && this.getSlot(aU), this.showStill(null === tU ? function(UU, uU, FU) {
          if (null === uU) return null;
          const tU = UU.at(-1);
          return void 0 === tU ? FU >= uU.atMs - 1e4 ? uU : null : FU >= tU.endMs && Math.abs(uU.atMs - tU.endMs) <= 1e4 ? uU : null
        }(this.segments, this.still, UU) : null);
        const gU = null === tU ? null : this.getSlot(tU);
        if (null !== gU) {
          this.sync(gU, uF(gU.segment, UU)), gU.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !gU.video.seeking && this.show(gU);
          for (const UU of this.slots.values()) UU === gU || UU.video.paused || UU.video.pause()
        } else {
          null === tU && this.show(null);
          for (const UU of this.slots.values()) UU.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: UU,
          sumAbsDriftMs: uU,
          maxAbsDriftMs: FU,
          withinOneFrame: tU,
          seeks: aU
        } = this.stats;
        return {
          frames: UU,
          meanAbsDriftMs: 0 === UU ? 0 : uU / UU,
          maxAbsDriftMs: FU,
          withinOneFrame: 0 === UU ? 1 : tU / UU,
          seeks: aU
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
      sync(UU, uU) {
        const {
          video: FU
        } = UU;
        if (FU.seeking) return;
        const {
          playing: tU,
          speed: aU
        } = this.clock, gU = tU && aU < 16, pU = function(UU) {
          let {
            targetS: uU,
            currentS: FU,
            playing: tU,
            speed: aU,
            frameDurationS: gU
          } = UU;
          const pU = FU - uU;
          if (!tU) return Math.abs(pU) > gU / 2 ? {
            kind: "seek",
            mediaTimeS: uU
          } : {
            kind: "none"
          };
          if (Math.abs(pU) > FF(aU)) return {
            kind: "seek",
            mediaTimeS: uU
          };
          if (Math.abs(pU) < gU / 4) return {
            kind: "rate",
            playbackRate: tF(aU)
          };
          const nU = aU - pU / .5;
          return {
            kind: "rate",
            playbackRate: tF(Math.max(.5 * aU, Math.min(1.5 * aU, nU)))
          }
        }({
          targetS: uU,
          currentS: FU.currentTime,
          playing: gU,
          speed: aU,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === pU.kind) {
          const uU = this.seekLatencyS * aU,
            nU = tU ? gU ? Math.min(uU, FF(aU) / 2) : uU : 0;
          UU.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, gU && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), FU.currentTime = Math.max(0, pU.mediaTimeS + nU)
        } else "rate" === pU.kind && Math.abs(FU.playbackRate - pU.playbackRate) > .001 && (FU.playbackRate = pU.playbackRate);
        gU && FU.paused && FU.currentTime < FU.duration ? (FU.playbackRate = tF(aU), FU.play().catch((UU => {
          console.warn("Replay video refused to play.", UU)
        }))) : gU || FU.paused || FU.pause()
      }
      getSlot(UU) {
        const uU = this.slots.get(UU.sequence);
        if (void 0 !== uU) return uU;
        const FU = "parts" in UU ? this.blobs.get(UU.sequence, UU.parts) : null,
          tU = null === FU ? this.segmentUrls.get(UU.sequence) : null;
        if ("pending" === tU) return null;
        if ("failed" === tU) return this.failed.has(UU.sequence) || (console.error(`Replay video segment ${UU.sequence} has no URLs to load.`), this.markFailed(UU)), null;
        const aU = document.createElement("video");
        aU.className = "brv-video", aU.muted = !0, aU.playsInline = !0, aU.preload = "auto", aU.disablePictureInPicture = !0;
        const gU = {
          segment: UU,
          video: aU,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== FU ? this.playBlob(gU, FU) : null !== tU && ("url" in tU ? aU.src = tU.url : this.loadParts(gU, tU.partUrls)), aU.addEventListener("seeked", (() => {
          if (null !== gU.seekStartedWallMs) {
            const UU = (this.wallNowMs() - gU.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, UU), gU.seekStartedWallMs = null
          }
        })), aU.addEventListener("loadeddata", (() => {
          this.slots.get(UU.sequence) === gU && this.failed.delete(UU.sequence)
        })), aU.addEventListener("error", (() => {
          this.slots.get(UU.sequence) === gU && (console.error(`Replay video segment ${UU.sequence} failed to load.`, aU.error), this.markFailed(UU))
        })), this.watchFrames(gU), this.element.appendChild(aU), this.slots.set(UU.sequence, gU), gU
      }
      loadParts(UU, uU) {
        this.blobs.load(UU.segment.sequence, uU, UU.abort.signal).then((uU => {
          if (this.slots.get(UU.segment.sequence) === UU) return null === uU ? (console.error(`Replay video segment ${UU.segment.sequence} has no playable parts.`), void this.markFailed(UU.segment)) : void this.playBlob(UU, uU)
        }), (uU => {
          this.slots.get(UU.segment.sequence) === UU && (console.error(`Replay video segment ${UU.segment.sequence} failed to load.`, uU), this.markFailed(UU.segment))
        }))
      }
      playBlob(UU, uU) {
        UU.objectUrl = URL.createObjectURL(uU), UU.video.src = UU.objectUrl
      }
      markFailed(UU) {
        this.failed.add(UU.sequence), this.onLoadFailed()
      }
      showStill(UU) {
        const uU = null !== UU && UU.url !== this.failedStillUrl ? UU : null;
        null !== uU && this.stillImage.getAttribute("src") !== uU.url && (this.stillImage.src = uU.url);
        const FU = null !== uU && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        FU !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", FU), this.stillShown = FU)
      }
      show(UU) {
        var uU;
        this.shown !== UU && (null === (uU = this.shown) || void 0 === uU || uU.video.classList.remove("brv-video-shown"), null === UU || void 0 === UU || UU.video.classList.add("brv-video-shown"), this.shown = UU)
      }
      evictExcept(UU) {
        for (const [uU, FU] of this.slots) UU.includes(FU.segment) || (this.release(FU), this.slots.delete(uU))
      }
      release(UU) {
        this.shown === UU && (this.shown = null), UU.abort.abort(), UU.video.pause(), UU.video.removeAttribute("src"), UU.video.load(), UU.video.remove(), null !== UU.objectUrl && URL.revokeObjectURL(UU.objectUrl)
      }
      watchFrames(UU) {
        const {
          video: uU
        } = UU;
        if ("function" !== typeof uU.requestVideoFrameCallback) return;
        const FU = (tU, aU) => {
          if (!this.slots.has(UU.segment.sequence)) return;
          const gU = uU.ownerDocument.defaultView,
            pU = null === gU ? 0 : gU.performance.timeOrigin - performance.timeOrigin,
            nU = uF(UU.segment, this.clock.timeAtWall(aU.expectedDisplayTime + pU)),
            NU = this.lastPresented,
            dU = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== NU && NU.slot === UU && dU && this.clock.playing && aU.mediaTime > NU.mediaTimeS) {
            const UU = Math.abs(function(UU, uU, FU) {
              return FU < UU ? 1e3 * (FU - UU) : 1e3 * Math.max(0, FU - uU)
            }(NU.mediaTimeS, aU.mediaTime, NU.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += UU, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, UU), UU <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: UU,
            mediaTimeS: aU.mediaTime,
            clockMediaTimeS: nU
          }, uU.requestVideoFrameCallback(FU)
        };
        uU.requestVideoFrameCallback(FU)
      }
    }
    const gF = 1 / 30,
      pF = ["#noa-canvas", "#noa-container"];
    class nF {
      constructor(UU, uU) {
        var FU, tU, aU, gU, pU, nU, NU, dU;
        let AU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.Bo = () => {
          this.frame = requestAnimationFrame(this.Bo);
          const UU = performance.now();
          this.applySkips();
          const uU = this.clock.timeMs();
          this.annotations.update(uU, this.clock.speed), this.videoLayer.update(uU), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(uU)) : this.domLayer.update(uU, this.clock.playing, UU);
          const FU = this.getState();
          (null === this.lastState || function(UU, uU) {
            return Object.keys(UU).some((FU => "positionMs" === FU ? Math.floor(UU.positionMs / 1e3) !== Math.floor(uU.positionMs / 1e3) : UU[FU] !== uU[FU]))
          }(FU, this.lastState)) && this.emitState(FU)
        };
        const oU = () => performance.now();
        this.lowFps = null !== (FU = AU.lowFps) && void 0 !== FU ? FU : 25;
        const WU = new XU(uU.domEvents);
        this.timeline = new rU(uU.windows.length > 0 ? uU.windows : [kU(uU, WU)]), this.chapters = [...uU.chapters].sort(((UU, uU) => UU.startMs - uU.startMs)), this.annotations = new gu(uU, WU, this.timeline, {
          inactivityThresholdMs: null !== (tU = AU.inactivityThresholdMs) && void 0 !== tU ? tU : 1e4,
          loadTelemetryChunk: null !== (aU = AU.loadTelemetryChunk) && void 0 !== aU ? aU : null,
          telemetryUrls: null !== (gU = AU.telemetryUrls) && void 0 !== gU ? gU : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new VU(null !== (pU = AU.refreshUrls) && void 0 !== pU ? pU : null, (UU => {
          this.videoLayer.replaceSegments(IU(UU.videoSegments), UU.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(UU.telemetryChunks)
        })), this.clock = new BU(this.timeline.startMs, oU), this.stage = new Ou(UU, (() => {
          var UU;
          null === (UU = this.domLayer) || void 0 === UU || UU.invalidateCanvasRect()
        })), this.videoLayer = new aF(IU(uU.videoSegments), uU.still, this.clock, gF, oU, null !== (nU = AU.segmentUrls) && void 0 !== nU ? nU : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = fu.create(this.stage.element, uU.domEvents, uU.recordedPointer, WU, null !== (NU = AU.canvasSelectors) && void 0 !== NU ? NU : pF, null !== (dU = AU.resourceHosts) && void 0 !== dU ? dU : [], this.videoLayer, (UU => {
          this.stage.setViewport(UU)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.Bo()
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
        this.clock.pause(), this.seekBy(UU * gF * 1e3)
      }
      setSpeed(UU) {
        var uU;
        this.clock.setSpeed(UU), null === (uU = this.domLayer) || void 0 === uU || uU.setSpeed(UU), this.emit()
      }
      setSkipInactive(UU) {
        this.skipInactive = UU, this.emit()
      }
      goToChapter(UU) {
        const uU = this.clock.timeMs(),
          FU = 1 === UU ? this.chapters.find((UU => UU.startMs > uU + 500)) : this.chapters.findLast((UU => UU.startMs < uU - 2e3));
        void 0 !== FU && this.seekToTime(FU.startMs)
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
        const uU = this.clock.timeMs(),
          FU = this.timeline.nextPlayableTime(uU);
        if (null === FU) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const tU = this.skipInactive ? this.annotations.inactiveRanges.find((UU => FU >= UU.startMs && FU < UU.endMs - 500)) : void 0,
          aU = null !== (UU = null === tU || void 0 === tU ? void 0 : tU.endMs) && void 0 !== UU ? UU : FU;
        aU !== uU && this.seekToTime(aU)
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
        for (const uU of this.listeners) uU(UU)
      }
    }
    const NF = 2500,
      dF = 5;

    function AF(UU) {
      let {
        label: uU,
        ld: FU,
        wide: tU = !1
      } = UU;
      return (0, eU.jsx)("span", {
        className: `brv-key${FU?" brv-key-held":""}${tU?" brv-key-wide":""}`,
        children: uU
      })
    }
    const oF = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function WF(UU) {
      const [uU, FU] = (0, tU.useState)({
        bits: 0,
        presses: []
      });
      return (0, tU.useEffect)((() => {
        let uU = 0,
          tU = "";
        const aU = () => {
          uU = requestAnimationFrame(aU);
          const gU = UU.timeline.toTime(UU.getPositionMs()),
            {
              actions: pU,
              keys: nU
            } = UU.input,
            WU = function(UU, uU) {
              const FU = dU(UU, uU);
              return FU < 0 ? 0 : UU[FU].bits
            }(pU, gU),
            KU = function(UU, uU, FU, tU) {
              const aU = Math.floor(uU / FU) * FU,
                gU = new Map;
              for (let pU = dU(UU, aU + FU); pU >= 0 && UU[pU].atMs >= aU; pU--) {
                const uU = UU[pU];
                if (!uU.down || !uU.inPlay || uU.atMs === aU + FU) continue;
                const tU = {
                    code: uU.code,
                    unbound: NU(uU)
                  },
                  nU = AU(tU),
                  dU = gU.get(nU);
                void 0 === dU ? gU.set(nU, {
                  key: tU,
                  presses: 1
                }) : dU.presses++
              }
              return [...gU].sort(((UU, uU) => oU([UU[0], UU[1].presses], [uU[0], uU[1].presses]))).slice(0, tU).map((UU => {
                let [, {
                  key: uU
                }] = UU;
                return uU
              }))
            }(nU, gU, NF, dF),
            xU = `${WU};${KU.map((UU=>AU(UU))).join(",")}`;
          xU !== tU && (tU = xU, FU({
            bits: WU,
            presses: KU
          }))
        };
        return aU(), () => {
          cancelAnimationFrame(uU)
        }
      }), [UU]), uU
    }

    function KF(UU) {
      let {
        controller: uU,
        labels: FU
      } = UU;
      const {
        bits: tU,
        presses: aU
      } = WF(uU), gU = UU => function(UU, uU) {
        return 0 !== (UU & 1 << pU.indexOf(uU))
      }(tU, UU);
      return (0, eU.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, eU.jsx)("div", {
          className: "brv-input-slot",
          children: aU.map((UU => {
            const uU = KU(UU.code);
            return (0, eU.jsx)("span", {
              className: UU.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: UU.unbound ? FU.unboundKey(uU) : uU
            }, AU(UU))
          }))
        }), (0, eU.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, eU.jsxs)("div", {
            className: "brv-keys",
            children: [(0, eU.jsx)("div", {
              className: "brv-keys-row",
              children: (0, eU.jsx)(AF, {
                label: "W",
                ld: gU("forward")
              })
            }), (0, eU.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, eU.jsx)(AF, {
                label: "A",
                ld: gU("left")
              }), (0, eU.jsx)(AF, {
                label: "S",
                ld: gU("backward")
              }), (0, eU.jsx)(AF, {
                label: "D",
                ld: gU("right")
              })]
            }), (0, eU.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, eU.jsx)(AF, {
                label: "Shift",
                ld: gU("sprint")
              }), (0, eU.jsx)(AF, {
                label: "Ctrl",
                ld: gU("crouch")
              }), (0, eU.jsx)(AF, {
                label: "Space",
                ld: gU("jump"),
                wide: !0
              })]
            })]
          }), (0, eU.jsx)("div", {
            className: "brv-mouse",
            children: oF.map((UU => {
              let {
                action: uU,
                className: FU
              } = UU;
              return (0, eU.jsx)("span", {
                className: `${FU}${gU(uU)?" brv-key-held":""}`
              }, uU)
            }))
          })]
        })]
      })
    }
    const xF = {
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

    function LF(UU) {
      let {
        path: uU
      } = UU;
      return (0, eU.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, eU.jsx)("path", {
          d: uU
        })
      })
    }
    const eF = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function bF(UU) {
      let {
        label: uU,
        onClick: FU,
        children: tU
      } = UU;
      return (0, eU.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: uU,
        "aria-label": uU,
        onClick: FU,
        children: tU
      })
    }

    function qF(UU) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === UU ? document.exitFullscreen() : UU.requestFullscreen()).catch((UU => {
        console.warn("Couldn't toggle fullscreen.", UU)
      }))
    }

    function CF(UU) {
      let {
        data: uU,
        className: FU,
        autoPlay: aU = !1,
        options: gU,
        labels: pU = xF,
        onController: nU
      } = UU;
      const NU = (0, tU.useRef)(null),
        dU = (0, tU.useRef)(null),
        AU = (0, tU.useRef)(gU);
      AU.current = gU;
      const oU = (0, tU.useRef)(aU);
      oU.current = aU;
      const WU = (0, tU.useRef)(nU);
      WU.current = nU;
      const [KU, xU] = (0, tU.useState)(null), [LU, bU] = (0, tU.useState)(null), [CU, vU] = (0, tU.useState)(!0), iU = () => {
        vU((UU => !UU))
      };
      (0, tU.useEffect)((() => {
        var UU;
        ! function(UU) {
          if (null !== UU.getElementById(Mu)) return;
          const uU = UU.createElement("style");
          uU.id = Mu, uU.textContent = Ru, UU.head.appendChild(uU)
        }(document);
        const FU = new nF(NU.current, uU, AU.current),
          tU = FU.subscribe(bU);
        return xU(FU), null === (UU = WU.current) || void 0 === UU || UU.call(WU, FU), oU.current && FU.play(), dU.current.focus({
          preventScroll: !0
        }), () => {
          var UU;
          tU(), FU.destroy(), null === (UU = WU.current) || void 0 === UU || UU.call(WU, null)
        }
      }), [uU]);
      const GU = null !== KU && KU.input.inputRecorded,
        PU = null === KU || null === LU ? void 0 : KU.chapters.findLast((UU => KU.timeline.toPosition(UU.startMs) <= LU.positionMs));
      return (0, eU.jsxs)("div", {
        ref: dU,
        className: void 0 === FU ? "brv-player" : `brv-player ${FU}`,
        tabIndex: 0,
        onKeyDown: UU => {
          if (UU.target instanceof HTMLSelectElement) return;
          if (" " === UU.key && UU.target !== UU.currentTarget && UU.target instanceof HTMLButtonElement) return;
          const uU = function(UU) {
            let {
              key: uU,
              shiftKey: FU,
              ctrlKey: tU,
              metaKey: aU,
              altKey: gU
            } = UU;
            if (tU || aU || gU) return null;
            const pU = Number(uU) - 1;
            if (/^[1-9]$/.test(uU) && pU < ZU.length) return {
              type: "setSpeed",
              speed: ZU[pU]
            };
            switch (uU.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: FU ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: FU ? 1e3 : 5e3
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
                  type: "chapter", direction: FU ? -1 : 1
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
          null !== uU && null !== KU && null !== LU && (UU.preventDefault(), function(UU, uU, FU, tU) {
            switch (uU.type) {
              case "togglePlay":
                UU.togglePlay();
                break;
              case "seekBy":
                UU.seekBy(uU.deltaMs);
                break;
              case "stepFrame":
                UU.stepFrame(uU.direction);
                break;
              case "setSpeed":
                UU.setSpeed(uU.speed);
                break;
              case "chapter":
                UU.goToChapter(uU.direction);
                break;
              case "toggleSkipInactive":
                UU.setSkipInactive(!FU.skipInactive);
                break;
              case "toggleFullscreen":
                qF(tU.root);
                break;
              case "toggleKeys":
                tU.toggleKeys()
            }
          }(KU, uU, LU, {
            root: UU.currentTarget,
            toggleKeys: iU
          }))
        },
        children: [(0, eU.jsxs)("div", {
          ref: NU,
          className: "brv-viewport",
          onClick: () => {
            null === KU || void 0 === KU || KU.togglePlay()
          },
          children: [null !== LU && null !== LU.notice && (0, eU.jsx)("div", {
            className: "brv-overlay",
            children: pU[LU.notice]
          }), null !== KU && CU && GU && (0, eU.jsx)(KF, {
            controller: KU,
            labels: pU
          })]
        }), null !== KU && null !== LU && (0, eU.jsxs)(eU.Fragment, {
          children: [(0, eU.jsx)(sU, {
            controller: KU,
            frames: KU.frames,
            input: KU.input,
            markers: KU.markers,
            inactiveRanges: KU.inactiveRanges,
            videoGaps: KU.videoGaps,
            labels: pU
          }), KU.chapters.length > 1 && (0, eU.jsx)("div", {
            className: "brv-chapters",
            children: KU.chapters.map((UU => (0, eU.jsxs)("button", {
              type: "button",
              className: UU === PU ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                KU.seekToPosition(KU.timeline.toPosition(UU.startMs))
              },
              children: [UU.label, " \xb7 ", qU(UU.endMs - UU.startMs)]
            }, UU.startMs)))
          }), (0, eU.jsxs)("div", {
            className: "brv-controls",
            children: [(0, eU.jsx)(bF, {
              label: LU.playing ? pU.pause : pU.play,
              onClick: () => {
                KU.togglePlay()
              },
              children: (0, eU.jsx)(LF, {
                path: LU.playing ? eF.pause : eF.play
              })
            }), (0, eU.jsxs)("span", {
              className: "brv-time",
              children: [qU(LU.positionMs), " / ", qU(LU.durationMs)]
            }), (0, eU.jsx)("select", {
              className: "brv-speed",
              value: LU.speed,
              title: `${pU.speed} (1-${ZU.length})`,
              "aria-label": pU.speed,
              onChange: UU => {
                KU.setSpeed(Number(UU.target.value))
              },
              children: ZU.map((UU => (0, eU.jsxs)("option", {
                value: UU,
                children: [UU, "x"]
              }, UU)))
            }), (0, eU.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": LU.skipInactive,
              title: `${pU.skipInactive} (S)`,
              onClick: () => {
                KU.setSkipInactive(!LU.skipInactive)
              },
              children: [(0, eU.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), pU.skipInactive]
            }), GU && (0, eU.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": CU,
              title: `${pU.keys} (I)`,
              onClick: iU,
              children: [(0, eU.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), pU.keys]
            }), document.fullscreenEnabled && (0, eU.jsx)(bF, {
              label: pU.fullscreen,
              onClick: () => {
                qF(dU.current)
              },
              children: (0, eU.jsx)(LF, {
                path: eF.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var vF = FU(6679);
    const iF = ["bloxd.io", window.location.hostname];

    function sF(UU) {
      let {
        gameAnalyticsId: uU,
        recordingId: FU,
        userContext: aU,
        autoPlay: gU
      } = UU;
      const {
        t: pU
      } = (0, PU.C)(), [nU, NU] = (0, tU.useState)({
        status: "loading"
      }), [dU, AU] = (0, tU.useState)(0), oU = (0, tU.useMemo)((() => function(UU) {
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
          fps: uU => UU("studio:replayFps", {
            fps: uU
          }),
          keys: UU("studio:replayKeys"),
          unboundKey: uU => UU("studio:replayUnboundKey", {
            key: uU
          }),
          unboundKeys: uU => UU("studio:replayUnboundKeys", {
            keys: uU
          })
        }
      }(pU)), [pU]), WU = (0, tU.useMemo)((() => ({
        resourceHosts: iF,
        loadTelemetryChunk: zU.w,
        refreshUrls: async () => (0, zU.q)(await vF.c.getReplay(aU, uU, FU)),
        segmentUrls: {
          load: async UU => (await vF.c.getReplaySegmentUrls(aU, uU, FU, UU, [])).videoSegments,
          maxSequences: SU.d
        },
        telemetryUrls: {
          load: async UU => (await vF.c.getReplaySegmentUrls(aU, uU, FU, [], UU)).telemetrySegments,
          maxSequences: SU.i
        }
      })), [uU, FU]);
      return (0, tU.useEffect)((() => {
        let UU = !1;
        return NU({
          status: "loading"
        }), (0, zU.z)({
          getReplay: () => vF.c.getReplay(aU, uU, FU),
          loadDomEvents: zU.v,
          onPreparing: () => {
            NU({
              status: "preparing"
            })
          },
          wait: UU => new Promise((uU => {
            setTimeout(uU, UU)
          })),
          isCancelled: () => UU
        }).then((uU => {
          if (!UU && null !== uU) {
            const UU = (0, zU.s)(uU.replay, uU.domEvents, (UU => pU("studio:replayVisit", {
              number: UU
            })));
            NU({
              status: "loaded",
              value: UU
            })
          }
        })).catch((uU => {
          console.error("Failed to load studio replay", uU), UU || NU({
            status: "error",
            message: (0, zU.m)(uU, pU("studio:replayLoadFailed"))
          })
        })), () => {
          UU = !0
        }
      }), [uU, FU, dU]), "loading" === nU.status ? (0, eU.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, eU.jsx)(EU.d, {})
      }) : "preparing" === nU.status ? (0, eU.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, eU.jsx)(EU.d, {}), pU("studio:replayPreparing")]
      }) : "error" === nU.status ? (0, eU.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [nU.message, (0, eU.jsx)(yU.bb, {
          onClick: () => {
            AU((UU => UU + 1))
          },
          children: pU("general:tryAgain")
        })]
      }) : (0, eU.jsx)(CF, {
        className: "StudioReplayPlayer",
        data: nU.value,
        labels: oU,
        options: WU,
        autoPlay: gU || dU > 0
      })
    }

    function GF(UU) {
      let {
        onPlay: uU
      } = UU;
      const {
        t: FU
      } = (0, PU.C)();
      return (0, eU.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": FU("general:play"),
        onClick: uU,
        children: (0, eU.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, eU.jsx)(cU.c, {
            name: "play"
          })
        })
      })
    }
    const PF = zU.H.replay,
      hF = zU.H.filters,
      EF = zU.H.endedAt,
      yF = {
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
      cF = {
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

    function zF(UU) {
      let {
        item: uU,
        selected: FU,
        onSelect: tU
      } = UU;
      const {
        t: aU
      } = (0, PU.C)(), pU = (0, zU.o)(uU);
      return (0, eU.jsxs)("button", {
        type: "button",
        className: gU()("StudioReplayListItem", {
          StudioReplayListItemSelected: FU
        }),
        onClick: tU,
        children: [(0, eU.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, eU.jsx)("span", {
            children: (0, zU.j)(uU.startedAtMs)
          }), (0, eU.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: qU(uU.inGameDurationMs)
          })]
        }), pU.length > 0 && (0, eU.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: pU.map((UU => (0, eU.jsx)("span", {
            className: gU()("StudioReplayTag", `StudioReplayTag-${UU}`),
            children: aU(cF[UU])
          }, UU)))
        })]
      })
    }

    function JF(UU) {
      let {
        gameAnalyticsId: uU,
        userContext: FU,
        availability: tU
      } = UU;
      const {
        t: aU
      } = (0, PU.C)();
      return "on" === tU ? (0, eU.jsx)(SF, {
        gameAnalyticsId: uU,
        userContext: FU
      }) : "failed" === tU ? (0, eU.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, eU.jsx)(cU.c, {
          name: "face-dizzy"
        }), aU("studio:replaysStartFailed"), (0, eU.jsx)(yU.bb, {
          onClick: () => {
            GU.d.startNow()
          },
          children: aU("general:tryAgain")
        })]
      }) : (0, eU.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, eU.jsx)(EU.d, {})
      })
    }

    function SF(UU) {
      var uU, FU;
      let {
        gameAnalyticsId: aU,
        userContext: pU
      } = UU;
      const {
        t: nU
      } = (0, PU.C)(), NU = function(UU, uU) {
        const {
          t: FU
        } = (0, PU.C)(), [aU, gU] = (0, tU.useState)({
          status: "loading"
        });
        return (0, tU.useEffect)((() => {
          let tU = !1;
          return gU({
            status: "loading"
          }), vF.c.listReplays(uU, UU).then((UU => {
            tU || gU({
              status: "loaded",
              value: UU
            })
          })).catch((UU => {
            console.error("Failed to list studio replays", UU), tU || gU({
              status: "error",
              message: (0, zU.m)(UU, FU("studio:replaysLoadFailed"))
            })
          })), () => {
            tU = !0
          }
        }), [UU]), aU
      }(aU, pU), [dU, AU] = (0, hU.p)(), oU = (0, zU.C)(dU.get(hF)), WU = (0, zU.B)(dU.get(EF)), KU = dU.get(PF), xU = "loaded" === NU.status ? (0, zU.e)(NU.value.recordings, oU, WU) : [], LU = "loaded" === NU.status ? (0, zU.J)(NU.value.recordings, xU, KU) : [], bU = null !== (uU = null !== KU && void 0 !== KU ? KU : null === (FU = LU[0]) || void 0 === FU ? void 0 : FU.recordingId) && void 0 !== uU ? uU : null, [qU, CU] = (0, tU.useState)(KU), [vU, iU] = (0, tU.useState)(!1), sU = (0, tU.useRef)(null), GU = (0, tU.useRef)(null !== KU), SU = (0, tU.useRef)(null);

      function ZU(UU) {
        UU === qU && UU === bU || (SU.current = null, GU.current = !0, iU(!0), CU(UU), AU((uU => {
          (0, hU.i)(uU, PF, UU)
        }), {
          push: !0
        }))
      }

      function jU(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        bU !== qU && (SU.current = bU), AU((FU => {
          (0, hU.i)(FU, PF, bU), (0, hU.i)(FU, hF, (0, zU.g)(UU)), uU && (0, hU.i)(FU, EF, null)
        }))
      }
      if ((0, tU.useEffect)((() => {
          null !== KU && KU !== SU.current && CU(KU)
        }), [KU]), (0, tU.useEffect)((() => {
          GU.current && null !== sU.current && (GU.current = !1, sU.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [qU, NU.status]), "loading" === NU.status) return (0, eU.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, eU.jsx)(EU.d, {})
      });
      if ("error" === NU.status) return (0, eU.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, eU.jsx)(cU.c, {
          name: "face-dizzy"
        }), NU.message]
      });
      const {
        recordings: QU,
        dailyQuota: rU
      } = NU.value;
      if (0 === QU.length) return (0, eU.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, eU.jsx)(cU.c, {
          name: "video"
        }), nU(0 === rU ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const IU = zU.G.filter((UU => QU.some((uU => (0, zU.A)(uU, UU))))),
        kU = bU !== qU;
      return (0, eU.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, eU.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== WU && (0, eU.jsxs)(yU.bb, {
            active: !0,
            onClick: () => {
              jU(oU, !0)
            },
            children: [nU("studio:replaysFilterEndedAt", {
              minutes: (0, JU.q)(WU.minute, WU.orLonger ? WU.minute : 1 / 0)
            }), (0, eU.jsx)(cU.c, {
              name: "xmark"
            })]
          }), IU.map((UU => (0, eU.jsx)(yU.bb, {
            active: oU.includes(UU),
            onClick: () => {
              ! function(UU) {
                jU(oU.includes(UU) ? oU.filter((uU => uU !== UU)) : [...oU, UU])
              }(UU)
            },
            children: nU(yF[UU])
          }, UU))), rU > 0 && (0, eU.jsx)("span", {
            className: "StudioReplaysQuota",
            children: nU("studio:replaysQuota", {
              count: rU
            })
          })]
        }), (0, eU.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, eU.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === xU.length && (0, eU.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [nU("studio:replaysNoMatch"), (0, eU.jsx)(yU.bb, {
                onClick: () => {
                  jU([], !0)
                },
                children: nU("studio:replaysClearFilters")
              })]
            }), LU.map((UU => (0, eU.jsx)(zF, {
              item: UU,
              selected: UU.recordingId === bU,
              onSelect: () => {
                ZU(UU.recordingId)
              }
            }, UU.recordingId)))]
          }), null !== bU && (0, eU.jsxs)("div", {
            ref: sU,
            className: gU()("StudioReplayViewer", {
              StudioReplayViewerWaiting: kU
            }),
            children: [!kU && (0, eU.jsx)(sF, {
              gameAnalyticsId: aU,
              recordingId: bU,
              userContext: pU,
              autoPlay: vU
            }, bU), kU && (0, eU.jsx)(GF, {
              onPlay: () => {
                ZU(bU)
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