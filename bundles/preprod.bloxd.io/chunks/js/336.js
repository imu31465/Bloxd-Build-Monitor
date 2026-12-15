export const id = 336;
export const ids = [336];
export const modules = {
  43763: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => NF
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD);
    const xD = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      dD = 3e3;

    function uD(DD) {
      return DD.down && DD.inPlay && !DD.bound
    }

    function pD(DD, JD) {
      let FD = 0,
        kD = DD.length;
      for (; FD < kD;) {
        const sD = FD + kD >> 1;
        DD[sD].atMs <= JD ? FD = sD + 1 : kD = sD
      }
      return FD - 1
    }

    function zD(DD) {
      let {
        code: JD,
        unbound: FD
      } = DD;
      return `${JD}:${FD}`
    }

    function jD(DD, JD) {
      return JD[1] - DD[1] || (DD[0] < JD[0] ? -1 : 1)
    }
    const tD = {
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

    function eD(DD) {
      var JD;
      const FD = tD[DD];
      if (void 0 !== FD) return FD;
      const kD = null !== (JD = /^(?:Key|Digit)(.)$/.exec(DD)) && void 0 !== JD ? JD : /^Numpad(.+)$/.exec(DD);
      return null !== kD ? DD.startsWith("Numpad") ? `Num ${kD[1]}` : kD[1] : DD
    }
    const yD = 250,
      hD = 60;
    var rD = FD(1349);
    const GD = 6;

    function BD(DD) {
      const JD = Math.max(0, Math.floor(DD / 1e3)),
        FD = Math.floor(JD / 3600),
        kD = Math.floor(JD % 3600 / 60),
        sD = String(JD % 60).padStart(2, "0");
      return FD > 0 ? `${FD}:${String(kD).padStart(2,"0")}:${sD}` : `${kD}:${sD}`
    }

    function LD(DD, JD) {
      return getComputedStyle(DD).getPropertyValue(JD).trim()
    }

    function SD(DD, JD) {
      switch (DD.kind) {
        case "note":
          return DD.label;
        case "hidden":
          return JD.tabHidden;
        default:
          return JD[DD.kind]
      }
    }

    function fD(DD) {
      let {
        draw: JD,
        className: FD
      } = DD;
      const sD = (0, kD.useRef)(null);
      return (0, kD.useEffect)((() => {
        const DD = sD.current,
          FD = DD.getContext("2d");
        if (null === JD || null === FD) return;
        const {
          clientWidth: kD,
          clientHeight: UD
        } = DD, xD = window.devicePixelRatio;
        DD.width = Math.round(kD * xD), DD.height = Math.round(UD * xD), FD.setTransform(xD, 0, 0, xD, 0, 0), JD(FD, kD, UD, DD)
      }), [JD]), (0, rD.jsx)("canvas", {
        ref: sD,
        className: FD
      })
    }

    function nD(DD) {
      let {
        controller: JD,
        frames: FD,
        input: sD,
        markers: UD,
        inactiveRanges: xD,
        videoGaps: pD,
        labels: zD
      } = DD;
      const {
        timeline: tD
      } = JD, nD = (0, kD.useRef)(null), [qD, ID] = (0, kD.useState)(0), [cD, CD] = (0, kD.useState)(null), ZD = (0, kD.useRef)(null), VD = Math.max(1, tD.durationMs);
      ! function(DD, JD, FD) {
        (0, kD.useEffect)((() => {
          let kD = 0,
            sD = NaN;
          const UD = () => {
            var xD;
            kD = requestAnimationFrame(UD);
            const dD = (null !== (xD = JD.current) && void 0 !== xD ? xD : DD.getPositionMs()) / Math.max(1, DD.timeline.durationMs) * 100;
            dD !== sD && (sD = dD, FD.current.style.setProperty("--brv-position", `${dD}%`))
          };
          return UD(), () => {
            cancelAnimationFrame(kD)
          }
        }), [DD])
      }(JD, ZD, nD), (0, kD.useEffect)((() => {
        const DD = nD.current,
          JD = new ResizeObserver((() => {
            ID(DD.clientWidth)
          }));
        return JD.observe(DD), () => {
          JD.disconnect()
        }
      }), []);
      const bD = (0, kD.useMemo)((() => 0 === qD ? null : function(DD, JD, FD) {
          const kD = Math.max(1, Math.min(FD, Math.floor(JD.durationMs / yD))),
            sD = JD.durationMs / kD,
            UD = new Array(kD).fill(0);
          for (const xD of DD) JD.contains(xD.atMs) && UD[Math.min(kD - 1, Math.floor(JD.toPosition(xD.atMs) / sD))]++;
          return {
            bucketMs: sD,
            fps: UD.map((DD => 0 === DD ? null : 1e3 * DD / sD))
          }
        }(FD, tD, Math.round(qD))), [FD, tD, qD]),
        TD = JD.lowFps,
        iD = (0, kD.useMemo)((() => null === bD ? null : (DD, JD, FD, kD) => {
          ! function(DD, JD, FD, kD, sD, UD) {
            DD.clearRect(0, 0, FD, kD);
            const xD = FD / JD.fps.length;
            JD.fps.forEach(((JD, FD) => {
              if (null === JD) return;
              const dD = Math.max(1, Math.min(JD, hD) / hD * kD);
              DD.fillStyle = JD < sD ? UD.lowFps : UD.fps, DD.fillRect(FD * xD, kD - dD, Math.max(1, xD), dD)
            }))
          }(DD, bD, JD, FD, TD, {
            fps: LD(kD, "--brv-fps"),
            lowFps: LD(kD, "--brv-low-fps")
          })
        }), [bD, TD]),
        mD = (0, kD.useMemo)((() => {
          if (0 === qD || !sD.inputRecorded) return null;
          const DD = function(DD, JD, FD) {
            const kD = Math.max(1, JD.durationMs) / FD,
              sD = new Array(FD).fill(0),
              UD = new Array(FD).fill(0);
            for (const xD of DD) {
              if (!xD.down || !JD.contains(xD.atMs)) continue;
              const DD = Math.min(FD - 1, Math.floor(JD.toPosition(xD.atMs) / kD));
              sD[DD]++, uD(xD) && UD[DD]++
            }
            return {
              presses: sD,
              unbound: UD
            }
          }(sD.keys, tD, Math.max(1, Math.round(qD)));
          return (JD, FD, kD, sD) => {
            ! function(DD, JD, FD, kD, sD) {
              DD.clearRect(0, 0, FD, kD);
              const UD = FD / JD.presses.length;
              JD.presses.forEach(((FD, xD) => {
                if (0 === FD) return;
                const dD = JD.unbound[xD] > 0;
                DD.globalAlpha = dD ? 1 : Math.min(1, .35 + .15 * FD), DD.fillStyle = dD ? sD.unbound : sD.presses, DD.fillRect(xD * UD, 0, Math.max(dD ? 2 : 1, UD), kD)
              })), DD.globalAlpha = 1
            }(JD, DD, FD, kD, {
              presses: LD(sD, "--brv-key-press"),
              unbound: LD(sD, "--brv-key-unbound")
            })
          }
        }), [sD, tD, qD]),
        KD = (0, kD.useMemo)((() => function(DD) {
          const JD = [];
          for (const kD of DD) {
            var FD;
            if (!uD(kD)) continue;
            let DD = JD.at(-1);
            (void 0 === DD || kD.atMs - DD.endMs > dD) && (DD = {
              startMs: kD.atMs,
              endMs: kD.atMs,
              counts: new Map
            }, JD.push(DD)), DD.endMs = kD.atMs, DD.counts.set(kD.code, (null !== (FD = DD.counts.get(kD.code)) && void 0 !== FD ? FD : 0) + 1)
          }
          return JD.map((DD => {
            let {
              startMs: JD,
              endMs: FD,
              counts: kD
            } = DD;
            return {
              startMs: JD,
              endMs: FD,
              keys: [...kD].sort(jD)
            }
          }))
        }(sD.keys.filter((DD => tD.contains(DD.atMs))))), [sD.keys, tD]),
        ED = DD => tD.toPosition(DD) / VD * 100,
        YD = DD => ED(DD) / 100 * qD,
        MD = DD => {
          const JD = nD.current.getBoundingClientRect();
          return {
            px: DD - JD.left,
            positionMs: Math.max(0, Math.min(JD.width, DD - JD.left)) / JD.width * VD
          }
        },
        ND = null === cD || 0 === qD ? null : {
          px: cD,
          positionMs: Math.max(0, Math.min(qD, cD)) / qD * VD
        },
        aD = null === ND || null === bD ? null : function(DD, JD) {
          const FD = Math.max(0, Math.min(DD.fps.length - 1, Math.floor(JD / DD.bucketMs))),
            kD = DD.fps[FD];
          return null === kD ? null : Math.round(kD)
        }(bD, ND.positionMs),
        RD = null !== ND && pD.some((DD => ND.px >= YD(DD.startMs) && ND.px < YD(DD.endMs))),
        HD = null === ND ? void 0 : UD.find((DD => {
          var JD;
          return ND.px >= YD(DD.atMs) - GD && ND.px <= YD(null !== (JD = DD.endMs) && void 0 !== JD ? JD : DD.atMs) + GD
        })),
        oD = null === ND ? void 0 : KD.find((DD => ND.px >= YD(DD.startMs) - GD && ND.px <= YD(DD.endMs) + GD));
      return (0, rD.jsxs)("div", {
        ref: nD,
        className: sD.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: DD => {
          DD.currentTarget.setPointerCapture(DD.pointerId);
          const JD = MD(DD.clientX);
          CD(JD.px), ZD.current = JD.positionMs
        },
        onPointerMove: DD => {
          const JD = MD(DD.clientX);
          CD(JD.px), null !== ZD.current && (ZD.current = JD.positionMs)
        },
        onPointerUp: DD => {
          null !== ZD.current && (JD.seekToPosition(MD(DD.clientX).positionMs), ZD.current = null)
        },
        onPointerCancel: () => {
          ZD.current = null, CD(null)
        },
        onPointerLeave: () => {
          CD(null)
        },
        children: [(0, rD.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, rD.jsx)(fD, {
            draw: iD,
            className: "brv-seekbar-canvas"
          }), xD.map((DD => {
            const JD = ED(DD.startMs);
            return (0, rD.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${JD}%`,
                width: ED(DD.endMs) - JD + "%"
              }
            }, DD.startMs)
          })), pD.map((DD => {
            const JD = ED(DD.startMs);
            return (0, rD.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${JD}%`,
                width: ED(DD.endMs) - JD + "%"
              }
            }, DD.startMs)
          })), (0, rD.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== ND && (0, rD.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: ND.px
            }
          })]
        }), sD.inputRecorded && (0, rD.jsx)(fD, {
          draw: mD,
          className: "brv-seekbar-input"
        }), (0, rD.jsx)("div", {
          className: "brv-seekbar-markers",
          children: UD.map(((DD, JD) => {
            var FD;
            const kD = ED(DD.atMs),
              sD = void 0 !== DD.endMs;
            return (0, rD.jsx)("div", {
              className: `brv-marker brv-marker-${DD.kind}${sD?" brv-marker-range":""}`,
              style: {
                left: `${kD}%`,
                width: sD ? ED(null !== (FD = DD.endMs) && void 0 !== FD ? FD : DD.atMs) - kD + "%" : void 0
              }
            }, JD)
          }))
        }), (0, rD.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== ND && (0, rD.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: ND.px
          },
          children: [BD(ND.positionMs), null !== aD && ` \xb7 ${zD.fps(aD)}`, void 0 !== HD && ` \xb7 ${SD(HD,zD)}`, RD && ` \xb7 ${zD.videoGap}`, void 0 !== oD && ` \xb7 ${zD.unboundKeys((gD=oD.keys,gD.map((DD=>{let[JD,FD]=DD;return FD>1?`${eD(JD)} \xd7${FD}`:eD(JD)})).join(", ")))}`]
        })]
      });
      var gD
    }
    var qD = FD(6986),
      ID = FD(1447),
      cD = FD(6774),
      CD = FD(1875),
      ZD = FD(1862),
      VD = FD(1788),
      bD = FD(9336),
      TD = FD(7815),
      iD = FD(7806);
    const mD = [.5, 1, 2, 4, 8, 16];
    var KD = FD(43765);

    function ED(DD) {
      const JD = DD.filter((DD => DD.endMs > DD.startMs)).sort(((DD, JD) => DD.startMs - JD.startMs)),
        FD = [];
      for (const kD of JD) {
        const DD = FD.at(-1);
        void 0 !== DD && kD.startMs <= DD.endMs ? DD.endMs = Math.max(DD.endMs, kD.endMs) : FD.push({
          ...kD
        })
      }
      return FD
    }
    class YD {
      constructor(DD) {
        this.xt = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.xt = ED(DD), this.positionStarts = [];
        let JD = 0;
        for (const FD of this.xt) this.positionStarts.push(JD), JD += FD.endMs - FD.startMs;
        this.durationMs = JD
      }
      get startMs() {
        var DD, JD;
        return null !== (DD = null === (JD = this.xt[0]) || void 0 === JD ? void 0 : JD.startMs) && void 0 !== DD ? DD : 0
      }
      get endMs() {
        var DD, JD;
        return null !== (DD = null === (JD = this.xt.at(-1)) || void 0 === JD ? void 0 : JD.endMs) && void 0 !== DD ? DD : 0
      }
      toPosition(DD) {
        for (let JD = 0; JD < this.xt.length; JD++) {
          const FD = this.xt[JD];
          if (DD < FD.endMs) return this.positionStarts[JD] + Math.max(0, DD - FD.startMs)
        }
        return this.durationMs
      }
      toTime(DD) {
        const JD = Math.max(0, Math.min(this.durationMs, DD));
        for (let FD = this.xt.length - 1; FD >= 0; FD--)
          if (JD >= this.positionStarts[FD]) return this.xt[FD].startMs + (JD - this.positionStarts[FD]);
        return this.startMs
      }
      contains(DD) {
        return this.xt.some((JD => DD >= JD.startMs && DD < JD.endMs))
      }
      nextPlayableTime(DD) {
        for (const JD of this.xt) {
          if (DD < JD.startMs) return JD.startMs;
          if (DD < JD.endMs) return DD
        }
        return null
      }
    }

    function MD(DD) {
      return [...DD].sort(((DD, JD) => DD.startMs - JD.startMs))
    }

    function ND(DD, JD) {
      let FD = 1 / 0,
        kD = -1 / 0;
      const sD = DD => {
        FD = Math.min(FD, DD), kD = Math.max(kD, DD)
      };
      for (const UD of [...DD.videoSegments, ...DD.telemetryChunks]) sD(UD.startMs), sD(UD.endMs);
      for (const UD of DD.domEvents) sD(JD.toEpoch(UD.timestamp));
      return FD < kD ? {
        startMs: FD,
        endMs: kD
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class aD {
      constructor(DD, JD) {
        this.wallNowMs = JD, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = DD, this.anchorWallMs = JD()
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
      timeAtWall(DD) {
        return this.playingState ? this.anchorTimeMs + (DD - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(DD) {
        this.anchorTimeMs = DD, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(DD) {
        this.reanchor(), this.speedState = DD
      }
      reanchor() {
        const DD = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(DD), this.anchorWallMs = DD
      }
    }
    const RD = "bloxd-clock";
    class HD {
      constructor(DD) {
        this.samples = void 0, this.samples = [];
        for (const FD of DD) {
          var JD;
          const DD = FD.data;
          FD.type === KD.b.Custom && (null === DD || void 0 === DD ? void 0 : DD.tag) === RD && "number" === typeof(null === (JD = DD.payload) || void 0 === JD ? void 0 : JD.epochMs) && this.samples.push({
            domMs: FD.timestamp,
            offsetMs: DD.payload.epochMs - FD.timestamp
          })
        }
        this.samples.sort(((DD, JD) => DD.domMs - JD.domMs))
      }
      toEpoch(DD) {
        return DD + this.offsetAtDom(DD)
      }
      toDom(DD) {
        return DD - this.offsetAtDom(DD)
      }
      offsetAtDom(DD) {
        var JD, FD;
        let kD = 0,
          sD = this.samples.length - 1;
        for (; kD < sD;) {
          const JD = Math.ceil((kD + sD) / 2);
          this.samples[JD].domMs <= DD ? kD = JD : sD = JD - 1
        }
        return null !== (JD = null === (FD = this.samples[kD]) || void 0 === FD ? void 0 : FD.offsetMs) && void 0 !== JD ? JD : 0
      }
    }
    const oD = new Set([KD.d.MouseMove, KD.d.MouseInteraction, KD.d.Scroll, KD.d.Input, KD.d.TouchMove, KD.d.Drag]),
      gD = "bloxd-active",
      vD = "player_death",
      PD = "error",
      lD = {
        $exception: "error",
        [PD]: "error",
        death: "death",
        [vD]: "death"
      };

    function OD(DD, JD, FD) {
      return function(DD, JD) {
        const FD = [];
        for (const kD of DD) {
          let DD = kD.startMs;
          for (const sD of JD) sD.endMs <= DD || sD.startMs >= kD.endMs || (sD.startMs > DD && FD.push({
            startMs: DD,
            endMs: sD.startMs
          }), DD = Math.max(DD, sD.endMs));
          DD < kD.endMs && FD.push({
            startMs: DD,
            endMs: kD.endMs
          })
        }
        return FD
      }(function(DD) {
        const JD = [];
        for (const FD of DD) {
          const DD = JD.at(-1);
          void 0 !== DD && FD.atMs - DD.endMs <= 5e3 ? DD.endMs = FD.atMs : JD.push({
            startMs: FD.atMs,
            endMs: FD.atMs
          })
        }
        return JD
      }(DD), ED([...JD, ...FD])).filter((DD => DD.endMs - DD.startMs >= 1e3))
    }

    function QD(DD) {
      var JD, FD, kD;
      return DD.type === KD.b.IncrementalSnapshot ? oD.has(null !== (FD = null === (kD = DD.data) || void 0 === kD ? void 0 : kD.source) && void 0 !== FD ? FD : -1) : DD.type === KD.b.Custom && (null === (JD = DD.data) || void 0 === JD ? void 0 : JD.tag) === gD
    }
    const XD = {
        [KD.f.MouseDown]: "mouse",
        [KD.f.TouchStart]: "touch"
      },
      wD = {
        [KD.f.MouseUp]: "mouse",
        [KD.f.TouchEnd]: "touch",
        [KD.f.TouchCancel]: "touch"
      };

    function WD(DD) {
      var JD, FD;
      const kD = DD.data;
      if (DD.type !== KD.b.IncrementalSnapshot || (null === kD || void 0 === kD ? void 0 : kD.source) !== KD.d.MouseInteraction) return null;
      const sD = XD[null !== (JD = kD.type) && void 0 !== JD ? JD : -1],
        UD = null !== sD && void 0 !== sD ? sD : wD[null !== (FD = kD.type) && void 0 !== FD ? FD : -1];
      return void 0 === UD ? null : {
        kind: 1 === kD.pointerType ? "touch" : UD,
        change: void 0 === sD ? -1 : 1
      }
    }

    function AD(DD) {
      var JD;
      return DD.type === KD.b.IncrementalSnapshot && (null === (JD = DD.data) || void 0 === JD ? void 0 : JD.source) === KD.d.Scroll
    }

    function DJ(DD, JD, FD) {
      const kD = [],
        sD = {},
        UD = (DD, JD) => {
          const FD = sD[DD];
          void 0 !== FD && (kD.push({
            startMs: FD.sinceMs,
            endMs: Math.min(JD, FD.sinceMs + 6e4)
          }), delete sD[DD])
        };
      let xD = 0;
      const dD = DD => {
        for (; xD < FD.length && FD[xD].startMs <= DD; xD++) UD("mouse", FD[xD].startMs), UD("touch", FD[xD].startMs)
      };
      for (const uD of DD) {
        const DD = JD.toEpoch(uD.timestamp);
        dD(DD);
        for (const JD of ["mouse", "touch"]) void 0 !== sD[JD] && DD - sD[JD].sinceMs > 6e4 && UD(JD, DD);
        if (AD(uD)) UD("touch", DD);
        else {
          const JD = WD(uD),
            FD = null === JD ? void 0 : sD[JD.kind];
          1 === (null === JD || void 0 === JD ? void 0 : JD.change) && void 0 === FD ? sD[JD.kind] = {
            count: 1,
            sinceMs: DD
          } : null !== JD && void 0 !== FD && (FD.count += JD.change, 0 === FD.count && UD(JD.kind, DD))
        }
        QD(uD) && kD.push({
          startMs: DD,
          endMs: DD
        })
      }
      return dD(1 / 0), UD("mouse", 1 / 0), UD("touch", 1 / 0), kD.sort(((DD, JD) => DD.startMs - JD.startMs))
    }

    function JJ(DD, JD) {
      const FD = [];
      for (const xD of DD)
        if (xD.type === KD.b.Custom) {
          var kD;
          const DD = null === (kD = xD.data) || void 0 === kD ? void 0 : kD.tag,
            sD = void 0 === DD ? void 0 : lD[DD];
          void 0 !== sD && FD.push({
            kind: sD,
            atMs: JD.toEpoch(xD.timestamp)
          })
        } else if (xD.type === KD.b.Plugin) {
        var sD, UD;
        const DD = xD.data;
        "rrweb/console@1" !== (null === DD || void 0 === DD ? void 0 : DD.plugin) || "error" !== (null === (sD = DD.payload) || void 0 === sD ? void 0 : sD.level) && "assert" !== (null === (UD = DD.payload) || void 0 === UD ? void 0 : UD.level) || FD.push({
          kind: "error",
          atMs: JD.toEpoch(xD.timestamp)
        })
      }
      return FD
    }
    const FJ = 3e6;
    class kJ {
      constructor(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FJ;
        this.fetchUrls = DD, this.onUrls = JD, this.wallNowMs = FD, this.refreshableAfterMs = kD, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = FD()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const DD = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        DD > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), DD) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(DD) {
        this.inFlight = !0;
        const JD = this.wallNowMs();
        this.lastRefreshWallMs = JD;
        let FD = !1;
        DD().then((DD => {
          this.destroyed || (this.urlsFetchedAtWallMs = JD, this.onUrls(DD))
        })).catch((DD => {
          console.error("Failed to refresh the replay's URLs.", DD), FD = !0
        })).finally((() => {
          this.inFlight = !1, FD && this.request()
        }))
      }
    }
    class sJ {
      constructor(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FJ;
        this.source = DD, this.description = JD, this.wallNowMs = FD, this.refreshableAfterMs = kD, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(DD) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const JD = this.wallNowMs();
        for (const FD of DD) this.entries.set(FD.sequence, {
          urls: FD,
          fetchedAtWallMs: JD
        })
      }
      get(DD) {
        const JD = this.getFresh(DD);
        return null !== JD ? JD : null === this.source || this.unavailable.has(DD) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(DD) {
        return null === this.getFresh(DD) && !this.unavailable.has(DD)
      }
      request(DD) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const JD = DD.filter((DD => this.needs(DD)));
        JD.length > 0 && this.fetch(this.source, JD.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(DD) {
        const JD = this.entries.get(DD);
        return void 0 === JD ? null : null === this.source || this.wallNowMs() - JD.fetchedAtWallMs < this.refreshableAfterMs ? JD.urls : null
      }
      fetch(DD, JD) {
        this.inFlight = !0;
        const FD = this.wallNowMs();
        DD.load(JD).then((DD => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const kD = new Set;
          for (const JD of DD) this.entries.set(JD.sequence, {
            urls: JD,
            fetchedAtWallMs: FD
          }), kD.add(JD.sequence);
          for (const FD of JD) kD.has(FD) || (console.warn(`Replay sequence ${FD} has no ${this.description}.`), this.unavailable.add(FD))
        })).catch((DD => {
          console.error(`Failed to fetch the replay's ${this.description}.`, DD), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class UJ {
      constructor(DD, JD, FD, kD) {
        let sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          UD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          xD = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : FJ;
        this.load = JD, this.onLoaded = FD, this.onFailed = kD, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = xJ([]), this.hidden = [], this.destroyed = !1, this.chunks = [...DD].sort(((DD, JD) => DD.startMs - JD.startMs)).map((DD => ({
          chunk: DD,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new sJ(sD, "telemetry URLs", UD, xD), this.urls.reset(pJ(DD))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((DD => "loaded" === DD.status)).length
      }
      update(DD, JD, FD) {
        if (null === this.load || this.destroyed) return;
        const kD = JD.toPosition(DD),
          sD = JD.toTime(kD - 1e4),
          UD = JD.toTime(kD + 6e4 * Math.max(1, FD)),
          xD = JD.toTime(kD + 12e4 * Math.max(1, FD)),
          dD = this.chunks.filter((DD => "idle" === DD.status && DD.chunk.endMs >= sD && DD.chunk.startMs <= xD)).sort(((JD, FD) => zJ(DD, JD.chunk) - zJ(DD, FD.chunk)));
        this.urls.request(dD.flatMap((DD => {
          var JD;
          let {
            chunk: FD
          } = DD;
          return null !== (JD = FD.sequence) && void 0 !== JD ? JD : []
        })));
        for (const uD of dD) {
          if (this.loading >= 3) return;
          const DD = uD.chunk.startMs <= UD ? this.getUrl(uD.chunk) : null;
          null !== DD && this.startLoad(uD, DD, this.load)
        }
      }
      replaceUrls(DD) {
        this.urls.reset(pJ(DD));
        for (const JD of this.chunks) {
          const FD = DD.find((DD => DD.startMs === JD.chunk.startMs && DD.endMs === JD.chunk.endMs));
          void 0 !== FD && (JD.chunk = FD, "failed" === JD.status && (JD.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(DD) {
        var JD;
        if (void 0 === DD.sequence) return null !== (JD = DD.url) && void 0 !== JD ? JD : null;
        const FD = this.urls.get(DD.sequence);
        return "string" === typeof FD ? null : FD.url
      }
      startLoad(DD, JD, FD) {
        DD.status = "loading", DD.attempts++, this.loading++, FD(JD).then((JD => {
          this.destroyed || (DD.status = "loaded", DD.telemetry = JD, this.merge(), this.onLoaded())
        })).catch((JD => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${DD.chunk.startMs}-${DD.chunk.endMs}.`, JD), DD.status = DD.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const DD = function(DD) {
          const JD = [];
          let FD = !1;
          for (const kD of DD) {
            const DD = JD.at(-1);
            if (null === kD.telemetry) {
              FD = !1;
              continue
            }
            const sD = dJ(kD.telemetry, kD.chunk);
            void 0 !== DD && FD && kD.chunk.startMs <= DD.endMs + 1e3 ? (DD.telemetry.push(sD), DD.endMs = kD.chunk.endMs) : (JD.push({
              telemetry: [sD],
              endMs: kD.chunk.endMs
            }), FD = !0)
          }
          return JD.map((DD => ({
            telemetry: uJ(xJ(DD.telemetry), DD.endMs),
            endMs: DD.endMs
          })))
        }(this.chunks);
        this.merged = xJ(DD.map((DD => DD.telemetry))), this.hidden = DD.flatMap((DD => function(DD, JD) {
          const FD = [];
          let kD = null;
          for (const {
              atMs: sD,
              event: UD
            }
            of DD.events) "hidden" === UD && null === kD ? kD = sD : "visible" === UD && null !== kD && (FD.push({
            startMs: kD,
            endMs: sD
          }), kD = null);
          return null !== kD && FD.push({
            startMs: kD,
            endMs: JD
          }), ED(FD)
        }(DD.telemetry, DD.endMs)))
      }
    }

    function xJ(DD) {
      return {
        inputRecorded: DD.some((DD => DD.keys.length > 0)),
        frames: DD.flatMap((DD => DD.frames)),
        states: DD.flatMap((DD => DD.states)),
        events: DD.flatMap((DD => DD.events)),
        actions: DD.flatMap((DD => DD.actions)),
        keys: DD.flatMap((DD => DD.keys))
      }
    }

    function dJ(DD, JD) {
      const {
        actions: FD
      } = DD;
      return !DD.inputRecorded || FD.length > 0 && FD[0].atMs <= JD.startMs + 1 ? DD : {
        ...DD,
        actions: [{
          atMs: JD.startMs,
          bits: 0
        }, ...FD]
      }
    }

    function uJ(DD, JD) {
      const FD = DD.actions.at(-1);
      return void 0 === FD || 0 === FD.bits ? DD : {
        ...DD,
        actions: [...DD.actions, {
          atMs: JD,
          bits: 0
        }]
      }
    }

    function pJ(DD) {
      return DD.flatMap((DD => {
        let {
          sequence: JD,
          url: FD
        } = DD;
        return void 0 === JD || void 0 === FD ? [] : [{
          sequence: JD,
          url: FD
        }]
      }))
    }

    function zJ(DD, JD) {
      return DD < JD.startMs ? JD.startMs - DD : DD > JD.endMs ? 2 * (DD - JD.endMs) : 0
    }
    class jJ {
      constructor(DD, JD, FD, kD) {
        this.data = DD, this.domClock = JD, this.timeline = FD, this.options = kD, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new UJ(DD.telemetryChunks, kD.loadTelemetryChunk, (() => {
          this.rebuild()
        }), kD.onTelemetryFailed, kD.telemetryUrls), this.rebuild()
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
      update(DD, JD) {
        this.telemetry.update(DD, this.timeline, JD)
      }
      replaceTelemetryUrls(DD) {
        this.telemetry.replaceUrls(DD)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(DD) {
        return this.telemetry.hiddenRanges.some(tJ(DD))
      }
      isVideoGapAt(DD) {
        return this.videoGapRanges.some(tJ(DD))
      }
      rebuild() {
        const DD = this.telemetry.telemetry,
          JD = this.telemetry.hiddenRanges;
        var FD, kD;
        this.videoGapRanges = OD(DD.frames, this.data.videoSegments, JD), null !== this.activity && (FD = this.activity.hidden, kD = JD, FD.length === kD.length && FD.every(((DD, JD) => DD.startMs === kD[JD].startMs && DD.endMs === kD[JD].endMs))) || (this.activity = {
          hidden: JD,
          xt: DJ(this.data.domEvents, this.domClock, JD)
        }), this.inactiveRangeList = function(DD, JD, FD, kD) {
          const sD = [...JD];
          if (DD.length > 0) {
            let JD = FD.startMs;
            for (const UD of [...DD, {
                startMs: FD.endMs,
                endMs: FD.endMs
              }]) {
              const DD = UD.startMs - 1e3;
              DD - JD >= kD && sD.push({
                startMs: JD,
                endMs: DD
              }), JD = Math.max(JD, UD.endMs)
            }
          }
          return ED(sD).filter((DD => DD.endMs - DD.startMs >= kD))
        }(this.activity.xt, JD, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(DD) {
          const {
            timeline: JD
          } = DD;
          return [...JJ(DD.domEvents, DD.domClock), ...DD.telemetry.events.filter((DD => {
            let {
              event: JD
            } = DD;
            return "contextLost" === JD
          })).map((DD => {
            let {
              atMs: JD
            } = DD;
            return {
              kind: "graphicsCrash",
              atMs: JD
            }
          })), ...DD.hidden.map((DD => ({
            kind: "hidden",
            atMs: DD.startMs,
            endMs: DD.endMs
          }))), ...DD.extraMarkers].filter((DD => DD.atMs >= JD.startMs && DD.atMs <= JD.endMs && (JD.contains(DD.atMs) || JD.contains(DD.atMs - 1)))).sort(((DD, JD) => DD.atMs - JD.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: DD,
          extraMarkers: this.data.markers,
          hidden: JD,
          timeline: this.timeline
        })
      }
    }

    function tJ(DD) {
      return JD => DD >= JD.startMs && DD < JD.endMs
    }
    class eJ {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (DD, JD, FD) => {
            let {
              replayer: kD
            } = FD;
            this.record(DD), JD && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(kD)
            })))
          }
        }
      }
      settle(DD) {
        const JD = DD.iframe.contentDocument;
        if (null === JD || void 0 === JD || !JD.documentElement.classList.contains("rrweb-paused")) return;
        const FD = DD.getMetaData().startTime + DD.getCurrentTime();
        ! function(DD, JD, FD, kD) {
          for (const sD of DD) {
            const DD = sD.effect,
              UD = FD.get(JD.getId(DD.target)),
              xD = void 0 === UD ? 1 / 0 : kD - UD,
              dD = Math.min(Math.max(xD, Number(sD.currentTime)), Number(DD.getComputedTiming().endTime));
            Number.isFinite(dD) && (sD.currentTime = dD)
          }
        }(JD.getAnimations(), DD.getMirror(), this.addedAt, FD)
      }
      record(DD) {
        if (DD.type === KD.b.FullSnapshot) this.addedAt.clear();
        else if (DD.type === KD.b.IncrementalSnapshot && DD.data.source === KD.d.Mutation) {
          for (const {
              id: JD
            }
            of DD.data.removes) this.addedAt.delete(JD);
          for (const {
              node: JD
            }
            of DD.data.adds) this.addedAt.set(JD.id, DD.timestamp)
        }
      }
    }
    const yJ = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      hJ = new Set(["srcset", "imagesrcset"]),
      rJ = new Set(["to", "from", "by", "values"]),
      GJ = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      BJ = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      LJ = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      SJ = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      fJ = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      nJ = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      qJ = /^data:image\/(?!svg)/i,
      IJ = "about:invalid";

    function cJ(DD, JD) {
      let {
        hosts: FD
      } = JD, kD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const sD = DD.trim();
      if (/[\\\u0000-\u001f]/.test(sD)) return !1;
      if (!nJ.test(sD)) return !0;
      let UD;
      try {
        UD = new URL(sD.startsWith("//") ? `https:${sD}` : sD)
      } catch {
        return !1
      }
      return "data:" === UD.protocol ? kD ? "text/css" !== sD.slice(5).split(/[,;]/)[0].trim().toLowerCase() : qJ.test(sD) : "blob:" === UD.protocol || ("http:" === UD.protocol || "https:" === UD.protocol) && FD.some((DD => UD.hostname === DD || UD.hostname.endsWith(`.${DD}`)))
    }

    function CJ(DD, JD) {
      return DD.replace(BJ, (function(DD) {
        for (var FD = arguments.length, kD = new Array(FD > 1 ? FD - 1 : 0), sD = 1; sD < FD; sD++) kD[sD - 1] = arguments[sD];
        if (cJ(kD.slice(0, 7).find((DD => "string" === typeof DD)), JD, !0)) return DD;
        const UD = DD.slice(0, 4).toLowerCase();
        return "url(" === UD ? `url("${IJ}")` : "@imp" === UD ? `@import "${IJ}"` : `"${IJ}"`
      }))
    }

    function ZJ(DD) {
      return fJ.test(DD.replace(BJ, '""'))
    }

    function VJ(DD) {
      let JD = "between";
      for (let FD = 0; FD < DD.length; FD++) {
        const kD = DD[FD];
        if ("/" === kD && "*" === DD[FD + 1]) {
          if (FD = DD.indexOf("*/", FD + 2), -1 === FD) return "open";
          FD++, JD = "between"
        } else if ('"' === kD || "'" === kD) {
          for (FD++; FD < DD.length && DD[FD] !== kD && !/[\n\r\f]/.test(DD[FD]); FD++) "\\" === DD[FD] && FD++;
          if (FD >= DD.length) return "open";
          JD = "token"
        } else "\\" === kD ? (FD++, JD = "token") : ";" === kD || "{" === kD || "}" === kD ? JD = "between" : /\s/.test(kD) || (JD = "token")
      }
      return JD
    }

    function bJ(DD, JD) {
      const FD = CJ(DD, JD);
      if (ZJ(FD) || "open" === VJ(FD)) return "";
      if (!FD.includes("\\")) return FD;
      const kD = function(DD) {
        return DD.replace(SJ, ((DD, JD, FD) => void 0 !== JD ? String.fromCodePoint(Math.min(parseInt(JD, 16), 1114111)) : null !== FD && void 0 !== FD ? FD : ""))
      }(FD);
      return CJ(kD, JD) !== kD || ZJ(kD) ? "" : FD
    }

    function TJ(DD, JD) {
      const FD = LJ.test(DD) ? bJ(DD, JD) : DD;
      return FD.split("/* rr_split */").every((DD => "between" === VJ(DD))) ? FD : ""
    }

    function iJ(DD, JD, FD) {
      if ("string" === typeof JD) {
        const kD = DD.toLowerCase();
        if (GJ.has(kD)) return null;
        if (hJ.has(kD)) return function(DD, JD) {
          return DD.split(",").every((DD => {
            const FD = DD.trim().split(/\s+/)[0];
            return void 0 === FD || "" === FD || cJ(FD, JD)
          }))
        }(JD, FD) ? JD : null;
        if (rJ.has(kD)) {
          return JD.split(";").every((DD => cJ(DD, FD))) ? iJ("", JD, FD) : null
        }
        return yJ.has(kD) ? cJ(JD, FD) ? JD : null : "_csstext" === kD ? TJ(JD, FD) : LJ.test(JD) ? bJ(JD, FD) : JD
      }
      if (Array.isArray(JD)) return JD.map((DD => iJ("", DD, FD)));
      if (null !== JD && "object" === typeof JD) {
        const kD = "style" === DD.toLowerCase(),
          sD = {};
        for (const [DD, xD] of Object.entries(JD)) sD[DD] = iJ(kD ? "" : DD, xD, FD);
        const {
          id: UD
        } = sD;
        if ("number" === typeof UD && FD.styleTextIds.has(UD))
          for (const DD of ["textContent", "value"]) {
            const JD = sD[DD];
            "string" === typeof JD && (sD[DD] = TJ(JD, FD))
          }
        return sD
      }
      return JD
    }

    function mJ(DD, JD) {
      const FD = (DD, kD) => {
        if (null === DD || "object" !== typeof DD) return;
        const sD = DD;
        if (JD(sD, kD), Array.isArray(sD.childNodes))
          for (const JD of sD.childNodes) FD(JD, sD.id)
      };
      for (const kD of DD) {
        const DD = kD.data;
        if (kD.type === KD.b.FullSnapshot) FD(null === DD || void 0 === DD ? void 0 : DD.node, null);
        else if (kD.type === KD.b.IncrementalSnapshot && Array.isArray(null === DD || void 0 === DD ? void 0 : DD.adds))
          for (const JD of DD.adds) FD(null === JD || void 0 === JD ? void 0 : JD.node, null === JD || void 0 === JD ? void 0 : JD.parentId)
      }
    }

    function KJ(DD) {
      const JD = new Set,
        FD = [];
      mJ(DD, ((DD, kD) => {
        let {
          id: sD,
          tagName: UD
        } = DD;
        "number" === typeof sD && ("string" === typeof UD && "style" === UD.toLowerCase() && JD.add(sD), FD.push({
          id: sD,
          parentId: kD
        }))
      }));
      const kD = new Set;
      for (const {
          id: sD,
          parentId: UD
        }
        of FD) "number" === typeof UD && JD.has(UD) && kD.add(sD);
      return kD
    }
    const EJ = {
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
      YJ = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      MJ = "(min-width: 0px)",
      NJ = "(not (min-width: 0px))",
      aJ = /@media\b[^{;]*/gi,
      RJ = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      HJ = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      oJ = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function gJ(DD) {
      const JD = DD.attributes,
        FD = null === JD || void 0 === JD ? void 0 : JD.rel,
        kD = null === JD || void 0 === JD ? void 0 : JD.href;
      return "link" === DD.tagName && "string" === typeof FD && FD.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof kD ? kD : null
    }

    function vJ(DD) {
      const JD = new Map;
      mJ(DD, (DD => {
        const FD = gJ(DD);
        null !== FD && JD.set(DD.id, FD)
      }));
      const FD = new Map;
      for (const sD of DD) {
        const DD = sD.data;
        if (sD.type === KD.b.IncrementalSnapshot && (null === DD || void 0 === DD ? void 0 : DD.source) === KD.d.Mutation)
          for (const sD of null !== (kD = DD.attributes) && void 0 !== kD ? kD : []) {
            var kD;
            const DD = sD.attributes._cssText,
              UD = JD.get(sD.id);
            "string" !== typeof DD || void 0 === UD || FD.has(UD) || FD.set(UD, DD)
          }
      }
      return FD
    }

    function PJ(DD, JD, FD) {
      var kD;
      if ("string" === typeof DD) {
        if (!JD) return DD;
        const kD = function(DD) {
          return DD.replace(HJ, "$1-webkit-mask-clip: $3; $2")
        }(DD);
        return null === FD.pointer ? kD : function(DD, JD) {
          return DD.replace(aJ, (DD => DD.replace(RJ, ((DD, FD, kD) => {
            const sD = FD.toLowerCase(),
              UD = EJ[JD][sD];
            if (void 0 === kD) return "none" === UD ? NJ : MJ;
            const xD = kD.toLowerCase();
            return YJ[sD].includes(xD) ? xD === UD ? MJ : NJ : DD
          }))))
        }(kD, FD.pointer)
      }
      if (Array.isArray(DD)) {
        let JD = !1;
        const kD = DD.map((DD => {
          const kD = PJ(DD, !1, FD);
          return JD ||= kD !== DD, kD
        }));
        return JD ? kD : DD
      }
      if (null === DD || "object" !== typeof DD) return DD;
      const sD = function(DD, JD) {
          const FD = DD.attributes,
            kD = gJ(DD),
            sD = null !== kD && void 0 === (null === FD || void 0 === FD ? void 0 : FD._cssText) ? JD.sheets.get(kD) : void 0;
          return void 0 === sD ? DD : {
            ...DD,
            attributes: {
              ...FD,
              _cssText: sD
            }
          }
        }(DD, FD),
        {
          id: UD
        } = sD,
        xD = "number" === typeof UD && FD.styleTextIds.has(UD);
      let dD = null;
      for (const [uD, pD] of Object.entries(sD)) {
        const DD = PJ(pD, oJ.has(uD) || xD && ("textContent" === uD || "value" === uD), FD);
        DD !== pD && (dD ??= {
          ...sD
        }, dD[uD] = DD)
      }
      return null !== (kD = dD) && void 0 !== kD ? kD : sD
    }
    const lJ = "brv-styles",
      OJ = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      QJ = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${OJ.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class XJ {
      static create(DD, JD, FD, kD, sD, UD, xD, dD) {
        if (!JD.some((DD => DD.type === KD.b.FullSnapshot))) return null;
        const uD = function(DD, JD) {
          const FD = {
            sheets: vJ(DD),
            styleTextIds: KJ(DD),
            pointer: JD
          };
          return DD.map((DD => {
            if (DD.type !== KD.b.FullSnapshot && DD.type !== KD.b.IncrementalSnapshot) return DD;
            const JD = PJ(DD.data, !1, FD);
            return JD === DD.data ? DD : {
              ...DD,
              data: JD
            }
          }))
        }(function(DD, JD) {
          const FD = {
            hosts: JD,
            styleTextIds: KJ(DD)
          };
          return DD.map((DD => DD.type === KD.b.Meta ? DD : {
            ...DD,
            data: iJ("data", DD.data, FD)
          }))
        }(JD, UD), FD);
        return new XJ(DD, uD, kD, sD, xD, dD)
      }
      constructor(DD, JD, FD, kD, sD, UD) {
        var xD, dD, uD, pD;
        this.domClock = FD, this.canvasSelectors = kD, this.videoLayer = sD, this.replayer = void 0, this.pausedAnimations = new eJ, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (xD = null === (dD = JD[0]) || void 0 === dD ? void 0 : dD.timestamp) && void 0 !== xD ? xD : 0, this.lastDomMs = null !== (uD = null === (pD = JD.at(-1)) || void 0 === pD ? void 0 : pD.timestamp) && void 0 !== uD ? uD : 0, this.replayer = new KD.j(JD, {
          root: DD,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: OJ
        }), this.replayer.on("resize", (DD => {
          const {
            width: JD,
            height: FD
          } = DD;
          UD({
            width: JD,
            height: FD
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(DD, JD) {
        const FD = this.domOffsetAt(DD);
        JD ? this.replayer.play(FD) : this.replayer.pause(FD), this.lastDomCheckMs = performance.now()
      }
      update(DD, JD, FD) {
        FD - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = FD, this.placeVideoOverCanvas()), JD && FD - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = FD, this.checkDrift(DD))
      }
      setSpeed(DD) {
        this.replayer.setConfig({
          speed: DD
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(DD) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(DD)) - this.firstDomMs)
      }
      checkDrift(DD) {
        const JD = this.domOffsetAt(DD);
        JD >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - JD) > 400 && this.replayer.play(JD)
      }
      placeVideoOverCanvas() {
        const DD = this.replayer.iframe.contentDocument,
          JD = null === DD ? null : function(DD, JD) {
            for (const FD of JD) {
              const JD = DD.querySelector(FD);
              if (null !== JD) return JD
            }
            return null
          }(DD, this.canvasSelectors),
          FD = this.videoLayer.element;
        null !== JD ? (FD.previousSibling !== JD && JD.after(FD), FD.style.display = "", FD.style.left = `${JD.offsetLeft}px`, FD.style.top = `${JD.offsetTop}px`, FD.style.width = `${JD.offsetWidth}px`, FD.style.height = `${JD.offsetHeight}px`) : FD.style.display = "none"
      }
    }
    const wJ = {
      width: 1280,
      height: 720
    };
    class WJ {
      constructor(DD, JD) {
        this.root = DD, this.onViewportChanged = JD, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", DD.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(DD)
      }
      setViewport(DD) {
        var JD;
        null === DD || DD.width <= 0 || DD.height <= 0 || DD.width === (null === (JD = this.viewport) || void 0 === JD ? void 0 : JD.width) && DD.height === this.viewport.height || (this.viewport = DD, this.element.style.width = `${DD.width}px`, this.element.style.height = `${DD.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var DD;
        const JD = null !== (DD = this.viewport) && void 0 !== DD ? DD : wJ,
          FD = this.root.getBoundingClientRect(),
          kD = Math.min(FD.width / JD.width, FD.height / JD.height),
          sD = (FD.width - JD.width * kD) / 2,
          UD = (FD.height - JD.height * kD) / 2;
        this.element.style.transform = `translate(${sD}px, ${UD}px) scale(${kD})`
      }
    }
    class AJ {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FJ;
        this.urls = void 0, this.urls = new sJ(DD, "video URLs", JD, FD)
      }
      reset(DD) {
        this.urls.reset(DD.flatMap((DD => {
          var JD;
          return null !== (JD = function(DD) {
            return "url" in DD ? null === DD.url ? null : {
              sequence: DD.sequence,
              url: DD.url
            } : void 0 === DD.partUrls ? null : {
              sequence: DD.sequence,
              partUrls: DD.partUrls
            }
          }(DD)) && void 0 !== JD ? JD : []
        })))
      }
      get(DD) {
        return this.urls.get(DD)
      }
      update(DD, JD, FD) {
        this.urls.request(function(DD, JD, FD, kD) {
          return DD.filter((DD => DD.endMs > JD && DD.startMs < JD + FD && kD(DD.sequence))).map((DD => DD.sequence))
        }(DD, JD, 12e4 * Math.max(1, FD), (DD => this.urls.needs(DD))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function DF(DD, JD, FD) {
      const kD = [];
      let sD = DD.length,
        UD = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, DD.length)
      }, (() => (async () => {
        for (; UD < sD;) {
          const dD = UD++;
          try {
            kD[dD] = await JD(DD[dD], FD)
          } catch (xD) {
            if (FD.aborted) throw xD;
            console.warn(`Replay video part ${dD} failed to load; playing the parts before it.`, xD), sD = Math.min(sD, dD)
          }
        }
      })()))), kD.slice(0, sD)
    }

    function JF(DD) {
      const JD = [];
      let FD = 0;
      for (const zD of DD) JD.push(FD), FD += zD.byteLength;
      let kD = 0;
      const sD = FD => {
          for (; JD[kD] > FD;) kD--;
          for (; kD + 1 < JD.length && JD[kD + 1] <= FD;) kD++;
          return DD[kD][FD - JD[kD]]
        },
        UD = DD => sD(DD) * 2 ** 24 + 65536 * sD(DD + 1) + 256 * sD(DD + 2) + sD(DD + 3);
      let xD = 0,
        dD = !1,
        uD = !1,
        pD = 0;
      for (; xD + 8 <= FD;) {
        const DD = String.fromCharCode(sD(xD + 4), sD(xD + 5), sD(xD + 6), sD(xD + 7));
        let JD = UD(xD);
        if (1 === JD) {
          if (xD + 16 > FD) break;
          JD = UD(xD + 8) * 2 ** 32 + UD(xD + 12)
        } else 0 === JD && (JD = FD - xD);
        if (JD < 8 || xD + JD > FD) break;
        xD += JD, "moov" === DD ? dD = !0 : "moof" === DD ? uD = !0 : "mdat" === DD && uD ? (uD = !1, pD = xD) : !uD && pD > 0 && (pD = xD)
      }
      return dD && pD > 0 ? pD : null
    }
    async function FF(DD, JD) {
      const FD = await fetch(DD, {
        signal: JD
      });
      if (!FD.ok) throw new Error(`HTTP ${FD.status}`);
      return FD.arrayBuffer()
    }
    class kF {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FF,
          JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = DD, this.capacity = JD, this.blobs = new Map
      }
      get(DD, JD) {
        const FD = sF(DD, JD),
          kD = this.blobs.get(FD);
        return void 0 === kD ? null : (this.remember(FD, kD), kD)
      }
      async load(DD, JD, FD) {
        const kD = await DF(JD, this.fetchPart, FD),
          sD = function(DD) {
            const JD = DD.map((DD => new Uint8Array(DD))),
              FD = JF(JD);
            return null === FD ? null : new Blob(function(DD, JD) {
              const FD = [];
              let kD = JD;
              for (const sD of DD) {
                if (kD <= 0) break;
                FD.push(sD.byteLength <= kD ? sD : sD.subarray(0, kD)), kD -= sD.byteLength
              }
              return FD
            }(JD, FD), {
              type: "video/mp4"
            })
          }(kD);
        return null !== sD && kD.length === JD.length && this.remember(sF(DD, JD.length), sD), sD
      }
      remember(DD, JD) {
        this.blobs.delete(DD), this.blobs.set(DD, JD), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function sF(DD, JD) {
      return `${DD}/${JD}`
    }

    function UF(DD) {
      const JD = function(DD) {
        return DD.map(((JD, FD) => {
          const kD = DD[FD + 1];
          return void 0 === kD ? JD.endMs : Math.min(JD.endMs, kD.startMs)
        }))
      }(DD);
      return DD.map(((DD, FD) => ({
        ...DD,
        endMs: JD[FD]
      }))).filter((DD => DD.endMs > DD.startMs))
    }

    function xF(DD, JD) {
      let FD = 0,
        kD = DD.length - 1;
      for (; FD <= kD;) {
        const sD = FD + kD >> 1,
          UD = DD[sD];
        if (JD < UD.startMs) kD = sD - 1;
        else {
          if (!(JD >= UD.endMs)) return UD;
          FD = sD + 1
        }
      }
      return null
    }

    function dF(DD, JD) {
      return (JD - DD.startMs) / 1e3
    }

    function uF(DD) {
      return Math.max(.4, .1 * DD)
    }

    function pF(DD) {
      return Math.max(.0625, Math.min(16, DD))
    }
    class zF {
      constructor(DD, JD, FD, kD, sD, UD, xD) {
        this.still = JD, this.clock = FD, this.frameDurationS = kD, this.wallNowMs = sD, this.onLoadFailed = xD, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new kF, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = UF(DD), this.segmentUrls = new AJ(UD), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(DD) {
        var JD, FD;
        const kD = null !== (JD = null !== (FD = xF(this.segments, DD)) && void 0 !== FD ? FD : this.segments.find((JD => JD.startMs > DD))) && void 0 !== JD ? JD : this.segments.at(-1);
        return void 0 === kD ? null : {
          width: kD.width,
          height: kD.height
        }
      }
      failedAt(DD) {
        const JD = xF(this.segments, DD);
        return null !== JD && this.failed.has(JD.sequence)
      }
      replaceSegments(DD, JD) {
        for (const FD of this.slots.values()) this.release(FD);
        this.slots.clear(), this.failed.clear(), this.segments = UF(DD), this.segmentUrls.reset(this.segments), this.still = JD
      }
      update(DD) {
        var JD, FD;
        this.segmentUrls.update(this.segments, DD, this.clock.speed);
        const kD = xF(this.segments, DD),
          sD = function(DD, JD) {
            const FD = DD.find((DD => DD.startMs > JD));
            return void 0 === FD ? null : FD.startMs - JD <= ("parts" in FD ? 15e3 : 8e3) ? FD : null
          }(this.segments, DD);
        this.evictExcept([kD, sD, null !== (JD = null === (FD = this.shown) || void 0 === FD ? void 0 : FD.segment) && void 0 !== JD ? JD : null]), null !== sD && this.getSlot(sD), this.showStill(null === kD ? function(DD, JD, FD) {
          if (null === JD) return null;
          const kD = DD.at(-1);
          return void 0 === kD ? FD >= JD.atMs - 1e4 ? JD : null : FD >= kD.endMs && Math.abs(JD.atMs - kD.endMs) <= 1e4 ? JD : null
        }(this.segments, this.still, DD) : null);
        const UD = null === kD ? null : this.getSlot(kD);
        if (null !== UD) {
          this.sync(UD, dF(UD.segment, DD)), UD.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !UD.video.seeking && this.show(UD);
          for (const DD of this.slots.values()) DD === UD || DD.video.paused || DD.video.pause()
        } else {
          null === kD && this.show(null);
          for (const DD of this.slots.values()) DD.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: DD,
          sumAbsDriftMs: JD,
          maxAbsDriftMs: FD,
          withinOneFrame: kD,
          seeks: sD
        } = this.stats;
        return {
          frames: DD,
          meanAbsDriftMs: 0 === DD ? 0 : JD / DD,
          maxAbsDriftMs: FD,
          withinOneFrame: 0 === DD ? 1 : kD / DD,
          seeks: sD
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
        for (const DD of this.slots.values()) this.release(DD);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(DD, JD) {
        const {
          video: FD
        } = DD;
        if (FD.seeking) return;
        const {
          playing: kD,
          speed: sD
        } = this.clock, UD = kD && sD < 16, xD = function(DD) {
          let {
            targetS: JD,
            currentS: FD,
            playing: kD,
            speed: sD,
            frameDurationS: UD
          } = DD;
          const xD = FD - JD;
          if (!kD) return Math.abs(xD) > UD / 2 ? {
            kind: "seek",
            mediaTimeS: JD
          } : {
            kind: "none"
          };
          if (Math.abs(xD) > uF(sD)) return {
            kind: "seek",
            mediaTimeS: JD
          };
          if (Math.abs(xD) < UD / 4) return {
            kind: "rate",
            playbackRate: pF(sD)
          };
          const dD = sD - xD / .5;
          return {
            kind: "rate",
            playbackRate: pF(Math.max(.5 * sD, Math.min(1.5 * sD, dD)))
          }
        }({
          targetS: JD,
          currentS: FD.currentTime,
          playing: UD,
          speed: sD,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === xD.kind) {
          const JD = this.seekLatencyS * sD,
            dD = kD ? UD ? Math.min(JD, uF(sD) / 2) : JD : 0;
          DD.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, UD && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), FD.currentTime = Math.max(0, xD.mediaTimeS + dD)
        } else "rate" === xD.kind && Math.abs(FD.playbackRate - xD.playbackRate) > .001 && (FD.playbackRate = xD.playbackRate);
        UD && FD.paused && FD.currentTime < FD.duration ? (FD.playbackRate = pF(sD), FD.play().catch((DD => {
          console.warn("Replay video refused to play.", DD)
        }))) : UD || FD.paused || FD.pause()
      }
      getSlot(DD) {
        const JD = this.slots.get(DD.sequence);
        if (void 0 !== JD) return JD;
        const FD = "parts" in DD ? this.blobs.get(DD.sequence, DD.parts) : null,
          kD = null === FD ? this.segmentUrls.get(DD.sequence) : null;
        if ("pending" === kD) return null;
        if ("failed" === kD) return this.failed.has(DD.sequence) || (console.error(`Replay video segment ${DD.sequence} has no URLs to load.`), this.markFailed(DD)), null;
        const sD = document.createElement("video");
        sD.className = "brv-video", sD.muted = !0, sD.playsInline = !0, sD.preload = "auto", sD.disablePictureInPicture = !0;
        const UD = {
          segment: DD,
          video: sD,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== FD ? this.playBlob(UD, FD) : null !== kD && ("url" in kD ? sD.src = kD.url : this.loadParts(UD, kD.partUrls)), sD.addEventListener("seeked", (() => {
          if (null !== UD.seekStartedWallMs) {
            const DD = (this.wallNowMs() - UD.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, DD), UD.seekStartedWallMs = null
          }
        })), sD.addEventListener("loadeddata", (() => {
          this.slots.get(DD.sequence) === UD && this.failed.delete(DD.sequence)
        })), sD.addEventListener("error", (() => {
          this.slots.get(DD.sequence) === UD && (console.error(`Replay video segment ${DD.sequence} failed to load.`, sD.error), this.markFailed(DD))
        })), this.watchFrames(UD), this.element.appendChild(sD), this.slots.set(DD.sequence, UD), UD
      }
      loadParts(DD, JD) {
        this.blobs.load(DD.segment.sequence, JD, DD.abort.signal).then((JD => {
          if (this.slots.get(DD.segment.sequence) === DD) return null === JD ? (console.error(`Replay video segment ${DD.segment.sequence} has no playable parts.`), void this.markFailed(DD.segment)) : void this.playBlob(DD, JD)
        }), (JD => {
          this.slots.get(DD.segment.sequence) === DD && (console.error(`Replay video segment ${DD.segment.sequence} failed to load.`, JD), this.markFailed(DD.segment))
        }))
      }
      playBlob(DD, JD) {
        DD.objectUrl = URL.createObjectURL(JD), DD.video.src = DD.objectUrl
      }
      markFailed(DD) {
        this.failed.add(DD.sequence), this.onLoadFailed()
      }
      showStill(DD) {
        const JD = null !== DD && DD.url !== this.failedStillUrl ? DD : null;
        null !== JD && this.stillImage.getAttribute("src") !== JD.url && (this.stillImage.src = JD.url);
        const FD = null !== JD && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        FD !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", FD), this.stillShown = FD)
      }
      show(DD) {
        var JD;
        this.shown !== DD && (null === (JD = this.shown) || void 0 === JD || JD.video.classList.remove("brv-video-shown"), null === DD || void 0 === DD || DD.video.classList.add("brv-video-shown"), this.shown = DD)
      }
      evictExcept(DD) {
        for (const [JD, FD] of this.slots) DD.includes(FD.segment) || (this.release(FD), this.slots.delete(JD))
      }
      release(DD) {
        this.shown === DD && (this.shown = null), DD.abort.abort(), DD.video.pause(), DD.video.removeAttribute("src"), DD.video.load(), DD.video.remove(), null !== DD.objectUrl && URL.revokeObjectURL(DD.objectUrl)
      }
      watchFrames(DD) {
        const {
          video: JD
        } = DD;
        if ("function" !== typeof JD.requestVideoFrameCallback) return;
        const FD = (kD, sD) => {
          if (!this.slots.has(DD.segment.sequence)) return;
          const UD = JD.ownerDocument.defaultView,
            xD = null === UD ? 0 : UD.performance.timeOrigin - performance.timeOrigin,
            dD = dF(DD.segment, this.clock.timeAtWall(sD.expectedDisplayTime + xD)),
            uD = this.lastPresented,
            pD = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== uD && uD.slot === DD && pD && this.clock.playing && sD.mediaTime > uD.mediaTimeS) {
            const DD = Math.abs(function(DD, JD, FD) {
              return FD < DD ? 1e3 * (FD - DD) : 1e3 * Math.max(0, FD - JD)
            }(uD.mediaTimeS, sD.mediaTime, uD.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += DD, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, DD), DD <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: DD,
            mediaTimeS: sD.mediaTime,
            clockMediaTimeS: dD
          }, JD.requestVideoFrameCallback(FD)
        };
        JD.requestVideoFrameCallback(FD)
      }
    }
    const jF = 1 / 30,
      tF = ["#noa-canvas", "#noa-container"];
    class eF {
      constructor(DD, JD) {
        var FD, kD, sD, UD, xD, dD, uD, pD;
        let zD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.Yj = () => {
          this.frame = requestAnimationFrame(this.Yj);
          const DD = performance.now();
          this.applySkips();
          const JD = this.clock.timeMs();
          this.annotations.update(JD, this.clock.speed), this.videoLayer.update(JD), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(JD)) : this.domLayer.update(JD, this.clock.playing, DD);
          const FD = this.getState();
          (null === this.lastState || function(DD, JD) {
            return Object.keys(DD).some((FD => "positionMs" === FD ? Math.floor(DD.positionMs / 1e3) !== Math.floor(JD.positionMs / 1e3) : DD[FD] !== JD[FD]))
          }(FD, this.lastState)) && this.emitState(FD)
        };
        const jD = () => performance.now();
        this.lowFps = null !== (FD = zD.lowFps) && void 0 !== FD ? FD : 25;
        const tD = new HD(JD.domEvents);
        this.timeline = new YD(JD.windows.length > 0 ? JD.windows : [ND(JD, tD)]), this.chapters = [...JD.chapters].sort(((DD, JD) => DD.startMs - JD.startMs)), this.annotations = new jJ(JD, tD, this.timeline, {
          inactivityThresholdMs: null !== (kD = zD.inactivityThresholdMs) && void 0 !== kD ? kD : 1e4,
          loadTelemetryChunk: null !== (sD = zD.loadTelemetryChunk) && void 0 !== sD ? sD : null,
          telemetryUrls: null !== (UD = zD.telemetryUrls) && void 0 !== UD ? UD : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new kJ(null !== (xD = zD.refreshUrls) && void 0 !== xD ? xD : null, (DD => {
          this.videoLayer.replaceSegments(MD(DD.videoSegments), DD.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(DD.telemetryChunks)
        })), this.clock = new aD(this.timeline.startMs, jD), this.stage = new WJ(DD, (() => {
          var DD;
          null === (DD = this.domLayer) || void 0 === DD || DD.invalidateCanvasRect()
        })), this.videoLayer = new zF(MD(JD.videoSegments), JD.still, this.clock, jF, jD, null !== (dD = zD.segmentUrls) && void 0 !== dD ? dD : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = XJ.create(this.stage.element, JD.domEvents, JD.recordedPointer, tD, null !== (uD = zD.canvasSelectors) && void 0 !== uD ? uD : tF, null !== (pD = zD.resourceHosts) && void 0 !== pD ? pD : [], this.videoLayer, (DD => {
          this.stage.setViewport(DD)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.Yj()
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
      subscribe(DD) {
        return this.listeners.add(DD), DD(this.getState()), () => {
          this.listeners.delete(DD)
        }
      }
      getState() {
        const DD = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(DD),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(DD),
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
      seekToPosition(DD) {
        this.seekToTime(this.timeline.toTime(DD))
      }
      seekBy(DD) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + DD)
      }
      stepFrame(DD) {
        this.clock.pause(), this.seekBy(DD * jF * 1e3)
      }
      setSpeed(DD) {
        var JD;
        this.clock.setSpeed(DD), null === (JD = this.domLayer) || void 0 === JD || JD.setSpeed(DD), this.emit()
      }
      setSkipInactive(DD) {
        this.skipInactive = DD, this.emit()
      }
      goToChapter(DD) {
        const JD = this.clock.timeMs(),
          FD = 1 === DD ? this.chapters.find((DD => DD.startMs > JD + 500)) : this.chapters.findLast((DD => DD.startMs < JD - 2e3));
        void 0 !== FD && this.seekToTime(FD.startMs)
      }
      destroy() {
        var DD;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (DD = this.domLayer) || void 0 === DD || DD.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(DD) {
        return this.annotations.isHiddenAt(DD) ? "tabHidden" : this.videoLayer.failedAt(DD) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(DD) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var DD;
        if (!this.clock.playing) return;
        const JD = this.clock.timeMs(),
          FD = this.timeline.nextPlayableTime(JD);
        if (null === FD) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const kD = this.skipInactive ? this.annotations.inactiveRanges.find((DD => FD >= DD.startMs && FD < DD.endMs - 500)) : void 0,
          sD = null !== (DD = null === kD || void 0 === kD ? void 0 : kD.endMs) && void 0 !== DD ? DD : FD;
        sD !== JD && this.seekToTime(sD)
      }
      seekToTime(DD) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, DD))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var DD;
        null === (DD = this.domLayer) || void 0 === DD || DD.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(DD) {
        this.lastState = DD;
        for (const JD of this.listeners) JD(DD)
      }
    }
    const yF = 2500,
      hF = 5;

    function rF(DD) {
      let {
        label: JD,
        held: FD,
        wide: kD = !1
      } = DD;
      return (0, rD.jsx)("span", {
        className: `brv-key${FD?" brv-key-held":""}${kD?" brv-key-wide":""}`,
        children: JD
      })
    }
    const GF = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function BF(DD) {
      const [JD, FD] = (0, kD.useState)({
        bits: 0,
        presses: []
      });
      return (0, kD.useEffect)((() => {
        let JD = 0,
          kD = "";
        const sD = () => {
          JD = requestAnimationFrame(sD);
          const UD = DD.timeline.toTime(DD.getPositionMs()),
            {
              actions: xD,
              keys: dD
            } = DD.input,
            tD = function(DD, JD) {
              const FD = pD(DD, JD);
              return FD < 0 ? 0 : DD[FD].bits
            }(xD, UD),
            eD = function(DD, JD, FD, kD) {
              const sD = Math.floor(JD / FD) * FD,
                UD = new Map;
              for (let xD = pD(DD, sD + FD); xD >= 0 && DD[xD].atMs >= sD; xD--) {
                const JD = DD[xD];
                if (!JD.down || !JD.inPlay || JD.atMs === sD + FD) continue;
                const kD = {
                    code: JD.code,
                    unbound: uD(JD)
                  },
                  dD = zD(kD),
                  pD = UD.get(dD);
                void 0 === pD ? UD.set(dD, {
                  key: kD,
                  presses: 1
                }) : pD.presses++
              }
              return [...UD].sort(((DD, JD) => jD([DD[0], DD[1].presses], [JD[0], JD[1].presses]))).slice(0, kD).map((DD => {
                let [, {
                  key: JD
                }] = DD;
                return JD
              }))
            }(dD, UD, yF, hF),
            yD = `${tD};${eD.map((DD=>zD(DD))).join(",")}`;
          yD !== kD && (kD = yD, FD({
            bits: tD,
            presses: eD
          }))
        };
        return sD(), () => {
          cancelAnimationFrame(JD)
        }
      }), [DD]), JD
    }

    function LF(DD) {
      let {
        controller: JD,
        labels: FD
      } = DD;
      const {
        bits: kD,
        presses: sD
      } = BF(JD), UD = DD => function(DD, JD) {
        return 0 !== (DD & 1 << xD.indexOf(JD))
      }(kD, DD);
      return (0, rD.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, rD.jsx)("div", {
          className: "brv-input-slot",
          children: sD.map((DD => {
            const JD = eD(DD.code);
            return (0, rD.jsx)("span", {
              className: DD.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: DD.unbound ? FD.unboundKey(JD) : JD
            }, zD(DD))
          }))
        }), (0, rD.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, rD.jsxs)("div", {
            className: "brv-keys",
            children: [(0, rD.jsx)("div", {
              className: "brv-keys-row",
              children: (0, rD.jsx)(rF, {
                label: "W",
                held: UD("forward")
              })
            }), (0, rD.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, rD.jsx)(rF, {
                label: "A",
                held: UD("left")
              }), (0, rD.jsx)(rF, {
                label: "S",
                held: UD("backward")
              }), (0, rD.jsx)(rF, {
                label: "D",
                held: UD("right")
              })]
            }), (0, rD.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, rD.jsx)(rF, {
                label: "Shift",
                held: UD("sprint")
              }), (0, rD.jsx)(rF, {
                label: "Ctrl",
                held: UD("crouch")
              }), (0, rD.jsx)(rF, {
                label: "Space",
                held: UD("jump"),
                wide: !0
              })]
            })]
          }), (0, rD.jsx)("div", {
            className: "brv-mouse",
            children: GF.map((DD => {
              let {
                action: JD,
                className: FD
              } = DD;
              return (0, rD.jsx)("span", {
                className: `${FD}${UD(JD)?" brv-key-held":""}`
              }, JD)
            }))
          })]
        })]
      })
    }
    const SF = {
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
      fps: DD => `${DD} FPS`,
      keys: "Keys",
      unboundKey: DD => `${DD} does nothing here`,
      unboundKeys: DD => `${DD} did nothing`
    };

    function fF(DD) {
      let {
        path: JD
      } = DD;
      return (0, rD.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, rD.jsx)("path", {
          d: JD
        })
      })
    }
    const nF = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function qF(DD) {
      let {
        label: JD,
        onClick: FD,
        children: kD
      } = DD;
      return (0, rD.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: JD,
        "aria-label": JD,
        onClick: FD,
        children: kD
      })
    }

    function IF(DD) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === DD ? document.exitFullscreen() : DD.requestFullscreen()).catch((DD => {
        console.warn("Couldn't toggle fullscreen.", DD)
      }))
    }

    function cF(DD) {
      let {
        data: JD,
        className: FD,
        autoPlay: sD = !1,
        options: UD,
        labels: xD = SF,
        onController: dD
      } = DD;
      const uD = (0, kD.useRef)(null),
        pD = (0, kD.useRef)(null),
        zD = (0, kD.useRef)(UD);
      zD.current = UD;
      const jD = (0, kD.useRef)(sD);
      jD.current = sD;
      const tD = (0, kD.useRef)(dD);
      tD.current = dD;
      const [eD, yD] = (0, kD.useState)(null), [hD, GD] = (0, kD.useState)(null), [LD, SD] = (0, kD.useState)(!0), fD = () => {
        SD((DD => !DD))
      };
      (0, kD.useEffect)((() => {
        var DD;
        ! function(DD) {
          if (null !== DD.getElementById(lJ)) return;
          const JD = DD.createElement("style");
          JD.id = lJ, JD.textContent = QJ, DD.head.appendChild(JD)
        }(document);
        const FD = new eF(uD.current, JD, zD.current),
          kD = FD.subscribe(GD);
        return yD(FD), null === (DD = tD.current) || void 0 === DD || DD.call(tD, FD), jD.current && FD.play(), pD.current.focus({
          preventScroll: !0
        }), () => {
          var DD;
          kD(), FD.destroy(), null === (DD = tD.current) || void 0 === DD || DD.call(tD, null)
        }
      }), [JD]);
      const qD = null !== eD && eD.input.inputRecorded,
        ID = null === eD || null === hD ? void 0 : eD.chapters.findLast((DD => eD.timeline.toPosition(DD.startMs) <= hD.positionMs));
      return (0, rD.jsxs)("div", {
        ref: pD,
        className: void 0 === FD ? "brv-player" : `brv-player ${FD}`,
        tabIndex: 0,
        onKeyDown: DD => {
          if (DD.target instanceof HTMLSelectElement) return;
          if (" " === DD.key && DD.target !== DD.currentTarget && DD.target instanceof HTMLButtonElement) return;
          const JD = function(DD) {
            let {
              key: JD,
              shiftKey: FD,
              ctrlKey: kD,
              metaKey: sD,
              altKey: UD
            } = DD;
            if (kD || sD || UD) return null;
            const xD = Number(JD) - 1;
            if (/^[1-9]$/.test(JD) && xD < mD.length) return {
              type: "setSpeed",
              speed: mD[xD]
            };
            switch (JD.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: FD ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: FD ? 1e3 : 5e3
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
                  type: "chapter", direction: FD ? -1 : 1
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
          }(DD);
          null !== JD && null !== eD && null !== hD && (DD.preventDefault(), function(DD, JD, FD, kD) {
            switch (JD.type) {
              case "togglePlay":
                DD.togglePlay();
                break;
              case "seekBy":
                DD.seekBy(JD.deltaMs);
                break;
              case "stepFrame":
                DD.stepFrame(JD.direction);
                break;
              case "setSpeed":
                DD.setSpeed(JD.speed);
                break;
              case "chapter":
                DD.goToChapter(JD.direction);
                break;
              case "toggleSkipInactive":
                DD.setSkipInactive(!FD.skipInactive);
                break;
              case "toggleFullscreen":
                IF(kD.root);
                break;
              case "toggleKeys":
                kD.toggleKeys()
            }
          }(eD, JD, hD, {
            root: DD.currentTarget,
            toggleKeys: fD
          }))
        },
        children: [(0, rD.jsxs)("div", {
          ref: uD,
          className: "brv-viewport",
          onClick: () => {
            null === eD || void 0 === eD || eD.togglePlay()
          },
          children: [null !== hD && null !== hD.notice && (0, rD.jsx)("div", {
            className: "brv-overlay",
            children: xD[hD.notice]
          }), null !== eD && LD && qD && (0, rD.jsx)(LF, {
            controller: eD,
            labels: xD
          })]
        }), null !== eD && null !== hD && (0, rD.jsxs)(rD.Fragment, {
          children: [(0, rD.jsx)(nD, {
            controller: eD,
            frames: eD.frames,
            input: eD.input,
            markers: eD.markers,
            inactiveRanges: eD.inactiveRanges,
            videoGaps: eD.videoGaps,
            labels: xD
          }), eD.chapters.length > 1 && (0, rD.jsx)("div", {
            className: "brv-chapters",
            children: eD.chapters.map((DD => (0, rD.jsxs)("button", {
              type: "button",
              className: DD === ID ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                eD.seekToPosition(eD.timeline.toPosition(DD.startMs))
              },
              children: [DD.label, " \xb7 ", BD(DD.endMs - DD.startMs)]
            }, DD.startMs)))
          }), (0, rD.jsxs)("div", {
            className: "brv-controls",
            children: [(0, rD.jsx)(qF, {
              label: hD.playing ? xD.pause : xD.play,
              onClick: () => {
                eD.togglePlay()
              },
              children: (0, rD.jsx)(fF, {
                path: hD.playing ? nF.pause : nF.play
              })
            }), (0, rD.jsxs)("span", {
              className: "brv-time",
              children: [BD(hD.positionMs), " / ", BD(hD.durationMs)]
            }), (0, rD.jsx)("select", {
              className: "brv-speed",
              value: hD.speed,
              title: `${xD.speed} (1-${mD.length})`,
              "aria-label": xD.speed,
              onChange: DD => {
                eD.setSpeed(Number(DD.target.value))
              },
              children: mD.map((DD => (0, rD.jsxs)("option", {
                value: DD,
                children: [DD, "x"]
              }, DD)))
            }), (0, rD.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": hD.skipInactive,
              title: `${xD.skipInactive} (S)`,
              onClick: () => {
                eD.setSkipInactive(!hD.skipInactive)
              },
              children: [(0, rD.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), xD.skipInactive]
            }), qD && (0, rD.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": LD,
              title: `${xD.keys} (I)`,
              onClick: fD,
              children: [(0, rD.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), xD.keys]
            }), document.fullscreenEnabled && (0, rD.jsx)(qF, {
              label: xD.fullscreen,
              onClick: () => {
                IF(pD.current)
              },
              children: (0, rD.jsx)(fF, {
                path: nF.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var CF = FD(7800);
    const ZF = ["bloxd.io", window.location.hostname];

    function VF(DD) {
      let {
        gameAnalyticsId: JD,
        recordingId: FD,
        userContext: sD,
        autoPlay: UD
      } = DD;
      const {
        t: xD
      } = (0, ID.I)(), [dD, uD] = (0, kD.useState)({
        status: "loading"
      }), [pD, zD] = (0, kD.useState)(0), jD = (0, kD.useMemo)((() => function(DD) {
        return {
          play: DD("studio:replayPlay"),
          pause: DD("studio:replayPause"),
          speed: DD("studio:replaySpeed"),
          skipInactive: DD("studio:replaySkipIdle"),
          fullscreen: DD("studio:replayFullscreen"),
          tabHidden: DD("studio:replayTabHidden"),
          videoFailed: DD("studio:replayVideoFailed"),
          nothingToShow: DD("studio:replayNothingToShow"),
          videoGap: DD("studio:replayVideoGap"),
          error: DD("general:error"),
          graphicsCrash: DD("studio:replayMarkerGraphicsCrash"),
          death: DD("studio:replayMarkerDeath"),
          fps: JD => DD("studio:replayFps", {
            fps: JD
          }),
          keys: DD("studio:replayKeys"),
          unboundKey: JD => DD("studio:replayUnboundKey", {
            key: JD
          }),
          unboundKeys: JD => DD("studio:replayUnboundKeys", {
            keys: JD
          })
        }
      }(xD)), [xD]), tD = (0, kD.useMemo)((() => ({
        resourceHosts: ZF,
        loadTelemetryChunk: bD.B,
        refreshUrls: async () => (0, bD.s)(await CF.d.getReplay(sD, JD, FD)),
        segmentUrls: {
          load: async DD => (await CF.d.getReplaySegmentUrls(sD, JD, FD, DD, [])).videoSegments,
          maxSequences: iD.e
        },
        telemetryUrls: {
          load: async DD => (await CF.d.getReplaySegmentUrls(sD, JD, FD, [], DD)).telemetrySegments,
          maxSequences: iD.j
        }
      })), [JD, FD]);
      return (0, kD.useEffect)((() => {
        let DD = !1;
        return uD({
          status: "loading"
        }), (0, bD.D)({
          getReplay: () => CF.d.getReplay(sD, JD, FD),
          loadDomEvents: bD.y,
          onPreparing: () => {
            uD({
              status: "preparing"
            })
          },
          wait: DD => new Promise((JD => {
            setTimeout(JD, DD)
          })),
          isCancelled: () => DD
        }).then((JD => {
          if (!DD && null !== JD) {
            const DD = (0, bD.w)(JD.replay, JD.domEvents, (DD => xD("studio:replayVisit", {
              number: DD
            })));
            uD({
              status: "loaded",
              value: DD
            })
          }
        })).catch((JD => {
          console.error("Failed to load studio replay", JD), DD || uD({
            status: "error",
            message: (0, bD.n)(JD, xD("studio:replayLoadFailed"))
          })
        })), () => {
          DD = !0
        }
      }), [JD, FD, pD]), "loading" === dD.status ? (0, rD.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, rD.jsx)(CD.c, {})
      }) : "preparing" === dD.status ? (0, rD.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, rD.jsx)(CD.c, {}), xD("studio:replayPreparing")]
      }) : "error" === dD.status ? (0, rD.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [dD.message, (0, rD.jsx)(ZD.X, {
          onClick: () => {
            zD((DD => DD + 1))
          },
          children: xD("general:tryAgain")
        })]
      }) : (0, rD.jsx)(cF, {
        className: "StudioReplayPlayer",
        data: dD.value,
        labels: jD,
        options: tD,
        autoPlay: UD || pD > 0
      })
    }

    function bF(DD) {
      let {
        onPlay: JD
      } = DD;
      const {
        t: FD
      } = (0, ID.I)();
      return (0, rD.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": FD("general:play"),
        onClick: JD,
        children: (0, rD.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, rD.jsx)(VD.e, {
            name: "play"
          })
        })
      })
    }
    var TF = FD(1530);
    const iF = bD.P.replay,
      mF = bD.P.filters,
      KF = bD.P.endedAt,
      EF = {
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
      YF = {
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

    function MF(DD) {
      let {
        item: JD,
        selected: FD,
        onSelect: kD
      } = DD;
      const {
        t: sD
      } = (0, ID.I)(), xD = (0, bD.o)(JD);
      return (0, rD.jsxs)("button", {
        type: "button",
        className: UD()("StudioReplayListItem", {
          StudioReplayListItemSelected: FD
        }),
        onClick: kD,
        children: [(0, rD.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, rD.jsx)("span", {
            children: (0, bD.k)(JD.startedAtMs)
          }), (0, rD.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: BD(JD.inGameDurationMs)
          })]
        }), xD.length > 0 && (0, rD.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: xD.map((DD => (0, rD.jsx)("span", {
            className: UD()("StudioReplayTag", `StudioReplayTag-${DD}`),
            children: sD(YF[DD])
          }, DD)))
        })]
      })
    }

    function NF(DD) {
      let {
        gameAnalyticsId: JD,
        userContext: FD,
        availability: kD
      } = DD;
      const {
        t: sD
      } = (0, ID.I)();
      return "on" === kD ? (0, rD.jsx)(aF, {
        gameAnalyticsId: JD,
        userContext: FD
      }) : "failed" === kD ? (0, rD.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, rD.jsx)(VD.e, {
          name: "face-dizzy"
        }), sD("studio:replaysStartFailed"), (0, rD.jsx)(ZD.X, {
          onClick: () => {
            qD.b.startNow()
          },
          children: sD("general:tryAgain")
        })]
      }) : (0, rD.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, rD.jsx)(CD.c, {})
      })
    }

    function aF(DD) {
      var JD, FD;
      let {
        gameAnalyticsId: sD,
        userContext: xD
      } = DD;
      const {
        t: dD
      } = (0, ID.I)(), uD = function(DD, JD) {
        const {
          t: FD
        } = (0, ID.I)(), [sD, UD] = (0, kD.useState)({
          status: "loading"
        });
        return (0, kD.useEffect)((() => {
          let kD = !1;
          return UD({
            status: "loading"
          }), CF.d.listReplays(JD, DD).then((DD => {
            kD || UD({
              status: "loaded",
              value: DD
            })
          })).catch((DD => {
            console.error("Failed to list studio replays", DD), kD || UD({
              status: "error",
              message: (0, bD.n)(DD, FD("studio:replaysLoadFailed"))
            })
          })), () => {
            kD = !0
          }
        }), [DD]), sD
      }(sD, xD), [pD, zD] = (0, cD.n)(), jD = (0, bD.M)(pD.get(mF)), tD = (0, bD.I)(pD.get(KF)), eD = pD.get(iF), yD = "loaded" === uD.status ? (0, bD.d)(uD.value.recordings, jD, tD) : [], hD = "loaded" === uD.status ? (0, bD.Q)(uD.value.recordings, yD, eD) : [], GD = null !== (JD = null !== eD && void 0 !== eD ? eD : null === (FD = hD[0]) || void 0 === FD ? void 0 : FD.recordingId) && void 0 !== JD ? JD : null, [BD, LD] = (0, kD.useState)(eD), [SD, fD] = (0, kD.useState)(!1), nD = (0, kD.useRef)(null), qD = (0, kD.useRef)(null !== eD), iD = (0, kD.useRef)(null);

      function mD(DD) {
        DD === BD && DD === GD || (iD.current = null, qD.current = !0, fD(!0), LD(DD), zD((JD => {
          (0, cD.j)(JD, iF, DD)
        }), {
          push: !0
        }))
      }

      function KD(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        GD !== BD && (iD.current = GD), zD((FD => {
          (0, cD.j)(FD, iF, GD), (0, cD.j)(FD, mF, (0, bD.i)(DD)), JD && (0, cD.j)(FD, KF, null)
        }))
      }
      if ((0, kD.useEffect)((() => {
          null !== eD && eD !== iD.current && LD(eD)
        }), [eD]), (0, kD.useEffect)((() => {
          qD.current && null !== nD.current && (qD.current = !1, nD.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [BD, uD.status]), "loading" === uD.status) return (0, rD.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, rD.jsx)(CD.c, {})
      });
      if ("error" === uD.status) return (0, rD.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, rD.jsx)(VD.e, {
          name: "face-dizzy"
        }), uD.message]
      });
      const {
        recordings: ED,
        dailyQuota: YD
      } = uD.value;
      if (0 === ED.length) return (0, rD.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, rD.jsx)(VD.e, {
          name: "video"
        }), dD(0 === YD ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const MD = bD.N.filter((DD => ED.some((JD => (0, bD.E)(JD, DD))))),
        ND = GD !== BD;
      return (0, rD.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, rD.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== tD && (0, rD.jsxs)(ZD.X, {
            active: !0,
            onClick: () => {
              KD(jD, !0)
            },
            children: [dD("studio:replaysFilterEndedAt", {
              minutes: (0, TD.z)(tD.minute, tD.orLonger ? tD.minute : 1 / 0)
            }), (0, rD.jsx)(VD.e, {
              name: "xmark"
            })]
          }), MD.map((DD => (0, rD.jsx)(ZD.X, {
            active: jD.includes(DD),
            onClick: () => {
              ! function(DD) {
                KD(jD.includes(DD) ? jD.filter((JD => JD !== DD)) : [...jD, DD])
              }(DD)
            },
            children: dD(EF[DD])
          }, DD))), YD > 0 && (0, rD.jsx)("span", {
            className: "StudioReplaysQuota",
            children: dD("studio:replaysQuota", {
              count: YD
            })
          })]
        }), (0, rD.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, rD.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === yD.length && (0, rD.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [dD("studio:replaysNoMatch"), (0, rD.jsx)(ZD.X, {
                onClick: () => {
                  KD([], !0)
                },
                children: dD("studio:replaysClearFilters")
              })]
            }), hD.map((DD => (0, rD.jsx)(MF, {
              item: DD,
              selected: DD.recordingId === GD,
              onSelect: () => {
                mD(DD.recordingId)
              }
            }, DD.recordingId)))]
          }), null !== GD && (0, rD.jsxs)(TF.e, {
            level: 2,
            surface: "page",
            ref: nD,
            className: UD()("StudioReplayViewer", {
              StudioReplayViewerWaiting: ND
            }),
            children: [!ND && (0, rD.jsx)(VF, {
              gameAnalyticsId: sD,
              recordingId: GD,
              userContext: xD,
              autoPlay: SD
            }, GD), ND && (0, rD.jsx)(bF, {
              onPlay: () => {
                mD(GD)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);