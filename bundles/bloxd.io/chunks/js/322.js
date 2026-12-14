export const id = 322;
export const ids = [322];
export const modules = {
  43074: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      default: () => tb
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY);
    const qY = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      BY = 3e3;

    function VY(YY) {
      return YY.down && YY.inPlay && !YY.bound
    }

    function yY(YY, QY) {
      let bY = 0,
        lY = YY.length;
      for (; bY < lY;) {
        const HY = bY + lY >> 1;
        YY[HY].atMs <= QY ? bY = HY + 1 : lY = HY
      }
      return bY - 1
    }

    function pY(YY) {
      let {
        code: QY,
        unbound: bY
      } = YY;
      return `${QY}:${bY}`
    }

    function ZY(YY, QY) {
      return QY[1] - YY[1] || (YY[0] < QY[0] ? -1 : 1)
    }
    const fY = {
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

    function CY(YY) {
      var QY;
      const bY = fY[YY];
      if (void 0 !== bY) return bY;
      const lY = null !== (QY = /^(?:Key|Digit)(.)$/.exec(YY)) && void 0 !== QY ? QY : /^Numpad(.+)$/.exec(YY);
      return null !== lY ? YY.startsWith("Numpad") ? `Num ${lY[1]}` : lY[1] : YY
    }
    const oY = 250,
      FY = 60;
    var xY = bY(1418);
    const KY = 6;

    function eY(YY) {
      const QY = Math.max(0, Math.floor(YY / 1e3)),
        bY = Math.floor(QY / 3600),
        lY = Math.floor(QY % 3600 / 60),
        HY = String(QY % 60).padStart(2, "0");
      return bY > 0 ? `${bY}:${String(lY).padStart(2,"0")}:${HY}` : `${lY}:${HY}`
    }

    function DY(YY, QY) {
      return getComputedStyle(YY).getPropertyValue(QY).trim()
    }

    function GY(YY, QY) {
      switch (YY.kind) {
        case "note":
          return YY.label;
        case "hidden":
          return QY.tabHidden;
        default:
          return QY[YY.kind]
      }
    }

    function AY(YY) {
      let {
        draw: QY,
        className: bY
      } = YY;
      const HY = (0, lY.useRef)(null);
      return (0, lY.useEffect)((() => {
        const YY = HY.current,
          bY = YY.getContext("2d");
        if (null === QY || null === bY) return;
        const {
          clientWidth: lY,
          clientHeight: vY
        } = YY, qY = window.devicePixelRatio;
        YY.width = Math.round(lY * qY), YY.height = Math.round(vY * qY), bY.setTransform(qY, 0, 0, qY, 0, 0), QY(bY, lY, vY, YY)
      }), [QY]), (0, xY.jsx)("canvas", {
        ref: HY,
        className: bY
      })
    }

    function LY(YY) {
      let {
        controller: QY,
        frames: bY,
        input: HY,
        markers: vY,
        inactiveRanges: qY,
        videoGaps: yY,
        labels: pY
      } = YY;
      const {
        timeline: fY
      } = QY, LY = (0, lY.useRef)(null), [mY, PY] = (0, lY.useState)(0), [rY, jY] = (0, lY.useState)(null), cY = (0, lY.useRef)(null), hY = Math.max(1, fY.durationMs);
      ! function(YY, QY, bY) {
        (0, lY.useEffect)((() => {
          let lY = 0,
            HY = NaN;
          const vY = () => {
            var qY;
            lY = requestAnimationFrame(vY);
            const BY = (null !== (qY = QY.current) && void 0 !== qY ? qY : YY.getPositionMs()) / Math.max(1, YY.timeline.durationMs) * 100;
            BY !== HY && (HY = BY, bY.current.style.setProperty("--brv-position", `${BY}%`))
          };
          return vY(), () => {
            cancelAnimationFrame(lY)
          }
        }), [YY])
      }(QY, cY, LY), (0, lY.useEffect)((() => {
        const YY = LY.current,
          QY = new ResizeObserver((() => {
            PY(YY.clientWidth)
          }));
        return QY.observe(YY), () => {
          QY.disconnect()
        }
      }), []);
      const wY = (0, lY.useMemo)((() => 0 === mY ? null : function(YY, QY, bY) {
          const lY = Math.max(1, Math.min(bY, Math.floor(QY.durationMs / oY))),
            HY = QY.durationMs / lY,
            vY = new Array(lY).fill(0);
          for (const qY of YY) QY.contains(qY.atMs) && vY[Math.min(lY - 1, Math.floor(QY.toPosition(qY.atMs) / HY))]++;
          return {
            bucketMs: HY,
            fps: vY.map((YY => 0 === YY ? null : 1e3 * YY / HY))
          }
        }(bY, fY, Math.round(mY))), [bY, fY, mY]),
        dY = QY.lowFps,
        gY = (0, lY.useMemo)((() => null === wY ? null : (YY, QY, bY, lY) => {
          ! function(YY, QY, bY, lY, HY, vY) {
            YY.clearRect(0, 0, bY, lY);
            const qY = bY / QY.fps.length;
            QY.fps.forEach(((QY, bY) => {
              if (null === QY) return;
              const BY = Math.max(1, Math.min(QY, FY) / FY * lY);
              YY.fillStyle = QY < HY ? vY.lowFps : vY.fps, YY.fillRect(bY * qY, lY - BY, Math.max(1, qY), BY)
            }))
          }(YY, wY, QY, bY, dY, {
            fps: DY(lY, "--brv-fps"),
            lowFps: DY(lY, "--brv-low-fps")
          })
        }), [wY, dY]),
        zY = (0, lY.useMemo)((() => {
          if (0 === mY || !HY.inputRecorded) return null;
          const YY = function(YY, QY, bY) {
            const lY = Math.max(1, QY.durationMs) / bY,
              HY = new Array(bY).fill(0),
              vY = new Array(bY).fill(0);
            for (const qY of YY) {
              if (!qY.down || !QY.contains(qY.atMs)) continue;
              const YY = Math.min(bY - 1, Math.floor(QY.toPosition(qY.atMs) / lY));
              HY[YY]++, VY(qY) && vY[YY]++
            }
            return {
              presses: HY,
              unbound: vY
            }
          }(HY.keys, fY, Math.max(1, Math.round(mY)));
          return (QY, bY, lY, HY) => {
            ! function(YY, QY, bY, lY, HY) {
              YY.clearRect(0, 0, bY, lY);
              const vY = bY / QY.presses.length;
              QY.presses.forEach(((bY, qY) => {
                if (0 === bY) return;
                const BY = QY.unbound[qY] > 0;
                YY.globalAlpha = BY ? 1 : Math.min(1, .35 + .15 * bY), YY.fillStyle = BY ? HY.unbound : HY.presses, YY.fillRect(qY * vY, 0, Math.max(BY ? 2 : 1, vY), lY)
              })), YY.globalAlpha = 1
            }(QY, YY, bY, lY, {
              presses: DY(HY, "--brv-key-press"),
              unbound: DY(HY, "--brv-key-unbound")
            })
          }
        }), [HY, fY, mY]),
        iY = (0, lY.useMemo)((() => function(YY) {
          const QY = [];
          for (const lY of YY) {
            var bY;
            if (!VY(lY)) continue;
            let YY = QY.at(-1);
            (void 0 === YY || lY.atMs - YY.endMs > BY) && (YY = {
              startMs: lY.atMs,
              endMs: lY.atMs,
              counts: new Map
            }, QY.push(YY)), YY.endMs = lY.atMs, YY.counts.set(lY.code, (null !== (bY = YY.counts.get(lY.code)) && void 0 !== bY ? bY : 0) + 1)
          }
          return QY.map((YY => {
            let {
              startMs: QY,
              endMs: bY,
              counts: lY
            } = YY;
            return {
              startMs: QY,
              endMs: bY,
              keys: [...lY].sort(ZY)
            }
          }))
        }(HY.keys.filter((YY => fY.contains(YY.atMs))))), [HY.keys, fY]),
        uY = YY => fY.toPosition(YY) / hY * 100,
        OY = YY => uY(YY) / 100 * mY,
        WY = YY => {
          const QY = LY.current.getBoundingClientRect();
          return {
            px: YY - QY.left,
            positionMs: Math.max(0, Math.min(QY.width, YY - QY.left)) / QY.width * hY
          }
        },
        tY = null === rY || 0 === mY ? null : {
          px: rY,
          positionMs: Math.max(0, Math.min(mY, rY)) / mY * hY
        },
        EY = null === tY || null === wY ? null : function(YY, QY) {
          const bY = Math.max(0, Math.min(YY.fps.length - 1, Math.floor(QY / YY.bucketMs))),
            lY = YY.fps[bY];
          return null === lY ? null : Math.round(lY)
        }(wY, tY.positionMs),
        UY = null !== tY && yY.some((YY => tY.px >= OY(YY.startMs) && tY.px < OY(YY.endMs))),
        NY = null === tY ? void 0 : vY.find((YY => {
          var QY;
          return tY.px >= OY(YY.atMs) - KY && tY.px <= OY(null !== (QY = YY.endMs) && void 0 !== QY ? QY : YY.atMs) + KY
        })),
        IY = null === tY ? void 0 : iY.find((YY => tY.px >= OY(YY.startMs) - KY && tY.px <= OY(YY.endMs) + KY));
      return (0, xY.jsxs)("div", {
        ref: LY,
        className: HY.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: YY => {
          YY.currentTarget.setPointerCapture(YY.pointerId);
          const QY = WY(YY.clientX);
          jY(QY.px), cY.current = QY.positionMs
        },
        onPointerMove: YY => {
          const QY = WY(YY.clientX);
          jY(QY.px), null !== cY.current && (cY.current = QY.positionMs)
        },
        onPointerUp: YY => {
          null !== cY.current && (QY.seekToPosition(WY(YY.clientX).positionMs), cY.current = null)
        },
        onPointerCancel: () => {
          cY.current = null, jY(null)
        },
        onPointerLeave: () => {
          jY(null)
        },
        children: [(0, xY.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, xY.jsx)(AY, {
            draw: gY,
            className: "brv-seekbar-canvas"
          }), qY.map((YY => {
            const QY = uY(YY.startMs);
            return (0, xY.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${QY}%`,
                width: uY(YY.endMs) - QY + "%"
              }
            }, YY.startMs)
          })), yY.map((YY => {
            const QY = uY(YY.startMs);
            return (0, xY.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${QY}%`,
                width: uY(YY.endMs) - QY + "%"
              }
            }, YY.startMs)
          })), (0, xY.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== tY && (0, xY.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: tY.px
            }
          })]
        }), HY.inputRecorded && (0, xY.jsx)(AY, {
          draw: zY,
          className: "brv-seekbar-input"
        }), (0, xY.jsx)("div", {
          className: "brv-seekbar-markers",
          children: vY.map(((YY, QY) => {
            var bY;
            const lY = uY(YY.atMs),
              HY = void 0 !== YY.endMs;
            return (0, xY.jsx)("div", {
              className: `brv-marker brv-marker-${YY.kind}${HY?" brv-marker-range":""}`,
              style: {
                left: `${lY}%`,
                width: HY ? uY(null !== (bY = YY.endMs) && void 0 !== bY ? bY : YY.atMs) - lY + "%" : void 0
              }
            }, QY)
          }))
        }), (0, xY.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== tY && (0, xY.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: tY.px
          },
          children: [eY(tY.positionMs), null !== EY && ` \xb7 ${pY.fps(EY)}`, void 0 !== NY && ` \xb7 ${GY(NY,pY)}`, UY && ` \xb7 ${pY.videoGap}`, void 0 !== IY && ` \xb7 ${pY.unboundKeys((sY=IY.keys,sY.map((YY=>{let[QY,bY]=YY;return bY>1?`${CY(QY)} \xd7${bY}`:CY(QY)})).join(", ")))}`]
        })]
      });
      var sY
    }
    var mY = bY(6963),
      PY = bY(1517),
      rY = bY(6724),
      jY = bY(1914),
      cY = bY(1900),
      hY = bY(1813),
      wY = bY(9293),
      dY = bY(7704),
      gY = bY(7695);
    const zY = [.5, 1, 2, 4, 8, 16];
    var iY = bY(43082);

    function uY(YY) {
      const QY = YY.filter((YY => YY.endMs > YY.startMs)).sort(((YY, QY) => YY.startMs - QY.startMs)),
        bY = [];
      for (const lY of QY) {
        const YY = bY.at(-1);
        void 0 !== YY && lY.startMs <= YY.endMs ? YY.endMs = Math.max(YY.endMs, lY.endMs) : bY.push({
          ...lY
        })
      }
      return bY
    }
    class OY {
      constructor(YY) {
        this.TZ = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.TZ = uY(YY), this.positionStarts = [];
        let QY = 0;
        for (const bY of this.TZ) this.positionStarts.push(QY), QY += bY.endMs - bY.startMs;
        this.durationMs = QY
      }
      get startMs() {
        var YY, QY;
        return null !== (YY = null === (QY = this.TZ[0]) || void 0 === QY ? void 0 : QY.startMs) && void 0 !== YY ? YY : 0
      }
      get endMs() {
        var YY, QY;
        return null !== (YY = null === (QY = this.TZ.at(-1)) || void 0 === QY ? void 0 : QY.endMs) && void 0 !== YY ? YY : 0
      }
      toPosition(YY) {
        for (let QY = 0; QY < this.TZ.length; QY++) {
          const bY = this.TZ[QY];
          if (YY < bY.endMs) return this.positionStarts[QY] + Math.max(0, YY - bY.startMs)
        }
        return this.durationMs
      }
      toTime(YY) {
        const QY = Math.max(0, Math.min(this.durationMs, YY));
        for (let bY = this.TZ.length - 1; bY >= 0; bY--)
          if (QY >= this.positionStarts[bY]) return this.TZ[bY].startMs + (QY - this.positionStarts[bY]);
        return this.startMs
      }
      contains(YY) {
        return this.TZ.some((QY => YY >= QY.startMs && YY < QY.endMs))
      }
      nextPlayableTime(YY) {
        for (const QY of this.TZ) {
          if (YY < QY.startMs) return QY.startMs;
          if (YY < QY.endMs) return YY
        }
        return null
      }
    }

    function WY(YY) {
      return [...YY].sort(((YY, QY) => YY.startMs - QY.startMs))
    }

    function tY(YY, QY) {
      let bY = 1 / 0,
        lY = -1 / 0;
      const HY = YY => {
        bY = Math.min(bY, YY), lY = Math.max(lY, YY)
      };
      for (const vY of [...YY.videoSegments, ...YY.telemetryChunks]) HY(vY.startMs), HY(vY.endMs);
      for (const vY of YY.domEvents) HY(QY.toEpoch(vY.timestamp));
      return bY < lY ? {
        startMs: bY,
        endMs: lY
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class EY {
      constructor(YY, QY) {
        this.wallNowMs = QY, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = YY, this.anchorWallMs = QY()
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
      timeAtWall(YY) {
        return this.playingState ? this.anchorTimeMs + (YY - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(YY) {
        this.anchorTimeMs = YY, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(YY) {
        this.reanchor(), this.speedState = YY
      }
      reanchor() {
        const YY = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(YY), this.anchorWallMs = YY
      }
    }
    const UY = "bloxd-clock";
    class NY {
      constructor(YY) {
        this.samples = void 0, this.samples = [];
        for (const bY of YY) {
          var QY;
          const YY = bY.data;
          bY.type === iY.b.Custom && (null === YY || void 0 === YY ? void 0 : YY.tag) === UY && "number" === typeof(null === (QY = YY.payload) || void 0 === QY ? void 0 : QY.epochMs) && this.samples.push({
            domMs: bY.timestamp,
            offsetMs: YY.payload.epochMs - bY.timestamp
          })
        }
        this.samples.sort(((YY, QY) => YY.domMs - QY.domMs))
      }
      toEpoch(YY) {
        return YY + this.offsetAtDom(YY)
      }
      toDom(YY) {
        return YY - this.offsetAtDom(YY)
      }
      offsetAtDom(YY) {
        var QY, bY;
        let lY = 0,
          HY = this.samples.length - 1;
        for (; lY < HY;) {
          const QY = Math.ceil((lY + HY) / 2);
          this.samples[QY].domMs <= YY ? lY = QY : HY = QY - 1
        }
        return null !== (QY = null === (bY = this.samples[lY]) || void 0 === bY ? void 0 : bY.offsetMs) && void 0 !== QY ? QY : 0
      }
    }
    const IY = new Set([iY.f.MouseMove, iY.f.MouseInteraction, iY.f.Scroll, iY.f.Input, iY.f.TouchMove, iY.f.Drag]),
      sY = "bloxd-active",
      nY = "player_death",
      MY = "error",
      aY = {
        $exception: "error",
        [MY]: "error",
        death: "death",
        [nY]: "death"
      };

    function XY(YY, QY, bY) {
      return function(YY, QY) {
        const bY = [];
        for (const lY of YY) {
          let YY = lY.startMs;
          for (const HY of QY) HY.endMs <= YY || HY.startMs >= lY.endMs || (HY.startMs > YY && bY.push({
            startMs: YY,
            endMs: HY.startMs
          }), YY = Math.max(YY, HY.endMs));
          YY < lY.endMs && bY.push({
            startMs: YY,
            endMs: lY.endMs
          })
        }
        return bY
      }(function(YY) {
        const QY = [];
        for (const bY of YY) {
          const YY = QY.at(-1);
          void 0 !== YY && bY.atMs - YY.endMs <= 5e3 ? YY.endMs = bY.atMs : QY.push({
            startMs: bY.atMs,
            endMs: bY.atMs
          })
        }
        return QY
      }(YY), uY([...QY, ...bY])).filter((YY => YY.endMs - YY.startMs >= 1e3))
    }

    function TY(YY) {
      var QY, bY, lY;
      return YY.type === iY.b.IncrementalSnapshot ? IY.has(null !== (bY = null === (lY = YY.data) || void 0 === lY ? void 0 : lY.source) && void 0 !== bY ? bY : -1) : YY.type === iY.b.Custom && (null === (QY = YY.data) || void 0 === QY ? void 0 : QY.tag) === sY
    }
    const RY = {
        [iY.g.MouseDown]: "mouse",
        [iY.g.TouchStart]: "touch"
      },
      SY = {
        [iY.g.MouseUp]: "mouse",
        [iY.g.TouchEnd]: "touch",
        [iY.g.TouchCancel]: "touch"
      };

    function JY(YY) {
      var QY, bY;
      const lY = YY.data;
      if (YY.type !== iY.b.IncrementalSnapshot || (null === lY || void 0 === lY ? void 0 : lY.source) !== iY.f.MouseInteraction) return null;
      const HY = RY[null !== (QY = lY.type) && void 0 !== QY ? QY : -1],
        vY = null !== HY && void 0 !== HY ? HY : SY[null !== (bY = lY.type) && void 0 !== bY ? bY : -1];
      return void 0 === vY ? null : {
        kind: 1 === lY.pointerType ? "touch" : vY,
        change: void 0 === HY ? -1 : 1
      }
    }

    function kY(YY) {
      var QY;
      return YY.type === iY.b.IncrementalSnapshot && (null === (QY = YY.data) || void 0 === QY ? void 0 : QY.source) === iY.f.Scroll
    }

    function YQ(YY, QY, bY) {
      const lY = [],
        HY = {},
        vY = (YY, QY) => {
          const bY = HY[YY];
          void 0 !== bY && (lY.push({
            startMs: bY.sinceMs,
            endMs: Math.min(QY, bY.sinceMs + 6e4)
          }), delete HY[YY])
        };
      let qY = 0;
      const BY = YY => {
        for (; qY < bY.length && bY[qY].startMs <= YY; qY++) vY("mouse", bY[qY].startMs), vY("touch", bY[qY].startMs)
      };
      for (const VY of YY) {
        const YY = QY.toEpoch(VY.timestamp);
        BY(YY);
        for (const QY of ["mouse", "touch"]) void 0 !== HY[QY] && YY - HY[QY].sinceMs > 6e4 && vY(QY, YY);
        if (kY(VY)) vY("touch", YY);
        else {
          const QY = JY(VY),
            bY = null === QY ? void 0 : HY[QY.kind];
          1 === (null === QY || void 0 === QY ? void 0 : QY.change) && void 0 === bY ? HY[QY.kind] = {
            count: 1,
            sinceMs: YY
          } : null !== QY && void 0 !== bY && (bY.count += QY.change, 0 === bY.count && vY(QY.kind, YY))
        }
        TY(VY) && lY.push({
          startMs: YY,
          endMs: YY
        })
      }
      return BY(1 / 0), vY("mouse", 1 / 0), vY("touch", 1 / 0), lY.sort(((YY, QY) => YY.startMs - QY.startMs))
    }

    function QQ(YY, QY) {
      const bY = [];
      for (const qY of YY)
        if (qY.type === iY.b.Custom) {
          var lY;
          const YY = null === (lY = qY.data) || void 0 === lY ? void 0 : lY.tag,
            HY = void 0 === YY ? void 0 : aY[YY];
          void 0 !== HY && bY.push({
            kind: HY,
            atMs: QY.toEpoch(qY.timestamp)
          })
        } else if (qY.type === iY.b.Plugin) {
        var HY, vY;
        const YY = qY.data;
        "rrweb/console@1" !== (null === YY || void 0 === YY ? void 0 : YY.plugin) || "error" !== (null === (HY = YY.payload) || void 0 === HY ? void 0 : HY.level) && "assert" !== (null === (vY = YY.payload) || void 0 === vY ? void 0 : vY.level) || bY.push({
          kind: "error",
          atMs: QY.toEpoch(qY.timestamp)
        })
      }
      return bY
    }
    const bQ = 3e6;
    class lQ {
      constructor(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bQ;
        this.fetchUrls = YY, this.onUrls = QY, this.wallNowMs = bY, this.refreshableAfterMs = lY, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = bY()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const YY = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        YY > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), YY) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(YY) {
        this.inFlight = !0;
        const QY = this.wallNowMs();
        this.lastRefreshWallMs = QY;
        let bY = !1;
        YY().then((YY => {
          this.destroyed || (this.urlsFetchedAtWallMs = QY, this.onUrls(YY))
        })).catch((YY => {
          console.error("Failed to refresh the replay's URLs.", YY), bY = !0
        })).finally((() => {
          this.inFlight = !1, bY && this.request()
        }))
      }
    }
    class HQ {
      constructor(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bQ;
        this.source = YY, this.description = QY, this.wallNowMs = bY, this.refreshableAfterMs = lY, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(YY) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const QY = this.wallNowMs();
        for (const bY of YY) this.entries.set(bY.sequence, {
          urls: bY,
          fetchedAtWallMs: QY
        })
      }
      get(YY) {
        const QY = this.getFresh(YY);
        return null !== QY ? QY : null === this.source || this.unavailable.has(YY) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(YY) {
        return null === this.getFresh(YY) && !this.unavailable.has(YY)
      }
      request(YY) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const QY = YY.filter((YY => this.needs(YY)));
        QY.length > 0 && this.fetch(this.source, QY.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(YY) {
        const QY = this.entries.get(YY);
        return void 0 === QY ? null : null === this.source || this.wallNowMs() - QY.fetchedAtWallMs < this.refreshableAfterMs ? QY.urls : null
      }
      fetch(YY, QY) {
        this.inFlight = !0;
        const bY = this.wallNowMs();
        YY.load(QY).then((YY => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const lY = new Set;
          for (const QY of YY) this.entries.set(QY.sequence, {
            urls: QY,
            fetchedAtWallMs: bY
          }), lY.add(QY.sequence);
          for (const bY of QY) lY.has(bY) || (console.warn(`Replay sequence ${bY} has no ${this.description}.`), this.unavailable.add(bY))
        })).catch((YY => {
          console.error(`Failed to fetch the replay's ${this.description}.`, YY), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class vQ {
      constructor(YY, QY, bY, lY) {
        let HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          vY = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          qY = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : bQ;
        this.load = QY, this.onLoaded = bY, this.onFailed = lY, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = qQ([]), this.hidden = [], this.destroyed = !1, this.chunks = [...YY].sort(((YY, QY) => YY.startMs - QY.startMs)).map((YY => ({
          chunk: YY,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new HQ(HY, "telemetry URLs", vY, qY), this.urls.reset(yQ(YY))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((YY => "loaded" === YY.status)).length
      }
      update(YY, QY, bY) {
        if (null === this.load || this.destroyed) return;
        const lY = QY.toPosition(YY),
          HY = QY.toTime(lY - 1e4),
          vY = QY.toTime(lY + 6e4 * Math.max(1, bY)),
          qY = QY.toTime(lY + 12e4 * Math.max(1, bY)),
          BY = this.chunks.filter((YY => "idle" === YY.status && YY.chunk.endMs >= HY && YY.chunk.startMs <= qY)).sort(((QY, bY) => pQ(YY, QY.chunk) - pQ(YY, bY.chunk)));
        this.urls.request(BY.flatMap((YY => {
          var QY;
          let {
            chunk: bY
          } = YY;
          return null !== (QY = bY.sequence) && void 0 !== QY ? QY : []
        })));
        for (const VY of BY) {
          if (this.loading >= 3) return;
          const YY = VY.chunk.startMs <= vY ? this.getUrl(VY.chunk) : null;
          null !== YY && this.startLoad(VY, YY, this.load)
        }
      }
      replaceUrls(YY) {
        this.urls.reset(yQ(YY));
        for (const QY of this.chunks) {
          const bY = YY.find((YY => YY.startMs === QY.chunk.startMs && YY.endMs === QY.chunk.endMs));
          void 0 !== bY && (QY.chunk = bY, "failed" === QY.status && (QY.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(YY) {
        var QY;
        if (void 0 === YY.sequence) return null !== (QY = YY.url) && void 0 !== QY ? QY : null;
        const bY = this.urls.get(YY.sequence);
        return "string" === typeof bY ? null : bY.url
      }
      startLoad(YY, QY, bY) {
        YY.status = "loading", YY.attempts++, this.loading++, bY(QY).then((QY => {
          this.destroyed || (YY.status = "loaded", YY.telemetry = QY, this.merge(), this.onLoaded())
        })).catch((QY => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${YY.chunk.startMs}-${YY.chunk.endMs}.`, QY), YY.status = YY.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const YY = function(YY) {
          const QY = [];
          let bY = !1;
          for (const lY of YY) {
            const YY = QY.at(-1);
            if (null === lY.telemetry) {
              bY = !1;
              continue
            }
            const HY = BQ(lY.telemetry, lY.chunk);
            void 0 !== YY && bY && lY.chunk.startMs <= YY.endMs + 1e3 ? (YY.telemetry.push(HY), YY.endMs = lY.chunk.endMs) : (QY.push({
              telemetry: [HY],
              endMs: lY.chunk.endMs
            }), bY = !0)
          }
          return QY.map((YY => ({
            telemetry: VQ(qQ(YY.telemetry), YY.endMs),
            endMs: YY.endMs
          })))
        }(this.chunks);
        this.merged = qQ(YY.map((YY => YY.telemetry))), this.hidden = YY.flatMap((YY => function(YY, QY) {
          const bY = [];
          let lY = null;
          for (const {
              atMs: HY,
              event: vY
            }
            of YY.events) "hidden" === vY && null === lY ? lY = HY : "visible" === vY && null !== lY && (bY.push({
            startMs: lY,
            endMs: HY
          }), lY = null);
          return null !== lY && bY.push({
            startMs: lY,
            endMs: QY
          }), uY(bY)
        }(YY.telemetry, YY.endMs)))
      }
    }

    function qQ(YY) {
      return {
        inputRecorded: YY.some((YY => YY.keys.length > 0)),
        frames: YY.flatMap((YY => YY.frames)),
        states: YY.flatMap((YY => YY.states)),
        events: YY.flatMap((YY => YY.events)),
        actions: YY.flatMap((YY => YY.actions)),
        keys: YY.flatMap((YY => YY.keys))
      }
    }

    function BQ(YY, QY) {
      const {
        actions: bY
      } = YY;
      return !YY.inputRecorded || bY.length > 0 && bY[0].atMs <= QY.startMs + 1 ? YY : {
        ...YY,
        actions: [{
          atMs: QY.startMs,
          bits: 0
        }, ...bY]
      }
    }

    function VQ(YY, QY) {
      const bY = YY.actions.at(-1);
      return void 0 === bY || 0 === bY.bits ? YY : {
        ...YY,
        actions: [...YY.actions, {
          atMs: QY,
          bits: 0
        }]
      }
    }

    function yQ(YY) {
      return YY.flatMap((YY => {
        let {
          sequence: QY,
          url: bY
        } = YY;
        return void 0 === QY || void 0 === bY ? [] : [{
          sequence: QY,
          url: bY
        }]
      }))
    }

    function pQ(YY, QY) {
      return YY < QY.startMs ? QY.startMs - YY : YY > QY.endMs ? 2 * (YY - QY.endMs) : 0
    }
    class ZQ {
      constructor(YY, QY, bY, lY) {
        this.data = YY, this.domClock = QY, this.timeline = bY, this.options = lY, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new vQ(YY.telemetryChunks, lY.loadTelemetryChunk, (() => {
          this.rebuild()
        }), lY.onTelemetryFailed, lY.telemetryUrls), this.rebuild()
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
      update(YY, QY) {
        this.telemetry.update(YY, this.timeline, QY)
      }
      replaceTelemetryUrls(YY) {
        this.telemetry.replaceUrls(YY)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(YY) {
        return this.telemetry.hiddenRanges.some(fQ(YY))
      }
      isVideoGapAt(YY) {
        return this.videoGapRanges.some(fQ(YY))
      }
      rebuild() {
        const YY = this.telemetry.telemetry,
          QY = this.telemetry.hiddenRanges;
        var bY, lY;
        this.videoGapRanges = XY(YY.frames, this.data.videoSegments, QY), null !== this.activity && (bY = this.activity.hidden, lY = QY, bY.length === lY.length && bY.every(((YY, QY) => YY.startMs === lY[QY].startMs && YY.endMs === lY[QY].endMs))) || (this.activity = {
          hidden: QY,
          TZ: YQ(this.data.domEvents, this.domClock, QY)
        }), this.inactiveRangeList = function(YY, QY, bY, lY) {
          const HY = [...QY];
          if (YY.length > 0) {
            let QY = bY.startMs;
            for (const vY of [...YY, {
                startMs: bY.endMs,
                endMs: bY.endMs
              }]) {
              const YY = vY.startMs - 1e3;
              YY - QY >= lY && HY.push({
                startMs: QY,
                endMs: YY
              }), QY = Math.max(QY, vY.endMs)
            }
          }
          return uY(HY).filter((YY => YY.endMs - YY.startMs >= lY))
        }(this.activity.TZ, QY, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(YY) {
          const {
            timeline: QY
          } = YY;
          return [...QQ(YY.domEvents, YY.domClock), ...YY.telemetry.events.filter((YY => {
            let {
              event: QY
            } = YY;
            return "contextLost" === QY
          })).map((YY => {
            let {
              atMs: QY
            } = YY;
            return {
              kind: "graphicsCrash",
              atMs: QY
            }
          })), ...YY.hidden.map((YY => ({
            kind: "hidden",
            atMs: YY.startMs,
            endMs: YY.endMs
          }))), ...YY.extraMarkers].filter((YY => YY.atMs >= QY.startMs && YY.atMs <= QY.endMs && (QY.contains(YY.atMs) || QY.contains(YY.atMs - 1)))).sort(((YY, QY) => YY.atMs - QY.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: YY,
          extraMarkers: this.data.markers,
          hidden: QY,
          timeline: this.timeline
        })
      }
    }

    function fQ(YY) {
      return QY => YY >= QY.startMs && YY < QY.endMs
    }
    class CQ {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (YY, QY, bY) => {
            let {
              replayer: lY
            } = bY;
            this.record(YY), QY && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(lY)
            })))
          }
        }
      }
      settle(YY) {
        const QY = YY.iframe.contentDocument;
        if (null === QY || void 0 === QY || !QY.documentElement.classList.contains("rrweb-paused")) return;
        const bY = YY.getMetaData().startTime + YY.getCurrentTime();
        ! function(YY, QY, bY, lY) {
          for (const HY of YY) {
            const YY = HY.effect,
              vY = bY.get(QY.getId(YY.target)),
              qY = void 0 === vY ? 1 / 0 : lY - vY,
              BY = Math.min(Math.max(qY, Number(HY.currentTime)), Number(YY.getComputedTiming().endTime));
            Number.isFinite(BY) && (HY.currentTime = BY)
          }
        }(QY.getAnimations(), YY.getMirror(), this.addedAt, bY)
      }
      record(YY) {
        if (YY.type === iY.b.FullSnapshot) this.addedAt.clear();
        else if (YY.type === iY.b.IncrementalSnapshot && YY.data.source === iY.f.Mutation) {
          for (const {
              id: QY
            }
            of YY.data.removes) this.addedAt.delete(QY);
          for (const {
              node: QY
            }
            of YY.data.adds) this.addedAt.set(QY.id, YY.timestamp)
        }
      }
    }
    const oQ = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      FQ = new Set(["srcset", "imagesrcset"]),
      xQ = new Set(["to", "from", "by", "values"]),
      KQ = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      eQ = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      DQ = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      GQ = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      AQ = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      LQ = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      mQ = /^data:image\/(?!svg)/i,
      PQ = "about:invalid";

    function rQ(YY, QY) {
      let {
        hosts: bY
      } = QY, lY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const HY = YY.trim();
      if (/[\\\u0000-\u001f]/.test(HY)) return !1;
      if (!LQ.test(HY)) return !0;
      let vY;
      try {
        vY = new URL(HY.startsWith("//") ? `https:${HY}` : HY)
      } catch {
        return !1
      }
      return "data:" === vY.protocol ? lY ? "text/css" !== HY.slice(5).split(/[,;]/)[0].trim().toLowerCase() : mQ.test(HY) : "blob:" === vY.protocol || ("http:" === vY.protocol || "https:" === vY.protocol) && bY.some((YY => vY.hostname === YY || vY.hostname.endsWith(`.${YY}`)))
    }

    function jQ(YY, QY) {
      return YY.replace(eQ, (function(YY) {
        for (var bY = arguments.length, lY = new Array(bY > 1 ? bY - 1 : 0), HY = 1; HY < bY; HY++) lY[HY - 1] = arguments[HY];
        if (rQ(lY.slice(0, 7).find((YY => "string" === typeof YY)), QY, !0)) return YY;
        const vY = YY.slice(0, 4).toLowerCase();
        return "url(" === vY ? `url("${PQ}")` : "@imp" === vY ? `@import "${PQ}"` : `"${PQ}"`
      }))
    }

    function cQ(YY) {
      return AQ.test(YY.replace(eQ, '""'))
    }

    function hQ(YY) {
      let QY = "between";
      for (let bY = 0; bY < YY.length; bY++) {
        const lY = YY[bY];
        if ("/" === lY && "*" === YY[bY + 1]) {
          if (bY = YY.indexOf("*/", bY + 2), -1 === bY) return "open";
          bY++, QY = "between"
        } else if ('"' === lY || "'" === lY) {
          for (bY++; bY < YY.length && YY[bY] !== lY && !/[\n\r\f]/.test(YY[bY]); bY++) "\\" === YY[bY] && bY++;
          if (bY >= YY.length) return "open";
          QY = "token"
        } else "\\" === lY ? (bY++, QY = "token") : ";" === lY || "{" === lY || "}" === lY ? QY = "between" : /\s/.test(lY) || (QY = "token")
      }
      return QY
    }

    function wQ(YY, QY) {
      const bY = jQ(YY, QY);
      if (cQ(bY) || "open" === hQ(bY)) return "";
      if (!bY.includes("\\")) return bY;
      const lY = function(YY) {
        return YY.replace(GQ, ((YY, QY, bY) => void 0 !== QY ? String.fromCodePoint(Math.min(parseInt(QY, 16), 1114111)) : null !== bY && void 0 !== bY ? bY : ""))
      }(bY);
      return jQ(lY, QY) !== lY || cQ(lY) ? "" : bY
    }

    function dQ(YY, QY) {
      const bY = DQ.test(YY) ? wQ(YY, QY) : YY;
      return bY.split("/* rr_split */").every((YY => "between" === hQ(YY))) ? bY : ""
    }

    function gQ(YY, QY, bY) {
      if ("string" === typeof QY) {
        const lY = YY.toLowerCase();
        if (KQ.has(lY)) return null;
        if (FQ.has(lY)) return function(YY, QY) {
          return YY.split(",").every((YY => {
            const bY = YY.trim().split(/\s+/)[0];
            return void 0 === bY || "" === bY || rQ(bY, QY)
          }))
        }(QY, bY) ? QY : null;
        if (xQ.has(lY)) {
          return QY.split(";").every((YY => rQ(YY, bY))) ? gQ("", QY, bY) : null
        }
        return oQ.has(lY) ? rQ(QY, bY) ? QY : null : "_csstext" === lY ? dQ(QY, bY) : DQ.test(QY) ? wQ(QY, bY) : QY
      }
      if (Array.isArray(QY)) return QY.map((YY => gQ("", YY, bY)));
      if (null !== QY && "object" === typeof QY) {
        const lY = "style" === YY.toLowerCase(),
          HY = {};
        for (const [YY, qY] of Object.entries(QY)) HY[YY] = gQ(lY ? "" : YY, qY, bY);
        const {
          id: vY
        } = HY;
        if ("number" === typeof vY && bY.styleTextIds.has(vY))
          for (const YY of ["textContent", "value"]) {
            const QY = HY[YY];
            "string" === typeof QY && (HY[YY] = dQ(QY, bY))
          }
        return HY
      }
      return QY
    }

    function zQ(YY, QY) {
      const bY = (YY, lY) => {
        if (null === YY || "object" !== typeof YY) return;
        const HY = YY;
        if (QY(HY, lY), Array.isArray(HY.childNodes))
          for (const QY of HY.childNodes) bY(QY, HY.id)
      };
      for (const lY of YY) {
        const YY = lY.data;
        if (lY.type === iY.b.FullSnapshot) bY(null === YY || void 0 === YY ? void 0 : YY.node, null);
        else if (lY.type === iY.b.IncrementalSnapshot && Array.isArray(null === YY || void 0 === YY ? void 0 : YY.adds))
          for (const QY of YY.adds) bY(null === QY || void 0 === QY ? void 0 : QY.node, null === QY || void 0 === QY ? void 0 : QY.parentId)
      }
    }

    function iQ(YY) {
      const QY = new Set,
        bY = [];
      zQ(YY, ((YY, lY) => {
        let {
          id: HY,
          tagName: vY
        } = YY;
        "number" === typeof HY && ("string" === typeof vY && "style" === vY.toLowerCase() && QY.add(HY), bY.push({
          id: HY,
          parentId: lY
        }))
      }));
      const lY = new Set;
      for (const {
          id: HY,
          parentId: vY
        }
        of bY) "number" === typeof vY && QY.has(vY) && lY.add(HY);
      return lY
    }
    const uQ = {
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
      OQ = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      WQ = "(min-width: 0px)",
      tQ = "(not (min-width: 0px))",
      EQ = /@media\b[^{;]*/gi,
      UQ = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      NQ = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      IQ = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function sQ(YY) {
      const QY = YY.attributes,
        bY = null === QY || void 0 === QY ? void 0 : QY.rel,
        lY = null === QY || void 0 === QY ? void 0 : QY.href;
      return "link" === YY.tagName && "string" === typeof bY && bY.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof lY ? lY : null
    }

    function nQ(YY) {
      const QY = new Map;
      zQ(YY, (YY => {
        const bY = sQ(YY);
        null !== bY && QY.set(YY.id, bY)
      }));
      const bY = new Map;
      for (const HY of YY) {
        const YY = HY.data;
        if (HY.type === iY.b.IncrementalSnapshot && (null === YY || void 0 === YY ? void 0 : YY.source) === iY.f.Mutation)
          for (const HY of null !== (lY = YY.attributes) && void 0 !== lY ? lY : []) {
            var lY;
            const YY = HY.attributes._cssText,
              vY = QY.get(HY.id);
            "string" !== typeof YY || void 0 === vY || bY.has(vY) || bY.set(vY, YY)
          }
      }
      return bY
    }

    function MQ(YY, QY, bY) {
      var lY;
      if ("string" === typeof YY) {
        if (!QY) return YY;
        const lY = function(YY) {
          return YY.replace(NQ, "$1-webkit-mask-clip: $3; $2")
        }(YY);
        return null === bY.pointer ? lY : function(YY, QY) {
          return YY.replace(EQ, (YY => YY.replace(UQ, ((YY, bY, lY) => {
            const HY = bY.toLowerCase(),
              vY = uQ[QY][HY];
            if (void 0 === lY) return "none" === vY ? tQ : WQ;
            const qY = lY.toLowerCase();
            return OQ[HY].includes(qY) ? qY === vY ? WQ : tQ : YY
          }))))
        }(lY, bY.pointer)
      }
      if (Array.isArray(YY)) {
        let QY = !1;
        const lY = YY.map((YY => {
          const lY = MQ(YY, !1, bY);
          return QY ||= lY !== YY, lY
        }));
        return QY ? lY : YY
      }
      if (null === YY || "object" !== typeof YY) return YY;
      const HY = function(YY, QY) {
          const bY = YY.attributes,
            lY = sQ(YY),
            HY = null !== lY && void 0 === (null === bY || void 0 === bY ? void 0 : bY._cssText) ? QY.sheets.get(lY) : void 0;
          return void 0 === HY ? YY : {
            ...YY,
            attributes: {
              ...bY,
              _cssText: HY
            }
          }
        }(YY, bY),
        {
          id: vY
        } = HY,
        qY = "number" === typeof vY && bY.styleTextIds.has(vY);
      let BY = null;
      for (const [VY, yY] of Object.entries(HY)) {
        const YY = MQ(yY, IQ.has(VY) || qY && ("textContent" === VY || "value" === VY), bY);
        YY !== yY && (BY ??= {
          ...HY
        }, BY[VY] = YY)
      }
      return null !== (lY = BY) && void 0 !== lY ? lY : HY
    }
    const aQ = "brv-styles",
      XQ = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      TQ = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${XQ.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class RQ {
      static create(YY, QY, bY, lY, HY, vY, qY, BY) {
        if (!QY.some((YY => YY.type === iY.b.FullSnapshot))) return null;
        const VY = function(YY, QY) {
          const bY = {
            sheets: nQ(YY),
            styleTextIds: iQ(YY),
            pointer: QY
          };
          return YY.map((YY => {
            if (YY.type !== iY.b.FullSnapshot && YY.type !== iY.b.IncrementalSnapshot) return YY;
            const QY = MQ(YY.data, !1, bY);
            return QY === YY.data ? YY : {
              ...YY,
              data: QY
            }
          }))
        }(function(YY, QY) {
          const bY = {
            hosts: QY,
            styleTextIds: iQ(YY)
          };
          return YY.map((YY => YY.type === iY.b.Meta ? YY : {
            ...YY,
            data: gQ("data", YY.data, bY)
          }))
        }(QY, vY), bY);
        return new RQ(YY, VY, lY, HY, qY, BY)
      }
      constructor(YY, QY, bY, lY, HY, vY) {
        var qY, BY, VY, yY;
        this.domClock = bY, this.canvasSelectors = lY, this.videoLayer = HY, this.replayer = void 0, this.pausedAnimations = new CQ, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (qY = null === (BY = QY[0]) || void 0 === BY ? void 0 : BY.timestamp) && void 0 !== qY ? qY : 0, this.lastDomMs = null !== (VY = null === (yY = QY.at(-1)) || void 0 === yY ? void 0 : yY.timestamp) && void 0 !== VY ? VY : 0, this.replayer = new iY.i(QY, {
          root: YY,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: XQ
        }), this.replayer.on("resize", (YY => {
          const {
            width: QY,
            height: bY
          } = YY;
          vY({
            width: QY,
            height: bY
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(YY, QY) {
        const bY = this.domOffsetAt(YY);
        QY ? this.replayer.play(bY) : this.replayer.pause(bY), this.lastDomCheckMs = performance.now()
      }
      update(YY, QY, bY) {
        bY - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = bY, this.placeVideoOverCanvas()), QY && bY - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = bY, this.checkDrift(YY))
      }
      setSpeed(YY) {
        this.replayer.setConfig({
          speed: YY
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(YY) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(YY)) - this.firstDomMs)
      }
      checkDrift(YY) {
        const QY = this.domOffsetAt(YY);
        QY >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - QY) > 400 && this.replayer.play(QY)
      }
      placeVideoOverCanvas() {
        const YY = this.replayer.iframe.contentDocument,
          QY = null === YY ? null : function(YY, QY) {
            for (const bY of QY) {
              const QY = YY.querySelector(bY);
              if (null !== QY) return QY
            }
            return null
          }(YY, this.canvasSelectors),
          bY = this.videoLayer.element;
        null !== QY ? (bY.previousSibling !== QY && QY.after(bY), bY.style.display = "", bY.style.left = `${QY.offsetLeft}px`, bY.style.top = `${QY.offsetTop}px`, bY.style.width = `${QY.offsetWidth}px`, bY.style.height = `${QY.offsetHeight}px`) : bY.style.display = "none"
      }
    }
    const SQ = {
      width: 1280,
      height: 720
    };
    class JQ {
      constructor(YY, QY) {
        this.root = YY, this.onViewportChanged = QY, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", YY.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(YY)
      }
      setViewport(YY) {
        var QY;
        null === YY || YY.width <= 0 || YY.height <= 0 || YY.width === (null === (QY = this.viewport) || void 0 === QY ? void 0 : QY.width) && YY.height === this.viewport.height || (this.viewport = YY, this.element.style.width = `${YY.width}px`, this.element.style.height = `${YY.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var YY;
        const QY = null !== (YY = this.viewport) && void 0 !== YY ? YY : SQ,
          bY = this.root.getBoundingClientRect(),
          lY = Math.min(bY.width / QY.width, bY.height / QY.height),
          HY = (bY.width - QY.width * lY) / 2,
          vY = (bY.height - QY.height * lY) / 2;
        this.element.style.transform = `translate(${HY}px, ${vY}px) scale(${lY})`
      }
    }
    class kQ {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bQ;
        this.urls = void 0, this.urls = new HQ(YY, "video URLs", QY, bY)
      }
      reset(YY) {
        this.urls.reset(YY.flatMap((YY => {
          var QY;
          return null !== (QY = function(YY) {
            return "url" in YY ? null === YY.url ? null : {
              sequence: YY.sequence,
              url: YY.url
            } : void 0 === YY.partUrls ? null : {
              sequence: YY.sequence,
              partUrls: YY.partUrls
            }
          }(YY)) && void 0 !== QY ? QY : []
        })))
      }
      get(YY) {
        return this.urls.get(YY)
      }
      update(YY, QY, bY) {
        this.urls.request(function(YY, QY, bY, lY) {
          return YY.filter((YY => YY.endMs > QY && YY.startMs < QY + bY && lY(YY.sequence))).map((YY => YY.sequence))
        }(YY, QY, 12e4 * Math.max(1, bY), (YY => this.urls.needs(YY))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function Yb(YY, QY, bY) {
      const lY = [];
      let HY = YY.length,
        vY = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, YY.length)
      }, (() => (async () => {
        for (; vY < HY;) {
          const BY = vY++;
          try {
            lY[BY] = await QY(YY[BY], bY)
          } catch (qY) {
            if (bY.aborted) throw qY;
            console.warn(`Replay video part ${BY} failed to load; playing the parts before it.`, qY), HY = Math.min(HY, BY)
          }
        }
      })()))), lY.slice(0, HY)
    }

    function Qb(YY) {
      const QY = [];
      let bY = 0;
      for (const pY of YY) QY.push(bY), bY += pY.byteLength;
      let lY = 0;
      const HY = bY => {
          for (; QY[lY] > bY;) lY--;
          for (; lY + 1 < QY.length && QY[lY + 1] <= bY;) lY++;
          return YY[lY][bY - QY[lY]]
        },
        vY = YY => HY(YY) * 2 ** 24 + 65536 * HY(YY + 1) + 256 * HY(YY + 2) + HY(YY + 3);
      let qY = 0,
        BY = !1,
        VY = !1,
        yY = 0;
      for (; qY + 8 <= bY;) {
        const YY = String.fromCharCode(HY(qY + 4), HY(qY + 5), HY(qY + 6), HY(qY + 7));
        let QY = vY(qY);
        if (1 === QY) {
          if (qY + 16 > bY) break;
          QY = vY(qY + 8) * 2 ** 32 + vY(qY + 12)
        } else 0 === QY && (QY = bY - qY);
        if (QY < 8 || qY + QY > bY) break;
        qY += QY, "moov" === YY ? BY = !0 : "moof" === YY ? VY = !0 : "mdat" === YY && VY ? (VY = !1, yY = qY) : !VY && yY > 0 && (yY = qY)
      }
      return BY && yY > 0 ? yY : null
    }
    async function bb(YY, QY) {
      const bY = await fetch(YY, {
        signal: QY
      });
      if (!bY.ok) throw new Error(`HTTP ${bY.status}`);
      return bY.arrayBuffer()
    }
    class lb {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bb,
          QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = YY, this.capacity = QY, this.blobs = new Map
      }
      get(YY, QY) {
        const bY = Hb(YY, QY),
          lY = this.blobs.get(bY);
        return void 0 === lY ? null : (this.remember(bY, lY), lY)
      }
      async load(YY, QY, bY) {
        const lY = await Yb(QY, this.fetchPart, bY),
          HY = function(YY) {
            const QY = YY.map((YY => new Uint8Array(YY))),
              bY = Qb(QY);
            return null === bY ? null : new Blob(function(YY, QY) {
              const bY = [];
              let lY = QY;
              for (const HY of YY) {
                if (lY <= 0) break;
                bY.push(HY.byteLength <= lY ? HY : HY.subarray(0, lY)), lY -= HY.byteLength
              }
              return bY
            }(QY, bY), {
              type: "video/mp4"
            })
          }(lY);
        return null !== HY && lY.length === QY.length && this.remember(Hb(YY, QY.length), HY), HY
      }
      remember(YY, QY) {
        this.blobs.delete(YY), this.blobs.set(YY, QY), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function Hb(YY, QY) {
      return `${YY}/${QY}`
    }

    function vb(YY) {
      const QY = function(YY) {
        return YY.map(((QY, bY) => {
          const lY = YY[bY + 1];
          return void 0 === lY ? QY.endMs : Math.min(QY.endMs, lY.startMs)
        }))
      }(YY);
      return YY.map(((YY, bY) => ({
        ...YY,
        endMs: QY[bY]
      }))).filter((YY => YY.endMs > YY.startMs))
    }

    function qb(YY, QY) {
      let bY = 0,
        lY = YY.length - 1;
      for (; bY <= lY;) {
        const HY = bY + lY >> 1,
          vY = YY[HY];
        if (QY < vY.startMs) lY = HY - 1;
        else {
          if (!(QY >= vY.endMs)) return vY;
          bY = HY + 1
        }
      }
      return null
    }

    function Bb(YY, QY) {
      return (QY - YY.startMs) / 1e3
    }

    function Vb(YY) {
      return Math.max(.4, .1 * YY)
    }

    function yb(YY) {
      return Math.max(.0625, Math.min(16, YY))
    }
    class pb {
      constructor(YY, QY, bY, lY, HY, vY, qY) {
        this.still = QY, this.clock = bY, this.frameDurationS = lY, this.wallNowMs = HY, this.onLoadFailed = qY, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new lb, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = vb(YY), this.segmentUrls = new kQ(vY), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(YY) {
        var QY, bY;
        const lY = null !== (QY = null !== (bY = qb(this.segments, YY)) && void 0 !== bY ? bY : this.segments.find((QY => QY.startMs > YY))) && void 0 !== QY ? QY : this.segments.at(-1);
        return void 0 === lY ? null : {
          width: lY.width,
          height: lY.height
        }
      }
      failedAt(YY) {
        const QY = qb(this.segments, YY);
        return null !== QY && this.failed.has(QY.sequence)
      }
      replaceSegments(YY, QY) {
        for (const bY of this.slots.values()) this.release(bY);
        this.slots.clear(), this.failed.clear(), this.segments = vb(YY), this.segmentUrls.reset(this.segments), this.still = QY
      }
      update(YY) {
        var QY, bY;
        this.segmentUrls.update(this.segments, YY, this.clock.speed);
        const lY = qb(this.segments, YY),
          HY = function(YY, QY) {
            const bY = YY.find((YY => YY.startMs > QY));
            return void 0 === bY ? null : bY.startMs - QY <= ("parts" in bY ? 15e3 : 8e3) ? bY : null
          }(this.segments, YY);
        this.evictExcept([lY, HY, null !== (QY = null === (bY = this.shown) || void 0 === bY ? void 0 : bY.segment) && void 0 !== QY ? QY : null]), null !== HY && this.getSlot(HY), this.showStill(null === lY ? function(YY, QY, bY) {
          if (null === QY) return null;
          const lY = YY.at(-1);
          return void 0 === lY ? bY >= QY.atMs - 1e4 ? QY : null : bY >= lY.endMs && Math.abs(QY.atMs - lY.endMs) <= 1e4 ? QY : null
        }(this.segments, this.still, YY) : null);
        const vY = null === lY ? null : this.getSlot(lY);
        if (null !== vY) {
          this.sync(vY, Bb(vY.segment, YY)), vY.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !vY.video.seeking && this.show(vY);
          for (const YY of this.slots.values()) YY === vY || YY.video.paused || YY.video.pause()
        } else {
          null === lY && this.show(null);
          for (const YY of this.slots.values()) YY.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: YY,
          sumAbsDriftMs: QY,
          maxAbsDriftMs: bY,
          withinOneFrame: lY,
          seeks: HY
        } = this.stats;
        return {
          frames: YY,
          meanAbsDriftMs: 0 === YY ? 0 : QY / YY,
          maxAbsDriftMs: bY,
          withinOneFrame: 0 === YY ? 1 : lY / YY,
          seeks: HY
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
        for (const YY of this.slots.values()) this.release(YY);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(YY, QY) {
        const {
          video: bY
        } = YY;
        if (bY.seeking) return;
        const {
          playing: lY,
          speed: HY
        } = this.clock, vY = lY && HY < 16, qY = function(YY) {
          let {
            targetS: QY,
            currentS: bY,
            playing: lY,
            speed: HY,
            frameDurationS: vY
          } = YY;
          const qY = bY - QY;
          if (!lY) return Math.abs(qY) > vY / 2 ? {
            kind: "seek",
            mediaTimeS: QY
          } : {
            kind: "none"
          };
          if (Math.abs(qY) > Vb(HY)) return {
            kind: "seek",
            mediaTimeS: QY
          };
          if (Math.abs(qY) < vY / 4) return {
            kind: "rate",
            playbackRate: yb(HY)
          };
          const BY = HY - qY / .5;
          return {
            kind: "rate",
            playbackRate: yb(Math.max(.5 * HY, Math.min(1.5 * HY, BY)))
          }
        }({
          targetS: QY,
          currentS: bY.currentTime,
          playing: vY,
          speed: HY,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === qY.kind) {
          const QY = this.seekLatencyS * HY,
            BY = lY ? vY ? Math.min(QY, Vb(HY) / 2) : QY : 0;
          YY.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, vY && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), bY.currentTime = Math.max(0, qY.mediaTimeS + BY)
        } else "rate" === qY.kind && Math.abs(bY.playbackRate - qY.playbackRate) > .001 && (bY.playbackRate = qY.playbackRate);
        vY && bY.paused && bY.currentTime < bY.duration ? (bY.playbackRate = yb(HY), bY.play().catch((YY => {
          console.warn("Replay video refused to play.", YY)
        }))) : vY || bY.paused || bY.pause()
      }
      getSlot(YY) {
        const QY = this.slots.get(YY.sequence);
        if (void 0 !== QY) return QY;
        const bY = "parts" in YY ? this.blobs.get(YY.sequence, YY.parts) : null,
          lY = null === bY ? this.segmentUrls.get(YY.sequence) : null;
        if ("pending" === lY) return null;
        if ("failed" === lY) return this.failed.has(YY.sequence) || (console.error(`Replay video segment ${YY.sequence} has no URLs to load.`), this.markFailed(YY)), null;
        const HY = document.createElement("video");
        HY.className = "brv-video", HY.muted = !0, HY.playsInline = !0, HY.preload = "auto", HY.disablePictureInPicture = !0;
        const vY = {
          segment: YY,
          video: HY,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== bY ? this.playBlob(vY, bY) : null !== lY && ("url" in lY ? HY.src = lY.url : this.loadParts(vY, lY.partUrls)), HY.addEventListener("seeked", (() => {
          if (null !== vY.seekStartedWallMs) {
            const YY = (this.wallNowMs() - vY.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, YY), vY.seekStartedWallMs = null
          }
        })), HY.addEventListener("loadeddata", (() => {
          this.slots.get(YY.sequence) === vY && this.failed.delete(YY.sequence)
        })), HY.addEventListener("error", (() => {
          this.slots.get(YY.sequence) === vY && (console.error(`Replay video segment ${YY.sequence} failed to load.`, HY.error), this.markFailed(YY))
        })), this.watchFrames(vY), this.element.appendChild(HY), this.slots.set(YY.sequence, vY), vY
      }
      loadParts(YY, QY) {
        this.blobs.load(YY.segment.sequence, QY, YY.abort.signal).then((QY => {
          if (this.slots.get(YY.segment.sequence) === YY) return null === QY ? (console.error(`Replay video segment ${YY.segment.sequence} has no playable parts.`), void this.markFailed(YY.segment)) : void this.playBlob(YY, QY)
        }), (QY => {
          this.slots.get(YY.segment.sequence) === YY && (console.error(`Replay video segment ${YY.segment.sequence} failed to load.`, QY), this.markFailed(YY.segment))
        }))
      }
      playBlob(YY, QY) {
        YY.objectUrl = URL.createObjectURL(QY), YY.video.src = YY.objectUrl
      }
      markFailed(YY) {
        this.failed.add(YY.sequence), this.onLoadFailed()
      }
      showStill(YY) {
        const QY = null !== YY && YY.url !== this.failedStillUrl ? YY : null;
        null !== QY && this.stillImage.getAttribute("src") !== QY.url && (this.stillImage.src = QY.url);
        const bY = null !== QY && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        bY !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", bY), this.stillShown = bY)
      }
      show(YY) {
        var QY;
        this.shown !== YY && (null === (QY = this.shown) || void 0 === QY || QY.video.classList.remove("brv-video-shown"), null === YY || void 0 === YY || YY.video.classList.add("brv-video-shown"), this.shown = YY)
      }
      evictExcept(YY) {
        for (const [QY, bY] of this.slots) YY.includes(bY.segment) || (this.release(bY), this.slots.delete(QY))
      }
      release(YY) {
        this.shown === YY && (this.shown = null), YY.abort.abort(), YY.video.pause(), YY.video.removeAttribute("src"), YY.video.load(), YY.video.remove(), null !== YY.objectUrl && URL.revokeObjectURL(YY.objectUrl)
      }
      watchFrames(YY) {
        const {
          video: QY
        } = YY;
        if ("function" !== typeof QY.requestVideoFrameCallback) return;
        const bY = (lY, HY) => {
          if (!this.slots.has(YY.segment.sequence)) return;
          const vY = QY.ownerDocument.defaultView,
            qY = null === vY ? 0 : vY.performance.timeOrigin - performance.timeOrigin,
            BY = Bb(YY.segment, this.clock.timeAtWall(HY.expectedDisplayTime + qY)),
            VY = this.lastPresented,
            yY = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== VY && VY.slot === YY && yY && this.clock.playing && HY.mediaTime > VY.mediaTimeS) {
            const YY = Math.abs(function(YY, QY, bY) {
              return bY < YY ? 1e3 * (bY - YY) : 1e3 * Math.max(0, bY - QY)
            }(VY.mediaTimeS, HY.mediaTime, VY.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += YY, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, YY), YY <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: YY,
            mediaTimeS: HY.mediaTime,
            clockMediaTimeS: BY
          }, QY.requestVideoFrameCallback(bY)
        };
        QY.requestVideoFrameCallback(bY)
      }
    }
    const Zb = 1 / 30,
      fb = ["#noa-canvas", "#noa-container"];
    class Cb {
      constructor(YY, QY) {
        var bY, lY, HY, vY, qY, BY, VY, yY;
        let pY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.AZ = () => {
          this.frame = requestAnimationFrame(this.AZ);
          const YY = performance.now();
          this.applySkips();
          const QY = this.clock.timeMs();
          this.annotations.update(QY, this.clock.speed), this.videoLayer.update(QY), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(QY)) : this.domLayer.update(QY, this.clock.playing, YY);
          const bY = this.getState();
          (null === this.lastState || function(YY, QY) {
            return Object.keys(YY).some((bY => "positionMs" === bY ? Math.floor(YY.positionMs / 1e3) !== Math.floor(QY.positionMs / 1e3) : YY[bY] !== QY[bY]))
          }(bY, this.lastState)) && this.emitState(bY)
        };
        const ZY = () => performance.now();
        this.lowFps = null !== (bY = pY.lowFps) && void 0 !== bY ? bY : 25;
        const fY = new NY(QY.domEvents);
        this.timeline = new OY(QY.windows.length > 0 ? QY.windows : [tY(QY, fY)]), this.chapters = [...QY.chapters].sort(((YY, QY) => YY.startMs - QY.startMs)), this.annotations = new ZQ(QY, fY, this.timeline, {
          inactivityThresholdMs: null !== (lY = pY.inactivityThresholdMs) && void 0 !== lY ? lY : 1e4,
          loadTelemetryChunk: null !== (HY = pY.loadTelemetryChunk) && void 0 !== HY ? HY : null,
          telemetryUrls: null !== (vY = pY.telemetryUrls) && void 0 !== vY ? vY : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new lQ(null !== (qY = pY.refreshUrls) && void 0 !== qY ? qY : null, (YY => {
          this.videoLayer.replaceSegments(WY(YY.videoSegments), YY.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(YY.telemetryChunks)
        })), this.clock = new EY(this.timeline.startMs, ZY), this.stage = new JQ(YY, (() => {
          var YY;
          null === (YY = this.domLayer) || void 0 === YY || YY.invalidateCanvasRect()
        })), this.videoLayer = new pb(WY(QY.videoSegments), QY.still, this.clock, Zb, ZY, null !== (BY = pY.segmentUrls) && void 0 !== BY ? BY : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = RQ.create(this.stage.element, QY.domEvents, QY.recordedPointer, fY, null !== (VY = pY.canvasSelectors) && void 0 !== VY ? VY : fb, null !== (yY = pY.resourceHosts) && void 0 !== yY ? yY : [], this.videoLayer, (YY => {
          this.stage.setViewport(YY)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.AZ()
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
      subscribe(YY) {
        return this.listeners.add(YY), YY(this.getState()), () => {
          this.listeners.delete(YY)
        }
      }
      getState() {
        const YY = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(YY),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(YY),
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
      seekToPosition(YY) {
        this.seekToTime(this.timeline.toTime(YY))
      }
      seekBy(YY) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + YY)
      }
      stepFrame(YY) {
        this.clock.pause(), this.seekBy(YY * Zb * 1e3)
      }
      setSpeed(YY) {
        var QY;
        this.clock.setSpeed(YY), null === (QY = this.domLayer) || void 0 === QY || QY.setSpeed(YY), this.emit()
      }
      setSkipInactive(YY) {
        this.skipInactive = YY, this.emit()
      }
      goToChapter(YY) {
        const QY = this.clock.timeMs(),
          bY = 1 === YY ? this.chapters.find((YY => YY.startMs > QY + 500)) : this.chapters.findLast((YY => YY.startMs < QY - 2e3));
        void 0 !== bY && this.seekToTime(bY.startMs)
      }
      destroy() {
        var YY;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (YY = this.domLayer) || void 0 === YY || YY.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(YY) {
        return this.annotations.isHiddenAt(YY) ? "tabHidden" : this.videoLayer.failedAt(YY) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(YY) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var YY;
        if (!this.clock.playing) return;
        const QY = this.clock.timeMs(),
          bY = this.timeline.nextPlayableTime(QY);
        if (null === bY) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const lY = this.skipInactive ? this.annotations.inactiveRanges.find((YY => bY >= YY.startMs && bY < YY.endMs - 500)) : void 0,
          HY = null !== (YY = null === lY || void 0 === lY ? void 0 : lY.endMs) && void 0 !== YY ? YY : bY;
        HY !== QY && this.seekToTime(HY)
      }
      seekToTime(YY) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, YY))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var YY;
        null === (YY = this.domLayer) || void 0 === YY || YY.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(YY) {
        this.lastState = YY;
        for (const QY of this.listeners) QY(YY)
      }
    }
    const ob = 2500,
      Fb = 5;

    function xb(YY) {
      let {
        label: QY,
        held: bY,
        wide: lY = !1
      } = YY;
      return (0, xY.jsx)("span", {
        className: `brv-key${bY?" brv-key-held":""}${lY?" brv-key-wide":""}`,
        children: QY
      })
    }
    const Kb = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function eb(YY) {
      const [QY, bY] = (0, lY.useState)({
        bits: 0,
        presses: []
      });
      return (0, lY.useEffect)((() => {
        let QY = 0,
          lY = "";
        const HY = () => {
          QY = requestAnimationFrame(HY);
          const vY = YY.timeline.toTime(YY.getPositionMs()),
            {
              actions: qY,
              keys: BY
            } = YY.input,
            fY = function(YY, QY) {
              const bY = yY(YY, QY);
              return bY < 0 ? 0 : YY[bY].bits
            }(qY, vY),
            CY = function(YY, QY, bY, lY) {
              const HY = Math.floor(QY / bY) * bY,
                vY = new Map;
              for (let qY = yY(YY, HY + bY); qY >= 0 && YY[qY].atMs >= HY; qY--) {
                const QY = YY[qY];
                if (!QY.down || !QY.inPlay || QY.atMs === HY + bY) continue;
                const lY = {
                    code: QY.code,
                    unbound: VY(QY)
                  },
                  BY = pY(lY),
                  yY = vY.get(BY);
                void 0 === yY ? vY.set(BY, {
                  key: lY,
                  presses: 1
                }) : yY.presses++
              }
              return [...vY].sort(((YY, QY) => ZY([YY[0], YY[1].presses], [QY[0], QY[1].presses]))).slice(0, lY).map((YY => {
                let [, {
                  key: QY
                }] = YY;
                return QY
              }))
            }(BY, vY, ob, Fb),
            oY = `${fY};${CY.map((YY=>pY(YY))).join(",")}`;
          oY !== lY && (lY = oY, bY({
            bits: fY,
            presses: CY
          }))
        };
        return HY(), () => {
          cancelAnimationFrame(QY)
        }
      }), [YY]), QY
    }

    function Db(YY) {
      let {
        controller: QY,
        labels: bY
      } = YY;
      const {
        bits: lY,
        presses: HY
      } = eb(QY), vY = YY => function(YY, QY) {
        return 0 !== (YY & 1 << qY.indexOf(QY))
      }(lY, YY);
      return (0, xY.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, xY.jsx)("div", {
          className: "brv-input-slot",
          children: HY.map((YY => {
            const QY = CY(YY.code);
            return (0, xY.jsx)("span", {
              className: YY.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: YY.unbound ? bY.unboundKey(QY) : QY
            }, pY(YY))
          }))
        }), (0, xY.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, xY.jsxs)("div", {
            className: "brv-keys",
            children: [(0, xY.jsx)("div", {
              className: "brv-keys-row",
              children: (0, xY.jsx)(xb, {
                label: "W",
                held: vY("forward")
              })
            }), (0, xY.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, xY.jsx)(xb, {
                label: "A",
                held: vY("left")
              }), (0, xY.jsx)(xb, {
                label: "S",
                held: vY("backward")
              }), (0, xY.jsx)(xb, {
                label: "D",
                held: vY("right")
              })]
            }), (0, xY.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, xY.jsx)(xb, {
                label: "Shift",
                held: vY("sprint")
              }), (0, xY.jsx)(xb, {
                label: "Ctrl",
                held: vY("crouch")
              }), (0, xY.jsx)(xb, {
                label: "Space",
                held: vY("jump"),
                wide: !0
              })]
            })]
          }), (0, xY.jsx)("div", {
            className: "brv-mouse",
            children: Kb.map((YY => {
              let {
                action: QY,
                className: bY
              } = YY;
              return (0, xY.jsx)("span", {
                className: `${bY}${vY(QY)?" brv-key-held":""}`
              }, QY)
            }))
          })]
        })]
      })
    }
    const Gb = {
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
      fps: YY => `${YY} FPS`,
      keys: "Keys",
      unboundKey: YY => `${YY} does nothing here`,
      unboundKeys: YY => `${YY} did nothing`
    };

    function Ab(YY) {
      let {
        path: QY
      } = YY;
      return (0, xY.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, xY.jsx)("path", {
          d: QY
        })
      })
    }
    const Lb = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function mb(YY) {
      let {
        label: QY,
        onClick: bY,
        children: lY
      } = YY;
      return (0, xY.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: QY,
        "aria-label": QY,
        onClick: bY,
        children: lY
      })
    }

    function Pb(YY) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === YY ? document.exitFullscreen() : YY.requestFullscreen()).catch((YY => {
        console.warn("Couldn't toggle fullscreen.", YY)
      }))
    }

    function rb(YY) {
      let {
        data: QY,
        className: bY,
        autoPlay: HY = !1,
        options: vY,
        labels: qY = Gb,
        onController: BY
      } = YY;
      const VY = (0, lY.useRef)(null),
        yY = (0, lY.useRef)(null),
        pY = (0, lY.useRef)(vY);
      pY.current = vY;
      const ZY = (0, lY.useRef)(HY);
      ZY.current = HY;
      const fY = (0, lY.useRef)(BY);
      fY.current = BY;
      const [CY, oY] = (0, lY.useState)(null), [FY, KY] = (0, lY.useState)(null), [DY, GY] = (0, lY.useState)(!0), AY = () => {
        GY((YY => !YY))
      };
      (0, lY.useEffect)((() => {
        var YY;
        ! function(YY) {
          if (null !== YY.getElementById(aQ)) return;
          const QY = YY.createElement("style");
          QY.id = aQ, QY.textContent = TQ, YY.head.appendChild(QY)
        }(document);
        const bY = new Cb(VY.current, QY, pY.current),
          lY = bY.subscribe(KY);
        return oY(bY), null === (YY = fY.current) || void 0 === YY || YY.call(fY, bY), ZY.current && bY.play(), yY.current.focus({
          preventScroll: !0
        }), () => {
          var YY;
          lY(), bY.destroy(), null === (YY = fY.current) || void 0 === YY || YY.call(fY, null)
        }
      }), [QY]);
      const mY = null !== CY && CY.input.inputRecorded,
        PY = null === CY || null === FY ? void 0 : CY.chapters.findLast((YY => CY.timeline.toPosition(YY.startMs) <= FY.positionMs));
      return (0, xY.jsxs)("div", {
        ref: yY,
        className: void 0 === bY ? "brv-player" : `brv-player ${bY}`,
        tabIndex: 0,
        onKeyDown: YY => {
          if (YY.target instanceof HTMLSelectElement) return;
          if (" " === YY.key && YY.target !== YY.currentTarget && YY.target instanceof HTMLButtonElement) return;
          const QY = function(YY) {
            let {
              key: QY,
              shiftKey: bY,
              ctrlKey: lY,
              metaKey: HY,
              altKey: vY
            } = YY;
            if (lY || HY || vY) return null;
            const qY = Number(QY) - 1;
            if (/^[1-9]$/.test(QY) && qY < zY.length) return {
              type: "setSpeed",
              speed: zY[qY]
            };
            switch (QY.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: bY ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: bY ? 1e3 : 5e3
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
                  type: "chapter", direction: bY ? -1 : 1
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
          }(YY);
          null !== QY && null !== CY && null !== FY && (YY.preventDefault(), function(YY, QY, bY, lY) {
            switch (QY.type) {
              case "togglePlay":
                YY.togglePlay();
                break;
              case "seekBy":
                YY.seekBy(QY.deltaMs);
                break;
              case "stepFrame":
                YY.stepFrame(QY.direction);
                break;
              case "setSpeed":
                YY.setSpeed(QY.speed);
                break;
              case "chapter":
                YY.goToChapter(QY.direction);
                break;
              case "toggleSkipInactive":
                YY.setSkipInactive(!bY.skipInactive);
                break;
              case "toggleFullscreen":
                Pb(lY.root);
                break;
              case "toggleKeys":
                lY.toggleKeys()
            }
          }(CY, QY, FY, {
            root: YY.currentTarget,
            toggleKeys: AY
          }))
        },
        children: [(0, xY.jsxs)("div", {
          ref: VY,
          className: "brv-viewport",
          onClick: () => {
            null === CY || void 0 === CY || CY.togglePlay()
          },
          children: [null !== FY && null !== FY.notice && (0, xY.jsx)("div", {
            className: "brv-overlay",
            children: qY[FY.notice]
          }), null !== CY && DY && mY && (0, xY.jsx)(Db, {
            controller: CY,
            labels: qY
          })]
        }), null !== CY && null !== FY && (0, xY.jsxs)(xY.Fragment, {
          children: [(0, xY.jsx)(LY, {
            controller: CY,
            frames: CY.frames,
            input: CY.input,
            markers: CY.markers,
            inactiveRanges: CY.inactiveRanges,
            videoGaps: CY.videoGaps,
            labels: qY
          }), CY.chapters.length > 1 && (0, xY.jsx)("div", {
            className: "brv-chapters",
            children: CY.chapters.map((YY => (0, xY.jsxs)("button", {
              type: "button",
              className: YY === PY ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                CY.seekToPosition(CY.timeline.toPosition(YY.startMs))
              },
              children: [YY.label, " \xb7 ", eY(YY.endMs - YY.startMs)]
            }, YY.startMs)))
          }), (0, xY.jsxs)("div", {
            className: "brv-controls",
            children: [(0, xY.jsx)(mb, {
              label: FY.playing ? qY.pause : qY.play,
              onClick: () => {
                CY.togglePlay()
              },
              children: (0, xY.jsx)(Ab, {
                path: FY.playing ? Lb.pause : Lb.play
              })
            }), (0, xY.jsxs)("span", {
              className: "brv-time",
              children: [eY(FY.positionMs), " / ", eY(FY.durationMs)]
            }), (0, xY.jsx)("select", {
              className: "brv-speed",
              value: FY.speed,
              title: `${qY.speed} (1-${zY.length})`,
              "aria-label": qY.speed,
              onChange: YY => {
                CY.setSpeed(Number(YY.target.value))
              },
              children: zY.map((YY => (0, xY.jsxs)("option", {
                value: YY,
                children: [YY, "x"]
              }, YY)))
            }), (0, xY.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": FY.skipInactive,
              title: `${qY.skipInactive} (S)`,
              onClick: () => {
                CY.setSkipInactive(!FY.skipInactive)
              },
              children: [(0, xY.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), qY.skipInactive]
            }), mY && (0, xY.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": DY,
              title: `${qY.keys} (I)`,
              onClick: AY,
              children: [(0, xY.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), qY.keys]
            }), document.fullscreenEnabled && (0, xY.jsx)(mb, {
              label: qY.fullscreen,
              onClick: () => {
                Pb(yY.current)
              },
              children: (0, xY.jsx)(Ab, {
                path: Lb.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var jb = bY(7692);
    const cb = ["bloxd.io", window.location.hostname];

    function hb(YY) {
      let {
        gameAnalyticsId: QY,
        recordingId: bY,
        userContext: HY,
        autoPlay: vY
      } = YY;
      const {
        t: qY
      } = (0, PY.B)(), [BY, VY] = (0, lY.useState)({
        status: "loading"
      }), [yY, pY] = (0, lY.useState)(0), ZY = (0, lY.useMemo)((() => function(YY) {
        return {
          play: YY("studio:replayPlay"),
          pause: YY("studio:replayPause"),
          speed: YY("studio:replaySpeed"),
          skipInactive: YY("studio:replaySkipIdle"),
          fullscreen: YY("studio:replayFullscreen"),
          tabHidden: YY("studio:replayTabHidden"),
          videoFailed: YY("studio:replayVideoFailed"),
          nothingToShow: YY("studio:replayNothingToShow"),
          videoGap: YY("studio:replayVideoGap"),
          error: YY("general:error"),
          graphicsCrash: YY("studio:replayMarkerGraphicsCrash"),
          death: YY("studio:replayMarkerDeath"),
          fps: QY => YY("studio:replayFps", {
            fps: QY
          }),
          keys: YY("studio:replayKeys"),
          unboundKey: QY => YY("studio:replayUnboundKey", {
            key: QY
          }),
          unboundKeys: QY => YY("studio:replayUnboundKeys", {
            keys: QY
          })
        }
      }(qY)), [qY]), fY = (0, lY.useMemo)((() => ({
        resourceHosts: cb,
        loadTelemetryChunk: wY.v,
        refreshUrls: async () => (0, wY.r)(await jb.d.getReplay(HY, QY, bY)),
        segmentUrls: {
          load: async YY => (await jb.d.getReplaySegmentUrls(HY, QY, bY, YY, [])).videoSegments,
          maxSequences: gY.e
        },
        telemetryUrls: {
          load: async YY => (await jb.d.getReplaySegmentUrls(HY, QY, bY, [], YY)).telemetrySegments,
          maxSequences: gY.k
        }
      })), [QY, bY]);
      return (0, lY.useEffect)((() => {
        let YY = !1;
        return VY({
          status: "loading"
        }), (0, wY.y)({
          getReplay: () => jb.d.getReplay(HY, QY, bY),
          loadDomEvents: wY.u,
          onPreparing: () => {
            VY({
              status: "preparing"
            })
          },
          wait: YY => new Promise((QY => {
            setTimeout(QY, YY)
          })),
          isCancelled: () => YY
        }).then((QY => {
          if (!YY && null !== QY) {
            const YY = (0, wY.t)(QY.replay, QY.domEvents, (YY => qY("studio:replayVisit", {
              number: YY
            })));
            VY({
              status: "loaded",
              value: YY
            })
          }
        })).catch((QY => {
          console.error("Failed to load studio replay", QY), YY || VY({
            status: "error",
            message: (0, wY.n)(QY, qY("studio:replayLoadFailed"))
          })
        })), () => {
          YY = !0
        }
      }), [QY, bY, yY]), "loading" === BY.status ? (0, xY.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, xY.jsx)(jY.d, {})
      }) : "preparing" === BY.status ? (0, xY.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, xY.jsx)(jY.d, {}), qY("studio:replayPreparing")]
      }) : "error" === BY.status ? (0, xY.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [BY.message, (0, xY.jsx)(cY.Y, {
          onClick: () => {
            pY((YY => YY + 1))
          },
          children: qY("general:tryAgain")
        })]
      }) : (0, xY.jsx)(rb, {
        className: "StudioReplayPlayer",
        data: BY.value,
        labels: ZY,
        options: fY,
        autoPlay: vY || yY > 0
      })
    }

    function wb(YY) {
      let {
        onPlay: QY
      } = YY;
      const {
        t: bY
      } = (0, PY.B)();
      return (0, xY.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": bY("general:play"),
        onClick: QY,
        children: (0, xY.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, xY.jsx)(hY.e, {
            name: "play"
          })
        })
      })
    }
    var db = bY(1587);
    const gb = wY.N.replay,
      zb = wY.N.filters,
      ib = wY.N.endedAt,
      ub = {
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
      Ob = {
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

    function Wb(YY) {
      let {
        item: QY,
        selected: bY,
        onSelect: lY
      } = YY;
      const {
        t: HY
      } = (0, PY.B)(), qY = (0, wY.q)(QY);
      return (0, xY.jsxs)("button", {
        type: "button",
        className: vY()("StudioReplayListItem", {
          StudioReplayListItemSelected: bY
        }),
        onClick: lY,
        children: [(0, xY.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, xY.jsx)("span", {
            children: (0, wY.m)(QY.startedAtMs)
          }), (0, xY.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: eY(QY.inGameDurationMs)
          })]
        }), qY.length > 0 && (0, xY.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: qY.map((YY => (0, xY.jsx)("span", {
            className: vY()("StudioReplayTag", `StudioReplayTag-${YY}`),
            children: HY(Ob[YY])
          }, YY)))
        })]
      })
    }

    function tb(YY) {
      let {
        gameAnalyticsId: QY,
        userContext: bY,
        availability: lY
      } = YY;
      const {
        t: HY
      } = (0, PY.B)();
      return "on" === lY ? (0, xY.jsx)(Eb, {
        gameAnalyticsId: QY,
        userContext: bY
      }) : "failed" === lY ? (0, xY.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, xY.jsx)(hY.e, {
          name: "face-dizzy"
        }), HY("studio:replaysStartFailed"), (0, xY.jsx)(cY.Y, {
          onClick: () => {
            mY.d.startNow()
          },
          children: HY("general:tryAgain")
        })]
      }) : (0, xY.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, xY.jsx)(jY.d, {})
      })
    }

    function Eb(YY) {
      var QY, bY;
      let {
        gameAnalyticsId: HY,
        userContext: qY
      } = YY;
      const {
        t: BY
      } = (0, PY.B)(), VY = function(YY, QY) {
        const {
          t: bY
        } = (0, PY.B)(), [HY, vY] = (0, lY.useState)({
          status: "loading"
        });
        return (0, lY.useEffect)((() => {
          let lY = !1;
          return vY({
            status: "loading"
          }), jb.d.listReplays(QY, YY).then((YY => {
            lY || vY({
              status: "loaded",
              value: YY
            })
          })).catch((YY => {
            console.error("Failed to list studio replays", YY), lY || vY({
              status: "error",
              message: (0, wY.n)(YY, bY("studio:replaysLoadFailed"))
            })
          })), () => {
            lY = !0
          }
        }), [YY]), HY
      }(HY, qY), [yY, pY] = (0, rY.n)(), ZY = (0, wY.I)(yY.get(zb)), fY = (0, wY.E)(yY.get(ib)), CY = yY.get(gb), oY = "loaded" === VY.status ? (0, wY.e)(VY.value.recordings, ZY, fY) : [], FY = "loaded" === VY.status ? (0, wY.Q)(VY.value.recordings, oY, CY) : [], KY = null !== (QY = null !== CY && void 0 !== CY ? CY : null === (bY = FY[0]) || void 0 === bY ? void 0 : bY.recordingId) && void 0 !== QY ? QY : null, [eY, DY] = (0, lY.useState)(CY), [GY, AY] = (0, lY.useState)(!1), LY = (0, lY.useRef)(null), mY = (0, lY.useRef)(null !== CY), gY = (0, lY.useRef)(null);

      function zY(YY) {
        YY === eY && YY === KY || (gY.current = null, mY.current = !0, AY(!0), DY(YY), pY((QY => {
          (0, rY.i)(QY, gb, YY)
        }), {
          push: !0
        }))
      }

      function iY(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        KY !== eY && (gY.current = KY), pY((bY => {
          (0, rY.i)(bY, gb, KY), (0, rY.i)(bY, zb, (0, wY.j)(YY)), QY && (0, rY.i)(bY, ib, null)
        }))
      }
      if ((0, lY.useEffect)((() => {
          null !== CY && CY !== gY.current && DY(CY)
        }), [CY]), (0, lY.useEffect)((() => {
          mY.current && null !== LY.current && (mY.current = !1, LY.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [eY, VY.status]), "loading" === VY.status) return (0, xY.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, xY.jsx)(jY.d, {})
      });
      if ("error" === VY.status) return (0, xY.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, xY.jsx)(hY.e, {
          name: "face-dizzy"
        }), VY.message]
      });
      const {
        recordings: uY,
        dailyQuota: OY
      } = VY.value;
      if (0 === uY.length) return (0, xY.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, xY.jsx)(hY.e, {
          name: "video"
        }), BY(0 === OY ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const WY = wY.L.filter((YY => uY.some((QY => (0, wY.A)(QY, YY))))),
        tY = KY !== eY;
      return (0, xY.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, xY.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== fY && (0, xY.jsxs)(cY.Y, {
            active: !0,
            onClick: () => {
              iY(ZY, !0)
            },
            children: [BY("studio:replaysFilterEndedAt", {
              minutes: (0, dY.B)(fY.minute, fY.orLonger ? fY.minute : 1 / 0)
            }), (0, xY.jsx)(hY.e, {
              name: "xmark"
            })]
          }), WY.map((YY => (0, xY.jsx)(cY.Y, {
            active: ZY.includes(YY),
            onClick: () => {
              ! function(YY) {
                iY(ZY.includes(YY) ? ZY.filter((QY => QY !== YY)) : [...ZY, YY])
              }(YY)
            },
            children: BY(ub[YY])
          }, YY))), OY > 0 && (0, xY.jsx)("span", {
            className: "StudioReplaysQuota",
            children: BY("studio:replaysQuota", {
              count: OY
            })
          })]
        }), (0, xY.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, xY.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === oY.length && (0, xY.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [BY("studio:replaysNoMatch"), (0, xY.jsx)(cY.Y, {
                onClick: () => {
                  iY([], !0)
                },
                children: BY("studio:replaysClearFilters")
              })]
            }), FY.map((YY => (0, xY.jsx)(Wb, {
              item: YY,
              selected: YY.recordingId === KY,
              onSelect: () => {
                zY(YY.recordingId)
              }
            }, YY.recordingId)))]
          }), null !== KY && (0, xY.jsxs)(db.c, {
            level: 2,
            surface: "page",
            ref: LY,
            className: vY()("StudioReplayViewer", {
              StudioReplayViewerWaiting: tY
            }),
            children: [!tY && (0, xY.jsx)(hb, {
              gameAnalyticsId: HY,
              recordingId: KY,
              userContext: qY,
              autoPlay: GY
            }, KY), tY && (0, xY.jsx)(wb, {
              onPlay: () => {
                zY(KY)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);