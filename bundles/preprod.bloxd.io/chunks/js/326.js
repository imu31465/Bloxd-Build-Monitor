export const id = 326;
export const ids = [326];
export const modules = {
  43864: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      default: () => by
    });
    var qU = yU(68),
      RU = yU(1350),
      DU = yU.n(RU);
    const VU = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      kU = 3e3;

    function MU(UU) {
      return UU.down && UU.inPlay && !UU.bound
    }

    function ZU(UU, oU) {
      let yU = 0,
        qU = UU.length;
      for (; yU < qU;) {
        const RU = yU + qU >> 1;
        UU[RU].atMs <= oU ? yU = RU + 1 : qU = RU
      }
      return yU - 1
    }

    function nU(UU) {
      let {
        code: oU,
        unbound: yU
      } = UU;
      return `${oU}:${yU}`
    }

    function TU(UU, oU) {
      return oU[1] - UU[1] || (UU[0] < oU[0] ? -1 : 1)
    }
    const hU = {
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

    function PU(UU) {
      var oU;
      const yU = hU[UU];
      if (void 0 !== yU) return yU;
      const qU = null !== (oU = /^(?:Key|Digit)(.)$/.exec(UU)) && void 0 !== oU ? oU : /^Numpad(.+)$/.exec(UU);
      return null !== qU ? UU.startsWith("Numpad") ? `Num ${qU[1]}` : qU[1] : UU
    }
    const pU = 250,
      mU = 60;
    var CU = yU(1548);
    const wU = 6;

    function KU(UU) {
      const oU = Math.max(0, Math.floor(UU / 1e3)),
        yU = Math.floor(oU / 3600),
        qU = Math.floor(oU % 3600 / 60),
        RU = String(oU % 60).padStart(2, "0");
      return yU > 0 ? `${yU}:${String(qU).padStart(2,"0")}:${RU}` : `${qU}:${RU}`
    }

    function FU(UU, oU) {
      return getComputedStyle(UU).getPropertyValue(oU).trim()
    }

    function eU(UU, oU) {
      switch (UU.kind) {
        case "note":
          return UU.label;
        case "hidden":
          return oU.tabHidden;
        default:
          return oU[UU.kind]
      }
    }

    function lU(UU) {
      let {
        draw: oU,
        className: yU
      } = UU;
      const RU = (0, qU.useRef)(null);
      return (0, qU.useEffect)((() => {
        const UU = RU.current,
          yU = UU.getContext("2d");
        if (null === oU || null === yU) return;
        const {
          clientWidth: qU,
          clientHeight: DU
        } = UU, VU = window.devicePixelRatio;
        UU.width = Math.round(qU * VU), UU.height = Math.round(DU * VU), yU.setTransform(VU, 0, 0, VU, 0, 0), oU(yU, qU, DU, UU)
      }), [oU]), (0, CU.jsx)("canvas", {
        ref: RU,
        className: yU
      })
    }

    function sU(UU) {
      let {
        controller: oU,
        frames: yU,
        input: RU,
        markers: DU,
        inactiveRanges: VU,
        videoGaps: ZU,
        labels: nU
      } = UU;
      const {
        timeline: hU
      } = oU, sU = (0, qU.useRef)(null), [rU, aU] = (0, qU.useState)(0), [OU, JU] = (0, qU.useState)(null), GU = (0, qU.useRef)(null), YU = Math.max(1, hU.durationMs);
      ! function(UU, oU, yU) {
        (0, qU.useEffect)((() => {
          let qU = 0,
            RU = NaN;
          const DU = () => {
            var VU;
            qU = requestAnimationFrame(DU);
            const kU = (null !== (VU = oU.current) && void 0 !== VU ? VU : UU.getPositionMs()) / Math.max(1, UU.timeline.durationMs) * 100;
            kU !== RU && (RU = kU, yU.current.style.setProperty("--brv-position", `${kU}%`))
          };
          return DU(), () => {
            cancelAnimationFrame(qU)
          }
        }), [UU])
      }(oU, GU, sU), (0, qU.useEffect)((() => {
        const UU = sU.current,
          oU = new ResizeObserver((() => {
            aU(UU.clientWidth)
          }));
        return oU.observe(UU), () => {
          oU.disconnect()
        }
      }), []);
      const QU = (0, qU.useMemo)((() => 0 === rU ? null : function(UU, oU, yU) {
          const qU = Math.max(1, Math.min(yU, Math.floor(oU.durationMs / pU))),
            RU = oU.durationMs / qU,
            DU = new Array(qU).fill(0);
          for (const VU of UU) oU.contains(VU.atMs) && DU[Math.min(qU - 1, Math.floor(oU.toPosition(VU.atMs) / RU))]++;
          return {
            bucketMs: RU,
            fps: DU.map((UU => 0 === UU ? null : 1e3 * UU / RU))
          }
        }(yU, hU, Math.round(rU))), [yU, hU, rU]),
        AU = oU.lowFps,
        HU = (0, qU.useMemo)((() => null === QU ? null : (UU, oU, yU, qU) => {
          ! function(UU, oU, yU, qU, RU, DU) {
            UU.clearRect(0, 0, yU, qU);
            const VU = yU / oU.fps.length;
            oU.fps.forEach(((oU, yU) => {
              if (null === oU) return;
              const kU = Math.max(1, Math.min(oU, mU) / mU * qU);
              UU.fillStyle = oU < RU ? DU.lowFps : DU.fps, UU.fillRect(yU * VU, qU - kU, Math.max(1, VU), kU)
            }))
          }(UU, QU, oU, yU, AU, {
            fps: FU(qU, "--brv-fps"),
            lowFps: FU(qU, "--brv-low-fps")
          })
        }), [QU, AU]),
        bU = (0, qU.useMemo)((() => {
          if (0 === rU || !RU.inputRecorded) return null;
          const UU = function(UU, oU, yU) {
            const qU = Math.max(1, oU.durationMs) / yU,
              RU = new Array(yU).fill(0),
              DU = new Array(yU).fill(0);
            for (const VU of UU) {
              if (!VU.down || !oU.contains(VU.atMs)) continue;
              const UU = Math.min(yU - 1, Math.floor(oU.toPosition(VU.atMs) / qU));
              RU[UU]++, MU(VU) && DU[UU]++
            }
            return {
              presses: RU,
              unbound: DU
            }
          }(RU.keys, hU, Math.max(1, Math.round(rU)));
          return (oU, yU, qU, RU) => {
            ! function(UU, oU, yU, qU, RU) {
              UU.clearRect(0, 0, yU, qU);
              const DU = yU / oU.presses.length;
              oU.presses.forEach(((yU, VU) => {
                if (0 === yU) return;
                const kU = oU.unbound[VU] > 0;
                UU.globalAlpha = kU ? 1 : Math.min(1, .35 + .15 * yU), UU.fillStyle = kU ? RU.unbound : RU.presses, UU.fillRect(VU * DU, 0, Math.max(kU ? 2 : 1, DU), qU)
              })), UU.globalAlpha = 1
            }(oU, UU, yU, qU, {
              presses: FU(RU, "--brv-key-press"),
              unbound: FU(RU, "--brv-key-unbound")
            })
          }
        }), [RU, hU, rU]),
        xU = (0, qU.useMemo)((() => function(UU) {
          const oU = [];
          for (const qU of UU) {
            var yU;
            if (!MU(qU)) continue;
            let UU = oU.at(-1);
            (void 0 === UU || qU.atMs - UU.endMs > kU) && (UU = {
              startMs: qU.atMs,
              endMs: qU.atMs,
              counts: new Map
            }, oU.push(UU)), UU.endMs = qU.atMs, UU.counts.set(qU.code, (null !== (yU = UU.counts.get(qU.code)) && void 0 !== yU ? yU : 0) + 1)
          }
          return oU.map((UU => {
            let {
              startMs: oU,
              endMs: yU,
              counts: qU
            } = UU;
            return {
              startMs: oU,
              endMs: yU,
              keys: [...qU].sort(TU)
            }
          }))
        }(RU.keys.filter((UU => hU.contains(UU.atMs))))), [RU.keys, hU]),
        NU = UU => hU.toPosition(UU) / YU * 100,
        zU = UU => NU(UU) / 100 * rU,
        vU = UU => {
          const oU = sU.current.getBoundingClientRect();
          return {
            px: UU - oU.left,
            positionMs: Math.max(0, Math.min(oU.width, UU - oU.left)) / oU.width * YU
          }
        },
        tU = null === OU || 0 === rU ? null : {
          px: OU,
          positionMs: Math.max(0, Math.min(rU, OU)) / rU * YU
        },
        gU = null === tU || null === QU ? null : function(UU, oU) {
          const yU = Math.max(0, Math.min(UU.fps.length - 1, Math.floor(oU / UU.bucketMs))),
            qU = UU.fps[yU];
          return null === qU ? null : Math.round(qU)
        }(QU, tU.positionMs),
        LU = null !== tU && ZU.some((UU => tU.px >= zU(UU.startMs) && tU.px < zU(UU.endMs))),
        IU = null === tU ? void 0 : DU.find((UU => {
          var oU;
          return tU.px >= zU(UU.atMs) - wU && tU.px <= zU(null !== (oU = UU.endMs) && void 0 !== oU ? oU : UU.atMs) + wU
        })),
        BU = null === tU ? void 0 : xU.find((UU => tU.px >= zU(UU.startMs) - wU && tU.px <= zU(UU.endMs) + wU));
      return (0, CU.jsxs)("div", {
        ref: sU,
        className: RU.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: UU => {
          UU.currentTarget.setPointerCapture(UU.pointerId);
          const oU = vU(UU.clientX);
          JU(oU.px), GU.current = oU.positionMs
        },
        onPointerMove: UU => {
          const oU = vU(UU.clientX);
          JU(oU.px), null !== GU.current && (GU.current = oU.positionMs)
        },
        onPointerUp: UU => {
          null !== GU.current && (oU.seekToPosition(vU(UU.clientX).positionMs), GU.current = null)
        },
        onPointerCancel: () => {
          GU.current = null, JU(null)
        },
        onPointerLeave: () => {
          JU(null)
        },
        children: [(0, CU.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, CU.jsx)(lU, {
            draw: HU,
            className: "brv-seekbar-canvas"
          }), VU.map((UU => {
            const oU = NU(UU.startMs);
            return (0, CU.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${oU}%`,
                width: NU(UU.endMs) - oU + "%"
              }
            }, UU.startMs)
          })), ZU.map((UU => {
            const oU = NU(UU.startMs);
            return (0, CU.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${oU}%`,
                width: NU(UU.endMs) - oU + "%"
              }
            }, UU.startMs)
          })), (0, CU.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== tU && (0, CU.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: tU.px
            }
          })]
        }), RU.inputRecorded && (0, CU.jsx)(lU, {
          draw: bU,
          className: "brv-seekbar-input"
        }), (0, CU.jsx)("div", {
          className: "brv-seekbar-markers",
          children: DU.map(((UU, oU) => {
            var yU;
            const qU = NU(UU.atMs),
              RU = void 0 !== UU.endMs;
            return (0, CU.jsx)("div", {
              className: `brv-marker brv-marker-${UU.kind}${RU?" brv-marker-range":""}`,
              style: {
                left: `${qU}%`,
                width: RU ? NU(null !== (yU = UU.endMs) && void 0 !== yU ? yU : UU.atMs) - qU + "%" : void 0
              }
            }, oU)
          }))
        }), (0, CU.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== tU && (0, CU.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: tU.px
          },
          children: [KU(tU.positionMs), null !== gU && ` \xb7 ${nU.fps(gU)}`, void 0 !== IU && ` \xb7 ${eU(IU,nU)}`, LU && ` \xb7 ${nU.videoGap}`, void 0 !== BU && ` \xb7 ${nU.unboundKeys((jU=BU.keys,jU.map((UU=>{let[oU,yU]=UU;return yU>1?`${PU(oU)} \xd7${yU}`:PU(oU)})).join(", ")))}`]
        })]
      });
      var jU
    }
    var rU = yU(6085),
      aU = yU(1440),
      OU = yU(5931),
      JU = yU(1812),
      GU = yU(1799),
      YU = yU(1721),
      QU = yU(7991),
      AU = yU(6559),
      HU = yU(6555);
    const bU = [.5, 1, 2, 4, 8, 16];
    var xU = yU(43866);

    function NU(UU) {
      const oU = UU.filter((UU => UU.endMs > UU.startMs)).sort(((UU, oU) => UU.startMs - oU.startMs)),
        yU = [];
      for (const qU of oU) {
        const UU = yU.at(-1);
        void 0 !== UU && qU.startMs <= UU.endMs ? UU.endMs = Math.max(UU.endMs, qU.endMs) : yU.push({
          ...qU
        })
      }
      return yU
    }
    class zU {
      constructor(UU) {
        this.JC = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.JC = NU(UU), this.positionStarts = [];
        let oU = 0;
        for (const yU of this.JC) this.positionStarts.push(oU), oU += yU.endMs - yU.startMs;
        this.durationMs = oU
      }
      get startMs() {
        var UU, oU;
        return null !== (UU = null === (oU = this.JC[0]) || void 0 === oU ? void 0 : oU.startMs) && void 0 !== UU ? UU : 0
      }
      get endMs() {
        var UU, oU;
        return null !== (UU = null === (oU = this.JC.at(-1)) || void 0 === oU ? void 0 : oU.endMs) && void 0 !== UU ? UU : 0
      }
      toPosition(UU) {
        for (let oU = 0; oU < this.JC.length; oU++) {
          const yU = this.JC[oU];
          if (UU < yU.endMs) return this.positionStarts[oU] + Math.max(0, UU - yU.startMs)
        }
        return this.durationMs
      }
      toTime(UU) {
        const oU = Math.max(0, Math.min(this.durationMs, UU));
        for (let yU = this.JC.length - 1; yU >= 0; yU--)
          if (oU >= this.positionStarts[yU]) return this.JC[yU].startMs + (oU - this.positionStarts[yU]);
        return this.startMs
      }
      contains(UU) {
        return this.JC.some((oU => UU >= oU.startMs && UU < oU.endMs))
      }
      nextPlayableTime(UU) {
        for (const oU of this.JC) {
          if (UU < oU.startMs) return oU.startMs;
          if (UU < oU.endMs) return UU
        }
        return null
      }
    }

    function vU(UU) {
      return [...UU].sort(((UU, oU) => UU.startMs - oU.startMs))
    }

    function tU(UU, oU) {
      let yU = 1 / 0,
        qU = -1 / 0;
      const RU = UU => {
        yU = Math.min(yU, UU), qU = Math.max(qU, UU)
      };
      for (const DU of [...UU.videoSegments, ...UU.telemetryChunks]) RU(DU.startMs), RU(DU.endMs);
      for (const DU of UU.domEvents) RU(oU.toEpoch(DU.timestamp));
      return yU < qU ? {
        startMs: yU,
        endMs: qU
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class gU {
      constructor(UU, oU) {
        this.wallNowMs = oU, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = UU, this.anchorWallMs = oU()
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
    const LU = "bloxd-clock";
    class IU {
      constructor(UU) {
        this.samples = void 0, this.samples = [];
        for (const yU of UU) {
          var oU;
          const UU = yU.data;
          yU.type === xU.d.Custom && (null === UU || void 0 === UU ? void 0 : UU.tag) === LU && "number" === typeof(null === (oU = UU.payload) || void 0 === oU ? void 0 : oU.epochMs) && this.samples.push({
            domMs: yU.timestamp,
            offsetMs: UU.payload.epochMs - yU.timestamp
          })
        }
        this.samples.sort(((UU, oU) => UU.domMs - oU.domMs))
      }
      toEpoch(UU) {
        return UU + this.offsetAtDom(UU)
      }
      toDom(UU) {
        return UU - this.offsetAtDom(UU)
      }
      offsetAtDom(UU) {
        var oU, yU;
        let qU = 0,
          RU = this.samples.length - 1;
        for (; qU < RU;) {
          const oU = Math.ceil((qU + RU) / 2);
          this.samples[oU].domMs <= UU ? qU = oU : RU = oU - 1
        }
        return null !== (oU = null === (yU = this.samples[qU]) || void 0 === yU ? void 0 : yU.offsetMs) && void 0 !== oU ? oU : 0
      }
    }
    const BU = new Set([xU.f.MouseMove, xU.f.MouseInteraction, xU.f.Scroll, xU.f.Input, xU.f.TouchMove, xU.f.Drag]),
      jU = "bloxd-active",
      SU = "player_death",
      dU = "error",
      uU = {
        $exception: "error",
        [dU]: "error",
        death: "death",
        [SU]: "death"
      };

    function XU(UU, oU, yU) {
      return function(UU, oU) {
        const yU = [];
        for (const qU of UU) {
          let UU = qU.startMs;
          for (const RU of oU) RU.endMs <= UU || RU.startMs >= qU.endMs || (RU.startMs > UU && yU.push({
            startMs: UU,
            endMs: RU.startMs
          }), UU = Math.max(UU, RU.endMs));
          UU < qU.endMs && yU.push({
            startMs: UU,
            endMs: qU.endMs
          })
        }
        return yU
      }(function(UU) {
        const oU = [];
        for (const yU of UU) {
          const UU = oU.at(-1);
          void 0 !== UU && yU.atMs - UU.endMs <= 5e3 ? UU.endMs = yU.atMs : oU.push({
            startMs: yU.atMs,
            endMs: yU.atMs
          })
        }
        return oU
      }(UU), NU([...oU, ...yU])).filter((UU => UU.endMs - UU.startMs >= 1e3))
    }

    function EU(UU) {
      var oU, yU, qU;
      return UU.type === xU.d.IncrementalSnapshot ? BU.has(null !== (yU = null === (qU = UU.data) || void 0 === qU ? void 0 : qU.source) && void 0 !== yU ? yU : -1) : UU.type === xU.d.Custom && (null === (oU = UU.data) || void 0 === oU ? void 0 : oU.tag) === jU
    }

    function WU(UU, oU) {
      const yU = [];
      for (const VU of UU)
        if (VU.type === xU.d.Custom) {
          var qU;
          const UU = null === (qU = VU.data) || void 0 === qU ? void 0 : qU.tag,
            RU = void 0 === UU ? void 0 : uU[UU];
          void 0 !== RU && yU.push({
            kind: RU,
            atMs: oU.toEpoch(VU.timestamp)
          })
        } else if (VU.type === xU.d.Plugin) {
        var RU, DU;
        const UU = VU.data;
        "rrweb/console@1" !== (null === UU || void 0 === UU ? void 0 : UU.plugin) || "error" !== (null === (RU = UU.payload) || void 0 === RU ? void 0 : RU.level) && "assert" !== (null === (DU = UU.payload) || void 0 === DU ? void 0 : DU.level) || yU.push({
          kind: "error",
          atMs: oU.toEpoch(VU.timestamp)
        })
      }
      return yU
    }
    const cU = 3e6;
    class iU {
      constructor(UU, oU) {
        let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : cU;
        this.fetchUrls = UU, this.onUrls = oU, this.wallNowMs = yU, this.refreshableAfterMs = qU, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = yU()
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
        const oU = this.wallNowMs();
        this.lastRefreshWallMs = oU;
        let yU = !1;
        UU().then((UU => {
          this.destroyed || (this.urlsFetchedAtWallMs = oU, this.onUrls(UU))
        })).catch((UU => {
          console.error("Failed to refresh the replay's URLs.", UU), yU = !0
        })).finally((() => {
          this.inFlight = !1, yU && this.request()
        }))
      }
    }
    class fU {
      constructor(UU, oU) {
        let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : cU;
        this.source = UU, this.description = oU, this.wallNowMs = yU, this.refreshableAfterMs = qU, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(UU) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const oU = this.wallNowMs();
        for (const yU of UU) this.entries.set(yU.sequence, {
          urls: yU,
          fetchedAtWallMs: oU
        })
      }
      get(UU) {
        const oU = this.getFresh(UU);
        return null !== oU ? oU : null === this.source || this.unavailable.has(UU) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(UU) {
        return null === this.getFresh(UU) && !this.unavailable.has(UU)
      }
      request(UU) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const oU = UU.filter((UU => this.needs(UU)));
        oU.length > 0 && this.fetch(this.source, oU.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(UU) {
        const oU = this.entries.get(UU);
        return void 0 === oU ? null : null === this.source || this.wallNowMs() - oU.fetchedAtWallMs < this.refreshableAfterMs ? oU.urls : null
      }
      fetch(UU, oU) {
        this.inFlight = !0;
        const yU = this.wallNowMs();
        UU.load(oU).then((UU => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const qU = new Set;
          for (const oU of UU) this.entries.set(oU.sequence, {
            urls: oU,
            fetchedAtWallMs: yU
          }), qU.add(oU.sequence);
          for (const yU of oU) qU.has(yU) || (console.warn(`Replay sequence ${yU} has no ${this.description}.`), this.unavailable.add(yU))
        })).catch((UU => {
          console.error(`Failed to fetch the replay's ${this.description}.`, UU), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class Uo {
      constructor(UU, oU, yU, qU) {
        let RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          DU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          VU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : cU;
        this.load = oU, this.onLoaded = yU, this.onFailed = qU, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = oo([]), this.hidden = [], this.destroyed = !1, this.chunks = [...UU].sort(((UU, oU) => UU.startMs - oU.startMs)).map((UU => ({
          chunk: UU,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new fU(RU, "telemetry URLs", DU, VU), this.urls.reset(qo(UU))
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
      update(UU, oU, yU) {
        if (null === this.load || this.destroyed) return;
        const qU = oU.toPosition(UU),
          RU = oU.toTime(qU - 1e4),
          DU = oU.toTime(qU + 6e4 * Math.max(1, yU)),
          VU = oU.toTime(qU + 12e4 * Math.max(1, yU)),
          kU = this.chunks.filter((UU => "idle" === UU.status && UU.chunk.endMs >= RU && UU.chunk.startMs <= VU)).sort(((oU, yU) => Ro(UU, oU.chunk) - Ro(UU, yU.chunk)));
        this.urls.request(kU.flatMap((UU => {
          var oU;
          let {
            chunk: yU
          } = UU;
          return null !== (oU = yU.sequence) && void 0 !== oU ? oU : []
        })));
        for (const MU of kU) {
          if (this.loading >= 3) return;
          const UU = MU.chunk.startMs <= DU ? this.getUrl(MU.chunk) : null;
          null !== UU && this.startLoad(MU, UU, this.load)
        }
      }
      replaceUrls(UU) {
        this.urls.reset(qo(UU));
        for (const oU of this.chunks) {
          const yU = UU.find((UU => UU.startMs === oU.chunk.startMs && UU.endMs === oU.chunk.endMs));
          void 0 !== yU && (oU.chunk = yU, "failed" === oU.status && (oU.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(UU) {
        var oU;
        if (void 0 === UU.sequence) return null !== (oU = UU.url) && void 0 !== oU ? oU : null;
        const yU = this.urls.get(UU.sequence);
        return "string" === typeof yU ? null : yU.url
      }
      startLoad(UU, oU, yU) {
        UU.status = "loading", UU.attempts++, this.loading++, yU(oU).then((oU => {
          this.destroyed || (UU.status = "loaded", UU.telemetry = oU, this.merge(), this.onLoaded())
        })).catch((oU => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${UU.chunk.startMs}-${UU.chunk.endMs}.`, oU), UU.status = UU.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const UU = [];
        let oU = !1;
        for (const qU of this.chunks) {
          const yU = UU.at(-1);
          if (null === qU.telemetry) {
            oU = !1;
            continue
          }
          const RU = yo(qU.telemetry, qU.chunk);
          void 0 !== yU && oU && qU.chunk.startMs <= yU.endMs + 1e3 ? (yU.telemetry.push(RU), yU.endMs = qU.chunk.endMs) : (UU.push({
            telemetry: [RU],
            endMs: qU.chunk.endMs
          }), oU = !0)
        }
        const yU = UU.map((UU => function(UU, oU) {
          const yU = UU.actions.at(-1);
          if (void 0 === yU || 0 === yU.bits) return UU;
          return {
            ...UU,
            actions: [...UU.actions, {
              atMs: oU,
              bits: 0
            }]
          }
        }(oo(UU.telemetry), UU.endMs)));
        this.merged = oo(yU), this.hidden = yU.flatMap(((oU, yU) => function(UU, oU) {
          const yU = [];
          let qU = null;
          for (const {
              atMs: RU,
              event: DU
            }
            of UU.events) "hidden" === DU && null === qU ? qU = RU : "visible" === DU && null !== qU && (yU.push({
            startMs: qU,
            endMs: RU
          }), qU = null);
          return null !== qU && yU.push({
            startMs: qU,
            endMs: oU
          }), NU(yU)
        }(oU, UU[yU].endMs)))
      }
    }

    function oo(UU) {
      return {
        inputRecorded: UU.some((UU => UU.keys.length > 0)),
        frames: UU.flatMap((UU => UU.frames)),
        states: UU.flatMap((UU => UU.states)),
        events: UU.flatMap((UU => UU.events)),
        actions: UU.flatMap((UU => UU.actions)),
        keys: UU.flatMap((UU => UU.keys))
      }
    }

    function yo(UU, oU) {
      const {
        actions: yU
      } = UU;
      return !UU.inputRecorded || yU.length > 0 && yU[0].atMs <= oU.startMs + 1 ? UU : {
        ...UU,
        actions: [{
          atMs: oU.startMs,
          bits: 0
        }, ...yU]
      }
    }

    function qo(UU) {
      return UU.flatMap((UU => {
        let {
          sequence: oU,
          url: yU
        } = UU;
        return void 0 === oU || void 0 === yU ? [] : [{
          sequence: oU,
          url: yU
        }]
      }))
    }

    function Ro(UU, oU) {
      return UU < oU.startMs ? oU.startMs - UU : UU > oU.endMs ? 2 * (UU - oU.endMs) : 0
    }
    class Do {
      constructor(UU, oU, yU, qU) {
        this.data = UU, this.domClock = oU, this.timeline = yU, this.options = qU, this.telemetry = void 0, this.activityTimes = void 0, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.activityTimes = function(UU, oU) {
          return UU.filter(EU).map((UU => oU.toEpoch(UU.timestamp)))
        }(UU.domEvents, oU), this.telemetry = new Uo(UU.telemetryChunks, qU.loadTelemetryChunk, (() => {
          this.rebuild()
        }), qU.onTelemetryFailed, qU.telemetryUrls), this.rebuild()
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
      update(UU, oU) {
        this.telemetry.update(UU, this.timeline, oU)
      }
      replaceTelemetryUrls(UU) {
        this.telemetry.replaceUrls(UU)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(UU) {
        return this.telemetry.hiddenRanges.some(Vo(UU))
      }
      isVideoGapAt(UU) {
        return this.videoGapRanges.some(Vo(UU))
      }
      rebuild() {
        const UU = this.telemetry.telemetry,
          oU = this.telemetry.hiddenRanges;
        this.videoGapRanges = XU(UU.frames, this.data.videoSegments, oU), this.inactiveRangeList = function(UU, oU, yU, qU) {
          const RU = [...oU];
          if (UU.length > 0) {
            const oU = [yU.startMs, ...UU, yU.endMs];
            for (let UU = 1; UU < oU.length; UU++) {
              const yU = oU[UU - 1],
                DU = oU[UU] - 1e3;
              DU - yU >= qU && RU.push({
                startMs: yU,
                endMs: DU
              })
            }
          }
          return NU(RU).filter((UU => UU.endMs - UU.startMs >= qU))
        }(this.activityTimes, oU, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(UU) {
          const {
            timeline: oU
          } = UU;
          return [...WU(UU.domEvents, UU.domClock), ...UU.telemetry.events.filter((UU => {
            let {
              event: oU
            } = UU;
            return "contextLost" === oU
          })).map((UU => {
            let {
              atMs: oU
            } = UU;
            return {
              kind: "graphicsCrash",
              atMs: oU
            }
          })), ...UU.hidden.map((UU => ({
            kind: "hidden",
            atMs: UU.startMs,
            endMs: UU.endMs
          }))), ...UU.extraMarkers].filter((UU => UU.atMs >= oU.startMs && UU.atMs <= oU.endMs && (oU.contains(UU.atMs) || oU.contains(UU.atMs - 1)))).sort(((UU, oU) => UU.atMs - oU.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: UU,
          extraMarkers: this.data.markers,
          hidden: oU,
          timeline: this.timeline
        })
      }
    }

    function Vo(UU) {
      return oU => UU >= oU.startMs && UU < oU.endMs
    }
    class ko {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (UU, oU, yU) => {
            let {
              replayer: qU
            } = yU;
            this.record(UU), oU && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(qU)
            })))
          }
        }
      }
      settle(UU) {
        const oU = UU.iframe.contentDocument;
        if (null === oU || void 0 === oU || !oU.documentElement.classList.contains("rrweb-paused")) return;
        const yU = UU.getMetaData().startTime + UU.getCurrentTime();
        ! function(UU, oU, yU, qU) {
          for (const RU of UU) {
            const UU = RU.effect,
              DU = yU.get(oU.getId(UU.target)),
              VU = void 0 === DU ? 1 / 0 : qU - DU,
              kU = Math.min(Math.max(VU, Number(RU.currentTime)), Number(UU.getComputedTiming().endTime));
            Number.isFinite(kU) && (RU.currentTime = kU)
          }
        }(oU.getAnimations(), UU.getMirror(), this.addedAt, yU)
      }
      record(UU) {
        if (UU.type === xU.d.FullSnapshot) this.addedAt.clear();
        else if (UU.type === xU.d.IncrementalSnapshot && UU.data.source === xU.f.Mutation) {
          for (const {
              id: oU
            }
            of UU.data.removes) this.addedAt.delete(oU);
          for (const {
              node: oU
            }
            of UU.data.adds) this.addedAt.set(oU.id, UU.timestamp)
        }
      }
    }
    const Mo = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      Zo = new Set(["srcset", "imagesrcset"]),
      no = new Set(["to", "from", "by", "values"]),
      To = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      ho = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      Po = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      po = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      mo = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      Co = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      wo = /^data:image\/(?!svg)/i,
      Ko = "about:invalid";

    function Fo(UU, oU) {
      let {
        hosts: yU
      } = oU, qU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const RU = UU.trim();
      if (/[\\\u0000-\u001f]/.test(RU)) return !1;
      if (!Co.test(RU)) return !0;
      let DU;
      try {
        DU = new URL(RU.startsWith("//") ? `https:${RU}` : RU)
      } catch {
        return !1
      }
      return "data:" === DU.protocol ? qU ? "text/css" !== RU.slice(5).split(/[,;]/)[0].trim().toLowerCase() : wo.test(RU) : "blob:" === DU.protocol || ("http:" === DU.protocol || "https:" === DU.protocol) && yU.some((UU => DU.hostname === UU || DU.hostname.endsWith(`.${UU}`)))
    }

    function eo(UU, oU) {
      return UU.replace(ho, (function(UU) {
        for (var yU = arguments.length, qU = new Array(yU > 1 ? yU - 1 : 0), RU = 1; RU < yU; RU++) qU[RU - 1] = arguments[RU];
        if (Fo(qU.slice(0, 7).find((UU => "string" === typeof UU)), oU, !0)) return UU;
        const DU = UU.slice(0, 4).toLowerCase();
        return "url(" === DU ? `url("${Ko}")` : "@imp" === DU ? `@import "${Ko}"` : `"${Ko}"`
      }))
    }

    function so(UU) {
      return mo.test(UU.replace(ho, '""'))
    }

    function ro(UU) {
      let oU = "between";
      for (let yU = 0; yU < UU.length; yU++) {
        const qU = UU[yU];
        if ("/" === qU && "*" === UU[yU + 1]) {
          if (yU = UU.indexOf("*/", yU + 2), -1 === yU) return "open";
          yU++, oU = "between"
        } else if ('"' === qU || "'" === qU) {
          for (yU++; yU < UU.length && UU[yU] !== qU && !/[\n\r\f]/.test(UU[yU]); yU++) "\\" === UU[yU] && yU++;
          if (yU >= UU.length) return "open";
          oU = "token"
        } else "\\" === qU ? (yU++, oU = "token") : ";" === qU || "{" === qU || "}" === qU ? oU = "between" : /\s/.test(qU) || (oU = "token")
      }
      return oU
    }

    function ao(UU, oU) {
      const yU = eo(UU, oU);
      if (so(yU) || "open" === ro(yU)) return "";
      if (!yU.includes("\\")) return yU;
      const qU = function(UU) {
        return UU.replace(po, ((UU, oU, yU) => void 0 !== oU ? String.fromCodePoint(Math.min(parseInt(oU, 16), 1114111)) : null !== yU && void 0 !== yU ? yU : ""))
      }(yU);
      return eo(qU, oU) !== qU || so(qU) ? "" : yU
    }

    function Oo(UU, oU) {
      const yU = Po.test(UU) ? ao(UU, oU) : UU;
      return yU.split("/* rr_split */").every((UU => "between" === ro(UU))) ? yU : ""
    }

    function Jo(UU, oU, yU) {
      if ("string" === typeof oU) {
        const qU = UU.toLowerCase();
        if (To.has(qU)) return null;
        if (Zo.has(qU)) return function(UU, oU) {
          return UU.split(",").every((UU => {
            const yU = UU.trim().split(/\s+/)[0];
            return void 0 === yU || "" === yU || Fo(yU, oU)
          }))
        }(oU, yU) ? oU : null;
        if (no.has(qU)) {
          return oU.split(";").every((UU => Fo(UU, yU))) ? Jo("", oU, yU) : null
        }
        return Mo.has(qU) ? Fo(oU, yU) ? oU : null : "_csstext" === qU ? Oo(oU, yU) : Po.test(oU) ? ao(oU, yU) : oU
      }
      if (Array.isArray(oU)) return oU.map((UU => Jo("", UU, yU)));
      if (null !== oU && "object" === typeof oU) {
        const qU = "style" === UU.toLowerCase(),
          RU = {};
        for (const [UU, VU] of Object.entries(oU)) RU[UU] = Jo(qU ? "" : UU, VU, yU);
        const {
          id: DU
        } = RU;
        if ("number" === typeof DU && yU.styleTextIds.has(DU))
          for (const UU of ["textContent", "value"]) {
            const oU = RU[UU];
            "string" === typeof oU && (RU[UU] = Oo(oU, yU))
          }
        return RU
      }
      return oU
    }

    function Go(UU, oU) {
      const yU = (UU, qU) => {
        if (null === UU || "object" !== typeof UU) return;
        const RU = UU;
        if (oU(RU, qU), Array.isArray(RU.childNodes))
          for (const oU of RU.childNodes) yU(oU, RU.id)
      };
      for (const qU of UU) {
        const UU = qU.data;
        if (qU.type === xU.d.FullSnapshot) yU(null === UU || void 0 === UU ? void 0 : UU.node, null);
        else if (qU.type === xU.d.IncrementalSnapshot && Array.isArray(null === UU || void 0 === UU ? void 0 : UU.adds))
          for (const oU of UU.adds) yU(null === oU || void 0 === oU ? void 0 : oU.node, null === oU || void 0 === oU ? void 0 : oU.parentId)
      }
    }

    function Yo(UU) {
      const oU = new Set,
        yU = [];
      Go(UU, ((UU, qU) => {
        let {
          id: RU,
          tagName: DU
        } = UU;
        "number" === typeof RU && ("string" === typeof DU && "style" === DU.toLowerCase() && oU.add(RU), yU.push({
          id: RU,
          parentId: qU
        }))
      }));
      const qU = new Set;
      for (const {
          id: RU,
          parentId: DU
        }
        of yU) "number" === typeof DU && oU.has(DU) && qU.add(RU);
      return qU
    }
    const Qo = {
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
      Ao = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      Ho = "(min-width: 0px)",
      bo = "(not (min-width: 0px))",
      xo = /@media\b[^{;]*/gi,
      No = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      zo = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      vo = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function to(UU) {
      const oU = UU.attributes,
        yU = null === oU || void 0 === oU ? void 0 : oU.rel,
        qU = null === oU || void 0 === oU ? void 0 : oU.href;
      return "link" === UU.tagName && "string" === typeof yU && yU.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof qU ? qU : null
    }

    function go(UU) {
      const oU = new Map;
      Go(UU, (UU => {
        const yU = to(UU);
        null !== yU && oU.set(UU.id, yU)
      }));
      const yU = new Map;
      for (const RU of UU) {
        const UU = RU.data;
        if (RU.type === xU.d.IncrementalSnapshot && (null === UU || void 0 === UU ? void 0 : UU.source) === xU.f.Mutation)
          for (const RU of null !== (qU = UU.attributes) && void 0 !== qU ? qU : []) {
            var qU;
            const UU = RU.attributes._cssText,
              DU = oU.get(RU.id);
            "string" !== typeof UU || void 0 === DU || yU.has(DU) || yU.set(DU, UU)
          }
      }
      return yU
    }

    function Lo(UU, oU, yU) {
      var qU;
      if ("string" === typeof UU) {
        if (!oU) return UU;
        const qU = function(UU) {
          return UU.replace(zo, "$1-webkit-mask-clip: $3; $2")
        }(UU);
        return null === yU.pointer ? qU : function(UU, oU) {
          return UU.replace(xo, (UU => UU.replace(No, ((UU, yU, qU) => {
            const RU = yU.toLowerCase(),
              DU = Qo[oU][RU];
            if (void 0 === qU) return "none" === DU ? bo : Ho;
            const VU = qU.toLowerCase();
            return Ao[RU].includes(VU) ? VU === DU ? Ho : bo : UU
          }))))
        }(qU, yU.pointer)
      }
      if (Array.isArray(UU)) {
        let oU = !1;
        const qU = UU.map((UU => {
          const qU = Lo(UU, !1, yU);
          return oU ||= qU !== UU, qU
        }));
        return oU ? qU : UU
      }
      if (null === UU || "object" !== typeof UU) return UU;
      const RU = function(UU, oU) {
          const yU = UU.attributes,
            qU = to(UU),
            RU = null !== qU && void 0 === (null === yU || void 0 === yU ? void 0 : yU._cssText) ? oU.sheets.get(qU) : void 0;
          return void 0 === RU ? UU : {
            ...UU,
            attributes: {
              ...yU,
              _cssText: RU
            }
          }
        }(UU, yU),
        {
          id: DU
        } = RU,
        VU = "number" === typeof DU && yU.styleTextIds.has(DU);
      let kU = null;
      for (const [MU, ZU] of Object.entries(RU)) {
        const UU = Lo(ZU, vo.has(MU) || VU && ("textContent" === MU || "value" === MU), yU);
        UU !== ZU && (kU ??= {
          ...RU
        }, kU[MU] = UU)
      }
      return null !== (qU = kU) && void 0 !== qU ? qU : RU
    }
    const Io = "brv-styles",
      Bo = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      jo = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${Bo.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class So {
      static create(UU, oU, yU, qU, RU, DU, VU, kU) {
        if (!oU.some((UU => UU.type === xU.d.FullSnapshot))) return null;
        const MU = function(UU, oU) {
          const yU = {
            sheets: go(UU),
            styleTextIds: Yo(UU),
            pointer: oU
          };
          return UU.map((UU => {
            if (UU.type !== xU.d.FullSnapshot && UU.type !== xU.d.IncrementalSnapshot) return UU;
            const oU = Lo(UU.data, !1, yU);
            return oU === UU.data ? UU : {
              ...UU,
              data: oU
            }
          }))
        }(function(UU, oU) {
          const yU = {
            hosts: oU,
            styleTextIds: Yo(UU)
          };
          return UU.map((UU => UU.type === xU.d.Meta ? UU : {
            ...UU,
            data: Jo("data", UU.data, yU)
          }))
        }(oU, DU), yU);
        return new So(UU, MU, qU, RU, VU, kU)
      }
      constructor(UU, oU, yU, qU, RU, DU) {
        var VU, kU, MU, ZU;
        this.domClock = yU, this.canvasSelectors = qU, this.videoLayer = RU, this.replayer = void 0, this.pausedAnimations = new ko, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (VU = null === (kU = oU[0]) || void 0 === kU ? void 0 : kU.timestamp) && void 0 !== VU ? VU : 0, this.lastDomMs = null !== (MU = null === (ZU = oU.at(-1)) || void 0 === ZU ? void 0 : ZU.timestamp) && void 0 !== MU ? MU : 0, this.replayer = new xU.j(oU, {
          root: UU,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: Bo
        }), this.replayer.on("resize", (UU => {
          const {
            width: oU,
            height: yU
          } = UU;
          DU({
            width: oU,
            height: yU
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(UU, oU) {
        const yU = this.domOffsetAt(UU);
        oU ? this.replayer.play(yU) : this.replayer.pause(yU), this.lastDomCheckMs = performance.now()
      }
      update(UU, oU, yU) {
        yU - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = yU, this.placeVideoOverCanvas()), oU && yU - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = yU, this.checkDrift(UU))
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
        const oU = this.domOffsetAt(UU);
        oU >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - oU) > 400 && this.replayer.play(oU)
      }
      placeVideoOverCanvas() {
        const UU = this.replayer.iframe.contentDocument,
          oU = null === UU ? null : function(UU, oU) {
            for (const yU of oU) {
              const oU = UU.querySelector(yU);
              if (null !== oU) return oU
            }
            return null
          }(UU, this.canvasSelectors),
          yU = this.videoLayer.element;
        null !== oU ? (yU.previousSibling !== oU && oU.after(yU), yU.style.display = "", yU.style.left = `${oU.offsetLeft}px`, yU.style.top = `${oU.offsetTop}px`, yU.style.width = `${oU.offsetWidth}px`, yU.style.height = `${oU.offsetHeight}px`) : yU.style.display = "none"
      }
    }
    const uo = {
      width: 1280,
      height: 720
    };
    class Xo {
      constructor(UU, oU) {
        this.root = UU, this.onViewportChanged = oU, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", UU.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(UU)
      }
      setViewport(UU) {
        var oU;
        null === UU || UU.width <= 0 || UU.height <= 0 || UU.width === (null === (oU = this.viewport) || void 0 === oU ? void 0 : oU.width) && UU.height === this.viewport.height || (this.viewport = UU, this.element.style.width = `${UU.width}px`, this.element.style.height = `${UU.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var UU;
        const oU = null !== (UU = this.viewport) && void 0 !== UU ? UU : uo,
          yU = this.root.getBoundingClientRect(),
          qU = Math.min(yU.width / oU.width, yU.height / oU.height),
          RU = (yU.width - oU.width * qU) / 2,
          DU = (yU.height - oU.height * qU) / 2;
        this.element.style.transform = `translate(${RU}px, ${DU}px) scale(${qU})`
      }
    }
    class Eo {
      constructor(UU) {
        let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cU;
        this.urls = void 0, this.urls = new fU(UU, "video URLs", oU, yU)
      }
      reset(UU) {
        this.urls.reset(UU.flatMap((UU => {
          var oU;
          return null !== (oU = function(UU) {
            return "url" in UU ? null === UU.url ? null : {
              sequence: UU.sequence,
              url: UU.url
            } : void 0 === UU.partUrls ? null : {
              sequence: UU.sequence,
              partUrls: UU.partUrls
            }
          }(UU)) && void 0 !== oU ? oU : []
        })))
      }
      get(UU) {
        return this.urls.get(UU)
      }
      update(UU, oU, yU) {
        this.urls.request(function(UU, oU, yU, qU) {
          return UU.filter((UU => UU.endMs > oU && UU.startMs < oU + yU && qU(UU.sequence))).map((UU => UU.sequence))
        }(UU, oU, 12e4 * Math.max(1, yU), (UU => this.urls.needs(UU))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function Wo(UU, oU, yU) {
      const qU = [];
      let RU = UU.length,
        DU = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, UU.length)
      }, (() => (async () => {
        for (; DU < RU;) {
          const kU = DU++;
          try {
            qU[kU] = await oU(UU[kU], yU)
          } catch (VU) {
            if (yU.aborted) throw VU;
            console.warn(`Replay video part ${kU} failed to load; playing the parts before it.`, VU), RU = Math.min(RU, kU)
          }
        }
      })()))), qU.slice(0, RU)
    }

    function co(UU) {
      const oU = [];
      let yU = 0;
      for (const nU of UU) oU.push(yU), yU += nU.byteLength;
      let qU = 0;
      const RU = yU => {
          for (; oU[qU] > yU;) qU--;
          for (; qU + 1 < oU.length && oU[qU + 1] <= yU;) qU++;
          return UU[qU][yU - oU[qU]]
        },
        DU = UU => RU(UU) * 2 ** 24 + 65536 * RU(UU + 1) + 256 * RU(UU + 2) + RU(UU + 3);
      let VU = 0,
        kU = !1,
        MU = !1,
        ZU = 0;
      for (; VU + 8 <= yU;) {
        const UU = String.fromCharCode(RU(VU + 4), RU(VU + 5), RU(VU + 6), RU(VU + 7));
        let oU = DU(VU);
        if (1 === oU) {
          if (VU + 16 > yU) break;
          oU = DU(VU + 8) * 2 ** 32 + DU(VU + 12)
        } else 0 === oU && (oU = yU - VU);
        if (oU < 8 || VU + oU > yU) break;
        VU += oU, "moov" === UU ? kU = !0 : "moof" === UU ? MU = !0 : "mdat" === UU && MU ? (MU = !1, ZU = VU) : !MU && ZU > 0 && (ZU = VU)
      }
      return kU && ZU > 0 ? ZU : null
    }
    async function io(UU, oU) {
      const yU = await fetch(UU, {
        signal: oU
      });
      if (!yU.ok) throw new Error(`HTTP ${yU.status}`);
      return yU.arrayBuffer()
    }
    class fo {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : io,
          oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = UU, this.capacity = oU, this.blobs = new Map
      }
      get(UU, oU) {
        const yU = Uy(UU, oU),
          qU = this.blobs.get(yU);
        return void 0 === qU ? null : (this.remember(yU, qU), qU)
      }
      async load(UU, oU, yU) {
        const qU = await Wo(oU, this.fetchPart, yU),
          RU = function(UU) {
            const oU = UU.map((UU => new Uint8Array(UU))),
              yU = co(oU);
            return null === yU ? null : new Blob(function(UU, oU) {
              const yU = [];
              let qU = oU;
              for (const RU of UU) {
                if (qU <= 0) break;
                yU.push(RU.byteLength <= qU ? RU : RU.subarray(0, qU)), qU -= RU.byteLength
              }
              return yU
            }(oU, yU), {
              type: "video/mp4"
            })
          }(qU);
        return null !== RU && qU.length === oU.length && this.remember(Uy(UU, oU.length), RU), RU
      }
      remember(UU, oU) {
        this.blobs.delete(UU), this.blobs.set(UU, oU), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function Uy(UU, oU) {
      return `${UU}/${oU}`
    }

    function oy(UU) {
      const oU = function(UU) {
        return UU.map(((oU, yU) => {
          const qU = UU[yU + 1];
          return void 0 === qU ? oU.endMs : Math.min(oU.endMs, qU.startMs)
        }))
      }(UU);
      return UU.map(((UU, yU) => ({
        ...UU,
        endMs: oU[yU]
      }))).filter((UU => UU.endMs > UU.startMs))
    }

    function yy(UU, oU) {
      let yU = 0,
        qU = UU.length - 1;
      for (; yU <= qU;) {
        const RU = yU + qU >> 1,
          DU = UU[RU];
        if (oU < DU.startMs) qU = RU - 1;
        else {
          if (!(oU >= DU.endMs)) return DU;
          yU = RU + 1
        }
      }
      return null
    }

    function qy(UU, oU) {
      return (oU - UU.startMs) / 1e3
    }

    function Ry(UU) {
      return Math.max(.4, .1 * UU)
    }

    function Dy(UU) {
      return Math.max(.0625, Math.min(16, UU))
    }
    class Vy {
      constructor(UU, oU, yU, qU, RU, DU, VU) {
        this.still = oU, this.clock = yU, this.frameDurationS = qU, this.wallNowMs = RU, this.onLoadFailed = VU, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new fo, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = oy(UU), this.segmentUrls = new Eo(DU), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(UU) {
        var oU, yU;
        const qU = null !== (oU = null !== (yU = yy(this.segments, UU)) && void 0 !== yU ? yU : this.segments.find((oU => oU.startMs > UU))) && void 0 !== oU ? oU : this.segments.at(-1);
        return void 0 === qU ? null : {
          width: qU.width,
          height: qU.height
        }
      }
      failedAt(UU) {
        const oU = yy(this.segments, UU);
        return null !== oU && this.failed.has(oU.sequence)
      }
      replaceSegments(UU, oU) {
        for (const yU of this.slots.values()) this.release(yU);
        this.slots.clear(), this.failed.clear(), this.segments = oy(UU), this.segmentUrls.reset(this.segments), this.still = oU
      }
      update(UU) {
        var oU, yU;
        this.segmentUrls.update(this.segments, UU, this.clock.speed);
        const qU = yy(this.segments, UU),
          RU = function(UU, oU) {
            const yU = UU.find((UU => UU.startMs > oU));
            return void 0 === yU ? null : yU.startMs - oU <= ("parts" in yU ? 15e3 : 8e3) ? yU : null
          }(this.segments, UU);
        this.evictExcept([qU, RU, null !== (oU = null === (yU = this.shown) || void 0 === yU ? void 0 : yU.segment) && void 0 !== oU ? oU : null]), null !== RU && this.getSlot(RU), this.showStill(null === qU ? function(UU, oU, yU) {
          if (null === oU) return null;
          const qU = UU.at(-1);
          return void 0 === qU ? yU >= oU.atMs - 1e4 ? oU : null : yU >= qU.endMs && Math.abs(oU.atMs - qU.endMs) <= 1e4 ? oU : null
        }(this.segments, this.still, UU) : null);
        const DU = null === qU ? null : this.getSlot(qU);
        if (null !== DU) {
          this.sync(DU, qy(DU.segment, UU)), DU.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !DU.video.seeking && this.show(DU);
          for (const UU of this.slots.values()) UU === DU || UU.video.paused || UU.video.pause()
        } else {
          null === qU && this.show(null);
          for (const UU of this.slots.values()) UU.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: UU,
          sumAbsDriftMs: oU,
          maxAbsDriftMs: yU,
          withinOneFrame: qU,
          seeks: RU
        } = this.stats;
        return {
          frames: UU,
          meanAbsDriftMs: 0 === UU ? 0 : oU / UU,
          maxAbsDriftMs: yU,
          withinOneFrame: 0 === UU ? 1 : qU / UU,
          seeks: RU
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
      sync(UU, oU) {
        const {
          video: yU
        } = UU;
        if (yU.seeking) return;
        const {
          playing: qU,
          speed: RU
        } = this.clock, DU = qU && RU < 16, VU = function(UU) {
          let {
            targetS: oU,
            currentS: yU,
            playing: qU,
            speed: RU,
            frameDurationS: DU
          } = UU;
          const VU = yU - oU;
          if (!qU) return Math.abs(VU) > DU / 2 ? {
            kind: "seek",
            mediaTimeS: oU
          } : {
            kind: "none"
          };
          if (Math.abs(VU) > Ry(RU)) return {
            kind: "seek",
            mediaTimeS: oU
          };
          if (Math.abs(VU) < DU / 4) return {
            kind: "rate",
            playbackRate: Dy(RU)
          };
          const kU = RU - VU / .5;
          return {
            kind: "rate",
            playbackRate: Dy(Math.max(.5 * RU, Math.min(1.5 * RU, kU)))
          }
        }({
          targetS: oU,
          currentS: yU.currentTime,
          playing: DU,
          speed: RU,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === VU.kind) {
          const oU = this.seekLatencyS * RU,
            kU = qU ? DU ? Math.min(oU, Ry(RU) / 2) : oU : 0;
          UU.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, DU && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), yU.currentTime = Math.max(0, VU.mediaTimeS + kU)
        } else "rate" === VU.kind && Math.abs(yU.playbackRate - VU.playbackRate) > .001 && (yU.playbackRate = VU.playbackRate);
        DU && yU.paused && yU.currentTime < yU.duration ? (yU.playbackRate = Dy(RU), yU.play().catch((UU => {
          console.warn("Replay video refused to play.", UU)
        }))) : DU || yU.paused || yU.pause()
      }
      getSlot(UU) {
        const oU = this.slots.get(UU.sequence);
        if (void 0 !== oU) return oU;
        const yU = "parts" in UU ? this.blobs.get(UU.sequence, UU.parts) : null,
          qU = null === yU ? this.segmentUrls.get(UU.sequence) : null;
        if ("pending" === qU) return null;
        if ("failed" === qU) return this.failed.has(UU.sequence) || (console.error(`Replay video segment ${UU.sequence} has no URLs to load.`), this.markFailed(UU)), null;
        const RU = document.createElement("video");
        RU.className = "brv-video", RU.muted = !0, RU.playsInline = !0, RU.preload = "auto", RU.disablePictureInPicture = !0;
        const DU = {
          segment: UU,
          video: RU,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== yU ? this.playBlob(DU, yU) : null !== qU && ("url" in qU ? RU.src = qU.url : this.loadParts(DU, qU.partUrls)), RU.addEventListener("seeked", (() => {
          if (null !== DU.seekStartedWallMs) {
            const UU = (this.wallNowMs() - DU.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, UU), DU.seekStartedWallMs = null
          }
        })), RU.addEventListener("loadeddata", (() => {
          this.slots.get(UU.sequence) === DU && this.failed.delete(UU.sequence)
        })), RU.addEventListener("error", (() => {
          this.slots.get(UU.sequence) === DU && (console.error(`Replay video segment ${UU.sequence} failed to load.`, RU.error), this.markFailed(UU))
        })), this.watchFrames(DU), this.element.appendChild(RU), this.slots.set(UU.sequence, DU), DU
      }
      loadParts(UU, oU) {
        this.blobs.load(UU.segment.sequence, oU, UU.abort.signal).then((oU => {
          if (this.slots.get(UU.segment.sequence) === UU) return null === oU ? (console.error(`Replay video segment ${UU.segment.sequence} has no playable parts.`), void this.markFailed(UU.segment)) : void this.playBlob(UU, oU)
        }), (oU => {
          this.slots.get(UU.segment.sequence) === UU && (console.error(`Replay video segment ${UU.segment.sequence} failed to load.`, oU), this.markFailed(UU.segment))
        }))
      }
      playBlob(UU, oU) {
        UU.objectUrl = URL.createObjectURL(oU), UU.video.src = UU.objectUrl
      }
      markFailed(UU) {
        this.failed.add(UU.sequence), this.onLoadFailed()
      }
      showStill(UU) {
        const oU = null !== UU && UU.url !== this.failedStillUrl ? UU : null;
        null !== oU && this.stillImage.getAttribute("src") !== oU.url && (this.stillImage.src = oU.url);
        const yU = null !== oU && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        yU !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", yU), this.stillShown = yU)
      }
      show(UU) {
        var oU;
        this.shown !== UU && (null === (oU = this.shown) || void 0 === oU || oU.video.classList.remove("brv-video-shown"), null === UU || void 0 === UU || UU.video.classList.add("brv-video-shown"), this.shown = UU)
      }
      evictExcept(UU) {
        for (const [oU, yU] of this.slots) UU.includes(yU.segment) || (this.release(yU), this.slots.delete(oU))
      }
      release(UU) {
        this.shown === UU && (this.shown = null), UU.abort.abort(), UU.video.pause(), UU.video.removeAttribute("src"), UU.video.load(), UU.video.remove(), null !== UU.objectUrl && URL.revokeObjectURL(UU.objectUrl)
      }
      watchFrames(UU) {
        const {
          video: oU
        } = UU;
        if ("function" !== typeof oU.requestVideoFrameCallback) return;
        const yU = (qU, RU) => {
          if (!this.slots.has(UU.segment.sequence)) return;
          const DU = oU.ownerDocument.defaultView,
            VU = null === DU ? 0 : DU.performance.timeOrigin - performance.timeOrigin,
            kU = qy(UU.segment, this.clock.timeAtWall(RU.expectedDisplayTime + VU)),
            MU = this.lastPresented,
            ZU = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== MU && MU.slot === UU && ZU && this.clock.playing && RU.mediaTime > MU.mediaTimeS) {
            const UU = Math.abs(function(UU, oU, yU) {
              return yU < UU ? 1e3 * (yU - UU) : 1e3 * Math.max(0, yU - oU)
            }(MU.mediaTimeS, RU.mediaTime, MU.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += UU, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, UU), UU <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: UU,
            mediaTimeS: RU.mediaTime,
            clockMediaTimeS: kU
          }, oU.requestVideoFrameCallback(yU)
        };
        oU.requestVideoFrameCallback(yU)
      }
    }
    const ky = 1 / 30,
      My = ["#noa-canvas", "#noa-container"];
    class Zy {
      constructor(UU, oU) {
        var yU, qU, RU, DU, VU, kU, MU, ZU;
        let nU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.NT = () => {
          this.frame = requestAnimationFrame(this.NT);
          const UU = performance.now();
          this.applySkips();
          const oU = this.clock.timeMs();
          this.annotations.update(oU, this.clock.speed), this.videoLayer.update(oU), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(oU)) : this.domLayer.update(oU, this.clock.playing, UU);
          const yU = this.getState();
          (null === this.lastState || function(UU, oU) {
            return Object.keys(UU).some((yU => "positionMs" === yU ? Math.floor(UU.positionMs / 1e3) !== Math.floor(oU.positionMs / 1e3) : UU[yU] !== oU[yU]))
          }(yU, this.lastState)) && this.emitState(yU)
        };
        const TU = () => performance.now();
        this.lowFps = null !== (yU = nU.lowFps) && void 0 !== yU ? yU : 25;
        const hU = new IU(oU.domEvents);
        this.timeline = new zU(oU.windows.length > 0 ? oU.windows : [tU(oU, hU)]), this.chapters = [...oU.chapters].sort(((UU, oU) => UU.startMs - oU.startMs)), this.annotations = new Do(oU, hU, this.timeline, {
          inactivityThresholdMs: null !== (qU = nU.inactivityThresholdMs) && void 0 !== qU ? qU : 1e4,
          loadTelemetryChunk: null !== (RU = nU.loadTelemetryChunk) && void 0 !== RU ? RU : null,
          telemetryUrls: null !== (DU = nU.telemetryUrls) && void 0 !== DU ? DU : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new iU(null !== (VU = nU.refreshUrls) && void 0 !== VU ? VU : null, (UU => {
          this.videoLayer.replaceSegments(vU(UU.videoSegments), UU.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(UU.telemetryChunks)
        })), this.clock = new gU(this.timeline.startMs, TU), this.stage = new Xo(UU, (() => {
          var UU;
          null === (UU = this.domLayer) || void 0 === UU || UU.invalidateCanvasRect()
        })), this.videoLayer = new Vy(vU(oU.videoSegments), oU.still, this.clock, ky, TU, null !== (kU = nU.segmentUrls) && void 0 !== kU ? kU : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = So.create(this.stage.element, oU.domEvents, oU.recordedPointer, hU, null !== (MU = nU.canvasSelectors) && void 0 !== MU ? MU : My, null !== (ZU = nU.resourceHosts) && void 0 !== ZU ? ZU : [], this.videoLayer, (UU => {
          this.stage.setViewport(UU)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.NT()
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
        this.clock.pause(), this.seekBy(UU * ky * 1e3)
      }
      setSpeed(UU) {
        var oU;
        this.clock.setSpeed(UU), null === (oU = this.domLayer) || void 0 === oU || oU.setSpeed(UU), this.emit()
      }
      setSkipInactive(UU) {
        this.skipInactive = UU, this.emit()
      }
      goToChapter(UU) {
        const oU = this.clock.timeMs(),
          yU = 1 === UU ? this.chapters.find((UU => UU.startMs > oU + 500)) : this.chapters.findLast((UU => UU.startMs < oU - 2e3));
        void 0 !== yU && this.seekToTime(yU.startMs)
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
        const oU = this.clock.timeMs(),
          yU = this.timeline.nextPlayableTime(oU);
        if (null === yU) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const qU = this.skipInactive ? this.annotations.inactiveRanges.find((UU => yU >= UU.startMs && yU < UU.endMs - 500)) : void 0,
          RU = null !== (UU = null === qU || void 0 === qU ? void 0 : qU.endMs) && void 0 !== UU ? UU : yU;
        RU !== oU && this.seekToTime(RU)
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
        for (const oU of this.listeners) oU(UU)
      }
    }
    const ny = 2500,
      Ty = 5;

    function hy(UU) {
      let {
        label: oU,
        AZ: yU,
        wide: qU = !1
      } = UU;
      return (0, CU.jsx)("span", {
        className: `brv-key${yU?" brv-key-held":""}${qU?" brv-key-wide":""}`,
        children: oU
      })
    }
    const Py = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function py(UU) {
      const [oU, yU] = (0, qU.useState)({
        bits: 0,
        presses: []
      });
      return (0, qU.useEffect)((() => {
        let oU = 0,
          qU = "";
        const RU = () => {
          oU = requestAnimationFrame(RU);
          const DU = UU.timeline.toTime(UU.getPositionMs()),
            {
              actions: VU,
              keys: kU
            } = UU.input,
            hU = function(UU, oU) {
              const yU = ZU(UU, oU);
              return yU < 0 ? 0 : UU[yU].bits
            }(VU, DU),
            PU = function(UU, oU, yU, qU) {
              const RU = Math.floor(oU / yU) * yU,
                DU = new Map;
              for (let VU = ZU(UU, RU + yU); VU >= 0 && UU[VU].atMs >= RU; VU--) {
                const oU = UU[VU];
                if (!oU.down || !oU.inPlay || oU.atMs === RU + yU) continue;
                const qU = {
                    code: oU.code,
                    unbound: MU(oU)
                  },
                  kU = nU(qU),
                  ZU = DU.get(kU);
                void 0 === ZU ? DU.set(kU, {
                  key: qU,
                  presses: 1
                }) : ZU.presses++
              }
              return [...DU].sort(((UU, oU) => TU([UU[0], UU[1].presses], [oU[0], oU[1].presses]))).slice(0, qU).map((UU => {
                let [, {
                  key: oU
                }] = UU;
                return oU
              }))
            }(kU, DU, ny, Ty),
            pU = `${hU};${PU.map((UU=>nU(UU))).join(",")}`;
          pU !== qU && (qU = pU, yU({
            bits: hU,
            presses: PU
          }))
        };
        return RU(), () => {
          cancelAnimationFrame(oU)
        }
      }), [UU]), oU
    }

    function my(UU) {
      let {
        controller: oU,
        labels: yU
      } = UU;
      const {
        bits: qU,
        presses: RU
      } = py(oU), DU = UU => function(UU, oU) {
        return 0 !== (UU & 1 << VU.indexOf(oU))
      }(qU, UU);
      return (0, CU.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, CU.jsx)("div", {
          className: "brv-input-slot",
          children: RU.map((UU => {
            const oU = PU(UU.code);
            return (0, CU.jsx)("span", {
              className: UU.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: UU.unbound ? yU.unboundKey(oU) : oU
            }, nU(UU))
          }))
        }), (0, CU.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, CU.jsxs)("div", {
            className: "brv-keys",
            children: [(0, CU.jsx)("div", {
              className: "brv-keys-row",
              children: (0, CU.jsx)(hy, {
                label: "W",
                AZ: DU("forward")
              })
            }), (0, CU.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, CU.jsx)(hy, {
                label: "A",
                AZ: DU("left")
              }), (0, CU.jsx)(hy, {
                label: "S",
                AZ: DU("backward")
              }), (0, CU.jsx)(hy, {
                label: "D",
                AZ: DU("right")
              })]
            }), (0, CU.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, CU.jsx)(hy, {
                label: "Shift",
                AZ: DU("sprint")
              }), (0, CU.jsx)(hy, {
                label: "Ctrl",
                AZ: DU("crouch")
              }), (0, CU.jsx)(hy, {
                label: "Space",
                AZ: DU("jump"),
                wide: !0
              })]
            })]
          }), (0, CU.jsx)("div", {
            className: "brv-mouse",
            children: Py.map((UU => {
              let {
                action: oU,
                className: yU
              } = UU;
              return (0, CU.jsx)("span", {
                className: `${yU}${DU(oU)?" brv-key-held":""}`
              }, oU)
            }))
          })]
        })]
      })
    }
    const Cy = {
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

    function wy(UU) {
      let {
        path: oU
      } = UU;
      return (0, CU.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, CU.jsx)("path", {
          d: oU
        })
      })
    }
    const Ky = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function Fy(UU) {
      let {
        label: oU,
        onClick: yU,
        children: qU
      } = UU;
      return (0, CU.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: oU,
        "aria-label": oU,
        onClick: yU,
        children: qU
      })
    }

    function ey(UU) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === UU ? document.exitFullscreen() : UU.requestFullscreen()).catch((UU => {
        console.warn("Couldn't toggle fullscreen.", UU)
      }))
    }

    function ly(UU) {
      let {
        data: oU,
        className: yU,
        autoPlay: RU = !1,
        options: DU,
        labels: VU = Cy,
        onController: kU
      } = UU;
      const MU = (0, qU.useRef)(null),
        ZU = (0, qU.useRef)(null),
        nU = (0, qU.useRef)(DU);
      nU.current = DU;
      const TU = (0, qU.useRef)(RU);
      TU.current = RU;
      const hU = (0, qU.useRef)(kU);
      hU.current = kU;
      const [PU, pU] = (0, qU.useState)(null), [mU, wU] = (0, qU.useState)(null), [FU, eU] = (0, qU.useState)(!0), lU = () => {
        eU((UU => !UU))
      };
      (0, qU.useEffect)((() => {
        var UU;
        ! function(UU) {
          if (null !== UU.getElementById(Io)) return;
          const oU = UU.createElement("style");
          oU.id = Io, oU.textContent = jo, UU.head.appendChild(oU)
        }(document);
        const yU = new Zy(MU.current, oU, nU.current),
          qU = yU.subscribe(wU);
        return pU(yU), null === (UU = hU.current) || void 0 === UU || UU.call(hU, yU), TU.current && yU.play(), ZU.current.focus({
          preventScroll: !0
        }), () => {
          var UU;
          qU(), yU.destroy(), null === (UU = hU.current) || void 0 === UU || UU.call(hU, null)
        }
      }), [oU]);
      const rU = null !== PU && PU.input.inputRecorded,
        aU = null === PU || null === mU ? void 0 : PU.chapters.findLast((UU => PU.timeline.toPosition(UU.startMs) <= mU.positionMs));
      return (0, CU.jsxs)("div", {
        ref: ZU,
        className: void 0 === yU ? "brv-player" : `brv-player ${yU}`,
        tabIndex: 0,
        onKeyDown: UU => {
          if (UU.target instanceof HTMLSelectElement) return;
          if (" " === UU.key && UU.target !== UU.currentTarget && UU.target instanceof HTMLButtonElement) return;
          const oU = function(UU) {
            let {
              key: oU,
              shiftKey: yU,
              ctrlKey: qU,
              metaKey: RU,
              altKey: DU
            } = UU;
            if (qU || RU || DU) return null;
            const VU = Number(oU) - 1;
            if (/^[1-9]$/.test(oU) && VU < bU.length) return {
              type: "setSpeed",
              speed: bU[VU]
            };
            switch (oU.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: yU ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: yU ? 1e3 : 5e3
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
                  type: "chapter", direction: yU ? -1 : 1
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
          null !== oU && null !== PU && null !== mU && (UU.preventDefault(), function(UU, oU, yU, qU) {
            switch (oU.type) {
              case "togglePlay":
                UU.togglePlay();
                break;
              case "seekBy":
                UU.seekBy(oU.deltaMs);
                break;
              case "stepFrame":
                UU.stepFrame(oU.direction);
                break;
              case "setSpeed":
                UU.setSpeed(oU.speed);
                break;
              case "chapter":
                UU.goToChapter(oU.direction);
                break;
              case "toggleSkipInactive":
                UU.setSkipInactive(!yU.skipInactive);
                break;
              case "toggleFullscreen":
                ey(qU.root);
                break;
              case "toggleKeys":
                qU.toggleKeys()
            }
          }(PU, oU, mU, {
            root: UU.currentTarget,
            toggleKeys: lU
          }))
        },
        children: [(0, CU.jsxs)("div", {
          ref: MU,
          className: "brv-viewport",
          onClick: () => {
            null === PU || void 0 === PU || PU.togglePlay()
          },
          children: [null !== mU && null !== mU.notice && (0, CU.jsx)("div", {
            className: "brv-overlay",
            children: VU[mU.notice]
          }), null !== PU && FU && rU && (0, CU.jsx)(my, {
            controller: PU,
            labels: VU
          })]
        }), null !== PU && null !== mU && (0, CU.jsxs)(CU.Fragment, {
          children: [(0, CU.jsx)(sU, {
            controller: PU,
            frames: PU.frames,
            input: PU.input,
            markers: PU.markers,
            inactiveRanges: PU.inactiveRanges,
            videoGaps: PU.videoGaps,
            labels: VU
          }), PU.chapters.length > 1 && (0, CU.jsx)("div", {
            className: "brv-chapters",
            children: PU.chapters.map((UU => (0, CU.jsxs)("button", {
              type: "button",
              className: UU === aU ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                PU.seekToPosition(PU.timeline.toPosition(UU.startMs))
              },
              children: [UU.label, " \xb7 ", KU(UU.endMs - UU.startMs)]
            }, UU.startMs)))
          }), (0, CU.jsxs)("div", {
            className: "brv-controls",
            children: [(0, CU.jsx)(Fy, {
              label: mU.playing ? VU.pause : VU.play,
              onClick: () => {
                PU.togglePlay()
              },
              children: (0, CU.jsx)(wy, {
                path: mU.playing ? Ky.pause : Ky.play
              })
            }), (0, CU.jsxs)("span", {
              className: "brv-time",
              children: [KU(mU.positionMs), " / ", KU(mU.durationMs)]
            }), (0, CU.jsx)("select", {
              className: "brv-speed",
              value: mU.speed,
              title: `${VU.speed} (1-${bU.length})`,
              "aria-label": VU.speed,
              onChange: UU => {
                PU.setSpeed(Number(UU.target.value))
              },
              children: bU.map((UU => (0, CU.jsxs)("option", {
                value: UU,
                children: [UU, "x"]
              }, UU)))
            }), (0, CU.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": mU.skipInactive,
              title: `${VU.skipInactive} (S)`,
              onClick: () => {
                PU.setSkipInactive(!mU.skipInactive)
              },
              children: [(0, CU.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), VU.skipInactive]
            }), rU && (0, CU.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": FU,
              title: `${VU.keys} (I)`,
              onClick: lU,
              children: [(0, CU.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), VU.keys]
            }), document.fullscreenEnabled && (0, CU.jsx)(Fy, {
              label: VU.fullscreen,
              onClick: () => {
                ey(ZU.current)
              },
              children: (0, CU.jsx)(wy, {
                path: Ky.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var sy = yU(6550);
    const ry = ["bloxd.io", window.location.hostname];

    function ay(UU) {
      let {
        gameAnalyticsId: oU,
        recordingId: yU,
        userContext: RU,
        autoPlay: DU
      } = UU;
      const {
        t: VU
      } = (0, aU.J)(), [kU, MU] = (0, qU.useState)({
        status: "loading"
      }), [ZU, nU] = (0, qU.useState)(0), TU = (0, qU.useMemo)((() => function(UU) {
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
          fps: oU => UU("studio:replayFps", {
            fps: oU
          }),
          keys: UU("studio:replayKeys"),
          unboundKey: oU => UU("studio:replayUnboundKey", {
            key: oU
          }),
          unboundKeys: oU => UU("studio:replayUnboundKeys", {
            keys: oU
          })
        }
      }(VU)), [VU]), hU = (0, qU.useMemo)((() => ({
        resourceHosts: ry,
        loadTelemetryChunk: QU.y,
        refreshUrls: async () => (0, QU.r)(await sy.d.getReplay(RU, oU, yU)),
        segmentUrls: {
          load: async UU => (await sy.d.getReplaySegmentUrls(RU, oU, yU, UU, [])).videoSegments,
          maxSequences: HU.d
        },
        telemetryUrls: {
          load: async UU => (await sy.d.getReplaySegmentUrls(RU, oU, yU, [], UU)).telemetrySegments,
          maxSequences: HU.g
        }
      })), [oU, yU]);
      return (0, qU.useEffect)((() => {
        let UU = !1;
        return MU({
          status: "loading"
        }), (0, QU.B)({
          getReplay: () => sy.d.getReplay(RU, oU, yU),
          loadDomEvents: QU.u,
          onPreparing: () => {
            MU({
              status: "preparing"
            })
          },
          wait: UU => new Promise((oU => {
            setTimeout(oU, UU)
          })),
          isCancelled: () => UU
        }).then((oU => {
          if (!UU && null !== oU) {
            const UU = (0, QU.s)(oU.replay, oU.domEvents, (UU => VU("studio:replayVisit", {
              number: UU
            })));
            MU({
              status: "loaded",
              value: UU
            })
          }
        })).catch((oU => {
          console.error("Failed to load studio replay", oU), UU || MU({
            status: "error",
            message: (0, QU.j)(oU, VU("studio:replayLoadFailed"))
          })
        })), () => {
          UU = !0
        }
      }), [oU, yU, ZU]), "loading" === kU.status ? (0, CU.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, CU.jsx)(JU.b, {})
      }) : "preparing" === kU.status ? (0, CU.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, CU.jsx)(JU.b, {}), VU("studio:replayPreparing")]
      }) : "error" === kU.status ? (0, CU.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [kU.message, (0, CU.jsx)(GU.S, {
          onClick: () => {
            nU((UU => UU + 1))
          },
          children: VU("general:tryAgain")
        })]
      }) : (0, CU.jsx)(ly, {
        className: "StudioReplayPlayer",
        data: kU.value,
        labels: TU,
        options: hU,
        autoPlay: DU || ZU > 0
      })
    }

    function Oy(UU) {
      let {
        onPlay: oU
      } = UU;
      const {
        t: yU
      } = (0, aU.J)();
      return (0, CU.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": yU("general:play"),
        onClick: oU,
        children: (0, CU.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, CU.jsx)(YU.c, {
            name: "play"
          })
        })
      })
    }
    const Jy = QU.Q.replay,
      Gy = QU.Q.filters,
      Yy = QU.Q.endedAt,
      Qy = {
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
      Ay = {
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

    function Hy(UU) {
      let {
        item: oU,
        selected: yU,
        onSelect: qU
      } = UU;
      const {
        t: RU
      } = (0, aU.J)(), VU = (0, QU.n)(oU);
      return (0, CU.jsxs)("button", {
        type: "button",
        className: DU()("StudioReplayListItem", {
          StudioReplayListItemSelected: yU
        }),
        onClick: qU,
        children: [(0, CU.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, CU.jsx)("span", {
            children: (0, QU.i)(oU.startedAtMs)
          }), (0, CU.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: KU(oU.inGameDurationMs)
          })]
        }), VU.length > 0 && (0, CU.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: VU.map((UU => (0, CU.jsx)("span", {
            className: DU()("StudioReplayTag", `StudioReplayTag-${UU}`),
            children: RU(Ay[UU])
          }, UU)))
        })]
      })
    }

    function by(UU) {
      let {
        gameAnalyticsId: oU,
        userContext: yU,
        availability: qU
      } = UU;
      const {
        t: RU
      } = (0, aU.J)();
      return "on" === qU ? (0, CU.jsx)(xy, {
        gameAnalyticsId: oU,
        userContext: yU
      }) : "failed" === qU ? (0, CU.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, CU.jsx)(YU.c, {
          name: "face-dizzy"
        }), RU("studio:replaysStartFailed"), (0, CU.jsx)(GU.S, {
          onClick: () => {
            rU.c.startNow()
          },
          children: RU("general:tryAgain")
        })]
      }) : (0, CU.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, CU.jsx)(JU.b, {})
      })
    }

    function xy(UU) {
      var oU, yU;
      let {
        gameAnalyticsId: RU,
        userContext: VU
      } = UU;
      const {
        t: kU
      } = (0, aU.J)(), MU = function(UU, oU) {
        const {
          t: yU
        } = (0, aU.J)(), [RU, DU] = (0, qU.useState)({
          status: "loading"
        });
        return (0, qU.useEffect)((() => {
          let qU = !1;
          return DU({
            status: "loading"
          }), sy.d.listReplays(oU, UU).then((UU => {
            qU || DU({
              status: "loaded",
              value: UU
            })
          })).catch((UU => {
            console.error("Failed to list studio replays", UU), qU || DU({
              status: "error",
              message: (0, QU.j)(UU, yU("studio:replaysLoadFailed"))
            })
          })), () => {
            qU = !0
          }
        }), [UU]), RU
      }(RU, VU), [ZU, nU] = (0, OU.g)(), TU = (0, QU.J)(ZU.get(Gy)), hU = (0, QU.G)(ZU.get(Yy)), PU = ZU.get(Jy), pU = "loaded" === MU.status ? (0, QU.c)(MU.value.recordings, TU, hU) : [], mU = "loaded" === MU.status ? (0, QU.T)(MU.value.recordings, pU, PU) : [], wU = null !== (oU = null !== PU && void 0 !== PU ? PU : null === (yU = mU[0]) || void 0 === yU ? void 0 : yU.recordingId) && void 0 !== oU ? oU : null, [KU, FU] = (0, qU.useState)(PU), [eU, lU] = (0, qU.useState)(!1), sU = (0, qU.useRef)(null), rU = (0, qU.useRef)(null !== PU), HU = (0, qU.useRef)(null);

      function bU(UU) {
        UU === KU && UU === wU || (HU.current = null, rU.current = !0, lU(!0), FU(UU), nU((oU => {
          (0, OU.e)(oU, Jy, UU)
        }), {
          push: !0
        }))
      }

      function xU(UU) {
        let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        wU !== KU && (HU.current = wU), nU((yU => {
          (0, OU.e)(yU, Jy, wU), (0, OU.e)(yU, Gy, (0, QU.g)(UU)), oU && (0, OU.e)(yU, Yy, null)
        }))
      }
      if ((0, qU.useEffect)((() => {
          null !== PU && PU !== HU.current && FU(PU)
        }), [PU]), (0, qU.useEffect)((() => {
          rU.current && null !== sU.current && (rU.current = !1, sU.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [KU, MU.status]), "loading" === MU.status) return (0, CU.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, CU.jsx)(JU.b, {})
      });
      if ("error" === MU.status) return (0, CU.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, CU.jsx)(YU.c, {
          name: "face-dizzy"
        }), MU.message]
      });
      const {
        recordings: NU,
        dailyQuota: zU
      } = MU.value;
      if (0 === NU.length) return (0, CU.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, CU.jsx)(YU.c, {
          name: "video"
        }), kU(0 === zU ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const vU = QU.M.filter((UU => NU.some((oU => (0, QU.F)(oU, UU))))),
        tU = wU !== KU;
      return (0, CU.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, CU.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== hU && (0, CU.jsxs)(GU.S, {
            active: !0,
            onClick: () => {
              xU(TU, !0)
            },
            children: [kU("studio:replaysFilterEndedAt", {
              minutes: (0, AU.w)(hU.minute, hU.orLonger ? hU.minute : 1 / 0)
            }), (0, CU.jsx)(YU.c, {
              name: "xmark"
            })]
          }), vU.map((UU => (0, CU.jsx)(GU.S, {
            active: TU.includes(UU),
            onClick: () => {
              ! function(UU) {
                xU(TU.includes(UU) ? TU.filter((oU => oU !== UU)) : [...TU, UU])
              }(UU)
            },
            children: kU(Qy[UU])
          }, UU))), zU > 0 && (0, CU.jsx)("span", {
            className: "StudioReplaysQuota",
            children: kU("studio:replaysQuota", {
              count: zU
            })
          })]
        }), (0, CU.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, CU.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === pU.length && (0, CU.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [kU("studio:replaysNoMatch"), (0, CU.jsx)(GU.S, {
                onClick: () => {
                  xU([], !0)
                },
                children: kU("studio:replaysClearFilters")
              })]
            }), mU.map((UU => (0, CU.jsx)(Hy, {
              item: UU,
              selected: UU.recordingId === wU,
              onSelect: () => {
                bU(UU.recordingId)
              }
            }, UU.recordingId)))]
          }), null !== wU && (0, CU.jsxs)("div", {
            ref: sU,
            className: DU()("StudioReplayViewer", {
              StudioReplayViewerWaiting: tU
            }),
            children: [!tU && (0, CU.jsx)(ay, {
              gameAnalyticsId: RU,
              recordingId: wU,
              userContext: VU,
              autoPlay: eU
            }, wU), tU && (0, CU.jsx)(Oy, {
              onPlay: () => {
                bU(wU)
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