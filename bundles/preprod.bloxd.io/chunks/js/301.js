export const id = 301;
export const ids = [301];
export const modules = {
  41860: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      default: () => Io
    });
    var mr = or(68),
      xr = or(1247),
      Vr = or.n(xr);
    const Zr = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      dr = 3e3;

    function Rr(rr) {
      return rr.down && rr.inPlay && !rr.bound
    }

    function gr(rr, Wr) {
      let or = 0,
        mr = rr.length;
      for (; or < mr;) {
        const xr = or + mr >> 1;
        rr[xr].atMs <= Wr ? or = xr + 1 : mr = xr
      }
      return or - 1
    }

    function Xr(rr) {
      let {
        code: Wr,
        unbound: or
      } = rr;
      return `${Wr}:${or}`
    }

    function nr(rr, Wr) {
      return Wr[1] - rr[1] || (rr[0] < Wr[0] ? -1 : 1)
    }
    const Sr = {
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

    function Er(rr) {
      var Wr;
      const or = Sr[rr];
      if (void 0 !== or) return or;
      const mr = null !== (Wr = /^(?:Key|Digit)(.)$/.exec(rr)) && void 0 !== Wr ? Wr : /^Numpad(.+)$/.exec(rr);
      return null !== mr ? rr.startsWith("Numpad") ? `Num ${mr[1]}` : mr[1] : rr
    }
    const Br = 250,
      Nr = 60;
    var Ur = or(1425);
    const zr = 6;

    function Dr(rr) {
      const Wr = Math.max(0, Math.floor(rr / 1e3)),
        or = Math.floor(Wr / 3600),
        mr = Math.floor(Wr % 3600 / 60),
        xr = String(Wr % 60).padStart(2, "0");
      return or > 0 ? `${or}:${String(mr).padStart(2,"0")}:${xr}` : `${mr}:${xr}`
    }

    function pr(rr, Wr) {
      return getComputedStyle(rr).getPropertyValue(Wr).trim()
    }

    function Kr(rr, Wr) {
      switch (rr.kind) {
        case "note":
          return rr.label;
        case "hidden":
          return Wr.tabHidden;
        default:
          return Wr[rr.kind]
      }
    }

    function Lr(rr) {
      let {
        draw: Wr,
        className: or
      } = rr;
      const xr = (0, mr.useRef)(null);
      return (0, mr.useEffect)((() => {
        const rr = xr.current,
          or = rr.getContext("2d");
        if (null === Wr || null === or) return;
        const {
          clientWidth: mr,
          clientHeight: Vr
        } = rr, Zr = window.devicePixelRatio;
        rr.width = Math.round(mr * Zr), rr.height = Math.round(Vr * Zr), or.setTransform(Zr, 0, 0, Zr, 0, 0), Wr(or, mr, Vr, rr)
      }), [Wr]), (0, Ur.jsx)("canvas", {
        ref: xr,
        className: or
      })
    }

    function lr(rr) {
      let {
        controller: Wr,
        frames: or,
        input: xr,
        markers: Vr,
        inactiveRanges: Zr,
        videoGaps: gr,
        labels: Xr
      } = rr;
      const {
        timeline: Sr
      } = Wr, lr = (0, mr.useRef)(null), [Qr, Fr] = (0, mr.useState)(0), [ar, Cr] = (0, mr.useState)(null), Ar = (0, mr.useRef)(null), fr = Math.max(1, Sr.durationMs);
      ! function(rr, Wr, or) {
        (0, mr.useEffect)((() => {
          let mr = 0,
            xr = NaN;
          const Vr = () => {
            var Zr;
            mr = requestAnimationFrame(Vr);
            const dr = (null !== (Zr = Wr.current) && void 0 !== Zr ? Zr : rr.getPositionMs()) / Math.max(1, rr.timeline.durationMs) * 100;
            dr !== xr && (xr = dr, or.current.style.setProperty("--brv-position", `${dr}%`))
          };
          return Vr(), () => {
            cancelAnimationFrame(mr)
          }
        }), [rr])
      }(Wr, Ar, lr), (0, mr.useEffect)((() => {
        const rr = lr.current,
          Wr = new ResizeObserver((() => {
            Fr(rr.clientWidth)
          }));
        return Wr.observe(rr), () => {
          Wr.disconnect()
        }
      }), []);
      const wr = (0, mr.useMemo)((() => 0 === Qr ? null : function(rr, Wr, or) {
          const mr = Math.max(1, Math.min(or, Math.floor(Wr.durationMs / Br))),
            xr = Wr.durationMs / mr,
            Vr = new Array(mr).fill(0);
          for (const Zr of rr) Wr.contains(Zr.atMs) && Vr[Math.min(mr - 1, Math.floor(Wr.toPosition(Zr.atMs) / xr))]++;
          return {
            bucketMs: xr,
            fps: Vr.map((rr => 0 === rr ? null : 1e3 * rr / xr))
          }
        }(or, Sr, Math.round(Qr))), [or, Sr, Qr]),
        Or = Wr.lowFps,
        kr = (0, mr.useMemo)((() => null === wr ? null : (rr, Wr, or, mr) => {
          ! function(rr, Wr, or, mr, xr, Vr) {
            rr.clearRect(0, 0, or, mr);
            const Zr = or / Wr.fps.length;
            Wr.fps.forEach(((Wr, or) => {
              if (null === Wr) return;
              const dr = Math.max(1, Math.min(Wr, Nr) / Nr * mr);
              rr.fillStyle = Wr < xr ? Vr.lowFps : Vr.fps, rr.fillRect(or * Zr, mr - dr, Math.max(1, Zr), dr)
            }))
          }(rr, wr, Wr, or, Or, {
            fps: pr(mr, "--brv-fps"),
            lowFps: pr(mr, "--brv-low-fps")
          })
        }), [wr, Or]),
        hr = (0, mr.useMemo)((() => {
          if (0 === Qr || !xr.inputRecorded) return null;
          const rr = function(rr, Wr, or) {
            const mr = Math.max(1, Wr.durationMs) / or,
              xr = new Array(or).fill(0),
              Vr = new Array(or).fill(0);
            for (const Zr of rr) {
              if (!Zr.down || !Wr.contains(Zr.atMs)) continue;
              const rr = Math.min(or - 1, Math.floor(Wr.toPosition(Zr.atMs) / mr));
              xr[rr]++, Rr(Zr) && Vr[rr]++
            }
            return {
              presses: xr,
              unbound: Vr
            }
          }(xr.keys, Sr, Math.max(1, Math.round(Qr)));
          return (Wr, or, mr, xr) => {
            ! function(rr, Wr, or, mr, xr) {
              rr.clearRect(0, 0, or, mr);
              const Vr = or / Wr.presses.length;
              Wr.presses.forEach(((or, Zr) => {
                if (0 === or) return;
                const dr = Wr.unbound[Zr] > 0;
                rr.globalAlpha = dr ? 1 : Math.min(1, .35 + .15 * or), rr.fillStyle = dr ? xr.unbound : xr.presses, rr.fillRect(Zr * Vr, 0, Math.max(dr ? 2 : 1, Vr), mr)
              })), rr.globalAlpha = 1
            }(Wr, rr, or, mr, {
              presses: pr(xr, "--brv-key-press"),
              unbound: pr(xr, "--brv-key-unbound")
            })
          }
        }), [xr, Sr, Qr]),
        cr = (0, mr.useMemo)((() => function(rr) {
          const Wr = [];
          for (const mr of rr) {
            var or;
            if (!Rr(mr)) continue;
            let rr = Wr.at(-1);
            (void 0 === rr || mr.atMs - rr.endMs > dr) && (rr = {
              startMs: mr.atMs,
              endMs: mr.atMs,
              counts: new Map
            }, Wr.push(rr)), rr.endMs = mr.atMs, rr.counts.set(mr.code, (null !== (or = rr.counts.get(mr.code)) && void 0 !== or ? or : 0) + 1)
          }
          return Wr.map((rr => {
            let {
              startMs: Wr,
              endMs: or,
              counts: mr
            } = rr;
            return {
              startMs: Wr,
              endMs: or,
              keys: [...mr].sort(nr)
            }
          }))
        }(xr.keys.filter((rr => Sr.contains(rr.atMs))))), [xr.keys, Sr]),
        br = rr => Sr.toPosition(rr) / fr * 100,
        Gr = rr => br(rr) / 100 * Qr,
        tr = rr => {
          const Wr = lr.current.getBoundingClientRect();
          return {
            px: rr - Wr.left,
            positionMs: Math.max(0, Math.min(Wr.width, rr - Wr.left)) / Wr.width * fr
          }
        },
        er = null === ar || 0 === Qr ? null : {
          px: ar,
          positionMs: Math.max(0, Math.min(Qr, ar)) / Qr * fr
        },
        Ir = null === er || null === wr ? null : function(rr, Wr) {
          const or = Math.max(0, Math.min(rr.fps.length - 1, Math.floor(Wr / rr.bucketMs))),
            mr = rr.fps[or];
          return null === mr ? null : Math.round(mr)
        }(wr, er.positionMs),
        vr = null !== er && gr.some((rr => er.px >= Gr(rr.startMs) && er.px < Gr(rr.endMs))),
        Mr = null === er ? void 0 : Vr.find((rr => {
          var Wr;
          return er.px >= Gr(rr.atMs) - zr && er.px <= Gr(null !== (Wr = rr.endMs) && void 0 !== Wr ? Wr : rr.atMs) + zr
        })),
        Jr = null === er ? void 0 : cr.find((rr => er.px >= Gr(rr.startMs) - zr && er.px <= Gr(rr.endMs) + zr));
      return (0, Ur.jsxs)("div", {
        ref: lr,
        className: xr.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: rr => {
          rr.currentTarget.setPointerCapture(rr.pointerId);
          const Wr = tr(rr.clientX);
          Cr(Wr.px), Ar.current = Wr.positionMs
        },
        onPointerMove: rr => {
          const Wr = tr(rr.clientX);
          Cr(Wr.px), null !== Ar.current && (Ar.current = Wr.positionMs)
        },
        onPointerUp: rr => {
          null !== Ar.current && (Wr.seekToPosition(tr(rr.clientX).positionMs), Ar.current = null)
        },
        onPointerCancel: () => {
          Ar.current = null, Cr(null)
        },
        onPointerLeave: () => {
          Cr(null)
        },
        children: [(0, Ur.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, Ur.jsx)(Lr, {
            draw: kr,
            className: "brv-seekbar-canvas"
          }), Zr.map((rr => {
            const Wr = br(rr.startMs);
            return (0, Ur.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${Wr}%`,
                width: br(rr.endMs) - Wr + "%"
              }
            }, rr.startMs)
          })), gr.map((rr => {
            const Wr = br(rr.startMs);
            return (0, Ur.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${Wr}%`,
                width: br(rr.endMs) - Wr + "%"
              }
            }, rr.startMs)
          })), (0, Ur.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== er && (0, Ur.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: er.px
            }
          })]
        }), xr.inputRecorded && (0, Ur.jsx)(Lr, {
          draw: hr,
          className: "brv-seekbar-input"
        }), (0, Ur.jsx)("div", {
          className: "brv-seekbar-markers",
          children: Vr.map(((rr, Wr) => {
            var or;
            const mr = br(rr.atMs),
              xr = void 0 !== rr.endMs;
            return (0, Ur.jsx)("div", {
              className: `brv-marker brv-marker-${rr.kind}${xr?" brv-marker-range":""}`,
              style: {
                left: `${mr}%`,
                width: xr ? br(null !== (or = rr.endMs) && void 0 !== or ? or : rr.atMs) - mr + "%" : void 0
              }
            }, Wr)
          }))
        }), (0, Ur.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== er && (0, Ur.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: er.px
          },
          children: [Dr(er.positionMs), null !== Ir && ` \xb7 ${Xr.fps(Ir)}`, void 0 !== Mr && ` \xb7 ${Kr(Mr,Xr)}`, vr && ` \xb7 ${Xr.videoGap}`, void 0 !== Jr && ` \xb7 ${Xr.unboundKeys((qr=Jr.keys,qr.map((rr=>{let[Wr,or]=rr;return or>1?`${Er(Wr)} \xd7${or}`:Er(Wr)})).join(", ")))}`]
        })]
      });
      var qr
    }
    var Qr = or(6486),
      Fr = or(1329),
      ar = or(6303),
      Cr = or(1743),
      Ar = or(1733),
      fr = or(1644),
      wr = or(8720),
      Or = or(7255),
      kr = or(7249);
    const hr = [.5, 1, 2, 4, 8, 16];
    var cr = or(41862);

    function br(rr) {
      const Wr = rr.filter((rr => rr.endMs > rr.startMs)).sort(((rr, Wr) => rr.startMs - Wr.startMs)),
        or = [];
      for (const mr of Wr) {
        const rr = or.at(-1);
        void 0 !== rr && mr.startMs <= rr.endMs ? rr.endMs = Math.max(rr.endMs, mr.endMs) : or.push({
          ...mr
        })
      }
      return or
    }
    class Gr {
      constructor(rr) {
        this.zS = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.zS = br(rr), this.positionStarts = [];
        let Wr = 0;
        for (const or of this.zS) this.positionStarts.push(Wr), Wr += or.endMs - or.startMs;
        this.durationMs = Wr
      }
      get startMs() {
        var rr, Wr;
        return null !== (rr = null === (Wr = this.zS[0]) || void 0 === Wr ? void 0 : Wr.startMs) && void 0 !== rr ? rr : 0
      }
      get endMs() {
        var rr, Wr;
        return null !== (rr = null === (Wr = this.zS.at(-1)) || void 0 === Wr ? void 0 : Wr.endMs) && void 0 !== rr ? rr : 0
      }
      toPosition(rr) {
        for (let Wr = 0; Wr < this.zS.length; Wr++) {
          const or = this.zS[Wr];
          if (rr < or.endMs) return this.positionStarts[Wr] + Math.max(0, rr - or.startMs)
        }
        return this.durationMs
      }
      toTime(rr) {
        const Wr = Math.max(0, Math.min(this.durationMs, rr));
        for (let or = this.zS.length - 1; or >= 0; or--)
          if (Wr >= this.positionStarts[or]) return this.zS[or].startMs + (Wr - this.positionStarts[or]);
        return this.startMs
      }
      contains(rr) {
        return this.zS.some((Wr => rr >= Wr.startMs && rr < Wr.endMs))
      }
      nextPlayableTime(rr) {
        for (const Wr of this.zS) {
          if (rr < Wr.startMs) return Wr.startMs;
          if (rr < Wr.endMs) return rr
        }
        return null
      }
    }

    function tr(rr) {
      return [...rr].sort(((rr, Wr) => rr.startMs - Wr.startMs))
    }

    function er(rr, Wr) {
      let or = 1 / 0,
        mr = -1 / 0;
      const xr = rr => {
        or = Math.min(or, rr), mr = Math.max(mr, rr)
      };
      for (const Vr of [...rr.videoSegments, ...rr.telemetryChunks]) xr(Vr.startMs), xr(Vr.endMs);
      for (const Vr of rr.domEvents) xr(Wr.toEpoch(Vr.timestamp));
      return or < mr ? {
        startMs: or,
        endMs: mr
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class Ir {
      constructor(rr, Wr) {
        this.wallNowMs = Wr, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = rr, this.anchorWallMs = Wr()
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
      timeAtWall(rr) {
        return this.playingState ? this.anchorTimeMs + (rr - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(rr) {
        this.anchorTimeMs = rr, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(rr) {
        this.reanchor(), this.speedState = rr
      }
      reanchor() {
        const rr = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(rr), this.anchorWallMs = rr
      }
    }
    const vr = "bloxd-clock";
    class Mr {
      constructor(rr) {
        this.samples = void 0, this.samples = [];
        for (const or of rr) {
          var Wr;
          const rr = or.data;
          or.type === cr.d.Custom && (null === rr || void 0 === rr ? void 0 : rr.tag) === vr && "number" === typeof(null === (Wr = rr.payload) || void 0 === Wr ? void 0 : Wr.epochMs) && this.samples.push({
            domMs: or.timestamp,
            offsetMs: rr.payload.epochMs - or.timestamp
          })
        }
        this.samples.sort(((rr, Wr) => rr.domMs - Wr.domMs))
      }
      toEpoch(rr) {
        return rr + this.offsetAtDom(rr)
      }
      toDom(rr) {
        return rr - this.offsetAtDom(rr)
      }
      offsetAtDom(rr) {
        var Wr, or;
        let mr = 0,
          xr = this.samples.length - 1;
        for (; mr < xr;) {
          const Wr = Math.ceil((mr + xr) / 2);
          this.samples[Wr].domMs <= rr ? mr = Wr : xr = Wr - 1
        }
        return null !== (Wr = null === (or = this.samples[mr]) || void 0 === or ? void 0 : or.offsetMs) && void 0 !== Wr ? Wr : 0
      }
    }
    const Jr = new Set([cr.e.MouseMove, cr.e.MouseInteraction, cr.e.Scroll, cr.e.Input, cr.e.TouchMove, cr.e.Drag]),
      qr = "bloxd-active",
      Hr = "player_death",
      ur = "error",
      Tr = {
        $exception: "error",
        [ur]: "error",
        death: "death",
        [Hr]: "death"
      };

    function Yr(rr, Wr, or) {
      return function(rr, Wr) {
        const or = [];
        for (const mr of rr) {
          let rr = mr.startMs;
          for (const xr of Wr) xr.endMs <= rr || xr.startMs >= mr.endMs || (xr.startMs > rr && or.push({
            startMs: rr,
            endMs: xr.startMs
          }), rr = Math.max(rr, xr.endMs));
          rr < mr.endMs && or.push({
            startMs: rr,
            endMs: mr.endMs
          })
        }
        return or
      }(function(rr) {
        const Wr = [];
        for (const or of rr) {
          const rr = Wr.at(-1);
          void 0 !== rr && or.atMs - rr.endMs <= 5e3 ? rr.endMs = or.atMs : Wr.push({
            startMs: or.atMs,
            endMs: or.atMs
          })
        }
        return Wr
      }(rr), br([...Wr, ...or])).filter((rr => rr.endMs - rr.startMs >= 1e3))
    }

    function sr(rr) {
      var Wr, or, mr;
      return rr.type === cr.d.IncrementalSnapshot ? Jr.has(null !== (or = null === (mr = rr.data) || void 0 === mr ? void 0 : mr.source) && void 0 !== or ? or : -1) : rr.type === cr.d.Custom && (null === (Wr = rr.data) || void 0 === Wr ? void 0 : Wr.tag) === qr
    }
    const yr = {
        [cr.g.MouseDown]: "mouse",
        [cr.g.TouchStart]: "touch"
      },
      ir = {
        [cr.g.MouseUp]: "mouse",
        [cr.g.TouchEnd]: "touch",
        [cr.g.TouchCancel]: "touch"
      };

    function Pr(rr) {
      var Wr, or;
      const mr = rr.data;
      if (rr.type !== cr.d.IncrementalSnapshot || (null === mr || void 0 === mr ? void 0 : mr.source) !== cr.e.MouseInteraction) return null;
      const xr = yr[null !== (Wr = mr.type) && void 0 !== Wr ? Wr : -1],
        Vr = null !== xr && void 0 !== xr ? xr : ir[null !== (or = mr.type) && void 0 !== or ? or : -1];
      return void 0 === Vr ? null : {
        kind: 1 === mr.pointerType ? "touch" : Vr,
        change: void 0 === xr ? -1 : 1
      }
    }

    function jr(rr) {
      var Wr;
      return rr.type === cr.d.IncrementalSnapshot && (null === (Wr = rr.data) || void 0 === Wr ? void 0 : Wr.source) === cr.e.Scroll
    }

    function rW(rr, Wr, or) {
      const mr = [],
        xr = {},
        Vr = (rr, Wr) => {
          const or = xr[rr];
          void 0 !== or && (mr.push({
            startMs: or.sinceMs,
            endMs: Math.min(Wr, or.sinceMs + 6e4)
          }), delete xr[rr])
        };
      let Zr = 0;
      const dr = rr => {
        for (; Zr < or.length && or[Zr].startMs <= rr; Zr++) Vr("mouse", or[Zr].startMs), Vr("touch", or[Zr].startMs)
      };
      for (const Rr of rr) {
        const rr = Wr.toEpoch(Rr.timestamp);
        dr(rr);
        for (const Wr of ["mouse", "touch"]) void 0 !== xr[Wr] && rr - xr[Wr].sinceMs > 6e4 && Vr(Wr, rr);
        if (jr(Rr)) Vr("touch", rr);
        else {
          const Wr = Pr(Rr),
            or = null === Wr ? void 0 : xr[Wr.kind];
          1 === (null === Wr || void 0 === Wr ? void 0 : Wr.change) && void 0 === or ? xr[Wr.kind] = {
            count: 1,
            sinceMs: rr
          } : null !== Wr && void 0 !== or && (or.count += Wr.change, 0 === or.count && Vr(Wr.kind, rr))
        }
        sr(Rr) && mr.push({
          startMs: rr,
          endMs: rr
        })
      }
      return dr(1 / 0), Vr("mouse", 1 / 0), Vr("touch", 1 / 0), mr.sort(((rr, Wr) => rr.startMs - Wr.startMs))
    }

    function WW(rr, Wr) {
      const or = [];
      for (const Zr of rr)
        if (Zr.type === cr.d.Custom) {
          var mr;
          const rr = null === (mr = Zr.data) || void 0 === mr ? void 0 : mr.tag,
            xr = void 0 === rr ? void 0 : Tr[rr];
          void 0 !== xr && or.push({
            kind: xr,
            atMs: Wr.toEpoch(Zr.timestamp)
          })
        } else if (Zr.type === cr.d.Plugin) {
        var xr, Vr;
        const rr = Zr.data;
        "rrweb/console@1" !== (null === rr || void 0 === rr ? void 0 : rr.plugin) || "error" !== (null === (xr = rr.payload) || void 0 === xr ? void 0 : xr.level) && "assert" !== (null === (Vr = rr.payload) || void 0 === Vr ? void 0 : Vr.level) || or.push({
          kind: "error",
          atMs: Wr.toEpoch(Zr.timestamp)
        })
      }
      return or
    }
    const oW = 3e6;
    class mW {
      constructor(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : oW;
        this.fetchUrls = rr, this.onUrls = Wr, this.wallNowMs = or, this.refreshableAfterMs = mr, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = or()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const rr = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        rr > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), rr) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(rr) {
        this.inFlight = !0;
        const Wr = this.wallNowMs();
        this.lastRefreshWallMs = Wr;
        let or = !1;
        rr().then((rr => {
          this.destroyed || (this.urlsFetchedAtWallMs = Wr, this.onUrls(rr))
        })).catch((rr => {
          console.error("Failed to refresh the replay's URLs.", rr), or = !0
        })).finally((() => {
          this.inFlight = !1, or && this.request()
        }))
      }
    }
    class xW {
      constructor(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : oW;
        this.source = rr, this.description = Wr, this.wallNowMs = or, this.refreshableAfterMs = mr, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(rr) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const Wr = this.wallNowMs();
        for (const or of rr) this.entries.set(or.sequence, {
          urls: or,
          fetchedAtWallMs: Wr
        })
      }
      get(rr) {
        const Wr = this.getFresh(rr);
        return null !== Wr ? Wr : null === this.source || this.unavailable.has(rr) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(rr) {
        return null === this.getFresh(rr) && !this.unavailable.has(rr)
      }
      request(rr) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const Wr = rr.filter((rr => this.needs(rr)));
        Wr.length > 0 && this.fetch(this.source, Wr.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(rr) {
        const Wr = this.entries.get(rr);
        return void 0 === Wr ? null : null === this.source || this.wallNowMs() - Wr.fetchedAtWallMs < this.refreshableAfterMs ? Wr.urls : null
      }
      fetch(rr, Wr) {
        this.inFlight = !0;
        const or = this.wallNowMs();
        rr.load(Wr).then((rr => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const mr = new Set;
          for (const Wr of rr) this.entries.set(Wr.sequence, {
            urls: Wr,
            fetchedAtWallMs: or
          }), mr.add(Wr.sequence);
          for (const or of Wr) mr.has(or) || (console.warn(`Replay sequence ${or} has no ${this.description}.`), this.unavailable.add(or))
        })).catch((rr => {
          console.error(`Failed to fetch the replay's ${this.description}.`, rr), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class VW {
      constructor(rr, Wr, or, mr) {
        let xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Vr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          Zr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : oW;
        this.load = Wr, this.onLoaded = or, this.onFailed = mr, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = ZW([]), this.hidden = [], this.destroyed = !1, this.chunks = [...rr].sort(((rr, Wr) => rr.startMs - Wr.startMs)).map((rr => ({
          chunk: rr,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new xW(xr, "telemetry URLs", Vr, Zr), this.urls.reset(gW(rr))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((rr => "loaded" === rr.status)).length
      }
      update(rr, Wr, or) {
        if (null === this.load || this.destroyed) return;
        const mr = Wr.toPosition(rr),
          xr = Wr.toTime(mr - 1e4),
          Vr = Wr.toTime(mr + 6e4 * Math.max(1, or)),
          Zr = Wr.toTime(mr + 12e4 * Math.max(1, or)),
          dr = this.chunks.filter((rr => "idle" === rr.status && rr.chunk.endMs >= xr && rr.chunk.startMs <= Zr)).sort(((Wr, or) => XW(rr, Wr.chunk) - XW(rr, or.chunk)));
        this.urls.request(dr.flatMap((rr => {
          var Wr;
          let {
            chunk: or
          } = rr;
          return null !== (Wr = or.sequence) && void 0 !== Wr ? Wr : []
        })));
        for (const Rr of dr) {
          if (this.loading >= 3) return;
          const rr = Rr.chunk.startMs <= Vr ? this.getUrl(Rr.chunk) : null;
          null !== rr && this.startLoad(Rr, rr, this.load)
        }
      }
      replaceUrls(rr) {
        this.urls.reset(gW(rr));
        for (const Wr of this.chunks) {
          const or = rr.find((rr => rr.startMs === Wr.chunk.startMs && rr.endMs === Wr.chunk.endMs));
          void 0 !== or && (Wr.chunk = or, "failed" === Wr.status && (Wr.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(rr) {
        var Wr;
        if (void 0 === rr.sequence) return null !== (Wr = rr.url) && void 0 !== Wr ? Wr : null;
        const or = this.urls.get(rr.sequence);
        return "string" === typeof or ? null : or.url
      }
      startLoad(rr, Wr, or) {
        rr.status = "loading", rr.attempts++, this.loading++, or(Wr).then((Wr => {
          this.destroyed || (rr.status = "loaded", rr.telemetry = Wr, this.merge(), this.onLoaded())
        })).catch((Wr => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${rr.chunk.startMs}-${rr.chunk.endMs}.`, Wr), rr.status = rr.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const rr = function(rr) {
          const Wr = [];
          let or = !1;
          for (const mr of rr) {
            const rr = Wr.at(-1);
            if (null === mr.telemetry) {
              or = !1;
              continue
            }
            const xr = dW(mr.telemetry, mr.chunk);
            void 0 !== rr && or && mr.chunk.startMs <= rr.endMs + 1e3 ? (rr.telemetry.push(xr), rr.endMs = mr.chunk.endMs) : (Wr.push({
              telemetry: [xr],
              endMs: mr.chunk.endMs
            }), or = !0)
          }
          return Wr.map((rr => ({
            telemetry: RW(ZW(rr.telemetry), rr.endMs),
            endMs: rr.endMs
          })))
        }(this.chunks);
        this.merged = ZW(rr.map((rr => rr.telemetry))), this.hidden = rr.flatMap((rr => function(rr, Wr) {
          const or = [];
          let mr = null;
          for (const {
              atMs: xr,
              event: Vr
            }
            of rr.events) "hidden" === Vr && null === mr ? mr = xr : "visible" === Vr && null !== mr && (or.push({
            startMs: mr,
            endMs: xr
          }), mr = null);
          return null !== mr && or.push({
            startMs: mr,
            endMs: Wr
          }), br(or)
        }(rr.telemetry, rr.endMs)))
      }
    }

    function ZW(rr) {
      return {
        inputRecorded: rr.some((rr => rr.keys.length > 0)),
        frames: rr.flatMap((rr => rr.frames)),
        states: rr.flatMap((rr => rr.states)),
        events: rr.flatMap((rr => rr.events)),
        actions: rr.flatMap((rr => rr.actions)),
        keys: rr.flatMap((rr => rr.keys))
      }
    }

    function dW(rr, Wr) {
      const {
        actions: or
      } = rr;
      return !rr.inputRecorded || or.length > 0 && or[0].atMs <= Wr.startMs + 1 ? rr : {
        ...rr,
        actions: [{
          atMs: Wr.startMs,
          bits: 0
        }, ...or]
      }
    }

    function RW(rr, Wr) {
      const or = rr.actions.at(-1);
      return void 0 === or || 0 === or.bits ? rr : {
        ...rr,
        actions: [...rr.actions, {
          atMs: Wr,
          bits: 0
        }]
      }
    }

    function gW(rr) {
      return rr.flatMap((rr => {
        let {
          sequence: Wr,
          url: or
        } = rr;
        return void 0 === Wr || void 0 === or ? [] : [{
          sequence: Wr,
          url: or
        }]
      }))
    }

    function XW(rr, Wr) {
      return rr < Wr.startMs ? Wr.startMs - rr : rr > Wr.endMs ? 2 * (rr - Wr.endMs) : 0
    }
    class nW {
      constructor(rr, Wr, or, mr) {
        this.data = rr, this.domClock = Wr, this.timeline = or, this.options = mr, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new VW(rr.telemetryChunks, mr.loadTelemetryChunk, (() => {
          this.rebuild()
        }), mr.onTelemetryFailed, mr.telemetryUrls), this.rebuild()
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
      update(rr, Wr) {
        this.telemetry.update(rr, this.timeline, Wr)
      }
      replaceTelemetryUrls(rr) {
        this.telemetry.replaceUrls(rr)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(rr) {
        return this.telemetry.hiddenRanges.some(SW(rr))
      }
      isVideoGapAt(rr) {
        return this.videoGapRanges.some(SW(rr))
      }
      rebuild() {
        const rr = this.telemetry.telemetry,
          Wr = this.telemetry.hiddenRanges;
        var or, mr;
        this.videoGapRanges = Yr(rr.frames, this.data.videoSegments, Wr), null !== this.activity && (or = this.activity.hidden, mr = Wr, or.length === mr.length && or.every(((rr, Wr) => rr.startMs === mr[Wr].startMs && rr.endMs === mr[Wr].endMs))) || (this.activity = {
          hidden: Wr,
          zS: rW(this.data.domEvents, this.domClock, Wr)
        }), this.inactiveRangeList = function(rr, Wr, or, mr) {
          const xr = [...Wr];
          if (rr.length > 0) {
            let Wr = or.startMs;
            for (const Vr of [...rr, {
                startMs: or.endMs,
                endMs: or.endMs
              }]) {
              const rr = Vr.startMs - 1e3;
              rr - Wr >= mr && xr.push({
                startMs: Wr,
                endMs: rr
              }), Wr = Math.max(Wr, Vr.endMs)
            }
          }
          return br(xr).filter((rr => rr.endMs - rr.startMs >= mr))
        }(this.activity.zS, Wr, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(rr) {
          const {
            timeline: Wr
          } = rr;
          return [...WW(rr.domEvents, rr.domClock), ...rr.telemetry.events.filter((rr => {
            let {
              event: Wr
            } = rr;
            return "contextLost" === Wr
          })).map((rr => {
            let {
              atMs: Wr
            } = rr;
            return {
              kind: "graphicsCrash",
              atMs: Wr
            }
          })), ...rr.hidden.map((rr => ({
            kind: "hidden",
            atMs: rr.startMs,
            endMs: rr.endMs
          }))), ...rr.extraMarkers].filter((rr => rr.atMs >= Wr.startMs && rr.atMs <= Wr.endMs && (Wr.contains(rr.atMs) || Wr.contains(rr.atMs - 1)))).sort(((rr, Wr) => rr.atMs - Wr.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: rr,
          extraMarkers: this.data.markers,
          hidden: Wr,
          timeline: this.timeline
        })
      }
    }

    function SW(rr) {
      return Wr => rr >= Wr.startMs && rr < Wr.endMs
    }
    class EW {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (rr, Wr, or) => {
            let {
              replayer: mr
            } = or;
            this.record(rr), Wr && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(mr)
            })))
          }
        }
      }
      settle(rr) {
        const Wr = rr.iframe.contentDocument;
        if (null === Wr || void 0 === Wr || !Wr.documentElement.classList.contains("rrweb-paused")) return;
        const or = rr.getMetaData().startTime + rr.getCurrentTime();
        ! function(rr, Wr, or, mr) {
          for (const xr of rr) {
            const rr = xr.effect,
              Vr = or.get(Wr.getId(rr.target)),
              Zr = void 0 === Vr ? 1 / 0 : mr - Vr,
              dr = Math.min(Math.max(Zr, Number(xr.currentTime)), Number(rr.getComputedTiming().endTime));
            Number.isFinite(dr) && (xr.currentTime = dr)
          }
        }(Wr.getAnimations(), rr.getMirror(), this.addedAt, or)
      }
      record(rr) {
        if (rr.type === cr.d.FullSnapshot) this.addedAt.clear();
        else if (rr.type === cr.d.IncrementalSnapshot && rr.data.source === cr.e.Mutation) {
          for (const {
              id: Wr
            }
            of rr.data.removes) this.addedAt.delete(Wr);
          for (const {
              node: Wr
            }
            of rr.data.adds) this.addedAt.set(Wr.id, rr.timestamp)
        }
      }
    }
    const BW = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      NW = new Set(["srcset", "imagesrcset"]),
      UW = new Set(["to", "from", "by", "values"]),
      zW = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      DW = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      pW = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      KW = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      LW = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      lW = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      QW = /^data:image\/(?!svg)/i,
      FW = "about:invalid";

    function aW(rr, Wr) {
      let {
        hosts: or
      } = Wr, mr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const xr = rr.trim();
      if (/[\\\u0000-\u001f]/.test(xr)) return !1;
      if (!lW.test(xr)) return !0;
      let Vr;
      try {
        Vr = new URL(xr.startsWith("//") ? `https:${xr}` : xr)
      } catch {
        return !1
      }
      return "data:" === Vr.protocol ? mr ? "text/css" !== xr.slice(5).split(/[,;]/)[0].trim().toLowerCase() : QW.test(xr) : "blob:" === Vr.protocol || ("http:" === Vr.protocol || "https:" === Vr.protocol) && or.some((rr => Vr.hostname === rr || Vr.hostname.endsWith(`.${rr}`)))
    }

    function CW(rr, Wr) {
      return rr.replace(DW, (function(rr) {
        for (var or = arguments.length, mr = new Array(or > 1 ? or - 1 : 0), xr = 1; xr < or; xr++) mr[xr - 1] = arguments[xr];
        if (aW(mr.slice(0, 7).find((rr => "string" === typeof rr)), Wr, !0)) return rr;
        const Vr = rr.slice(0, 4).toLowerCase();
        return "url(" === Vr ? `url("${FW}")` : "@imp" === Vr ? `@import "${FW}"` : `"${FW}"`
      }))
    }

    function AW(rr) {
      return LW.test(rr.replace(DW, '""'))
    }

    function fW(rr) {
      let Wr = "between";
      for (let or = 0; or < rr.length; or++) {
        const mr = rr[or];
        if ("/" === mr && "*" === rr[or + 1]) {
          if (or = rr.indexOf("*/", or + 2), -1 === or) return "open";
          or++, Wr = "between"
        } else if ('"' === mr || "'" === mr) {
          for (or++; or < rr.length && rr[or] !== mr && !/[\n\r\f]/.test(rr[or]); or++) "\\" === rr[or] && or++;
          if (or >= rr.length) return "open";
          Wr = "token"
        } else "\\" === mr ? (or++, Wr = "token") : ";" === mr || "{" === mr || "}" === mr ? Wr = "between" : /\s/.test(mr) || (Wr = "token")
      }
      return Wr
    }

    function wW(rr, Wr) {
      const or = CW(rr, Wr);
      if (AW(or) || "open" === fW(or)) return "";
      if (!or.includes("\\")) return or;
      const mr = function(rr) {
        return rr.replace(KW, ((rr, Wr, or) => void 0 !== Wr ? String.fromCodePoint(Math.min(parseInt(Wr, 16), 1114111)) : null !== or && void 0 !== or ? or : ""))
      }(or);
      return CW(mr, Wr) !== mr || AW(mr) ? "" : or
    }

    function OW(rr, Wr) {
      const or = pW.test(rr) ? wW(rr, Wr) : rr;
      return or.split("/* rr_split */").every((rr => "between" === fW(rr))) ? or : ""
    }

    function kW(rr, Wr, or) {
      if ("string" === typeof Wr) {
        const mr = rr.toLowerCase();
        if (zW.has(mr)) return null;
        if (NW.has(mr)) return function(rr, Wr) {
          return rr.split(",").every((rr => {
            const or = rr.trim().split(/\s+/)[0];
            return void 0 === or || "" === or || aW(or, Wr)
          }))
        }(Wr, or) ? Wr : null;
        if (UW.has(mr)) {
          return Wr.split(";").every((rr => aW(rr, or))) ? kW("", Wr, or) : null
        }
        return BW.has(mr) ? aW(Wr, or) ? Wr : null : "_csstext" === mr ? OW(Wr, or) : pW.test(Wr) ? wW(Wr, or) : Wr
      }
      if (Array.isArray(Wr)) return Wr.map((rr => kW("", rr, or)));
      if (null !== Wr && "object" === typeof Wr) {
        const mr = "style" === rr.toLowerCase(),
          xr = {};
        for (const [rr, Zr] of Object.entries(Wr)) xr[rr] = kW(mr ? "" : rr, Zr, or);
        const {
          id: Vr
        } = xr;
        if ("number" === typeof Vr && or.styleTextIds.has(Vr))
          for (const rr of ["textContent", "value"]) {
            const Wr = xr[rr];
            "string" === typeof Wr && (xr[rr] = OW(Wr, or))
          }
        return xr
      }
      return Wr
    }

    function hW(rr, Wr) {
      const or = (rr, mr) => {
        if (null === rr || "object" !== typeof rr) return;
        const xr = rr;
        if (Wr(xr, mr), Array.isArray(xr.childNodes))
          for (const Wr of xr.childNodes) or(Wr, xr.id)
      };
      for (const mr of rr) {
        const rr = mr.data;
        if (mr.type === cr.d.FullSnapshot) or(null === rr || void 0 === rr ? void 0 : rr.node, null);
        else if (mr.type === cr.d.IncrementalSnapshot && Array.isArray(null === rr || void 0 === rr ? void 0 : rr.adds))
          for (const Wr of rr.adds) or(null === Wr || void 0 === Wr ? void 0 : Wr.node, null === Wr || void 0 === Wr ? void 0 : Wr.parentId)
      }
    }

    function cW(rr) {
      const Wr = new Set,
        or = [];
      hW(rr, ((rr, mr) => {
        let {
          id: xr,
          tagName: Vr
        } = rr;
        "number" === typeof xr && ("string" === typeof Vr && "style" === Vr.toLowerCase() && Wr.add(xr), or.push({
          id: xr,
          parentId: mr
        }))
      }));
      const mr = new Set;
      for (const {
          id: xr,
          parentId: Vr
        }
        of or) "number" === typeof Vr && Wr.has(Vr) && mr.add(xr);
      return mr
    }
    const bW = {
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
      GW = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      tW = "(min-width: 0px)",
      eW = "(not (min-width: 0px))",
      IW = /@media\b[^{;]*/gi,
      vW = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      MW = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      JW = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function qW(rr) {
      const Wr = rr.attributes,
        or = null === Wr || void 0 === Wr ? void 0 : Wr.rel,
        mr = null === Wr || void 0 === Wr ? void 0 : Wr.href;
      return "link" === rr.tagName && "string" === typeof or && or.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof mr ? mr : null
    }

    function HW(rr) {
      const Wr = new Map;
      hW(rr, (rr => {
        const or = qW(rr);
        null !== or && Wr.set(rr.id, or)
      }));
      const or = new Map;
      for (const xr of rr) {
        const rr = xr.data;
        if (xr.type === cr.d.IncrementalSnapshot && (null === rr || void 0 === rr ? void 0 : rr.source) === cr.e.Mutation)
          for (const xr of null !== (mr = rr.attributes) && void 0 !== mr ? mr : []) {
            var mr;
            const rr = xr.attributes._cssText,
              Vr = Wr.get(xr.id);
            "string" !== typeof rr || void 0 === Vr || or.has(Vr) || or.set(Vr, rr)
          }
      }
      return or
    }

    function uW(rr, Wr, or) {
      var mr;
      if ("string" === typeof rr) {
        if (!Wr) return rr;
        const mr = function(rr) {
          return rr.replace(MW, "$1-webkit-mask-clip: $3; $2")
        }(rr);
        return null === or.pointer ? mr : function(rr, Wr) {
          return rr.replace(IW, (rr => rr.replace(vW, ((rr, or, mr) => {
            const xr = or.toLowerCase(),
              Vr = bW[Wr][xr];
            if (void 0 === mr) return "none" === Vr ? eW : tW;
            const Zr = mr.toLowerCase();
            return GW[xr].includes(Zr) ? Zr === Vr ? tW : eW : rr
          }))))
        }(mr, or.pointer)
      }
      if (Array.isArray(rr)) {
        let Wr = !1;
        const mr = rr.map((rr => {
          const mr = uW(rr, !1, or);
          return Wr ||= mr !== rr, mr
        }));
        return Wr ? mr : rr
      }
      if (null === rr || "object" !== typeof rr) return rr;
      const xr = function(rr, Wr) {
          const or = rr.attributes,
            mr = qW(rr),
            xr = null !== mr && void 0 === (null === or || void 0 === or ? void 0 : or._cssText) ? Wr.sheets.get(mr) : void 0;
          return void 0 === xr ? rr : {
            ...rr,
            attributes: {
              ...or,
              _cssText: xr
            }
          }
        }(rr, or),
        {
          id: Vr
        } = xr,
        Zr = "number" === typeof Vr && or.styleTextIds.has(Vr);
      let dr = null;
      for (const [Rr, gr] of Object.entries(xr)) {
        const rr = uW(gr, JW.has(Rr) || Zr && ("textContent" === Rr || "value" === Rr), or);
        rr !== gr && (dr ??= {
          ...xr
        }, dr[Rr] = rr)
      }
      return null !== (mr = dr) && void 0 !== mr ? mr : xr
    }
    const TW = "brv-styles",
      YW = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      sW = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${YW.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class yW {
      static create(rr, Wr, or, mr, xr, Vr, Zr, dr) {
        if (!Wr.some((rr => rr.type === cr.d.FullSnapshot))) return null;
        const Rr = function(rr, Wr) {
          const or = {
            sheets: HW(rr),
            styleTextIds: cW(rr),
            pointer: Wr
          };
          return rr.map((rr => {
            if (rr.type !== cr.d.FullSnapshot && rr.type !== cr.d.IncrementalSnapshot) return rr;
            const Wr = uW(rr.data, !1, or);
            return Wr === rr.data ? rr : {
              ...rr,
              data: Wr
            }
          }))
        }(function(rr, Wr) {
          const or = {
            hosts: Wr,
            styleTextIds: cW(rr)
          };
          return rr.map((rr => rr.type === cr.d.Meta ? rr : {
            ...rr,
            data: kW("data", rr.data, or)
          }))
        }(Wr, Vr), or);
        return new yW(rr, Rr, mr, xr, Zr, dr)
      }
      constructor(rr, Wr, or, mr, xr, Vr) {
        var Zr, dr, Rr, gr;
        this.domClock = or, this.canvasSelectors = mr, this.videoLayer = xr, this.replayer = void 0, this.pausedAnimations = new EW, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (Zr = null === (dr = Wr[0]) || void 0 === dr ? void 0 : dr.timestamp) && void 0 !== Zr ? Zr : 0, this.lastDomMs = null !== (Rr = null === (gr = Wr.at(-1)) || void 0 === gr ? void 0 : gr.timestamp) && void 0 !== Rr ? Rr : 0, this.replayer = new cr.k(Wr, {
          root: rr,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: YW
        }), this.replayer.on("resize", (rr => {
          const {
            width: Wr,
            height: or
          } = rr;
          Vr({
            width: Wr,
            height: or
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(rr, Wr) {
        const or = this.domOffsetAt(rr);
        Wr ? this.replayer.play(or) : this.replayer.pause(or), this.lastDomCheckMs = performance.now()
      }
      update(rr, Wr, or) {
        or - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = or, this.placeVideoOverCanvas()), Wr && or - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = or, this.checkDrift(rr))
      }
      setSpeed(rr) {
        this.replayer.setConfig({
          speed: rr
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(rr) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(rr)) - this.firstDomMs)
      }
      checkDrift(rr) {
        const Wr = this.domOffsetAt(rr);
        Wr >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - Wr) > 400 && this.replayer.play(Wr)
      }
      placeVideoOverCanvas() {
        const rr = this.replayer.iframe.contentDocument,
          Wr = null === rr ? null : function(rr, Wr) {
            for (const or of Wr) {
              const Wr = rr.querySelector(or);
              if (null !== Wr) return Wr
            }
            return null
          }(rr, this.canvasSelectors),
          or = this.videoLayer.element;
        null !== Wr ? (or.previousSibling !== Wr && Wr.after(or), or.style.display = "", or.style.left = `${Wr.offsetLeft}px`, or.style.top = `${Wr.offsetTop}px`, or.style.width = `${Wr.offsetWidth}px`, or.style.height = `${Wr.offsetHeight}px`) : or.style.display = "none"
      }
    }
    const iW = {
      width: 1280,
      height: 720
    };
    class PW {
      constructor(rr, Wr) {
        this.root = rr, this.onViewportChanged = Wr, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", rr.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(rr)
      }
      setViewport(rr) {
        var Wr;
        null === rr || rr.width <= 0 || rr.height <= 0 || rr.width === (null === (Wr = this.viewport) || void 0 === Wr ? void 0 : Wr.width) && rr.height === this.viewport.height || (this.viewport = rr, this.element.style.width = `${rr.width}px`, this.element.style.height = `${rr.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var rr;
        const Wr = null !== (rr = this.viewport) && void 0 !== rr ? rr : iW,
          or = this.root.getBoundingClientRect(),
          mr = Math.min(or.width / Wr.width, or.height / Wr.height),
          xr = (or.width - Wr.width * mr) / 2,
          Vr = (or.height - Wr.height * mr) / 2;
        this.element.style.transform = `translate(${xr}px, ${Vr}px) scale(${mr})`
      }
    }
    class jW {
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oW;
        this.urls = void 0, this.urls = new xW(rr, "video URLs", Wr, or)
      }
      reset(rr) {
        this.urls.reset(rr.flatMap((rr => {
          var Wr;
          return null !== (Wr = function(rr) {
            return "url" in rr ? null === rr.url ? null : {
              sequence: rr.sequence,
              url: rr.url
            } : void 0 === rr.partUrls ? null : {
              sequence: rr.sequence,
              partUrls: rr.partUrls
            }
          }(rr)) && void 0 !== Wr ? Wr : []
        })))
      }
      get(rr) {
        return this.urls.get(rr)
      }
      update(rr, Wr, or) {
        this.urls.request(function(rr, Wr, or, mr) {
          return rr.filter((rr => rr.endMs > Wr && rr.startMs < Wr + or && mr(rr.sequence))).map((rr => rr.sequence))
        }(rr, Wr, 12e4 * Math.max(1, or), (rr => this.urls.needs(rr))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function ro(rr, Wr, or) {
      const mr = [];
      let xr = rr.length,
        Vr = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, rr.length)
      }, (() => (async () => {
        for (; Vr < xr;) {
          const dr = Vr++;
          try {
            mr[dr] = await Wr(rr[dr], or)
          } catch (Zr) {
            if (or.aborted) throw Zr;
            console.warn(`Replay video part ${dr} failed to load; playing the parts before it.`, Zr), xr = Math.min(xr, dr)
          }
        }
      })()))), mr.slice(0, xr)
    }

    function Wo(rr) {
      const Wr = [];
      let or = 0;
      for (const Xr of rr) Wr.push(or), or += Xr.byteLength;
      let mr = 0;
      const xr = or => {
          for (; Wr[mr] > or;) mr--;
          for (; mr + 1 < Wr.length && Wr[mr + 1] <= or;) mr++;
          return rr[mr][or - Wr[mr]]
        },
        Vr = rr => xr(rr) * 2 ** 24 + 65536 * xr(rr + 1) + 256 * xr(rr + 2) + xr(rr + 3);
      let Zr = 0,
        dr = !1,
        Rr = !1,
        gr = 0;
      for (; Zr + 8 <= or;) {
        const rr = String.fromCharCode(xr(Zr + 4), xr(Zr + 5), xr(Zr + 6), xr(Zr + 7));
        let Wr = Vr(Zr);
        if (1 === Wr) {
          if (Zr + 16 > or) break;
          Wr = Vr(Zr + 8) * 2 ** 32 + Vr(Zr + 12)
        } else 0 === Wr && (Wr = or - Zr);
        if (Wr < 8 || Zr + Wr > or) break;
        Zr += Wr, "moov" === rr ? dr = !0 : "moof" === rr ? Rr = !0 : "mdat" === rr && Rr ? (Rr = !1, gr = Zr) : !Rr && gr > 0 && (gr = Zr)
      }
      return dr && gr > 0 ? gr : null
    }
    async function oo(rr, Wr) {
      const or = await fetch(rr, {
        signal: Wr
      });
      if (!or.ok) throw new Error(`HTTP ${or.status}`);
      return or.arrayBuffer()
    }
    class mo {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : oo,
          Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = rr, this.capacity = Wr, this.blobs = new Map
      }
      get(rr, Wr) {
        const or = xo(rr, Wr),
          mr = this.blobs.get(or);
        return void 0 === mr ? null : (this.remember(or, mr), mr)
      }
      async load(rr, Wr, or) {
        const mr = await ro(Wr, this.fetchPart, or),
          xr = function(rr) {
            const Wr = rr.map((rr => new Uint8Array(rr))),
              or = Wo(Wr);
            return null === or ? null : new Blob(function(rr, Wr) {
              const or = [];
              let mr = Wr;
              for (const xr of rr) {
                if (mr <= 0) break;
                or.push(xr.byteLength <= mr ? xr : xr.subarray(0, mr)), mr -= xr.byteLength
              }
              return or
            }(Wr, or), {
              type: "video/mp4"
            })
          }(mr);
        return null !== xr && mr.length === Wr.length && this.remember(xo(rr, Wr.length), xr), xr
      }
      remember(rr, Wr) {
        this.blobs.delete(rr), this.blobs.set(rr, Wr), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function xo(rr, Wr) {
      return `${rr}/${Wr}`
    }

    function Vo(rr) {
      const Wr = function(rr) {
        return rr.map(((Wr, or) => {
          const mr = rr[or + 1];
          return void 0 === mr ? Wr.endMs : Math.min(Wr.endMs, mr.startMs)
        }))
      }(rr);
      return rr.map(((rr, or) => ({
        ...rr,
        endMs: Wr[or]
      }))).filter((rr => rr.endMs > rr.startMs))
    }

    function Zo(rr, Wr) {
      let or = 0,
        mr = rr.length - 1;
      for (; or <= mr;) {
        const xr = or + mr >> 1,
          Vr = rr[xr];
        if (Wr < Vr.startMs) mr = xr - 1;
        else {
          if (!(Wr >= Vr.endMs)) return Vr;
          or = xr + 1
        }
      }
      return null
    }

    function Ro(rr, Wr) {
      return (Wr - rr.startMs) / 1e3
    }

    function go(rr) {
      return Math.max(.4, .1 * rr)
    }

    function Xo(rr) {
      return Math.max(.0625, Math.min(16, rr))
    }
    class no {
      constructor(rr, Wr, or, mr, xr, Vr, Zr) {
        this.still = Wr, this.clock = or, this.frameDurationS = mr, this.wallNowMs = xr, this.onLoadFailed = Zr, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new mo, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = Vo(rr), this.segmentUrls = new jW(Vr), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(rr) {
        var Wr, or;
        const mr = null !== (Wr = null !== (or = Zo(this.segments, rr)) && void 0 !== or ? or : this.segments.find((Wr => Wr.startMs > rr))) && void 0 !== Wr ? Wr : this.segments.at(-1);
        return void 0 === mr ? null : {
          width: mr.width,
          height: mr.height
        }
      }
      failedAt(rr) {
        const Wr = Zo(this.segments, rr);
        return null !== Wr && this.failed.has(Wr.sequence)
      }
      replaceSegments(rr, Wr) {
        for (const or of this.slots.values()) this.release(or);
        this.slots.clear(), this.failed.clear(), this.segments = Vo(rr), this.segmentUrls.reset(this.segments), this.still = Wr
      }
      update(rr) {
        var Wr, or;
        this.segmentUrls.update(this.segments, rr, this.clock.speed);
        const mr = Zo(this.segments, rr),
          xr = function(rr, Wr) {
            const or = rr.find((rr => rr.startMs > Wr));
            return void 0 === or ? null : or.startMs - Wr <= ("parts" in or ? 15e3 : 8e3) ? or : null
          }(this.segments, rr);
        this.evictExcept([mr, xr, null !== (Wr = null === (or = this.shown) || void 0 === or ? void 0 : or.segment) && void 0 !== Wr ? Wr : null]), null !== xr && this.getSlot(xr), this.showStill(null === mr ? function(rr, Wr, or) {
          if (null === Wr) return null;
          const mr = rr.at(-1);
          return void 0 === mr ? or >= Wr.atMs - 1e4 ? Wr : null : or >= mr.endMs && Math.abs(Wr.atMs - mr.endMs) <= 1e4 ? Wr : null
        }(this.segments, this.still, rr) : null);
        const Vr = null === mr ? null : this.getSlot(mr);
        if (null !== Vr) {
          this.sync(Vr, Ro(Vr.segment, rr)), Vr.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !Vr.video.seeking && this.show(Vr);
          for (const rr of this.slots.values()) rr === Vr || rr.video.paused || rr.video.pause()
        } else {
          null === mr && this.show(null);
          for (const rr of this.slots.values()) rr.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: rr,
          sumAbsDriftMs: Wr,
          maxAbsDriftMs: or,
          withinOneFrame: mr,
          seeks: xr
        } = this.stats;
        return {
          frames: rr,
          meanAbsDriftMs: 0 === rr ? 0 : Wr / rr,
          maxAbsDriftMs: or,
          withinOneFrame: 0 === rr ? 1 : mr / rr,
          seeks: xr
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
        for (const rr of this.slots.values()) this.release(rr);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(rr, Wr) {
        const {
          video: or
        } = rr;
        if (or.seeking) return;
        const {
          playing: mr,
          speed: xr
        } = this.clock, Vr = mr && xr < 16, Zr = function(rr) {
          let {
            targetS: Wr,
            currentS: or,
            playing: mr,
            speed: xr,
            frameDurationS: Vr
          } = rr;
          const Zr = or - Wr;
          if (!mr) return Math.abs(Zr) > Vr / 2 ? {
            kind: "seek",
            mediaTimeS: Wr
          } : {
            kind: "none"
          };
          if (Math.abs(Zr) > go(xr)) return {
            kind: "seek",
            mediaTimeS: Wr
          };
          if (Math.abs(Zr) < Vr / 4) return {
            kind: "rate",
            playbackRate: Xo(xr)
          };
          const dr = xr - Zr / .5;
          return {
            kind: "rate",
            playbackRate: Xo(Math.max(.5 * xr, Math.min(1.5 * xr, dr)))
          }
        }({
          targetS: Wr,
          currentS: or.currentTime,
          playing: Vr,
          speed: xr,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === Zr.kind) {
          const Wr = this.seekLatencyS * xr,
            dr = mr ? Vr ? Math.min(Wr, go(xr) / 2) : Wr : 0;
          rr.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, Vr && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), or.currentTime = Math.max(0, Zr.mediaTimeS + dr)
        } else "rate" === Zr.kind && Math.abs(or.playbackRate - Zr.playbackRate) > .001 && (or.playbackRate = Zr.playbackRate);
        Vr && or.paused && or.currentTime < or.duration ? (or.playbackRate = Xo(xr), or.play().catch((rr => {
          console.warn("Replay video refused to play.", rr)
        }))) : Vr || or.paused || or.pause()
      }
      getSlot(rr) {
        const Wr = this.slots.get(rr.sequence);
        if (void 0 !== Wr) return Wr;
        const or = "parts" in rr ? this.blobs.get(rr.sequence, rr.parts) : null,
          mr = null === or ? this.segmentUrls.get(rr.sequence) : null;
        if ("pending" === mr) return null;
        if ("failed" === mr) return this.failed.has(rr.sequence) || (console.error(`Replay video segment ${rr.sequence} has no URLs to load.`), this.markFailed(rr)), null;
        const xr = document.createElement("video");
        xr.className = "brv-video", xr.muted = !0, xr.playsInline = !0, xr.preload = "auto", xr.disablePictureInPicture = !0;
        const Vr = {
          segment: rr,
          video: xr,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== or ? this.playBlob(Vr, or) : null !== mr && ("url" in mr ? xr.src = mr.url : this.loadParts(Vr, mr.partUrls)), xr.addEventListener("seeked", (() => {
          if (null !== Vr.seekStartedWallMs) {
            const rr = (this.wallNowMs() - Vr.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, rr), Vr.seekStartedWallMs = null
          }
        })), xr.addEventListener("loadeddata", (() => {
          this.slots.get(rr.sequence) === Vr && this.failed.delete(rr.sequence)
        })), xr.addEventListener("error", (() => {
          this.slots.get(rr.sequence) === Vr && (console.error(`Replay video segment ${rr.sequence} failed to load.`, xr.error), this.markFailed(rr))
        })), this.watchFrames(Vr), this.element.appendChild(xr), this.slots.set(rr.sequence, Vr), Vr
      }
      loadParts(rr, Wr) {
        this.blobs.load(rr.segment.sequence, Wr, rr.abort.signal).then((Wr => {
          if (this.slots.get(rr.segment.sequence) === rr) return null === Wr ? (console.error(`Replay video segment ${rr.segment.sequence} has no playable parts.`), void this.markFailed(rr.segment)) : void this.playBlob(rr, Wr)
        }), (Wr => {
          this.slots.get(rr.segment.sequence) === rr && (console.error(`Replay video segment ${rr.segment.sequence} failed to load.`, Wr), this.markFailed(rr.segment))
        }))
      }
      playBlob(rr, Wr) {
        rr.objectUrl = URL.createObjectURL(Wr), rr.video.src = rr.objectUrl
      }
      markFailed(rr) {
        this.failed.add(rr.sequence), this.onLoadFailed()
      }
      showStill(rr) {
        const Wr = null !== rr && rr.url !== this.failedStillUrl ? rr : null;
        null !== Wr && this.stillImage.getAttribute("src") !== Wr.url && (this.stillImage.src = Wr.url);
        const or = null !== Wr && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        or !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", or), this.stillShown = or)
      }
      show(rr) {
        var Wr;
        this.shown !== rr && (null === (Wr = this.shown) || void 0 === Wr || Wr.video.classList.remove("brv-video-shown"), null === rr || void 0 === rr || rr.video.classList.add("brv-video-shown"), this.shown = rr)
      }
      evictExcept(rr) {
        for (const [Wr, or] of this.slots) rr.includes(or.segment) || (this.release(or), this.slots.delete(Wr))
      }
      release(rr) {
        this.shown === rr && (this.shown = null), rr.abort.abort(), rr.video.pause(), rr.video.removeAttribute("src"), rr.video.load(), rr.video.remove(), null !== rr.objectUrl && URL.revokeObjectURL(rr.objectUrl)
      }
      watchFrames(rr) {
        const {
          video: Wr
        } = rr;
        if ("function" !== typeof Wr.requestVideoFrameCallback) return;
        const or = (mr, xr) => {
          if (!this.slots.has(rr.segment.sequence)) return;
          const Vr = Wr.ownerDocument.defaultView,
            Zr = null === Vr ? 0 : Vr.performance.timeOrigin - performance.timeOrigin,
            dr = Ro(rr.segment, this.clock.timeAtWall(xr.expectedDisplayTime + Zr)),
            Rr = this.lastPresented,
            gr = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== Rr && Rr.slot === rr && gr && this.clock.playing && xr.mediaTime > Rr.mediaTimeS) {
            const rr = Math.abs(function(rr, Wr, or) {
              return or < rr ? 1e3 * (or - rr) : 1e3 * Math.max(0, or - Wr)
            }(Rr.mediaTimeS, xr.mediaTime, Rr.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += rr, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, rr), rr <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: rr,
            mediaTimeS: xr.mediaTime,
            clockMediaTimeS: dr
          }, Wr.requestVideoFrameCallback(or)
        };
        Wr.requestVideoFrameCallback(or)
      }
    }
    const So = 1 / 30,
      Eo = ["#noa-canvas", "#noa-container"];
    class Bo {
      constructor(rr, Wr) {
        var or, mr, xr, Vr, Zr, dr, Rr, gr;
        let Xr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.yn = () => {
          this.frame = requestAnimationFrame(this.yn);
          const rr = performance.now();
          this.applySkips();
          const Wr = this.clock.timeMs();
          this.annotations.update(Wr, this.clock.speed), this.videoLayer.update(Wr), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(Wr)) : this.domLayer.update(Wr, this.clock.playing, rr);
          const or = this.getState();
          (null === this.lastState || function(rr, Wr) {
            return Object.keys(rr).some((or => "positionMs" === or ? Math.floor(rr.positionMs / 1e3) !== Math.floor(Wr.positionMs / 1e3) : rr[or] !== Wr[or]))
          }(or, this.lastState)) && this.emitState(or)
        };
        const nr = () => performance.now();
        this.lowFps = null !== (or = Xr.lowFps) && void 0 !== or ? or : 25;
        const Sr = new Mr(Wr.domEvents);
        this.timeline = new Gr(Wr.windows.length > 0 ? Wr.windows : [er(Wr, Sr)]), this.chapters = [...Wr.chapters].sort(((rr, Wr) => rr.startMs - Wr.startMs)), this.annotations = new nW(Wr, Sr, this.timeline, {
          inactivityThresholdMs: null !== (mr = Xr.inactivityThresholdMs) && void 0 !== mr ? mr : 1e4,
          loadTelemetryChunk: null !== (xr = Xr.loadTelemetryChunk) && void 0 !== xr ? xr : null,
          telemetryUrls: null !== (Vr = Xr.telemetryUrls) && void 0 !== Vr ? Vr : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new mW(null !== (Zr = Xr.refreshUrls) && void 0 !== Zr ? Zr : null, (rr => {
          this.videoLayer.replaceSegments(tr(rr.videoSegments), rr.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(rr.telemetryChunks)
        })), this.clock = new Ir(this.timeline.startMs, nr), this.stage = new PW(rr, (() => {
          var rr;
          null === (rr = this.domLayer) || void 0 === rr || rr.invalidateCanvasRect()
        })), this.videoLayer = new no(tr(Wr.videoSegments), Wr.still, this.clock, So, nr, null !== (dr = Xr.segmentUrls) && void 0 !== dr ? dr : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = yW.create(this.stage.element, Wr.domEvents, Wr.recordedPointer, Sr, null !== (Rr = Xr.canvasSelectors) && void 0 !== Rr ? Rr : Eo, null !== (gr = Xr.resourceHosts) && void 0 !== gr ? gr : [], this.videoLayer, (rr => {
          this.stage.setViewport(rr)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.yn()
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
      subscribe(rr) {
        return this.listeners.add(rr), rr(this.getState()), () => {
          this.listeners.delete(rr)
        }
      }
      getState() {
        const rr = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(rr),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(rr),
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
      seekToPosition(rr) {
        this.seekToTime(this.timeline.toTime(rr))
      }
      seekBy(rr) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + rr)
      }
      stepFrame(rr) {
        this.clock.pause(), this.seekBy(rr * So * 1e3)
      }
      setSpeed(rr) {
        var Wr;
        this.clock.setSpeed(rr), null === (Wr = this.domLayer) || void 0 === Wr || Wr.setSpeed(rr), this.emit()
      }
      setSkipInactive(rr) {
        this.skipInactive = rr, this.emit()
      }
      goToChapter(rr) {
        const Wr = this.clock.timeMs(),
          or = 1 === rr ? this.chapters.find((rr => rr.startMs > Wr + 500)) : this.chapters.findLast((rr => rr.startMs < Wr - 2e3));
        void 0 !== or && this.seekToTime(or.startMs)
      }
      destroy() {
        var rr;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (rr = this.domLayer) || void 0 === rr || rr.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(rr) {
        return this.annotations.isHiddenAt(rr) ? "tabHidden" : this.videoLayer.failedAt(rr) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(rr) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var rr;
        if (!this.clock.playing) return;
        const Wr = this.clock.timeMs(),
          or = this.timeline.nextPlayableTime(Wr);
        if (null === or) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const mr = this.skipInactive ? this.annotations.inactiveRanges.find((rr => or >= rr.startMs && or < rr.endMs - 500)) : void 0,
          xr = null !== (rr = null === mr || void 0 === mr ? void 0 : mr.endMs) && void 0 !== rr ? rr : or;
        xr !== Wr && this.seekToTime(xr)
      }
      seekToTime(rr) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, rr))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var rr;
        null === (rr = this.domLayer) || void 0 === rr || rr.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(rr) {
        this.lastState = rr;
        for (const Wr of this.listeners) Wr(rr)
      }
    }
    const No = 2500,
      Uo = 5;

    function zo(rr) {
      let {
        label: Wr,
        held: or,
        wide: mr = !1
      } = rr;
      return (0, Ur.jsx)("span", {
        className: `brv-key${or?" brv-key-held":""}${mr?" brv-key-wide":""}`,
        children: Wr
      })
    }
    const Do = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function po(rr) {
      const [Wr, or] = (0, mr.useState)({
        bits: 0,
        presses: []
      });
      return (0, mr.useEffect)((() => {
        let Wr = 0,
          mr = "";
        const xr = () => {
          Wr = requestAnimationFrame(xr);
          const Vr = rr.timeline.toTime(rr.getPositionMs()),
            {
              actions: Zr,
              keys: dr
            } = rr.input,
            Sr = function(rr, Wr) {
              const or = gr(rr, Wr);
              return or < 0 ? 0 : rr[or].bits
            }(Zr, Vr),
            Er = function(rr, Wr, or, mr) {
              const xr = Math.floor(Wr / or) * or,
                Vr = new Map;
              for (let Zr = gr(rr, xr + or); Zr >= 0 && rr[Zr].atMs >= xr; Zr--) {
                const Wr = rr[Zr];
                if (!Wr.down || !Wr.inPlay || Wr.atMs === xr + or) continue;
                const mr = {
                    code: Wr.code,
                    unbound: Rr(Wr)
                  },
                  dr = Xr(mr),
                  gr = Vr.get(dr);
                void 0 === gr ? Vr.set(dr, {
                  key: mr,
                  presses: 1
                }) : gr.presses++
              }
              return [...Vr].sort(((rr, Wr) => nr([rr[0], rr[1].presses], [Wr[0], Wr[1].presses]))).slice(0, mr).map((rr => {
                let [, {
                  key: Wr
                }] = rr;
                return Wr
              }))
            }(dr, Vr, No, Uo),
            Br = `${Sr};${Er.map((rr=>Xr(rr))).join(",")}`;
          Br !== mr && (mr = Br, or({
            bits: Sr,
            presses: Er
          }))
        };
        return xr(), () => {
          cancelAnimationFrame(Wr)
        }
      }), [rr]), Wr
    }

    function Ko(rr) {
      let {
        controller: Wr,
        labels: or
      } = rr;
      const {
        bits: mr,
        presses: xr
      } = po(Wr), Vr = rr => function(rr, Wr) {
        return 0 !== (rr & 1 << Zr.indexOf(Wr))
      }(mr, rr);
      return (0, Ur.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, Ur.jsx)("div", {
          className: "brv-input-slot",
          children: xr.map((rr => {
            const Wr = Er(rr.code);
            return (0, Ur.jsx)("span", {
              className: rr.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: rr.unbound ? or.unboundKey(Wr) : Wr
            }, Xr(rr))
          }))
        }), (0, Ur.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, Ur.jsxs)("div", {
            className: "brv-keys",
            children: [(0, Ur.jsx)("div", {
              className: "brv-keys-row",
              children: (0, Ur.jsx)(zo, {
                label: "W",
                held: Vr("forward")
              })
            }), (0, Ur.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, Ur.jsx)(zo, {
                label: "A",
                held: Vr("left")
              }), (0, Ur.jsx)(zo, {
                label: "S",
                held: Vr("backward")
              }), (0, Ur.jsx)(zo, {
                label: "D",
                held: Vr("right")
              })]
            }), (0, Ur.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, Ur.jsx)(zo, {
                label: "Shift",
                held: Vr("sprint")
              }), (0, Ur.jsx)(zo, {
                label: "Ctrl",
                held: Vr("crouch")
              }), (0, Ur.jsx)(zo, {
                label: "Space",
                held: Vr("jump"),
                wide: !0
              })]
            })]
          }), (0, Ur.jsx)("div", {
            className: "brv-mouse",
            children: Do.map((rr => {
              let {
                action: Wr,
                className: or
              } = rr;
              return (0, Ur.jsx)("span", {
                className: `${or}${Vr(Wr)?" brv-key-held":""}`
              }, Wr)
            }))
          })]
        })]
      })
    }
    const Lo = {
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
      fps: rr => `${rr} FPS`,
      keys: "Keys",
      unboundKey: rr => `${rr} does nothing here`,
      unboundKeys: rr => `${rr} did nothing`
    };

    function Qo(rr) {
      let {
        path: Wr
      } = rr;
      return (0, Ur.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, Ur.jsx)("path", {
          d: Wr
        })
      })
    }
    const Fo = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function ao(rr) {
      let {
        label: Wr,
        onClick: or,
        children: mr
      } = rr;
      return (0, Ur.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: Wr,
        "aria-label": Wr,
        onClick: or,
        children: mr
      })
    }

    function Co(rr) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === rr ? document.exitFullscreen() : rr.requestFullscreen()).catch((rr => {
        console.warn("Couldn't toggle fullscreen.", rr)
      }))
    }

    function Ao(rr) {
      let {
        data: Wr,
        className: or,
        autoPlay: xr = !1,
        options: Vr,
        labels: Zr = Lo,
        onController: dr
      } = rr;
      const Rr = (0, mr.useRef)(null),
        gr = (0, mr.useRef)(null),
        Xr = (0, mr.useRef)(Vr);
      Xr.current = Vr;
      const nr = (0, mr.useRef)(xr);
      nr.current = xr;
      const Sr = (0, mr.useRef)(dr);
      Sr.current = dr;
      const [Er, Br] = (0, mr.useState)(null), [Nr, zr] = (0, mr.useState)(null), [pr, Kr] = (0, mr.useState)(!0), Lr = () => {
        Kr((rr => !rr))
      };
      (0, mr.useEffect)((() => {
        var rr;
        ! function(rr) {
          if (null !== rr.getElementById(TW)) return;
          const Wr = rr.createElement("style");
          Wr.id = TW, Wr.textContent = sW, rr.head.appendChild(Wr)
        }(document);
        const or = new Bo(Rr.current, Wr, Xr.current),
          mr = or.subscribe(zr);
        return Br(or), null === (rr = Sr.current) || void 0 === rr || rr.call(Sr, or), nr.current && or.play(), gr.current.focus({
          preventScroll: !0
        }), () => {
          var rr;
          mr(), or.destroy(), null === (rr = Sr.current) || void 0 === rr || rr.call(Sr, null)
        }
      }), [Wr]);
      const Qr = null !== Er && Er.input.inputRecorded,
        Fr = null === Er || null === Nr ? void 0 : Er.chapters.findLast((rr => Er.timeline.toPosition(rr.startMs) <= Nr.positionMs));
      return (0, Ur.jsxs)("div", {
        ref: gr,
        className: void 0 === or ? "brv-player" : `brv-player ${or}`,
        tabIndex: 0,
        onKeyDown: rr => {
          if (rr.target instanceof HTMLSelectElement) return;
          if (" " === rr.key && rr.target !== rr.currentTarget && rr.target instanceof HTMLButtonElement) return;
          const Wr = function(rr) {
            let {
              key: Wr,
              shiftKey: or,
              ctrlKey: mr,
              metaKey: xr,
              altKey: Vr
            } = rr;
            if (mr || xr || Vr) return null;
            const Zr = Number(Wr) - 1;
            if (/^[1-9]$/.test(Wr) && Zr < hr.length) return {
              type: "setSpeed",
              speed: hr[Zr]
            };
            switch (Wr.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: or ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: or ? 1e3 : 5e3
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
                  type: "chapter", direction: or ? -1 : 1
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
          }(rr);
          null !== Wr && null !== Er && null !== Nr && (rr.preventDefault(), function(rr, Wr, or, mr) {
            switch (Wr.type) {
              case "togglePlay":
                rr.togglePlay();
                break;
              case "seekBy":
                rr.seekBy(Wr.deltaMs);
                break;
              case "stepFrame":
                rr.stepFrame(Wr.direction);
                break;
              case "setSpeed":
                rr.setSpeed(Wr.speed);
                break;
              case "chapter":
                rr.goToChapter(Wr.direction);
                break;
              case "toggleSkipInactive":
                rr.setSkipInactive(!or.skipInactive);
                break;
              case "toggleFullscreen":
                Co(mr.root);
                break;
              case "toggleKeys":
                mr.toggleKeys()
            }
          }(Er, Wr, Nr, {
            root: rr.currentTarget,
            toggleKeys: Lr
          }))
        },
        children: [(0, Ur.jsxs)("div", {
          ref: Rr,
          className: "brv-viewport",
          onClick: () => {
            null === Er || void 0 === Er || Er.togglePlay()
          },
          children: [null !== Nr && null !== Nr.notice && (0, Ur.jsx)("div", {
            className: "brv-overlay",
            children: Zr[Nr.notice]
          }), null !== Er && pr && Qr && (0, Ur.jsx)(Ko, {
            controller: Er,
            labels: Zr
          })]
        }), null !== Er && null !== Nr && (0, Ur.jsxs)(Ur.Fragment, {
          children: [(0, Ur.jsx)(lr, {
            controller: Er,
            frames: Er.frames,
            input: Er.input,
            markers: Er.markers,
            inactiveRanges: Er.inactiveRanges,
            videoGaps: Er.videoGaps,
            labels: Zr
          }), Er.chapters.length > 1 && (0, Ur.jsx)("div", {
            className: "brv-chapters",
            children: Er.chapters.map((rr => (0, Ur.jsxs)("button", {
              type: "button",
              className: rr === Fr ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                Er.seekToPosition(Er.timeline.toPosition(rr.startMs))
              },
              children: [rr.label, " \xb7 ", Dr(rr.endMs - rr.startMs)]
            }, rr.startMs)))
          }), (0, Ur.jsxs)("div", {
            className: "brv-controls",
            children: [(0, Ur.jsx)(ao, {
              label: Nr.playing ? Zr.pause : Zr.play,
              onClick: () => {
                Er.togglePlay()
              },
              children: (0, Ur.jsx)(Qo, {
                path: Nr.playing ? Fo.pause : Fo.play
              })
            }), (0, Ur.jsxs)("span", {
              className: "brv-time",
              children: [Dr(Nr.positionMs), " / ", Dr(Nr.durationMs)]
            }), (0, Ur.jsx)("select", {
              className: "brv-speed",
              value: Nr.speed,
              title: `${Zr.speed} (1-${hr.length})`,
              "aria-label": Zr.speed,
              onChange: rr => {
                Er.setSpeed(Number(rr.target.value))
              },
              children: hr.map((rr => (0, Ur.jsxs)("option", {
                value: rr,
                children: [rr, "x"]
              }, rr)))
            }), (0, Ur.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": Nr.skipInactive,
              title: `${Zr.skipInactive} (S)`,
              onClick: () => {
                Er.setSkipInactive(!Nr.skipInactive)
              },
              children: [(0, Ur.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), Zr.skipInactive]
            }), Qr && (0, Ur.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": pr,
              title: `${Zr.keys} (I)`,
              onClick: Lr,
              children: [(0, Ur.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), Zr.keys]
            }), document.fullscreenEnabled && (0, Ur.jsx)(ao, {
              label: Zr.fullscreen,
              onClick: () => {
                Co(gr.current)
              },
              children: (0, Ur.jsx)(Qo, {
                path: Fo.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var fo = or(7246);
    const wo = ["bloxd.io", window.location.hostname];

    function Oo(rr) {
      let {
        gameAnalyticsId: Wr,
        recordingId: or,
        userContext: xr,
        autoPlay: Vr
      } = rr;
      const {
        t: Zr
      } = (0, Fr.v)(), [dr, Rr] = (0, mr.useState)({
        status: "loading"
      }), [gr, Xr] = (0, mr.useState)(0), nr = (0, mr.useMemo)((() => function(rr) {
        return {
          play: rr("studio:replayPlay"),
          pause: rr("studio:replayPause"),
          speed: rr("studio:replaySpeed"),
          skipInactive: rr("studio:replaySkipIdle"),
          fullscreen: rr("studio:replayFullscreen"),
          tabHidden: rr("studio:replayTabHidden"),
          videoFailed: rr("studio:replayVideoFailed"),
          nothingToShow: rr("studio:replayNothingToShow"),
          videoGap: rr("studio:replayVideoGap"),
          error: rr("general:error"),
          graphicsCrash: rr("studio:replayMarkerGraphicsCrash"),
          death: rr("studio:replayMarkerDeath"),
          fps: Wr => rr("studio:replayFps", {
            fps: Wr
          }),
          keys: rr("studio:replayKeys"),
          unboundKey: Wr => rr("studio:replayUnboundKey", {
            key: Wr
          }),
          unboundKeys: Wr => rr("studio:replayUnboundKeys", {
            keys: Wr
          })
        }
      }(Zr)), [Zr]), Sr = (0, mr.useMemo)((() => ({
        resourceHosts: wo,
        loadTelemetryChunk: wr.B,
        refreshUrls: async () => (0, wr.s)(await fo.c.getReplay(xr, Wr, or)),
        segmentUrls: {
          load: async rr => (await fo.c.getReplaySegmentUrls(xr, Wr, or, rr, [])).videoSegments,
          maxSequences: kr.b
        },
        telemetryUrls: {
          load: async rr => (await fo.c.getReplaySegmentUrls(xr, Wr, or, [], rr)).telemetrySegments,
          maxSequences: kr.d
        }
      })), [Wr, or]);
      return (0, mr.useEffect)((() => {
        let rr = !1;
        return Rr({
          status: "loading"
        }), (0, wr.C)({
          getReplay: () => fo.c.getReplay(xr, Wr, or),
          loadDomEvents: wr.z,
          onPreparing: () => {
            Rr({
              status: "preparing"
            })
          },
          wait: rr => new Promise((Wr => {
            setTimeout(Wr, rr)
          })),
          isCancelled: () => rr
        }).then((Wr => {
          if (!rr && null !== Wr) {
            const rr = (0, wr.v)(Wr.replay, Wr.domEvents, (rr => Zr("studio:replayVisit", {
              number: rr
            })));
            Rr({
              status: "loaded",
              value: rr
            })
          }
        })).catch((Wr => {
          console.error("Failed to load studio replay", Wr), rr || Rr({
            status: "error",
            message: (0, wr.n)(Wr, Zr("studio:replayLoadFailed"))
          })
        })), () => {
          rr = !0
        }
      }), [Wr, or, gr]), "loading" === dr.status ? (0, Ur.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, Ur.jsx)(Cr.d, {})
      }) : "preparing" === dr.status ? (0, Ur.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, Ur.jsx)(Cr.d, {}), Zr("studio:replayPreparing")]
      }) : "error" === dr.status ? (0, Ur.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [dr.message, (0, Ur.jsx)(Ar.cb, {
          onClick: () => {
            Xr((rr => rr + 1))
          },
          children: Zr("general:tryAgain")
        })]
      }) : (0, Ur.jsx)(Ao, {
        className: "StudioReplayPlayer",
        data: dr.value,
        labels: nr,
        options: Sr,
        autoPlay: Vr || gr > 0
      })
    }

    function ko(rr) {
      let {
        onPlay: Wr
      } = rr;
      const {
        t: or
      } = (0, Fr.v)();
      return (0, Ur.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": or("general:play"),
        onClick: Wr,
        children: (0, Ur.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, Ur.jsx)(fr.e, {
            name: "play"
          })
        })
      })
    }
    const ho = wr.Q.replay,
      co = wr.Q.filters,
      bo = wr.Q.endedAt,
      Go = {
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
      to = {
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

    function eo(rr) {
      let {
        item: Wr,
        selected: or,
        onSelect: mr
      } = rr;
      const {
        t: xr
      } = (0, Fr.v)(), Zr = (0, wr.o)(Wr);
      return (0, Ur.jsxs)("button", {
        type: "button",
        className: Vr()("StudioReplayListItem", {
          StudioReplayListItemSelected: or
        }),
        onClick: mr,
        children: [(0, Ur.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, Ur.jsx)("span", {
            children: (0, wr.l)(Wr.startedAtMs)
          }), (0, Ur.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: Dr(Wr.inGameDurationMs)
          })]
        }), Zr.length > 0 && (0, Ur.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: Zr.map((rr => (0, Ur.jsx)("span", {
            className: Vr()("StudioReplayTag", `StudioReplayTag-${rr}`),
            children: xr(to[rr])
          }, rr)))
        })]
      })
    }

    function Io(rr) {
      let {
        gameAnalyticsId: Wr,
        userContext: or,
        availability: mr
      } = rr;
      const {
        t: xr
      } = (0, Fr.v)();
      return "on" === mr ? (0, Ur.jsx)(vo, {
        gameAnalyticsId: Wr,
        userContext: or
      }) : "failed" === mr ? (0, Ur.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Ur.jsx)(fr.e, {
          name: "face-dizzy"
        }), xr("studio:replaysStartFailed"), (0, Ur.jsx)(Ar.cb, {
          onClick: () => {
            Qr.b.startNow()
          },
          children: xr("general:tryAgain")
        })]
      }) : (0, Ur.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, Ur.jsx)(Cr.d, {})
      })
    }

    function vo(rr) {
      var Wr, or;
      let {
        gameAnalyticsId: xr,
        userContext: Zr
      } = rr;
      const {
        t: dr
      } = (0, Fr.v)(), Rr = function(rr, Wr) {
        const {
          t: or
        } = (0, Fr.v)(), [xr, Vr] = (0, mr.useState)({
          status: "loading"
        });
        return (0, mr.useEffect)((() => {
          let mr = !1;
          return Vr({
            status: "loading"
          }), fo.c.listReplays(Wr, rr).then((rr => {
            mr || Vr({
              status: "loaded",
              value: rr
            })
          })).catch((rr => {
            console.error("Failed to list studio replays", rr), mr || Vr({
              status: "error",
              message: (0, wr.n)(rr, or("studio:replaysLoadFailed"))
            })
          })), () => {
            mr = !0
          }
        }), [rr]), xr
      }(xr, Zr), [gr, Xr] = (0, ar.r)(), nr = (0, wr.L)(gr.get(co)), Sr = (0, wr.I)(gr.get(bo)), Er = gr.get(ho), Br = "loaded" === Rr.status ? (0, wr.c)(Rr.value.recordings, nr, Sr) : [], Nr = "loaded" === Rr.status ? (0, wr.R)(Rr.value.recordings, Br, Er) : [], zr = null !== (Wr = null !== Er && void 0 !== Er ? Er : null === (or = Nr[0]) || void 0 === or ? void 0 : or.recordingId) && void 0 !== Wr ? Wr : null, [Dr, pr] = (0, mr.useState)(Er), [Kr, Lr] = (0, mr.useState)(!1), lr = (0, mr.useRef)(null), Qr = (0, mr.useRef)(null !== Er), kr = (0, mr.useRef)(null);

      function hr(rr) {
        rr === Dr && rr === zr || (kr.current = null, Qr.current = !0, Lr(!0), pr(rr), Xr((Wr => {
          (0, ar.k)(Wr, ho, rr)
        }), {
          push: !0
        }))
      }

      function cr(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        zr !== Dr && (kr.current = zr), Xr((or => {
          (0, ar.k)(or, ho, zr), (0, ar.k)(or, co, (0, wr.i)(rr)), Wr && (0, ar.k)(or, bo, null)
        }))
      }
      if ((0, mr.useEffect)((() => {
          null !== Er && Er !== kr.current && pr(Er)
        }), [Er]), (0, mr.useEffect)((() => {
          Qr.current && null !== lr.current && (Qr.current = !1, lr.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [Dr, Rr.status]), "loading" === Rr.status) return (0, Ur.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, Ur.jsx)(Cr.d, {})
      });
      if ("error" === Rr.status) return (0, Ur.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Ur.jsx)(fr.e, {
          name: "face-dizzy"
        }), Rr.message]
      });
      const {
        recordings: br,
        dailyQuota: Gr
      } = Rr.value;
      if (0 === br.length) return (0, Ur.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Ur.jsx)(fr.e, {
          name: "video"
        }), dr(0 === Gr ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const tr = wr.N.filter((rr => br.some((Wr => (0, wr.E)(Wr, rr))))),
        er = zr !== Dr;
      return (0, Ur.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, Ur.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== Sr && (0, Ur.jsxs)(Ar.cb, {
            active: !0,
            onClick: () => {
              cr(nr, !0)
            },
            children: [dr("studio:replaysFilterEndedAt", {
              minutes: (0, Or.x)(Sr.minute, Sr.orLonger ? Sr.minute : 1 / 0)
            }), (0, Ur.jsx)(fr.e, {
              name: "xmark"
            })]
          }), tr.map((rr => (0, Ur.jsx)(Ar.cb, {
            active: nr.includes(rr),
            onClick: () => {
              ! function(rr) {
                cr(nr.includes(rr) ? nr.filter((Wr => Wr !== rr)) : [...nr, rr])
              }(rr)
            },
            children: dr(Go[rr])
          }, rr))), Gr > 0 && (0, Ur.jsx)("span", {
            className: "StudioReplaysQuota",
            children: dr("studio:replaysQuota", {
              count: Gr
            })
          })]
        }), (0, Ur.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, Ur.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === Br.length && (0, Ur.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [dr("studio:replaysNoMatch"), (0, Ur.jsx)(Ar.cb, {
                onClick: () => {
                  cr([], !0)
                },
                children: dr("studio:replaysClearFilters")
              })]
            }), Nr.map((rr => (0, Ur.jsx)(eo, {
              item: rr,
              selected: rr.recordingId === zr,
              onSelect: () => {
                hr(rr.recordingId)
              }
            }, rr.recordingId)))]
          }), null !== zr && (0, Ur.jsxs)("div", {
            ref: lr,
            className: Vr()("StudioReplayViewer", {
              StudioReplayViewerWaiting: er
            }),
            children: [!er && (0, Ur.jsx)(Oo, {
              gameAnalyticsId: xr,
              recordingId: zr,
              userContext: Zr,
              autoPlay: Kr
            }, zr), er && (0, Ur.jsx)(ko, {
              onPlay: () => {
                hr(zr)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);