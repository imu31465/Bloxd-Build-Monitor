export const id = 301;
export const ids = [301];
export const modules = {
  42461: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      default: () => MC
    });
    var fX = CX(58),
      aX = CX(1189),
      nX = CX.n(aX);
    const AX = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      oX = 3e3;

    function iX(XX) {
      return XX.down && XX.inPlay && !XX.bound
    }

    function LX(XX, RX) {
      let CX = 0,
        fX = XX.length;
      for (; CX < fX;) {
        const aX = CX + fX >> 1;
        XX[aX].atMs <= RX ? CX = aX + 1 : fX = aX
      }
      return CX - 1
    }

    function cX(XX) {
      let {
        code: RX,
        unbound: CX
      } = XX;
      return `${RX}:${CX}`
    }

    function dX(XX, RX) {
      return RX[1] - XX[1] || (XX[0] < RX[0] ? -1 : 1)
    }
    const hX = {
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

    function PX(XX) {
      var RX;
      const CX = hX[XX];
      if (void 0 !== CX) return CX;
      const fX = null !== (RX = /^(?:Key|Digit)(.)$/.exec(XX)) && void 0 !== RX ? RX : /^Numpad(.+)$/.exec(XX);
      return null !== fX ? XX.startsWith("Numpad") ? `Num ${fX[1]}` : fX[1] : XX
    }
    const GX = 250,
      NX = 60;
    var eX = CX(1373);
    const bX = 6;

    function QX(XX) {
      const RX = Math.max(0, Math.floor(XX / 1e3)),
        CX = Math.floor(RX / 3600),
        fX = Math.floor(RX % 3600 / 60),
        aX = String(RX % 60).padStart(2, "0");
      return CX > 0 ? `${CX}:${String(fX).padStart(2,"0")}:${aX}` : `${fX}:${aX}`
    }

    function TX(XX, RX) {
      return getComputedStyle(XX).getPropertyValue(RX).trim()
    }

    function uX(XX, RX) {
      switch (XX.kind) {
        case "note":
          return XX.label;
        case "hidden":
          return RX.tabHidden;
        default:
          return RX[XX.kind]
      }
    }

    function jX(XX) {
      let {
        draw: RX,
        className: CX
      } = XX;
      const aX = (0, fX.useRef)(null);
      return (0, fX.useEffect)((() => {
        const XX = aX.current,
          CX = XX.getContext("2d");
        if (null === RX || null === CX) return;
        const {
          clientWidth: fX,
          clientHeight: nX
        } = XX, AX = window.devicePixelRatio;
        XX.width = Math.round(fX * AX), XX.height = Math.round(nX * AX), CX.setTransform(AX, 0, 0, AX, 0, 0), RX(CX, fX, nX, XX)
      }), [RX]), (0, eX.jsx)("canvas", {
        ref: aX,
        className: CX
      })
    }

    function SX(XX) {
      let {
        controller: RX,
        frames: CX,
        input: aX,
        markers: nX,
        inactiveRanges: AX,
        videoGaps: LX,
        labels: cX
      } = XX;
      const {
        timeline: hX
      } = RX, SX = (0, fX.useRef)(null), [zX, WX] = (0, fX.useState)(0), [ZX, JX] = (0, fX.useState)(null), pX = (0, fX.useRef)(null), BX = Math.max(1, hX.durationMs);
      ! function(XX, RX, CX) {
        (0, fX.useEffect)((() => {
          let fX = 0,
            aX = NaN;
          const nX = () => {
            var AX;
            fX = requestAnimationFrame(nX);
            const oX = (null !== (AX = RX.current) && void 0 !== AX ? AX : XX.getPositionMs()) / Math.max(1, XX.timeline.durationMs) * 100;
            oX !== aX && (aX = oX, CX.current.style.setProperty("--brv-position", `${oX}%`))
          };
          return nX(), () => {
            cancelAnimationFrame(fX)
          }
        }), [XX])
      }(RX, pX, SX), (0, fX.useEffect)((() => {
        const XX = SX.current,
          RX = new ResizeObserver((() => {
            WX(XX.clientWidth)
          }));
        return RX.observe(XX), () => {
          RX.disconnect()
        }
      }), []);
      const VX = (0, fX.useMemo)((() => 0 === zX ? null : function(XX, RX, CX) {
          const fX = Math.max(1, Math.min(CX, Math.floor(RX.durationMs / GX))),
            aX = RX.durationMs / fX,
            nX = new Array(fX).fill(0);
          for (const AX of XX) RX.contains(AX.atMs) && nX[Math.min(fX - 1, Math.floor(RX.toPosition(AX.atMs) / aX))]++;
          return {
            bucketMs: aX,
            fps: nX.map((XX => 0 === XX ? null : 1e3 * XX / aX))
          }
        }(CX, hX, Math.round(zX))), [CX, hX, zX]),
        MX = RX.lowFps,
        UX = (0, fX.useMemo)((() => null === VX ? null : (XX, RX, CX, fX) => {
          ! function(XX, RX, CX, fX, aX, nX) {
            XX.clearRect(0, 0, CX, fX);
            const AX = CX / RX.fps.length;
            RX.fps.forEach(((RX, CX) => {
              if (null === RX) return;
              const oX = Math.max(1, Math.min(RX, NX) / NX * fX);
              XX.fillStyle = RX < aX ? nX.lowFps : nX.fps, XX.fillRect(CX * AX, fX - oX, Math.max(1, AX), oX)
            }))
          }(XX, VX, RX, CX, MX, {
            fps: TX(fX, "--brv-fps"),
            lowFps: TX(fX, "--brv-low-fps")
          })
        }), [VX, MX]),
        FX = (0, fX.useMemo)((() => {
          if (0 === zX || !aX.inputRecorded) return null;
          const XX = function(XX, RX, CX) {
            const fX = Math.max(1, RX.durationMs) / CX,
              aX = new Array(CX).fill(0),
              nX = new Array(CX).fill(0);
            for (const AX of XX) {
              if (!AX.down || !RX.contains(AX.atMs)) continue;
              const XX = Math.min(CX - 1, Math.floor(RX.toPosition(AX.atMs) / fX));
              aX[XX]++, iX(AX) && nX[XX]++
            }
            return {
              presses: aX,
              unbound: nX
            }
          }(aX.keys, hX, Math.max(1, Math.round(zX)));
          return (RX, CX, fX, aX) => {
            ! function(XX, RX, CX, fX, aX) {
              XX.clearRect(0, 0, CX, fX);
              const nX = CX / RX.presses.length;
              RX.presses.forEach(((CX, AX) => {
                if (0 === CX) return;
                const oX = RX.unbound[AX] > 0;
                XX.globalAlpha = oX ? 1 : Math.min(1, .35 + .15 * CX), XX.fillStyle = oX ? aX.unbound : aX.presses, XX.fillRect(AX * nX, 0, Math.max(oX ? 2 : 1, nX), fX)
              })), XX.globalAlpha = 1
            }(RX, XX, CX, fX, {
              presses: TX(aX, "--brv-key-press"),
              unbound: TX(aX, "--brv-key-unbound")
            })
          }
        }), [aX, hX, zX]),
        xX = (0, fX.useMemo)((() => function(XX) {
          const RX = [];
          for (const fX of XX) {
            var CX;
            if (!iX(fX)) continue;
            let XX = RX.at(-1);
            (void 0 === XX || fX.atMs - XX.endMs > oX) && (XX = {
              startMs: fX.atMs,
              endMs: fX.atMs,
              counts: new Map
            }, RX.push(XX)), XX.endMs = fX.atMs, XX.counts.set(fX.code, (null !== (CX = XX.counts.get(fX.code)) && void 0 !== CX ? CX : 0) + 1)
          }
          return RX.map((XX => {
            let {
              startMs: RX,
              endMs: CX,
              counts: fX
            } = XX;
            return {
              startMs: RX,
              endMs: CX,
              keys: [...fX].sort(dX)
            }
          }))
        }(aX.keys.filter((XX => hX.contains(XX.atMs))))), [aX.keys, hX]),
        yX = XX => hX.toPosition(XX) / BX * 100,
        kX = XX => yX(XX) / 100 * zX,
        mX = XX => {
          const RX = SX.current.getBoundingClientRect();
          return {
            px: XX - RX.left,
            positionMs: Math.max(0, Math.min(RX.width, XX - RX.left)) / RX.width * BX
          }
        },
        vX = null === ZX || 0 === zX ? null : {
          px: ZX,
          positionMs: Math.max(0, Math.min(zX, ZX)) / zX * BX
        },
        KX = null === vX || null === VX ? null : function(XX, RX) {
          const CX = Math.max(0, Math.min(XX.fps.length - 1, Math.floor(RX / XX.bucketMs))),
            fX = XX.fps[CX];
          return null === fX ? null : Math.round(fX)
        }(VX, vX.positionMs),
        qX = null !== vX && LX.some((XX => vX.px >= kX(XX.startMs) && vX.px < kX(XX.endMs))),
        lX = null === vX ? void 0 : nX.find((XX => {
          var RX;
          return vX.px >= kX(XX.atMs) - bX && vX.px <= kX(null !== (RX = XX.endMs) && void 0 !== RX ? RX : XX.atMs) + bX
        })),
        YX = null === vX ? void 0 : xX.find((XX => vX.px >= kX(XX.startMs) - bX && vX.px <= kX(XX.endMs) + bX));
      return (0, eX.jsxs)("div", {
        ref: SX,
        className: aX.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: XX => {
          XX.currentTarget.setPointerCapture(XX.pointerId);
          const RX = mX(XX.clientX);
          JX(RX.px), pX.current = RX.positionMs
        },
        onPointerMove: XX => {
          const RX = mX(XX.clientX);
          JX(RX.px), null !== pX.current && (pX.current = RX.positionMs)
        },
        onPointerUp: XX => {
          null !== pX.current && (RX.seekToPosition(mX(XX.clientX).positionMs), pX.current = null)
        },
        onPointerCancel: () => {
          pX.current = null, JX(null)
        },
        onPointerLeave: () => {
          JX(null)
        },
        children: [(0, eX.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, eX.jsx)(jX, {
            draw: UX,
            className: "brv-seekbar-canvas"
          }), AX.map((XX => {
            const RX = yX(XX.startMs);
            return (0, eX.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${RX}%`,
                width: yX(XX.endMs) - RX + "%"
              }
            }, XX.startMs)
          })), LX.map((XX => {
            const RX = yX(XX.startMs);
            return (0, eX.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${RX}%`,
                width: yX(XX.endMs) - RX + "%"
              }
            }, XX.startMs)
          })), (0, eX.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== vX && (0, eX.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: vX.px
            }
          })]
        }), aX.inputRecorded && (0, eX.jsx)(jX, {
          draw: FX,
          className: "brv-seekbar-input"
        }), (0, eX.jsx)("div", {
          className: "brv-seekbar-markers",
          children: nX.map(((XX, RX) => {
            var CX;
            const fX = yX(XX.atMs),
              aX = void 0 !== XX.endMs;
            return (0, eX.jsx)("div", {
              className: `brv-marker brv-marker-${XX.kind}${aX?" brv-marker-range":""}`,
              style: {
                left: `${fX}%`,
                width: aX ? yX(null !== (CX = XX.endMs) && void 0 !== CX ? CX : XX.atMs) - fX + "%" : void 0
              }
            }, RX)
          }))
        }), (0, eX.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== vX && (0, eX.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: vX.px
          },
          children: [QX(vX.positionMs), null !== KX && ` \xb7 ${cX.fps(KX)}`, void 0 !== lX && ` \xb7 ${uX(lX,cX)}`, qX && ` \xb7 ${cX.videoGap}`, void 0 !== YX && ` \xb7 ${cX.unboundKeys((DX=YX.keys,DX.map((XX=>{let[RX,CX]=XX;return CX>1?`${PX(RX)} \xd7${CX}`:PX(RX)})).join(", ")))}`]
        })]
      });
      var DX
    }
    var zX = CX(5379),
      WX = CX(1275),
      ZX = CX(5251),
      JX = CX(1479),
      pX = CX(1590),
      BX = CX(1482),
      VX = CX(7446),
      MX = CX(5970),
      UX = CX(5964);
    const FX = [.5, 1, 2, 4, 8, 16];
    var xX = CX(42465);

    function yX(XX) {
      const RX = XX.filter((XX => XX.endMs > XX.startMs)).sort(((XX, RX) => XX.startMs - RX.startMs)),
        CX = [];
      for (const fX of RX) {
        const XX = CX.at(-1);
        void 0 !== XX && fX.startMs <= XX.endMs ? XX.endMs = Math.max(XX.endMs, fX.endMs) : CX.push({
          ...fX
        })
      }
      return CX
    }
    class kX {
      constructor(XX) {
        this.Je = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.Je = yX(XX), this.positionStarts = [];
        let RX = 0;
        for (const CX of this.Je) this.positionStarts.push(RX), RX += CX.endMs - CX.startMs;
        this.durationMs = RX
      }
      get startMs() {
        var XX, RX;
        return null !== (XX = null === (RX = this.Je[0]) || void 0 === RX ? void 0 : RX.startMs) && void 0 !== XX ? XX : 0
      }
      get endMs() {
        var XX, RX;
        return null !== (XX = null === (RX = this.Je.at(-1)) || void 0 === RX ? void 0 : RX.endMs) && void 0 !== XX ? XX : 0
      }
      toPosition(XX) {
        for (let RX = 0; RX < this.Je.length; RX++) {
          const CX = this.Je[RX];
          if (XX < CX.endMs) return this.positionStarts[RX] + Math.max(0, XX - CX.startMs)
        }
        return this.durationMs
      }
      toTime(XX) {
        const RX = Math.max(0, Math.min(this.durationMs, XX));
        for (let CX = this.Je.length - 1; CX >= 0; CX--)
          if (RX >= this.positionStarts[CX]) return this.Je[CX].startMs + (RX - this.positionStarts[CX]);
        return this.startMs
      }
      contains(XX) {
        return this.Je.some((RX => XX >= RX.startMs && XX < RX.endMs))
      }
      nextPlayableTime(XX) {
        for (const RX of this.Je) {
          if (XX < RX.startMs) return RX.startMs;
          if (XX < RX.endMs) return XX
        }
        return null
      }
    }

    function mX(XX) {
      return [...XX].sort(((XX, RX) => XX.startMs - RX.startMs))
    }

    function vX(XX, RX) {
      let CX = 1 / 0,
        fX = -1 / 0;
      const aX = XX => {
        CX = Math.min(CX, XX), fX = Math.max(fX, XX)
      };
      for (const nX of [...XX.videoSegments, ...XX.telemetryChunks]) aX(nX.startMs), aX(nX.endMs);
      for (const nX of XX.domEvents) aX(RX.toEpoch(nX.timestamp));
      return CX < fX ? {
        startMs: CX,
        endMs: fX
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class KX {
      constructor(XX, RX) {
        this.wallNowMs = RX, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = XX, this.anchorWallMs = RX()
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
      timeAtWall(XX) {
        return this.playingState ? this.anchorTimeMs + (XX - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(XX) {
        this.anchorTimeMs = XX, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(XX) {
        this.reanchor(), this.speedState = XX
      }
      reanchor() {
        const XX = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(XX), this.anchorWallMs = XX
      }
    }
    const qX = "bloxd-clock";
    class lX {
      constructor(XX) {
        this.samples = void 0, this.samples = [];
        for (const CX of XX) {
          var RX;
          const XX = CX.data;
          CX.type === xX.c.Custom && (null === XX || void 0 === XX ? void 0 : XX.tag) === qX && "number" === typeof(null === (RX = XX.payload) || void 0 === RX ? void 0 : RX.epochMs) && this.samples.push({
            domMs: CX.timestamp,
            offsetMs: XX.payload.epochMs - CX.timestamp
          })
        }
        this.samples.sort(((XX, RX) => XX.domMs - RX.domMs))
      }
      toEpoch(XX) {
        return XX + this.offsetAtDom(XX)
      }
      toDom(XX) {
        return XX - this.offsetAtDom(XX)
      }
      offsetAtDom(XX) {
        var RX, CX;
        let fX = 0,
          aX = this.samples.length - 1;
        for (; fX < aX;) {
          const RX = Math.ceil((fX + aX) / 2);
          this.samples[RX].domMs <= XX ? fX = RX : aX = RX - 1
        }
        return null !== (RX = null === (CX = this.samples[fX]) || void 0 === CX ? void 0 : CX.offsetMs) && void 0 !== RX ? RX : 0
      }
    }
    const YX = new Set([xX.d.MouseMove, xX.d.MouseInteraction, xX.d.Scroll, xX.d.Input, xX.d.TouchMove, xX.d.Drag]),
      DX = "bloxd-active",
      IX = "player_death",
      wX = "error",
      HX = {
        $exception: "error",
        [wX]: "error",
        death: "death",
        [IX]: "death"
      };

    function sX(XX, RX, CX) {
      return function(XX, RX) {
        const CX = [];
        for (const fX of XX) {
          let XX = fX.startMs;
          for (const aX of RX) aX.endMs <= XX || aX.startMs >= fX.endMs || (aX.startMs > XX && CX.push({
            startMs: XX,
            endMs: aX.startMs
          }), XX = Math.max(XX, aX.endMs));
          XX < fX.endMs && CX.push({
            startMs: XX,
            endMs: fX.endMs
          })
        }
        return CX
      }(function(XX) {
        const RX = [];
        for (const CX of XX) {
          const XX = RX.at(-1);
          void 0 !== XX && CX.atMs - XX.endMs <= 5e3 ? XX.endMs = CX.atMs : RX.push({
            startMs: CX.atMs,
            endMs: CX.atMs
          })
        }
        return RX
      }(XX), yX([...RX, ...CX])).filter((XX => XX.endMs - XX.startMs >= 1e3))
    }

    function OX(XX) {
      var RX, CX, fX;
      return XX.type === xX.c.IncrementalSnapshot ? YX.has(null !== (CX = null === (fX = XX.data) || void 0 === fX ? void 0 : fX.source) && void 0 !== CX ? CX : -1) : XX.type === xX.c.Custom && (null === (RX = XX.data) || void 0 === RX ? void 0 : RX.tag) === DX
    }

    function gX(XX, RX) {
      const CX = [];
      for (const AX of XX)
        if (AX.type === xX.c.Custom) {
          var fX;
          const XX = null === (fX = AX.data) || void 0 === fX ? void 0 : fX.tag,
            aX = void 0 === XX ? void 0 : HX[XX];
          void 0 !== aX && CX.push({
            kind: aX,
            atMs: RX.toEpoch(AX.timestamp)
          })
        } else if (AX.type === xX.c.Plugin) {
        var aX, nX;
        const XX = AX.data;
        "rrweb/console@1" !== (null === XX || void 0 === XX ? void 0 : XX.plugin) || "error" !== (null === (aX = XX.payload) || void 0 === aX ? void 0 : aX.level) && "assert" !== (null === (nX = XX.payload) || void 0 === nX ? void 0 : nX.level) || CX.push({
          kind: "error",
          atMs: RX.toEpoch(AX.timestamp)
        })
      }
      return CX
    }
    const EX = 3e6;
    class tX {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : EX;
        this.fetchUrls = XX, this.onUrls = RX, this.wallNowMs = CX, this.refreshableAfterMs = fX, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = CX()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const XX = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        XX > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), XX) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(XX) {
        this.inFlight = !0;
        const RX = this.wallNowMs();
        this.lastRefreshWallMs = RX;
        let CX = !1;
        XX().then((XX => {
          this.destroyed || (this.urlsFetchedAtWallMs = RX, this.onUrls(XX))
        })).catch((XX => {
          console.error("Failed to refresh the replay's URLs.", XX), CX = !0
        })).finally((() => {
          this.inFlight = !1, CX && this.request()
        }))
      }
    }
    class rX {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : EX;
        this.source = XX, this.description = RX, this.wallNowMs = CX, this.refreshableAfterMs = fX, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(XX) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const RX = this.wallNowMs();
        for (const CX of XX) this.entries.set(CX.sequence, {
          urls: CX,
          fetchedAtWallMs: RX
        })
      }
      get(XX) {
        const RX = this.getFresh(XX);
        return null !== RX ? RX : null === this.source || this.unavailable.has(XX) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(XX) {
        return null === this.getFresh(XX) && !this.unavailable.has(XX)
      }
      request(XX) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const RX = XX.filter((XX => this.needs(XX)));
        RX.length > 0 && this.fetch(this.source, RX.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(XX) {
        const RX = this.entries.get(XX);
        return void 0 === RX ? null : null === this.source || this.wallNowMs() - RX.fetchedAtWallMs < this.refreshableAfterMs ? RX.urls : null
      }
      fetch(XX, RX) {
        this.inFlight = !0;
        const CX = this.wallNowMs();
        XX.load(RX).then((XX => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const fX = new Set;
          for (const RX of XX) this.entries.set(RX.sequence, {
            urls: RX,
            fetchedAtWallMs: CX
          }), fX.add(RX.sequence);
          for (const CX of RX) fX.has(CX) || (console.warn(`Replay sequence ${CX} has no ${this.description}.`), this.unavailable.add(CX))
        })).catch((XX => {
          console.error(`Failed to fetch the replay's ${this.description}.`, XX), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class XR {
      constructor(XX, RX, CX, fX) {
        let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          AX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : EX;
        this.load = RX, this.onLoaded = CX, this.onFailed = fX, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = RR([]), this.hidden = [], this.destroyed = !1, this.chunks = [...XX].sort(((XX, RX) => XX.startMs - RX.startMs)).map((XX => ({
          chunk: XX,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new rX(aX, "telemetry URLs", nX, AX), this.urls.reset(fR(XX))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((XX => "loaded" === XX.status)).length
      }
      update(XX, RX, CX) {
        if (null === this.load || this.destroyed) return;
        const fX = RX.toPosition(XX),
          aX = RX.toTime(fX - 1e4),
          nX = RX.toTime(fX + 6e4 * Math.max(1, CX)),
          AX = RX.toTime(fX + 12e4 * Math.max(1, CX)),
          oX = this.chunks.filter((XX => "idle" === XX.status && XX.chunk.endMs >= aX && XX.chunk.startMs <= AX)).sort(((RX, CX) => aR(XX, RX.chunk) - aR(XX, CX.chunk)));
        this.urls.request(oX.flatMap((XX => {
          var RX;
          let {
            chunk: CX
          } = XX;
          return null !== (RX = CX.sequence) && void 0 !== RX ? RX : []
        })));
        for (const iX of oX) {
          if (this.loading >= 3) return;
          const XX = iX.chunk.startMs <= nX ? this.getUrl(iX.chunk) : null;
          null !== XX && this.startLoad(iX, XX, this.load)
        }
      }
      replaceUrls(XX) {
        this.urls.reset(fR(XX));
        for (const RX of this.chunks) {
          const CX = XX.find((XX => XX.startMs === RX.chunk.startMs && XX.endMs === RX.chunk.endMs));
          void 0 !== CX && (RX.chunk = CX, "failed" === RX.status && (RX.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(XX) {
        var RX;
        if (void 0 === XX.sequence) return null !== (RX = XX.url) && void 0 !== RX ? RX : null;
        const CX = this.urls.get(XX.sequence);
        return "string" === typeof CX ? null : CX.url
      }
      startLoad(XX, RX, CX) {
        XX.status = "loading", XX.attempts++, this.loading++, CX(RX).then((RX => {
          this.destroyed || (XX.status = "loaded", XX.telemetry = RX, this.merge(), this.onLoaded())
        })).catch((RX => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${XX.chunk.startMs}-${XX.chunk.endMs}.`, RX), XX.status = XX.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const XX = [];
        let RX = !1;
        for (const fX of this.chunks) {
          const CX = XX.at(-1);
          if (null === fX.telemetry) {
            RX = !1;
            continue
          }
          const aX = CR(fX.telemetry, fX.chunk);
          void 0 !== CX && RX && fX.chunk.startMs <= CX.endMs + 1e3 ? (CX.telemetry.push(aX), CX.endMs = fX.chunk.endMs) : (XX.push({
            telemetry: [aX],
            endMs: fX.chunk.endMs
          }), RX = !0)
        }
        const CX = XX.map((XX => function(XX, RX) {
          const CX = XX.actions.at(-1);
          if (void 0 === CX || 0 === CX.bits) return XX;
          return {
            ...XX,
            actions: [...XX.actions, {
              atMs: RX,
              bits: 0
            }]
          }
        }(RR(XX.telemetry), XX.endMs)));
        this.merged = RR(CX), this.hidden = CX.flatMap(((RX, CX) => function(XX, RX) {
          const CX = [];
          let fX = null;
          for (const {
              atMs: aX,
              event: nX
            }
            of XX.events) "hidden" === nX && null === fX ? fX = aX : "visible" === nX && null !== fX && (CX.push({
            startMs: fX,
            endMs: aX
          }), fX = null);
          return null !== fX && CX.push({
            startMs: fX,
            endMs: RX
          }), yX(CX)
        }(RX, XX[CX].endMs)))
      }
    }

    function RR(XX) {
      return {
        inputRecorded: XX.some((XX => XX.keys.length > 0)),
        frames: XX.flatMap((XX => XX.frames)),
        states: XX.flatMap((XX => XX.states)),
        events: XX.flatMap((XX => XX.events)),
        actions: XX.flatMap((XX => XX.actions)),
        keys: XX.flatMap((XX => XX.keys))
      }
    }

    function CR(XX, RX) {
      const {
        actions: CX
      } = XX;
      return !XX.inputRecorded || CX.length > 0 && CX[0].atMs <= RX.startMs + 1 ? XX : {
        ...XX,
        actions: [{
          atMs: RX.startMs,
          bits: 0
        }, ...CX]
      }
    }

    function fR(XX) {
      return XX.flatMap((XX => {
        let {
          sequence: RX,
          url: CX
        } = XX;
        return void 0 === RX || void 0 === CX ? [] : [{
          sequence: RX,
          url: CX
        }]
      }))
    }

    function aR(XX, RX) {
      return XX < RX.startMs ? RX.startMs - XX : XX > RX.endMs ? 2 * (XX - RX.endMs) : 0
    }
    class nR {
      constructor(XX, RX, CX, fX) {
        this.data = XX, this.domClock = RX, this.timeline = CX, this.options = fX, this.telemetry = void 0, this.activityTimes = void 0, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.activityTimes = function(XX, RX) {
          return XX.filter(OX).map((XX => RX.toEpoch(XX.timestamp)))
        }(XX.domEvents, RX), this.telemetry = new XR(XX.telemetryChunks, fX.loadTelemetryChunk, (() => {
          this.rebuild()
        }), fX.onTelemetryFailed, fX.telemetryUrls), this.rebuild()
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
      update(XX, RX) {
        this.telemetry.update(XX, this.timeline, RX)
      }
      replaceTelemetryUrls(XX) {
        this.telemetry.replaceUrls(XX)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(XX) {
        return this.telemetry.hiddenRanges.some(AR(XX))
      }
      isVideoGapAt(XX) {
        return this.videoGapRanges.some(AR(XX))
      }
      rebuild() {
        const XX = this.telemetry.telemetry,
          RX = this.telemetry.hiddenRanges;
        this.videoGapRanges = sX(XX.frames, this.data.videoSegments, RX), this.inactiveRangeList = function(XX, RX, CX, fX) {
          const aX = [...RX];
          if (XX.length > 0) {
            const RX = [CX.startMs, ...XX, CX.endMs];
            for (let XX = 1; XX < RX.length; XX++) {
              const CX = RX[XX - 1],
                nX = RX[XX] - 1e3;
              nX - CX >= fX && aX.push({
                startMs: CX,
                endMs: nX
              })
            }
          }
          return yX(aX).filter((XX => XX.endMs - XX.startMs >= fX))
        }(this.activityTimes, RX, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(XX) {
          const {
            timeline: RX
          } = XX;
          return [...gX(XX.domEvents, XX.domClock), ...XX.telemetry.events.filter((XX => {
            let {
              event: RX
            } = XX;
            return "contextLost" === RX
          })).map((XX => {
            let {
              atMs: RX
            } = XX;
            return {
              kind: "graphicsCrash",
              atMs: RX
            }
          })), ...XX.hidden.map((XX => ({
            kind: "hidden",
            atMs: XX.startMs,
            endMs: XX.endMs
          }))), ...XX.extraMarkers].filter((XX => XX.atMs >= RX.startMs && XX.atMs <= RX.endMs && (RX.contains(XX.atMs) || RX.contains(XX.atMs - 1)))).sort(((XX, RX) => XX.atMs - RX.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: XX,
          extraMarkers: this.data.markers,
          hidden: RX,
          timeline: this.timeline
        })
      }
    }

    function AR(XX) {
      return RX => XX >= RX.startMs && XX < RX.endMs
    }
    class oR {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (XX, RX, CX) => {
            let {
              replayer: fX
            } = CX;
            this.record(XX), RX && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(fX)
            })))
          }
        }
      }
      settle(XX) {
        const RX = XX.iframe.contentDocument;
        if (null === RX || void 0 === RX || !RX.documentElement.classList.contains("rrweb-paused")) return;
        const CX = XX.getMetaData().startTime + XX.getCurrentTime();
        ! function(XX, RX, CX, fX) {
          for (const aX of XX) {
            const XX = aX.effect,
              nX = CX.get(RX.getId(XX.target)),
              AX = void 0 === nX ? 1 / 0 : fX - nX,
              oX = Math.min(Math.max(AX, Number(aX.currentTime)), Number(XX.getComputedTiming().endTime));
            Number.isFinite(oX) && (aX.currentTime = oX)
          }
        }(RX.getAnimations(), XX.getMirror(), this.addedAt, CX)
      }
      record(XX) {
        if (XX.type === xX.c.FullSnapshot) this.addedAt.clear();
        else if (XX.type === xX.c.IncrementalSnapshot && XX.data.source === xX.d.Mutation) {
          for (const {
              id: RX
            }
            of XX.data.removes) this.addedAt.delete(RX);
          for (const {
              node: RX
            }
            of XX.data.adds) this.addedAt.set(RX.id, XX.timestamp)
        }
      }
    }
    const iR = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      LR = new Set(["srcset", "imagesrcset"]),
      cR = new Set(["to", "from", "by", "values"]),
      dR = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      hR = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      PR = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      GR = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      NR = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      eR = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      bR = /^data:image\/(?!svg)/i,
      QR = "about:invalid";

    function TR(XX, RX) {
      let {
        hosts: CX
      } = RX, fX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const aX = XX.trim();
      if (/[\\\u0000-\u001f]/.test(aX)) return !1;
      if (!eR.test(aX)) return !0;
      let nX;
      try {
        nX = new URL(aX.startsWith("//") ? `https:${aX}` : aX)
      } catch {
        return !1
      }
      return "data:" === nX.protocol ? fX ? "text/css" !== aX.slice(5).split(/[,;]/)[0].trim().toLowerCase() : bR.test(aX) : "blob:" === nX.protocol || ("http:" === nX.protocol || "https:" === nX.protocol) && CX.some((XX => nX.hostname === XX || nX.hostname.endsWith(`.${XX}`)))
    }

    function uR(XX, RX) {
      return XX.replace(hR, (function(XX) {
        for (var CX = arguments.length, fX = new Array(CX > 1 ? CX - 1 : 0), aX = 1; aX < CX; aX++) fX[aX - 1] = arguments[aX];
        if (TR(fX.slice(0, 7).find((XX => "string" === typeof XX)), RX, !0)) return XX;
        const nX = XX.slice(0, 4).toLowerCase();
        return "url(" === nX ? `url("${QR}")` : "@imp" === nX ? `@import "${QR}"` : `"${QR}"`
      }))
    }

    function jR(XX) {
      return NR.test(XX.replace(hR, '""'))
    }

    function SR(XX) {
      let RX = "between";
      for (let CX = 0; CX < XX.length; CX++) {
        const fX = XX[CX];
        if ("/" === fX && "*" === XX[CX + 1]) {
          if (CX = XX.indexOf("*/", CX + 2), -1 === CX) return "open";
          CX++, RX = "between"
        } else if ('"' === fX || "'" === fX) {
          for (CX++; CX < XX.length && XX[CX] !== fX && !/[\n\r\f]/.test(XX[CX]); CX++) "\\" === XX[CX] && CX++;
          if (CX >= XX.length) return "open";
          RX = "token"
        } else "\\" === fX ? (CX++, RX = "token") : ";" === fX || "{" === fX || "}" === fX ? RX = "between" : /\s/.test(fX) || (RX = "token")
      }
      return RX
    }

    function zR(XX, RX) {
      const CX = uR(XX, RX);
      if (jR(CX) || "open" === SR(CX)) return "";
      if (!CX.includes("\\")) return CX;
      const fX = function(XX) {
        return XX.replace(GR, ((XX, RX, CX) => void 0 !== RX ? String.fromCodePoint(Math.min(parseInt(RX, 16), 1114111)) : null !== CX && void 0 !== CX ? CX : ""))
      }(CX);
      return uR(fX, RX) !== fX || jR(fX) ? "" : CX
    }

    function WR(XX, RX) {
      const CX = PR.test(XX) ? zR(XX, RX) : XX;
      return CX.split("/* rr_split */").every((XX => "between" === SR(XX))) ? CX : ""
    }

    function ZR(XX, RX, CX) {
      if ("string" === typeof RX) {
        const fX = XX.toLowerCase();
        if (dR.has(fX)) return null;
        if (LR.has(fX)) return function(XX, RX) {
          return XX.split(",").every((XX => {
            const CX = XX.trim().split(/\s+/)[0];
            return void 0 === CX || "" === CX || TR(CX, RX)
          }))
        }(RX, CX) ? RX : null;
        if (cR.has(fX)) {
          return RX.split(";").every((XX => TR(XX, CX))) ? ZR("", RX, CX) : null
        }
        return iR.has(fX) ? TR(RX, CX) ? RX : null : "_csstext" === fX ? WR(RX, CX) : PR.test(RX) ? zR(RX, CX) : RX
      }
      if (Array.isArray(RX)) return RX.map((XX => ZR("", XX, CX)));
      if (null !== RX && "object" === typeof RX) {
        const fX = "style" === XX.toLowerCase(),
          aX = {};
        for (const [XX, AX] of Object.entries(RX)) aX[XX] = ZR(fX ? "" : XX, AX, CX);
        const {
          id: nX
        } = aX;
        if ("number" === typeof nX && CX.styleTextIds.has(nX))
          for (const XX of ["textContent", "value"]) {
            const RX = aX[XX];
            "string" === typeof RX && (aX[XX] = WR(RX, CX))
          }
        return aX
      }
      return RX
    }

    function JR(XX, RX) {
      const CX = (XX, fX) => {
        if (null === XX || "object" !== typeof XX) return;
        const aX = XX;
        if (RX(aX, fX), Array.isArray(aX.childNodes))
          for (const RX of aX.childNodes) CX(RX, aX.id)
      };
      for (const fX of XX) {
        const XX = fX.data;
        if (fX.type === xX.c.FullSnapshot) CX(null === XX || void 0 === XX ? void 0 : XX.node, null);
        else if (fX.type === xX.c.IncrementalSnapshot && Array.isArray(null === XX || void 0 === XX ? void 0 : XX.adds))
          for (const RX of XX.adds) CX(null === RX || void 0 === RX ? void 0 : RX.node, null === RX || void 0 === RX ? void 0 : RX.parentId)
      }
    }

    function pR(XX) {
      const RX = new Set,
        CX = [];
      JR(XX, ((XX, fX) => {
        let {
          id: aX,
          tagName: nX
        } = XX;
        "number" === typeof aX && ("string" === typeof nX && "style" === nX.toLowerCase() && RX.add(aX), CX.push({
          id: aX,
          parentId: fX
        }))
      }));
      const fX = new Set;
      for (const {
          id: aX,
          parentId: nX
        }
        of CX) "number" === typeof nX && RX.has(nX) && fX.add(aX);
      return fX
    }
    const BR = {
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
      VR = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      MR = "(min-width: 0px)",
      UR = "(not (min-width: 0px))",
      FR = /@media\b[^{;]*/gi,
      xR = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      yR = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function kR(XX, RX) {
      return XX.replace(FR, (XX => XX.replace(xR, ((XX, CX, fX) => {
        const aX = CX.toLowerCase(),
          nX = BR[RX][aX];
        if (void 0 === fX) return "none" === nX ? UR : MR;
        const AX = fX.toLowerCase();
        return VR[aX].includes(AX) ? AX === nX ? MR : UR : XX
      }))))
    }

    function mR(XX) {
      const RX = XX.attributes,
        CX = null === RX || void 0 === RX ? void 0 : RX.rel,
        fX = null === RX || void 0 === RX ? void 0 : RX.href;
      return "link" === XX.tagName && "string" === typeof CX && CX.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof fX ? fX : null
    }

    function vR(XX) {
      const RX = new Map;
      JR(XX, (XX => {
        const CX = mR(XX);
        null !== CX && RX.set(XX.id, CX)
      }));
      const CX = new Map;
      for (const aX of XX) {
        const XX = aX.data;
        if (aX.type === xX.c.IncrementalSnapshot && (null === XX || void 0 === XX ? void 0 : XX.source) === xX.d.Mutation)
          for (const aX of null !== (fX = XX.attributes) && void 0 !== fX ? fX : []) {
            var fX;
            const XX = aX.attributes._cssText,
              nX = RX.get(aX.id);
            "string" !== typeof XX || void 0 === nX || CX.has(nX) || CX.set(nX, XX)
          }
      }
      return CX
    }

    function KR(XX, RX, CX) {
      var fX;
      if ("string" === typeof XX) return null !== CX.pointer && yR.has(RX) ? kR(XX, CX.pointer) : XX;
      if (Array.isArray(XX)) {
        let RX = !1;
        const fX = XX.map((XX => {
          const fX = KR(XX, "", CX);
          return RX ||= fX !== XX, fX
        }));
        return RX ? fX : XX
      }
      if (null === XX || "object" !== typeof XX) return XX;
      const aX = function(XX, RX) {
        const CX = XX.attributes,
          fX = mR(XX),
          aX = null !== fX && void 0 === (null === CX || void 0 === CX ? void 0 : CX._cssText) ? RX.sheets.get(fX) : void 0;
        return void 0 === aX ? XX : {
          ...XX,
          attributes: {
            ...CX,
            _cssText: aX
          }
        }
      }(XX, CX);
      let nX = null;
      for (const [oX, iX] of Object.entries(aX)) {
        const XX = KR(iX, oX, CX);
        XX !== iX && (nX ??= {
          ...aX
        }, nX[oX] = XX)
      }
      const {
        id: AX
      } = aX;
      if (null !== CX.pointer && "number" === typeof AX && CX.styleTextIds.has(AX))
        for (const oX of ["textContent", "value"]) {
          const XX = aX[oX],
            RX = "string" === typeof XX ? kR(XX, CX.pointer) : XX;
          RX !== XX && (nX ??= {
            ...aX
          }, nX[oX] = RX)
        }
      return null !== (fX = nX) && void 0 !== fX ? fX : aX
    }
    const qR = "brv-styles",
      lR = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      YR = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${lR.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class DR {
      static create(XX, RX, CX, fX, aX, nX, AX, oX) {
        if (!RX.some((XX => XX.type === xX.c.FullSnapshot))) return null;
        const iX = function(XX, RX) {
          const CX = {
            sheets: vR(XX),
            styleTextIds: pR(XX),
            pointer: RX
          };
          return XX.map((XX => {
            if (XX.type !== xX.c.FullSnapshot && XX.type !== xX.c.IncrementalSnapshot) return XX;
            const RX = KR(XX.data, "data", CX);
            return RX === XX.data ? XX : {
              ...XX,
              data: RX
            }
          }))
        }(function(XX, RX) {
          const CX = {
            hosts: RX,
            styleTextIds: pR(XX)
          };
          return XX.map((XX => XX.type === xX.c.Meta ? XX : {
            ...XX,
            data: ZR("data", XX.data, CX)
          }))
        }(RX, nX), CX);
        return new DR(XX, iX, fX, aX, AX, oX)
      }
      constructor(XX, RX, CX, fX, aX, nX) {
        var AX, oX, iX, LX;
        this.domClock = CX, this.canvasSelectors = fX, this.videoLayer = aX, this.replayer = void 0, this.pausedAnimations = new oR, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (AX = null === (oX = RX[0]) || void 0 === oX ? void 0 : oX.timestamp) && void 0 !== AX ? AX : 0, this.lastDomMs = null !== (iX = null === (LX = RX.at(-1)) || void 0 === LX ? void 0 : LX.timestamp) && void 0 !== iX ? iX : 0, this.replayer = new xX.f(RX, {
          root: XX,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: lR
        }), this.replayer.on("resize", (XX => {
          const {
            width: RX,
            height: CX
          } = XX;
          nX({
            width: RX,
            height: CX
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(XX, RX) {
        const CX = this.domOffsetAt(XX);
        RX ? this.replayer.play(CX) : this.replayer.pause(CX), this.lastDomCheckMs = performance.now()
      }
      update(XX, RX, CX) {
        CX - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = CX, this.placeVideoOverCanvas()), RX && CX - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = CX, this.checkDrift(XX))
      }
      setSpeed(XX) {
        this.replayer.setConfig({
          speed: XX
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(XX) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(XX)) - this.firstDomMs)
      }
      checkDrift(XX) {
        const RX = this.domOffsetAt(XX);
        RX >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - RX) > 400 && this.replayer.play(RX)
      }
      placeVideoOverCanvas() {
        const XX = this.replayer.iframe.contentDocument,
          RX = null === XX ? null : function(XX, RX) {
            for (const CX of RX) {
              const RX = XX.querySelector(CX);
              if (null !== RX) return RX
            }
            return null
          }(XX, this.canvasSelectors),
          CX = this.videoLayer.element;
        null !== RX ? (CX.previousSibling !== RX && RX.after(CX), CX.style.display = "", CX.style.left = `${RX.offsetLeft}px`, CX.style.top = `${RX.offsetTop}px`, CX.style.width = `${RX.offsetWidth}px`, CX.style.height = `${RX.offsetHeight}px`) : CX.style.display = "none"
      }
    }
    const IR = {
      width: 1280,
      height: 720
    };
    class wR {
      constructor(XX, RX) {
        this.root = XX, this.onViewportChanged = RX, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", XX.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(XX)
      }
      setViewport(XX) {
        var RX;
        null === XX || XX.width <= 0 || XX.height <= 0 || XX.width === (null === (RX = this.viewport) || void 0 === RX ? void 0 : RX.width) && XX.height === this.viewport.height || (this.viewport = XX, this.element.style.width = `${XX.width}px`, this.element.style.height = `${XX.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var XX;
        const RX = null !== (XX = this.viewport) && void 0 !== XX ? XX : IR,
          CX = this.root.getBoundingClientRect(),
          fX = Math.min(CX.width / RX.width, CX.height / RX.height),
          aX = (CX.width - RX.width * fX) / 2,
          nX = (CX.height - RX.height * fX) / 2;
        this.element.style.transform = `translate(${aX}px, ${nX}px) scale(${fX})`
      }
    }
    class HR {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : EX;
        this.urls = void 0, this.urls = new rX(XX, "video URLs", RX, CX)
      }
      reset(XX) {
        this.urls.reset(XX.flatMap((XX => {
          var RX;
          return null !== (RX = function(XX) {
            return "url" in XX ? null === XX.url ? null : {
              sequence: XX.sequence,
              url: XX.url
            } : void 0 === XX.partUrls ? null : {
              sequence: XX.sequence,
              partUrls: XX.partUrls
            }
          }(XX)) && void 0 !== RX ? RX : []
        })))
      }
      get(XX) {
        return this.urls.get(XX)
      }
      update(XX, RX, CX) {
        this.urls.request(function(XX, RX, CX, fX) {
          return XX.filter((XX => XX.endMs > RX && XX.startMs < RX + CX && fX(XX.sequence))).map((XX => XX.sequence))
        }(XX, RX, 12e4 * Math.max(1, CX), (XX => this.urls.needs(XX))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function sR(XX, RX, CX) {
      const fX = [];
      let aX = XX.length,
        nX = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, XX.length)
      }, (() => (async () => {
        for (; nX < aX;) {
          const oX = nX++;
          try {
            fX[oX] = await RX(XX[oX], CX)
          } catch (AX) {
            if (CX.aborted) throw AX;
            console.warn(`Replay video part ${oX} failed to load; playing the parts before it.`, AX), aX = Math.min(aX, oX)
          }
        }
      })()))), fX.slice(0, aX)
    }

    function OR(XX) {
      const RX = [];
      let CX = 0;
      for (const cX of XX) RX.push(CX), CX += cX.byteLength;
      let fX = 0;
      const aX = CX => {
          for (; RX[fX] > CX;) fX--;
          for (; fX + 1 < RX.length && RX[fX + 1] <= CX;) fX++;
          return XX[fX][CX - RX[fX]]
        },
        nX = XX => aX(XX) * 2 ** 24 + 65536 * aX(XX + 1) + 256 * aX(XX + 2) + aX(XX + 3);
      let AX = 0,
        oX = !1,
        iX = !1,
        LX = 0;
      for (; AX + 8 <= CX;) {
        const XX = String.fromCharCode(aX(AX + 4), aX(AX + 5), aX(AX + 6), aX(AX + 7));
        let RX = nX(AX);
        if (1 === RX) {
          if (AX + 16 > CX) break;
          RX = nX(AX + 8) * 2 ** 32 + nX(AX + 12)
        } else 0 === RX && (RX = CX - AX);
        if (RX < 8 || AX + RX > CX) break;
        AX += RX, "moov" === XX ? oX = !0 : "moof" === XX ? iX = !0 : "mdat" === XX && iX ? (iX = !1, LX = AX) : !iX && LX > 0 && (LX = AX)
      }
      return oX && LX > 0 ? LX : null
    }
    async function gR(XX, RX) {
      const CX = await fetch(XX, {
        signal: RX
      });
      if (!CX.ok) throw new Error(`HTTP ${CX.status}`);
      return CX.arrayBuffer()
    }
    class ER {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gR,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = XX, this.dh = RX, this.blobs = new Map
      }
      get(XX, RX) {
        const CX = tR(XX, RX),
          fX = this.blobs.get(CX);
        return void 0 === fX ? null : (this.remember(CX, fX), fX)
      }
      async load(XX, RX, CX) {
        const fX = await sR(RX, this.fetchPart, CX),
          aX = function(XX) {
            const RX = XX.map((XX => new Uint8Array(XX))),
              CX = OR(RX);
            return null === CX ? null : new Blob(function(XX, RX) {
              const CX = [];
              let fX = RX;
              for (const aX of XX) {
                if (fX <= 0) break;
                CX.push(aX.byteLength <= fX ? aX : aX.subarray(0, fX)), fX -= aX.byteLength
              }
              return CX
            }(RX, CX), {
              type: "video/mp4"
            })
          }(fX);
        return null !== aX && fX.length === RX.length && this.remember(tR(XX, RX.length), aX), aX
      }
      remember(XX, RX) {
        this.blobs.delete(XX), this.blobs.set(XX, RX), this.blobs.size > this.dh && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function tR(XX, RX) {
      return `${XX}/${RX}`
    }

    function rR(XX) {
      const RX = function(XX) {
        return XX.map(((RX, CX) => {
          const fX = XX[CX + 1];
          return void 0 === fX ? RX.endMs : Math.min(RX.endMs, fX.startMs)
        }))
      }(XX);
      return XX.map(((XX, CX) => ({
        ...XX,
        endMs: RX[CX]
      }))).filter((XX => XX.endMs > XX.startMs))
    }

    function XC(XX, RX) {
      let CX = 0,
        fX = XX.length - 1;
      for (; CX <= fX;) {
        const aX = CX + fX >> 1,
          nX = XX[aX];
        if (RX < nX.startMs) fX = aX - 1;
        else {
          if (!(RX >= nX.endMs)) return nX;
          CX = aX + 1
        }
      }
      return null
    }

    function RC(XX, RX) {
      return (RX - XX.startMs) / 1e3
    }

    function CC(XX) {
      return Math.max(.4, .1 * XX)
    }

    function fC(XX) {
      return Math.max(.0625, Math.min(16, XX))
    }
    class aC {
      constructor(XX, RX, CX, fX, aX, nX, AX) {
        this.still = RX, this.clock = CX, this.frameDurationS = fX, this.wallNowMs = aX, this.onLoadFailed = AX, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new ER, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = rR(XX), this.segmentUrls = new HR(nX), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(XX) {
        var RX, CX;
        const fX = null !== (RX = null !== (CX = XC(this.segments, XX)) && void 0 !== CX ? CX : this.segments.find((RX => RX.startMs > XX))) && void 0 !== RX ? RX : this.segments.at(-1);
        return void 0 === fX ? null : {
          width: fX.width,
          height: fX.height
        }
      }
      failedAt(XX) {
        const RX = XC(this.segments, XX);
        return null !== RX && this.failed.has(RX.sequence)
      }
      replaceSegments(XX, RX) {
        for (const CX of this.slots.values()) this.release(CX);
        this.slots.clear(), this.failed.clear(), this.segments = rR(XX), this.segmentUrls.reset(this.segments), this.still = RX
      }
      update(XX) {
        var RX, CX;
        this.segmentUrls.update(this.segments, XX, this.clock.speed);
        const fX = XC(this.segments, XX),
          aX = function(XX, RX) {
            const CX = XX.find((XX => XX.startMs > RX));
            return void 0 === CX ? null : CX.startMs - RX <= ("parts" in CX ? 15e3 : 8e3) ? CX : null
          }(this.segments, XX);
        this.evictExcept([fX, aX, null !== (RX = null === (CX = this.shown) || void 0 === CX ? void 0 : CX.segment) && void 0 !== RX ? RX : null]), null !== aX && this.getSlot(aX), this.showStill(null === fX ? function(XX, RX, CX) {
          if (null === RX) return null;
          const fX = XX.at(-1);
          return void 0 === fX ? CX >= RX.atMs - 1e4 ? RX : null : CX >= fX.endMs && Math.abs(RX.atMs - fX.endMs) <= 1e4 ? RX : null
        }(this.segments, this.still, XX) : null);
        const nX = null === fX ? null : this.getSlot(fX);
        if (null !== nX) {
          this.sync(nX, RC(nX.segment, XX)), nX.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !nX.video.seeking && this.show(nX);
          for (const XX of this.slots.values()) XX === nX || XX.video.paused || XX.video.pause()
        } else {
          null === fX && this.show(null);
          for (const XX of this.slots.values()) XX.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: XX,
          sumAbsDriftMs: RX,
          maxAbsDriftMs: CX,
          withinOneFrame: fX,
          seeks: aX
        } = this.stats;
        return {
          frames: XX,
          meanAbsDriftMs: 0 === XX ? 0 : RX / XX,
          maxAbsDriftMs: CX,
          withinOneFrame: 0 === XX ? 1 : fX / XX,
          seeks: aX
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
        for (const XX of this.slots.values()) this.release(XX);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(XX, RX) {
        const {
          video: CX
        } = XX;
        if (CX.seeking) return;
        const {
          playing: fX,
          speed: aX
        } = this.clock, nX = fX && aX < 16, AX = function(XX) {
          let {
            targetS: RX,
            currentS: CX,
            playing: fX,
            speed: aX,
            frameDurationS: nX
          } = XX;
          const AX = CX - RX;
          if (!fX) return Math.abs(AX) > nX / 2 ? {
            kind: "seek",
            mediaTimeS: RX
          } : {
            kind: "none"
          };
          if (Math.abs(AX) > CC(aX)) return {
            kind: "seek",
            mediaTimeS: RX
          };
          if (Math.abs(AX) < nX / 4) return {
            kind: "rate",
            playbackRate: fC(aX)
          };
          const oX = aX - AX / .5;
          return {
            kind: "rate",
            playbackRate: fC(Math.max(.5 * aX, Math.min(1.5 * aX, oX)))
          }
        }({
          targetS: RX,
          currentS: CX.currentTime,
          playing: nX,
          speed: aX,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === AX.kind) {
          const RX = this.seekLatencyS * aX,
            oX = fX ? nX ? Math.min(RX, CC(aX) / 2) : RX : 0;
          XX.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, nX && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), CX.currentTime = Math.max(0, AX.mediaTimeS + oX)
        } else "rate" === AX.kind && Math.abs(CX.playbackRate - AX.playbackRate) > .001 && (CX.playbackRate = AX.playbackRate);
        nX && CX.paused && CX.currentTime < CX.duration ? (CX.playbackRate = fC(aX), CX.play().catch((XX => {
          console.warn("Replay video refused to play.", XX)
        }))) : nX || CX.paused || CX.pause()
      }
      getSlot(XX) {
        const RX = this.slots.get(XX.sequence);
        if (void 0 !== RX) return RX;
        const CX = "parts" in XX ? this.blobs.get(XX.sequence, XX.parts) : null,
          fX = null === CX ? this.segmentUrls.get(XX.sequence) : null;
        if ("pending" === fX) return null;
        if ("failed" === fX) return this.failed.has(XX.sequence) || (console.error(`Replay video segment ${XX.sequence} has no URLs to load.`), this.markFailed(XX)), null;
        const aX = document.createElement("video");
        aX.className = "brv-video", aX.muted = !0, aX.playsInline = !0, aX.preload = "auto", aX.disablePictureInPicture = !0;
        const nX = {
          segment: XX,
          video: aX,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== CX ? this.playBlob(nX, CX) : null !== fX && ("url" in fX ? aX.src = fX.url : this.loadParts(nX, fX.partUrls)), aX.addEventListener("seeked", (() => {
          if (null !== nX.seekStartedWallMs) {
            const XX = (this.wallNowMs() - nX.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, XX), nX.seekStartedWallMs = null
          }
        })), aX.addEventListener("loadeddata", (() => {
          this.slots.get(XX.sequence) === nX && this.failed.delete(XX.sequence)
        })), aX.addEventListener("error", (() => {
          this.slots.get(XX.sequence) === nX && (console.error(`Replay video segment ${XX.sequence} failed to load.`, aX.error), this.markFailed(XX))
        })), this.watchFrames(nX), this.element.appendChild(aX), this.slots.set(XX.sequence, nX), nX
      }
      loadParts(XX, RX) {
        this.blobs.load(XX.segment.sequence, RX, XX.abort.signal).then((RX => {
          if (this.slots.get(XX.segment.sequence) === XX) return null === RX ? (console.error(`Replay video segment ${XX.segment.sequence} has no playable parts.`), void this.markFailed(XX.segment)) : void this.playBlob(XX, RX)
        }), (RX => {
          this.slots.get(XX.segment.sequence) === XX && (console.error(`Replay video segment ${XX.segment.sequence} failed to load.`, RX), this.markFailed(XX.segment))
        }))
      }
      playBlob(XX, RX) {
        XX.objectUrl = URL.createObjectURL(RX), XX.video.src = XX.objectUrl
      }
      markFailed(XX) {
        this.failed.add(XX.sequence), this.onLoadFailed()
      }
      showStill(XX) {
        const RX = null !== XX && XX.url !== this.failedStillUrl ? XX : null;
        null !== RX && this.stillImage.getAttribute("src") !== RX.url && (this.stillImage.src = RX.url);
        const CX = null !== RX && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        CX !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", CX), this.stillShown = CX)
      }
      show(XX) {
        var RX;
        this.shown !== XX && (null === (RX = this.shown) || void 0 === RX || RX.video.classList.remove("brv-video-shown"), null === XX || void 0 === XX || XX.video.classList.add("brv-video-shown"), this.shown = XX)
      }
      evictExcept(XX) {
        for (const [RX, CX] of this.slots) XX.includes(CX.segment) || (this.release(CX), this.slots.delete(RX))
      }
      release(XX) {
        this.shown === XX && (this.shown = null), XX.abort.abort(), XX.video.pause(), XX.video.removeAttribute("src"), XX.video.load(), XX.video.remove(), null !== XX.objectUrl && URL.revokeObjectURL(XX.objectUrl)
      }
      watchFrames(XX) {
        const {
          video: RX
        } = XX;
        if ("function" !== typeof RX.requestVideoFrameCallback) return;
        const CX = (fX, aX) => {
          if (!this.slots.has(XX.segment.sequence)) return;
          const nX = RX.ownerDocument.defaultView,
            AX = null === nX ? 0 : nX.performance.timeOrigin - performance.timeOrigin,
            oX = RC(XX.segment, this.clock.timeAtWall(aX.expectedDisplayTime + AX)),
            iX = this.lastPresented,
            LX = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== iX && iX.slot === XX && LX && this.clock.playing && aX.mediaTime > iX.mediaTimeS) {
            const XX = Math.abs(function(XX, RX, CX) {
              return CX < XX ? 1e3 * (CX - XX) : 1e3 * Math.max(0, CX - RX)
            }(iX.mediaTimeS, aX.mediaTime, iX.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += XX, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, XX), XX <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: XX,
            mediaTimeS: aX.mediaTime,
            clockMediaTimeS: oX
          }, RX.requestVideoFrameCallback(CX)
        };
        RX.requestVideoFrameCallback(CX)
      }
    }
    const nC = 1 / 30,
      AC = ["#noa-canvas", "#noa-container"];
    class oC {
      constructor(XX, RX) {
        var CX, fX, aX, nX, AX, oX, iX, LX;
        let cX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.Id = () => {
          this.frame = requestAnimationFrame(this.Id);
          const XX = performance.now();
          this.applySkips();
          const RX = this.clock.timeMs();
          this.annotations.update(RX, this.clock.speed), this.videoLayer.update(RX), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(RX)) : this.domLayer.update(RX, this.clock.playing, XX);
          const CX = this.getState();
          (null === this.lastState || function(XX, RX) {
            return Object.keys(XX).some((CX => "positionMs" === CX ? Math.floor(XX.positionMs / 1e3) !== Math.floor(RX.positionMs / 1e3) : XX[CX] !== RX[CX]))
          }(CX, this.lastState)) && this.emitState(CX)
        };
        const dX = () => performance.now();
        this.lowFps = null !== (CX = cX.lowFps) && void 0 !== CX ? CX : 25;
        const hX = new lX(RX.domEvents);
        this.timeline = new kX(RX.windows.length > 0 ? RX.windows : [vX(RX, hX)]), this.chapters = [...RX.chapters].sort(((XX, RX) => XX.startMs - RX.startMs)), this.annotations = new nR(RX, hX, this.timeline, {
          inactivityThresholdMs: null !== (fX = cX.inactivityThresholdMs) && void 0 !== fX ? fX : 1e4,
          loadTelemetryChunk: null !== (aX = cX.loadTelemetryChunk) && void 0 !== aX ? aX : null,
          telemetryUrls: null !== (nX = cX.telemetryUrls) && void 0 !== nX ? nX : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new tX(null !== (AX = cX.refreshUrls) && void 0 !== AX ? AX : null, (XX => {
          this.videoLayer.replaceSegments(mX(XX.videoSegments), XX.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(XX.telemetryChunks)
        })), this.clock = new KX(this.timeline.startMs, dX), this.stage = new wR(XX, (() => {
          var XX;
          null === (XX = this.domLayer) || void 0 === XX || XX.invalidateCanvasRect()
        })), this.videoLayer = new aC(mX(RX.videoSegments), RX.still, this.clock, nC, dX, null !== (oX = cX.segmentUrls) && void 0 !== oX ? oX : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = DR.create(this.stage.element, RX.domEvents, RX.recordedPointer, hX, null !== (iX = cX.canvasSelectors) && void 0 !== iX ? iX : AC, null !== (LX = cX.resourceHosts) && void 0 !== LX ? LX : [], this.videoLayer, (XX => {
          this.stage.setViewport(XX)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.Id()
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
      subscribe(XX) {
        return this.listeners.add(XX), XX(this.getState()), () => {
          this.listeners.delete(XX)
        }
      }
      getState() {
        const XX = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(XX),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(XX),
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
      seekToPosition(XX) {
        this.seekToTime(this.timeline.toTime(XX))
      }
      seekBy(XX) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + XX)
      }
      stepFrame(XX) {
        this.clock.pause(), this.seekBy(XX * nC * 1e3)
      }
      setSpeed(XX) {
        var RX;
        this.clock.setSpeed(XX), null === (RX = this.domLayer) || void 0 === RX || RX.setSpeed(XX), this.emit()
      }
      setSkipInactive(XX) {
        this.skipInactive = XX, this.emit()
      }
      goToChapter(XX) {
        const RX = this.clock.timeMs(),
          CX = 1 === XX ? this.chapters.find((XX => XX.startMs > RX + 500)) : this.chapters.findLast((XX => XX.startMs < RX - 2e3));
        void 0 !== CX && this.seekToTime(CX.startMs)
      }
      destroy() {
        var XX;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (XX = this.domLayer) || void 0 === XX || XX.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(XX) {
        return this.annotations.isHiddenAt(XX) ? "tabHidden" : this.videoLayer.failedAt(XX) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(XX) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var XX;
        if (!this.clock.playing) return;
        const RX = this.clock.timeMs(),
          CX = this.timeline.nextPlayableTime(RX);
        if (null === CX) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const fX = this.skipInactive ? this.annotations.inactiveRanges.find((XX => CX >= XX.startMs && CX < XX.endMs - 500)) : void 0,
          aX = null !== (XX = null === fX || void 0 === fX ? void 0 : fX.endMs) && void 0 !== XX ? XX : CX;
        aX !== RX && this.seekToTime(aX)
      }
      seekToTime(XX) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, XX))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var XX;
        null === (XX = this.domLayer) || void 0 === XX || XX.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(XX) {
        this.lastState = XX;
        for (const RX of this.listeners) RX(XX)
      }
    }
    const iC = 2500,
      LC = 5;

    function cC(XX) {
      let {
        label: RX,
        ii: CX,
        wide: fX = !1
      } = XX;
      return (0, eX.jsx)("span", {
        className: `brv-key${CX?" brv-key-held":""}${fX?" brv-key-wide":""}`,
        children: RX
      })
    }
    const dC = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function hC(XX) {
      const [RX, CX] = (0, fX.useState)({
        bits: 0,
        presses: []
      });
      return (0, fX.useEffect)((() => {
        let RX = 0,
          fX = "";
        const aX = () => {
          RX = requestAnimationFrame(aX);
          const nX = XX.timeline.toTime(XX.getPositionMs()),
            {
              actions: AX,
              keys: oX
            } = XX.input,
            hX = function(XX, RX) {
              const CX = LX(XX, RX);
              return CX < 0 ? 0 : XX[CX].bits
            }(AX, nX),
            PX = function(XX, RX, CX, fX) {
              const aX = Math.floor(RX / CX) * CX,
                nX = new Map;
              for (let AX = LX(XX, aX + CX); AX >= 0 && XX[AX].atMs >= aX; AX--) {
                const RX = XX[AX];
                if (!RX.down || !RX.inPlay || RX.atMs === aX + CX) continue;
                const fX = {
                    code: RX.code,
                    unbound: iX(RX)
                  },
                  oX = cX(fX),
                  LX = nX.get(oX);
                void 0 === LX ? nX.set(oX, {
                  key: fX,
                  presses: 1
                }) : LX.presses++
              }
              return [...nX].sort(((XX, RX) => dX([XX[0], XX[1].presses], [RX[0], RX[1].presses]))).slice(0, fX).map((XX => {
                let [, {
                  key: RX
                }] = XX;
                return RX
              }))
            }(oX, nX, iC, LC),
            GX = `${hX};${PX.map((XX=>cX(XX))).join(",")}`;
          GX !== fX && (fX = GX, CX({
            bits: hX,
            presses: PX
          }))
        };
        return aX(), () => {
          cancelAnimationFrame(RX)
        }
      }), [XX]), RX
    }

    function PC(XX) {
      let {
        controller: RX,
        labels: CX
      } = XX;
      const {
        bits: fX,
        presses: aX
      } = hC(RX), nX = XX => function(XX, RX) {
        return 0 !== (XX & 1 << AX.indexOf(RX))
      }(fX, XX);
      return (0, eX.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, eX.jsx)("div", {
          className: "brv-input-slot",
          children: aX.map((XX => {
            const RX = PX(XX.code);
            return (0, eX.jsx)("span", {
              className: XX.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: XX.unbound ? CX.unboundKey(RX) : RX
            }, cX(XX))
          }))
        }), (0, eX.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, eX.jsxs)("div", {
            className: "brv-keys",
            children: [(0, eX.jsx)("div", {
              className: "brv-keys-row",
              children: (0, eX.jsx)(cC, {
                label: "W",
                ii: nX("forward")
              })
            }), (0, eX.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, eX.jsx)(cC, {
                label: "A",
                ii: nX("left")
              }), (0, eX.jsx)(cC, {
                label: "S",
                ii: nX("backward")
              }), (0, eX.jsx)(cC, {
                label: "D",
                ii: nX("right")
              })]
            }), (0, eX.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, eX.jsx)(cC, {
                label: "Shift",
                ii: nX("sprint")
              }), (0, eX.jsx)(cC, {
                label: "Ctrl",
                ii: nX("crouch")
              }), (0, eX.jsx)(cC, {
                label: "Space",
                ii: nX("jump"),
                wide: !0
              })]
            })]
          }), (0, eX.jsx)("div", {
            className: "brv-mouse",
            children: dC.map((XX => {
              let {
                action: RX,
                className: CX
              } = XX;
              return (0, eX.jsx)("span", {
                className: `${CX}${nX(RX)?" brv-key-held":""}`
              }, RX)
            }))
          })]
        })]
      })
    }
    const GC = {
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
      fps: XX => `${XX} FPS`,
      keys: "Keys",
      unboundKey: XX => `${XX} does nothing here`,
      unboundKeys: XX => `${XX} did nothing`
    };

    function NC(XX) {
      let {
        path: RX
      } = XX;
      return (0, eX.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, eX.jsx)("path", {
          d: RX
        })
      })
    }
    const eC = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function bC(XX) {
      let {
        label: RX,
        onClick: CX,
        children: fX
      } = XX;
      return (0, eX.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: RX,
        "aria-label": RX,
        onClick: CX,
        children: fX
      })
    }

    function QC(XX) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === XX ? document.exitFullscreen() : XX.requestFullscreen()).catch((XX => {
        console.warn("Couldn't toggle fullscreen.", XX)
      }))
    }

    function TC(XX) {
      let {
        data: RX,
        className: CX,
        autoPlay: aX = !1,
        options: nX,
        labels: AX = GC,
        onController: oX
      } = XX;
      const iX = (0, fX.useRef)(null),
        LX = (0, fX.useRef)(null),
        cX = (0, fX.useRef)(nX);
      cX.current = nX;
      const dX = (0, fX.useRef)(aX);
      dX.current = aX;
      const hX = (0, fX.useRef)(oX);
      hX.current = oX;
      const [PX, GX] = (0, fX.useState)(null), [NX, bX] = (0, fX.useState)(null), [TX, uX] = (0, fX.useState)(!0), jX = () => {
        uX((XX => !XX))
      };
      (0, fX.useEffect)((() => {
        var XX;
        ! function(XX) {
          if (null !== XX.getElementById(qR)) return;
          const RX = XX.createElement("style");
          RX.id = qR, RX.textContent = YR, XX.head.appendChild(RX)
        }(document);
        const CX = new oC(iX.current, RX, cX.current),
          fX = CX.subscribe(bX);
        return GX(CX), null === (XX = hX.current) || void 0 === XX || XX.call(hX, CX), dX.current && CX.play(), LX.current.focus({
          preventScroll: !0
        }), () => {
          var XX;
          fX(), CX.destroy(), null === (XX = hX.current) || void 0 === XX || XX.call(hX, null)
        }
      }), [RX]);
      const zX = null !== PX && PX.input.inputRecorded,
        WX = null === PX || null === NX ? void 0 : PX.chapters.findLast((XX => PX.timeline.toPosition(XX.startMs) <= NX.positionMs));
      return (0, eX.jsxs)("div", {
        ref: LX,
        className: void 0 === CX ? "brv-player" : `brv-player ${CX}`,
        tabIndex: 0,
        onKeyDown: XX => {
          if (XX.target instanceof HTMLSelectElement) return;
          if (" " === XX.key && XX.target !== XX.currentTarget && XX.target instanceof HTMLButtonElement) return;
          const RX = function(XX) {
            let {
              key: RX,
              shiftKey: CX,
              ctrlKey: fX,
              metaKey: aX,
              altKey: nX
            } = XX;
            if (fX || aX || nX) return null;
            const AX = Number(RX) - 1;
            if (/^[1-9]$/.test(RX) && AX < FX.length) return {
              type: "setSpeed",
              speed: FX[AX]
            };
            switch (RX.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: CX ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: CX ? 1e3 : 5e3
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
                  type: "chapter", direction: CX ? -1 : 1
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
          }(XX);
          null !== RX && null !== PX && null !== NX && (XX.preventDefault(), function(XX, RX, CX, fX) {
            switch (RX.type) {
              case "togglePlay":
                XX.togglePlay();
                break;
              case "seekBy":
                XX.seekBy(RX.deltaMs);
                break;
              case "stepFrame":
                XX.stepFrame(RX.direction);
                break;
              case "setSpeed":
                XX.setSpeed(RX.speed);
                break;
              case "chapter":
                XX.goToChapter(RX.direction);
                break;
              case "toggleSkipInactive":
                XX.setSkipInactive(!CX.skipInactive);
                break;
              case "toggleFullscreen":
                QC(fX.root);
                break;
              case "toggleKeys":
                fX.toggleKeys()
            }
          }(PX, RX, NX, {
            root: XX.currentTarget,
            toggleKeys: jX
          }))
        },
        children: [(0, eX.jsxs)("div", {
          ref: iX,
          className: "brv-viewport",
          onClick: () => {
            null === PX || void 0 === PX || PX.togglePlay()
          },
          children: [null !== NX && null !== NX.notice && (0, eX.jsx)("div", {
            className: "brv-overlay",
            children: AX[NX.notice]
          }), null !== PX && TX && zX && (0, eX.jsx)(PC, {
            controller: PX,
            labels: AX
          })]
        }), null !== PX && null !== NX && (0, eX.jsxs)(eX.Fragment, {
          children: [(0, eX.jsx)(SX, {
            controller: PX,
            frames: PX.frames,
            input: PX.input,
            markers: PX.markers,
            inactiveRanges: PX.inactiveRanges,
            videoGaps: PX.videoGaps,
            labels: AX
          }), PX.chapters.length > 1 && (0, eX.jsx)("div", {
            className: "brv-chapters",
            children: PX.chapters.map((XX => (0, eX.jsxs)("button", {
              type: "button",
              className: XX === WX ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                PX.seekToPosition(PX.timeline.toPosition(XX.startMs))
              },
              children: [XX.label, " \xb7 ", QX(XX.endMs - XX.startMs)]
            }, XX.startMs)))
          }), (0, eX.jsxs)("div", {
            className: "brv-controls",
            children: [(0, eX.jsx)(bC, {
              label: NX.playing ? AX.pause : AX.play,
              onClick: () => {
                PX.togglePlay()
              },
              children: (0, eX.jsx)(NC, {
                path: NX.playing ? eC.pause : eC.play
              })
            }), (0, eX.jsxs)("span", {
              className: "brv-time",
              children: [QX(NX.positionMs), " / ", QX(NX.durationMs)]
            }), (0, eX.jsx)("select", {
              className: "brv-speed",
              value: NX.speed,
              title: `${AX.speed} (1-${FX.length})`,
              "aria-label": AX.speed,
              onChange: XX => {
                PX.setSpeed(Number(XX.target.value))
              },
              children: FX.map((XX => (0, eX.jsxs)("option", {
                value: XX,
                children: [XX, "x"]
              }, XX)))
            }), (0, eX.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": NX.skipInactive,
              title: `${AX.skipInactive} (S)`,
              onClick: () => {
                PX.setSkipInactive(!NX.skipInactive)
              },
              children: [(0, eX.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), AX.skipInactive]
            }), zX && (0, eX.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": TX,
              title: `${AX.keys} (I)`,
              onClick: jX,
              children: [(0, eX.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), AX.keys]
            }), document.fullscreenEnabled && (0, eX.jsx)(bC, {
              label: AX.fullscreen,
              onClick: () => {
                QC(LX.current)
              },
              children: (0, eX.jsx)(NC, {
                path: eC.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var uC = CX(5960);
    const jC = ["bloxd.io", window.location.hostname];

    function SC(XX) {
      let {
        gameAnalyticsId: RX,
        recordingId: CX,
        userContext: aX,
        autoPlay: nX
      } = XX;
      const {
        t: AX
      } = (0, WX.E)(), [oX, iX] = (0, fX.useState)({
        status: "loading"
      }), [LX, cX] = (0, fX.useState)(0), dX = (0, fX.useMemo)((() => function(XX) {
        return {
          play: XX("studio:replayPlay"),
          pause: XX("studio:replayPause"),
          speed: XX("studio:replaySpeed"),
          skipInactive: XX("studio:replaySkipIdle"),
          fullscreen: XX("studio:replayFullscreen"),
          tabHidden: XX("studio:replayTabHidden"),
          videoFailed: XX("studio:replayVideoFailed"),
          nothingToShow: XX("studio:replayNothingToShow"),
          videoGap: XX("studio:replayVideoGap"),
          error: XX("general:error"),
          graphicsCrash: XX("studio:replayMarkerGraphicsCrash"),
          death: XX("studio:replayMarkerDeath"),
          fps: RX => XX("studio:replayFps", {
            fps: RX
          }),
          keys: XX("studio:replayKeys"),
          unboundKey: RX => XX("studio:replayUnboundKey", {
            key: RX
          }),
          unboundKeys: RX => XX("studio:replayUnboundKeys", {
            keys: RX
          })
        }
      }(AX)), [AX]), hX = (0, fX.useMemo)((() => ({
        resourceHosts: jC,
        loadTelemetryChunk: VX.y,
        refreshUrls: async () => (0, VX.p)(await uC.e.getReplay(aX, RX, CX)),
        segmentUrls: {
          load: async XX => (await uC.e.getReplaySegmentUrls(aX, RX, CX, XX, [])).videoSegments,
          maxSequences: UX.b
        },
        telemetryUrls: {
          load: async XX => (await uC.e.getReplaySegmentUrls(aX, RX, CX, [], XX)).telemetrySegments,
          maxSequences: UX.i
        }
      })), [RX, CX]);
      return (0, fX.useEffect)((() => {
        let XX = !1;
        return iX({
          status: "loading"
        }), (0, VX.z)({
          getReplay: () => uC.e.getReplay(aX, RX, CX),
          loadDomEvents: VX.w,
          onPreparing: () => {
            iX({
              status: "preparing"
            })
          },
          wait: XX => new Promise((RX => {
            setTimeout(RX, XX)
          })),
          isCancelled: () => XX
        }).then((RX => {
          if (!XX && null !== RX) {
            const XX = (0, VX.t)(RX.replay, RX.domEvents, (XX => AX("studio:replayVisit", {
              number: XX
            })));
            iX({
              status: "loaded",
              value: XX
            })
          }
        })).catch((RX => {
          console.error("Failed to load studio replay", RX), XX || iX({
            status: "error",
            message: (0, VX.k)(RX, AX("studio:replayLoadFailed"))
          })
        })), () => {
          XX = !0
        }
      }), [RX, CX, LX]), "loading" === oX.status ? (0, eX.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, eX.jsx)(JX.c, {})
      }) : "preparing" === oX.status ? (0, eX.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, eX.jsx)(JX.c, {}), AX("studio:replayPreparing")]
      }) : "error" === oX.status ? (0, eX.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [oX.message, (0, eX.jsx)(pX.R, {
          onClick: () => {
            cX((XX => XX + 1))
          },
          children: AX("general:tryAgain")
        })]
      }) : (0, eX.jsx)(TC, {
        className: "StudioReplayPlayer",
        data: oX.value,
        labels: dX,
        options: hX,
        autoPlay: nX || LX > 0
      })
    }

    function zC(XX) {
      let {
        onPlay: RX
      } = XX;
      const {
        t: CX
      } = (0, WX.E)();
      return (0, eX.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": CX("general:play"),
        onClick: RX,
        children: (0, eX.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, eX.jsx)(BX.c, {
            name: "play"
          })
        })
      })
    }
    const WC = VX.L.replay,
      ZC = VX.L.filters,
      JC = VX.L.endedAt,
      pC = {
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
      BC = {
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

    function VC(XX) {
      let {
        item: RX,
        selected: CX,
        onSelect: fX
      } = XX;
      const {
        t: aX
      } = (0, WX.E)(), AX = (0, VX.l)(RX);
      return (0, eX.jsxs)("button", {
        type: "button",
        className: nX()("StudioReplayListItem", {
          StudioReplayListItemSelected: CX
        }),
        onClick: fX,
        children: [(0, eX.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, eX.jsx)("span", {
            children: (0, VX.i)(RX.startedAtMs)
          }), (0, eX.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: QX(RX.inGameDurationMs)
          })]
        }), AX.length > 0 && (0, eX.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: AX.map((XX => (0, eX.jsx)("span", {
            className: nX()("StudioReplayTag", `StudioReplayTag-${XX}`),
            children: aX(BC[XX])
          }, XX)))
        })]
      })
    }

    function MC(XX) {
      let {
        gameAnalyticsId: RX,
        userContext: CX,
        availability: fX
      } = XX;
      const {
        t: aX
      } = (0, WX.E)();
      return "on" === fX ? (0, eX.jsx)(UC, {
        gameAnalyticsId: RX,
        userContext: CX
      }) : "failed" === fX ? (0, eX.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, eX.jsx)(BX.c, {
          name: "face-dizzy"
        }), aX("studio:replaysStartFailed"), (0, eX.jsx)(pX.R, {
          onClick: () => {
            zX.d.startNow()
          },
          children: aX("general:tryAgain")
        })]
      }) : (0, eX.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, eX.jsx)(JX.c, {})
      })
    }

    function UC(XX) {
      var RX, CX;
      let {
        gameAnalyticsId: aX,
        userContext: AX
      } = XX;
      const {
        t: oX
      } = (0, WX.E)(), iX = function(XX, RX) {
        const {
          t: CX
        } = (0, WX.E)(), [aX, nX] = (0, fX.useState)({
          status: "loading"
        });
        return (0, fX.useEffect)((() => {
          let fX = !1;
          return nX({
            status: "loading"
          }), uC.e.listReplays(RX, XX).then((XX => {
            fX || nX({
              status: "loaded",
              value: XX
            })
          })).catch((XX => {
            console.error("Failed to list studio replays", XX), fX || nX({
              status: "error",
              message: (0, VX.k)(XX, CX("studio:replaysLoadFailed"))
            })
          })), () => {
            fX = !0
          }
        }), [XX]), aX
      }(aX, AX), [LX, cX] = (0, ZX.l)(), dX = (0, VX.G)(LX.get(ZC)), hX = (0, VX.E)(LX.get(JC)), PX = LX.get(WC), GX = "loaded" === iX.status ? (0, VX.c)(iX.value.recordings, dX, hX) : [], NX = "loaded" === iX.status ? (0, VX.O)(iX.value.recordings, GX, PX) : [], bX = null !== (RX = null !== PX && void 0 !== PX ? PX : null === (CX = NX[0]) || void 0 === CX ? void 0 : CX.recordingId) && void 0 !== RX ? RX : null, [QX, TX] = (0, fX.useState)(PX), [uX, jX] = (0, fX.useState)(!1), SX = (0, fX.useRef)(null), zX = (0, fX.useRef)(null !== PX), UX = (0, fX.useRef)(null);

      function FX(XX) {
        XX === QX && XX === bX || (UX.current = null, zX.current = !0, jX(!0), TX(XX), cX((RX => {
          (0, ZX.h)(RX, WC, XX)
        }), {
          push: !0
        }))
      }

      function xX(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        bX !== QX && (UX.current = bX), cX((CX => {
          (0, ZX.h)(CX, WC, bX), (0, ZX.h)(CX, ZC, (0, VX.f)(XX)), RX && (0, ZX.h)(CX, JC, null)
        }))
      }
      if ((0, fX.useEffect)((() => {
          null !== PX && PX !== UX.current && TX(PX)
        }), [PX]), (0, fX.useEffect)((() => {
          zX.current && null !== SX.current && (zX.current = !1, SX.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [QX, iX.status]), "loading" === iX.status) return (0, eX.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, eX.jsx)(JX.c, {})
      });
      if ("error" === iX.status) return (0, eX.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, eX.jsx)(BX.c, {
          name: "face-dizzy"
        }), iX.message]
      });
      const {
        recordings: yX,
        dailyQuota: kX
      } = iX.value;
      if (0 === yX.length) return (0, eX.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, eX.jsx)(BX.c, {
          name: "video"
        }), oX(0 === kX ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const mX = VX.J.filter((XX => yX.some((RX => (0, VX.B)(RX, XX))))),
        vX = bX !== QX;
      return (0, eX.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, eX.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== hX && (0, eX.jsxs)(pX.R, {
            active: !0,
            onClick: () => {
              xX(dX, !0)
            },
            children: [oX("studio:replaysFilterEndedAt", {
              minutes: (0, MX.v)(hX.minute, hX.orLonger ? hX.minute : 1 / 0)
            }), (0, eX.jsx)(BX.c, {
              name: "xmark"
            })]
          }), mX.map((XX => (0, eX.jsx)(pX.R, {
            active: dX.includes(XX),
            onClick: () => {
              ! function(XX) {
                xX(dX.includes(XX) ? dX.filter((RX => RX !== XX)) : [...dX, XX])
              }(XX)
            },
            children: oX(pC[XX])
          }, XX))), kX > 0 && (0, eX.jsx)("span", {
            className: "StudioReplaysQuota",
            children: oX("studio:replaysQuota", {
              count: kX
            })
          })]
        }), (0, eX.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, eX.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === GX.length && (0, eX.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [oX("studio:replaysNoMatch"), (0, eX.jsx)(pX.R, {
                onClick: () => {
                  xX([], !0)
                },
                children: oX("studio:replaysClearFilters")
              })]
            }), NX.map((XX => (0, eX.jsx)(VC, {
              item: XX,
              selected: XX.recordingId === bX,
              onSelect: () => {
                FX(XX.recordingId)
              }
            }, XX.recordingId)))]
          }), null !== bX && (0, eX.jsxs)("div", {
            ref: SX,
            className: nX()("StudioReplayViewer", {
              StudioReplayViewerWaiting: vX
            }),
            children: [!vX && (0, eX.jsx)(SC, {
              gameAnalyticsId: aX,
              recordingId: bX,
              userContext: AX,
              autoPlay: uX
            }, bX), vX && (0, eX.jsx)(zC, {
              onPlay: () => {
                FX(bX)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);