export const id = 342;
export const ids = [342];
export const modules = {
  43592: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => vU
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw);
    const jw = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      pw = 3e3;

    function ow(ww) {
      return ww.down && ww.inPlay && !ww.bound
    }

    function Lw(ww, Pw) {
      let Uw = 0,
        Fw = ww.length;
      for (; Uw < Fw;) {
        const Dw = Uw + Fw >> 1;
        ww[Dw].atMs <= Pw ? Uw = Dw + 1 : Fw = Dw
      }
      return Uw - 1
    }

    function Kw(ww) {
      let {
        code: Pw,
        unbound: Uw
      } = ww;
      return `${Pw}:${Uw}`
    }

    function tw(ww, Pw) {
      return Pw[1] - ww[1] || (ww[0] < Pw[0] ? -1 : 1)
    }
    const ew = {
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

    function Qw(ww) {
      var Pw;
      const Uw = ew[ww];
      if (void 0 !== Uw) return Uw;
      const Fw = null !== (Pw = /^(?:Key|Digit)(.)$/.exec(ww)) && void 0 !== Pw ? Pw : /^Numpad(.+)$/.exec(ww);
      return null !== Fw ? ww.startsWith("Numpad") ? `Num ${Fw[1]}` : Fw[1] : ww
    }
    const hw = 250,
      Ew = 60;
    var Zw = Uw(1428);
    const gw = 6;

    function Ww(ww) {
      const Pw = Math.max(0, Math.floor(ww / 1e3)),
        Uw = Math.floor(Pw / 3600),
        Fw = Math.floor(Pw % 3600 / 60),
        Dw = String(Pw % 60).padStart(2, "0");
      return Uw > 0 ? `${Uw}:${String(Fw).padStart(2,"0")}:${Dw}` : `${Fw}:${Dw}`
    }

    function nw(ww, Pw) {
      return getComputedStyle(ww).getPropertyValue(Pw).trim()
    }

    function sw(ww, Pw) {
      switch (ww.kind) {
        case "note":
          return ww.label;
        case "hidden":
          return Pw.tabHidden;
        default:
          return Pw[ww.kind]
      }
    }

    function aw(ww) {
      let {
        draw: Pw,
        className: Uw
      } = ww;
      const Dw = (0, Fw.useRef)(null);
      return (0, Fw.useEffect)((() => {
        const ww = Dw.current,
          Uw = ww.getContext("2d");
        if (null === Pw || null === Uw) return;
        const {
          clientWidth: Fw,
          clientHeight: uw
        } = ww, jw = window.devicePixelRatio;
        ww.width = Math.round(Fw * jw), ww.height = Math.round(uw * jw), Uw.setTransform(jw, 0, 0, jw, 0, 0), Pw(Uw, Fw, uw, ww)
      }), [Pw]), (0, Zw.jsx)("canvas", {
        ref: Dw,
        className: Uw
      })
    }

    function Aw(ww) {
      let {
        controller: Pw,
        frames: Uw,
        input: Dw,
        markers: uw,
        inactiveRanges: jw,
        videoGaps: Lw,
        labels: Kw
      } = ww;
      const {
        timeline: ew
      } = Pw, Aw = (0, Fw.useRef)(null), [lw, dw] = (0, Fw.useState)(0), [Hw, qw] = (0, Fw.useState)(null), Mw = (0, Fw.useRef)(null), mw = Math.max(1, ew.durationMs);
      ! function(ww, Pw, Uw) {
        (0, Fw.useEffect)((() => {
          let Fw = 0,
            Dw = NaN;
          const uw = () => {
            var jw;
            Fw = requestAnimationFrame(uw);
            const pw = (null !== (jw = Pw.current) && void 0 !== jw ? jw : ww.getPositionMs()) / Math.max(1, ww.timeline.durationMs) * 100;
            pw !== Dw && (Dw = pw, Uw.current.style.setProperty("--brv-position", `${pw}%`))
          };
          return uw(), () => {
            cancelAnimationFrame(Fw)
          }
        }), [ww])
      }(Pw, Mw, Aw), (0, Fw.useEffect)((() => {
        const ww = Aw.current,
          Pw = new ResizeObserver((() => {
            dw(ww.clientWidth)
          }));
        return Pw.observe(ww), () => {
          Pw.disconnect()
        }
      }), []);
      const fw = (0, Fw.useMemo)((() => 0 === lw ? null : function(ww, Pw, Uw) {
          const Fw = Math.max(1, Math.min(Uw, Math.floor(Pw.durationMs / hw))),
            Dw = Pw.durationMs / Fw,
            uw = new Array(Fw).fill(0);
          for (const jw of ww) Pw.contains(jw.atMs) && uw[Math.min(Fw - 1, Math.floor(Pw.toPosition(jw.atMs) / Dw))]++;
          return {
            bucketMs: Dw,
            fps: uw.map((ww => 0 === ww ? null : 1e3 * ww / Dw))
          }
        }(Uw, ew, Math.round(lw))), [Uw, ew, lw]),
        Bw = Pw.lowFps,
        zw = (0, Fw.useMemo)((() => null === fw ? null : (ww, Pw, Uw, Fw) => {
          ! function(ww, Pw, Uw, Fw, Dw, uw) {
            ww.clearRect(0, 0, Uw, Fw);
            const jw = Uw / Pw.fps.length;
            Pw.fps.forEach(((Pw, Uw) => {
              if (null === Pw) return;
              const pw = Math.max(1, Math.min(Pw, Ew) / Ew * Fw);
              ww.fillStyle = Pw < Dw ? uw.lowFps : uw.fps, ww.fillRect(Uw * jw, Fw - pw, Math.max(1, jw), pw)
            }))
          }(ww, fw, Pw, Uw, Bw, {
            fps: nw(Fw, "--brv-fps"),
            lowFps: nw(Fw, "--brv-low-fps")
          })
        }), [fw, Bw]),
        Yw = (0, Fw.useMemo)((() => {
          if (0 === lw || !Dw.inputRecorded) return null;
          const ww = function(ww, Pw, Uw) {
            const Fw = Math.max(1, Pw.durationMs) / Uw,
              Dw = new Array(Uw).fill(0),
              uw = new Array(Uw).fill(0);
            for (const jw of ww) {
              if (!jw.down || !Pw.contains(jw.atMs)) continue;
              const ww = Math.min(Uw - 1, Math.floor(Pw.toPosition(jw.atMs) / Fw));
              Dw[ww]++, ow(jw) && uw[ww]++
            }
            return {
              presses: Dw,
              unbound: uw
            }
          }(Dw.keys, ew, Math.max(1, Math.round(lw)));
          return (Pw, Uw, Fw, Dw) => {
            ! function(ww, Pw, Uw, Fw, Dw) {
              ww.clearRect(0, 0, Uw, Fw);
              const uw = Uw / Pw.presses.length;
              Pw.presses.forEach(((Uw, jw) => {
                if (0 === Uw) return;
                const pw = Pw.unbound[jw] > 0;
                ww.globalAlpha = pw ? 1 : Math.min(1, .35 + .15 * Uw), ww.fillStyle = pw ? Dw.unbound : Dw.presses, ww.fillRect(jw * uw, 0, Math.max(pw ? 2 : 1, uw), Fw)
              })), ww.globalAlpha = 1
            }(Pw, ww, Uw, Fw, {
              presses: nw(Dw, "--brv-key-press"),
              unbound: nw(Dw, "--brv-key-unbound")
            })
          }
        }), [Dw, ew, lw]),
        Sw = (0, Fw.useMemo)((() => function(ww) {
          const Pw = [];
          for (const Fw of ww) {
            var Uw;
            if (!ow(Fw)) continue;
            let ww = Pw.at(-1);
            (void 0 === ww || Fw.atMs - ww.endMs > pw) && (ww = {
              startMs: Fw.atMs,
              endMs: Fw.atMs,
              counts: new Map
            }, Pw.push(ww)), ww.endMs = Fw.atMs, ww.counts.set(Fw.code, (null !== (Uw = ww.counts.get(Fw.code)) && void 0 !== Uw ? Uw : 0) + 1)
          }
          return Pw.map((ww => {
            let {
              startMs: Pw,
              endMs: Uw,
              counts: Fw
            } = ww;
            return {
              startMs: Pw,
              endMs: Uw,
              keys: [...Fw].sort(tw)
            }
          }))
        }(Dw.keys.filter((ww => ew.contains(ww.atMs))))), [Dw.keys, ew]),
        iw = ww => ew.toPosition(ww) / mw * 100,
        kw = ww => iw(ww) / 100 * lw,
        xw = ww => {
          const Pw = Aw.current.getBoundingClientRect();
          return {
            px: ww - Pw.left,
            positionMs: Math.max(0, Math.min(Pw.width, ww - Pw.left)) / Pw.width * mw
          }
        },
        Gw = null === Hw || 0 === lw ? null : {
          px: Hw,
          positionMs: Math.max(0, Math.min(lw, Hw)) / lw * mw
        },
        vw = null === Gw || null === fw ? null : function(ww, Pw) {
          const Uw = Math.max(0, Math.min(ww.fps.length - 1, Math.floor(Pw / ww.bucketMs))),
            Fw = ww.fps[Uw];
          return null === Fw ? null : Math.round(Fw)
        }(fw, Gw.positionMs),
        Cw = null !== Gw && Lw.some((ww => Gw.px >= kw(ww.startMs) && Gw.px < kw(ww.endMs))),
        yw = null === Gw ? void 0 : uw.find((ww => {
          var Pw;
          return Gw.px >= kw(ww.atMs) - gw && Gw.px <= kw(null !== (Pw = ww.endMs) && void 0 !== Pw ? Pw : ww.atMs) + gw
        })),
        Rw = null === Gw ? void 0 : Sw.find((ww => Gw.px >= kw(ww.startMs) - gw && Gw.px <= kw(ww.endMs) + gw));
      return (0, Zw.jsxs)("div", {
        ref: Aw,
        className: Dw.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: ww => {
          ww.currentTarget.setPointerCapture(ww.pointerId);
          const Pw = xw(ww.clientX);
          qw(Pw.px), Mw.current = Pw.positionMs
        },
        onPointerMove: ww => {
          const Pw = xw(ww.clientX);
          qw(Pw.px), null !== Mw.current && (Mw.current = Pw.positionMs)
        },
        onPointerUp: ww => {
          null !== Mw.current && (Pw.seekToPosition(xw(ww.clientX).positionMs), Mw.current = null)
        },
        onPointerCancel: () => {
          Mw.current = null, qw(null)
        },
        onPointerLeave: () => {
          qw(null)
        },
        children: [(0, Zw.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, Zw.jsx)(aw, {
            draw: zw,
            className: "brv-seekbar-canvas"
          }), jw.map((ww => {
            const Pw = iw(ww.startMs);
            return (0, Zw.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${Pw}%`,
                width: iw(ww.endMs) - Pw + "%"
              }
            }, ww.startMs)
          })), Lw.map((ww => {
            const Pw = iw(ww.startMs);
            return (0, Zw.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${Pw}%`,
                width: iw(ww.endMs) - Pw + "%"
              }
            }, ww.startMs)
          })), (0, Zw.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== Gw && (0, Zw.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: Gw.px
            }
          })]
        }), Dw.inputRecorded && (0, Zw.jsx)(aw, {
          draw: Yw,
          className: "brv-seekbar-input"
        }), (0, Zw.jsx)("div", {
          className: "brv-seekbar-markers",
          children: uw.map(((ww, Pw) => {
            var Uw;
            const Fw = iw(ww.atMs),
              Dw = void 0 !== ww.endMs;
            return (0, Zw.jsx)("div", {
              className: `brv-marker brv-marker-${ww.kind}${Dw?" brv-marker-range":""}`,
              style: {
                left: `${Fw}%`,
                width: Dw ? iw(null !== (Uw = ww.endMs) && void 0 !== Uw ? Uw : ww.atMs) - Fw + "%" : void 0
              }
            }, Pw)
          }))
        }), (0, Zw.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== Gw && (0, Zw.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: Gw.px
          },
          children: [Ww(Gw.positionMs), null !== vw && ` \xb7 ${Kw.fps(vw)}`, void 0 !== yw && ` \xb7 ${sw(yw,Kw)}`, Cw && ` \xb7 ${Kw.videoGap}`, void 0 !== Rw && ` \xb7 ${Kw.unboundKeys((Ow=Rw.keys,Ow.map((ww=>{let[Pw,Uw]=ww;return Uw>1?`${Qw(Pw)} \xd7${Uw}`:Qw(Pw)})).join(", ")))}`]
        })]
      });
      var Ow
    }
    var lw = Uw(7253),
      dw = Uw(1527),
      Hw = Uw(7023),
      qw = Uw(1951),
      Mw = Uw(1943),
      mw = Uw(1853),
      fw = Uw(9453),
      Bw = Uw(8041),
      zw = Uw(8033);
    const Yw = [.5, 1, 2, 4, 8, 16];
    var Sw = Uw(43596);

    function iw(ww) {
      const Pw = ww.filter((ww => ww.endMs > ww.startMs)).sort(((ww, Pw) => ww.startMs - Pw.startMs)),
        Uw = [];
      for (const Fw of Pw) {
        const ww = Uw.at(-1);
        void 0 !== ww && Fw.startMs <= ww.endMs ? ww.endMs = Math.max(ww.endMs, Fw.endMs) : Uw.push({
          ...Fw
        })
      }
      return Uw
    }
    class kw {
      constructor(ww) {
        this.Le = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.Le = iw(ww), this.positionStarts = [];
        let Pw = 0;
        for (const Uw of this.Le) this.positionStarts.push(Pw), Pw += Uw.endMs - Uw.startMs;
        this.durationMs = Pw
      }
      get startMs() {
        var ww, Pw;
        return null !== (ww = null === (Pw = this.Le[0]) || void 0 === Pw ? void 0 : Pw.startMs) && void 0 !== ww ? ww : 0
      }
      get endMs() {
        var ww, Pw;
        return null !== (ww = null === (Pw = this.Le.at(-1)) || void 0 === Pw ? void 0 : Pw.endMs) && void 0 !== ww ? ww : 0
      }
      toPosition(ww) {
        for (let Pw = 0; Pw < this.Le.length; Pw++) {
          const Uw = this.Le[Pw];
          if (ww < Uw.endMs) return this.positionStarts[Pw] + Math.max(0, ww - Uw.startMs)
        }
        return this.durationMs
      }
      toTime(ww) {
        const Pw = Math.max(0, Math.min(this.durationMs, ww));
        for (let Uw = this.Le.length - 1; Uw >= 0; Uw--)
          if (Pw >= this.positionStarts[Uw]) return this.Le[Uw].startMs + (Pw - this.positionStarts[Uw]);
        return this.startMs
      }
      contains(ww) {
        return this.Le.some((Pw => ww >= Pw.startMs && ww < Pw.endMs))
      }
      nextPlayableTime(ww) {
        for (const Pw of this.Le) {
          if (ww < Pw.startMs) return Pw.startMs;
          if (ww < Pw.endMs) return ww
        }
        return null
      }
    }

    function xw(ww) {
      return [...ww].sort(((ww, Pw) => ww.startMs - Pw.startMs))
    }

    function Gw(ww, Pw) {
      let Uw = 1 / 0,
        Fw = -1 / 0;
      const Dw = ww => {
        Uw = Math.min(Uw, ww), Fw = Math.max(Fw, ww)
      };
      for (const uw of [...ww.videoSegments, ...ww.telemetryChunks]) Dw(uw.startMs), Dw(uw.endMs);
      for (const uw of ww.domEvents) Dw(Pw.toEpoch(uw.timestamp));
      return Uw < Fw ? {
        startMs: Uw,
        endMs: Fw
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class vw {
      constructor(ww, Pw) {
        this.wallNowMs = Pw, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = ww, this.anchorWallMs = Pw()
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
      timeAtWall(ww) {
        return this.playingState ? this.anchorTimeMs + (ww - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(ww) {
        this.anchorTimeMs = ww, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(ww) {
        this.reanchor(), this.speedState = ww
      }
      reanchor() {
        const ww = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(ww), this.anchorWallMs = ww
      }
    }
    const Cw = "bloxd-clock";
    class yw {
      constructor(ww) {
        this.samples = void 0, this.samples = [];
        for (const Uw of ww) {
          var Pw;
          const ww = Uw.data;
          Uw.type === Sw.d.Custom && (null === ww || void 0 === ww ? void 0 : ww.tag) === Cw && "number" === typeof(null === (Pw = ww.payload) || void 0 === Pw ? void 0 : Pw.epochMs) && this.samples.push({
            domMs: Uw.timestamp,
            offsetMs: ww.payload.epochMs - Uw.timestamp
          })
        }
        this.samples.sort(((ww, Pw) => ww.domMs - Pw.domMs))
      }
      toEpoch(ww) {
        return ww + this.offsetAtDom(ww)
      }
      toDom(ww) {
        return ww - this.offsetAtDom(ww)
      }
      offsetAtDom(ww) {
        var Pw, Uw;
        let Fw = 0,
          Dw = this.samples.length - 1;
        for (; Fw < Dw;) {
          const Pw = Math.ceil((Fw + Dw) / 2);
          this.samples[Pw].domMs <= ww ? Fw = Pw : Dw = Pw - 1
        }
        return null !== (Pw = null === (Uw = this.samples[Fw]) || void 0 === Uw ? void 0 : Uw.offsetMs) && void 0 !== Pw ? Pw : 0
      }
    }
    const Rw = new Set([Sw.g.MouseMove, Sw.g.MouseInteraction, Sw.g.Scroll, Sw.g.Input, Sw.g.TouchMove, Sw.g.Drag]),
      Ow = "bloxd-active",
      Tw = "player_death",
      Jw = "error",
      Vw = {
        $exception: "error",
        [Jw]: "error",
        death: "death",
        [Tw]: "death"
      };

    function rw(ww, Pw, Uw) {
      return function(ww, Pw) {
        const Uw = [];
        for (const Fw of ww) {
          let ww = Fw.startMs;
          for (const Dw of Pw) Dw.endMs <= ww || Dw.startMs >= Fw.endMs || (Dw.startMs > ww && Uw.push({
            startMs: ww,
            endMs: Dw.startMs
          }), ww = Math.max(ww, Dw.endMs));
          ww < Fw.endMs && Uw.push({
            startMs: ww,
            endMs: Fw.endMs
          })
        }
        return Uw
      }(function(ww) {
        const Pw = [];
        for (const Uw of ww) {
          const ww = Pw.at(-1);
          void 0 !== ww && Uw.atMs - ww.endMs <= 5e3 ? ww.endMs = Uw.atMs : Pw.push({
            startMs: Uw.atMs,
            endMs: Uw.atMs
          })
        }
        return Pw
      }(ww), iw([...Pw, ...Uw])).filter((ww => ww.endMs - ww.startMs >= 1e3))
    }

    function Iw(ww) {
      var Pw, Uw, Fw;
      return ww.type === Sw.d.IncrementalSnapshot ? Rw.has(null !== (Uw = null === (Fw = ww.data) || void 0 === Fw ? void 0 : Fw.source) && void 0 !== Uw ? Uw : -1) : ww.type === Sw.d.Custom && (null === (Pw = ww.data) || void 0 === Pw ? void 0 : Pw.tag) === Ow
    }
    const Xw = {
        [Sw.j.MouseDown]: "mouse",
        [Sw.j.TouchStart]: "touch"
      },
      Nw = {
        [Sw.j.MouseUp]: "mouse",
        [Sw.j.TouchEnd]: "touch",
        [Sw.j.TouchCancel]: "touch"
      };

    function bw(ww) {
      var Pw, Uw;
      const Fw = ww.data;
      if (ww.type !== Sw.d.IncrementalSnapshot || (null === Fw || void 0 === Fw ? void 0 : Fw.source) !== Sw.g.MouseInteraction) return null;
      const Dw = Xw[null !== (Pw = Fw.type) && void 0 !== Pw ? Pw : -1],
        uw = null !== Dw && void 0 !== Dw ? Dw : Nw[null !== (Uw = Fw.type) && void 0 !== Uw ? Uw : -1];
      return void 0 === uw ? null : {
        kind: 1 === Fw.pointerType ? "touch" : uw,
        change: void 0 === Dw ? -1 : 1
      }
    }

    function wP(ww) {
      var Pw;
      return ww.type === Sw.d.IncrementalSnapshot && (null === (Pw = ww.data) || void 0 === Pw ? void 0 : Pw.source) === Sw.g.Scroll
    }

    function PP(ww, Pw, Uw) {
      const Fw = [],
        Dw = {},
        uw = (ww, Pw) => {
          const Uw = Dw[ww];
          void 0 !== Uw && (Fw.push({
            startMs: Uw.sinceMs,
            endMs: Math.min(Pw, Uw.sinceMs + 6e4)
          }), delete Dw[ww])
        };
      let jw = 0;
      const pw = ww => {
        for (; jw < Uw.length && Uw[jw].startMs <= ww; jw++) uw("mouse", Uw[jw].startMs), uw("touch", Uw[jw].startMs)
      };
      for (const ow of ww) {
        const ww = Pw.toEpoch(ow.timestamp);
        pw(ww);
        for (const Pw of ["mouse", "touch"]) void 0 !== Dw[Pw] && ww - Dw[Pw].sinceMs > 6e4 && uw(Pw, ww);
        if (wP(ow)) uw("touch", ww);
        else {
          const Pw = bw(ow),
            Uw = null === Pw ? void 0 : Dw[Pw.kind];
          1 === (null === Pw || void 0 === Pw ? void 0 : Pw.change) && void 0 === Uw ? Dw[Pw.kind] = {
            count: 1,
            sinceMs: ww
          } : null !== Pw && void 0 !== Uw && (Uw.count += Pw.change, 0 === Uw.count && uw(Pw.kind, ww))
        }
        Iw(ow) && Fw.push({
          startMs: ww,
          endMs: ww
        })
      }
      return pw(1 / 0), uw("mouse", 1 / 0), uw("touch", 1 / 0), Fw.sort(((ww, Pw) => ww.startMs - Pw.startMs))
    }

    function UP(ww, Pw) {
      const Uw = [];
      for (const jw of ww)
        if (jw.type === Sw.d.Custom) {
          var Fw;
          const ww = null === (Fw = jw.data) || void 0 === Fw ? void 0 : Fw.tag,
            Dw = void 0 === ww ? void 0 : Vw[ww];
          void 0 !== Dw && Uw.push({
            kind: Dw,
            atMs: Pw.toEpoch(jw.timestamp)
          })
        } else if (jw.type === Sw.d.Plugin) {
        var Dw, uw;
        const ww = jw.data;
        "rrweb/console@1" !== (null === ww || void 0 === ww ? void 0 : ww.plugin) || "error" !== (null === (Dw = ww.payload) || void 0 === Dw ? void 0 : Dw.level) && "assert" !== (null === (uw = ww.payload) || void 0 === uw ? void 0 : uw.level) || Uw.push({
          kind: "error",
          atMs: Pw.toEpoch(jw.timestamp)
        })
      }
      return Uw
    }
    const FP = 3e6;
    class DP {
      constructor(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FP;
        this.fetchUrls = ww, this.onUrls = Pw, this.wallNowMs = Uw, this.refreshableAfterMs = Fw, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = Uw()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const ww = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        ww > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), ww) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(ww) {
        this.inFlight = !0;
        const Pw = this.wallNowMs();
        this.lastRefreshWallMs = Pw;
        let Uw = !1;
        ww().then((ww => {
          this.destroyed || (this.urlsFetchedAtWallMs = Pw, this.onUrls(ww))
        })).catch((ww => {
          console.error("Failed to refresh the replay's URLs.", ww), Uw = !0
        })).finally((() => {
          this.inFlight = !1, Uw && this.request()
        }))
      }
    }
    class uP {
      constructor(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FP;
        this.source = ww, this.description = Pw, this.wallNowMs = Uw, this.refreshableAfterMs = Fw, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(ww) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const Pw = this.wallNowMs();
        for (const Uw of ww) this.entries.set(Uw.sequence, {
          urls: Uw,
          fetchedAtWallMs: Pw
        })
      }
      get(ww) {
        const Pw = this.getFresh(ww);
        return null !== Pw ? Pw : null === this.source || this.unavailable.has(ww) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(ww) {
        return null === this.getFresh(ww) && !this.unavailable.has(ww)
      }
      request(ww) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const Pw = ww.filter((ww => this.needs(ww)));
        Pw.length > 0 && this.fetch(this.source, Pw.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(ww) {
        const Pw = this.entries.get(ww);
        return void 0 === Pw ? null : null === this.source || this.wallNowMs() - Pw.fetchedAtWallMs < this.refreshableAfterMs ? Pw.urls : null
      }
      fetch(ww, Pw) {
        this.inFlight = !0;
        const Uw = this.wallNowMs();
        ww.load(Pw).then((ww => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const Fw = new Set;
          for (const Pw of ww) this.entries.set(Pw.sequence, {
            urls: Pw,
            fetchedAtWallMs: Uw
          }), Fw.add(Pw.sequence);
          for (const Uw of Pw) Fw.has(Uw) || (console.warn(`Replay sequence ${Uw} has no ${this.description}.`), this.unavailable.add(Uw))
        })).catch((ww => {
          console.error(`Failed to fetch the replay's ${this.description}.`, ww), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class jP {
      constructor(ww, Pw, Uw, Fw) {
        let Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          uw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          jw = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : FP;
        this.load = Pw, this.onLoaded = Uw, this.onFailed = Fw, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = pP([]), this.hidden = [], this.destroyed = !1, this.chunks = [...ww].sort(((ww, Pw) => ww.startMs - Pw.startMs)).map((ww => ({
          chunk: ww,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new uP(Dw, "telemetry URLs", uw, jw), this.urls.reset(KP(ww))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((ww => "loaded" === ww.status)).length
      }
      update(ww, Pw, Uw) {
        if (null === this.load || this.destroyed) return;
        const Fw = Pw.toPosition(ww),
          Dw = Pw.toTime(Fw - 1e4),
          uw = Pw.toTime(Fw + 6e4 * Math.max(1, Uw)),
          jw = Pw.toTime(Fw + 12e4 * Math.max(1, Uw)),
          pw = this.chunks.filter((ww => "idle" === ww.status && ww.chunk.endMs >= Dw && ww.chunk.startMs <= jw)).sort(((Pw, Uw) => tP(ww, Pw.chunk) - tP(ww, Uw.chunk)));
        this.urls.request(pw.flatMap((ww => {
          var Pw;
          let {
            chunk: Uw
          } = ww;
          return null !== (Pw = Uw.sequence) && void 0 !== Pw ? Pw : []
        })));
        for (const ow of pw) {
          if (this.loading >= 3) return;
          const ww = ow.chunk.startMs <= uw ? this.getUrl(ow.chunk) : null;
          null !== ww && this.startLoad(ow, ww, this.load)
        }
      }
      replaceUrls(ww) {
        this.urls.reset(KP(ww));
        for (const Pw of this.chunks) {
          const Uw = ww.find((ww => ww.startMs === Pw.chunk.startMs && ww.endMs === Pw.chunk.endMs));
          void 0 !== Uw && (Pw.chunk = Uw, "failed" === Pw.status && (Pw.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(ww) {
        var Pw;
        if (void 0 === ww.sequence) return null !== (Pw = ww.url) && void 0 !== Pw ? Pw : null;
        const Uw = this.urls.get(ww.sequence);
        return "string" === typeof Uw ? null : Uw.url
      }
      startLoad(ww, Pw, Uw) {
        ww.status = "loading", ww.attempts++, this.loading++, Uw(Pw).then((Pw => {
          this.destroyed || (ww.status = "loaded", ww.telemetry = Pw, this.merge(), this.onLoaded())
        })).catch((Pw => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${ww.chunk.startMs}-${ww.chunk.endMs}.`, Pw), ww.status = ww.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const ww = function(ww) {
          const Pw = [];
          let Uw = !1;
          for (const Fw of ww) {
            const ww = Pw.at(-1);
            if (null === Fw.telemetry) {
              Uw = !1;
              continue
            }
            const Dw = oP(Fw.telemetry, Fw.chunk);
            void 0 !== ww && Uw && Fw.chunk.startMs <= ww.endMs + 1e3 ? (ww.telemetry.push(Dw), ww.endMs = Fw.chunk.endMs) : (Pw.push({
              telemetry: [Dw],
              endMs: Fw.chunk.endMs
            }), Uw = !0)
          }
          return Pw.map((ww => ({
            telemetry: LP(pP(ww.telemetry), ww.endMs),
            endMs: ww.endMs
          })))
        }(this.chunks);
        this.merged = pP(ww.map((ww => ww.telemetry))), this.hidden = ww.flatMap((ww => function(ww, Pw) {
          const Uw = [];
          let Fw = null;
          for (const {
              atMs: Dw,
              event: uw
            }
            of ww.events) "hidden" === uw && null === Fw ? Fw = Dw : "visible" === uw && null !== Fw && (Uw.push({
            startMs: Fw,
            endMs: Dw
          }), Fw = null);
          return null !== Fw && Uw.push({
            startMs: Fw,
            endMs: Pw
          }), iw(Uw)
        }(ww.telemetry, ww.endMs)))
      }
    }

    function pP(ww) {
      return {
        inputRecorded: ww.some((ww => ww.keys.length > 0)),
        frames: ww.flatMap((ww => ww.frames)),
        states: ww.flatMap((ww => ww.states)),
        events: ww.flatMap((ww => ww.events)),
        actions: ww.flatMap((ww => ww.actions)),
        keys: ww.flatMap((ww => ww.keys))
      }
    }

    function oP(ww, Pw) {
      const {
        actions: Uw
      } = ww;
      return !ww.inputRecorded || Uw.length > 0 && Uw[0].atMs <= Pw.startMs + 1 ? ww : {
        ...ww,
        actions: [{
          atMs: Pw.startMs,
          bits: 0
        }, ...Uw]
      }
    }

    function LP(ww, Pw) {
      const Uw = ww.actions.at(-1);
      return void 0 === Uw || 0 === Uw.bits ? ww : {
        ...ww,
        actions: [...ww.actions, {
          atMs: Pw,
          bits: 0
        }]
      }
    }

    function KP(ww) {
      return ww.flatMap((ww => {
        let {
          sequence: Pw,
          url: Uw
        } = ww;
        return void 0 === Pw || void 0 === Uw ? [] : [{
          sequence: Pw,
          url: Uw
        }]
      }))
    }

    function tP(ww, Pw) {
      return ww < Pw.startMs ? Pw.startMs - ww : ww > Pw.endMs ? 2 * (ww - Pw.endMs) : 0
    }
    class eP {
      constructor(ww, Pw, Uw, Fw) {
        this.data = ww, this.domClock = Pw, this.timeline = Uw, this.options = Fw, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new jP(ww.telemetryChunks, Fw.loadTelemetryChunk, (() => {
          this.rebuild()
        }), Fw.onTelemetryFailed, Fw.telemetryUrls), this.rebuild()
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
      update(ww, Pw) {
        this.telemetry.update(ww, this.timeline, Pw)
      }
      replaceTelemetryUrls(ww) {
        this.telemetry.replaceUrls(ww)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(ww) {
        return this.telemetry.hiddenRanges.some(QP(ww))
      }
      isVideoGapAt(ww) {
        return this.videoGapRanges.some(QP(ww))
      }
      rebuild() {
        const ww = this.telemetry.telemetry,
          Pw = this.telemetry.hiddenRanges;
        var Uw, Fw;
        this.videoGapRanges = rw(ww.frames, this.data.videoSegments, Pw), null !== this.activity && (Uw = this.activity.hidden, Fw = Pw, Uw.length === Fw.length && Uw.every(((ww, Pw) => ww.startMs === Fw[Pw].startMs && ww.endMs === Fw[Pw].endMs))) || (this.activity = {
          hidden: Pw,
          Le: PP(this.data.domEvents, this.domClock, Pw)
        }), this.inactiveRangeList = function(ww, Pw, Uw, Fw) {
          const Dw = [...Pw];
          if (ww.length > 0) {
            let Pw = Uw.startMs;
            for (const uw of [...ww, {
                startMs: Uw.endMs,
                endMs: Uw.endMs
              }]) {
              const ww = uw.startMs - 1e3;
              ww - Pw >= Fw && Dw.push({
                startMs: Pw,
                endMs: ww
              }), Pw = Math.max(Pw, uw.endMs)
            }
          }
          return iw(Dw).filter((ww => ww.endMs - ww.startMs >= Fw))
        }(this.activity.Le, Pw, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(ww) {
          const {
            timeline: Pw
          } = ww;
          return [...UP(ww.domEvents, ww.domClock), ...ww.telemetry.events.filter((ww => {
            let {
              event: Pw
            } = ww;
            return "contextLost" === Pw
          })).map((ww => {
            let {
              atMs: Pw
            } = ww;
            return {
              kind: "graphicsCrash",
              atMs: Pw
            }
          })), ...ww.hidden.map((ww => ({
            kind: "hidden",
            atMs: ww.startMs,
            endMs: ww.endMs
          }))), ...ww.extraMarkers].filter((ww => ww.atMs >= Pw.startMs && ww.atMs <= Pw.endMs && (Pw.contains(ww.atMs) || Pw.contains(ww.atMs - 1)))).sort(((ww, Pw) => ww.atMs - Pw.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: ww,
          extraMarkers: this.data.markers,
          hidden: Pw,
          timeline: this.timeline
        })
      }
    }

    function QP(ww) {
      return Pw => ww >= Pw.startMs && ww < Pw.endMs
    }
    class hP {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (ww, Pw, Uw) => {
            let {
              replayer: Fw
            } = Uw;
            this.record(ww), Pw && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(Fw)
            })))
          }
        }
      }
      settle(ww) {
        const Pw = ww.iframe.contentDocument;
        if (null === Pw || void 0 === Pw || !Pw.documentElement.classList.contains("rrweb-paused")) return;
        const Uw = ww.getMetaData().startTime + ww.getCurrentTime();
        ! function(ww, Pw, Uw, Fw) {
          for (const Dw of ww) {
            const ww = Dw.effect,
              uw = Uw.get(Pw.getId(ww.target)),
              jw = void 0 === uw ? 1 / 0 : Fw - uw,
              pw = Math.min(Math.max(jw, Number(Dw.currentTime)), Number(ww.getComputedTiming().endTime));
            Number.isFinite(pw) && (Dw.currentTime = pw)
          }
        }(Pw.getAnimations(), ww.getMirror(), this.addedAt, Uw)
      }
      record(ww) {
        if (ww.type === Sw.d.FullSnapshot) this.addedAt.clear();
        else if (ww.type === Sw.d.IncrementalSnapshot && ww.data.source === Sw.g.Mutation) {
          for (const {
              id: Pw
            }
            of ww.data.removes) this.addedAt.delete(Pw);
          for (const {
              node: Pw
            }
            of ww.data.adds) this.addedAt.set(Pw.id, ww.timestamp)
        }
      }
    }
    const EP = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      ZP = new Set(["srcset", "imagesrcset"]),
      gP = new Set(["to", "from", "by", "values"]),
      WP = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      nP = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      sP = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      aP = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      AP = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      lP = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      dP = /^data:image\/(?!svg)/i,
      HP = "about:invalid";

    function qP(ww, Pw) {
      let {
        hosts: Uw
      } = Pw, Fw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Dw = ww.trim();
      if (/[\\\u0000-\u001f]/.test(Dw)) return !1;
      if (!lP.test(Dw)) return !0;
      let uw;
      try {
        uw = new URL(Dw.startsWith("//") ? `https:${Dw}` : Dw)
      } catch {
        return !1
      }
      return "data:" === uw.protocol ? Fw ? "text/css" !== Dw.slice(5).split(/[,;]/)[0].trim().toLowerCase() : dP.test(Dw) : "blob:" === uw.protocol || ("http:" === uw.protocol || "https:" === uw.protocol) && Uw.some((ww => uw.hostname === ww || uw.hostname.endsWith(`.${ww}`)))
    }

    function MP(ww, Pw) {
      return ww.replace(nP, (function(ww) {
        for (var Uw = arguments.length, Fw = new Array(Uw > 1 ? Uw - 1 : 0), Dw = 1; Dw < Uw; Dw++) Fw[Dw - 1] = arguments[Dw];
        if (qP(Fw.slice(0, 7).find((ww => "string" === typeof ww)), Pw, !0)) return ww;
        const uw = ww.slice(0, 4).toLowerCase();
        return "url(" === uw ? `url("${HP}")` : "@imp" === uw ? `@import "${HP}"` : `"${HP}"`
      }))
    }

    function mP(ww) {
      return AP.test(ww.replace(nP, '""'))
    }

    function fP(ww) {
      let Pw = "between";
      for (let Uw = 0; Uw < ww.length; Uw++) {
        const Fw = ww[Uw];
        if ("/" === Fw && "*" === ww[Uw + 1]) {
          if (Uw = ww.indexOf("*/", Uw + 2), -1 === Uw) return "open";
          Uw++, Pw = "between"
        } else if ('"' === Fw || "'" === Fw) {
          for (Uw++; Uw < ww.length && ww[Uw] !== Fw && !/[\n\r\f]/.test(ww[Uw]); Uw++) "\\" === ww[Uw] && Uw++;
          if (Uw >= ww.length) return "open";
          Pw = "token"
        } else "\\" === Fw ? (Uw++, Pw = "token") : ";" === Fw || "{" === Fw || "}" === Fw ? Pw = "between" : /\s/.test(Fw) || (Pw = "token")
      }
      return Pw
    }

    function BP(ww, Pw) {
      const Uw = MP(ww, Pw);
      if (mP(Uw) || "open" === fP(Uw)) return "";
      if (!Uw.includes("\\")) return Uw;
      const Fw = function(ww) {
        return ww.replace(aP, ((ww, Pw, Uw) => void 0 !== Pw ? String.fromCodePoint(Math.min(parseInt(Pw, 16), 1114111)) : null !== Uw && void 0 !== Uw ? Uw : ""))
      }(Uw);
      return MP(Fw, Pw) !== Fw || mP(Fw) ? "" : Uw
    }

    function zP(ww, Pw) {
      const Uw = sP.test(ww) ? BP(ww, Pw) : ww;
      return Uw.split("/* rr_split */").every((ww => "between" === fP(ww))) ? Uw : ""
    }

    function YP(ww, Pw, Uw) {
      if ("string" === typeof Pw) {
        const Fw = ww.toLowerCase();
        if (WP.has(Fw)) return null;
        if (ZP.has(Fw)) return function(ww, Pw) {
          return ww.split(",").every((ww => {
            const Uw = ww.trim().split(/\s+/)[0];
            return void 0 === Uw || "" === Uw || qP(Uw, Pw)
          }))
        }(Pw, Uw) ? Pw : null;
        if (gP.has(Fw)) {
          return Pw.split(";").every((ww => qP(ww, Uw))) ? YP("", Pw, Uw) : null
        }
        return EP.has(Fw) ? qP(Pw, Uw) ? Pw : null : "_csstext" === Fw ? zP(Pw, Uw) : sP.test(Pw) ? BP(Pw, Uw) : Pw
      }
      if (Array.isArray(Pw)) return Pw.map((ww => YP("", ww, Uw)));
      if (null !== Pw && "object" === typeof Pw) {
        const Fw = "style" === ww.toLowerCase(),
          Dw = {};
        for (const [ww, jw] of Object.entries(Pw)) Dw[ww] = YP(Fw ? "" : ww, jw, Uw);
        const {
          id: uw
        } = Dw;
        if ("number" === typeof uw && Uw.styleTextIds.has(uw))
          for (const ww of ["textContent", "value"]) {
            const Pw = Dw[ww];
            "string" === typeof Pw && (Dw[ww] = zP(Pw, Uw))
          }
        return Dw
      }
      return Pw
    }

    function SP(ww, Pw) {
      const Uw = (ww, Fw) => {
        if (null === ww || "object" !== typeof ww) return;
        const Dw = ww;
        if (Pw(Dw, Fw), Array.isArray(Dw.childNodes))
          for (const Pw of Dw.childNodes) Uw(Pw, Dw.id)
      };
      for (const Fw of ww) {
        const ww = Fw.data;
        if (Fw.type === Sw.d.FullSnapshot) Uw(null === ww || void 0 === ww ? void 0 : ww.node, null);
        else if (Fw.type === Sw.d.IncrementalSnapshot && Array.isArray(null === ww || void 0 === ww ? void 0 : ww.adds))
          for (const Pw of ww.adds) Uw(null === Pw || void 0 === Pw ? void 0 : Pw.node, null === Pw || void 0 === Pw ? void 0 : Pw.parentId)
      }
    }

    function iP(ww) {
      const Pw = new Set,
        Uw = [];
      SP(ww, ((ww, Fw) => {
        let {
          id: Dw,
          tagName: uw
        } = ww;
        "number" === typeof Dw && ("string" === typeof uw && "style" === uw.toLowerCase() && Pw.add(Dw), Uw.push({
          id: Dw,
          parentId: Fw
        }))
      }));
      const Fw = new Set;
      for (const {
          id: Dw,
          parentId: uw
        }
        of Uw) "number" === typeof uw && Pw.has(uw) && Fw.add(Dw);
      return Fw
    }
    const kP = {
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
      xP = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      GP = "(min-width: 0px)",
      vP = "(not (min-width: 0px))",
      CP = /@media\b[^{;]*/gi,
      yP = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      RP = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      OP = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function cP(ww) {
      const Pw = ww.attributes,
        Uw = null === Pw || void 0 === Pw ? void 0 : Pw.rel,
        Fw = null === Pw || void 0 === Pw ? void 0 : Pw.href;
      return "link" === ww.tagName && "string" === typeof Uw && Uw.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof Fw ? Fw : null
    }

    function TP(ww) {
      const Pw = new Map;
      SP(ww, (ww => {
        const Uw = cP(ww);
        null !== Uw && Pw.set(ww.id, Uw)
      }));
      const Uw = new Map;
      for (const Dw of ww) {
        const ww = Dw.data;
        if (Dw.type === Sw.d.IncrementalSnapshot && (null === ww || void 0 === ww ? void 0 : ww.source) === Sw.g.Mutation)
          for (const Dw of null !== (Fw = ww.attributes) && void 0 !== Fw ? Fw : []) {
            var Fw;
            const ww = Dw.attributes._cssText,
              uw = Pw.get(Dw.id);
            "string" !== typeof ww || void 0 === uw || Uw.has(uw) || Uw.set(uw, ww)
          }
      }
      return Uw
    }

    function JP(ww, Pw, Uw) {
      var Fw;
      if ("string" === typeof ww) {
        if (!Pw) return ww;
        const Fw = function(ww) {
          return ww.replace(RP, "$1-webkit-mask-clip: $3; $2")
        }(ww);
        return null === Uw.pointer ? Fw : function(ww, Pw) {
          return ww.replace(CP, (ww => ww.replace(yP, ((ww, Uw, Fw) => {
            const Dw = Uw.toLowerCase(),
              uw = kP[Pw][Dw];
            if (void 0 === Fw) return "none" === uw ? vP : GP;
            const jw = Fw.toLowerCase();
            return xP[Dw].includes(jw) ? jw === uw ? GP : vP : ww
          }))))
        }(Fw, Uw.pointer)
      }
      if (Array.isArray(ww)) {
        let Pw = !1;
        const Fw = ww.map((ww => {
          const Fw = JP(ww, !1, Uw);
          return Pw ||= Fw !== ww, Fw
        }));
        return Pw ? Fw : ww
      }
      if (null === ww || "object" !== typeof ww) return ww;
      const Dw = function(ww, Pw) {
          const Uw = ww.attributes,
            Fw = cP(ww),
            Dw = null !== Fw && void 0 === (null === Uw || void 0 === Uw ? void 0 : Uw._cssText) ? Pw.sheets.get(Fw) : void 0;
          return void 0 === Dw ? ww : {
            ...ww,
            attributes: {
              ...Uw,
              _cssText: Dw
            }
          }
        }(ww, Uw),
        {
          id: uw
        } = Dw,
        jw = "number" === typeof uw && Uw.styleTextIds.has(uw);
      let pw = null;
      for (const [ow, Lw] of Object.entries(Dw)) {
        const ww = JP(Lw, OP.has(ow) || jw && ("textContent" === ow || "value" === ow), Uw);
        ww !== Lw && (pw ??= {
          ...Dw
        }, pw[ow] = ww)
      }
      return null !== (Fw = pw) && void 0 !== Fw ? Fw : Dw
    }
    const VP = "brv-styles",
      rP = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      IP = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${rP.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class XP {
      static create(ww, Pw, Uw, Fw, Dw, uw, jw, pw) {
        if (!Pw.some((ww => ww.type === Sw.d.FullSnapshot))) return null;
        const ow = function(ww, Pw) {
          const Uw = {
            sheets: TP(ww),
            styleTextIds: iP(ww),
            pointer: Pw
          };
          return ww.map((ww => {
            if (ww.type !== Sw.d.FullSnapshot && ww.type !== Sw.d.IncrementalSnapshot) return ww;
            const Pw = JP(ww.data, !1, Uw);
            return Pw === ww.data ? ww : {
              ...ww,
              data: Pw
            }
          }))
        }(function(ww, Pw) {
          const Uw = {
            hosts: Pw,
            styleTextIds: iP(ww)
          };
          return ww.map((ww => ww.type === Sw.d.Meta ? ww : {
            ...ww,
            data: YP("data", ww.data, Uw)
          }))
        }(Pw, uw), Uw);
        return new XP(ww, ow, Fw, Dw, jw, pw)
      }
      constructor(ww, Pw, Uw, Fw, Dw, uw) {
        var jw, pw, ow, Lw;
        this.domClock = Uw, this.canvasSelectors = Fw, this.videoLayer = Dw, this.replayer = void 0, this.pausedAnimations = new hP, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (jw = null === (pw = Pw[0]) || void 0 === pw ? void 0 : pw.timestamp) && void 0 !== jw ? jw : 0, this.lastDomMs = null !== (ow = null === (Lw = Pw.at(-1)) || void 0 === Lw ? void 0 : Lw.timestamp) && void 0 !== ow ? ow : 0, this.replayer = new Sw.l(Pw, {
          root: ww,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: rP
        }), this.replayer.on("resize", (ww => {
          const {
            width: Pw,
            height: Uw
          } = ww;
          uw({
            width: Pw,
            height: Uw
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(ww, Pw) {
        const Uw = this.domOffsetAt(ww);
        Pw ? this.replayer.play(Uw) : this.replayer.pause(Uw), this.lastDomCheckMs = performance.now()
      }
      update(ww, Pw, Uw) {
        Uw - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = Uw, this.placeVideoOverCanvas()), Pw && Uw - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = Uw, this.checkDrift(ww))
      }
      setSpeed(ww) {
        this.replayer.setConfig({
          speed: ww
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(ww) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(ww)) - this.firstDomMs)
      }
      checkDrift(ww) {
        const Pw = this.domOffsetAt(ww);
        Pw >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - Pw) > 400 && this.replayer.play(Pw)
      }
      placeVideoOverCanvas() {
        const ww = this.replayer.iframe.contentDocument,
          Pw = null === ww ? null : function(ww, Pw) {
            for (const Uw of Pw) {
              const Pw = ww.querySelector(Uw);
              if (null !== Pw) return Pw
            }
            return null
          }(ww, this.canvasSelectors),
          Uw = this.videoLayer.element;
        null !== Pw ? (Uw.previousSibling !== Pw && Pw.after(Uw), Uw.style.display = "", Uw.style.left = `${Pw.offsetLeft}px`, Uw.style.top = `${Pw.offsetTop}px`, Uw.style.width = `${Pw.offsetWidth}px`, Uw.style.height = `${Pw.offsetHeight}px`) : Uw.style.display = "none"
      }
    }
    const NP = {
      width: 1280,
      height: 720
    };
    class bP {
      constructor(ww, Pw) {
        this.root = ww, this.onViewportChanged = Pw, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", ww.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(ww)
      }
      setViewport(ww) {
        var Pw;
        null === ww || ww.width <= 0 || ww.height <= 0 || ww.width === (null === (Pw = this.viewport) || void 0 === Pw ? void 0 : Pw.width) && ww.height === this.viewport.height || (this.viewport = ww, this.element.style.width = `${ww.width}px`, this.element.style.height = `${ww.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var ww;
        const Pw = null !== (ww = this.viewport) && void 0 !== ww ? ww : NP,
          Uw = this.root.getBoundingClientRect(),
          Fw = Math.min(Uw.width / Pw.width, Uw.height / Pw.height),
          Dw = (Uw.width - Pw.width * Fw) / 2,
          uw = (Uw.height - Pw.height * Fw) / 2;
        this.element.style.transform = `translate(${Dw}px, ${uw}px) scale(${Fw})`
      }
    }
    class wU {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FP;
        this.urls = void 0, this.urls = new uP(ww, "video URLs", Pw, Uw)
      }
      reset(ww) {
        this.urls.reset(ww.flatMap((ww => {
          var Pw;
          return null !== (Pw = function(ww) {
            return "url" in ww ? null === ww.url ? null : {
              sequence: ww.sequence,
              url: ww.url
            } : void 0 === ww.partUrls ? null : {
              sequence: ww.sequence,
              partUrls: ww.partUrls
            }
          }(ww)) && void 0 !== Pw ? Pw : []
        })))
      }
      get(ww) {
        return this.urls.get(ww)
      }
      update(ww, Pw, Uw) {
        this.urls.request(function(ww, Pw, Uw, Fw) {
          return ww.filter((ww => ww.endMs > Pw && ww.startMs < Pw + Uw && Fw(ww.sequence))).map((ww => ww.sequence))
        }(ww, Pw, 12e4 * Math.max(1, Uw), (ww => this.urls.needs(ww))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function PU(ww, Pw, Uw) {
      const Fw = [];
      let Dw = ww.length,
        uw = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, ww.length)
      }, (() => (async () => {
        for (; uw < Dw;) {
          const pw = uw++;
          try {
            Fw[pw] = await Pw(ww[pw], Uw)
          } catch (jw) {
            if (Uw.aborted) throw jw;
            console.warn(`Replay video part ${pw} failed to load; playing the parts before it.`, jw), Dw = Math.min(Dw, pw)
          }
        }
      })()))), Fw.slice(0, Dw)
    }

    function UU(ww) {
      const Pw = [];
      let Uw = 0;
      for (const Kw of ww) Pw.push(Uw), Uw += Kw.byteLength;
      let Fw = 0;
      const Dw = Uw => {
          for (; Pw[Fw] > Uw;) Fw--;
          for (; Fw + 1 < Pw.length && Pw[Fw + 1] <= Uw;) Fw++;
          return ww[Fw][Uw - Pw[Fw]]
        },
        uw = ww => Dw(ww) * 2 ** 24 + 65536 * Dw(ww + 1) + 256 * Dw(ww + 2) + Dw(ww + 3);
      let jw = 0,
        pw = !1,
        ow = !1,
        Lw = 0;
      for (; jw + 8 <= Uw;) {
        const ww = String.fromCharCode(Dw(jw + 4), Dw(jw + 5), Dw(jw + 6), Dw(jw + 7));
        let Pw = uw(jw);
        if (1 === Pw) {
          if (jw + 16 > Uw) break;
          Pw = uw(jw + 8) * 2 ** 32 + uw(jw + 12)
        } else 0 === Pw && (Pw = Uw - jw);
        if (Pw < 8 || jw + Pw > Uw) break;
        jw += Pw, "moov" === ww ? pw = !0 : "moof" === ww ? ow = !0 : "mdat" === ww && ow ? (ow = !1, Lw = jw) : !ow && Lw > 0 && (Lw = jw)
      }
      return pw && Lw > 0 ? Lw : null
    }
    async function FU(ww, Pw) {
      const Uw = await fetch(ww, {
        signal: Pw
      });
      if (!Uw.ok) throw new Error(`HTTP ${Uw.status}`);
      return Uw.arrayBuffer()
    }
    class DU {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FU,
          Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = ww, this.capacity = Pw, this.blobs = new Map
      }
      get(ww, Pw) {
        const Uw = uU(ww, Pw),
          Fw = this.blobs.get(Uw);
        return void 0 === Fw ? null : (this.remember(Uw, Fw), Fw)
      }
      async load(ww, Pw, Uw) {
        const Fw = await PU(Pw, this.fetchPart, Uw),
          Dw = function(ww) {
            const Pw = ww.map((ww => new Uint8Array(ww))),
              Uw = UU(Pw);
            return null === Uw ? null : new Blob(function(ww, Pw) {
              const Uw = [];
              let Fw = Pw;
              for (const Dw of ww) {
                if (Fw <= 0) break;
                Uw.push(Dw.byteLength <= Fw ? Dw : Dw.subarray(0, Fw)), Fw -= Dw.byteLength
              }
              return Uw
            }(Pw, Uw), {
              type: "video/mp4"
            })
          }(Fw);
        return null !== Dw && Fw.length === Pw.length && this.remember(uU(ww, Pw.length), Dw), Dw
      }
      remember(ww, Pw) {
        this.blobs.delete(ww), this.blobs.set(ww, Pw), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function uU(ww, Pw) {
      return `${ww}/${Pw}`
    }

    function jU(ww) {
      const Pw = function(ww) {
        return ww.map(((Pw, Uw) => {
          const Fw = ww[Uw + 1];
          return void 0 === Fw ? Pw.endMs : Math.min(Pw.endMs, Fw.startMs)
        }))
      }(ww);
      return ww.map(((ww, Uw) => ({
        ...ww,
        endMs: Pw[Uw]
      }))).filter((ww => ww.endMs > ww.startMs))
    }

    function pU(ww, Pw) {
      let Uw = 0,
        Fw = ww.length - 1;
      for (; Uw <= Fw;) {
        const Dw = Uw + Fw >> 1,
          uw = ww[Dw];
        if (Pw < uw.startMs) Fw = Dw - 1;
        else {
          if (!(Pw >= uw.endMs)) return uw;
          Uw = Dw + 1
        }
      }
      return null
    }

    function oU(ww, Pw) {
      return (Pw - ww.startMs) / 1e3
    }

    function LU(ww) {
      return Math.max(.4, .1 * ww)
    }

    function KU(ww) {
      return Math.max(.0625, Math.min(16, ww))
    }
    class tU {
      constructor(ww, Pw, Uw, Fw, Dw, uw, jw) {
        this.still = Pw, this.clock = Uw, this.frameDurationS = Fw, this.wallNowMs = Dw, this.onLoadFailed = jw, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new DU, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = jU(ww), this.segmentUrls = new wU(uw), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(ww) {
        var Pw, Uw;
        const Fw = null !== (Pw = null !== (Uw = pU(this.segments, ww)) && void 0 !== Uw ? Uw : this.segments.find((Pw => Pw.startMs > ww))) && void 0 !== Pw ? Pw : this.segments.at(-1);
        return void 0 === Fw ? null : {
          width: Fw.width,
          height: Fw.height
        }
      }
      failedAt(ww) {
        const Pw = pU(this.segments, ww);
        return null !== Pw && this.failed.has(Pw.sequence)
      }
      replaceSegments(ww, Pw) {
        for (const Uw of this.slots.values()) this.release(Uw);
        this.slots.clear(), this.failed.clear(), this.segments = jU(ww), this.segmentUrls.reset(this.segments), this.still = Pw
      }
      update(ww) {
        var Pw, Uw;
        this.segmentUrls.update(this.segments, ww, this.clock.speed);
        const Fw = pU(this.segments, ww),
          Dw = function(ww, Pw) {
            const Uw = ww.find((ww => ww.startMs > Pw));
            return void 0 === Uw ? null : Uw.startMs - Pw <= ("parts" in Uw ? 15e3 : 8e3) ? Uw : null
          }(this.segments, ww);
        this.evictExcept([Fw, Dw, null !== (Pw = null === (Uw = this.shown) || void 0 === Uw ? void 0 : Uw.segment) && void 0 !== Pw ? Pw : null]), null !== Dw && this.getSlot(Dw), this.showStill(null === Fw ? function(ww, Pw, Uw) {
          if (null === Pw) return null;
          const Fw = ww.at(-1);
          return void 0 === Fw ? Uw >= Pw.atMs - 1e4 ? Pw : null : Uw >= Fw.endMs && Math.abs(Pw.atMs - Fw.endMs) <= 1e4 ? Pw : null
        }(this.segments, this.still, ww) : null);
        const uw = null === Fw ? null : this.getSlot(Fw);
        if (null !== uw) {
          this.sync(uw, oU(uw.segment, ww)), uw.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !uw.video.seeking && this.show(uw);
          for (const ww of this.slots.values()) ww === uw || ww.video.paused || ww.video.pause()
        } else {
          null === Fw && this.show(null);
          for (const ww of this.slots.values()) ww.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: ww,
          sumAbsDriftMs: Pw,
          maxAbsDriftMs: Uw,
          withinOneFrame: Fw,
          seeks: Dw
        } = this.stats;
        return {
          frames: ww,
          meanAbsDriftMs: 0 === ww ? 0 : Pw / ww,
          maxAbsDriftMs: Uw,
          withinOneFrame: 0 === ww ? 1 : Fw / ww,
          seeks: Dw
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
        for (const ww of this.slots.values()) this.release(ww);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(ww, Pw) {
        const {
          video: Uw
        } = ww;
        if (Uw.seeking) return;
        const {
          playing: Fw,
          speed: Dw
        } = this.clock, uw = Fw && Dw < 16, jw = function(ww) {
          let {
            targetS: Pw,
            currentS: Uw,
            playing: Fw,
            speed: Dw,
            frameDurationS: uw
          } = ww;
          const jw = Uw - Pw;
          if (!Fw) return Math.abs(jw) > uw / 2 ? {
            kind: "seek",
            mediaTimeS: Pw
          } : {
            kind: "none"
          };
          if (Math.abs(jw) > LU(Dw)) return {
            kind: "seek",
            mediaTimeS: Pw
          };
          if (Math.abs(jw) < uw / 4) return {
            kind: "rate",
            playbackRate: KU(Dw)
          };
          const pw = Dw - jw / .5;
          return {
            kind: "rate",
            playbackRate: KU(Math.max(.5 * Dw, Math.min(1.5 * Dw, pw)))
          }
        }({
          targetS: Pw,
          currentS: Uw.currentTime,
          playing: uw,
          speed: Dw,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === jw.kind) {
          const Pw = this.seekLatencyS * Dw,
            pw = Fw ? uw ? Math.min(Pw, LU(Dw) / 2) : Pw : 0;
          ww.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, uw && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), Uw.currentTime = Math.max(0, jw.mediaTimeS + pw)
        } else "rate" === jw.kind && Math.abs(Uw.playbackRate - jw.playbackRate) > .001 && (Uw.playbackRate = jw.playbackRate);
        uw && Uw.paused && Uw.currentTime < Uw.duration ? (Uw.playbackRate = KU(Dw), Uw.play().catch((ww => {
          console.warn("Replay video refused to play.", ww)
        }))) : uw || Uw.paused || Uw.pause()
      }
      getSlot(ww) {
        const Pw = this.slots.get(ww.sequence);
        if (void 0 !== Pw) return Pw;
        const Uw = "parts" in ww ? this.blobs.get(ww.sequence, ww.parts) : null,
          Fw = null === Uw ? this.segmentUrls.get(ww.sequence) : null;
        if ("pending" === Fw) return null;
        if ("failed" === Fw) return this.failed.has(ww.sequence) || (console.error(`Replay video segment ${ww.sequence} has no URLs to load.`), this.markFailed(ww)), null;
        const Dw = document.createElement("video");
        Dw.className = "brv-video", Dw.muted = !0, Dw.playsInline = !0, Dw.preload = "auto", Dw.disablePictureInPicture = !0;
        const uw = {
          segment: ww,
          video: Dw,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== Uw ? this.playBlob(uw, Uw) : null !== Fw && ("url" in Fw ? Dw.src = Fw.url : this.loadParts(uw, Fw.partUrls)), Dw.addEventListener("seeked", (() => {
          if (null !== uw.seekStartedWallMs) {
            const ww = (this.wallNowMs() - uw.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, ww), uw.seekStartedWallMs = null
          }
        })), Dw.addEventListener("loadeddata", (() => {
          this.slots.get(ww.sequence) === uw && this.failed.delete(ww.sequence)
        })), Dw.addEventListener("error", (() => {
          this.slots.get(ww.sequence) === uw && (console.error(`Replay video segment ${ww.sequence} failed to load.`, Dw.error), this.markFailed(ww))
        })), this.watchFrames(uw), this.element.appendChild(Dw), this.slots.set(ww.sequence, uw), uw
      }
      loadParts(ww, Pw) {
        this.blobs.load(ww.segment.sequence, Pw, ww.abort.signal).then((Pw => {
          if (this.slots.get(ww.segment.sequence) === ww) return null === Pw ? (console.error(`Replay video segment ${ww.segment.sequence} has no playable parts.`), void this.markFailed(ww.segment)) : void this.playBlob(ww, Pw)
        }), (Pw => {
          this.slots.get(ww.segment.sequence) === ww && (console.error(`Replay video segment ${ww.segment.sequence} failed to load.`, Pw), this.markFailed(ww.segment))
        }))
      }
      playBlob(ww, Pw) {
        ww.objectUrl = URL.createObjectURL(Pw), ww.video.src = ww.objectUrl
      }
      markFailed(ww) {
        this.failed.add(ww.sequence), this.onLoadFailed()
      }
      showStill(ww) {
        const Pw = null !== ww && ww.url !== this.failedStillUrl ? ww : null;
        null !== Pw && this.stillImage.getAttribute("src") !== Pw.url && (this.stillImage.src = Pw.url);
        const Uw = null !== Pw && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        Uw !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", Uw), this.stillShown = Uw)
      }
      show(ww) {
        var Pw;
        this.shown !== ww && (null === (Pw = this.shown) || void 0 === Pw || Pw.video.classList.remove("brv-video-shown"), null === ww || void 0 === ww || ww.video.classList.add("brv-video-shown"), this.shown = ww)
      }
      evictExcept(ww) {
        for (const [Pw, Uw] of this.slots) ww.includes(Uw.segment) || (this.release(Uw), this.slots.delete(Pw))
      }
      release(ww) {
        this.shown === ww && (this.shown = null), ww.abort.abort(), ww.video.pause(), ww.video.removeAttribute("src"), ww.video.load(), ww.video.remove(), null !== ww.objectUrl && URL.revokeObjectURL(ww.objectUrl)
      }
      watchFrames(ww) {
        const {
          video: Pw
        } = ww;
        if ("function" !== typeof Pw.requestVideoFrameCallback) return;
        const Uw = (Fw, Dw) => {
          if (!this.slots.has(ww.segment.sequence)) return;
          const uw = Pw.ownerDocument.defaultView,
            jw = null === uw ? 0 : uw.performance.timeOrigin - performance.timeOrigin,
            pw = oU(ww.segment, this.clock.timeAtWall(Dw.expectedDisplayTime + jw)),
            ow = this.lastPresented,
            Lw = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== ow && ow.slot === ww && Lw && this.clock.playing && Dw.mediaTime > ow.mediaTimeS) {
            const ww = Math.abs(function(ww, Pw, Uw) {
              return Uw < ww ? 1e3 * (Uw - ww) : 1e3 * Math.max(0, Uw - Pw)
            }(ow.mediaTimeS, Dw.mediaTime, ow.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += ww, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, ww), ww <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: ww,
            mediaTimeS: Dw.mediaTime,
            clockMediaTimeS: pw
          }, Pw.requestVideoFrameCallback(Uw)
        };
        Pw.requestVideoFrameCallback(Uw)
      }
    }
    const eU = 1 / 30,
      QU = ["#noa-canvas", "#noa-container"];
    class hU {
      constructor(ww, Pw) {
        var Uw, Fw, Dw, uw, jw, pw, ow, Lw;
        let Kw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.yt = () => {
          this.frame = requestAnimationFrame(this.yt);
          const ww = performance.now();
          this.applySkips();
          const Pw = this.clock.timeMs();
          this.annotations.update(Pw, this.clock.speed), this.videoLayer.update(Pw), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(Pw)) : this.domLayer.update(Pw, this.clock.playing, ww);
          const Uw = this.getState();
          (null === this.lastState || function(ww, Pw) {
            return Object.keys(ww).some((Uw => "positionMs" === Uw ? Math.floor(ww.positionMs / 1e3) !== Math.floor(Pw.positionMs / 1e3) : ww[Uw] !== Pw[Uw]))
          }(Uw, this.lastState)) && this.emitState(Uw)
        };
        const tw = () => performance.now();
        this.lowFps = null !== (Uw = Kw.lowFps) && void 0 !== Uw ? Uw : 25;
        const ew = new yw(Pw.domEvents);
        this.timeline = new kw(Pw.windows.length > 0 ? Pw.windows : [Gw(Pw, ew)]), this.chapters = [...Pw.chapters].sort(((ww, Pw) => ww.startMs - Pw.startMs)), this.annotations = new eP(Pw, ew, this.timeline, {
          inactivityThresholdMs: null !== (Fw = Kw.inactivityThresholdMs) && void 0 !== Fw ? Fw : 1e4,
          loadTelemetryChunk: null !== (Dw = Kw.loadTelemetryChunk) && void 0 !== Dw ? Dw : null,
          telemetryUrls: null !== (uw = Kw.telemetryUrls) && void 0 !== uw ? uw : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new DP(null !== (jw = Kw.refreshUrls) && void 0 !== jw ? jw : null, (ww => {
          this.videoLayer.replaceSegments(xw(ww.videoSegments), ww.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(ww.telemetryChunks)
        })), this.clock = new vw(this.timeline.startMs, tw), this.stage = new bP(ww, (() => {
          var ww;
          null === (ww = this.domLayer) || void 0 === ww || ww.invalidateCanvasRect()
        })), this.videoLayer = new tU(xw(Pw.videoSegments), Pw.still, this.clock, eU, tw, null !== (pw = Kw.segmentUrls) && void 0 !== pw ? pw : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = XP.create(this.stage.element, Pw.domEvents, Pw.recordedPointer, ew, null !== (ow = Kw.canvasSelectors) && void 0 !== ow ? ow : QU, null !== (Lw = Kw.resourceHosts) && void 0 !== Lw ? Lw : [], this.videoLayer, (ww => {
          this.stage.setViewport(ww)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.yt()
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
      subscribe(ww) {
        return this.listeners.add(ww), ww(this.getState()), () => {
          this.listeners.delete(ww)
        }
      }
      getState() {
        const ww = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(ww),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(ww),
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
      seekToPosition(ww) {
        this.seekToTime(this.timeline.toTime(ww))
      }
      seekBy(ww) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + ww)
      }
      stepFrame(ww) {
        this.clock.pause(), this.seekBy(ww * eU * 1e3)
      }
      setSpeed(ww) {
        var Pw;
        this.clock.setSpeed(ww), null === (Pw = this.domLayer) || void 0 === Pw || Pw.setSpeed(ww), this.emit()
      }
      setSkipInactive(ww) {
        this.skipInactive = ww, this.emit()
      }
      goToChapter(ww) {
        const Pw = this.clock.timeMs(),
          Uw = 1 === ww ? this.chapters.find((ww => ww.startMs > Pw + 500)) : this.chapters.findLast((ww => ww.startMs < Pw - 2e3));
        void 0 !== Uw && this.seekToTime(Uw.startMs)
      }
      destroy() {
        var ww;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (ww = this.domLayer) || void 0 === ww || ww.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(ww) {
        return this.annotations.isHiddenAt(ww) ? "tabHidden" : this.videoLayer.failedAt(ww) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(ww) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var ww;
        if (!this.clock.playing) return;
        const Pw = this.clock.timeMs(),
          Uw = this.timeline.nextPlayableTime(Pw);
        if (null === Uw) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const Fw = this.skipInactive ? this.annotations.inactiveRanges.find((ww => Uw >= ww.startMs && Uw < ww.endMs - 500)) : void 0,
          Dw = null !== (ww = null === Fw || void 0 === Fw ? void 0 : Fw.endMs) && void 0 !== ww ? ww : Uw;
        Dw !== Pw && this.seekToTime(Dw)
      }
      seekToTime(ww) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, ww))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var ww;
        null === (ww = this.domLayer) || void 0 === ww || ww.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(ww) {
        this.lastState = ww;
        for (const Pw of this.listeners) Pw(ww)
      }
    }
    const EU = 2500,
      ZU = 5;

    function gU(ww) {
      let {
        label: Pw,
        held: Uw,
        wide: Fw = !1
      } = ww;
      return (0, Zw.jsx)("span", {
        className: `brv-key${Uw?" brv-key-held":""}${Fw?" brv-key-wide":""}`,
        children: Pw
      })
    }
    const WU = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function nU(ww) {
      const [Pw, Uw] = (0, Fw.useState)({
        bits: 0,
        presses: []
      });
      return (0, Fw.useEffect)((() => {
        let Pw = 0,
          Fw = "";
        const Dw = () => {
          Pw = requestAnimationFrame(Dw);
          const uw = ww.timeline.toTime(ww.getPositionMs()),
            {
              actions: jw,
              keys: pw
            } = ww.input,
            ew = function(ww, Pw) {
              const Uw = Lw(ww, Pw);
              return Uw < 0 ? 0 : ww[Uw].bits
            }(jw, uw),
            Qw = function(ww, Pw, Uw, Fw) {
              const Dw = Math.floor(Pw / Uw) * Uw,
                uw = new Map;
              for (let jw = Lw(ww, Dw + Uw); jw >= 0 && ww[jw].atMs >= Dw; jw--) {
                const Pw = ww[jw];
                if (!Pw.down || !Pw.inPlay || Pw.atMs === Dw + Uw) continue;
                const Fw = {
                    code: Pw.code,
                    unbound: ow(Pw)
                  },
                  pw = Kw(Fw),
                  Lw = uw.get(pw);
                void 0 === Lw ? uw.set(pw, {
                  key: Fw,
                  presses: 1
                }) : Lw.presses++
              }
              return [...uw].sort(((ww, Pw) => tw([ww[0], ww[1].presses], [Pw[0], Pw[1].presses]))).slice(0, Fw).map((ww => {
                let [, {
                  key: Pw
                }] = ww;
                return Pw
              }))
            }(pw, uw, EU, ZU),
            hw = `${ew};${Qw.map((ww=>Kw(ww))).join(",")}`;
          hw !== Fw && (Fw = hw, Uw({
            bits: ew,
            presses: Qw
          }))
        };
        return Dw(), () => {
          cancelAnimationFrame(Pw)
        }
      }), [ww]), Pw
    }

    function sU(ww) {
      let {
        controller: Pw,
        labels: Uw
      } = ww;
      const {
        bits: Fw,
        presses: Dw
      } = nU(Pw), uw = ww => function(ww, Pw) {
        return 0 !== (ww & 1 << jw.indexOf(Pw))
      }(Fw, ww);
      return (0, Zw.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, Zw.jsx)("div", {
          className: "brv-input-slot",
          children: Dw.map((ww => {
            const Pw = Qw(ww.code);
            return (0, Zw.jsx)("span", {
              className: ww.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: ww.unbound ? Uw.unboundKey(Pw) : Pw
            }, Kw(ww))
          }))
        }), (0, Zw.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, Zw.jsxs)("div", {
            className: "brv-keys",
            children: [(0, Zw.jsx)("div", {
              className: "brv-keys-row",
              children: (0, Zw.jsx)(gU, {
                label: "W",
                held: uw("forward")
              })
            }), (0, Zw.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, Zw.jsx)(gU, {
                label: "A",
                held: uw("left")
              }), (0, Zw.jsx)(gU, {
                label: "S",
                held: uw("backward")
              }), (0, Zw.jsx)(gU, {
                label: "D",
                held: uw("right")
              })]
            }), (0, Zw.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, Zw.jsx)(gU, {
                label: "Shift",
                held: uw("sprint")
              }), (0, Zw.jsx)(gU, {
                label: "Ctrl",
                held: uw("crouch")
              }), (0, Zw.jsx)(gU, {
                label: "Space",
                held: uw("jump"),
                wide: !0
              })]
            })]
          }), (0, Zw.jsx)("div", {
            className: "brv-mouse",
            children: WU.map((ww => {
              let {
                action: Pw,
                className: Uw
              } = ww;
              return (0, Zw.jsx)("span", {
                className: `${Uw}${uw(Pw)?" brv-key-held":""}`
              }, Pw)
            }))
          })]
        })]
      })
    }
    const aU = {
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
      fps: ww => `${ww} FPS`,
      keys: "Keys",
      unboundKey: ww => `${ww} does nothing here`,
      unboundKeys: ww => `${ww} did nothing`
    };

    function AU(ww) {
      let {
        path: Pw
      } = ww;
      return (0, Zw.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, Zw.jsx)("path", {
          d: Pw
        })
      })
    }
    const lU = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function dU(ww) {
      let {
        label: Pw,
        onClick: Uw,
        children: Fw
      } = ww;
      return (0, Zw.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: Pw,
        "aria-label": Pw,
        onClick: Uw,
        children: Fw
      })
    }

    function HU(ww) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === ww ? document.exitFullscreen() : ww.requestFullscreen()).catch((ww => {
        console.warn("Couldn't toggle fullscreen.", ww)
      }))
    }

    function qU(ww) {
      let {
        data: Pw,
        className: Uw,
        autoPlay: Dw = !1,
        options: uw,
        labels: jw = aU,
        onController: pw
      } = ww;
      const ow = (0, Fw.useRef)(null),
        Lw = (0, Fw.useRef)(null),
        Kw = (0, Fw.useRef)(uw);
      Kw.current = uw;
      const tw = (0, Fw.useRef)(Dw);
      tw.current = Dw;
      const ew = (0, Fw.useRef)(pw);
      ew.current = pw;
      const [Qw, hw] = (0, Fw.useState)(null), [Ew, gw] = (0, Fw.useState)(null), [nw, sw] = (0, Fw.useState)(!0), aw = () => {
        sw((ww => !ww))
      };
      (0, Fw.useEffect)((() => {
        var ww;
        ! function(ww) {
          if (null !== ww.getElementById(VP)) return;
          const Pw = ww.createElement("style");
          Pw.id = VP, Pw.textContent = IP, ww.head.appendChild(Pw)
        }(document);
        const Uw = new hU(ow.current, Pw, Kw.current),
          Fw = Uw.subscribe(gw);
        return hw(Uw), null === (ww = ew.current) || void 0 === ww || ww.call(ew, Uw), tw.current && Uw.play(), Lw.current.focus({
          preventScroll: !0
        }), () => {
          var ww;
          Fw(), Uw.destroy(), null === (ww = ew.current) || void 0 === ww || ww.call(ew, null)
        }
      }), [Pw]);
      const lw = null !== Qw && Qw.input.inputRecorded,
        dw = null === Qw || null === Ew ? void 0 : Qw.chapters.findLast((ww => Qw.timeline.toPosition(ww.startMs) <= Ew.positionMs));
      return (0, Zw.jsxs)("div", {
        ref: Lw,
        className: void 0 === Uw ? "brv-player" : `brv-player ${Uw}`,
        tabIndex: 0,
        onKeyDown: ww => {
          if (ww.target instanceof HTMLSelectElement) return;
          if (" " === ww.key && ww.target !== ww.currentTarget && ww.target instanceof HTMLButtonElement) return;
          const Pw = function(ww) {
            let {
              key: Pw,
              shiftKey: Uw,
              ctrlKey: Fw,
              metaKey: Dw,
              altKey: uw
            } = ww;
            if (Fw || Dw || uw) return null;
            const jw = Number(Pw) - 1;
            if (/^[1-9]$/.test(Pw) && jw < Yw.length) return {
              type: "setSpeed",
              speed: Yw[jw]
            };
            switch (Pw.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: Uw ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: Uw ? 1e3 : 5e3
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
                  type: "chapter", direction: Uw ? -1 : 1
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
          }(ww);
          null !== Pw && null !== Qw && null !== Ew && (ww.preventDefault(), function(ww, Pw, Uw, Fw) {
            switch (Pw.type) {
              case "togglePlay":
                ww.togglePlay();
                break;
              case "seekBy":
                ww.seekBy(Pw.deltaMs);
                break;
              case "stepFrame":
                ww.stepFrame(Pw.direction);
                break;
              case "setSpeed":
                ww.setSpeed(Pw.speed);
                break;
              case "chapter":
                ww.goToChapter(Pw.direction);
                break;
              case "toggleSkipInactive":
                ww.setSkipInactive(!Uw.skipInactive);
                break;
              case "toggleFullscreen":
                HU(Fw.root);
                break;
              case "toggleKeys":
                Fw.toggleKeys()
            }
          }(Qw, Pw, Ew, {
            root: ww.currentTarget,
            toggleKeys: aw
          }))
        },
        children: [(0, Zw.jsxs)("div", {
          ref: ow,
          className: "brv-viewport",
          onClick: () => {
            null === Qw || void 0 === Qw || Qw.togglePlay()
          },
          children: [null !== Ew && null !== Ew.notice && (0, Zw.jsx)("div", {
            className: "brv-overlay",
            children: jw[Ew.notice]
          }), null !== Qw && nw && lw && (0, Zw.jsx)(sU, {
            controller: Qw,
            labels: jw
          })]
        }), null !== Qw && null !== Ew && (0, Zw.jsxs)(Zw.Fragment, {
          children: [(0, Zw.jsx)(Aw, {
            controller: Qw,
            frames: Qw.frames,
            input: Qw.input,
            markers: Qw.markers,
            inactiveRanges: Qw.inactiveRanges,
            videoGaps: Qw.videoGaps,
            labels: jw
          }), Qw.chapters.length > 1 && (0, Zw.jsx)("div", {
            className: "brv-chapters",
            children: Qw.chapters.map((ww => (0, Zw.jsxs)("button", {
              type: "button",
              className: ww === dw ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                Qw.seekToPosition(Qw.timeline.toPosition(ww.startMs))
              },
              children: [ww.label, " \xb7 ", Ww(ww.endMs - ww.startMs)]
            }, ww.startMs)))
          }), (0, Zw.jsxs)("div", {
            className: "brv-controls",
            children: [(0, Zw.jsx)(dU, {
              label: Ew.playing ? jw.pause : jw.play,
              onClick: () => {
                Qw.togglePlay()
              },
              children: (0, Zw.jsx)(AU, {
                path: Ew.playing ? lU.pause : lU.play
              })
            }), (0, Zw.jsxs)("span", {
              className: "brv-time",
              children: [Ww(Ew.positionMs), " / ", Ww(Ew.durationMs)]
            }), (0, Zw.jsx)("select", {
              className: "brv-speed",
              value: Ew.speed,
              title: `${jw.speed} (1-${Yw.length})`,
              "aria-label": jw.speed,
              onChange: ww => {
                Qw.setSpeed(Number(ww.target.value))
              },
              children: Yw.map((ww => (0, Zw.jsxs)("option", {
                value: ww,
                children: [ww, "x"]
              }, ww)))
            }), (0, Zw.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": Ew.skipInactive,
              title: `${jw.skipInactive} (S)`,
              onClick: () => {
                Qw.setSkipInactive(!Ew.skipInactive)
              },
              children: [(0, Zw.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), jw.skipInactive]
            }), lw && (0, Zw.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": nw,
              title: `${jw.keys} (I)`,
              onClick: aw,
              children: [(0, Zw.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), jw.keys]
            }), document.fullscreenEnabled && (0, Zw.jsx)(dU, {
              label: jw.fullscreen,
              onClick: () => {
                HU(Lw.current)
              },
              children: (0, Zw.jsx)(AU, {
                path: lU.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var MU = Uw(8027);
    const mU = ["bloxd.io", window.location.hostname];

    function fU(ww) {
      let {
        gameAnalyticsId: Pw,
        recordingId: Uw,
        userContext: Dw,
        autoPlay: uw
      } = ww;
      const {
        t: jw
      } = (0, dw.F)(), [pw, ow] = (0, Fw.useState)({
        status: "loading"
      }), [Lw, Kw] = (0, Fw.useState)(0), tw = (0, Fw.useMemo)((() => function(ww) {
        return {
          play: ww("studio:replayPlay"),
          pause: ww("studio:replayPause"),
          speed: ww("studio:replaySpeed"),
          skipInactive: ww("studio:replaySkipIdle"),
          fullscreen: ww("studio:replayFullscreen"),
          tabHidden: ww("studio:replayTabHidden"),
          videoFailed: ww("studio:replayVideoFailed"),
          nothingToShow: ww("studio:replayNothingToShow"),
          videoGap: ww("studio:replayVideoGap"),
          error: ww("general:error"),
          graphicsCrash: ww("studio:replayMarkerGraphicsCrash"),
          death: ww("studio:replayMarkerDeath"),
          fps: Pw => ww("studio:replayFps", {
            fps: Pw
          }),
          keys: ww("studio:replayKeys"),
          unboundKey: Pw => ww("studio:replayUnboundKey", {
            key: Pw
          }),
          unboundKeys: Pw => ww("studio:replayUnboundKeys", {
            keys: Pw
          })
        }
      }(jw)), [jw]), ew = (0, Fw.useMemo)((() => ({
        resourceHosts: mU,
        loadTelemetryChunk: fw.z,
        refreshUrls: async () => (0, fw.t)(await MU.c.getReplay(Dw, Pw, Uw)),
        segmentUrls: {
          load: async ww => (await MU.c.getReplaySegmentUrls(Dw, Pw, Uw, ww, [])).videoSegments,
          maxSequences: zw.c
        },
        telemetryUrls: {
          load: async ww => (await MU.c.getReplaySegmentUrls(Dw, Pw, Uw, [], ww)).telemetrySegments,
          maxSequences: zw.e
        }
      })), [Pw, Uw]);
      return (0, Fw.useEffect)((() => {
        let ww = !1;
        return ow({
          status: "loading"
        }), (0, fw.D)({
          getReplay: () => MU.c.getReplay(Dw, Pw, Uw),
          loadDomEvents: fw.y,
          onPreparing: () => {
            ow({
              status: "preparing"
            })
          },
          wait: ww => new Promise((Pw => {
            setTimeout(Pw, ww)
          })),
          isCancelled: () => ww
        }).then((Pw => {
          if (!ww && null !== Pw) {
            const ww = (0, fw.w)(Pw.replay, Pw.domEvents, (ww => jw("studio:replayVisit", {
              number: ww
            })));
            ow({
              status: "loaded",
              value: ww
            })
          }
        })).catch((Pw => {
          console.error("Failed to load studio replay", Pw), ww || ow({
            status: "error",
            message: (0, fw.n)(Pw, jw("studio:replayLoadFailed"))
          })
        })), () => {
          ww = !0
        }
      }), [Pw, Uw, Lw]), "loading" === pw.status ? (0, Zw.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, Zw.jsx)(qw.d, {})
      }) : "preparing" === pw.status ? (0, Zw.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, Zw.jsx)(qw.d, {}), jw("studio:replayPreparing")]
      }) : "error" === pw.status ? (0, Zw.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [pw.message, (0, Zw.jsx)(Mw.W, {
          onClick: () => {
            Kw((ww => ww + 1))
          },
          children: jw("general:tryAgain")
        })]
      }) : (0, Zw.jsx)(qU, {
        className: "StudioReplayPlayer",
        data: pw.value,
        labels: tw,
        options: ew,
        autoPlay: uw || Lw > 0
      })
    }

    function BU(ww) {
      let {
        onPlay: Pw
      } = ww;
      const {
        t: Uw
      } = (0, dw.F)();
      return (0, Zw.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": Uw("general:play"),
        onClick: Pw,
        children: (0, Zw.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, Zw.jsx)(mw.b, {
            name: "play"
          })
        })
      })
    }
    var zU = Uw(1597);
    const YU = fw.M.replay,
      SU = fw.M.filters,
      iU = fw.M.endedAt,
      kU = {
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
      xU = {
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

    function GU(ww) {
      let {
        item: Pw,
        selected: Uw,
        onSelect: Fw
      } = ww;
      const {
        t: Dw
      } = (0, dw.F)(), jw = (0, fw.q)(Pw);
      return (0, Zw.jsxs)("button", {
        type: "button",
        className: uw()("StudioReplayListItem", {
          StudioReplayListItemSelected: Uw
        }),
        onClick: Fw,
        children: [(0, Zw.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, Zw.jsx)("span", {
            children: (0, fw.k)(Pw.startedAtMs)
          }), (0, Zw.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: Ww(Pw.inGameDurationMs)
          })]
        }), jw.length > 0 && (0, Zw.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: jw.map((ww => (0, Zw.jsx)("span", {
            className: uw()("StudioReplayTag", `StudioReplayTag-${ww}`),
            children: Dw(xU[ww])
          }, ww)))
        })]
      })
    }

    function vU(ww) {
      let {
        gameAnalyticsId: Pw,
        userContext: Uw,
        availability: Fw
      } = ww;
      const {
        t: Dw
      } = (0, dw.F)();
      return "on" === Fw ? (0, Zw.jsx)(CU, {
        gameAnalyticsId: Pw,
        userContext: Uw
      }) : "failed" === Fw ? (0, Zw.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Zw.jsx)(mw.b, {
          name: "face-dizzy"
        }), Dw("studio:replaysStartFailed"), (0, Zw.jsx)(Mw.W, {
          onClick: () => {
            lw.c.startNow()
          },
          children: Dw("general:tryAgain")
        })]
      }) : (0, Zw.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, Zw.jsx)(qw.d, {})
      })
    }

    function CU(ww) {
      var Pw, Uw;
      let {
        gameAnalyticsId: Dw,
        userContext: jw
      } = ww;
      const {
        t: pw
      } = (0, dw.F)(), ow = function(ww, Pw) {
        const {
          t: Uw
        } = (0, dw.F)(), [Dw, uw] = (0, Fw.useState)({
          status: "loading"
        });
        return (0, Fw.useEffect)((() => {
          let Fw = !1;
          return uw({
            status: "loading"
          }), MU.c.listReplays(Pw, ww).then((ww => {
            Fw || uw({
              status: "loaded",
              value: ww
            })
          })).catch((ww => {
            console.error("Failed to list studio replays", ww), Fw || uw({
              status: "error",
              message: (0, fw.n)(ww, Uw("studio:replaysLoadFailed"))
            })
          })), () => {
            Fw = !0
          }
        }), [ww]), Dw
      }(Dw, jw), [Lw, Kw] = (0, Hw.o)(), tw = (0, fw.I)(Lw.get(SU)), ew = (0, fw.H)(Lw.get(iU)), Qw = Lw.get(YU), hw = "loaded" === ow.status ? (0, fw.e)(ow.value.recordings, tw, ew) : [], Ew = "loaded" === ow.status ? (0, fw.P)(ow.value.recordings, hw, Qw) : [], gw = null !== (Pw = null !== Qw && void 0 !== Qw ? Qw : null === (Uw = Ew[0]) || void 0 === Uw ? void 0 : Uw.recordingId) && void 0 !== Pw ? Pw : null, [Ww, nw] = (0, Fw.useState)(Qw), [sw, aw] = (0, Fw.useState)(!1), Aw = (0, Fw.useRef)(null), lw = (0, Fw.useRef)(null !== Qw), zw = (0, Fw.useRef)(null);

      function Yw(ww) {
        ww === Ww && ww === gw || (zw.current = null, lw.current = !0, aw(!0), nw(ww), Kw((Pw => {
          (0, Hw.h)(Pw, YU, ww)
        }), {
          push: !0
        }))
      }

      function Sw(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        gw !== Ww && (zw.current = gw), Kw((Uw => {
          (0, Hw.h)(Uw, YU, gw), (0, Hw.h)(Uw, SU, (0, fw.j)(ww)), Pw && (0, Hw.h)(Uw, iU, null)
        }))
      }
      if ((0, Fw.useEffect)((() => {
          null !== Qw && Qw !== zw.current && nw(Qw)
        }), [Qw]), (0, Fw.useEffect)((() => {
          lw.current && null !== Aw.current && (lw.current = !1, Aw.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [Ww, ow.status]), "loading" === ow.status) return (0, Zw.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, Zw.jsx)(qw.d, {})
      });
      if ("error" === ow.status) return (0, Zw.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Zw.jsx)(mw.b, {
          name: "face-dizzy"
        }), ow.message]
      });
      const {
        recordings: iw,
        dailyQuota: kw
      } = ow.value;
      if (0 === iw.length) return (0, Zw.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Zw.jsx)(mw.b, {
          name: "video"
        }), pw(0 === kw ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const xw = fw.K.filter((ww => iw.some((Pw => (0, fw.E)(Pw, ww))))),
        Gw = gw !== Ww;
      return (0, Zw.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, Zw.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== ew && (0, Zw.jsxs)(Mw.W, {
            active: !0,
            onClick: () => {
              Sw(tw, !0)
            },
            children: [pw("studio:replaysFilterEndedAt", {
              minutes: (0, Bw.B)(ew.minute, ew.orLonger ? ew.minute : 1 / 0)
            }), (0, Zw.jsx)(mw.b, {
              name: "xmark"
            })]
          }), xw.map((ww => (0, Zw.jsx)(Mw.W, {
            active: tw.includes(ww),
            onClick: () => {
              ! function(ww) {
                Sw(tw.includes(ww) ? tw.filter((Pw => Pw !== ww)) : [...tw, ww])
              }(ww)
            },
            children: pw(kU[ww])
          }, ww))), kw > 0 && (0, Zw.jsx)("span", {
            className: "StudioReplaysQuota",
            children: pw("studio:replaysQuota", {
              count: kw
            })
          })]
        }), (0, Zw.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, Zw.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === hw.length && (0, Zw.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [pw("studio:replaysNoMatch"), (0, Zw.jsx)(Mw.W, {
                onClick: () => {
                  Sw([], !0)
                },
                children: pw("studio:replaysClearFilters")
              })]
            }), Ew.map((ww => (0, Zw.jsx)(GU, {
              item: ww,
              selected: ww.recordingId === gw,
              onSelect: () => {
                Yw(ww.recordingId)
              }
            }, ww.recordingId)))]
          }), null !== gw && (0, Zw.jsxs)(zU.d, {
            level: 2,
            surface: "page",
            ref: Aw,
            className: uw()("StudioReplayViewer", {
              StudioReplayViewerWaiting: Gw
            }),
            children: [!Gw && (0, Zw.jsx)(fU, {
              gameAnalyticsId: Dw,
              recordingId: gw,
              userContext: jw,
              autoPlay: sw
            }, gw), Gw && (0, Zw.jsx)(BU, {
              onPlay: () => {
                Yw(gw)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);