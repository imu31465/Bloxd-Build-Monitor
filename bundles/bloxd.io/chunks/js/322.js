export const id = 322;
export const ids = [322];
export const modules = {
  42721: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => qE
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO);
    const nO = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      dO = 3e3;

    function BO(OO) {
      return OO.down && OO.inPlay && !OO.bound
    }

    function HO(OO, yO) {
      let EO = 0,
        kO = OO.length;
      for (; EO < kO;) {
        const LO = EO + kO >> 1;
        OO[LO].atMs <= yO ? EO = LO + 1 : kO = LO
      }
      return EO - 1
    }

    function QO(OO) {
      let {
        code: yO,
        unbound: EO
      } = OO;
      return `${yO}:${EO}`
    }

    function hO(OO, yO) {
      return yO[1] - OO[1] || (OO[0] < yO[0] ? -1 : 1)
    }
    const VO = {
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

    function tO(OO) {
      var yO;
      const EO = VO[OO];
      if (void 0 !== EO) return EO;
      const kO = null !== (yO = /^(?:Key|Digit)(.)$/.exec(OO)) && void 0 !== yO ? yO : /^Numpad(.+)$/.exec(OO);
      return null !== kO ? OO.startsWith("Numpad") ? `Num ${kO[1]}` : kO[1] : OO
    }
    const gO = 250,
      wO = 60;
    var bO = EO(1265);
    const DO = 6;

    function UO(OO) {
      const yO = Math.max(0, Math.floor(OO / 1e3)),
        EO = Math.floor(yO / 3600),
        kO = Math.floor(yO % 3600 / 60),
        LO = String(yO % 60).padStart(2, "0");
      return EO > 0 ? `${EO}:${String(kO).padStart(2,"0")}:${LO}` : `${kO}:${LO}`
    }

    function RO(OO, yO) {
      return getComputedStyle(OO).getPropertyValue(yO).trim()
    }

    function KO(OO, yO) {
      switch (OO.kind) {
        case "note":
          return OO.label;
        case "hidden":
          return yO.tabHidden;
        default:
          return yO[OO.kind]
      }
    }

    function cO(OO) {
      let {
        draw: yO,
        className: EO
      } = OO;
      const LO = (0, kO.useRef)(null);
      return (0, kO.useEffect)((() => {
        const OO = LO.current,
          EO = OO.getContext("2d");
        if (null === yO || null === EO) return;
        const {
          clientWidth: kO,
          clientHeight: zO
        } = OO, nO = window.devicePixelRatio;
        OO.width = Math.round(kO * nO), OO.height = Math.round(zO * nO), EO.setTransform(nO, 0, 0, nO, 0, 0), yO(EO, kO, zO, OO)
      }), [yO]), (0, bO.jsx)("canvas", {
        ref: LO,
        className: EO
      })
    }

    function FO(OO) {
      let {
        controller: yO,
        frames: EO,
        input: LO,
        markers: zO,
        inactiveRanges: nO,
        videoGaps: HO,
        labels: QO
      } = OO;
      const {
        timeline: VO
      } = yO, FO = (0, kO.useRef)(null), [fO, GO] = (0, kO.useState)(0), [ZO, vO] = (0, kO.useState)(null), JO = (0, kO.useRef)(null), pO = Math.max(1, VO.durationMs);
      ! function(OO, yO, EO) {
        (0, kO.useEffect)((() => {
          let kO = 0,
            LO = NaN;
          const zO = () => {
            var nO;
            kO = requestAnimationFrame(zO);
            const dO = (null !== (nO = yO.current) && void 0 !== nO ? nO : OO.getPositionMs()) / Math.max(1, OO.timeline.durationMs) * 100;
            dO !== LO && (LO = dO, EO.current.style.setProperty("--brv-position", `${dO}%`))
          };
          return zO(), () => {
            cancelAnimationFrame(kO)
          }
        }), [OO])
      }(yO, JO, FO), (0, kO.useEffect)((() => {
        const OO = FO.current,
          yO = new ResizeObserver((() => {
            GO(OO.clientWidth)
          }));
        return yO.observe(OO), () => {
          yO.disconnect()
        }
      }), []);
      const mO = (0, kO.useMemo)((() => 0 === fO ? null : function(OO, yO, EO) {
          const kO = Math.max(1, Math.min(EO, Math.floor(yO.durationMs / gO))),
            LO = yO.durationMs / kO,
            zO = new Array(kO).fill(0);
          for (const nO of OO) yO.contains(nO.atMs) && zO[Math.min(kO - 1, Math.floor(yO.toPosition(nO.atMs) / LO))]++;
          return {
            bucketMs: LO,
            fps: zO.map((OO => 0 === OO ? null : 1e3 * OO / LO))
          }
        }(EO, VO, Math.round(fO))), [EO, VO, fO]),
        jO = yO.lowFps,
        sO = (0, kO.useMemo)((() => null === mO ? null : (OO, yO, EO, kO) => {
          ! function(OO, yO, EO, kO, LO, zO) {
            OO.clearRect(0, 0, EO, kO);
            const nO = EO / yO.fps.length;
            yO.fps.forEach(((yO, EO) => {
              if (null === yO) return;
              const dO = Math.max(1, Math.min(yO, wO) / wO * kO);
              OO.fillStyle = yO < LO ? zO.lowFps : zO.fps, OO.fillRect(EO * nO, kO - dO, Math.max(1, nO), dO)
            }))
          }(OO, mO, yO, EO, jO, {
            fps: RO(kO, "--brv-fps"),
            lowFps: RO(kO, "--brv-low-fps")
          })
        }), [mO, jO]),
        oO = (0, kO.useMemo)((() => {
          if (0 === fO || !LO.inputRecorded) return null;
          const OO = function(OO, yO, EO) {
            const kO = Math.max(1, yO.durationMs) / EO,
              LO = new Array(EO).fill(0),
              zO = new Array(EO).fill(0);
            for (const nO of OO) {
              if (!nO.down || !yO.contains(nO.atMs)) continue;
              const OO = Math.min(EO - 1, Math.floor(yO.toPosition(nO.atMs) / kO));
              LO[OO]++, BO(nO) && zO[OO]++
            }
            return {
              presses: LO,
              unbound: zO
            }
          }(LO.keys, VO, Math.max(1, Math.round(fO)));
          return (yO, EO, kO, LO) => {
            ! function(OO, yO, EO, kO, LO) {
              OO.clearRect(0, 0, EO, kO);
              const zO = EO / yO.presses.length;
              yO.presses.forEach(((EO, nO) => {
                if (0 === EO) return;
                const dO = yO.unbound[nO] > 0;
                OO.globalAlpha = dO ? 1 : Math.min(1, .35 + .15 * EO), OO.fillStyle = dO ? LO.unbound : LO.presses, OO.fillRect(nO * zO, 0, Math.max(dO ? 2 : 1, zO), kO)
              })), OO.globalAlpha = 1
            }(yO, OO, EO, kO, {
              presses: RO(LO, "--brv-key-press"),
              unbound: RO(LO, "--brv-key-unbound")
            })
          }
        }), [LO, VO, fO]),
        iO = (0, kO.useMemo)((() => function(OO) {
          const yO = [];
          for (const kO of OO) {
            var EO;
            if (!BO(kO)) continue;
            let OO = yO.at(-1);
            (void 0 === OO || kO.atMs - OO.endMs > dO) && (OO = {
              startMs: kO.atMs,
              endMs: kO.atMs,
              counts: new Map
            }, yO.push(OO)), OO.endMs = kO.atMs, OO.counts.set(kO.code, (null !== (EO = OO.counts.get(kO.code)) && void 0 !== EO ? EO : 0) + 1)
          }
          return yO.map((OO => {
            let {
              startMs: yO,
              endMs: EO,
              counts: kO
            } = OO;
            return {
              startMs: yO,
              endMs: EO,
              keys: [...kO].sort(hO)
            }
          }))
        }(LO.keys.filter((OO => VO.contains(OO.atMs))))), [LO.keys, VO]),
        lO = OO => VO.toPosition(OO) / pO * 100,
        TO = OO => lO(OO) / 100 * fO,
        uO = OO => {
          const yO = FO.current.getBoundingClientRect();
          return {
            px: OO - yO.left,
            positionMs: Math.max(0, Math.min(yO.width, OO - yO.left)) / yO.width * pO
          }
        },
        qO = null === ZO || 0 === fO ? null : {
          px: ZO,
          positionMs: Math.max(0, Math.min(fO, ZO)) / fO * pO
        },
        xO = null === qO || null === mO ? null : function(OO, yO) {
          const EO = Math.max(0, Math.min(OO.fps.length - 1, Math.floor(yO / OO.bucketMs))),
            kO = OO.fps[EO];
          return null === kO ? null : Math.round(kO)
        }(mO, qO.positionMs),
        NO = null !== qO && HO.some((OO => qO.px >= TO(OO.startMs) && qO.px < TO(OO.endMs))),
        IO = null === qO ? void 0 : zO.find((OO => {
          var yO;
          return qO.px >= TO(OO.atMs) - DO && qO.px <= TO(null !== (yO = OO.endMs) && void 0 !== yO ? yO : OO.atMs) + DO
        })),
        YO = null === qO ? void 0 : iO.find((OO => qO.px >= TO(OO.startMs) - DO && qO.px <= TO(OO.endMs) + DO));
      return (0, bO.jsxs)("div", {
        ref: FO,
        className: LO.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: OO => {
          OO.currentTarget.setPointerCapture(OO.pointerId);
          const yO = uO(OO.clientX);
          vO(yO.px), JO.current = yO.positionMs
        },
        onPointerMove: OO => {
          const yO = uO(OO.clientX);
          vO(yO.px), null !== JO.current && (JO.current = yO.positionMs)
        },
        onPointerUp: OO => {
          null !== JO.current && (yO.seekToPosition(uO(OO.clientX).positionMs), JO.current = null)
        },
        onPointerCancel: () => {
          JO.current = null, vO(null)
        },
        onPointerLeave: () => {
          vO(null)
        },
        children: [(0, bO.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, bO.jsx)(cO, {
            draw: sO,
            className: "brv-seekbar-canvas"
          }), nO.map((OO => {
            const yO = lO(OO.startMs);
            return (0, bO.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${yO}%`,
                width: lO(OO.endMs) - yO + "%"
              }
            }, OO.startMs)
          })), HO.map((OO => {
            const yO = lO(OO.startMs);
            return (0, bO.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${yO}%`,
                width: lO(OO.endMs) - yO + "%"
              }
            }, OO.startMs)
          })), (0, bO.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== qO && (0, bO.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: qO.px
            }
          })]
        }), LO.inputRecorded && (0, bO.jsx)(cO, {
          draw: oO,
          className: "brv-seekbar-input"
        }), (0, bO.jsx)("div", {
          className: "brv-seekbar-markers",
          children: zO.map(((OO, yO) => {
            var EO;
            const kO = lO(OO.atMs),
              LO = void 0 !== OO.endMs;
            return (0, bO.jsx)("div", {
              className: `brv-marker brv-marker-${OO.kind}${LO?" brv-marker-range":""}`,
              style: {
                left: `${kO}%`,
                width: LO ? lO(null !== (EO = OO.endMs) && void 0 !== EO ? EO : OO.atMs) - kO + "%" : void 0
              }
            }, yO)
          }))
        }), (0, bO.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== qO && (0, bO.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: qO.px
          },
          children: [UO(qO.positionMs), null !== xO && ` \xb7 ${QO.fps(xO)}`, void 0 !== IO && ` \xb7 ${KO(IO,QO)}`, NO && ` \xb7 ${QO.videoGap}`, void 0 !== YO && ` \xb7 ${QO.unboundKeys((XO=YO.keys,XO.map((OO=>{let[yO,EO]=OO;return EO>1?`${tO(yO)} \xd7${EO}`:tO(yO)})).join(", ")))}`]
        })]
      });
      var XO
    }
    var fO = EO(6760),
      GO = EO(1358),
      ZO = EO(6539),
      vO = EO(1772),
      JO = EO(1768),
      pO = EO(1674),
      mO = EO(9e3),
      jO = EO(7526),
      sO = EO(7524);
    const oO = [.5, 1, 2, 4, 8, 16];
    var iO = EO(42729);

    function lO(OO) {
      const yO = OO.filter((OO => OO.endMs > OO.startMs)).sort(((OO, yO) => OO.startMs - yO.startMs)),
        EO = [];
      for (const kO of yO) {
        const OO = EO.at(-1);
        void 0 !== OO && kO.startMs <= OO.endMs ? OO.endMs = Math.max(OO.endMs, kO.endMs) : EO.push({
          ...kO
        })
      }
      return EO
    }
    class TO {
      constructor(OO) {
        this.zV = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.zV = lO(OO), this.positionStarts = [];
        let yO = 0;
        for (const EO of this.zV) this.positionStarts.push(yO), yO += EO.endMs - EO.startMs;
        this.durationMs = yO
      }
      get startMs() {
        var OO, yO;
        return null !== (OO = null === (yO = this.zV[0]) || void 0 === yO ? void 0 : yO.startMs) && void 0 !== OO ? OO : 0
      }
      get endMs() {
        var OO, yO;
        return null !== (OO = null === (yO = this.zV.at(-1)) || void 0 === yO ? void 0 : yO.endMs) && void 0 !== OO ? OO : 0
      }
      toPosition(OO) {
        for (let yO = 0; yO < this.zV.length; yO++) {
          const EO = this.zV[yO];
          if (OO < EO.endMs) return this.positionStarts[yO] + Math.max(0, OO - EO.startMs)
        }
        return this.durationMs
      }
      toTime(OO) {
        const yO = Math.max(0, Math.min(this.durationMs, OO));
        for (let EO = this.zV.length - 1; EO >= 0; EO--)
          if (yO >= this.positionStarts[EO]) return this.zV[EO].startMs + (yO - this.positionStarts[EO]);
        return this.startMs
      }
      contains(OO) {
        return this.zV.some((yO => OO >= yO.startMs && OO < yO.endMs))
      }
      nextPlayableTime(OO) {
        for (const yO of this.zV) {
          if (OO < yO.startMs) return yO.startMs;
          if (OO < yO.endMs) return OO
        }
        return null
      }
    }

    function uO(OO) {
      return [...OO].sort(((OO, yO) => OO.startMs - yO.startMs))
    }

    function qO(OO, yO) {
      let EO = 1 / 0,
        kO = -1 / 0;
      const LO = OO => {
        EO = Math.min(EO, OO), kO = Math.max(kO, OO)
      };
      for (const zO of [...OO.videoSegments, ...OO.telemetryChunks]) LO(zO.startMs), LO(zO.endMs);
      for (const zO of OO.domEvents) LO(yO.toEpoch(zO.timestamp));
      return EO < kO ? {
        startMs: EO,
        endMs: kO
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class xO {
      constructor(OO, yO) {
        this.wallNowMs = yO, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = OO, this.anchorWallMs = yO()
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
      timeAtWall(OO) {
        return this.playingState ? this.anchorTimeMs + (OO - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(OO) {
        this.anchorTimeMs = OO, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(OO) {
        this.reanchor(), this.speedState = OO
      }
      reanchor() {
        const OO = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(OO), this.anchorWallMs = OO
      }
    }
    const NO = "bloxd-clock";
    class IO {
      constructor(OO) {
        this.samples = void 0, this.samples = [];
        for (const EO of OO) {
          var yO;
          const OO = EO.data;
          EO.type === iO.c.Custom && (null === OO || void 0 === OO ? void 0 : OO.tag) === NO && "number" === typeof(null === (yO = OO.payload) || void 0 === yO ? void 0 : yO.epochMs) && this.samples.push({
            domMs: EO.timestamp,
            offsetMs: OO.payload.epochMs - EO.timestamp
          })
        }
        this.samples.sort(((OO, yO) => OO.domMs - yO.domMs))
      }
      toEpoch(OO) {
        return OO + this.offsetAtDom(OO)
      }
      toDom(OO) {
        return OO - this.offsetAtDom(OO)
      }
      offsetAtDom(OO) {
        var yO, EO;
        let kO = 0,
          LO = this.samples.length - 1;
        for (; kO < LO;) {
          const yO = Math.ceil((kO + LO) / 2);
          this.samples[yO].domMs <= OO ? kO = yO : LO = yO - 1
        }
        return null !== (yO = null === (EO = this.samples[kO]) || void 0 === EO ? void 0 : EO.offsetMs) && void 0 !== yO ? yO : 0
      }
    }
    const YO = new Set([iO.d.MouseMove, iO.d.MouseInteraction, iO.d.Scroll, iO.d.Input, iO.d.TouchMove, iO.d.Drag]),
      XO = "bloxd-active",
      aO = "player_death",
      CO = "error",
      PO = {
        $exception: "error",
        [CO]: "error",
        death: "death",
        [aO]: "death"
      };

    function rO(OO, yO, EO) {
      return function(OO, yO) {
        const EO = [];
        for (const kO of OO) {
          let OO = kO.startMs;
          for (const LO of yO) LO.endMs <= OO || LO.startMs >= kO.endMs || (LO.startMs > OO && EO.push({
            startMs: OO,
            endMs: LO.startMs
          }), OO = Math.max(OO, LO.endMs));
          OO < kO.endMs && EO.push({
            startMs: OO,
            endMs: kO.endMs
          })
        }
        return EO
      }(function(OO) {
        const yO = [];
        for (const EO of OO) {
          const OO = yO.at(-1);
          void 0 !== OO && EO.atMs - OO.endMs <= 5e3 ? OO.endMs = EO.atMs : yO.push({
            startMs: EO.atMs,
            endMs: EO.atMs
          })
        }
        return yO
      }(OO), lO([...yO, ...EO])).filter((OO => OO.endMs - OO.startMs >= 1e3))
    }

    function WO(OO) {
      var yO, EO, kO;
      return OO.type === iO.c.IncrementalSnapshot ? YO.has(null !== (EO = null === (kO = OO.data) || void 0 === kO ? void 0 : kO.source) && void 0 !== EO ? EO : -1) : OO.type === iO.c.Custom && (null === (yO = OO.data) || void 0 === yO ? void 0 : yO.tag) === XO
    }
    const AO = {
        [iO.e.MouseDown]: "mouse",
        [iO.e.TouchStart]: "touch"
      },
      eO = {
        [iO.e.MouseUp]: "mouse",
        [iO.e.TouchEnd]: "touch",
        [iO.e.TouchCancel]: "touch"
      };

    function SO(OO) {
      var yO, EO;
      const kO = OO.data;
      if (OO.type !== iO.c.IncrementalSnapshot || (null === kO || void 0 === kO ? void 0 : kO.source) !== iO.d.MouseInteraction) return null;
      const LO = AO[null !== (yO = kO.type) && void 0 !== yO ? yO : -1],
        zO = null !== LO && void 0 !== LO ? LO : eO[null !== (EO = kO.type) && void 0 !== EO ? EO : -1];
      return void 0 === zO ? null : {
        kind: 1 === kO.pointerType ? "touch" : zO,
        change: void 0 === LO ? -1 : 1
      }
    }

    function MO(OO) {
      var yO;
      return OO.type === iO.c.IncrementalSnapshot && (null === (yO = OO.data) || void 0 === yO ? void 0 : yO.source) === iO.d.Scroll
    }

    function Oy(OO, yO, EO) {
      const kO = [],
        LO = {},
        zO = (OO, yO) => {
          const EO = LO[OO];
          void 0 !== EO && (kO.push({
            startMs: EO.sinceMs,
            endMs: Math.min(yO, EO.sinceMs + 6e4)
          }), delete LO[OO])
        };
      let nO = 0;
      const dO = OO => {
        for (; nO < EO.length && EO[nO].startMs <= OO; nO++) zO("mouse", EO[nO].startMs), zO("touch", EO[nO].startMs)
      };
      for (const BO of OO) {
        const OO = yO.toEpoch(BO.timestamp);
        dO(OO);
        for (const yO of ["mouse", "touch"]) void 0 !== LO[yO] && OO - LO[yO].sinceMs > 6e4 && zO(yO, OO);
        if (MO(BO)) zO("touch", OO);
        else {
          const yO = SO(BO),
            EO = null === yO ? void 0 : LO[yO.kind];
          1 === (null === yO || void 0 === yO ? void 0 : yO.change) && void 0 === EO ? LO[yO.kind] = {
            count: 1,
            sinceMs: OO
          } : null !== yO && void 0 !== EO && (EO.count += yO.change, 0 === EO.count && zO(yO.kind, OO))
        }
        WO(BO) && kO.push({
          startMs: OO,
          endMs: OO
        })
      }
      return dO(1 / 0), zO("mouse", 1 / 0), zO("touch", 1 / 0), kO.sort(((OO, yO) => OO.startMs - yO.startMs))
    }

    function yy(OO, yO) {
      const EO = [];
      for (const nO of OO)
        if (nO.type === iO.c.Custom) {
          var kO;
          const OO = null === (kO = nO.data) || void 0 === kO ? void 0 : kO.tag,
            LO = void 0 === OO ? void 0 : PO[OO];
          void 0 !== LO && EO.push({
            kind: LO,
            atMs: yO.toEpoch(nO.timestamp)
          })
        } else if (nO.type === iO.c.Plugin) {
        var LO, zO;
        const OO = nO.data;
        "rrweb/console@1" !== (null === OO || void 0 === OO ? void 0 : OO.plugin) || "error" !== (null === (LO = OO.payload) || void 0 === LO ? void 0 : LO.level) && "assert" !== (null === (zO = OO.payload) || void 0 === zO ? void 0 : zO.level) || EO.push({
          kind: "error",
          atMs: yO.toEpoch(nO.timestamp)
        })
      }
      return EO
    }
    const Ey = 3e6;
    class ky {
      constructor(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ey;
        this.fetchUrls = OO, this.onUrls = yO, this.wallNowMs = EO, this.refreshableAfterMs = kO, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = EO()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const OO = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        OO > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), OO) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(OO) {
        this.inFlight = !0;
        const yO = this.wallNowMs();
        this.lastRefreshWallMs = yO;
        let EO = !1;
        OO().then((OO => {
          this.destroyed || (this.urlsFetchedAtWallMs = yO, this.onUrls(OO))
        })).catch((OO => {
          console.error("Failed to refresh the replay's URLs.", OO), EO = !0
        })).finally((() => {
          this.inFlight = !1, EO && this.request()
        }))
      }
    }
    class Ly {
      constructor(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ey;
        this.source = OO, this.description = yO, this.wallNowMs = EO, this.refreshableAfterMs = kO, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(OO) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const yO = this.wallNowMs();
        for (const EO of OO) this.entries.set(EO.sequence, {
          urls: EO,
          fetchedAtWallMs: yO
        })
      }
      get(OO) {
        const yO = this.getFresh(OO);
        return null !== yO ? yO : null === this.source || this.unavailable.has(OO) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(OO) {
        return null === this.getFresh(OO) && !this.unavailable.has(OO)
      }
      request(OO) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const yO = OO.filter((OO => this.needs(OO)));
        yO.length > 0 && this.fetch(this.source, yO.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(OO) {
        const yO = this.entries.get(OO);
        return void 0 === yO ? null : null === this.source || this.wallNowMs() - yO.fetchedAtWallMs < this.refreshableAfterMs ? yO.urls : null
      }
      fetch(OO, yO) {
        this.inFlight = !0;
        const EO = this.wallNowMs();
        OO.load(yO).then((OO => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const kO = new Set;
          for (const yO of OO) this.entries.set(yO.sequence, {
            urls: yO,
            fetchedAtWallMs: EO
          }), kO.add(yO.sequence);
          for (const EO of yO) kO.has(EO) || (console.warn(`Replay sequence ${EO} has no ${this.description}.`), this.unavailable.add(EO))
        })).catch((OO => {
          console.error(`Failed to fetch the replay's ${this.description}.`, OO), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class zy {
      constructor(OO, yO, EO, kO) {
        let LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          zO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          nO = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Ey;
        this.load = yO, this.onLoaded = EO, this.onFailed = kO, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = ny([]), this.hidden = [], this.destroyed = !1, this.chunks = [...OO].sort(((OO, yO) => OO.startMs - yO.startMs)).map((OO => ({
          chunk: OO,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new Ly(LO, "telemetry URLs", zO, nO), this.urls.reset(Hy(OO))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((OO => "loaded" === OO.status)).length
      }
      update(OO, yO, EO) {
        if (null === this.load || this.destroyed) return;
        const kO = yO.toPosition(OO),
          LO = yO.toTime(kO - 1e4),
          zO = yO.toTime(kO + 6e4 * Math.max(1, EO)),
          nO = yO.toTime(kO + 12e4 * Math.max(1, EO)),
          dO = this.chunks.filter((OO => "idle" === OO.status && OO.chunk.endMs >= LO && OO.chunk.startMs <= nO)).sort(((yO, EO) => Qy(OO, yO.chunk) - Qy(OO, EO.chunk)));
        this.urls.request(dO.flatMap((OO => {
          var yO;
          let {
            chunk: EO
          } = OO;
          return null !== (yO = EO.sequence) && void 0 !== yO ? yO : []
        })));
        for (const BO of dO) {
          if (this.loading >= 3) return;
          const OO = BO.chunk.startMs <= zO ? this.getUrl(BO.chunk) : null;
          null !== OO && this.startLoad(BO, OO, this.load)
        }
      }
      replaceUrls(OO) {
        this.urls.reset(Hy(OO));
        for (const yO of this.chunks) {
          const EO = OO.find((OO => OO.startMs === yO.chunk.startMs && OO.endMs === yO.chunk.endMs));
          void 0 !== EO && (yO.chunk = EO, "failed" === yO.status && (yO.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(OO) {
        var yO;
        if (void 0 === OO.sequence) return null !== (yO = OO.url) && void 0 !== yO ? yO : null;
        const EO = this.urls.get(OO.sequence);
        return "string" === typeof EO ? null : EO.url
      }
      startLoad(OO, yO, EO) {
        OO.status = "loading", OO.attempts++, this.loading++, EO(yO).then((yO => {
          this.destroyed || (OO.status = "loaded", OO.telemetry = yO, this.merge(), this.onLoaded())
        })).catch((yO => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${OO.chunk.startMs}-${OO.chunk.endMs}.`, yO), OO.status = OO.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const OO = function(OO) {
          const yO = [];
          let EO = !1;
          for (const kO of OO) {
            const OO = yO.at(-1);
            if (null === kO.telemetry) {
              EO = !1;
              continue
            }
            const LO = dy(kO.telemetry, kO.chunk);
            void 0 !== OO && EO && kO.chunk.startMs <= OO.endMs + 1e3 ? (OO.telemetry.push(LO), OO.endMs = kO.chunk.endMs) : (yO.push({
              telemetry: [LO],
              endMs: kO.chunk.endMs
            }), EO = !0)
          }
          return yO.map((OO => ({
            telemetry: By(ny(OO.telemetry), OO.endMs),
            endMs: OO.endMs
          })))
        }(this.chunks);
        this.merged = ny(OO.map((OO => OO.telemetry))), this.hidden = OO.flatMap((OO => function(OO, yO) {
          const EO = [];
          let kO = null;
          for (const {
              atMs: LO,
              event: zO
            }
            of OO.events) "hidden" === zO && null === kO ? kO = LO : "visible" === zO && null !== kO && (EO.push({
            startMs: kO,
            endMs: LO
          }), kO = null);
          return null !== kO && EO.push({
            startMs: kO,
            endMs: yO
          }), lO(EO)
        }(OO.telemetry, OO.endMs)))
      }
    }

    function ny(OO) {
      return {
        inputRecorded: OO.some((OO => OO.keys.length > 0)),
        frames: OO.flatMap((OO => OO.frames)),
        states: OO.flatMap((OO => OO.states)),
        events: OO.flatMap((OO => OO.events)),
        actions: OO.flatMap((OO => OO.actions)),
        keys: OO.flatMap((OO => OO.keys))
      }
    }

    function dy(OO, yO) {
      const {
        actions: EO
      } = OO;
      return !OO.inputRecorded || EO.length > 0 && EO[0].atMs <= yO.startMs + 1 ? OO : {
        ...OO,
        actions: [{
          atMs: yO.startMs,
          bits: 0
        }, ...EO]
      }
    }

    function By(OO, yO) {
      const EO = OO.actions.at(-1);
      return void 0 === EO || 0 === EO.bits ? OO : {
        ...OO,
        actions: [...OO.actions, {
          atMs: yO,
          bits: 0
        }]
      }
    }

    function Hy(OO) {
      return OO.flatMap((OO => {
        let {
          sequence: yO,
          url: EO
        } = OO;
        return void 0 === yO || void 0 === EO ? [] : [{
          sequence: yO,
          url: EO
        }]
      }))
    }

    function Qy(OO, yO) {
      return OO < yO.startMs ? yO.startMs - OO : OO > yO.endMs ? 2 * (OO - yO.endMs) : 0
    }
    class hy {
      constructor(OO, yO, EO, kO) {
        this.data = OO, this.domClock = yO, this.timeline = EO, this.options = kO, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new zy(OO.telemetryChunks, kO.loadTelemetryChunk, (() => {
          this.rebuild()
        }), kO.onTelemetryFailed, kO.telemetryUrls), this.rebuild()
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
      update(OO, yO) {
        this.telemetry.update(OO, this.timeline, yO)
      }
      replaceTelemetryUrls(OO) {
        this.telemetry.replaceUrls(OO)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(OO) {
        return this.telemetry.hiddenRanges.some(Vy(OO))
      }
      isVideoGapAt(OO) {
        return this.videoGapRanges.some(Vy(OO))
      }
      rebuild() {
        const OO = this.telemetry.telemetry,
          yO = this.telemetry.hiddenRanges;
        var EO, kO;
        this.videoGapRanges = rO(OO.frames, this.data.videoSegments, yO), null !== this.activity && (EO = this.activity.hidden, kO = yO, EO.length === kO.length && EO.every(((OO, yO) => OO.startMs === kO[yO].startMs && OO.endMs === kO[yO].endMs))) || (this.activity = {
          hidden: yO,
          zV: Oy(this.data.domEvents, this.domClock, yO)
        }), this.inactiveRangeList = function(OO, yO, EO, kO) {
          const LO = [...yO];
          if (OO.length > 0) {
            let yO = EO.startMs;
            for (const zO of [...OO, {
                startMs: EO.endMs,
                endMs: EO.endMs
              }]) {
              const OO = zO.startMs - 1e3;
              OO - yO >= kO && LO.push({
                startMs: yO,
                endMs: OO
              }), yO = Math.max(yO, zO.endMs)
            }
          }
          return lO(LO).filter((OO => OO.endMs - OO.startMs >= kO))
        }(this.activity.zV, yO, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(OO) {
          const {
            timeline: yO
          } = OO;
          return [...yy(OO.domEvents, OO.domClock), ...OO.telemetry.events.filter((OO => {
            let {
              event: yO
            } = OO;
            return "contextLost" === yO
          })).map((OO => {
            let {
              atMs: yO
            } = OO;
            return {
              kind: "graphicsCrash",
              atMs: yO
            }
          })), ...OO.hidden.map((OO => ({
            kind: "hidden",
            atMs: OO.startMs,
            endMs: OO.endMs
          }))), ...OO.extraMarkers].filter((OO => OO.atMs >= yO.startMs && OO.atMs <= yO.endMs && (yO.contains(OO.atMs) || yO.contains(OO.atMs - 1)))).sort(((OO, yO) => OO.atMs - yO.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: OO,
          extraMarkers: this.data.markers,
          hidden: yO,
          timeline: this.timeline
        })
      }
    }

    function Vy(OO) {
      return yO => OO >= yO.startMs && OO < yO.endMs
    }
    class ty {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (OO, yO, EO) => {
            let {
              replayer: kO
            } = EO;
            this.record(OO), yO && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(kO)
            })))
          }
        }
      }
      settle(OO) {
        const yO = OO.iframe.contentDocument;
        if (null === yO || void 0 === yO || !yO.documentElement.classList.contains("rrweb-paused")) return;
        const EO = OO.getMetaData().startTime + OO.getCurrentTime();
        ! function(OO, yO, EO, kO) {
          for (const LO of OO) {
            const OO = LO.effect,
              zO = EO.get(yO.getId(OO.target)),
              nO = void 0 === zO ? 1 / 0 : kO - zO,
              dO = Math.min(Math.max(nO, Number(LO.currentTime)), Number(OO.getComputedTiming().endTime));
            Number.isFinite(dO) && (LO.currentTime = dO)
          }
        }(yO.getAnimations(), OO.getMirror(), this.addedAt, EO)
      }
      record(OO) {
        if (OO.type === iO.c.FullSnapshot) this.addedAt.clear();
        else if (OO.type === iO.c.IncrementalSnapshot && OO.data.source === iO.d.Mutation) {
          for (const {
              id: yO
            }
            of OO.data.removes) this.addedAt.delete(yO);
          for (const {
              node: yO
            }
            of OO.data.adds) this.addedAt.set(yO.id, OO.timestamp)
        }
      }
    }
    const gy = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      wy = new Set(["srcset", "imagesrcset"]),
      by = new Set(["to", "from", "by", "values"]),
      Dy = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      Uy = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      Ry = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      Ky = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      cy = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      Fy = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      fy = /^data:image\/(?!svg)/i,
      Gy = "about:invalid";

    function Zy(OO, yO) {
      let {
        hosts: EO
      } = yO, kO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const LO = OO.trim();
      if (/[\\\u0000-\u001f]/.test(LO)) return !1;
      if (!Fy.test(LO)) return !0;
      let zO;
      try {
        zO = new URL(LO.startsWith("//") ? `https:${LO}` : LO)
      } catch {
        return !1
      }
      return "data:" === zO.protocol ? kO ? "text/css" !== LO.slice(5).split(/[,;]/)[0].trim().toLowerCase() : fy.test(LO) : "blob:" === zO.protocol || ("http:" === zO.protocol || "https:" === zO.protocol) && EO.some((OO => zO.hostname === OO || zO.hostname.endsWith(`.${OO}`)))
    }

    function vy(OO, yO) {
      return OO.replace(Uy, (function(OO) {
        for (var EO = arguments.length, kO = new Array(EO > 1 ? EO - 1 : 0), LO = 1; LO < EO; LO++) kO[LO - 1] = arguments[LO];
        if (Zy(kO.slice(0, 7).find((OO => "string" === typeof OO)), yO, !0)) return OO;
        const zO = OO.slice(0, 4).toLowerCase();
        return "url(" === zO ? `url("${Gy}")` : "@imp" === zO ? `@import "${Gy}"` : `"${Gy}"`
      }))
    }

    function Jy(OO) {
      return cy.test(OO.replace(Uy, '""'))
    }

    function py(OO) {
      let yO = "between";
      for (let EO = 0; EO < OO.length; EO++) {
        const kO = OO[EO];
        if ("/" === kO && "*" === OO[EO + 1]) {
          if (EO = OO.indexOf("*/", EO + 2), -1 === EO) return "open";
          EO++, yO = "between"
        } else if ('"' === kO || "'" === kO) {
          for (EO++; EO < OO.length && OO[EO] !== kO && !/[\n\r\f]/.test(OO[EO]); EO++) "\\" === OO[EO] && EO++;
          if (EO >= OO.length) return "open";
          yO = "token"
        } else "\\" === kO ? (EO++, yO = "token") : ";" === kO || "{" === kO || "}" === kO ? yO = "between" : /\s/.test(kO) || (yO = "token")
      }
      return yO
    }

    function my(OO, yO) {
      const EO = vy(OO, yO);
      if (Jy(EO) || "open" === py(EO)) return "";
      if (!EO.includes("\\")) return EO;
      const kO = function(OO) {
        return OO.replace(Ky, ((OO, yO, EO) => void 0 !== yO ? String.fromCodePoint(Math.min(parseInt(yO, 16), 1114111)) : null !== EO && void 0 !== EO ? EO : ""))
      }(EO);
      return vy(kO, yO) !== kO || Jy(kO) ? "" : EO
    }

    function jy(OO, yO) {
      const EO = Ry.test(OO) ? my(OO, yO) : OO;
      return EO.split("/* rr_split */").every((OO => "between" === py(OO))) ? EO : ""
    }

    function sy(OO, yO, EO) {
      if ("string" === typeof yO) {
        const kO = OO.toLowerCase();
        if (Dy.has(kO)) return null;
        if (wy.has(kO)) return function(OO, yO) {
          return OO.split(",").every((OO => {
            const EO = OO.trim().split(/\s+/)[0];
            return void 0 === EO || "" === EO || Zy(EO, yO)
          }))
        }(yO, EO) ? yO : null;
        if (by.has(kO)) {
          return yO.split(";").every((OO => Zy(OO, EO))) ? sy("", yO, EO) : null
        }
        return gy.has(kO) ? Zy(yO, EO) ? yO : null : "_csstext" === kO ? jy(yO, EO) : Ry.test(yO) ? my(yO, EO) : yO
      }
      if (Array.isArray(yO)) return yO.map((OO => sy("", OO, EO)));
      if (null !== yO && "object" === typeof yO) {
        const kO = "style" === OO.toLowerCase(),
          LO = {};
        for (const [OO, nO] of Object.entries(yO)) LO[OO] = sy(kO ? "" : OO, nO, EO);
        const {
          id: zO
        } = LO;
        if ("number" === typeof zO && EO.styleTextIds.has(zO))
          for (const OO of ["textContent", "value"]) {
            const yO = LO[OO];
            "string" === typeof yO && (LO[OO] = jy(yO, EO))
          }
        return LO
      }
      return yO
    }

    function oy(OO, yO) {
      const EO = (OO, kO) => {
        if (null === OO || "object" !== typeof OO) return;
        const LO = OO;
        if (yO(LO, kO), Array.isArray(LO.childNodes))
          for (const yO of LO.childNodes) EO(yO, LO.id)
      };
      for (const kO of OO) {
        const OO = kO.data;
        if (kO.type === iO.c.FullSnapshot) EO(null === OO || void 0 === OO ? void 0 : OO.node, null);
        else if (kO.type === iO.c.IncrementalSnapshot && Array.isArray(null === OO || void 0 === OO ? void 0 : OO.adds))
          for (const yO of OO.adds) EO(null === yO || void 0 === yO ? void 0 : yO.node, null === yO || void 0 === yO ? void 0 : yO.parentId)
      }
    }

    function iy(OO) {
      const yO = new Set,
        EO = [];
      oy(OO, ((OO, kO) => {
        let {
          id: LO,
          tagName: zO
        } = OO;
        "number" === typeof LO && ("string" === typeof zO && "style" === zO.toLowerCase() && yO.add(LO), EO.push({
          id: LO,
          parentId: kO
        }))
      }));
      const kO = new Set;
      for (const {
          id: LO,
          parentId: zO
        }
        of EO) "number" === typeof zO && yO.has(zO) && kO.add(LO);
      return kO
    }
    const ly = {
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
      Ty = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      uy = "(min-width: 0px)",
      qy = "(not (min-width: 0px))",
      xy = /@media\b[^{;]*/gi,
      Ny = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      Iy = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      Yy = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function Xy(OO) {
      const yO = OO.attributes,
        EO = null === yO || void 0 === yO ? void 0 : yO.rel,
        kO = null === yO || void 0 === yO ? void 0 : yO.href;
      return "link" === OO.tagName && "string" === typeof EO && EO.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof kO ? kO : null
    }

    function ay(OO) {
      const yO = new Map;
      oy(OO, (OO => {
        const EO = Xy(OO);
        null !== EO && yO.set(OO.id, EO)
      }));
      const EO = new Map;
      for (const LO of OO) {
        const OO = LO.data;
        if (LO.type === iO.c.IncrementalSnapshot && (null === OO || void 0 === OO ? void 0 : OO.source) === iO.d.Mutation)
          for (const LO of null !== (kO = OO.attributes) && void 0 !== kO ? kO : []) {
            var kO;
            const OO = LO.attributes._cssText,
              zO = yO.get(LO.id);
            "string" !== typeof OO || void 0 === zO || EO.has(zO) || EO.set(zO, OO)
          }
      }
      return EO
    }

    function Cy(OO, yO, EO) {
      var kO;
      if ("string" === typeof OO) {
        if (!yO) return OO;
        const kO = function(OO) {
          return OO.replace(Iy, "$1-webkit-mask-clip: $3; $2")
        }(OO);
        return null === EO.pointer ? kO : function(OO, yO) {
          return OO.replace(xy, (OO => OO.replace(Ny, ((OO, EO, kO) => {
            const LO = EO.toLowerCase(),
              zO = ly[yO][LO];
            if (void 0 === kO) return "none" === zO ? qy : uy;
            const nO = kO.toLowerCase();
            return Ty[LO].includes(nO) ? nO === zO ? uy : qy : OO
          }))))
        }(kO, EO.pointer)
      }
      if (Array.isArray(OO)) {
        let yO = !1;
        const kO = OO.map((OO => {
          const kO = Cy(OO, !1, EO);
          return yO ||= kO !== OO, kO
        }));
        return yO ? kO : OO
      }
      if (null === OO || "object" !== typeof OO) return OO;
      const LO = function(OO, yO) {
          const EO = OO.attributes,
            kO = Xy(OO),
            LO = null !== kO && void 0 === (null === EO || void 0 === EO ? void 0 : EO._cssText) ? yO.sheets.get(kO) : void 0;
          return void 0 === LO ? OO : {
            ...OO,
            attributes: {
              ...EO,
              _cssText: LO
            }
          }
        }(OO, EO),
        {
          id: zO
        } = LO,
        nO = "number" === typeof zO && EO.styleTextIds.has(zO);
      let dO = null;
      for (const [BO, HO] of Object.entries(LO)) {
        const OO = Cy(HO, Yy.has(BO) || nO && ("textContent" === BO || "value" === BO), EO);
        OO !== HO && (dO ??= {
          ...LO
        }, dO[BO] = OO)
      }
      return null !== (kO = dO) && void 0 !== kO ? kO : LO
    }
    const Py = "brv-styles",
      ry = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      Wy = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${ry.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class Ay {
      static create(OO, yO, EO, kO, LO, zO, nO, dO) {
        if (!yO.some((OO => OO.type === iO.c.FullSnapshot))) return null;
        const BO = function(OO, yO) {
          const EO = {
            sheets: ay(OO),
            styleTextIds: iy(OO),
            pointer: yO
          };
          return OO.map((OO => {
            if (OO.type !== iO.c.FullSnapshot && OO.type !== iO.c.IncrementalSnapshot) return OO;
            const yO = Cy(OO.data, !1, EO);
            return yO === OO.data ? OO : {
              ...OO,
              data: yO
            }
          }))
        }(function(OO, yO) {
          const EO = {
            hosts: yO,
            styleTextIds: iy(OO)
          };
          return OO.map((OO => OO.type === iO.c.Meta ? OO : {
            ...OO,
            data: sy("data", OO.data, EO)
          }))
        }(yO, zO), EO);
        return new Ay(OO, BO, kO, LO, nO, dO)
      }
      constructor(OO, yO, EO, kO, LO, zO) {
        var nO, dO, BO, HO;
        this.domClock = EO, this.canvasSelectors = kO, this.videoLayer = LO, this.replayer = void 0, this.pausedAnimations = new ty, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (nO = null === (dO = yO[0]) || void 0 === dO ? void 0 : dO.timestamp) && void 0 !== nO ? nO : 0, this.lastDomMs = null !== (BO = null === (HO = yO.at(-1)) || void 0 === HO ? void 0 : HO.timestamp) && void 0 !== BO ? BO : 0, this.replayer = new iO.h(yO, {
          root: OO,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: ry
        }), this.replayer.on("resize", (OO => {
          const {
            width: yO,
            height: EO
          } = OO;
          zO({
            width: yO,
            height: EO
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(OO, yO) {
        const EO = this.domOffsetAt(OO);
        yO ? this.replayer.play(EO) : this.replayer.pause(EO), this.lastDomCheckMs = performance.now()
      }
      update(OO, yO, EO) {
        EO - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = EO, this.placeVideoOverCanvas()), yO && EO - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = EO, this.checkDrift(OO))
      }
      setSpeed(OO) {
        this.replayer.setConfig({
          speed: OO
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(OO) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(OO)) - this.firstDomMs)
      }
      checkDrift(OO) {
        const yO = this.domOffsetAt(OO);
        yO >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - yO) > 400 && this.replayer.play(yO)
      }
      placeVideoOverCanvas() {
        const OO = this.replayer.iframe.contentDocument,
          yO = null === OO ? null : function(OO, yO) {
            for (const EO of yO) {
              const yO = OO.querySelector(EO);
              if (null !== yO) return yO
            }
            return null
          }(OO, this.canvasSelectors),
          EO = this.videoLayer.element;
        null !== yO ? (EO.previousSibling !== yO && yO.after(EO), EO.style.display = "", EO.style.left = `${yO.offsetLeft}px`, EO.style.top = `${yO.offsetTop}px`, EO.style.width = `${yO.offsetWidth}px`, EO.style.height = `${yO.offsetHeight}px`) : EO.style.display = "none"
      }
    }
    const ey = {
      width: 1280,
      height: 720
    };
    class Sy {
      constructor(OO, yO) {
        this.root = OO, this.onViewportChanged = yO, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", OO.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(OO)
      }
      setViewport(OO) {
        var yO;
        null === OO || OO.width <= 0 || OO.height <= 0 || OO.width === (null === (yO = this.viewport) || void 0 === yO ? void 0 : yO.width) && OO.height === this.viewport.height || (this.viewport = OO, this.element.style.width = `${OO.width}px`, this.element.style.height = `${OO.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var OO;
        const yO = null !== (OO = this.viewport) && void 0 !== OO ? OO : ey,
          EO = this.root.getBoundingClientRect(),
          kO = Math.min(EO.width / yO.width, EO.height / yO.height),
          LO = (EO.width - yO.width * kO) / 2,
          zO = (EO.height - yO.height * kO) / 2;
        this.element.style.transform = `translate(${LO}px, ${zO}px) scale(${kO})`
      }
    }
    class My {
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ey;
        this.urls = void 0, this.urls = new Ly(OO, "video URLs", yO, EO)
      }
      reset(OO) {
        this.urls.reset(OO.flatMap((OO => {
          var yO;
          return null !== (yO = function(OO) {
            return "url" in OO ? null === OO.url ? null : {
              sequence: OO.sequence,
              url: OO.url
            } : void 0 === OO.partUrls ? null : {
              sequence: OO.sequence,
              partUrls: OO.partUrls
            }
          }(OO)) && void 0 !== yO ? yO : []
        })))
      }
      get(OO) {
        return this.urls.get(OO)
      }
      update(OO, yO, EO) {
        this.urls.request(function(OO, yO, EO, kO) {
          return OO.filter((OO => OO.endMs > yO && OO.startMs < yO + EO && kO(OO.sequence))).map((OO => OO.sequence))
        }(OO, yO, 12e4 * Math.max(1, EO), (OO => this.urls.needs(OO))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function OE(OO, yO, EO) {
      const kO = [];
      let LO = OO.length,
        zO = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, OO.length)
      }, (() => (async () => {
        for (; zO < LO;) {
          const dO = zO++;
          try {
            kO[dO] = await yO(OO[dO], EO)
          } catch (nO) {
            if (EO.aborted) throw nO;
            console.warn(`Replay video part ${dO} failed to load; playing the parts before it.`, nO), LO = Math.min(LO, dO)
          }
        }
      })()))), kO.slice(0, LO)
    }

    function yE(OO) {
      const yO = [];
      let EO = 0;
      for (const QO of OO) yO.push(EO), EO += QO.byteLength;
      let kO = 0;
      const LO = EO => {
          for (; yO[kO] > EO;) kO--;
          for (; kO + 1 < yO.length && yO[kO + 1] <= EO;) kO++;
          return OO[kO][EO - yO[kO]]
        },
        zO = OO => LO(OO) * 2 ** 24 + 65536 * LO(OO + 1) + 256 * LO(OO + 2) + LO(OO + 3);
      let nO = 0,
        dO = !1,
        BO = !1,
        HO = 0;
      for (; nO + 8 <= EO;) {
        const OO = String.fromCharCode(LO(nO + 4), LO(nO + 5), LO(nO + 6), LO(nO + 7));
        let yO = zO(nO);
        if (1 === yO) {
          if (nO + 16 > EO) break;
          yO = zO(nO + 8) * 2 ** 32 + zO(nO + 12)
        } else 0 === yO && (yO = EO - nO);
        if (yO < 8 || nO + yO > EO) break;
        nO += yO, "moov" === OO ? dO = !0 : "moof" === OO ? BO = !0 : "mdat" === OO && BO ? (BO = !1, HO = nO) : !BO && HO > 0 && (HO = nO)
      }
      return dO && HO > 0 ? HO : null
    }
    async function EE(OO, yO) {
      const EO = await fetch(OO, {
        signal: yO
      });
      if (!EO.ok) throw new Error(`HTTP ${EO.status}`);
      return EO.arrayBuffer()
    }
    class kE {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EE,
          yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = OO, this.capacity = yO, this.blobs = new Map
      }
      get(OO, yO) {
        const EO = LE(OO, yO),
          kO = this.blobs.get(EO);
        return void 0 === kO ? null : (this.remember(EO, kO), kO)
      }
      async load(OO, yO, EO) {
        const kO = await OE(yO, this.fetchPart, EO),
          LO = function(OO) {
            const yO = OO.map((OO => new Uint8Array(OO))),
              EO = yE(yO);
            return null === EO ? null : new Blob(function(OO, yO) {
              const EO = [];
              let kO = yO;
              for (const LO of OO) {
                if (kO <= 0) break;
                EO.push(LO.byteLength <= kO ? LO : LO.subarray(0, kO)), kO -= LO.byteLength
              }
              return EO
            }(yO, EO), {
              type: "video/mp4"
            })
          }(kO);
        return null !== LO && kO.length === yO.length && this.remember(LE(OO, yO.length), LO), LO
      }
      remember(OO, yO) {
        this.blobs.delete(OO), this.blobs.set(OO, yO), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function LE(OO, yO) {
      return `${OO}/${yO}`
    }

    function zE(OO) {
      const yO = function(OO) {
        return OO.map(((yO, EO) => {
          const kO = OO[EO + 1];
          return void 0 === kO ? yO.endMs : Math.min(yO.endMs, kO.startMs)
        }))
      }(OO);
      return OO.map(((OO, EO) => ({
        ...OO,
        endMs: yO[EO]
      }))).filter((OO => OO.endMs > OO.startMs))
    }

    function nE(OO, yO) {
      let EO = 0,
        kO = OO.length - 1;
      for (; EO <= kO;) {
        const LO = EO + kO >> 1,
          zO = OO[LO];
        if (yO < zO.startMs) kO = LO - 1;
        else {
          if (!(yO >= zO.endMs)) return zO;
          EO = LO + 1
        }
      }
      return null
    }

    function dE(OO, yO) {
      return (yO - OO.startMs) / 1e3
    }

    function BE(OO) {
      return Math.max(.4, .1 * OO)
    }

    function HE(OO) {
      return Math.max(.0625, Math.min(16, OO))
    }
    class QE {
      constructor(OO, yO, EO, kO, LO, zO, nO) {
        this.still = yO, this.clock = EO, this.frameDurationS = kO, this.wallNowMs = LO, this.onLoadFailed = nO, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new kE, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = zE(OO), this.segmentUrls = new My(zO), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(OO) {
        var yO, EO;
        const kO = null !== (yO = null !== (EO = nE(this.segments, OO)) && void 0 !== EO ? EO : this.segments.find((yO => yO.startMs > OO))) && void 0 !== yO ? yO : this.segments.at(-1);
        return void 0 === kO ? null : {
          width: kO.width,
          height: kO.height
        }
      }
      failedAt(OO) {
        const yO = nE(this.segments, OO);
        return null !== yO && this.failed.has(yO.sequence)
      }
      replaceSegments(OO, yO) {
        for (const EO of this.slots.values()) this.release(EO);
        this.slots.clear(), this.failed.clear(), this.segments = zE(OO), this.segmentUrls.reset(this.segments), this.still = yO
      }
      update(OO) {
        var yO, EO;
        this.segmentUrls.update(this.segments, OO, this.clock.speed);
        const kO = nE(this.segments, OO),
          LO = function(OO, yO) {
            const EO = OO.find((OO => OO.startMs > yO));
            return void 0 === EO ? null : EO.startMs - yO <= ("parts" in EO ? 15e3 : 8e3) ? EO : null
          }(this.segments, OO);
        this.evictExcept([kO, LO, null !== (yO = null === (EO = this.shown) || void 0 === EO ? void 0 : EO.segment) && void 0 !== yO ? yO : null]), null !== LO && this.getSlot(LO), this.showStill(null === kO ? function(OO, yO, EO) {
          if (null === yO) return null;
          const kO = OO.at(-1);
          return void 0 === kO ? EO >= yO.atMs - 1e4 ? yO : null : EO >= kO.endMs && Math.abs(yO.atMs - kO.endMs) <= 1e4 ? yO : null
        }(this.segments, this.still, OO) : null);
        const zO = null === kO ? null : this.getSlot(kO);
        if (null !== zO) {
          this.sync(zO, dE(zO.segment, OO)), zO.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !zO.video.seeking && this.show(zO);
          for (const OO of this.slots.values()) OO === zO || OO.video.paused || OO.video.pause()
        } else {
          null === kO && this.show(null);
          for (const OO of this.slots.values()) OO.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: OO,
          sumAbsDriftMs: yO,
          maxAbsDriftMs: EO,
          withinOneFrame: kO,
          seeks: LO
        } = this.stats;
        return {
          frames: OO,
          meanAbsDriftMs: 0 === OO ? 0 : yO / OO,
          maxAbsDriftMs: EO,
          withinOneFrame: 0 === OO ? 1 : kO / OO,
          seeks: LO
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
        for (const OO of this.slots.values()) this.release(OO);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(OO, yO) {
        const {
          video: EO
        } = OO;
        if (EO.seeking) return;
        const {
          playing: kO,
          speed: LO
        } = this.clock, zO = kO && LO < 16, nO = function(OO) {
          let {
            targetS: yO,
            currentS: EO,
            playing: kO,
            speed: LO,
            frameDurationS: zO
          } = OO;
          const nO = EO - yO;
          if (!kO) return Math.abs(nO) > zO / 2 ? {
            kind: "seek",
            mediaTimeS: yO
          } : {
            kind: "none"
          };
          if (Math.abs(nO) > BE(LO)) return {
            kind: "seek",
            mediaTimeS: yO
          };
          if (Math.abs(nO) < zO / 4) return {
            kind: "rate",
            playbackRate: HE(LO)
          };
          const dO = LO - nO / .5;
          return {
            kind: "rate",
            playbackRate: HE(Math.max(.5 * LO, Math.min(1.5 * LO, dO)))
          }
        }({
          targetS: yO,
          currentS: EO.currentTime,
          playing: zO,
          speed: LO,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === nO.kind) {
          const yO = this.seekLatencyS * LO,
            dO = kO ? zO ? Math.min(yO, BE(LO) / 2) : yO : 0;
          OO.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, zO && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), EO.currentTime = Math.max(0, nO.mediaTimeS + dO)
        } else "rate" === nO.kind && Math.abs(EO.playbackRate - nO.playbackRate) > .001 && (EO.playbackRate = nO.playbackRate);
        zO && EO.paused && EO.currentTime < EO.duration ? (EO.playbackRate = HE(LO), EO.play().catch((OO => {
          console.warn("Replay video refused to play.", OO)
        }))) : zO || EO.paused || EO.pause()
      }
      getSlot(OO) {
        const yO = this.slots.get(OO.sequence);
        if (void 0 !== yO) return yO;
        const EO = "parts" in OO ? this.blobs.get(OO.sequence, OO.parts) : null,
          kO = null === EO ? this.segmentUrls.get(OO.sequence) : null;
        if ("pending" === kO) return null;
        if ("failed" === kO) return this.failed.has(OO.sequence) || (console.error(`Replay video segment ${OO.sequence} has no URLs to load.`), this.markFailed(OO)), null;
        const LO = document.createElement("video");
        LO.className = "brv-video", LO.muted = !0, LO.playsInline = !0, LO.preload = "auto", LO.disablePictureInPicture = !0;
        const zO = {
          segment: OO,
          video: LO,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== EO ? this.playBlob(zO, EO) : null !== kO && ("url" in kO ? LO.src = kO.url : this.loadParts(zO, kO.partUrls)), LO.addEventListener("seeked", (() => {
          if (null !== zO.seekStartedWallMs) {
            const OO = (this.wallNowMs() - zO.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, OO), zO.seekStartedWallMs = null
          }
        })), LO.addEventListener("loadeddata", (() => {
          this.slots.get(OO.sequence) === zO && this.failed.delete(OO.sequence)
        })), LO.addEventListener("error", (() => {
          this.slots.get(OO.sequence) === zO && (console.error(`Replay video segment ${OO.sequence} failed to load.`, LO.error), this.markFailed(OO))
        })), this.watchFrames(zO), this.element.appendChild(LO), this.slots.set(OO.sequence, zO), zO
      }
      loadParts(OO, yO) {
        this.blobs.load(OO.segment.sequence, yO, OO.abort.signal).then((yO => {
          if (this.slots.get(OO.segment.sequence) === OO) return null === yO ? (console.error(`Replay video segment ${OO.segment.sequence} has no playable parts.`), void this.markFailed(OO.segment)) : void this.playBlob(OO, yO)
        }), (yO => {
          this.slots.get(OO.segment.sequence) === OO && (console.error(`Replay video segment ${OO.segment.sequence} failed to load.`, yO), this.markFailed(OO.segment))
        }))
      }
      playBlob(OO, yO) {
        OO.objectUrl = URL.createObjectURL(yO), OO.video.src = OO.objectUrl
      }
      markFailed(OO) {
        this.failed.add(OO.sequence), this.onLoadFailed()
      }
      showStill(OO) {
        const yO = null !== OO && OO.url !== this.failedStillUrl ? OO : null;
        null !== yO && this.stillImage.getAttribute("src") !== yO.url && (this.stillImage.src = yO.url);
        const EO = null !== yO && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        EO !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", EO), this.stillShown = EO)
      }
      show(OO) {
        var yO;
        this.shown !== OO && (null === (yO = this.shown) || void 0 === yO || yO.video.classList.remove("brv-video-shown"), null === OO || void 0 === OO || OO.video.classList.add("brv-video-shown"), this.shown = OO)
      }
      evictExcept(OO) {
        for (const [yO, EO] of this.slots) OO.includes(EO.segment) || (this.release(EO), this.slots.delete(yO))
      }
      release(OO) {
        this.shown === OO && (this.shown = null), OO.abort.abort(), OO.video.pause(), OO.video.removeAttribute("src"), OO.video.load(), OO.video.remove(), null !== OO.objectUrl && URL.revokeObjectURL(OO.objectUrl)
      }
      watchFrames(OO) {
        const {
          video: yO
        } = OO;
        if ("function" !== typeof yO.requestVideoFrameCallback) return;
        const EO = (kO, LO) => {
          if (!this.slots.has(OO.segment.sequence)) return;
          const zO = yO.ownerDocument.defaultView,
            nO = null === zO ? 0 : zO.performance.timeOrigin - performance.timeOrigin,
            dO = dE(OO.segment, this.clock.timeAtWall(LO.expectedDisplayTime + nO)),
            BO = this.lastPresented,
            HO = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== BO && BO.slot === OO && HO && this.clock.playing && LO.mediaTime > BO.mediaTimeS) {
            const OO = Math.abs(function(OO, yO, EO) {
              return EO < OO ? 1e3 * (EO - OO) : 1e3 * Math.max(0, EO - yO)
            }(BO.mediaTimeS, LO.mediaTime, BO.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += OO, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, OO), OO <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: OO,
            mediaTimeS: LO.mediaTime,
            clockMediaTimeS: dO
          }, yO.requestVideoFrameCallback(EO)
        };
        yO.requestVideoFrameCallback(EO)
      }
    }
    const hE = 1 / 30,
      VE = ["#noa-canvas", "#noa-container"];
    class tE {
      constructor(OO, yO) {
        var EO, kO, LO, zO, nO, dO, BO, HO;
        let QO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.xh = () => {
          this.frame = requestAnimationFrame(this.xh);
          const OO = performance.now();
          this.applySkips();
          const yO = this.clock.timeMs();
          this.annotations.update(yO, this.clock.speed), this.videoLayer.update(yO), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(yO)) : this.domLayer.update(yO, this.clock.playing, OO);
          const EO = this.getState();
          (null === this.lastState || function(OO, yO) {
            return Object.keys(OO).some((EO => "positionMs" === EO ? Math.floor(OO.positionMs / 1e3) !== Math.floor(yO.positionMs / 1e3) : OO[EO] !== yO[EO]))
          }(EO, this.lastState)) && this.emitState(EO)
        };
        const hO = () => performance.now();
        this.lowFps = null !== (EO = QO.lowFps) && void 0 !== EO ? EO : 25;
        const VO = new IO(yO.domEvents);
        this.timeline = new TO(yO.windows.length > 0 ? yO.windows : [qO(yO, VO)]), this.chapters = [...yO.chapters].sort(((OO, yO) => OO.startMs - yO.startMs)), this.annotations = new hy(yO, VO, this.timeline, {
          inactivityThresholdMs: null !== (kO = QO.inactivityThresholdMs) && void 0 !== kO ? kO : 1e4,
          loadTelemetryChunk: null !== (LO = QO.loadTelemetryChunk) && void 0 !== LO ? LO : null,
          telemetryUrls: null !== (zO = QO.telemetryUrls) && void 0 !== zO ? zO : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new ky(null !== (nO = QO.refreshUrls) && void 0 !== nO ? nO : null, (OO => {
          this.videoLayer.replaceSegments(uO(OO.videoSegments), OO.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(OO.telemetryChunks)
        })), this.clock = new xO(this.timeline.startMs, hO), this.stage = new Sy(OO, (() => {
          var OO;
          null === (OO = this.domLayer) || void 0 === OO || OO.invalidateCanvasRect()
        })), this.videoLayer = new QE(uO(yO.videoSegments), yO.still, this.clock, hE, hO, null !== (dO = QO.segmentUrls) && void 0 !== dO ? dO : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = Ay.create(this.stage.element, yO.domEvents, yO.recordedPointer, VO, null !== (BO = QO.canvasSelectors) && void 0 !== BO ? BO : VE, null !== (HO = QO.resourceHosts) && void 0 !== HO ? HO : [], this.videoLayer, (OO => {
          this.stage.setViewport(OO)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.xh()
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
      subscribe(OO) {
        return this.listeners.add(OO), OO(this.getState()), () => {
          this.listeners.delete(OO)
        }
      }
      getState() {
        const OO = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(OO),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(OO),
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
      seekToPosition(OO) {
        this.seekToTime(this.timeline.toTime(OO))
      }
      seekBy(OO) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + OO)
      }
      stepFrame(OO) {
        this.clock.pause(), this.seekBy(OO * hE * 1e3)
      }
      setSpeed(OO) {
        var yO;
        this.clock.setSpeed(OO), null === (yO = this.domLayer) || void 0 === yO || yO.setSpeed(OO), this.emit()
      }
      setSkipInactive(OO) {
        this.skipInactive = OO, this.emit()
      }
      goToChapter(OO) {
        const yO = this.clock.timeMs(),
          EO = 1 === OO ? this.chapters.find((OO => OO.startMs > yO + 500)) : this.chapters.findLast((OO => OO.startMs < yO - 2e3));
        void 0 !== EO && this.seekToTime(EO.startMs)
      }
      destroy() {
        var OO;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (OO = this.domLayer) || void 0 === OO || OO.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(OO) {
        return this.annotations.isHiddenAt(OO) ? "tabHidden" : this.videoLayer.failedAt(OO) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(OO) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var OO;
        if (!this.clock.playing) return;
        const yO = this.clock.timeMs(),
          EO = this.timeline.nextPlayableTime(yO);
        if (null === EO) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const kO = this.skipInactive ? this.annotations.inactiveRanges.find((OO => EO >= OO.startMs && EO < OO.endMs - 500)) : void 0,
          LO = null !== (OO = null === kO || void 0 === kO ? void 0 : kO.endMs) && void 0 !== OO ? OO : EO;
        LO !== yO && this.seekToTime(LO)
      }
      seekToTime(OO) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, OO))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var OO;
        null === (OO = this.domLayer) || void 0 === OO || OO.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(OO) {
        this.lastState = OO;
        for (const yO of this.listeners) yO(OO)
      }
    }
    const gE = 2500,
      wE = 5;

    function bE(OO) {
      let {
        label: yO,
        held: EO,
        wide: kO = !1
      } = OO;
      return (0, bO.jsx)("span", {
        className: `brv-key${EO?" brv-key-held":""}${kO?" brv-key-wide":""}`,
        children: yO
      })
    }
    const DE = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function UE(OO) {
      const [yO, EO] = (0, kO.useState)({
        bits: 0,
        presses: []
      });
      return (0, kO.useEffect)((() => {
        let yO = 0,
          kO = "";
        const LO = () => {
          yO = requestAnimationFrame(LO);
          const zO = OO.timeline.toTime(OO.getPositionMs()),
            {
              actions: nO,
              keys: dO
            } = OO.input,
            VO = function(OO, yO) {
              const EO = HO(OO, yO);
              return EO < 0 ? 0 : OO[EO].bits
            }(nO, zO),
            tO = function(OO, yO, EO, kO) {
              const LO = Math.floor(yO / EO) * EO,
                zO = new Map;
              for (let nO = HO(OO, LO + EO); nO >= 0 && OO[nO].atMs >= LO; nO--) {
                const yO = OO[nO];
                if (!yO.down || !yO.inPlay || yO.atMs === LO + EO) continue;
                const kO = {
                    code: yO.code,
                    unbound: BO(yO)
                  },
                  dO = QO(kO),
                  HO = zO.get(dO);
                void 0 === HO ? zO.set(dO, {
                  key: kO,
                  presses: 1
                }) : HO.presses++
              }
              return [...zO].sort(((OO, yO) => hO([OO[0], OO[1].presses], [yO[0], yO[1].presses]))).slice(0, kO).map((OO => {
                let [, {
                  key: yO
                }] = OO;
                return yO
              }))
            }(dO, zO, gE, wE),
            gO = `${VO};${tO.map((OO=>QO(OO))).join(",")}`;
          gO !== kO && (kO = gO, EO({
            bits: VO,
            presses: tO
          }))
        };
        return LO(), () => {
          cancelAnimationFrame(yO)
        }
      }), [OO]), yO
    }

    function RE(OO) {
      let {
        controller: yO,
        labels: EO
      } = OO;
      const {
        bits: kO,
        presses: LO
      } = UE(yO), zO = OO => function(OO, yO) {
        return 0 !== (OO & 1 << nO.indexOf(yO))
      }(kO, OO);
      return (0, bO.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, bO.jsx)("div", {
          className: "brv-input-slot",
          children: LO.map((OO => {
            const yO = tO(OO.code);
            return (0, bO.jsx)("span", {
              className: OO.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: OO.unbound ? EO.unboundKey(yO) : yO
            }, QO(OO))
          }))
        }), (0, bO.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, bO.jsxs)("div", {
            className: "brv-keys",
            children: [(0, bO.jsx)("div", {
              className: "brv-keys-row",
              children: (0, bO.jsx)(bE, {
                label: "W",
                held: zO("forward")
              })
            }), (0, bO.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, bO.jsx)(bE, {
                label: "A",
                held: zO("left")
              }), (0, bO.jsx)(bE, {
                label: "S",
                held: zO("backward")
              }), (0, bO.jsx)(bE, {
                label: "D",
                held: zO("right")
              })]
            }), (0, bO.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, bO.jsx)(bE, {
                label: "Shift",
                held: zO("sprint")
              }), (0, bO.jsx)(bE, {
                label: "Ctrl",
                held: zO("crouch")
              }), (0, bO.jsx)(bE, {
                label: "Space",
                held: zO("jump"),
                wide: !0
              })]
            })]
          }), (0, bO.jsx)("div", {
            className: "brv-mouse",
            children: DE.map((OO => {
              let {
                action: yO,
                className: EO
              } = OO;
              return (0, bO.jsx)("span", {
                className: `${EO}${zO(yO)?" brv-key-held":""}`
              }, yO)
            }))
          })]
        })]
      })
    }
    const KE = {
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
      fps: OO => `${OO} FPS`,
      keys: "Keys",
      unboundKey: OO => `${OO} does nothing here`,
      unboundKeys: OO => `${OO} did nothing`
    };

    function cE(OO) {
      let {
        path: yO
      } = OO;
      return (0, bO.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, bO.jsx)("path", {
          d: yO
        })
      })
    }
    const FE = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function fE(OO) {
      let {
        label: yO,
        onClick: EO,
        children: kO
      } = OO;
      return (0, bO.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: yO,
        "aria-label": yO,
        onClick: EO,
        children: kO
      })
    }

    function GE(OO) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === OO ? document.exitFullscreen() : OO.requestFullscreen()).catch((OO => {
        console.warn("Couldn't toggle fullscreen.", OO)
      }))
    }

    function ZE(OO) {
      let {
        data: yO,
        className: EO,
        autoPlay: LO = !1,
        options: zO,
        labels: nO = KE,
        onController: dO
      } = OO;
      const BO = (0, kO.useRef)(null),
        HO = (0, kO.useRef)(null),
        QO = (0, kO.useRef)(zO);
      QO.current = zO;
      const hO = (0, kO.useRef)(LO);
      hO.current = LO;
      const VO = (0, kO.useRef)(dO);
      VO.current = dO;
      const [tO, gO] = (0, kO.useState)(null), [wO, DO] = (0, kO.useState)(null), [RO, KO] = (0, kO.useState)(!0), cO = () => {
        KO((OO => !OO))
      };
      (0, kO.useEffect)((() => {
        var OO;
        ! function(OO) {
          if (null !== OO.getElementById(Py)) return;
          const yO = OO.createElement("style");
          yO.id = Py, yO.textContent = Wy, OO.head.appendChild(yO)
        }(document);
        const EO = new tE(BO.current, yO, QO.current),
          kO = EO.subscribe(DO);
        return gO(EO), null === (OO = VO.current) || void 0 === OO || OO.call(VO, EO), hO.current && EO.play(), HO.current.focus({
          preventScroll: !0
        }), () => {
          var OO;
          kO(), EO.destroy(), null === (OO = VO.current) || void 0 === OO || OO.call(VO, null)
        }
      }), [yO]);
      const fO = null !== tO && tO.input.inputRecorded,
        GO = null === tO || null === wO ? void 0 : tO.chapters.findLast((OO => tO.timeline.toPosition(OO.startMs) <= wO.positionMs));
      return (0, bO.jsxs)("div", {
        ref: HO,
        className: void 0 === EO ? "brv-player" : `brv-player ${EO}`,
        tabIndex: 0,
        onKeyDown: OO => {
          if (OO.target instanceof HTMLSelectElement) return;
          if (" " === OO.key && OO.target !== OO.currentTarget && OO.target instanceof HTMLButtonElement) return;
          const yO = function(OO) {
            let {
              key: yO,
              shiftKey: EO,
              ctrlKey: kO,
              metaKey: LO,
              altKey: zO
            } = OO;
            if (kO || LO || zO) return null;
            const nO = Number(yO) - 1;
            if (/^[1-9]$/.test(yO) && nO < oO.length) return {
              type: "setSpeed",
              speed: oO[nO]
            };
            switch (yO.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: EO ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: EO ? 1e3 : 5e3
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
                  type: "chapter", direction: EO ? -1 : 1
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
          }(OO);
          null !== yO && null !== tO && null !== wO && (OO.preventDefault(), function(OO, yO, EO, kO) {
            switch (yO.type) {
              case "togglePlay":
                OO.togglePlay();
                break;
              case "seekBy":
                OO.seekBy(yO.deltaMs);
                break;
              case "stepFrame":
                OO.stepFrame(yO.direction);
                break;
              case "setSpeed":
                OO.setSpeed(yO.speed);
                break;
              case "chapter":
                OO.goToChapter(yO.direction);
                break;
              case "toggleSkipInactive":
                OO.setSkipInactive(!EO.skipInactive);
                break;
              case "toggleFullscreen":
                GE(kO.root);
                break;
              case "toggleKeys":
                kO.toggleKeys()
            }
          }(tO, yO, wO, {
            root: OO.currentTarget,
            toggleKeys: cO
          }))
        },
        children: [(0, bO.jsxs)("div", {
          ref: BO,
          className: "brv-viewport",
          onClick: () => {
            null === tO || void 0 === tO || tO.togglePlay()
          },
          children: [null !== wO && null !== wO.notice && (0, bO.jsx)("div", {
            className: "brv-overlay",
            children: nO[wO.notice]
          }), null !== tO && RO && fO && (0, bO.jsx)(RE, {
            controller: tO,
            labels: nO
          })]
        }), null !== tO && null !== wO && (0, bO.jsxs)(bO.Fragment, {
          children: [(0, bO.jsx)(FO, {
            controller: tO,
            frames: tO.frames,
            input: tO.input,
            markers: tO.markers,
            inactiveRanges: tO.inactiveRanges,
            videoGaps: tO.videoGaps,
            labels: nO
          }), tO.chapters.length > 1 && (0, bO.jsx)("div", {
            className: "brv-chapters",
            children: tO.chapters.map((OO => (0, bO.jsxs)("button", {
              type: "button",
              className: OO === GO ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                tO.seekToPosition(tO.timeline.toPosition(OO.startMs))
              },
              children: [OO.label, " \xb7 ", UO(OO.endMs - OO.startMs)]
            }, OO.startMs)))
          }), (0, bO.jsxs)("div", {
            className: "brv-controls",
            children: [(0, bO.jsx)(fE, {
              label: wO.playing ? nO.pause : nO.play,
              onClick: () => {
                tO.togglePlay()
              },
              children: (0, bO.jsx)(cE, {
                path: wO.playing ? FE.pause : FE.play
              })
            }), (0, bO.jsxs)("span", {
              className: "brv-time",
              children: [UO(wO.positionMs), " / ", UO(wO.durationMs)]
            }), (0, bO.jsx)("select", {
              className: "brv-speed",
              value: wO.speed,
              title: `${nO.speed} (1-${oO.length})`,
              "aria-label": nO.speed,
              onChange: OO => {
                tO.setSpeed(Number(OO.target.value))
              },
              children: oO.map((OO => (0, bO.jsxs)("option", {
                value: OO,
                children: [OO, "x"]
              }, OO)))
            }), (0, bO.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": wO.skipInactive,
              title: `${nO.skipInactive} (S)`,
              onClick: () => {
                tO.setSkipInactive(!wO.skipInactive)
              },
              children: [(0, bO.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), nO.skipInactive]
            }), fO && (0, bO.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": RO,
              title: `${nO.keys} (I)`,
              onClick: cO,
              children: [(0, bO.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), nO.keys]
            }), document.fullscreenEnabled && (0, bO.jsx)(fE, {
              label: nO.fullscreen,
              onClick: () => {
                GE(HO.current)
              },
              children: (0, bO.jsx)(cE, {
                path: FE.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var vE = EO(7518);
    const JE = ["bloxd.io", window.location.hostname];

    function pE(OO) {
      let {
        gameAnalyticsId: yO,
        recordingId: EO,
        userContext: LO,
        autoPlay: zO
      } = OO;
      const {
        t: nO
      } = (0, GO.B)(), [dO, BO] = (0, kO.useState)({
        status: "loading"
      }), [HO, QO] = (0, kO.useState)(0), hO = (0, kO.useMemo)((() => function(OO) {
        return {
          play: OO("studio:replayPlay"),
          pause: OO("studio:replayPause"),
          speed: OO("studio:replaySpeed"),
          skipInactive: OO("studio:replaySkipIdle"),
          fullscreen: OO("studio:replayFullscreen"),
          tabHidden: OO("studio:replayTabHidden"),
          videoFailed: OO("studio:replayVideoFailed"),
          nothingToShow: OO("studio:replayNothingToShow"),
          videoGap: OO("studio:replayVideoGap"),
          error: OO("general:error"),
          graphicsCrash: OO("studio:replayMarkerGraphicsCrash"),
          death: OO("studio:replayMarkerDeath"),
          fps: yO => OO("studio:replayFps", {
            fps: yO
          }),
          keys: OO("studio:replayKeys"),
          unboundKey: yO => OO("studio:replayUnboundKey", {
            key: yO
          }),
          unboundKeys: yO => OO("studio:replayUnboundKeys", {
            keys: yO
          })
        }
      }(nO)), [nO]), VO = (0, kO.useMemo)((() => ({
        resourceHosts: JE,
        loadTelemetryChunk: mO.D,
        refreshUrls: async () => (0, mO.s)(await vE.d.getReplay(LO, yO, EO)),
        segmentUrls: {
          load: async OO => (await vE.d.getReplaySegmentUrls(LO, yO, EO, OO, [])).videoSegments,
          maxSequences: sO.c
        },
        telemetryUrls: {
          load: async OO => (await vE.d.getReplaySegmentUrls(LO, yO, EO, [], OO)).telemetrySegments,
          maxSequences: sO.i
        }
      })), [yO, EO]);
      return (0, kO.useEffect)((() => {
        let OO = !1;
        return BO({
          status: "loading"
        }), (0, mO.E)({
          getReplay: () => vE.d.getReplay(LO, yO, EO),
          loadDomEvents: mO.z,
          onPreparing: () => {
            BO({
              status: "preparing"
            })
          },
          wait: OO => new Promise((yO => {
            setTimeout(yO, OO)
          })),
          isCancelled: () => OO
        }).then((yO => {
          if (!OO && null !== yO) {
            const OO = (0, mO.w)(yO.replay, yO.domEvents, (OO => nO("studio:replayVisit", {
              number: OO
            })));
            BO({
              status: "loaded",
              value: OO
            })
          }
        })).catch((yO => {
          console.error("Failed to load studio replay", yO), OO || BO({
            status: "error",
            message: (0, mO.k)(yO, nO("studio:replayLoadFailed"))
          })
        })), () => {
          OO = !0
        }
      }), [yO, EO, HO]), "loading" === dO.status ? (0, bO.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, bO.jsx)(vO.d, {})
      }) : "preparing" === dO.status ? (0, bO.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, bO.jsx)(vO.d, {}), nO("studio:replayPreparing")]
      }) : "error" === dO.status ? (0, bO.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [dO.message, (0, bO.jsx)(JO.X, {
          onClick: () => {
            QO((OO => OO + 1))
          },
          children: nO("general:tryAgain")
        })]
      }) : (0, bO.jsx)(ZE, {
        className: "StudioReplayPlayer",
        data: dO.value,
        labels: hO,
        options: VO,
        autoPlay: zO || HO > 0
      })
    }

    function mE(OO) {
      let {
        onPlay: yO
      } = OO;
      const {
        t: EO
      } = (0, GO.B)();
      return (0, bO.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": EO("general:play"),
        onClick: yO,
        children: (0, bO.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, bO.jsx)(pO.c, {
            name: "play"
          })
        })
      })
    }
    var jE = EO(1431);
    const sE = mO.Q.replay,
      oE = mO.Q.filters,
      iE = mO.Q.endedAt,
      lE = {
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
      TE = {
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

    function uE(OO) {
      let {
        item: yO,
        selected: EO,
        onSelect: kO
      } = OO;
      const {
        t: LO
      } = (0, GO.B)(), nO = (0, mO.o)(yO);
      return (0, bO.jsxs)("button", {
        type: "button",
        className: zO()("StudioReplayListItem", {
          StudioReplayListItemSelected: EO
        }),
        onClick: kO,
        children: [(0, bO.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, bO.jsx)("span", {
            children: (0, mO.j)(yO.startedAtMs)
          }), (0, bO.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: UO(yO.inGameDurationMs)
          })]
        }), nO.length > 0 && (0, bO.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: nO.map((OO => (0, bO.jsx)("span", {
            className: zO()("StudioReplayTag", `StudioReplayTag-${OO}`),
            children: LO(TE[OO])
          }, OO)))
        })]
      })
    }

    function qE(OO) {
      let {
        gameAnalyticsId: yO,
        userContext: EO,
        availability: kO
      } = OO;
      const {
        t: LO
      } = (0, GO.B)();
      return "on" === kO ? (0, bO.jsx)(xE, {
        gameAnalyticsId: yO,
        userContext: EO
      }) : "failed" === kO ? (0, bO.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, bO.jsx)(pO.c, {
          name: "face-dizzy"
        }), LO("studio:replaysStartFailed"), (0, bO.jsx)(JO.X, {
          onClick: () => {
            fO.c.startNow()
          },
          children: LO("general:tryAgain")
        })]
      }) : (0, bO.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, bO.jsx)(vO.d, {})
      })
    }

    function xE(OO) {
      var yO, EO;
      let {
        gameAnalyticsId: LO,
        userContext: nO
      } = OO;
      const {
        t: dO
      } = (0, GO.B)(), BO = function(OO, yO) {
        const {
          t: EO
        } = (0, GO.B)(), [LO, zO] = (0, kO.useState)({
          status: "loading"
        });
        return (0, kO.useEffect)((() => {
          let kO = !1;
          return zO({
            status: "loading"
          }), vE.d.listReplays(yO, OO).then((OO => {
            kO || zO({
              status: "loaded",
              value: OO
            })
          })).catch((OO => {
            console.error("Failed to list studio replays", OO), kO || zO({
              status: "error",
              message: (0, mO.k)(OO, EO("studio:replaysLoadFailed"))
            })
          })), () => {
            kO = !0
          }
        }), [OO]), LO
      }(LO, nO), [HO, QO] = (0, ZO.n)(), hO = (0, mO.M)(HO.get(oE)), VO = (0, mO.I)(HO.get(iE)), tO = HO.get(sE), gO = "loaded" === BO.status ? (0, mO.b)(BO.value.recordings, hO, VO) : [], wO = "loaded" === BO.status ? (0, mO.T)(BO.value.recordings, gO, tO) : [], DO = null !== (yO = null !== tO && void 0 !== tO ? tO : null === (EO = wO[0]) || void 0 === EO ? void 0 : EO.recordingId) && void 0 !== yO ? yO : null, [UO, RO] = (0, kO.useState)(tO), [KO, cO] = (0, kO.useState)(!1), FO = (0, kO.useRef)(null), fO = (0, kO.useRef)(null !== tO), sO = (0, kO.useRef)(null);

      function oO(OO) {
        OO === UO && OO === DO || (sO.current = null, fO.current = !0, cO(!0), RO(OO), QO((yO => {
          (0, ZO.h)(yO, sE, OO)
        }), {
          push: !0
        }))
      }

      function iO(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        DO !== UO && (sO.current = DO), QO((EO => {
          (0, ZO.h)(EO, sE, DO), (0, ZO.h)(EO, oE, (0, mO.f)(OO)), yO && (0, ZO.h)(EO, iE, null)
        }))
      }
      if ((0, kO.useEffect)((() => {
          null !== tO && tO !== sO.current && RO(tO)
        }), [tO]), (0, kO.useEffect)((() => {
          fO.current && null !== FO.current && (fO.current = !1, FO.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [UO, BO.status]), "loading" === BO.status) return (0, bO.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, bO.jsx)(vO.d, {})
      });
      if ("error" === BO.status) return (0, bO.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, bO.jsx)(pO.c, {
          name: "face-dizzy"
        }), BO.message]
      });
      const {
        recordings: lO,
        dailyQuota: TO
      } = BO.value;
      if (0 === lO.length) return (0, bO.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, bO.jsx)(pO.c, {
          name: "video"
        }), dO(0 === TO ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const uO = mO.O.filter((OO => lO.some((yO => (0, mO.H)(yO, OO))))),
        qO = DO !== UO;
      return (0, bO.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, bO.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== VO && (0, bO.jsxs)(JO.X, {
            active: !0,
            onClick: () => {
              iO(hO, !0)
            },
            children: [dO("studio:replaysFilterEndedAt", {
              minutes: (0, jO.A)(VO.minute, VO.orLonger ? VO.minute : 1 / 0)
            }), (0, bO.jsx)(pO.c, {
              name: "xmark"
            })]
          }), uO.map((OO => (0, bO.jsx)(JO.X, {
            active: hO.includes(OO),
            onClick: () => {
              ! function(OO) {
                iO(hO.includes(OO) ? hO.filter((yO => yO !== OO)) : [...hO, OO])
              }(OO)
            },
            children: dO(lE[OO])
          }, OO))), TO > 0 && (0, bO.jsx)("span", {
            className: "StudioReplaysQuota",
            children: dO("studio:replaysQuota", {
              count: TO
            })
          })]
        }), (0, bO.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, bO.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === gO.length && (0, bO.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [dO("studio:replaysNoMatch"), (0, bO.jsx)(JO.X, {
                onClick: () => {
                  iO([], !0)
                },
                children: dO("studio:replaysClearFilters")
              })]
            }), wO.map((OO => (0, bO.jsx)(uE, {
              item: OO,
              selected: OO.recordingId === DO,
              onSelect: () => {
                oO(OO.recordingId)
              }
            }, OO.recordingId)))]
          }), null !== DO && (0, bO.jsxs)(jE.b, {
            level: 2,
            surface: "page",
            ref: FO,
            className: zO()("StudioReplayViewer", {
              StudioReplayViewerWaiting: qO
            }),
            children: [!qO && (0, bO.jsx)(pE, {
              gameAnalyticsId: LO,
              recordingId: DO,
              userContext: nO,
              autoPlay: KO
            }, DO), qO && (0, bO.jsx)(mE, {
              onPlay: () => {
                oO(DO)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);