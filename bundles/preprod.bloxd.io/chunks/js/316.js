export const id = 316;
export const ids = [316];
export const modules = {
  43802: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      default: () => dP
    });
    var tV = PV(70),
      pV = PV(1250),
      fV = PV.n(pV);
    const IV = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      SV = 3e3;

    function gV(VV) {
      return VV.down && VV.inPlay && !VV.bound
    }

    function jV(VV, XV) {
      let PV = 0,
        tV = VV.length;
      for (; PV < tV;) {
        const pV = PV + tV >> 1;
        VV[pV].atMs <= XV ? PV = pV + 1 : tV = pV
      }
      return PV - 1
    }

    function ZV(VV) {
      let {
        code: XV,
        unbound: PV
      } = VV;
      return `${XV}:${PV}`
    }

    function cV(VV, XV) {
      return XV[1] - VV[1] || (VV[0] < XV[0] ? -1 : 1)
    }
    const bV = {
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

    function kV(VV) {
      var XV;
      const PV = bV[VV];
      if (void 0 !== PV) return PV;
      const tV = null !== (XV = /^(?:Key|Digit)(.)$/.exec(VV)) && void 0 !== XV ? XV : /^Numpad(.+)$/.exec(VV);
      return null !== tV ? VV.startsWith("Numpad") ? `Num ${tV[1]}` : tV[1] : VV
    }
    const LV = 250,
      TV = 60;
    var wV = PV(1452);
    const nV = 6;

    function eV(VV) {
      const XV = Math.max(0, Math.floor(VV / 1e3)),
        PV = Math.floor(XV / 3600),
        tV = Math.floor(XV % 3600 / 60),
        pV = String(XV % 60).padStart(2, "0");
      return PV > 0 ? `${PV}:${String(tV).padStart(2,"0")}:${pV}` : `${tV}:${pV}`
    }

    function sV(VV, XV) {
      return getComputedStyle(VV).getPropertyValue(XV).trim()
    }

    function YV(VV, XV) {
      switch (VV.kind) {
        case "note":
          return VV.label;
        case "hidden":
          return XV.tabHidden;
        default:
          return XV[VV.kind]
      }
    }

    function UV(VV) {
      let {
        draw: XV,
        className: PV
      } = VV;
      const pV = (0, tV.useRef)(null);
      return (0, tV.useEffect)((() => {
        const VV = pV.current,
          PV = VV.getContext("2d");
        if (null === XV || null === PV) return;
        const {
          clientWidth: tV,
          clientHeight: fV
        } = VV, IV = window.devicePixelRatio;
        VV.width = Math.round(tV * IV), VV.height = Math.round(fV * IV), PV.setTransform(IV, 0, 0, IV, 0, 0), XV(PV, tV, fV, VV)
      }), [XV]), (0, wV.jsx)("canvas", {
        ref: pV,
        className: PV
      })
    }

    function CV(VV) {
      let {
        controller: XV,
        frames: PV,
        input: pV,
        markers: fV,
        inactiveRanges: IV,
        videoGaps: jV,
        labels: ZV
      } = VV;
      const {
        timeline: bV
      } = XV, CV = (0, tV.useRef)(null), [lV, EV] = (0, tV.useState)(0), [OV, FV] = (0, tV.useState)(null), KV = (0, tV.useRef)(null), rV = Math.max(1, bV.durationMs);
      ! function(VV, XV, PV) {
        (0, tV.useEffect)((() => {
          let tV = 0,
            pV = NaN;
          const fV = () => {
            var IV;
            tV = requestAnimationFrame(fV);
            const SV = (null !== (IV = XV.current) && void 0 !== IV ? IV : VV.getPositionMs()) / Math.max(1, VV.timeline.durationMs) * 100;
            SV !== pV && (pV = SV, PV.current.style.setProperty("--brv-position", `${SV}%`))
          };
          return fV(), () => {
            cancelAnimationFrame(tV)
          }
        }), [VV])
      }(XV, KV, CV), (0, tV.useEffect)((() => {
        const VV = CV.current,
          XV = new ResizeObserver((() => {
            EV(VV.clientWidth)
          }));
        return XV.observe(VV), () => {
          XV.disconnect()
        }
      }), []);
      const WV = (0, tV.useMemo)((() => 0 === lV ? null : function(VV, XV, PV) {
          const tV = Math.max(1, Math.min(PV, Math.floor(XV.durationMs / LV))),
            pV = XV.durationMs / tV,
            fV = new Array(tV).fill(0);
          for (const IV of VV) XV.contains(IV.atMs) && fV[Math.min(tV - 1, Math.floor(XV.toPosition(IV.atMs) / pV))]++;
          return {
            bucketMs: pV,
            fps: fV.map((VV => 0 === VV ? null : 1e3 * VV / pV))
          }
        }(PV, bV, Math.round(lV))), [PV, bV, lV]),
        dV = XV.lowFps,
        aV = (0, tV.useMemo)((() => null === WV ? null : (VV, XV, PV, tV) => {
          ! function(VV, XV, PV, tV, pV, fV) {
            VV.clearRect(0, 0, PV, tV);
            const IV = PV / XV.fps.length;
            XV.fps.forEach(((XV, PV) => {
              if (null === XV) return;
              const SV = Math.max(1, Math.min(XV, TV) / TV * tV);
              VV.fillStyle = XV < pV ? fV.lowFps : fV.fps, VV.fillRect(PV * IV, tV - SV, Math.max(1, IV), SV)
            }))
          }(VV, WV, XV, PV, dV, {
            fps: sV(tV, "--brv-fps"),
            lowFps: sV(tV, "--brv-low-fps")
          })
        }), [WV, dV]),
        iV = (0, tV.useMemo)((() => {
          if (0 === lV || !pV.inputRecorded) return null;
          const VV = function(VV, XV, PV) {
            const tV = Math.max(1, XV.durationMs) / PV,
              pV = new Array(PV).fill(0),
              fV = new Array(PV).fill(0);
            for (const IV of VV) {
              if (!IV.down || !XV.contains(IV.atMs)) continue;
              const VV = Math.min(PV - 1, Math.floor(XV.toPosition(IV.atMs) / tV));
              pV[VV]++, gV(IV) && fV[VV]++
            }
            return {
              presses: pV,
              unbound: fV
            }
          }(pV.keys, bV, Math.max(1, Math.round(lV)));
          return (XV, PV, tV, pV) => {
            ! function(VV, XV, PV, tV, pV) {
              VV.clearRect(0, 0, PV, tV);
              const fV = PV / XV.presses.length;
              XV.presses.forEach(((PV, IV) => {
                if (0 === PV) return;
                const SV = XV.unbound[IV] > 0;
                VV.globalAlpha = SV ? 1 : Math.min(1, .35 + .15 * PV), VV.fillStyle = SV ? pV.unbound : pV.presses, VV.fillRect(IV * fV, 0, Math.max(SV ? 2 : 1, fV), tV)
              })), VV.globalAlpha = 1
            }(XV, VV, PV, tV, {
              presses: sV(pV, "--brv-key-press"),
              unbound: sV(pV, "--brv-key-unbound")
            })
          }
        }), [pV, bV, lV]),
        zV = (0, tV.useMemo)((() => function(VV) {
          const XV = [];
          for (const tV of VV) {
            var PV;
            if (!gV(tV)) continue;
            let VV = XV.at(-1);
            (void 0 === VV || tV.atMs - VV.endMs > SV) && (VV = {
              startMs: tV.atMs,
              endMs: tV.atMs,
              counts: new Map
            }, XV.push(VV)), VV.endMs = tV.atMs, VV.counts.set(tV.code, (null !== (PV = VV.counts.get(tV.code)) && void 0 !== PV ? PV : 0) + 1)
          }
          return XV.map((VV => {
            let {
              startMs: XV,
              endMs: PV,
              counts: tV
            } = VV;
            return {
              startMs: XV,
              endMs: PV,
              keys: [...tV].sort(cV)
            }
          }))
        }(pV.keys.filter((VV => bV.contains(VV.atMs))))), [pV.keys, bV]),
        uV = VV => bV.toPosition(VV) / rV * 100,
        vV = VV => uV(VV) / 100 * lV,
        DV = VV => {
          const XV = CV.current.getBoundingClientRect();
          return {
            px: VV - XV.left,
            positionMs: Math.max(0, Math.min(XV.width, VV - XV.left)) / XV.width * rV
          }
        },
        BV = null === OV || 0 === lV ? null : {
          px: OV,
          positionMs: Math.max(0, Math.min(lV, OV)) / lV * rV
        },
        QV = null === BV || null === WV ? null : function(VV, XV) {
          const PV = Math.max(0, Math.min(VV.fps.length - 1, Math.floor(XV / VV.bucketMs))),
            tV = VV.fps[PV];
          return null === tV ? null : Math.round(tV)
        }(WV, BV.positionMs),
        oV = null !== BV && jV.some((VV => BV.px >= vV(VV.startMs) && BV.px < vV(VV.endMs))),
        hV = null === BV ? void 0 : fV.find((VV => {
          var XV;
          return BV.px >= vV(VV.atMs) - nV && BV.px <= vV(null !== (XV = VV.endMs) && void 0 !== XV ? XV : VV.atMs) + nV
        })),
        qV = null === BV ? void 0 : zV.find((VV => BV.px >= vV(VV.startMs) - nV && BV.px <= vV(VV.endMs) + nV));
      return (0, wV.jsxs)("div", {
        ref: CV,
        className: pV.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: VV => {
          VV.currentTarget.setPointerCapture(VV.pointerId);
          const XV = DV(VV.clientX);
          FV(XV.px), KV.current = XV.positionMs
        },
        onPointerMove: VV => {
          const XV = DV(VV.clientX);
          FV(XV.px), null !== KV.current && (KV.current = XV.positionMs)
        },
        onPointerUp: VV => {
          null !== KV.current && (XV.seekToPosition(DV(VV.clientX).positionMs), KV.current = null)
        },
        onPointerCancel: () => {
          KV.current = null, FV(null)
        },
        onPointerLeave: () => {
          FV(null)
        },
        children: [(0, wV.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, wV.jsx)(UV, {
            draw: aV,
            className: "brv-seekbar-canvas"
          }), IV.map((VV => {
            const XV = uV(VV.startMs);
            return (0, wV.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${XV}%`,
                width: uV(VV.endMs) - XV + "%"
              }
            }, VV.startMs)
          })), jV.map((VV => {
            const XV = uV(VV.startMs);
            return (0, wV.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${XV}%`,
                width: uV(VV.endMs) - XV + "%"
              }
            }, VV.startMs)
          })), (0, wV.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== BV && (0, wV.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: BV.px
            }
          })]
        }), pV.inputRecorded && (0, wV.jsx)(UV, {
          draw: iV,
          className: "brv-seekbar-input"
        }), (0, wV.jsx)("div", {
          className: "brv-seekbar-markers",
          children: fV.map(((VV, XV) => {
            var PV;
            const tV = uV(VV.atMs),
              pV = void 0 !== VV.endMs;
            return (0, wV.jsx)("div", {
              className: `brv-marker brv-marker-${VV.kind}${pV?" brv-marker-range":""}`,
              style: {
                left: `${tV}%`,
                width: pV ? uV(null !== (PV = VV.endMs) && void 0 !== PV ? PV : VV.atMs) - tV + "%" : void 0
              }
            }, XV)
          }))
        }), (0, wV.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== BV && (0, wV.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: BV.px
          },
          children: [eV(BV.positionMs), null !== QV && ` \xb7 ${ZV.fps(QV)}`, void 0 !== hV && ` \xb7 ${YV(hV,ZV)}`, oV && ` \xb7 ${ZV.videoGap}`, void 0 !== qV && ` \xb7 ${ZV.unboundKeys((GV=qV.keys,GV.map((VV=>{let[XV,PV]=VV;return PV>1?`${kV(XV)} \xd7${PV}`:kV(XV)})).join(", ")))}`]
        })]
      });
      var GV
    }
    var lV = PV(6021),
      EV = PV(1338),
      OV = PV(5878),
      FV = PV(1593),
      KV = PV(1736),
      rV = PV(1596),
      WV = PV(7986),
      dV = PV(6508),
      aV = PV(6505);
    const iV = [.5, 1, 2, 4, 8, 16];
    var zV = PV(43805);

    function uV(VV) {
      const XV = VV.filter((VV => VV.endMs > VV.startMs)).sort(((VV, XV) => VV.startMs - XV.startMs)),
        PV = [];
      for (const tV of XV) {
        const VV = PV.at(-1);
        void 0 !== VV && tV.startMs <= VV.endMs ? VV.endMs = Math.max(VV.endMs, tV.endMs) : PV.push({
          ...tV
        })
      }
      return PV
    }
    class vV {
      constructor(VV) {
        this.Lw = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.Lw = uV(VV), this.positionStarts = [];
        let XV = 0;
        for (const PV of this.Lw) this.positionStarts.push(XV), XV += PV.endMs - PV.startMs;
        this.durationMs = XV
      }
      get startMs() {
        var VV, XV;
        return null !== (VV = null === (XV = this.Lw[0]) || void 0 === XV ? void 0 : XV.startMs) && void 0 !== VV ? VV : 0
      }
      get endMs() {
        var VV, XV;
        return null !== (VV = null === (XV = this.Lw.at(-1)) || void 0 === XV ? void 0 : XV.endMs) && void 0 !== VV ? VV : 0
      }
      toPosition(VV) {
        for (let XV = 0; XV < this.Lw.length; XV++) {
          const PV = this.Lw[XV];
          if (VV < PV.endMs) return this.positionStarts[XV] + Math.max(0, VV - PV.startMs)
        }
        return this.durationMs
      }
      toTime(VV) {
        const XV = Math.max(0, Math.min(this.durationMs, VV));
        for (let PV = this.Lw.length - 1; PV >= 0; PV--)
          if (XV >= this.positionStarts[PV]) return this.Lw[PV].startMs + (XV - this.positionStarts[PV]);
        return this.startMs
      }
      contains(VV) {
        return this.Lw.some((XV => VV >= XV.startMs && VV < XV.endMs))
      }
      nextPlayableTime(VV) {
        for (const XV of this.Lw) {
          if (VV < XV.startMs) return XV.startMs;
          if (VV < XV.endMs) return VV
        }
        return null
      }
    }

    function DV(VV) {
      return [...VV].sort(((VV, XV) => VV.startMs - XV.startMs))
    }

    function BV(VV, XV) {
      let PV = 1 / 0,
        tV = -1 / 0;
      const pV = VV => {
        PV = Math.min(PV, VV), tV = Math.max(tV, VV)
      };
      for (const fV of [...VV.videoSegments, ...VV.telemetryChunks]) pV(fV.startMs), pV(fV.endMs);
      for (const fV of VV.domEvents) pV(XV.toEpoch(fV.timestamp));
      return PV < tV ? {
        startMs: PV,
        endMs: tV
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class QV {
      constructor(VV, XV) {
        this.wallNowMs = XV, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = VV, this.anchorWallMs = XV()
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
      timeAtWall(VV) {
        return this.playingState ? this.anchorTimeMs + (VV - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(VV) {
        this.anchorTimeMs = VV, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(VV) {
        this.reanchor(), this.speedState = VV
      }
      reanchor() {
        const VV = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(VV), this.anchorWallMs = VV
      }
    }
    const oV = "bloxd-clock";
    class hV {
      constructor(VV) {
        this.samples = void 0, this.samples = [];
        for (const PV of VV) {
          var XV;
          const VV = PV.data;
          PV.type === zV.b.Custom && (null === VV || void 0 === VV ? void 0 : VV.tag) === oV && "number" === typeof(null === (XV = VV.payload) || void 0 === XV ? void 0 : XV.epochMs) && this.samples.push({
            domMs: PV.timestamp,
            offsetMs: VV.payload.epochMs - PV.timestamp
          })
        }
        this.samples.sort(((VV, XV) => VV.domMs - XV.domMs))
      }
      toEpoch(VV) {
        return VV + this.offsetAtDom(VV)
      }
      toDom(VV) {
        return VV - this.offsetAtDom(VV)
      }
      offsetAtDom(VV) {
        var XV, PV;
        let tV = 0,
          pV = this.samples.length - 1;
        for (; tV < pV;) {
          const XV = Math.ceil((tV + pV) / 2);
          this.samples[XV].domMs <= VV ? tV = XV : pV = XV - 1
        }
        return null !== (XV = null === (PV = this.samples[tV]) || void 0 === PV ? void 0 : PV.offsetMs) && void 0 !== XV ? XV : 0
      }
    }
    const qV = new Set([zV.c.MouseMove, zV.c.MouseInteraction, zV.c.Scroll, zV.c.Input, zV.c.TouchMove, zV.c.Drag]),
      GV = "bloxd-active",
      JV = "player_death",
      NV = "error",
      RV = {
        $exception: "error",
        [NV]: "error",
        death: "death",
        [JV]: "death"
      };

    function MV(VV, XV, PV) {
      return function(VV, XV) {
        const PV = [];
        for (const tV of VV) {
          let VV = tV.startMs;
          for (const pV of XV) pV.endMs <= VV || pV.startMs >= tV.endMs || (pV.startMs > VV && PV.push({
            startMs: VV,
            endMs: pV.startMs
          }), VV = Math.max(VV, pV.endMs));
          VV < tV.endMs && PV.push({
            startMs: VV,
            endMs: tV.endMs
          })
        }
        return PV
      }(function(VV) {
        const XV = [];
        for (const PV of VV) {
          const VV = XV.at(-1);
          void 0 !== VV && PV.atMs - VV.endMs <= 5e3 ? VV.endMs = PV.atMs : XV.push({
            startMs: PV.atMs,
            endMs: PV.atMs
          })
        }
        return XV
      }(VV), uV([...XV, ...PV])).filter((VV => VV.endMs - VV.startMs >= 1e3))
    }

    function AV(VV) {
      var XV, PV, tV;
      return VV.type === zV.b.IncrementalSnapshot ? qV.has(null !== (PV = null === (tV = VV.data) || void 0 === tV ? void 0 : tV.source) && void 0 !== PV ? PV : -1) : VV.type === zV.b.Custom && (null === (XV = VV.data) || void 0 === XV ? void 0 : XV.tag) === GV
    }

    function yV(VV, XV) {
      const PV = [];
      for (const IV of VV)
        if (IV.type === zV.b.Custom) {
          var tV;
          const VV = null === (tV = IV.data) || void 0 === tV ? void 0 : tV.tag,
            pV = void 0 === VV ? void 0 : RV[VV];
          void 0 !== pV && PV.push({
            kind: pV,
            atMs: XV.toEpoch(IV.timestamp)
          })
        } else if (IV.type === zV.b.Plugin) {
        var pV, fV;
        const VV = IV.data;
        "rrweb/console@1" !== (null === VV || void 0 === VV ? void 0 : VV.plugin) || "error" !== (null === (pV = VV.payload) || void 0 === pV ? void 0 : pV.level) && "assert" !== (null === (fV = VV.payload) || void 0 === fV ? void 0 : fV.level) || PV.push({
          kind: "error",
          atMs: XV.toEpoch(IV.timestamp)
        })
      }
      return PV
    }
    const xV = 3e6;
    class HV {
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xV;
        this.fetchUrls = VV, this.onUrls = XV, this.wallNowMs = PV, this.refreshableAfterMs = tV, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = PV()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const VV = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        VV > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), VV) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(VV) {
        this.inFlight = !0;
        const XV = this.wallNowMs();
        this.lastRefreshWallMs = XV;
        let PV = !1;
        VV().then((VV => {
          this.destroyed || (this.urlsFetchedAtWallMs = XV, this.onUrls(VV))
        })).catch((VV => {
          console.error("Failed to refresh the replay's URLs.", VV), PV = !0
        })).finally((() => {
          this.inFlight = !1, PV && this.request()
        }))
      }
    }
    class mV {
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xV;
        this.source = VV, this.description = XV, this.wallNowMs = PV, this.refreshableAfterMs = tV, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(VV) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const XV = this.wallNowMs();
        for (const PV of VV) this.entries.set(PV.sequence, {
          urls: PV,
          fetchedAtWallMs: XV
        })
      }
      get(VV) {
        const XV = this.getFresh(VV);
        return null !== XV ? XV : null === this.source || this.unavailable.has(VV) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(VV) {
        return null === this.getFresh(VV) && !this.unavailable.has(VV)
      }
      request(VV) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const XV = VV.filter((VV => this.needs(VV)));
        XV.length > 0 && this.fetch(this.source, XV.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(VV) {
        const XV = this.entries.get(VV);
        return void 0 === XV ? null : null === this.source || this.wallNowMs() - XV.fetchedAtWallMs < this.refreshableAfterMs ? XV.urls : null
      }
      fetch(VV, XV) {
        this.inFlight = !0;
        const PV = this.wallNowMs();
        VV.load(XV).then((VV => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const tV = new Set;
          for (const XV of VV) this.entries.set(XV.sequence, {
            urls: XV,
            fetchedAtWallMs: PV
          }), tV.add(XV.sequence);
          for (const PV of XV) tV.has(PV) || (console.warn(`Replay sequence ${PV} has no ${this.description}.`), this.unavailable.add(PV))
        })).catch((VV => {
          console.error(`Failed to fetch the replay's ${this.description}.`, VV), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class VX {
      constructor(VV, XV, PV, tV) {
        let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          IV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : xV;
        this.load = XV, this.onLoaded = PV, this.onFailed = tV, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = XX([]), this.hidden = [], this.destroyed = !1, this.chunks = [...VV].sort(((VV, XV) => VV.startMs - XV.startMs)).map((VV => ({
          chunk: VV,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new mV(pV, "telemetry URLs", fV, IV), this.urls.reset(tX(VV))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((VV => "loaded" === VV.status)).length
      }
      update(VV, XV, PV) {
        if (null === this.load || this.destroyed) return;
        const tV = XV.toPosition(VV),
          pV = XV.toTime(tV - 1e4),
          fV = XV.toTime(tV + 6e4 * Math.max(1, PV)),
          IV = XV.toTime(tV + 12e4 * Math.max(1, PV)),
          SV = this.chunks.filter((VV => "idle" === VV.status && VV.chunk.endMs >= pV && VV.chunk.startMs <= IV)).sort(((XV, PV) => pX(VV, XV.chunk) - pX(VV, PV.chunk)));
        this.urls.request(SV.flatMap((VV => {
          var XV;
          let {
            chunk: PV
          } = VV;
          return null !== (XV = PV.sequence) && void 0 !== XV ? XV : []
        })));
        for (const gV of SV) {
          if (this.loading >= 3) return;
          const VV = gV.chunk.startMs <= fV ? this.getUrl(gV.chunk) : null;
          null !== VV && this.startLoad(gV, VV, this.load)
        }
      }
      replaceUrls(VV) {
        this.urls.reset(tX(VV));
        for (const XV of this.chunks) {
          const PV = VV.find((VV => VV.startMs === XV.chunk.startMs && VV.endMs === XV.chunk.endMs));
          void 0 !== PV && (XV.chunk = PV, "failed" === XV.status && (XV.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(VV) {
        var XV;
        if (void 0 === VV.sequence) return null !== (XV = VV.url) && void 0 !== XV ? XV : null;
        const PV = this.urls.get(VV.sequence);
        return "string" === typeof PV ? null : PV.url
      }
      startLoad(VV, XV, PV) {
        VV.status = "loading", VV.attempts++, this.loading++, PV(XV).then((XV => {
          this.destroyed || (VV.status = "loaded", VV.telemetry = XV, this.merge(), this.onLoaded())
        })).catch((XV => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${VV.chunk.startMs}-${VV.chunk.endMs}.`, XV), VV.status = VV.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const VV = [];
        let XV = !1;
        for (const tV of this.chunks) {
          const PV = VV.at(-1);
          if (null === tV.telemetry) {
            XV = !1;
            continue
          }
          const pV = PX(tV.telemetry, tV.chunk);
          void 0 !== PV && XV && tV.chunk.startMs <= PV.endMs + 1e3 ? (PV.telemetry.push(pV), PV.endMs = tV.chunk.endMs) : (VV.push({
            telemetry: [pV],
            endMs: tV.chunk.endMs
          }), XV = !0)
        }
        const PV = VV.map((VV => function(VV, XV) {
          const PV = VV.actions.at(-1);
          if (void 0 === PV || 0 === PV.bits) return VV;
          return {
            ...VV,
            actions: [...VV.actions, {
              atMs: XV,
              bits: 0
            }]
          }
        }(XX(VV.telemetry), VV.endMs)));
        this.merged = XX(PV), this.hidden = PV.flatMap(((XV, PV) => function(VV, XV) {
          const PV = [];
          let tV = null;
          for (const {
              atMs: pV,
              event: fV
            }
            of VV.events) "hidden" === fV && null === tV ? tV = pV : "visible" === fV && null !== tV && (PV.push({
            startMs: tV,
            endMs: pV
          }), tV = null);
          return null !== tV && PV.push({
            startMs: tV,
            endMs: XV
          }), uV(PV)
        }(XV, VV[PV].endMs)))
      }
    }

    function XX(VV) {
      return {
        inputRecorded: VV.some((VV => VV.keys.length > 0)),
        frames: VV.flatMap((VV => VV.frames)),
        states: VV.flatMap((VV => VV.states)),
        events: VV.flatMap((VV => VV.events)),
        actions: VV.flatMap((VV => VV.actions)),
        keys: VV.flatMap((VV => VV.keys))
      }
    }

    function PX(VV, XV) {
      const {
        actions: PV
      } = VV;
      return !VV.inputRecorded || PV.length > 0 && PV[0].atMs <= XV.startMs + 1 ? VV : {
        ...VV,
        actions: [{
          atMs: XV.startMs,
          bits: 0
        }, ...PV]
      }
    }

    function tX(VV) {
      return VV.flatMap((VV => {
        let {
          sequence: XV,
          url: PV
        } = VV;
        return void 0 === XV || void 0 === PV ? [] : [{
          sequence: XV,
          url: PV
        }]
      }))
    }

    function pX(VV, XV) {
      return VV < XV.startMs ? XV.startMs - VV : VV > XV.endMs ? 2 * (VV - XV.endMs) : 0
    }
    class fX {
      constructor(VV, XV, PV, tV) {
        this.data = VV, this.domClock = XV, this.timeline = PV, this.options = tV, this.telemetry = void 0, this.activityTimes = void 0, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.activityTimes = function(VV, XV) {
          return VV.filter(AV).map((VV => XV.toEpoch(VV.timestamp)))
        }(VV.domEvents, XV), this.telemetry = new VX(VV.telemetryChunks, tV.loadTelemetryChunk, (() => {
          this.rebuild()
        }), tV.onTelemetryFailed, tV.telemetryUrls), this.rebuild()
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
      update(VV, XV) {
        this.telemetry.update(VV, this.timeline, XV)
      }
      replaceTelemetryUrls(VV) {
        this.telemetry.replaceUrls(VV)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(VV) {
        return this.telemetry.hiddenRanges.some(IX(VV))
      }
      isVideoGapAt(VV) {
        return this.videoGapRanges.some(IX(VV))
      }
      rebuild() {
        const VV = this.telemetry.telemetry,
          XV = this.telemetry.hiddenRanges;
        this.videoGapRanges = MV(VV.frames, this.data.videoSegments, XV), this.inactiveRangeList = function(VV, XV, PV, tV) {
          const pV = [...XV];
          if (VV.length > 0) {
            const XV = [PV.startMs, ...VV, PV.endMs];
            for (let VV = 1; VV < XV.length; VV++) {
              const PV = XV[VV - 1],
                fV = XV[VV] - 1e3;
              fV - PV >= tV && pV.push({
                startMs: PV,
                endMs: fV
              })
            }
          }
          return uV(pV).filter((VV => VV.endMs - VV.startMs >= tV))
        }(this.activityTimes, XV, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(VV) {
          const {
            timeline: XV
          } = VV;
          return [...yV(VV.domEvents, VV.domClock), ...VV.telemetry.events.filter((VV => {
            let {
              event: XV
            } = VV;
            return "contextLost" === XV
          })).map((VV => {
            let {
              atMs: XV
            } = VV;
            return {
              kind: "graphicsCrash",
              atMs: XV
            }
          })), ...VV.hidden.map((VV => ({
            kind: "hidden",
            atMs: VV.startMs,
            endMs: VV.endMs
          }))), ...VV.extraMarkers].filter((VV => VV.atMs >= XV.startMs && VV.atMs <= XV.endMs && (XV.contains(VV.atMs) || XV.contains(VV.atMs - 1)))).sort(((VV, XV) => VV.atMs - XV.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: VV,
          extraMarkers: this.data.markers,
          hidden: XV,
          timeline: this.timeline
        })
      }
    }

    function IX(VV) {
      return XV => VV >= XV.startMs && VV < XV.endMs
    }
    class SX {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (VV, XV, PV) => {
            let {
              replayer: tV
            } = PV;
            this.record(VV), XV && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(tV)
            })))
          }
        }
      }
      settle(VV) {
        const XV = VV.iframe.contentDocument;
        if (null === XV || void 0 === XV || !XV.documentElement.classList.contains("rrweb-paused")) return;
        const PV = VV.getMetaData().startTime + VV.getCurrentTime();
        ! function(VV, XV, PV, tV) {
          for (const pV of VV) {
            const VV = pV.effect,
              fV = PV.get(XV.getId(VV.target)),
              IV = void 0 === fV ? 1 / 0 : tV - fV,
              SV = Math.min(Math.max(IV, Number(pV.currentTime)), Number(VV.getComputedTiming().endTime));
            Number.isFinite(SV) && (pV.currentTime = SV)
          }
        }(XV.getAnimations(), VV.getMirror(), this.addedAt, PV)
      }
      record(VV) {
        if (VV.type === zV.b.FullSnapshot) this.addedAt.clear();
        else if (VV.type === zV.b.IncrementalSnapshot && VV.data.source === zV.c.Mutation) {
          for (const {
              id: XV
            }
            of VV.data.removes) this.addedAt.delete(XV);
          for (const {
              node: XV
            }
            of VV.data.adds) this.addedAt.set(XV.id, VV.timestamp)
        }
      }
    }
    const gX = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      jX = new Set(["srcset", "imagesrcset"]),
      ZX = new Set(["to", "from", "by", "values"]),
      cX = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      bX = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      kX = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      LX = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      TX = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      wX = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      nX = /^data:image\/(?!svg)/i,
      eX = "about:invalid";

    function sX(VV, XV) {
      let {
        hosts: PV
      } = XV, tV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const pV = VV.trim();
      if (/[\\\u0000-\u001f]/.test(pV)) return !1;
      if (!wX.test(pV)) return !0;
      let fV;
      try {
        fV = new URL(pV.startsWith("//") ? `https:${pV}` : pV)
      } catch {
        return !1
      }
      return "data:" === fV.protocol ? tV ? "text/css" !== pV.slice(5).split(/[,;]/)[0].trim().toLowerCase() : nX.test(pV) : "blob:" === fV.protocol || ("http:" === fV.protocol || "https:" === fV.protocol) && PV.some((VV => fV.hostname === VV || fV.hostname.endsWith(`.${VV}`)))
    }

    function YX(VV, XV) {
      return VV.replace(bX, (function(VV) {
        for (var PV = arguments.length, tV = new Array(PV > 1 ? PV - 1 : 0), pV = 1; pV < PV; pV++) tV[pV - 1] = arguments[pV];
        if (sX(tV.slice(0, 7).find((VV => "string" === typeof VV)), XV, !0)) return VV;
        const fV = VV.slice(0, 4).toLowerCase();
        return "url(" === fV ? `url("${eX}")` : "@imp" === fV ? `@import "${eX}"` : `"${eX}"`
      }))
    }

    function UX(VV) {
      return TX.test(VV.replace(bX, '""'))
    }

    function CX(VV) {
      let XV = "between";
      for (let PV = 0; PV < VV.length; PV++) {
        const tV = VV[PV];
        if ("/" === tV && "*" === VV[PV + 1]) {
          if (PV = VV.indexOf("*/", PV + 2), -1 === PV) return "open";
          PV++, XV = "between"
        } else if ('"' === tV || "'" === tV) {
          for (PV++; PV < VV.length && VV[PV] !== tV && !/[\n\r\f]/.test(VV[PV]); PV++) "\\" === VV[PV] && PV++;
          if (PV >= VV.length) return "open";
          XV = "token"
        } else "\\" === tV ? (PV++, XV = "token") : ";" === tV || "{" === tV || "}" === tV ? XV = "between" : /\s/.test(tV) || (XV = "token")
      }
      return XV
    }

    function lX(VV, XV) {
      const PV = YX(VV, XV);
      if (UX(PV) || "open" === CX(PV)) return "";
      if (!PV.includes("\\")) return PV;
      const tV = function(VV) {
        return VV.replace(LX, ((VV, XV, PV) => void 0 !== XV ? String.fromCodePoint(Math.min(parseInt(XV, 16), 1114111)) : null !== PV && void 0 !== PV ? PV : ""))
      }(PV);
      return YX(tV, XV) !== tV || UX(tV) ? "" : PV
    }

    function EX(VV, XV) {
      const PV = kX.test(VV) ? lX(VV, XV) : VV;
      return PV.split("/* rr_split */").every((VV => "between" === CX(VV))) ? PV : ""
    }

    function OX(VV, XV, PV) {
      if ("string" === typeof XV) {
        const tV = VV.toLowerCase();
        if (cX.has(tV)) return null;
        if (jX.has(tV)) return function(VV, XV) {
          return VV.split(",").every((VV => {
            const PV = VV.trim().split(/\s+/)[0];
            return void 0 === PV || "" === PV || sX(PV, XV)
          }))
        }(XV, PV) ? XV : null;
        if (ZX.has(tV)) {
          return XV.split(";").every((VV => sX(VV, PV))) ? OX("", XV, PV) : null
        }
        return gX.has(tV) ? sX(XV, PV) ? XV : null : "_csstext" === tV ? EX(XV, PV) : kX.test(XV) ? lX(XV, PV) : XV
      }
      if (Array.isArray(XV)) return XV.map((VV => OX("", VV, PV)));
      if (null !== XV && "object" === typeof XV) {
        const tV = "style" === VV.toLowerCase(),
          pV = {};
        for (const [VV, IV] of Object.entries(XV)) pV[VV] = OX(tV ? "" : VV, IV, PV);
        const {
          id: fV
        } = pV;
        if ("number" === typeof fV && PV.styleTextIds.has(fV))
          for (const VV of ["textContent", "value"]) {
            const XV = pV[VV];
            "string" === typeof XV && (pV[VV] = EX(XV, PV))
          }
        return pV
      }
      return XV
    }

    function FX(VV, XV) {
      const PV = (VV, tV) => {
        if (null === VV || "object" !== typeof VV) return;
        const pV = VV;
        if (XV(pV, tV), Array.isArray(pV.childNodes))
          for (const XV of pV.childNodes) PV(XV, pV.id)
      };
      for (const tV of VV) {
        const VV = tV.data;
        if (tV.type === zV.b.FullSnapshot) PV(null === VV || void 0 === VV ? void 0 : VV.node, null);
        else if (tV.type === zV.b.IncrementalSnapshot && Array.isArray(null === VV || void 0 === VV ? void 0 : VV.adds))
          for (const XV of VV.adds) PV(null === XV || void 0 === XV ? void 0 : XV.node, null === XV || void 0 === XV ? void 0 : XV.parentId)
      }
    }

    function KX(VV) {
      const XV = new Set,
        PV = [];
      FX(VV, ((VV, tV) => {
        let {
          id: pV,
          tagName: fV
        } = VV;
        "number" === typeof pV && ("string" === typeof fV && "style" === fV.toLowerCase() && XV.add(pV), PV.push({
          id: pV,
          parentId: tV
        }))
      }));
      const tV = new Set;
      for (const {
          id: pV,
          parentId: fV
        }
        of PV) "number" === typeof fV && XV.has(fV) && tV.add(pV);
      return tV
    }
    const rX = {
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
      WX = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      dX = "(min-width: 0px)",
      aX = "(not (min-width: 0px))",
      iX = /@media\b[^{;]*/gi,
      zX = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      uX = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      vX = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function DX(VV) {
      const XV = VV.attributes,
        PV = null === XV || void 0 === XV ? void 0 : XV.rel,
        tV = null === XV || void 0 === XV ? void 0 : XV.href;
      return "link" === VV.tagName && "string" === typeof PV && PV.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof tV ? tV : null
    }

    function BX(VV) {
      const XV = new Map;
      FX(VV, (VV => {
        const PV = DX(VV);
        null !== PV && XV.set(VV.id, PV)
      }));
      const PV = new Map;
      for (const pV of VV) {
        const VV = pV.data;
        if (pV.type === zV.b.IncrementalSnapshot && (null === VV || void 0 === VV ? void 0 : VV.source) === zV.c.Mutation)
          for (const pV of null !== (tV = VV.attributes) && void 0 !== tV ? tV : []) {
            var tV;
            const VV = pV.attributes._cssText,
              fV = XV.get(pV.id);
            "string" !== typeof VV || void 0 === fV || PV.has(fV) || PV.set(fV, VV)
          }
      }
      return PV
    }

    function QX(VV, XV, PV) {
      var tV;
      if ("string" === typeof VV) {
        if (!XV) return VV;
        const tV = function(VV) {
          return VV.replace(uX, "$1-webkit-mask-clip: $3; $2")
        }(VV);
        return null === PV.pointer ? tV : function(VV, XV) {
          return VV.replace(iX, (VV => VV.replace(zX, ((VV, PV, tV) => {
            const pV = PV.toLowerCase(),
              fV = rX[XV][pV];
            if (void 0 === tV) return "none" === fV ? aX : dX;
            const IV = tV.toLowerCase();
            return WX[pV].includes(IV) ? IV === fV ? dX : aX : VV
          }))))
        }(tV, PV.pointer)
      }
      if (Array.isArray(VV)) {
        let XV = !1;
        const tV = VV.map((VV => {
          const tV = QX(VV, !1, PV);
          return XV ||= tV !== VV, tV
        }));
        return XV ? tV : VV
      }
      if (null === VV || "object" !== typeof VV) return VV;
      const pV = function(VV, XV) {
          const PV = VV.attributes,
            tV = DX(VV),
            pV = null !== tV && void 0 === (null === PV || void 0 === PV ? void 0 : PV._cssText) ? XV.sheets.get(tV) : void 0;
          return void 0 === pV ? VV : {
            ...VV,
            attributes: {
              ...PV,
              _cssText: pV
            }
          }
        }(VV, PV),
        {
          id: fV
        } = pV,
        IV = "number" === typeof fV && PV.styleTextIds.has(fV);
      let SV = null;
      for (const [gV, jV] of Object.entries(pV)) {
        const VV = QX(jV, vX.has(gV) || IV && ("textContent" === gV || "value" === gV), PV);
        VV !== jV && (SV ??= {
          ...pV
        }, SV[gV] = VV)
      }
      return null !== (tV = SV) && void 0 !== tV ? tV : pV
    }
    const oX = "brv-styles",
      hX = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      qX = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${hX.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class GX {
      static create(VV, XV, PV, tV, pV, fV, IV, SV) {
        if (!XV.some((VV => VV.type === zV.b.FullSnapshot))) return null;
        const gV = function(VV, XV) {
          const PV = {
            sheets: BX(VV),
            styleTextIds: KX(VV),
            pointer: XV
          };
          return VV.map((VV => {
            if (VV.type !== zV.b.FullSnapshot && VV.type !== zV.b.IncrementalSnapshot) return VV;
            const XV = QX(VV.data, !1, PV);
            return XV === VV.data ? VV : {
              ...VV,
              data: XV
            }
          }))
        }(function(VV, XV) {
          const PV = {
            hosts: XV,
            styleTextIds: KX(VV)
          };
          return VV.map((VV => VV.type === zV.b.Meta ? VV : {
            ...VV,
            data: OX("data", VV.data, PV)
          }))
        }(XV, fV), PV);
        return new GX(VV, gV, tV, pV, IV, SV)
      }
      constructor(VV, XV, PV, tV, pV, fV) {
        var IV, SV, gV, jV;
        this.domClock = PV, this.canvasSelectors = tV, this.videoLayer = pV, this.replayer = void 0, this.pausedAnimations = new SX, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (IV = null === (SV = XV[0]) || void 0 === SV ? void 0 : SV.timestamp) && void 0 !== IV ? IV : 0, this.lastDomMs = null !== (gV = null === (jV = XV.at(-1)) || void 0 === jV ? void 0 : jV.timestamp) && void 0 !== gV ? gV : 0, this.replayer = new zV.e(XV, {
          root: VV,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: hX
        }), this.replayer.on("resize", (VV => {
          const {
            width: XV,
            height: PV
          } = VV;
          fV({
            width: XV,
            height: PV
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(VV, XV) {
        const PV = this.domOffsetAt(VV);
        XV ? this.replayer.play(PV) : this.replayer.pause(PV), this.lastDomCheckMs = performance.now()
      }
      update(VV, XV, PV) {
        PV - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = PV, this.placeVideoOverCanvas()), XV && PV - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = PV, this.checkDrift(VV))
      }
      setSpeed(VV) {
        this.replayer.setConfig({
          speed: VV
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(VV) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(VV)) - this.firstDomMs)
      }
      checkDrift(VV) {
        const XV = this.domOffsetAt(VV);
        XV >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - XV) > 400 && this.replayer.play(XV)
      }
      placeVideoOverCanvas() {
        const VV = this.replayer.iframe.contentDocument,
          XV = null === VV ? null : function(VV, XV) {
            for (const PV of XV) {
              const XV = VV.querySelector(PV);
              if (null !== XV) return XV
            }
            return null
          }(VV, this.canvasSelectors),
          PV = this.videoLayer.element;
        null !== XV ? (PV.previousSibling !== XV && XV.after(PV), PV.style.display = "", PV.style.left = `${XV.offsetLeft}px`, PV.style.top = `${XV.offsetTop}px`, PV.style.width = `${XV.offsetWidth}px`, PV.style.height = `${XV.offsetHeight}px`) : PV.style.display = "none"
      }
    }
    const JX = {
      width: 1280,
      height: 720
    };
    class NX {
      constructor(VV, XV) {
        this.root = VV, this.onViewportChanged = XV, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", VV.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(VV)
      }
      setViewport(VV) {
        var XV;
        null === VV || VV.width <= 0 || VV.height <= 0 || VV.width === (null === (XV = this.viewport) || void 0 === XV ? void 0 : XV.width) && VV.height === this.viewport.height || (this.viewport = VV, this.element.style.width = `${VV.width}px`, this.element.style.height = `${VV.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var VV;
        const XV = null !== (VV = this.viewport) && void 0 !== VV ? VV : JX,
          PV = this.root.getBoundingClientRect(),
          tV = Math.min(PV.width / XV.width, PV.height / XV.height),
          pV = (PV.width - XV.width * tV) / 2,
          fV = (PV.height - XV.height * tV) / 2;
        this.element.style.transform = `translate(${pV}px, ${fV}px) scale(${tV})`
      }
    }
    class RX {
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xV;
        this.urls = void 0, this.urls = new mV(VV, "video URLs", XV, PV)
      }
      reset(VV) {
        this.urls.reset(VV.flatMap((VV => {
          var XV;
          return null !== (XV = function(VV) {
            return "url" in VV ? null === VV.url ? null : {
              sequence: VV.sequence,
              url: VV.url
            } : void 0 === VV.partUrls ? null : {
              sequence: VV.sequence,
              partUrls: VV.partUrls
            }
          }(VV)) && void 0 !== XV ? XV : []
        })))
      }
      get(VV) {
        return this.urls.get(VV)
      }
      update(VV, XV, PV) {
        this.urls.request(function(VV, XV, PV, tV) {
          return VV.filter((VV => VV.endMs > XV && VV.startMs < XV + PV && tV(VV.sequence))).map((VV => VV.sequence))
        }(VV, XV, 12e4 * Math.max(1, PV), (VV => this.urls.needs(VV))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function MX(VV, XV, PV) {
      const tV = [];
      let pV = VV.length,
        fV = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, VV.length)
      }, (() => (async () => {
        for (; fV < pV;) {
          const SV = fV++;
          try {
            tV[SV] = await XV(VV[SV], PV)
          } catch (IV) {
            if (PV.aborted) throw IV;
            console.warn(`Replay video part ${SV} failed to load; playing the parts before it.`, IV), pV = Math.min(pV, SV)
          }
        }
      })()))), tV.slice(0, pV)
    }

    function AX(VV) {
      const XV = [];
      let PV = 0;
      for (const ZV of VV) XV.push(PV), PV += ZV.byteLength;
      let tV = 0;
      const pV = PV => {
          for (; XV[tV] > PV;) tV--;
          for (; tV + 1 < XV.length && XV[tV + 1] <= PV;) tV++;
          return VV[tV][PV - XV[tV]]
        },
        fV = VV => pV(VV) * 2 ** 24 + 65536 * pV(VV + 1) + 256 * pV(VV + 2) + pV(VV + 3);
      let IV = 0,
        SV = !1,
        gV = !1,
        jV = 0;
      for (; IV + 8 <= PV;) {
        const VV = String.fromCharCode(pV(IV + 4), pV(IV + 5), pV(IV + 6), pV(IV + 7));
        let XV = fV(IV);
        if (1 === XV) {
          if (IV + 16 > PV) break;
          XV = fV(IV + 8) * 2 ** 32 + fV(IV + 12)
        } else 0 === XV && (XV = PV - IV);
        if (XV < 8 || IV + XV > PV) break;
        IV += XV, "moov" === VV ? SV = !0 : "moof" === VV ? gV = !0 : "mdat" === VV && gV ? (gV = !1, jV = IV) : !gV && jV > 0 && (jV = IV)
      }
      return SV && jV > 0 ? jV : null
    }
    async function yX(VV, XV) {
      const PV = await fetch(VV, {
        signal: XV
      });
      if (!PV.ok) throw new Error(`HTTP ${PV.status}`);
      return PV.arrayBuffer()
    }
    class xX {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : yX,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = VV, this.yc = XV, this.blobs = new Map
      }
      get(VV, XV) {
        const PV = HX(VV, XV),
          tV = this.blobs.get(PV);
        return void 0 === tV ? null : (this.remember(PV, tV), tV)
      }
      async load(VV, XV, PV) {
        const tV = await MX(XV, this.fetchPart, PV),
          pV = function(VV) {
            const XV = VV.map((VV => new Uint8Array(VV))),
              PV = AX(XV);
            return null === PV ? null : new Blob(function(VV, XV) {
              const PV = [];
              let tV = XV;
              for (const pV of VV) {
                if (tV <= 0) break;
                PV.push(pV.byteLength <= tV ? pV : pV.subarray(0, tV)), tV -= pV.byteLength
              }
              return PV
            }(XV, PV), {
              type: "video/mp4"
            })
          }(tV);
        return null !== pV && tV.length === XV.length && this.remember(HX(VV, XV.length), pV), pV
      }
      remember(VV, XV) {
        this.blobs.delete(VV), this.blobs.set(VV, XV), this.blobs.size > this.yc && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function HX(VV, XV) {
      return `${VV}/${XV}`
    }

    function mX(VV) {
      const XV = function(VV) {
        return VV.map(((XV, PV) => {
          const tV = VV[PV + 1];
          return void 0 === tV ? XV.endMs : Math.min(XV.endMs, tV.startMs)
        }))
      }(VV);
      return VV.map(((VV, PV) => ({
        ...VV,
        endMs: XV[PV]
      }))).filter((VV => VV.endMs > VV.startMs))
    }

    function VP(VV, XV) {
      let PV = 0,
        tV = VV.length - 1;
      for (; PV <= tV;) {
        const pV = PV + tV >> 1,
          fV = VV[pV];
        if (XV < fV.startMs) tV = pV - 1;
        else {
          if (!(XV >= fV.endMs)) return fV;
          PV = pV + 1
        }
      }
      return null
    }

    function XP(VV, XV) {
      return (XV - VV.startMs) / 1e3
    }

    function PP(VV) {
      return Math.max(.4, .1 * VV)
    }

    function tP(VV) {
      return Math.max(.0625, Math.min(16, VV))
    }
    class pP {
      constructor(VV, XV, PV, tV, pV, fV, IV) {
        this.still = XV, this.clock = PV, this.frameDurationS = tV, this.wallNowMs = pV, this.onLoadFailed = IV, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new xX, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = mX(VV), this.segmentUrls = new RX(fV), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(VV) {
        var XV, PV;
        const tV = null !== (XV = null !== (PV = VP(this.segments, VV)) && void 0 !== PV ? PV : this.segments.find((XV => XV.startMs > VV))) && void 0 !== XV ? XV : this.segments.at(-1);
        return void 0 === tV ? null : {
          width: tV.width,
          height: tV.height
        }
      }
      failedAt(VV) {
        const XV = VP(this.segments, VV);
        return null !== XV && this.failed.has(XV.sequence)
      }
      replaceSegments(VV, XV) {
        for (const PV of this.slots.values()) this.release(PV);
        this.slots.clear(), this.failed.clear(), this.segments = mX(VV), this.segmentUrls.reset(this.segments), this.still = XV
      }
      update(VV) {
        var XV, PV;
        this.segmentUrls.update(this.segments, VV, this.clock.speed);
        const tV = VP(this.segments, VV),
          pV = function(VV, XV) {
            const PV = VV.find((VV => VV.startMs > XV));
            return void 0 === PV ? null : PV.startMs - XV <= ("parts" in PV ? 15e3 : 8e3) ? PV : null
          }(this.segments, VV);
        this.evictExcept([tV, pV, null !== (XV = null === (PV = this.shown) || void 0 === PV ? void 0 : PV.segment) && void 0 !== XV ? XV : null]), null !== pV && this.getSlot(pV), this.showStill(null === tV ? function(VV, XV, PV) {
          if (null === XV) return null;
          const tV = VV.at(-1);
          return void 0 === tV ? PV >= XV.atMs - 1e4 ? XV : null : PV >= tV.endMs && Math.abs(XV.atMs - tV.endMs) <= 1e4 ? XV : null
        }(this.segments, this.still, VV) : null);
        const fV = null === tV ? null : this.getSlot(tV);
        if (null !== fV) {
          this.sync(fV, XP(fV.segment, VV)), fV.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !fV.video.seeking && this.show(fV);
          for (const VV of this.slots.values()) VV === fV || VV.video.paused || VV.video.pause()
        } else {
          null === tV && this.show(null);
          for (const VV of this.slots.values()) VV.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: VV,
          sumAbsDriftMs: XV,
          maxAbsDriftMs: PV,
          withinOneFrame: tV,
          seeks: pV
        } = this.stats;
        return {
          frames: VV,
          meanAbsDriftMs: 0 === VV ? 0 : XV / VV,
          maxAbsDriftMs: PV,
          withinOneFrame: 0 === VV ? 1 : tV / VV,
          seeks: pV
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
        for (const VV of this.slots.values()) this.release(VV);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(VV, XV) {
        const {
          video: PV
        } = VV;
        if (PV.seeking) return;
        const {
          playing: tV,
          speed: pV
        } = this.clock, fV = tV && pV < 16, IV = function(VV) {
          let {
            targetS: XV,
            currentS: PV,
            playing: tV,
            speed: pV,
            frameDurationS: fV
          } = VV;
          const IV = PV - XV;
          if (!tV) return Math.abs(IV) > fV / 2 ? {
            kind: "seek",
            mediaTimeS: XV
          } : {
            kind: "none"
          };
          if (Math.abs(IV) > PP(pV)) return {
            kind: "seek",
            mediaTimeS: XV
          };
          if (Math.abs(IV) < fV / 4) return {
            kind: "rate",
            playbackRate: tP(pV)
          };
          const SV = pV - IV / .5;
          return {
            kind: "rate",
            playbackRate: tP(Math.max(.5 * pV, Math.min(1.5 * pV, SV)))
          }
        }({
          targetS: XV,
          currentS: PV.currentTime,
          playing: fV,
          speed: pV,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === IV.kind) {
          const XV = this.seekLatencyS * pV,
            SV = tV ? fV ? Math.min(XV, PP(pV) / 2) : XV : 0;
          VV.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, fV && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), PV.currentTime = Math.max(0, IV.mediaTimeS + SV)
        } else "rate" === IV.kind && Math.abs(PV.playbackRate - IV.playbackRate) > .001 && (PV.playbackRate = IV.playbackRate);
        fV && PV.paused && PV.currentTime < PV.duration ? (PV.playbackRate = tP(pV), PV.play().catch((VV => {
          console.warn("Replay video refused to play.", VV)
        }))) : fV || PV.paused || PV.pause()
      }
      getSlot(VV) {
        const XV = this.slots.get(VV.sequence);
        if (void 0 !== XV) return XV;
        const PV = "parts" in VV ? this.blobs.get(VV.sequence, VV.parts) : null,
          tV = null === PV ? this.segmentUrls.get(VV.sequence) : null;
        if ("pending" === tV) return null;
        if ("failed" === tV) return this.failed.has(VV.sequence) || (console.error(`Replay video segment ${VV.sequence} has no URLs to load.`), this.markFailed(VV)), null;
        const pV = document.createElement("video");
        pV.className = "brv-video", pV.muted = !0, pV.playsInline = !0, pV.preload = "auto", pV.disablePictureInPicture = !0;
        const fV = {
          segment: VV,
          video: pV,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== PV ? this.playBlob(fV, PV) : null !== tV && ("url" in tV ? pV.src = tV.url : this.loadParts(fV, tV.partUrls)), pV.addEventListener("seeked", (() => {
          if (null !== fV.seekStartedWallMs) {
            const VV = (this.wallNowMs() - fV.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, VV), fV.seekStartedWallMs = null
          }
        })), pV.addEventListener("loadeddata", (() => {
          this.slots.get(VV.sequence) === fV && this.failed.delete(VV.sequence)
        })), pV.addEventListener("error", (() => {
          this.slots.get(VV.sequence) === fV && (console.error(`Replay video segment ${VV.sequence} failed to load.`, pV.error), this.markFailed(VV))
        })), this.watchFrames(fV), this.element.appendChild(pV), this.slots.set(VV.sequence, fV), fV
      }
      loadParts(VV, XV) {
        this.blobs.load(VV.segment.sequence, XV, VV.abort.signal).then((XV => {
          if (this.slots.get(VV.segment.sequence) === VV) return null === XV ? (console.error(`Replay video segment ${VV.segment.sequence} has no playable parts.`), void this.markFailed(VV.segment)) : void this.playBlob(VV, XV)
        }), (XV => {
          this.slots.get(VV.segment.sequence) === VV && (console.error(`Replay video segment ${VV.segment.sequence} failed to load.`, XV), this.markFailed(VV.segment))
        }))
      }
      playBlob(VV, XV) {
        VV.objectUrl = URL.createObjectURL(XV), VV.video.src = VV.objectUrl
      }
      markFailed(VV) {
        this.failed.add(VV.sequence), this.onLoadFailed()
      }
      showStill(VV) {
        const XV = null !== VV && VV.url !== this.failedStillUrl ? VV : null;
        null !== XV && this.stillImage.getAttribute("src") !== XV.url && (this.stillImage.src = XV.url);
        const PV = null !== XV && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        PV !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", PV), this.stillShown = PV)
      }
      show(VV) {
        var XV;
        this.shown !== VV && (null === (XV = this.shown) || void 0 === XV || XV.video.classList.remove("brv-video-shown"), null === VV || void 0 === VV || VV.video.classList.add("brv-video-shown"), this.shown = VV)
      }
      evictExcept(VV) {
        for (const [XV, PV] of this.slots) VV.includes(PV.segment) || (this.release(PV), this.slots.delete(XV))
      }
      release(VV) {
        this.shown === VV && (this.shown = null), VV.abort.abort(), VV.video.pause(), VV.video.removeAttribute("src"), VV.video.load(), VV.video.remove(), null !== VV.objectUrl && URL.revokeObjectURL(VV.objectUrl)
      }
      watchFrames(VV) {
        const {
          video: XV
        } = VV;
        if ("function" !== typeof XV.requestVideoFrameCallback) return;
        const PV = (tV, pV) => {
          if (!this.slots.has(VV.segment.sequence)) return;
          const fV = XV.ownerDocument.defaultView,
            IV = null === fV ? 0 : fV.performance.timeOrigin - performance.timeOrigin,
            SV = XP(VV.segment, this.clock.timeAtWall(pV.expectedDisplayTime + IV)),
            gV = this.lastPresented,
            jV = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== gV && gV.slot === VV && jV && this.clock.playing && pV.mediaTime > gV.mediaTimeS) {
            const VV = Math.abs(function(VV, XV, PV) {
              return PV < VV ? 1e3 * (PV - VV) : 1e3 * Math.max(0, PV - XV)
            }(gV.mediaTimeS, pV.mediaTime, gV.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += VV, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, VV), VV <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: VV,
            mediaTimeS: pV.mediaTime,
            clockMediaTimeS: SV
          }, XV.requestVideoFrameCallback(PV)
        };
        XV.requestVideoFrameCallback(PV)
      }
    }
    const fP = 1 / 30,
      IP = ["#noa-canvas", "#noa-container"];
    class SP {
      constructor(VV, XV) {
        var PV, tV, pV, fV, IV, SV, gV, jV;
        let ZV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.rc = () => {
          this.frame = requestAnimationFrame(this.rc);
          const VV = performance.now();
          this.applySkips();
          const XV = this.clock.timeMs();
          this.annotations.update(XV, this.clock.speed), this.videoLayer.update(XV), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(XV)) : this.domLayer.update(XV, this.clock.playing, VV);
          const PV = this.getState();
          (null === this.lastState || function(VV, XV) {
            return Object.keys(VV).some((PV => "positionMs" === PV ? Math.floor(VV.positionMs / 1e3) !== Math.floor(XV.positionMs / 1e3) : VV[PV] !== XV[PV]))
          }(PV, this.lastState)) && this.emitState(PV)
        };
        const cV = () => performance.now();
        this.lowFps = null !== (PV = ZV.lowFps) && void 0 !== PV ? PV : 25;
        const bV = new hV(XV.domEvents);
        this.timeline = new vV(XV.windows.length > 0 ? XV.windows : [BV(XV, bV)]), this.chapters = [...XV.chapters].sort(((VV, XV) => VV.startMs - XV.startMs)), this.annotations = new fX(XV, bV, this.timeline, {
          inactivityThresholdMs: null !== (tV = ZV.inactivityThresholdMs) && void 0 !== tV ? tV : 1e4,
          loadTelemetryChunk: null !== (pV = ZV.loadTelemetryChunk) && void 0 !== pV ? pV : null,
          telemetryUrls: null !== (fV = ZV.telemetryUrls) && void 0 !== fV ? fV : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new HV(null !== (IV = ZV.refreshUrls) && void 0 !== IV ? IV : null, (VV => {
          this.videoLayer.replaceSegments(DV(VV.videoSegments), VV.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(VV.telemetryChunks)
        })), this.clock = new QV(this.timeline.startMs, cV), this.stage = new NX(VV, (() => {
          var VV;
          null === (VV = this.domLayer) || void 0 === VV || VV.invalidateCanvasRect()
        })), this.videoLayer = new pP(DV(XV.videoSegments), XV.still, this.clock, fP, cV, null !== (SV = ZV.segmentUrls) && void 0 !== SV ? SV : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = GX.create(this.stage.element, XV.domEvents, XV.recordedPointer, bV, null !== (gV = ZV.canvasSelectors) && void 0 !== gV ? gV : IP, null !== (jV = ZV.resourceHosts) && void 0 !== jV ? jV : [], this.videoLayer, (VV => {
          this.stage.setViewport(VV)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.rc()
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
      subscribe(VV) {
        return this.listeners.add(VV), VV(this.getState()), () => {
          this.listeners.delete(VV)
        }
      }
      getState() {
        const VV = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(VV),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(VV),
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
      seekToPosition(VV) {
        this.seekToTime(this.timeline.toTime(VV))
      }
      seekBy(VV) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + VV)
      }
      stepFrame(VV) {
        this.clock.pause(), this.seekBy(VV * fP * 1e3)
      }
      setSpeed(VV) {
        var XV;
        this.clock.setSpeed(VV), null === (XV = this.domLayer) || void 0 === XV || XV.setSpeed(VV), this.emit()
      }
      setSkipInactive(VV) {
        this.skipInactive = VV, this.emit()
      }
      goToChapter(VV) {
        const XV = this.clock.timeMs(),
          PV = 1 === VV ? this.chapters.find((VV => VV.startMs > XV + 500)) : this.chapters.findLast((VV => VV.startMs < XV - 2e3));
        void 0 !== PV && this.seekToTime(PV.startMs)
      }
      destroy() {
        var VV;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (VV = this.domLayer) || void 0 === VV || VV.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(VV) {
        return this.annotations.isHiddenAt(VV) ? "tabHidden" : this.videoLayer.failedAt(VV) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(VV) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var VV;
        if (!this.clock.playing) return;
        const XV = this.clock.timeMs(),
          PV = this.timeline.nextPlayableTime(XV);
        if (null === PV) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const tV = this.skipInactive ? this.annotations.inactiveRanges.find((VV => PV >= VV.startMs && PV < VV.endMs - 500)) : void 0,
          pV = null !== (VV = null === tV || void 0 === tV ? void 0 : tV.endMs) && void 0 !== VV ? VV : PV;
        pV !== XV && this.seekToTime(pV)
      }
      seekToTime(VV) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, VV))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var VV;
        null === (VV = this.domLayer) || void 0 === VV || VV.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(VV) {
        this.lastState = VV;
        for (const XV of this.listeners) XV(VV)
      }
    }
    const gP = 2500,
      jP = 5;

    function ZP(VV) {
      let {
        label: XV,
        Zg: PV,
        wide: tV = !1
      } = VV;
      return (0, wV.jsx)("span", {
        className: `brv-key${PV?" brv-key-held":""}${tV?" brv-key-wide":""}`,
        children: XV
      })
    }
    const cP = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function bP(VV) {
      const [XV, PV] = (0, tV.useState)({
        bits: 0,
        presses: []
      });
      return (0, tV.useEffect)((() => {
        let XV = 0,
          tV = "";
        const pV = () => {
          XV = requestAnimationFrame(pV);
          const fV = VV.timeline.toTime(VV.getPositionMs()),
            {
              actions: IV,
              keys: SV
            } = VV.input,
            bV = function(VV, XV) {
              const PV = jV(VV, XV);
              return PV < 0 ? 0 : VV[PV].bits
            }(IV, fV),
            kV = function(VV, XV, PV, tV) {
              const pV = Math.floor(XV / PV) * PV,
                fV = new Map;
              for (let IV = jV(VV, pV + PV); IV >= 0 && VV[IV].atMs >= pV; IV--) {
                const XV = VV[IV];
                if (!XV.down || !XV.inPlay || XV.atMs === pV + PV) continue;
                const tV = {
                    code: XV.code,
                    unbound: gV(XV)
                  },
                  SV = ZV(tV),
                  jV = fV.get(SV);
                void 0 === jV ? fV.set(SV, {
                  key: tV,
                  presses: 1
                }) : jV.presses++
              }
              return [...fV].sort(((VV, XV) => cV([VV[0], VV[1].presses], [XV[0], XV[1].presses]))).slice(0, tV).map((VV => {
                let [, {
                  key: XV
                }] = VV;
                return XV
              }))
            }(SV, fV, gP, jP),
            LV = `${bV};${kV.map((VV=>ZV(VV))).join(",")}`;
          LV !== tV && (tV = LV, PV({
            bits: bV,
            presses: kV
          }))
        };
        return pV(), () => {
          cancelAnimationFrame(XV)
        }
      }), [VV]), XV
    }

    function kP(VV) {
      let {
        controller: XV,
        labels: PV
      } = VV;
      const {
        bits: tV,
        presses: pV
      } = bP(XV), fV = VV => function(VV, XV) {
        return 0 !== (VV & 1 << IV.indexOf(XV))
      }(tV, VV);
      return (0, wV.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, wV.jsx)("div", {
          className: "brv-input-slot",
          children: pV.map((VV => {
            const XV = kV(VV.code);
            return (0, wV.jsx)("span", {
              className: VV.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: VV.unbound ? PV.unboundKey(XV) : XV
            }, ZV(VV))
          }))
        }), (0, wV.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, wV.jsxs)("div", {
            className: "brv-keys",
            children: [(0, wV.jsx)("div", {
              className: "brv-keys-row",
              children: (0, wV.jsx)(ZP, {
                label: "W",
                Zg: fV("forward")
              })
            }), (0, wV.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, wV.jsx)(ZP, {
                label: "A",
                Zg: fV("left")
              }), (0, wV.jsx)(ZP, {
                label: "S",
                Zg: fV("backward")
              }), (0, wV.jsx)(ZP, {
                label: "D",
                Zg: fV("right")
              })]
            }), (0, wV.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, wV.jsx)(ZP, {
                label: "Shift",
                Zg: fV("sprint")
              }), (0, wV.jsx)(ZP, {
                label: "Ctrl",
                Zg: fV("crouch")
              }), (0, wV.jsx)(ZP, {
                label: "Space",
                Zg: fV("jump"),
                wide: !0
              })]
            })]
          }), (0, wV.jsx)("div", {
            className: "brv-mouse",
            children: cP.map((VV => {
              let {
                action: XV,
                className: PV
              } = VV;
              return (0, wV.jsx)("span", {
                className: `${PV}${fV(XV)?" brv-key-held":""}`
              }, XV)
            }))
          })]
        })]
      })
    }
    const LP = {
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
      fps: VV => `${VV} FPS`,
      keys: "Keys",
      unboundKey: VV => `${VV} does nothing here`,
      unboundKeys: VV => `${VV} did nothing`
    };

    function TP(VV) {
      let {
        path: XV
      } = VV;
      return (0, wV.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, wV.jsx)("path", {
          d: XV
        })
      })
    }
    const wP = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function nP(VV) {
      let {
        label: XV,
        onClick: PV,
        children: tV
      } = VV;
      return (0, wV.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: XV,
        "aria-label": XV,
        onClick: PV,
        children: tV
      })
    }

    function eP(VV) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === VV ? document.exitFullscreen() : VV.requestFullscreen()).catch((VV => {
        console.warn("Couldn't toggle fullscreen.", VV)
      }))
    }

    function sP(VV) {
      let {
        data: XV,
        className: PV,
        autoPlay: pV = !1,
        options: fV,
        labels: IV = LP,
        onController: SV
      } = VV;
      const gV = (0, tV.useRef)(null),
        jV = (0, tV.useRef)(null),
        ZV = (0, tV.useRef)(fV);
      ZV.current = fV;
      const cV = (0, tV.useRef)(pV);
      cV.current = pV;
      const bV = (0, tV.useRef)(SV);
      bV.current = SV;
      const [kV, LV] = (0, tV.useState)(null), [TV, nV] = (0, tV.useState)(null), [sV, YV] = (0, tV.useState)(!0), UV = () => {
        YV((VV => !VV))
      };
      (0, tV.useEffect)((() => {
        var VV;
        ! function(VV) {
          if (null !== VV.getElementById(oX)) return;
          const XV = VV.createElement("style");
          XV.id = oX, XV.textContent = qX, VV.head.appendChild(XV)
        }(document);
        const PV = new SP(gV.current, XV, ZV.current),
          tV = PV.subscribe(nV);
        return LV(PV), null === (VV = bV.current) || void 0 === VV || VV.call(bV, PV), cV.current && PV.play(), jV.current.focus({
          preventScroll: !0
        }), () => {
          var VV;
          tV(), PV.destroy(), null === (VV = bV.current) || void 0 === VV || VV.call(bV, null)
        }
      }), [XV]);
      const lV = null !== kV && kV.input.inputRecorded,
        EV = null === kV || null === TV ? void 0 : kV.chapters.findLast((VV => kV.timeline.toPosition(VV.startMs) <= TV.positionMs));
      return (0, wV.jsxs)("div", {
        ref: jV,
        className: void 0 === PV ? "brv-player" : `brv-player ${PV}`,
        tabIndex: 0,
        onKeyDown: VV => {
          if (VV.target instanceof HTMLSelectElement) return;
          if (" " === VV.key && VV.target !== VV.currentTarget && VV.target instanceof HTMLButtonElement) return;
          const XV = function(VV) {
            let {
              key: XV,
              shiftKey: PV,
              ctrlKey: tV,
              metaKey: pV,
              altKey: fV
            } = VV;
            if (tV || pV || fV) return null;
            const IV = Number(XV) - 1;
            if (/^[1-9]$/.test(XV) && IV < iV.length) return {
              type: "setSpeed",
              speed: iV[IV]
            };
            switch (XV.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: PV ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: PV ? 1e3 : 5e3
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
                  type: "chapter", direction: PV ? -1 : 1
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
          }(VV);
          null !== XV && null !== kV && null !== TV && (VV.preventDefault(), function(VV, XV, PV, tV) {
            switch (XV.type) {
              case "togglePlay":
                VV.togglePlay();
                break;
              case "seekBy":
                VV.seekBy(XV.deltaMs);
                break;
              case "stepFrame":
                VV.stepFrame(XV.direction);
                break;
              case "setSpeed":
                VV.setSpeed(XV.speed);
                break;
              case "chapter":
                VV.goToChapter(XV.direction);
                break;
              case "toggleSkipInactive":
                VV.setSkipInactive(!PV.skipInactive);
                break;
              case "toggleFullscreen":
                eP(tV.root);
                break;
              case "toggleKeys":
                tV.toggleKeys()
            }
          }(kV, XV, TV, {
            root: VV.currentTarget,
            toggleKeys: UV
          }))
        },
        children: [(0, wV.jsxs)("div", {
          ref: gV,
          className: "brv-viewport",
          onClick: () => {
            null === kV || void 0 === kV || kV.togglePlay()
          },
          children: [null !== TV && null !== TV.notice && (0, wV.jsx)("div", {
            className: "brv-overlay",
            children: IV[TV.notice]
          }), null !== kV && sV && lV && (0, wV.jsx)(kP, {
            controller: kV,
            labels: IV
          })]
        }), null !== kV && null !== TV && (0, wV.jsxs)(wV.Fragment, {
          children: [(0, wV.jsx)(CV, {
            controller: kV,
            frames: kV.frames,
            input: kV.input,
            markers: kV.markers,
            inactiveRanges: kV.inactiveRanges,
            videoGaps: kV.videoGaps,
            labels: IV
          }), kV.chapters.length > 1 && (0, wV.jsx)("div", {
            className: "brv-chapters",
            children: kV.chapters.map((VV => (0, wV.jsxs)("button", {
              type: "button",
              className: VV === EV ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                kV.seekToPosition(kV.timeline.toPosition(VV.startMs))
              },
              children: [VV.label, " \xb7 ", eV(VV.endMs - VV.startMs)]
            }, VV.startMs)))
          }), (0, wV.jsxs)("div", {
            className: "brv-controls",
            children: [(0, wV.jsx)(nP, {
              label: TV.playing ? IV.pause : IV.play,
              onClick: () => {
                kV.togglePlay()
              },
              children: (0, wV.jsx)(TP, {
                path: TV.playing ? wP.pause : wP.play
              })
            }), (0, wV.jsxs)("span", {
              className: "brv-time",
              children: [eV(TV.positionMs), " / ", eV(TV.durationMs)]
            }), (0, wV.jsx)("select", {
              className: "brv-speed",
              value: TV.speed,
              title: `${IV.speed} (1-${iV.length})`,
              "aria-label": IV.speed,
              onChange: VV => {
                kV.setSpeed(Number(VV.target.value))
              },
              children: iV.map((VV => (0, wV.jsxs)("option", {
                value: VV,
                children: [VV, "x"]
              }, VV)))
            }), (0, wV.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": TV.skipInactive,
              title: `${IV.skipInactive} (S)`,
              onClick: () => {
                kV.setSkipInactive(!TV.skipInactive)
              },
              children: [(0, wV.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), IV.skipInactive]
            }), lV && (0, wV.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": sV,
              title: `${IV.keys} (I)`,
              onClick: UV,
              children: [(0, wV.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), IV.keys]
            }), document.fullscreenEnabled && (0, wV.jsx)(nP, {
              label: IV.fullscreen,
              onClick: () => {
                eP(jV.current)
              },
              children: (0, wV.jsx)(TP, {
                path: wP.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var YP = PV(6497);
    const UP = ["bloxd.io", window.location.hostname];

    function CP(VV) {
      let {
        gameAnalyticsId: XV,
        recordingId: PV,
        userContext: pV,
        autoPlay: fV
      } = VV;
      const {
        t: IV
      } = (0, EV.F)(), [SV, gV] = (0, tV.useState)({
        status: "loading"
      }), [jV, ZV] = (0, tV.useState)(0), cV = (0, tV.useMemo)((() => function(VV) {
        return {
          play: VV("studio:replayPlay"),
          pause: VV("studio:replayPause"),
          speed: VV("studio:replaySpeed"),
          skipInactive: VV("studio:replaySkipIdle"),
          fullscreen: VV("studio:replayFullscreen"),
          tabHidden: VV("studio:replayTabHidden"),
          videoFailed: VV("studio:replayVideoFailed"),
          nothingToShow: VV("studio:replayNothingToShow"),
          videoGap: VV("studio:replayVideoGap"),
          error: VV("general:error"),
          graphicsCrash: VV("studio:replayMarkerGraphicsCrash"),
          death: VV("studio:replayMarkerDeath"),
          fps: XV => VV("studio:replayFps", {
            fps: XV
          }),
          keys: VV("studio:replayKeys"),
          unboundKey: XV => VV("studio:replayUnboundKey", {
            key: XV
          }),
          unboundKeys: XV => VV("studio:replayUnboundKeys", {
            keys: XV
          })
        }
      }(IV)), [IV]), bV = (0, tV.useMemo)((() => ({
        resourceHosts: UP,
        loadTelemetryChunk: WV.z,
        refreshUrls: async () => (0, WV.s)(await YP.d.getReplay(pV, XV, PV)),
        segmentUrls: {
          load: async VV => (await YP.d.getReplaySegmentUrls(pV, XV, PV, VV, [])).videoSegments,
          maxSequences: aV.e
        },
        telemetryUrls: {
          load: async VV => (await YP.d.getReplaySegmentUrls(pV, XV, PV, [], VV)).telemetrySegments,
          maxSequences: aV.g
        }
      })), [XV, PV]);
      return (0, tV.useEffect)((() => {
        let VV = !1;
        return gV({
          status: "loading"
        }), (0, WV.B)({
          getReplay: () => YP.d.getReplay(pV, XV, PV),
          loadDomEvents: WV.y,
          onPreparing: () => {
            gV({
              status: "preparing"
            })
          },
          wait: VV => new Promise((XV => {
            setTimeout(XV, VV)
          })),
          isCancelled: () => VV
        }).then((XV => {
          if (!VV && null !== XV) {
            const VV = (0, WV.w)(XV.replay, XV.domEvents, (VV => IV("studio:replayVisit", {
              number: VV
            })));
            gV({
              status: "loaded",
              value: VV
            })
          }
        })).catch((XV => {
          console.error("Failed to load studio replay", XV), VV || gV({
            status: "error",
            message: (0, WV.o)(XV, IV("studio:replayLoadFailed"))
          })
        })), () => {
          VV = !0
        }
      }), [XV, PV, jV]), "loading" === SV.status ? (0, wV.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, wV.jsx)(FV.d, {})
      }) : "preparing" === SV.status ? (0, wV.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, wV.jsx)(FV.d, {}), IV("studio:replayPreparing")]
      }) : "error" === SV.status ? (0, wV.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [SV.message, (0, wV.jsx)(KV.N, {
          onClick: () => {
            ZV((VV => VV + 1))
          },
          children: IV("general:tryAgain")
        })]
      }) : (0, wV.jsx)(sP, {
        className: "StudioReplayPlayer",
        data: SV.value,
        labels: cV,
        options: bV,
        autoPlay: fV || jV > 0
      })
    }

    function lP(VV) {
      let {
        onPlay: XV
      } = VV;
      const {
        t: PV
      } = (0, EV.F)();
      return (0, wV.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": PV("general:play"),
        onClick: XV,
        children: (0, wV.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, wV.jsx)(rV.e, {
            name: "play"
          })
        })
      })
    }
    const EP = WV.P.replay,
      OP = WV.P.filters,
      FP = WV.P.endedAt,
      KP = {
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
      rP = {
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

    function WP(VV) {
      let {
        item: XV,
        selected: PV,
        onSelect: tV
      } = VV;
      const {
        t: pV
      } = (0, EV.F)(), IV = (0, WV.p)(XV);
      return (0, wV.jsxs)("button", {
        type: "button",
        className: fV()("StudioReplayListItem", {
          StudioReplayListItemSelected: PV
        }),
        onClick: tV,
        children: [(0, wV.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, wV.jsx)("span", {
            children: (0, WV.n)(XV.startedAtMs)
          }), (0, wV.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: eV(XV.inGameDurationMs)
          })]
        }), IV.length > 0 && (0, wV.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: IV.map((VV => (0, wV.jsx)("span", {
            className: fV()("StudioReplayTag", `StudioReplayTag-${VV}`),
            children: pV(rP[VV])
          }, VV)))
        })]
      })
    }

    function dP(VV) {
      let {
        gameAnalyticsId: XV,
        userContext: PV,
        availability: tV
      } = VV;
      const {
        t: pV
      } = (0, EV.F)();
      return "on" === tV ? (0, wV.jsx)(aP, {
        gameAnalyticsId: XV,
        userContext: PV
      }) : "failed" === tV ? (0, wV.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, wV.jsx)(rV.e, {
          name: "face-dizzy"
        }), pV("studio:replaysStartFailed"), (0, wV.jsx)(KV.N, {
          onClick: () => {
            lV.c.startNow()
          },
          children: pV("general:tryAgain")
        })]
      }) : (0, wV.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, wV.jsx)(FV.d, {})
      })
    }

    function aP(VV) {
      var XV, PV;
      let {
        gameAnalyticsId: pV,
        userContext: IV
      } = VV;
      const {
        t: SV
      } = (0, EV.F)(), gV = function(VV, XV) {
        const {
          t: PV
        } = (0, EV.F)(), [pV, fV] = (0, tV.useState)({
          status: "loading"
        });
        return (0, tV.useEffect)((() => {
          let tV = !1;
          return fV({
            status: "loading"
          }), YP.d.listReplays(XV, VV).then((VV => {
            tV || fV({
              status: "loaded",
              value: VV
            })
          })).catch((VV => {
            console.error("Failed to list studio replays", VV), tV || fV({
              status: "error",
              message: (0, WV.o)(VV, PV("studio:replaysLoadFailed"))
            })
          })), () => {
            tV = !0
          }
        }), [VV]), pV
      }(pV, IV), [jV, ZV] = (0, OV.j)(), cV = (0, WV.J)(jV.get(OP)), bV = (0, WV.G)(jV.get(FP)), kV = jV.get(EP), LV = "loaded" === gV.status ? (0, WV.d)(gV.value.recordings, cV, bV) : [], TV = "loaded" === gV.status ? (0, WV.S)(gV.value.recordings, LV, kV) : [], nV = null !== (XV = null !== kV && void 0 !== kV ? kV : null === (PV = TV[0]) || void 0 === PV ? void 0 : PV.recordingId) && void 0 !== XV ? XV : null, [eV, sV] = (0, tV.useState)(kV), [YV, UV] = (0, tV.useState)(!1), CV = (0, tV.useRef)(null), lV = (0, tV.useRef)(null !== kV), aV = (0, tV.useRef)(null);

      function iV(VV) {
        VV === eV && VV === nV || (aV.current = null, lV.current = !0, UV(!0), sV(VV), ZV((XV => {
          (0, OV.f)(XV, EP, VV)
        }), {
          push: !0
        }))
      }

      function zV(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        nV !== eV && (aV.current = nV), ZV((PV => {
          (0, OV.f)(PV, EP, nV), (0, OV.f)(PV, OP, (0, WV.j)(VV)), XV && (0, OV.f)(PV, FP, null)
        }))
      }
      if ((0, tV.useEffect)((() => {
          null !== kV && kV !== aV.current && sV(kV)
        }), [kV]), (0, tV.useEffect)((() => {
          lV.current && null !== CV.current && (lV.current = !1, CV.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [eV, gV.status]), "loading" === gV.status) return (0, wV.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, wV.jsx)(FV.d, {})
      });
      if ("error" === gV.status) return (0, wV.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, wV.jsx)(rV.e, {
          name: "face-dizzy"
        }), gV.message]
      });
      const {
        recordings: uV,
        dailyQuota: vV
      } = gV.value;
      if (0 === uV.length) return (0, wV.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, wV.jsx)(rV.e, {
          name: "video"
        }), SV(0 === vV ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const DV = WV.M.filter((VV => uV.some((XV => (0, WV.C)(XV, VV))))),
        BV = nV !== eV;
      return (0, wV.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, wV.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== bV && (0, wV.jsxs)(KV.N, {
            active: !0,
            onClick: () => {
              zV(cV, !0)
            },
            children: [SV("studio:replaysFilterEndedAt", {
              minutes: (0, dV.w)(bV.minute, bV.orLonger ? bV.minute : 1 / 0)
            }), (0, wV.jsx)(rV.e, {
              name: "xmark"
            })]
          }), DV.map((VV => (0, wV.jsx)(KV.N, {
            active: cV.includes(VV),
            onClick: () => {
              ! function(VV) {
                zV(cV.includes(VV) ? cV.filter((XV => XV !== VV)) : [...cV, VV])
              }(VV)
            },
            children: SV(KP[VV])
          }, VV))), vV > 0 && (0, wV.jsx)("span", {
            className: "StudioReplaysQuota",
            children: SV("studio:replaysQuota", {
              count: vV
            })
          })]
        }), (0, wV.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, wV.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === LV.length && (0, wV.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [SV("studio:replaysNoMatch"), (0, wV.jsx)(KV.N, {
                onClick: () => {
                  zV([], !0)
                },
                children: SV("studio:replaysClearFilters")
              })]
            }), TV.map((VV => (0, wV.jsx)(WP, {
              item: VV,
              selected: VV.recordingId === nV,
              onSelect: () => {
                iV(VV.recordingId)
              }
            }, VV.recordingId)))]
          }), null !== nV && (0, wV.jsxs)("div", {
            ref: CV,
            className: fV()("StudioReplayViewer", {
              StudioReplayViewerWaiting: BV
            }),
            children: [!BV && (0, wV.jsx)(CP, {
              gameAnalyticsId: pV,
              recordingId: nV,
              userContext: IV,
              autoPlay: YV
            }, nV), BV && (0, wV.jsx)(lP, {
              onPlay: () => {
                iV(nV)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);