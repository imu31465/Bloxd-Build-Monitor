export const id = 335;
export const ids = [335];
export const modules = {
  44928: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      default: () => Cj
    });
    var le = je(69),
      Me = je(1315),
      ae = je.n(Me);
    const Re = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      ne = 3e3;

    function Ye(ee) {
      return ee.down && ee.inPlay && !ee.bound
    }

    function re(ee, Qe) {
      let je = 0,
        le = ee.length;
      for (; je < le;) {
        const Me = je + le >> 1;
        ee[Me].atMs <= Qe ? je = Me + 1 : le = Me
      }
      return je - 1
    }

    function oe(ee) {
      let {
        code: Qe,
        unbound: je
      } = ee;
      return `${Qe}:${je}`
    }

    function Ke(ee, Qe) {
      return Qe[1] - ee[1] || (ee[0] < Qe[0] ? -1 : 1)
    }
    const ie = {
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

    function Ae(ee) {
      var Qe;
      const je = ie[ee];
      if (void 0 !== je) return je;
      const le = null !== (Qe = /^(?:Key|Digit)(.)$/.exec(ee)) && void 0 !== Qe ? Qe : /^Numpad(.+)$/.exec(ee);
      return null !== le ? ee.startsWith("Numpad") ? `Num ${le[1]}` : le[1] : ee
    }
    const we = 250,
      fe = 60;
    var Ne = je(1515);
    const Pe = 6;

    function me(ee) {
      const Qe = Math.max(0, Math.floor(ee / 1e3)),
        je = Math.floor(Qe / 3600),
        le = Math.floor(Qe % 3600 / 60),
        Me = String(Qe % 60).padStart(2, "0");
      return je > 0 ? `${je}:${String(le).padStart(2,"0")}:${Me}` : `${le}:${Me}`
    }

    function pe(ee, Qe) {
      return getComputedStyle(ee).getPropertyValue(Qe).trim()
    }

    function ce(ee, Qe) {
      switch (ee.kind) {
        case "note":
          return ee.label;
        case "hidden":
          return Qe.tabHidden;
        default:
          return Qe[ee.kind]
      }
    }

    function ve(ee) {
      let {
        draw: Qe,
        className: je
      } = ee;
      const Me = (0, le.useRef)(null);
      return (0, le.useEffect)((() => {
        const ee = Me.current,
          je = ee.getContext("2d");
        if (null === Qe || null === je) return;
        const {
          clientWidth: le,
          clientHeight: ae
        } = ee, Re = window.devicePixelRatio;
        ee.width = Math.round(le * Re), ee.height = Math.round(ae * Re), je.setTransform(Re, 0, 0, Re, 0, 0), Qe(je, le, ae, ee)
      }), [Qe]), (0, Ne.jsx)("canvas", {
        ref: Me,
        className: je
      })
    }

    function Se(ee) {
      let {
        controller: Qe,
        frames: je,
        input: Me,
        markers: ae,
        inactiveRanges: Re,
        videoGaps: re,
        labels: oe
      } = ee;
      const {
        timeline: ie
      } = Qe, Se = (0, le.useRef)(null), [he, Ge] = (0, le.useState)(0), [Fe, ge] = (0, le.useState)(null), te = (0, le.useRef)(null), Be = Math.max(1, ie.durationMs);
      ! function(ee, Qe, je) {
        (0, le.useEffect)((() => {
          let le = 0,
            Me = NaN;
          const ae = () => {
            var Re;
            le = requestAnimationFrame(ae);
            const ne = (null !== (Re = Qe.current) && void 0 !== Re ? Re : ee.getPositionMs()) / Math.max(1, ee.timeline.durationMs) * 100;
            ne !== Me && (Me = ne, je.current.style.setProperty("--brv-position", `${ne}%`))
          };
          return ae(), () => {
            cancelAnimationFrame(le)
          }
        }), [ee])
      }(Qe, te, Se), (0, le.useEffect)((() => {
        const ee = Se.current,
          Qe = new ResizeObserver((() => {
            Ge(ee.clientWidth)
          }));
        return Qe.observe(ee), () => {
          Qe.disconnect()
        }
      }), []);
      const ze = (0, le.useMemo)((() => 0 === he ? null : function(ee, Qe, je) {
          const le = Math.max(1, Math.min(je, Math.floor(Qe.durationMs / we))),
            Me = Qe.durationMs / le,
            ae = new Array(le).fill(0);
          for (const Re of ee) Qe.contains(Re.atMs) && ae[Math.min(le - 1, Math.floor(Qe.toPosition(Re.atMs) / Me))]++;
          return {
            bucketMs: Me,
            fps: ae.map((ee => 0 === ee ? null : 1e3 * ee / Me))
          }
        }(je, ie, Math.round(he))), [je, ie, he]),
        Le = Qe.lowFps,
        Te = (0, le.useMemo)((() => null === ze ? null : (ee, Qe, je, le) => {
          ! function(ee, Qe, je, le, Me, ae) {
            ee.clearRect(0, 0, je, le);
            const Re = je / Qe.fps.length;
            Qe.fps.forEach(((Qe, je) => {
              if (null === Qe) return;
              const ne = Math.max(1, Math.min(Qe, fe) / fe * le);
              ee.fillStyle = Qe < Me ? ae.lowFps : ae.fps, ee.fillRect(je * Re, le - ne, Math.max(1, Re), ne)
            }))
          }(ee, ze, Qe, je, Le, {
            fps: pe(le, "--brv-fps"),
            lowFps: pe(le, "--brv-low-fps")
          })
        }), [ze, Le]),
        Ue = (0, le.useMemo)((() => {
          if (0 === he || !Me.inputRecorded) return null;
          const ee = function(ee, Qe, je) {
            const le = Math.max(1, Qe.durationMs) / je,
              Me = new Array(je).fill(0),
              ae = new Array(je).fill(0);
            for (const Re of ee) {
              if (!Re.down || !Qe.contains(Re.atMs)) continue;
              const ee = Math.min(je - 1, Math.floor(Qe.toPosition(Re.atMs) / le));
              Me[ee]++, Ye(Re) && ae[ee]++
            }
            return {
              presses: Me,
              unbound: ae
            }
          }(Me.keys, ie, Math.max(1, Math.round(he)));
          return (Qe, je, le, Me) => {
            ! function(ee, Qe, je, le, Me) {
              ee.clearRect(0, 0, je, le);
              const ae = je / Qe.presses.length;
              Qe.presses.forEach(((je, Re) => {
                if (0 === je) return;
                const ne = Qe.unbound[Re] > 0;
                ee.globalAlpha = ne ? 1 : Math.min(1, .35 + .15 * je), ee.fillStyle = ne ? Me.unbound : Me.presses, ee.fillRect(Re * ae, 0, Math.max(ne ? 2 : 1, ae), le)
              })), ee.globalAlpha = 1
            }(Qe, ee, je, le, {
              presses: pe(Me, "--brv-key-press"),
              unbound: pe(Me, "--brv-key-unbound")
            })
          }
        }), [Me, ie, he]),
        qe = (0, le.useMemo)((() => function(ee) {
          const Qe = [];
          for (const le of ee) {
            var je;
            if (!Ye(le)) continue;
            let ee = Qe.at(-1);
            (void 0 === ee || le.atMs - ee.endMs > ne) && (ee = {
              startMs: le.atMs,
              endMs: le.atMs,
              counts: new Map
            }, Qe.push(ee)), ee.endMs = le.atMs, ee.counts.set(le.code, (null !== (je = ee.counts.get(le.code)) && void 0 !== je ? je : 0) + 1)
          }
          return Qe.map((ee => {
            let {
              startMs: Qe,
              endMs: je,
              counts: le
            } = ee;
            return {
              startMs: Qe,
              endMs: je,
              keys: [...le].sort(Ke)
            }
          }))
        }(Me.keys.filter((ee => ie.contains(ee.atMs))))), [Me.keys, ie]),
        Je = ee => ie.toPosition(ee) / Be * 100,
        We = ee => Je(ee) / 100 * he,
        Ce = ee => {
          const Qe = Se.current.getBoundingClientRect();
          return {
            px: ee - Qe.left,
            positionMs: Math.max(0, Math.min(Qe.width, ee - Qe.left)) / Qe.width * Be
          }
        },
        ye = null === Fe || 0 === he ? null : {
          px: Fe,
          positionMs: Math.max(0, Math.min(he, Fe)) / he * Be
        },
        Ie = null === ye || null === ze ? null : function(ee, Qe) {
          const je = Math.max(0, Math.min(ee.fps.length - 1, Math.floor(Qe / ee.bucketMs))),
            le = ee.fps[je];
          return null === le ? null : Math.round(le)
        }(ze, ye.positionMs),
        He = null !== ye && re.some((ee => ye.px >= We(ee.startMs) && ye.px < We(ee.endMs))),
        se = null === ye ? void 0 : ae.find((ee => {
          var Qe;
          return ye.px >= We(ee.atMs) - Pe && ye.px <= We(null !== (Qe = ee.endMs) && void 0 !== Qe ? Qe : ee.atMs) + Pe
        })),
        be = null === ye ? void 0 : qe.find((ee => ye.px >= We(ee.startMs) - Pe && ye.px <= We(ee.endMs) + Pe));
      return (0, Ne.jsxs)("div", {
        ref: Se,
        className: Me.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: ee => {
          ee.currentTarget.setPointerCapture(ee.pointerId);
          const Qe = Ce(ee.clientX);
          ge(Qe.px), te.current = Qe.positionMs
        },
        onPointerMove: ee => {
          const Qe = Ce(ee.clientX);
          ge(Qe.px), null !== te.current && (te.current = Qe.positionMs)
        },
        onPointerUp: ee => {
          null !== te.current && (Qe.seekToPosition(Ce(ee.clientX).positionMs), te.current = null)
        },
        onPointerCancel: () => {
          te.current = null, ge(null)
        },
        onPointerLeave: () => {
          ge(null)
        },
        children: [(0, Ne.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, Ne.jsx)(ve, {
            draw: Te,
            className: "brv-seekbar-canvas"
          }), Re.map((ee => {
            const Qe = Je(ee.startMs);
            return (0, Ne.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${Qe}%`,
                width: Je(ee.endMs) - Qe + "%"
              }
            }, ee.startMs)
          })), re.map((ee => {
            const Qe = Je(ee.startMs);
            return (0, Ne.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${Qe}%`,
                width: Je(ee.endMs) - Qe + "%"
              }
            }, ee.startMs)
          })), (0, Ne.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== ye && (0, Ne.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: ye.px
            }
          })]
        }), Me.inputRecorded && (0, Ne.jsx)(ve, {
          draw: Ue,
          className: "brv-seekbar-input"
        }), (0, Ne.jsx)("div", {
          className: "brv-seekbar-markers",
          children: ae.map(((ee, Qe) => {
            var je;
            const le = Je(ee.atMs),
              Me = void 0 !== ee.endMs;
            return (0, Ne.jsx)("div", {
              className: `brv-marker brv-marker-${ee.kind}${Me?" brv-marker-range":""}`,
              style: {
                left: `${le}%`,
                width: Me ? Je(null !== (je = ee.endMs) && void 0 !== je ? je : ee.atMs) - le + "%" : void 0
              }
            }, Qe)
          }))
        }), (0, Ne.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== ye && (0, Ne.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: ye.px
          },
          children: [me(ye.positionMs), null !== Ie && ` \xb7 ${oe.fps(Ie)}`, void 0 !== se && ` \xb7 ${ce(se,oe)}`, He && ` \xb7 ${oe.videoGap}`, void 0 !== be && ` \xb7 ${oe.unboundKeys((de=be.keys,de.map((ee=>{let[Qe,je]=ee;return je>1?`${Ae(Qe)} \xd7${je}`:Ae(Qe)})).join(", ")))}`]
        })]
      });
      var de
    }
    var he = je(6360),
      Ge = je(1412),
      Fe = je(6190),
      ge = je(1782),
      te = je(1768),
      Be = je(1676),
      ze = je(8535),
      Le = je(7125),
      Te = je(7121);
    const Ue = [.5, 1, 2, 4, 8, 16];
    var qe = je(44934);

    function Je(ee) {
      const Qe = ee.filter((ee => ee.endMs > ee.startMs)).sort(((ee, Qe) => ee.startMs - Qe.startMs)),
        je = [];
      for (const le of Qe) {
        const ee = je.at(-1);
        void 0 !== ee && le.startMs <= ee.endMs ? ee.endMs = Math.max(ee.endMs, le.endMs) : je.push({
          ...le
        })
      }
      return je
    }
    class We {
      constructor(ee) {
        this.tN = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.tN = Je(ee), this.positionStarts = [];
        let Qe = 0;
        for (const je of this.tN) this.positionStarts.push(Qe), Qe += je.endMs - je.startMs;
        this.durationMs = Qe
      }
      get startMs() {
        var ee, Qe;
        return null !== (ee = null === (Qe = this.tN[0]) || void 0 === Qe ? void 0 : Qe.startMs) && void 0 !== ee ? ee : 0
      }
      get endMs() {
        var ee, Qe;
        return null !== (ee = null === (Qe = this.tN.at(-1)) || void 0 === Qe ? void 0 : Qe.endMs) && void 0 !== ee ? ee : 0
      }
      toPosition(ee) {
        for (let Qe = 0; Qe < this.tN.length; Qe++) {
          const je = this.tN[Qe];
          if (ee < je.endMs) return this.positionStarts[Qe] + Math.max(0, ee - je.startMs)
        }
        return this.durationMs
      }
      toTime(ee) {
        const Qe = Math.max(0, Math.min(this.durationMs, ee));
        for (let je = this.tN.length - 1; je >= 0; je--)
          if (Qe >= this.positionStarts[je]) return this.tN[je].startMs + (Qe - this.positionStarts[je]);
        return this.startMs
      }
      contains(ee) {
        return this.tN.some((Qe => ee >= Qe.startMs && ee < Qe.endMs))
      }
      nextPlayableTime(ee) {
        for (const Qe of this.tN) {
          if (ee < Qe.startMs) return Qe.startMs;
          if (ee < Qe.endMs) return ee
        }
        return null
      }
    }

    function Ce(ee) {
      return [...ee].sort(((ee, Qe) => ee.startMs - Qe.startMs))
    }

    function ye(ee, Qe) {
      let je = 1 / 0,
        le = -1 / 0;
      const Me = ee => {
        je = Math.min(je, ee), le = Math.max(le, ee)
      };
      for (const ae of [...ee.videoSegments, ...ee.telemetryChunks]) Me(ae.startMs), Me(ae.endMs);
      for (const ae of ee.domEvents) Me(Qe.toEpoch(ae.timestamp));
      return je < le ? {
        startMs: je,
        endMs: le
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class Ie {
      constructor(ee, Qe) {
        this.wallNowMs = Qe, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = ee, this.anchorWallMs = Qe()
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
      timeAtWall(ee) {
        return this.playingState ? this.anchorTimeMs + (ee - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(ee) {
        this.anchorTimeMs = ee, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(ee) {
        this.reanchor(), this.speedState = ee
      }
      reanchor() {
        const ee = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(ee), this.anchorWallMs = ee
      }
    }
    const He = "bloxd-clock";
    class se {
      constructor(ee) {
        this.samples = void 0, this.samples = [];
        for (const je of ee) {
          var Qe;
          const ee = je.data;
          je.type === qe.d.Custom && (null === ee || void 0 === ee ? void 0 : ee.tag) === He && "number" === typeof(null === (Qe = ee.payload) || void 0 === Qe ? void 0 : Qe.epochMs) && this.samples.push({
            domMs: je.timestamp,
            offsetMs: ee.payload.epochMs - je.timestamp
          })
        }
        this.samples.sort(((ee, Qe) => ee.domMs - Qe.domMs))
      }
      toEpoch(ee) {
        return ee + this.offsetAtDom(ee)
      }
      toDom(ee) {
        return ee - this.offsetAtDom(ee)
      }
      offsetAtDom(ee) {
        var Qe, je;
        let le = 0,
          Me = this.samples.length - 1;
        for (; le < Me;) {
          const Qe = Math.ceil((le + Me) / 2);
          this.samples[Qe].domMs <= ee ? le = Qe : Me = Qe - 1
        }
        return null !== (Qe = null === (je = this.samples[le]) || void 0 === je ? void 0 : je.offsetMs) && void 0 !== Qe ? Qe : 0
      }
    }
    const be = new Set([qe.h.MouseMove, qe.h.MouseInteraction, qe.h.Scroll, qe.h.Input, qe.h.TouchMove, qe.h.Drag]),
      de = "bloxd-active",
      ke = "player_death",
      Oe = "error",
      Xe = {
        $exception: "error",
        [Oe]: "error",
        death: "death",
        [ke]: "death"
      };

    function xe(ee, Qe, je) {
      return function(ee, Qe) {
        const je = [];
        for (const le of ee) {
          let ee = le.startMs;
          for (const Me of Qe) Me.endMs <= ee || Me.startMs >= le.endMs || (Me.startMs > ee && je.push({
            startMs: ee,
            endMs: Me.startMs
          }), ee = Math.max(ee, Me.endMs));
          ee < le.endMs && je.push({
            startMs: ee,
            endMs: le.endMs
          })
        }
        return je
      }(function(ee) {
        const Qe = [];
        for (const je of ee) {
          const ee = Qe.at(-1);
          void 0 !== ee && je.atMs - ee.endMs <= 5e3 ? ee.endMs = je.atMs : Qe.push({
            startMs: je.atMs,
            endMs: je.atMs
          })
        }
        return Qe
      }(ee), Je([...Qe, ...je])).filter((ee => ee.endMs - ee.startMs >= 1e3))
    }

    function Ee(ee) {
      var Qe, je, le;
      return ee.type === qe.d.IncrementalSnapshot ? be.has(null !== (je = null === (le = ee.data) || void 0 === le ? void 0 : le.source) && void 0 !== je ? je : -1) : ee.type === qe.d.Custom && (null === (Qe = ee.data) || void 0 === Qe ? void 0 : Qe.tag) === de
    }
    const Ve = {
        [qe.j.MouseDown]: "mouse",
        [qe.j.TouchStart]: "touch"
      },
      ue = {
        [qe.j.MouseUp]: "mouse",
        [qe.j.TouchEnd]: "touch",
        [qe.j.TouchCancel]: "touch"
      };

    function Ze(ee) {
      var Qe, je;
      const le = ee.data;
      if (ee.type !== qe.d.IncrementalSnapshot || (null === le || void 0 === le ? void 0 : le.source) !== qe.h.MouseInteraction) return null;
      const Me = Ve[null !== (Qe = le.type) && void 0 !== Qe ? Qe : -1],
        ae = null !== Me && void 0 !== Me ? Me : ue[null !== (je = le.type) && void 0 !== je ? je : -1];
      return void 0 === ae ? null : {
        kind: 1 === le.pointerType ? "touch" : ae,
        change: void 0 === Me ? -1 : 1
      }
    }

    function De(ee) {
      var Qe;
      return ee.type === qe.d.IncrementalSnapshot && (null === (Qe = ee.data) || void 0 === Qe ? void 0 : Qe.source) === qe.h.Scroll
    }

    function eQ(ee, Qe, je) {
      const le = [],
        Me = {},
        ae = (ee, Qe) => {
          const je = Me[ee];
          void 0 !== je && (le.push({
            startMs: je.sinceMs,
            endMs: Math.min(Qe, je.sinceMs + 6e4)
          }), delete Me[ee])
        };
      let Re = 0;
      const ne = ee => {
        for (; Re < je.length && je[Re].startMs <= ee; Re++) ae("mouse", je[Re].startMs), ae("touch", je[Re].startMs)
      };
      for (const Ye of ee) {
        const ee = Qe.toEpoch(Ye.timestamp);
        ne(ee);
        for (const Qe of ["mouse", "touch"]) void 0 !== Me[Qe] && ee - Me[Qe].sinceMs > 6e4 && ae(Qe, ee);
        if (De(Ye)) ae("touch", ee);
        else {
          const Qe = Ze(Ye),
            je = null === Qe ? void 0 : Me[Qe.kind];
          1 === (null === Qe || void 0 === Qe ? void 0 : Qe.change) && void 0 === je ? Me[Qe.kind] = {
            count: 1,
            sinceMs: ee
          } : null !== Qe && void 0 !== je && (je.count += Qe.change, 0 === je.count && ae(Qe.kind, ee))
        }
        Ee(Ye) && le.push({
          startMs: ee,
          endMs: ee
        })
      }
      return ne(1 / 0), ae("mouse", 1 / 0), ae("touch", 1 / 0), le.sort(((ee, Qe) => ee.startMs - Qe.startMs))
    }

    function QQ(ee, Qe) {
      const je = [];
      for (const Re of ee)
        if (Re.type === qe.d.Custom) {
          var le;
          const ee = null === (le = Re.data) || void 0 === le ? void 0 : le.tag,
            Me = void 0 === ee ? void 0 : Xe[ee];
          void 0 !== Me && je.push({
            kind: Me,
            atMs: Qe.toEpoch(Re.timestamp)
          })
        } else if (Re.type === qe.d.Plugin) {
        var Me, ae;
        const ee = Re.data;
        "rrweb/console@1" !== (null === ee || void 0 === ee ? void 0 : ee.plugin) || "error" !== (null === (Me = ee.payload) || void 0 === Me ? void 0 : Me.level) && "assert" !== (null === (ae = ee.payload) || void 0 === ae ? void 0 : ae.level) || je.push({
          kind: "error",
          atMs: Qe.toEpoch(Re.timestamp)
        })
      }
      return je
    }
    const jQ = 3e6;
    class lQ {
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : jQ;
        this.fetchUrls = ee, this.onUrls = Qe, this.wallNowMs = je, this.refreshableAfterMs = le, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = je()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const ee = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        ee > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), ee) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(ee) {
        this.inFlight = !0;
        const Qe = this.wallNowMs();
        this.lastRefreshWallMs = Qe;
        let je = !1;
        ee().then((ee => {
          this.destroyed || (this.urlsFetchedAtWallMs = Qe, this.onUrls(ee))
        })).catch((ee => {
          console.error("Failed to refresh the replay's URLs.", ee), je = !0
        })).finally((() => {
          this.inFlight = !1, je && this.request()
        }))
      }
    }
    class MQ {
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : jQ;
        this.source = ee, this.description = Qe, this.wallNowMs = je, this.refreshableAfterMs = le, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(ee) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const Qe = this.wallNowMs();
        for (const je of ee) this.entries.set(je.sequence, {
          urls: je,
          fetchedAtWallMs: Qe
        })
      }
      get(ee) {
        const Qe = this.getFresh(ee);
        return null !== Qe ? Qe : null === this.source || this.unavailable.has(ee) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(ee) {
        return null === this.getFresh(ee) && !this.unavailable.has(ee)
      }
      request(ee) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const Qe = ee.filter((ee => this.needs(ee)));
        Qe.length > 0 && this.fetch(this.source, Qe.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(ee) {
        const Qe = this.entries.get(ee);
        return void 0 === Qe ? null : null === this.source || this.wallNowMs() - Qe.fetchedAtWallMs < this.refreshableAfterMs ? Qe.urls : null
      }
      fetch(ee, Qe) {
        this.inFlight = !0;
        const je = this.wallNowMs();
        ee.load(Qe).then((ee => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const le = new Set;
          for (const Qe of ee) this.entries.set(Qe.sequence, {
            urls: Qe,
            fetchedAtWallMs: je
          }), le.add(Qe.sequence);
          for (const je of Qe) le.has(je) || (console.warn(`Replay sequence ${je} has no ${this.description}.`), this.unavailable.add(je))
        })).catch((ee => {
          console.error(`Failed to fetch the replay's ${this.description}.`, ee), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class aQ {
      constructor(ee, Qe, je, le) {
        let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          Re = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : jQ;
        this.load = Qe, this.onLoaded = je, this.onFailed = le, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = RQ([]), this.hidden = [], this.destroyed = !1, this.chunks = [...ee].sort(((ee, Qe) => ee.startMs - Qe.startMs)).map((ee => ({
          chunk: ee,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new MQ(Me, "telemetry URLs", ae, Re), this.urls.reset(rQ(ee))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((ee => "loaded" === ee.status)).length
      }
      update(ee, Qe, je) {
        if (null === this.load || this.destroyed) return;
        const le = Qe.toPosition(ee),
          Me = Qe.toTime(le - 1e4),
          ae = Qe.toTime(le + 6e4 * Math.max(1, je)),
          Re = Qe.toTime(le + 12e4 * Math.max(1, je)),
          ne = this.chunks.filter((ee => "idle" === ee.status && ee.chunk.endMs >= Me && ee.chunk.startMs <= Re)).sort(((Qe, je) => oQ(ee, Qe.chunk) - oQ(ee, je.chunk)));
        this.urls.request(ne.flatMap((ee => {
          var Qe;
          let {
            chunk: je
          } = ee;
          return null !== (Qe = je.sequence) && void 0 !== Qe ? Qe : []
        })));
        for (const Ye of ne) {
          if (this.loading >= 3) return;
          const ee = Ye.chunk.startMs <= ae ? this.getUrl(Ye.chunk) : null;
          null !== ee && this.startLoad(Ye, ee, this.load)
        }
      }
      replaceUrls(ee) {
        this.urls.reset(rQ(ee));
        for (const Qe of this.chunks) {
          const je = ee.find((ee => ee.startMs === Qe.chunk.startMs && ee.endMs === Qe.chunk.endMs));
          void 0 !== je && (Qe.chunk = je, "failed" === Qe.status && (Qe.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(ee) {
        var Qe;
        if (void 0 === ee.sequence) return null !== (Qe = ee.url) && void 0 !== Qe ? Qe : null;
        const je = this.urls.get(ee.sequence);
        return "string" === typeof je ? null : je.url
      }
      startLoad(ee, Qe, je) {
        ee.status = "loading", ee.attempts++, this.loading++, je(Qe).then((Qe => {
          this.destroyed || (ee.status = "loaded", ee.telemetry = Qe, this.merge(), this.onLoaded())
        })).catch((Qe => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${ee.chunk.startMs}-${ee.chunk.endMs}.`, Qe), ee.status = ee.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const ee = function(ee) {
          const Qe = [];
          let je = !1;
          for (const le of ee) {
            const ee = Qe.at(-1);
            if (null === le.telemetry) {
              je = !1;
              continue
            }
            const Me = nQ(le.telemetry, le.chunk);
            void 0 !== ee && je && le.chunk.startMs <= ee.endMs + 1e3 ? (ee.telemetry.push(Me), ee.endMs = le.chunk.endMs) : (Qe.push({
              telemetry: [Me],
              endMs: le.chunk.endMs
            }), je = !0)
          }
          return Qe.map((ee => ({
            telemetry: YQ(RQ(ee.telemetry), ee.endMs),
            endMs: ee.endMs
          })))
        }(this.chunks);
        this.merged = RQ(ee.map((ee => ee.telemetry))), this.hidden = ee.flatMap((ee => function(ee, Qe) {
          const je = [];
          let le = null;
          for (const {
              atMs: Me,
              event: ae
            }
            of ee.events) "hidden" === ae && null === le ? le = Me : "visible" === ae && null !== le && (je.push({
            startMs: le,
            endMs: Me
          }), le = null);
          return null !== le && je.push({
            startMs: le,
            endMs: Qe
          }), Je(je)
        }(ee.telemetry, ee.endMs)))
      }
    }

    function RQ(ee) {
      return {
        inputRecorded: ee.some((ee => ee.keys.length > 0)),
        frames: ee.flatMap((ee => ee.frames)),
        states: ee.flatMap((ee => ee.states)),
        events: ee.flatMap((ee => ee.events)),
        actions: ee.flatMap((ee => ee.actions)),
        keys: ee.flatMap((ee => ee.keys))
      }
    }

    function nQ(ee, Qe) {
      const {
        actions: je
      } = ee;
      return !ee.inputRecorded || je.length > 0 && je[0].atMs <= Qe.startMs + 1 ? ee : {
        ...ee,
        actions: [{
          atMs: Qe.startMs,
          bits: 0
        }, ...je]
      }
    }

    function YQ(ee, Qe) {
      const je = ee.actions.at(-1);
      return void 0 === je || 0 === je.bits ? ee : {
        ...ee,
        actions: [...ee.actions, {
          atMs: Qe,
          bits: 0
        }]
      }
    }

    function rQ(ee) {
      return ee.flatMap((ee => {
        let {
          sequence: Qe,
          url: je
        } = ee;
        return void 0 === Qe || void 0 === je ? [] : [{
          sequence: Qe,
          url: je
        }]
      }))
    }

    function oQ(ee, Qe) {
      return ee < Qe.startMs ? Qe.startMs - ee : ee > Qe.endMs ? 2 * (ee - Qe.endMs) : 0
    }
    class KQ {
      constructor(ee, Qe, je, le) {
        this.data = ee, this.domClock = Qe, this.timeline = je, this.options = le, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new aQ(ee.telemetryChunks, le.loadTelemetryChunk, (() => {
          this.rebuild()
        }), le.onTelemetryFailed, le.telemetryUrls), this.rebuild()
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
      update(ee, Qe) {
        this.telemetry.update(ee, this.timeline, Qe)
      }
      replaceTelemetryUrls(ee) {
        this.telemetry.replaceUrls(ee)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(ee) {
        return this.telemetry.hiddenRanges.some(iQ(ee))
      }
      isVideoGapAt(ee) {
        return this.videoGapRanges.some(iQ(ee))
      }
      rebuild() {
        const ee = this.telemetry.telemetry,
          Qe = this.telemetry.hiddenRanges;
        var je, le;
        this.videoGapRanges = xe(ee.frames, this.data.videoSegments, Qe), null !== this.activity && (je = this.activity.hidden, le = Qe, je.length === le.length && je.every(((ee, Qe) => ee.startMs === le[Qe].startMs && ee.endMs === le[Qe].endMs))) || (this.activity = {
          hidden: Qe,
          tN: eQ(this.data.domEvents, this.domClock, Qe)
        }), this.inactiveRangeList = function(ee, Qe, je, le) {
          const Me = [...Qe];
          if (ee.length > 0) {
            let Qe = je.startMs;
            for (const ae of [...ee, {
                startMs: je.endMs,
                endMs: je.endMs
              }]) {
              const ee = ae.startMs - 1e3;
              ee - Qe >= le && Me.push({
                startMs: Qe,
                endMs: ee
              }), Qe = Math.max(Qe, ae.endMs)
            }
          }
          return Je(Me).filter((ee => ee.endMs - ee.startMs >= le))
        }(this.activity.tN, Qe, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(ee) {
          const {
            timeline: Qe
          } = ee;
          return [...QQ(ee.domEvents, ee.domClock), ...ee.telemetry.events.filter((ee => {
            let {
              event: Qe
            } = ee;
            return "contextLost" === Qe
          })).map((ee => {
            let {
              atMs: Qe
            } = ee;
            return {
              kind: "graphicsCrash",
              atMs: Qe
            }
          })), ...ee.hidden.map((ee => ({
            kind: "hidden",
            atMs: ee.startMs,
            endMs: ee.endMs
          }))), ...ee.extraMarkers].filter((ee => ee.atMs >= Qe.startMs && ee.atMs <= Qe.endMs && (Qe.contains(ee.atMs) || Qe.contains(ee.atMs - 1)))).sort(((ee, Qe) => ee.atMs - Qe.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: ee,
          extraMarkers: this.data.markers,
          hidden: Qe,
          timeline: this.timeline
        })
      }
    }

    function iQ(ee) {
      return Qe => ee >= Qe.startMs && ee < Qe.endMs
    }
    class AQ {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (ee, Qe, je) => {
            let {
              replayer: le
            } = je;
            this.record(ee), Qe && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(le)
            })))
          }
        }
      }
      settle(ee) {
        const Qe = ee.iframe.contentDocument;
        if (null === Qe || void 0 === Qe || !Qe.documentElement.classList.contains("rrweb-paused")) return;
        const je = ee.getMetaData().startTime + ee.getCurrentTime();
        ! function(ee, Qe, je, le) {
          for (const Me of ee) {
            const ee = Me.effect,
              ae = je.get(Qe.getId(ee.target)),
              Re = void 0 === ae ? 1 / 0 : le - ae,
              ne = Math.min(Math.max(Re, Number(Me.currentTime)), Number(ee.getComputedTiming().endTime));
            Number.isFinite(ne) && (Me.currentTime = ne)
          }
        }(Qe.getAnimations(), ee.getMirror(), this.addedAt, je)
      }
      record(ee) {
        if (ee.type === qe.d.FullSnapshot) this.addedAt.clear();
        else if (ee.type === qe.d.IncrementalSnapshot && ee.data.source === qe.h.Mutation) {
          for (const {
              id: Qe
            }
            of ee.data.removes) this.addedAt.delete(Qe);
          for (const {
              node: Qe
            }
            of ee.data.adds) this.addedAt.set(Qe.id, ee.timestamp)
        }
      }
    }
    const wQ = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      fQ = new Set(["srcset", "imagesrcset"]),
      NQ = new Set(["to", "from", "by", "values"]),
      PQ = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      mQ = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      pQ = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      cQ = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      vQ = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      SQ = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      hQ = /^data:image\/(?!svg)/i,
      GQ = "about:invalid";

    function FQ(ee, Qe) {
      let {
        hosts: je
      } = Qe, le = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Me = ee.trim();
      if (/[\\\u0000-\u001f]/.test(Me)) return !1;
      if (!SQ.test(Me)) return !0;
      let ae;
      try {
        ae = new URL(Me.startsWith("//") ? `https:${Me}` : Me)
      } catch {
        return !1
      }
      return "data:" === ae.protocol ? le ? "text/css" !== Me.slice(5).split(/[,;]/)[0].trim().toLowerCase() : hQ.test(Me) : "blob:" === ae.protocol || ("http:" === ae.protocol || "https:" === ae.protocol) && je.some((ee => ae.hostname === ee || ae.hostname.endsWith(`.${ee}`)))
    }

    function gQ(ee, Qe) {
      return ee.replace(mQ, (function(ee) {
        for (var je = arguments.length, le = new Array(je > 1 ? je - 1 : 0), Me = 1; Me < je; Me++) le[Me - 1] = arguments[Me];
        if (FQ(le.slice(0, 7).find((ee => "string" === typeof ee)), Qe, !0)) return ee;
        const ae = ee.slice(0, 4).toLowerCase();
        return "url(" === ae ? `url("${GQ}")` : "@imp" === ae ? `@import "${GQ}"` : `"${GQ}"`
      }))
    }

    function tQ(ee) {
      return vQ.test(ee.replace(mQ, '""'))
    }

    function BQ(ee) {
      let Qe = "between";
      for (let je = 0; je < ee.length; je++) {
        const le = ee[je];
        if ("/" === le && "*" === ee[je + 1]) {
          if (je = ee.indexOf("*/", je + 2), -1 === je) return "open";
          je++, Qe = "between"
        } else if ('"' === le || "'" === le) {
          for (je++; je < ee.length && ee[je] !== le && !/[\n\r\f]/.test(ee[je]); je++) "\\" === ee[je] && je++;
          if (je >= ee.length) return "open";
          Qe = "token"
        } else "\\" === le ? (je++, Qe = "token") : ";" === le || "{" === le || "}" === le ? Qe = "between" : /\s/.test(le) || (Qe = "token")
      }
      return Qe
    }

    function zQ(ee, Qe) {
      const je = gQ(ee, Qe);
      if (tQ(je) || "open" === BQ(je)) return "";
      if (!je.includes("\\")) return je;
      const le = function(ee) {
        return ee.replace(cQ, ((ee, Qe, je) => void 0 !== Qe ? String.fromCodePoint(Math.min(parseInt(Qe, 16), 1114111)) : null !== je && void 0 !== je ? je : ""))
      }(je);
      return gQ(le, Qe) !== le || tQ(le) ? "" : je
    }

    function LQ(ee, Qe) {
      const je = pQ.test(ee) ? zQ(ee, Qe) : ee;
      return je.split("/* rr_split */").every((ee => "between" === BQ(ee))) ? je : ""
    }

    function TQ(ee, Qe, je) {
      if ("string" === typeof Qe) {
        const le = ee.toLowerCase();
        if (PQ.has(le)) return null;
        if (fQ.has(le)) return function(ee, Qe) {
          return ee.split(",").every((ee => {
            const je = ee.trim().split(/\s+/)[0];
            return void 0 === je || "" === je || FQ(je, Qe)
          }))
        }(Qe, je) ? Qe : null;
        if (NQ.has(le)) {
          return Qe.split(";").every((ee => FQ(ee, je))) ? TQ("", Qe, je) : null
        }
        return wQ.has(le) ? FQ(Qe, je) ? Qe : null : "_csstext" === le ? LQ(Qe, je) : pQ.test(Qe) ? zQ(Qe, je) : Qe
      }
      if (Array.isArray(Qe)) return Qe.map((ee => TQ("", ee, je)));
      if (null !== Qe && "object" === typeof Qe) {
        const le = "style" === ee.toLowerCase(),
          Me = {};
        for (const [ee, Re] of Object.entries(Qe)) Me[ee] = TQ(le ? "" : ee, Re, je);
        const {
          id: ae
        } = Me;
        if ("number" === typeof ae && je.styleTextIds.has(ae))
          for (const ee of ["textContent", "value"]) {
            const Qe = Me[ee];
            "string" === typeof Qe && (Me[ee] = LQ(Qe, je))
          }
        return Me
      }
      return Qe
    }

    function UQ(ee, Qe) {
      const je = (ee, le) => {
        if (null === ee || "object" !== typeof ee) return;
        const Me = ee;
        if (Qe(Me, le), Array.isArray(Me.childNodes))
          for (const Qe of Me.childNodes) je(Qe, Me.id)
      };
      for (const le of ee) {
        const ee = le.data;
        if (le.type === qe.d.FullSnapshot) je(null === ee || void 0 === ee ? void 0 : ee.node, null);
        else if (le.type === qe.d.IncrementalSnapshot && Array.isArray(null === ee || void 0 === ee ? void 0 : ee.adds))
          for (const Qe of ee.adds) je(null === Qe || void 0 === Qe ? void 0 : Qe.node, null === Qe || void 0 === Qe ? void 0 : Qe.parentId)
      }
    }

    function qQ(ee) {
      const Qe = new Set,
        je = [];
      UQ(ee, ((ee, le) => {
        let {
          id: Me,
          tagName: ae
        } = ee;
        "number" === typeof Me && ("string" === typeof ae && "style" === ae.toLowerCase() && Qe.add(Me), je.push({
          id: Me,
          parentId: le
        }))
      }));
      const le = new Set;
      for (const {
          id: Me,
          parentId: ae
        }
        of je) "number" === typeof ae && Qe.has(ae) && le.add(Me);
      return le
    }
    const JQ = {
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
      WQ = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      CQ = "(min-width: 0px)",
      yQ = "(not (min-width: 0px))",
      IQ = /@media\b[^{;]*/gi,
      HQ = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      sQ = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      bQ = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function dQ(ee) {
      const Qe = ee.attributes,
        je = null === Qe || void 0 === Qe ? void 0 : Qe.rel,
        le = null === Qe || void 0 === Qe ? void 0 : Qe.href;
      return "link" === ee.tagName && "string" === typeof je && je.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof le ? le : null
    }

    function kQ(ee) {
      const Qe = new Map;
      UQ(ee, (ee => {
        const je = dQ(ee);
        null !== je && Qe.set(ee.id, je)
      }));
      const je = new Map;
      for (const Me of ee) {
        const ee = Me.data;
        if (Me.type === qe.d.IncrementalSnapshot && (null === ee || void 0 === ee ? void 0 : ee.source) === qe.h.Mutation)
          for (const Me of null !== (le = ee.attributes) && void 0 !== le ? le : []) {
            var le;
            const ee = Me.attributes._cssText,
              ae = Qe.get(Me.id);
            "string" !== typeof ee || void 0 === ae || je.has(ae) || je.set(ae, ee)
          }
      }
      return je
    }

    function OQ(ee, Qe, je) {
      var le;
      if ("string" === typeof ee) {
        if (!Qe) return ee;
        const le = function(ee) {
          return ee.replace(sQ, "$1-webkit-mask-clip: $3; $2")
        }(ee);
        return null === je.pointer ? le : function(ee, Qe) {
          return ee.replace(IQ, (ee => ee.replace(HQ, ((ee, je, le) => {
            const Me = je.toLowerCase(),
              ae = JQ[Qe][Me];
            if (void 0 === le) return "none" === ae ? yQ : CQ;
            const Re = le.toLowerCase();
            return WQ[Me].includes(Re) ? Re === ae ? CQ : yQ : ee
          }))))
        }(le, je.pointer)
      }
      if (Array.isArray(ee)) {
        let Qe = !1;
        const le = ee.map((ee => {
          const le = OQ(ee, !1, je);
          return Qe ||= le !== ee, le
        }));
        return Qe ? le : ee
      }
      if (null === ee || "object" !== typeof ee) return ee;
      const Me = function(ee, Qe) {
          const je = ee.attributes,
            le = dQ(ee),
            Me = null !== le && void 0 === (null === je || void 0 === je ? void 0 : je._cssText) ? Qe.sheets.get(le) : void 0;
          return void 0 === Me ? ee : {
            ...ee,
            attributes: {
              ...je,
              _cssText: Me
            }
          }
        }(ee, je),
        {
          id: ae
        } = Me,
        Re = "number" === typeof ae && je.styleTextIds.has(ae);
      let ne = null;
      for (const [Ye, re] of Object.entries(Me)) {
        const ee = OQ(re, bQ.has(Ye) || Re && ("textContent" === Ye || "value" === Ye), je);
        ee !== re && (ne ??= {
          ...Me
        }, ne[Ye] = ee)
      }
      return null !== (le = ne) && void 0 !== le ? le : Me
    }
    const XQ = "brv-styles",
      xQ = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      EQ = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${xQ.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class VQ {
      static create(ee, Qe, je, le, Me, ae, Re, ne) {
        if (!Qe.some((ee => ee.type === qe.d.FullSnapshot))) return null;
        const Ye = function(ee, Qe) {
          const je = {
            sheets: kQ(ee),
            styleTextIds: qQ(ee),
            pointer: Qe
          };
          return ee.map((ee => {
            if (ee.type !== qe.d.FullSnapshot && ee.type !== qe.d.IncrementalSnapshot) return ee;
            const Qe = OQ(ee.data, !1, je);
            return Qe === ee.data ? ee : {
              ...ee,
              data: Qe
            }
          }))
        }(function(ee, Qe) {
          const je = {
            hosts: Qe,
            styleTextIds: qQ(ee)
          };
          return ee.map((ee => ee.type === qe.d.Meta ? ee : {
            ...ee,
            data: TQ("data", ee.data, je)
          }))
        }(Qe, ae), je);
        return new VQ(ee, Ye, le, Me, Re, ne)
      }
      constructor(ee, Qe, je, le, Me, ae) {
        var Re, ne, Ye, re;
        this.domClock = je, this.canvasSelectors = le, this.videoLayer = Me, this.replayer = void 0, this.pausedAnimations = new AQ, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (Re = null === (ne = Qe[0]) || void 0 === ne ? void 0 : ne.timestamp) && void 0 !== Re ? Re : 0, this.lastDomMs = null !== (Ye = null === (re = Qe.at(-1)) || void 0 === re ? void 0 : re.timestamp) && void 0 !== Ye ? Ye : 0, this.replayer = new qe.l(Qe, {
          root: ee,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: xQ
        }), this.replayer.on("resize", (ee => {
          const {
            width: Qe,
            height: je
          } = ee;
          ae({
            width: Qe,
            height: je
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(ee, Qe) {
        const je = this.domOffsetAt(ee);
        Qe ? this.replayer.play(je) : this.replayer.pause(je), this.lastDomCheckMs = performance.now()
      }
      update(ee, Qe, je) {
        je - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = je, this.placeVideoOverCanvas()), Qe && je - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = je, this.checkDrift(ee))
      }
      setSpeed(ee) {
        this.replayer.setConfig({
          speed: ee
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(ee) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(ee)) - this.firstDomMs)
      }
      checkDrift(ee) {
        const Qe = this.domOffsetAt(ee);
        Qe >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - Qe) > 400 && this.replayer.play(Qe)
      }
      placeVideoOverCanvas() {
        const ee = this.replayer.iframe.contentDocument,
          Qe = null === ee ? null : function(ee, Qe) {
            for (const je of Qe) {
              const Qe = ee.querySelector(je);
              if (null !== Qe) return Qe
            }
            return null
          }(ee, this.canvasSelectors),
          je = this.videoLayer.element;
        null !== Qe ? (je.previousSibling !== Qe && Qe.after(je), je.style.display = "", je.style.left = `${Qe.offsetLeft}px`, je.style.top = `${Qe.offsetTop}px`, je.style.width = `${Qe.offsetWidth}px`, je.style.height = `${Qe.offsetHeight}px`) : je.style.display = "none"
      }
    }
    const uQ = {
      width: 1280,
      height: 720
    };
    class ZQ {
      constructor(ee, Qe) {
        this.root = ee, this.onViewportChanged = Qe, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", ee.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(ee)
      }
      setViewport(ee) {
        var Qe;
        null === ee || ee.width <= 0 || ee.height <= 0 || ee.width === (null === (Qe = this.viewport) || void 0 === Qe ? void 0 : Qe.width) && ee.height === this.viewport.height || (this.viewport = ee, this.element.style.width = `${ee.width}px`, this.element.style.height = `${ee.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var ee;
        const Qe = null !== (ee = this.viewport) && void 0 !== ee ? ee : uQ,
          je = this.root.getBoundingClientRect(),
          le = Math.min(je.width / Qe.width, je.height / Qe.height),
          Me = (je.width - Qe.width * le) / 2,
          ae = (je.height - Qe.height * le) / 2;
        this.element.style.transform = `translate(${Me}px, ${ae}px) scale(${le})`
      }
    }
    class DQ {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jQ;
        this.urls = void 0, this.urls = new MQ(ee, "video URLs", Qe, je)
      }
      reset(ee) {
        this.urls.reset(ee.flatMap((ee => {
          var Qe;
          return null !== (Qe = function(ee) {
            return "url" in ee ? null === ee.url ? null : {
              sequence: ee.sequence,
              url: ee.url
            } : void 0 === ee.partUrls ? null : {
              sequence: ee.sequence,
              partUrls: ee.partUrls
            }
          }(ee)) && void 0 !== Qe ? Qe : []
        })))
      }
      get(ee) {
        return this.urls.get(ee)
      }
      update(ee, Qe, je) {
        this.urls.request(function(ee, Qe, je, le) {
          return ee.filter((ee => ee.endMs > Qe && ee.startMs < Qe + je && le(ee.sequence))).map((ee => ee.sequence))
        }(ee, Qe, 12e4 * Math.max(1, je), (ee => this.urls.needs(ee))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function ej(ee, Qe, je) {
      const le = [];
      let Me = ee.length,
        ae = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, ee.length)
      }, (() => (async () => {
        for (; ae < Me;) {
          const ne = ae++;
          try {
            le[ne] = await Qe(ee[ne], je)
          } catch (Re) {
            if (je.aborted) throw Re;
            console.warn(`Replay video part ${ne} failed to load; playing the parts before it.`, Re), Me = Math.min(Me, ne)
          }
        }
      })()))), le.slice(0, Me)
    }

    function Qj(ee) {
      const Qe = [];
      let je = 0;
      for (const oe of ee) Qe.push(je), je += oe.byteLength;
      let le = 0;
      const Me = je => {
          for (; Qe[le] > je;) le--;
          for (; le + 1 < Qe.length && Qe[le + 1] <= je;) le++;
          return ee[le][je - Qe[le]]
        },
        ae = ee => Me(ee) * 2 ** 24 + 65536 * Me(ee + 1) + 256 * Me(ee + 2) + Me(ee + 3);
      let Re = 0,
        ne = !1,
        Ye = !1,
        re = 0;
      for (; Re + 8 <= je;) {
        const ee = String.fromCharCode(Me(Re + 4), Me(Re + 5), Me(Re + 6), Me(Re + 7));
        let Qe = ae(Re);
        if (1 === Qe) {
          if (Re + 16 > je) break;
          Qe = ae(Re + 8) * 2 ** 32 + ae(Re + 12)
        } else 0 === Qe && (Qe = je - Re);
        if (Qe < 8 || Re + Qe > je) break;
        Re += Qe, "moov" === ee ? ne = !0 : "moof" === ee ? Ye = !0 : "mdat" === ee && Ye ? (Ye = !1, re = Re) : !Ye && re > 0 && (re = Re)
      }
      return ne && re > 0 ? re : null
    }
    async function jj(ee, Qe) {
      const je = await fetch(ee, {
        signal: Qe
      });
      if (!je.ok) throw new Error(`HTTP ${je.status}`);
      return je.arrayBuffer()
    }
    class lj {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jj,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = ee, this.capacity = Qe, this.blobs = new Map
      }
      get(ee, Qe) {
        const je = Mj(ee, Qe),
          le = this.blobs.get(je);
        return void 0 === le ? null : (this.remember(je, le), le)
      }
      async load(ee, Qe, je) {
        const le = await ej(Qe, this.fetchPart, je),
          Me = function(ee) {
            const Qe = ee.map((ee => new Uint8Array(ee))),
              je = Qj(Qe);
            return null === je ? null : new Blob(function(ee, Qe) {
              const je = [];
              let le = Qe;
              for (const Me of ee) {
                if (le <= 0) break;
                je.push(Me.byteLength <= le ? Me : Me.subarray(0, le)), le -= Me.byteLength
              }
              return je
            }(Qe, je), {
              type: "video/mp4"
            })
          }(le);
        return null !== Me && le.length === Qe.length && this.remember(Mj(ee, Qe.length), Me), Me
      }
      remember(ee, Qe) {
        this.blobs.delete(ee), this.blobs.set(ee, Qe), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function Mj(ee, Qe) {
      return `${ee}/${Qe}`
    }

    function aj(ee) {
      const Qe = function(ee) {
        return ee.map(((Qe, je) => {
          const le = ee[je + 1];
          return void 0 === le ? Qe.endMs : Math.min(Qe.endMs, le.startMs)
        }))
      }(ee);
      return ee.map(((ee, je) => ({
        ...ee,
        endMs: Qe[je]
      }))).filter((ee => ee.endMs > ee.startMs))
    }

    function Rj(ee, Qe) {
      let je = 0,
        le = ee.length - 1;
      for (; je <= le;) {
        const Me = je + le >> 1,
          ae = ee[Me];
        if (Qe < ae.startMs) le = Me - 1;
        else {
          if (!(Qe >= ae.endMs)) return ae;
          je = Me + 1
        }
      }
      return null
    }

    function nj(ee, Qe) {
      return (Qe - ee.startMs) / 1e3
    }

    function Yj(ee) {
      return Math.max(.4, .1 * ee)
    }

    function rj(ee) {
      return Math.max(.0625, Math.min(16, ee))
    }
    class oj {
      constructor(ee, Qe, je, le, Me, ae, Re) {
        this.still = Qe, this.clock = je, this.frameDurationS = le, this.wallNowMs = Me, this.onLoadFailed = Re, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new lj, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = aj(ee), this.segmentUrls = new DQ(ae), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(ee) {
        var Qe, je;
        const le = null !== (Qe = null !== (je = Rj(this.segments, ee)) && void 0 !== je ? je : this.segments.find((Qe => Qe.startMs > ee))) && void 0 !== Qe ? Qe : this.segments.at(-1);
        return void 0 === le ? null : {
          width: le.width,
          height: le.height
        }
      }
      failedAt(ee) {
        const Qe = Rj(this.segments, ee);
        return null !== Qe && this.failed.has(Qe.sequence)
      }
      replaceSegments(ee, Qe) {
        for (const je of this.slots.values()) this.release(je);
        this.slots.clear(), this.failed.clear(), this.segments = aj(ee), this.segmentUrls.reset(this.segments), this.still = Qe
      }
      update(ee) {
        var Qe, je;
        this.segmentUrls.update(this.segments, ee, this.clock.speed);
        const le = Rj(this.segments, ee),
          Me = function(ee, Qe) {
            const je = ee.find((ee => ee.startMs > Qe));
            return void 0 === je ? null : je.startMs - Qe <= ("parts" in je ? 15e3 : 8e3) ? je : null
          }(this.segments, ee);
        this.evictExcept([le, Me, null !== (Qe = null === (je = this.shown) || void 0 === je ? void 0 : je.segment) && void 0 !== Qe ? Qe : null]), null !== Me && this.getSlot(Me), this.showStill(null === le ? function(ee, Qe, je) {
          if (null === Qe) return null;
          const le = ee.at(-1);
          return void 0 === le ? je >= Qe.atMs - 1e4 ? Qe : null : je >= le.endMs && Math.abs(Qe.atMs - le.endMs) <= 1e4 ? Qe : null
        }(this.segments, this.still, ee) : null);
        const ae = null === le ? null : this.getSlot(le);
        if (null !== ae) {
          this.sync(ae, nj(ae.segment, ee)), ae.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !ae.video.seeking && this.show(ae);
          for (const ee of this.slots.values()) ee === ae || ee.video.paused || ee.video.pause()
        } else {
          null === le && this.show(null);
          for (const ee of this.slots.values()) ee.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: ee,
          sumAbsDriftMs: Qe,
          maxAbsDriftMs: je,
          withinOneFrame: le,
          seeks: Me
        } = this.stats;
        return {
          frames: ee,
          meanAbsDriftMs: 0 === ee ? 0 : Qe / ee,
          maxAbsDriftMs: je,
          withinOneFrame: 0 === ee ? 1 : le / ee,
          seeks: Me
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
        for (const ee of this.slots.values()) this.release(ee);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(ee, Qe) {
        const {
          video: je
        } = ee;
        if (je.seeking) return;
        const {
          playing: le,
          speed: Me
        } = this.clock, ae = le && Me < 16, Re = function(ee) {
          let {
            targetS: Qe,
            currentS: je,
            playing: le,
            speed: Me,
            frameDurationS: ae
          } = ee;
          const Re = je - Qe;
          if (!le) return Math.abs(Re) > ae / 2 ? {
            kind: "seek",
            mediaTimeS: Qe
          } : {
            kind: "none"
          };
          if (Math.abs(Re) > Yj(Me)) return {
            kind: "seek",
            mediaTimeS: Qe
          };
          if (Math.abs(Re) < ae / 4) return {
            kind: "rate",
            playbackRate: rj(Me)
          };
          const ne = Me - Re / .5;
          return {
            kind: "rate",
            playbackRate: rj(Math.max(.5 * Me, Math.min(1.5 * Me, ne)))
          }
        }({
          targetS: Qe,
          currentS: je.currentTime,
          playing: ae,
          speed: Me,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === Re.kind) {
          const Qe = this.seekLatencyS * Me,
            ne = le ? ae ? Math.min(Qe, Yj(Me) / 2) : Qe : 0;
          ee.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, ae && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), je.currentTime = Math.max(0, Re.mediaTimeS + ne)
        } else "rate" === Re.kind && Math.abs(je.playbackRate - Re.playbackRate) > .001 && (je.playbackRate = Re.playbackRate);
        ae && je.paused && je.currentTime < je.duration ? (je.playbackRate = rj(Me), je.play().catch((ee => {
          console.warn("Replay video refused to play.", ee)
        }))) : ae || je.paused || je.pause()
      }
      getSlot(ee) {
        const Qe = this.slots.get(ee.sequence);
        if (void 0 !== Qe) return Qe;
        const je = "parts" in ee ? this.blobs.get(ee.sequence, ee.parts) : null,
          le = null === je ? this.segmentUrls.get(ee.sequence) : null;
        if ("pending" === le) return null;
        if ("failed" === le) return this.failed.has(ee.sequence) || (console.error(`Replay video segment ${ee.sequence} has no URLs to load.`), this.markFailed(ee)), null;
        const Me = document.createElement("video");
        Me.className = "brv-video", Me.muted = !0, Me.playsInline = !0, Me.preload = "auto", Me.disablePictureInPicture = !0;
        const ae = {
          segment: ee,
          video: Me,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== je ? this.playBlob(ae, je) : null !== le && ("url" in le ? Me.src = le.url : this.loadParts(ae, le.partUrls)), Me.addEventListener("seeked", (() => {
          if (null !== ae.seekStartedWallMs) {
            const ee = (this.wallNowMs() - ae.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, ee), ae.seekStartedWallMs = null
          }
        })), Me.addEventListener("loadeddata", (() => {
          this.slots.get(ee.sequence) === ae && this.failed.delete(ee.sequence)
        })), Me.addEventListener("error", (() => {
          this.slots.get(ee.sequence) === ae && (console.error(`Replay video segment ${ee.sequence} failed to load.`, Me.error), this.markFailed(ee))
        })), this.watchFrames(ae), this.element.appendChild(Me), this.slots.set(ee.sequence, ae), ae
      }
      loadParts(ee, Qe) {
        this.blobs.load(ee.segment.sequence, Qe, ee.abort.signal).then((Qe => {
          if (this.slots.get(ee.segment.sequence) === ee) return null === Qe ? (console.error(`Replay video segment ${ee.segment.sequence} has no playable parts.`), void this.markFailed(ee.segment)) : void this.playBlob(ee, Qe)
        }), (Qe => {
          this.slots.get(ee.segment.sequence) === ee && (console.error(`Replay video segment ${ee.segment.sequence} failed to load.`, Qe), this.markFailed(ee.segment))
        }))
      }
      playBlob(ee, Qe) {
        ee.objectUrl = URL.createObjectURL(Qe), ee.video.src = ee.objectUrl
      }
      markFailed(ee) {
        this.failed.add(ee.sequence), this.onLoadFailed()
      }
      showStill(ee) {
        const Qe = null !== ee && ee.url !== this.failedStillUrl ? ee : null;
        null !== Qe && this.stillImage.getAttribute("src") !== Qe.url && (this.stillImage.src = Qe.url);
        const je = null !== Qe && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        je !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", je), this.stillShown = je)
      }
      show(ee) {
        var Qe;
        this.shown !== ee && (null === (Qe = this.shown) || void 0 === Qe || Qe.video.classList.remove("brv-video-shown"), null === ee || void 0 === ee || ee.video.classList.add("brv-video-shown"), this.shown = ee)
      }
      evictExcept(ee) {
        for (const [Qe, je] of this.slots) ee.includes(je.segment) || (this.release(je), this.slots.delete(Qe))
      }
      release(ee) {
        this.shown === ee && (this.shown = null), ee.abort.abort(), ee.video.pause(), ee.video.removeAttribute("src"), ee.video.load(), ee.video.remove(), null !== ee.objectUrl && URL.revokeObjectURL(ee.objectUrl)
      }
      watchFrames(ee) {
        const {
          video: Qe
        } = ee;
        if ("function" !== typeof Qe.requestVideoFrameCallback) return;
        const je = (le, Me) => {
          if (!this.slots.has(ee.segment.sequence)) return;
          const ae = Qe.ownerDocument.defaultView,
            Re = null === ae ? 0 : ae.performance.timeOrigin - performance.timeOrigin,
            ne = nj(ee.segment, this.clock.timeAtWall(Me.expectedDisplayTime + Re)),
            Ye = this.lastPresented,
            re = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== Ye && Ye.slot === ee && re && this.clock.playing && Me.mediaTime > Ye.mediaTimeS) {
            const ee = Math.abs(function(ee, Qe, je) {
              return je < ee ? 1e3 * (je - ee) : 1e3 * Math.max(0, je - Qe)
            }(Ye.mediaTimeS, Me.mediaTime, Ye.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += ee, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, ee), ee <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: ee,
            mediaTimeS: Me.mediaTime,
            clockMediaTimeS: ne
          }, Qe.requestVideoFrameCallback(je)
        };
        Qe.requestVideoFrameCallback(je)
      }
    }
    const Kj = 1 / 30,
      ij = ["#noa-canvas", "#noa-container"];
    class Aj {
      constructor(ee, Qe) {
        var je, le, Me, ae, Re, ne, Ye, re;
        let oe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.IK = () => {
          this.frame = requestAnimationFrame(this.IK);
          const ee = performance.now();
          this.applySkips();
          const Qe = this.clock.timeMs();
          this.annotations.update(Qe, this.clock.speed), this.videoLayer.update(Qe), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(Qe)) : this.domLayer.update(Qe, this.clock.playing, ee);
          const je = this.getState();
          (null === this.lastState || function(ee, Qe) {
            return Object.keys(ee).some((je => "positionMs" === je ? Math.floor(ee.positionMs / 1e3) !== Math.floor(Qe.positionMs / 1e3) : ee[je] !== Qe[je]))
          }(je, this.lastState)) && this.emitState(je)
        };
        const Ke = () => performance.now();
        this.lowFps = null !== (je = oe.lowFps) && void 0 !== je ? je : 25;
        const ie = new se(Qe.domEvents);
        this.timeline = new We(Qe.windows.length > 0 ? Qe.windows : [ye(Qe, ie)]), this.chapters = [...Qe.chapters].sort(((ee, Qe) => ee.startMs - Qe.startMs)), this.annotations = new KQ(Qe, ie, this.timeline, {
          inactivityThresholdMs: null !== (le = oe.inactivityThresholdMs) && void 0 !== le ? le : 1e4,
          loadTelemetryChunk: null !== (Me = oe.loadTelemetryChunk) && void 0 !== Me ? Me : null,
          telemetryUrls: null !== (ae = oe.telemetryUrls) && void 0 !== ae ? ae : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new lQ(null !== (Re = oe.refreshUrls) && void 0 !== Re ? Re : null, (ee => {
          this.videoLayer.replaceSegments(Ce(ee.videoSegments), ee.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(ee.telemetryChunks)
        })), this.clock = new Ie(this.timeline.startMs, Ke), this.stage = new ZQ(ee, (() => {
          var ee;
          null === (ee = this.domLayer) || void 0 === ee || ee.invalidateCanvasRect()
        })), this.videoLayer = new oj(Ce(Qe.videoSegments), Qe.still, this.clock, Kj, Ke, null !== (ne = oe.segmentUrls) && void 0 !== ne ? ne : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = VQ.create(this.stage.element, Qe.domEvents, Qe.recordedPointer, ie, null !== (Ye = oe.canvasSelectors) && void 0 !== Ye ? Ye : ij, null !== (re = oe.resourceHosts) && void 0 !== re ? re : [], this.videoLayer, (ee => {
          this.stage.setViewport(ee)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.IK()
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
      subscribe(ee) {
        return this.listeners.add(ee), ee(this.getState()), () => {
          this.listeners.delete(ee)
        }
      }
      getState() {
        const ee = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(ee),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(ee),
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
      seekToPosition(ee) {
        this.seekToTime(this.timeline.toTime(ee))
      }
      seekBy(ee) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + ee)
      }
      stepFrame(ee) {
        this.clock.pause(), this.seekBy(ee * Kj * 1e3)
      }
      setSpeed(ee) {
        var Qe;
        this.clock.setSpeed(ee), null === (Qe = this.domLayer) || void 0 === Qe || Qe.setSpeed(ee), this.emit()
      }
      setSkipInactive(ee) {
        this.skipInactive = ee, this.emit()
      }
      goToChapter(ee) {
        const Qe = this.clock.timeMs(),
          je = 1 === ee ? this.chapters.find((ee => ee.startMs > Qe + 500)) : this.chapters.findLast((ee => ee.startMs < Qe - 2e3));
        void 0 !== je && this.seekToTime(je.startMs)
      }
      destroy() {
        var ee;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (ee = this.domLayer) || void 0 === ee || ee.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(ee) {
        return this.annotations.isHiddenAt(ee) ? "tabHidden" : this.videoLayer.failedAt(ee) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(ee) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var ee;
        if (!this.clock.playing) return;
        const Qe = this.clock.timeMs(),
          je = this.timeline.nextPlayableTime(Qe);
        if (null === je) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const le = this.skipInactive ? this.annotations.inactiveRanges.find((ee => je >= ee.startMs && je < ee.endMs - 500)) : void 0,
          Me = null !== (ee = null === le || void 0 === le ? void 0 : le.endMs) && void 0 !== ee ? ee : je;
        Me !== Qe && this.seekToTime(Me)
      }
      seekToTime(ee) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, ee))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var ee;
        null === (ee = this.domLayer) || void 0 === ee || ee.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(ee) {
        this.lastState = ee;
        for (const Qe of this.listeners) Qe(ee)
      }
    }
    const wj = 2500,
      fj = 5;

    function Nj(ee) {
      let {
        label: Qe,
        held: je,
        wide: le = !1
      } = ee;
      return (0, Ne.jsx)("span", {
        className: `brv-key${je?" brv-key-held":""}${le?" brv-key-wide":""}`,
        children: Qe
      })
    }
    const Pj = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function mj(ee) {
      const [Qe, je] = (0, le.useState)({
        bits: 0,
        presses: []
      });
      return (0, le.useEffect)((() => {
        let Qe = 0,
          le = "";
        const Me = () => {
          Qe = requestAnimationFrame(Me);
          const ae = ee.timeline.toTime(ee.getPositionMs()),
            {
              actions: Re,
              keys: ne
            } = ee.input,
            ie = function(ee, Qe) {
              const je = re(ee, Qe);
              return je < 0 ? 0 : ee[je].bits
            }(Re, ae),
            Ae = function(ee, Qe, je, le) {
              const Me = Math.floor(Qe / je) * je,
                ae = new Map;
              for (let Re = re(ee, Me + je); Re >= 0 && ee[Re].atMs >= Me; Re--) {
                const Qe = ee[Re];
                if (!Qe.down || !Qe.inPlay || Qe.atMs === Me + je) continue;
                const le = {
                    code: Qe.code,
                    unbound: Ye(Qe)
                  },
                  ne = oe(le),
                  re = ae.get(ne);
                void 0 === re ? ae.set(ne, {
                  key: le,
                  presses: 1
                }) : re.presses++
              }
              return [...ae].sort(((ee, Qe) => Ke([ee[0], ee[1].presses], [Qe[0], Qe[1].presses]))).slice(0, le).map((ee => {
                let [, {
                  key: Qe
                }] = ee;
                return Qe
              }))
            }(ne, ae, wj, fj),
            we = `${ie};${Ae.map((ee=>oe(ee))).join(",")}`;
          we !== le && (le = we, je({
            bits: ie,
            presses: Ae
          }))
        };
        return Me(), () => {
          cancelAnimationFrame(Qe)
        }
      }), [ee]), Qe
    }

    function pj(ee) {
      let {
        controller: Qe,
        labels: je
      } = ee;
      const {
        bits: le,
        presses: Me
      } = mj(Qe), ae = ee => function(ee, Qe) {
        return 0 !== (ee & 1 << Re.indexOf(Qe))
      }(le, ee);
      return (0, Ne.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, Ne.jsx)("div", {
          className: "brv-input-slot",
          children: Me.map((ee => {
            const Qe = Ae(ee.code);
            return (0, Ne.jsx)("span", {
              className: ee.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: ee.unbound ? je.unboundKey(Qe) : Qe
            }, oe(ee))
          }))
        }), (0, Ne.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, Ne.jsxs)("div", {
            className: "brv-keys",
            children: [(0, Ne.jsx)("div", {
              className: "brv-keys-row",
              children: (0, Ne.jsx)(Nj, {
                label: "W",
                held: ae("forward")
              })
            }), (0, Ne.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, Ne.jsx)(Nj, {
                label: "A",
                held: ae("left")
              }), (0, Ne.jsx)(Nj, {
                label: "S",
                held: ae("backward")
              }), (0, Ne.jsx)(Nj, {
                label: "D",
                held: ae("right")
              })]
            }), (0, Ne.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, Ne.jsx)(Nj, {
                label: "Shift",
                held: ae("sprint")
              }), (0, Ne.jsx)(Nj, {
                label: "Ctrl",
                held: ae("crouch")
              }), (0, Ne.jsx)(Nj, {
                label: "Space",
                held: ae("jump"),
                wide: !0
              })]
            })]
          }), (0, Ne.jsx)("div", {
            className: "brv-mouse",
            children: Pj.map((ee => {
              let {
                action: Qe,
                className: je
              } = ee;
              return (0, Ne.jsx)("span", {
                className: `${je}${ae(Qe)?" brv-key-held":""}`
              }, Qe)
            }))
          })]
        })]
      })
    }
    const cj = {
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
      fps: ee => `${ee} FPS`,
      keys: "Keys",
      unboundKey: ee => `${ee} does nothing here`,
      unboundKeys: ee => `${ee} did nothing`
    };

    function vj(ee) {
      let {
        path: Qe
      } = ee;
      return (0, Ne.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, Ne.jsx)("path", {
          d: Qe
        })
      })
    }
    const Sj = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function hj(ee) {
      let {
        label: Qe,
        onClick: je,
        children: le
      } = ee;
      return (0, Ne.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: Qe,
        "aria-label": Qe,
        onClick: je,
        children: le
      })
    }

    function Gj(ee) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === ee ? document.exitFullscreen() : ee.requestFullscreen()).catch((ee => {
        console.warn("Couldn't toggle fullscreen.", ee)
      }))
    }

    function Fj(ee) {
      let {
        data: Qe,
        className: je,
        autoPlay: Me = !1,
        options: ae,
        labels: Re = cj,
        onController: ne
      } = ee;
      const Ye = (0, le.useRef)(null),
        re = (0, le.useRef)(null),
        oe = (0, le.useRef)(ae);
      oe.current = ae;
      const Ke = (0, le.useRef)(Me);
      Ke.current = Me;
      const ie = (0, le.useRef)(ne);
      ie.current = ne;
      const [Ae, we] = (0, le.useState)(null), [fe, Pe] = (0, le.useState)(null), [pe, ce] = (0, le.useState)(!0), ve = () => {
        ce((ee => !ee))
      };
      (0, le.useEffect)((() => {
        var ee;
        ! function(ee) {
          if (null !== ee.getElementById(XQ)) return;
          const Qe = ee.createElement("style");
          Qe.id = XQ, Qe.textContent = EQ, ee.head.appendChild(Qe)
        }(document);
        const je = new Aj(Ye.current, Qe, oe.current),
          le = je.subscribe(Pe);
        return we(je), null === (ee = ie.current) || void 0 === ee || ee.call(ie, je), Ke.current && je.play(), re.current.focus({
          preventScroll: !0
        }), () => {
          var ee;
          le(), je.destroy(), null === (ee = ie.current) || void 0 === ee || ee.call(ie, null)
        }
      }), [Qe]);
      const he = null !== Ae && Ae.input.inputRecorded,
        Ge = null === Ae || null === fe ? void 0 : Ae.chapters.findLast((ee => Ae.timeline.toPosition(ee.startMs) <= fe.positionMs));
      return (0, Ne.jsxs)("div", {
        ref: re,
        className: void 0 === je ? "brv-player" : `brv-player ${je}`,
        tabIndex: 0,
        onKeyDown: ee => {
          if (ee.target instanceof HTMLSelectElement) return;
          if (" " === ee.key && ee.target !== ee.currentTarget && ee.target instanceof HTMLButtonElement) return;
          const Qe = function(ee) {
            let {
              key: Qe,
              shiftKey: je,
              ctrlKey: le,
              metaKey: Me,
              altKey: ae
            } = ee;
            if (le || Me || ae) return null;
            const Re = Number(Qe) - 1;
            if (/^[1-9]$/.test(Qe) && Re < Ue.length) return {
              type: "setSpeed",
              speed: Ue[Re]
            };
            switch (Qe.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: je ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: je ? 1e3 : 5e3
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
                  type: "chapter", direction: je ? -1 : 1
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
          }(ee);
          null !== Qe && null !== Ae && null !== fe && (ee.preventDefault(), function(ee, Qe, je, le) {
            switch (Qe.type) {
              case "togglePlay":
                ee.togglePlay();
                break;
              case "seekBy":
                ee.seekBy(Qe.deltaMs);
                break;
              case "stepFrame":
                ee.stepFrame(Qe.direction);
                break;
              case "setSpeed":
                ee.setSpeed(Qe.speed);
                break;
              case "chapter":
                ee.goToChapter(Qe.direction);
                break;
              case "toggleSkipInactive":
                ee.setSkipInactive(!je.skipInactive);
                break;
              case "toggleFullscreen":
                Gj(le.root);
                break;
              case "toggleKeys":
                le.toggleKeys()
            }
          }(Ae, Qe, fe, {
            root: ee.currentTarget,
            toggleKeys: ve
          }))
        },
        children: [(0, Ne.jsxs)("div", {
          ref: Ye,
          className: "brv-viewport",
          onClick: () => {
            null === Ae || void 0 === Ae || Ae.togglePlay()
          },
          children: [null !== fe && null !== fe.notice && (0, Ne.jsx)("div", {
            className: "brv-overlay",
            children: Re[fe.notice]
          }), null !== Ae && pe && he && (0, Ne.jsx)(pj, {
            controller: Ae,
            labels: Re
          })]
        }), null !== Ae && null !== fe && (0, Ne.jsxs)(Ne.Fragment, {
          children: [(0, Ne.jsx)(Se, {
            controller: Ae,
            frames: Ae.frames,
            input: Ae.input,
            markers: Ae.markers,
            inactiveRanges: Ae.inactiveRanges,
            videoGaps: Ae.videoGaps,
            labels: Re
          }), Ae.chapters.length > 1 && (0, Ne.jsx)("div", {
            className: "brv-chapters",
            children: Ae.chapters.map((ee => (0, Ne.jsxs)("button", {
              type: "button",
              className: ee === Ge ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                Ae.seekToPosition(Ae.timeline.toPosition(ee.startMs))
              },
              children: [ee.label, " \xb7 ", me(ee.endMs - ee.startMs)]
            }, ee.startMs)))
          }), (0, Ne.jsxs)("div", {
            className: "brv-controls",
            children: [(0, Ne.jsx)(hj, {
              label: fe.playing ? Re.pause : Re.play,
              onClick: () => {
                Ae.togglePlay()
              },
              children: (0, Ne.jsx)(vj, {
                path: fe.playing ? Sj.pause : Sj.play
              })
            }), (0, Ne.jsxs)("span", {
              className: "brv-time",
              children: [me(fe.positionMs), " / ", me(fe.durationMs)]
            }), (0, Ne.jsx)("select", {
              className: "brv-speed",
              value: fe.speed,
              title: `${Re.speed} (1-${Ue.length})`,
              "aria-label": Re.speed,
              onChange: ee => {
                Ae.setSpeed(Number(ee.target.value))
              },
              children: Ue.map((ee => (0, Ne.jsxs)("option", {
                value: ee,
                children: [ee, "x"]
              }, ee)))
            }), (0, Ne.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": fe.skipInactive,
              title: `${Re.skipInactive} (S)`,
              onClick: () => {
                Ae.setSkipInactive(!fe.skipInactive)
              },
              children: [(0, Ne.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), Re.skipInactive]
            }), he && (0, Ne.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": pe,
              title: `${Re.keys} (I)`,
              onClick: ve,
              children: [(0, Ne.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), Re.keys]
            }), document.fullscreenEnabled && (0, Ne.jsx)(hj, {
              label: Re.fullscreen,
              onClick: () => {
                Gj(re.current)
              },
              children: (0, Ne.jsx)(vj, {
                path: Sj.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var gj = je(7113);
    const tj = ["bloxd.io", window.location.hostname];

    function Bj(ee) {
      let {
        gameAnalyticsId: Qe,
        recordingId: je,
        userContext: Me,
        autoPlay: ae
      } = ee;
      const {
        t: Re
      } = (0, Ge.F)(), [ne, Ye] = (0, le.useState)({
        status: "loading"
      }), [re, oe] = (0, le.useState)(0), Ke = (0, le.useMemo)((() => function(ee) {
        return {
          play: ee("studio:replayPlay"),
          pause: ee("studio:replayPause"),
          speed: ee("studio:replaySpeed"),
          skipInactive: ee("studio:replaySkipIdle"),
          fullscreen: ee("studio:replayFullscreen"),
          tabHidden: ee("studio:replayTabHidden"),
          videoFailed: ee("studio:replayVideoFailed"),
          nothingToShow: ee("studio:replayNothingToShow"),
          videoGap: ee("studio:replayVideoGap"),
          error: ee("general:error"),
          graphicsCrash: ee("studio:replayMarkerGraphicsCrash"),
          death: ee("studio:replayMarkerDeath"),
          fps: Qe => ee("studio:replayFps", {
            fps: Qe
          }),
          keys: ee("studio:replayKeys"),
          unboundKey: Qe => ee("studio:replayUnboundKey", {
            key: Qe
          }),
          unboundKeys: Qe => ee("studio:replayUnboundKeys", {
            keys: Qe
          })
        }
      }(Re)), [Re]), ie = (0, le.useMemo)((() => ({
        resourceHosts: tj,
        loadTelemetryChunk: ze.v,
        refreshUrls: async () => (0, ze.m)(await gj.b.getReplay(Me, Qe, je)),
        segmentUrls: {
          load: async ee => (await gj.b.getReplaySegmentUrls(Me, Qe, je, ee, [])).videoSegments,
          maxSequences: Te.c
        },
        telemetryUrls: {
          load: async ee => (await gj.b.getReplaySegmentUrls(Me, Qe, je, [], ee)).telemetrySegments,
          maxSequences: Te.f
        }
      })), [Qe, je]);
      return (0, le.useEffect)((() => {
        let ee = !1;
        return Ye({
          status: "loading"
        }), (0, ze.w)({
          getReplay: () => gj.b.getReplay(Me, Qe, je),
          loadDomEvents: ze.t,
          onPreparing: () => {
            Ye({
              status: "preparing"
            })
          },
          wait: ee => new Promise((Qe => {
            setTimeout(Qe, ee)
          })),
          isCancelled: () => ee
        }).then((Qe => {
          if (!ee && null !== Qe) {
            const ee = (0, ze.p)(Qe.replay, Qe.domEvents, (ee => Re("studio:replayVisit", {
              number: ee
            })));
            Ye({
              status: "loaded",
              value: ee
            })
          }
        })).catch((Qe => {
          console.error("Failed to load studio replay", Qe), ee || Ye({
            status: "error",
            message: (0, ze.j)(Qe, Re("studio:replayLoadFailed"))
          })
        })), () => {
          ee = !0
        }
      }), [Qe, je, re]), "loading" === ne.status ? (0, Ne.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, Ne.jsx)(ge.d, {})
      }) : "preparing" === ne.status ? (0, Ne.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, Ne.jsx)(ge.d, {}), Re("studio:replayPreparing")]
      }) : "error" === ne.status ? (0, Ne.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [ne.message, (0, Ne.jsx)(te.$, {
          onClick: () => {
            oe((ee => ee + 1))
          },
          children: Re("general:tryAgain")
        })]
      }) : (0, Ne.jsx)(Fj, {
        className: "StudioReplayPlayer",
        data: ne.value,
        labels: Ke,
        options: ie,
        autoPlay: ae || re > 0
      })
    }

    function zj(ee) {
      let {
        onPlay: Qe
      } = ee;
      const {
        t: je
      } = (0, Ge.F)();
      return (0, Ne.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": je("general:play"),
        onClick: Qe,
        children: (0, Ne.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, Ne.jsx)(Be.e, {
            name: "play"
          })
        })
      })
    }
    const Lj = ze.I.replay,
      Tj = ze.I.filters,
      Uj = ze.I.endedAt,
      qj = {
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
      Jj = {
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

    function Wj(ee) {
      let {
        item: Qe,
        selected: je,
        onSelect: le
      } = ee;
      const {
        t: Me
      } = (0, Ge.F)(), Re = (0, ze.k)(Qe);
      return (0, Ne.jsxs)("button", {
        type: "button",
        className: ae()("StudioReplayListItem", {
          StudioReplayListItemSelected: je
        }),
        onClick: le,
        children: [(0, Ne.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, Ne.jsx)("span", {
            children: (0, ze.i)(Qe.startedAtMs)
          }), (0, Ne.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: me(Qe.inGameDurationMs)
          })]
        }), Re.length > 0 && (0, Ne.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: Re.map((ee => (0, Ne.jsx)("span", {
            className: ae()("StudioReplayTag", `StudioReplayTag-${ee}`),
            children: Me(Jj[ee])
          }, ee)))
        })]
      })
    }

    function Cj(ee) {
      let {
        gameAnalyticsId: Qe,
        userContext: je,
        availability: le
      } = ee;
      const {
        t: Me
      } = (0, Ge.F)();
      return "on" === le ? (0, Ne.jsx)(yj, {
        gameAnalyticsId: Qe,
        userContext: je
      }) : "failed" === le ? (0, Ne.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Ne.jsx)(Be.e, {
          name: "face-dizzy"
        }), Me("studio:replaysStartFailed"), (0, Ne.jsx)(te.$, {
          onClick: () => {
            he.e.startNow()
          },
          children: Me("general:tryAgain")
        })]
      }) : (0, Ne.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, Ne.jsx)(ge.d, {})
      })
    }

    function yj(ee) {
      var Qe, je;
      let {
        gameAnalyticsId: Me,
        userContext: Re
      } = ee;
      const {
        t: ne
      } = (0, Ge.F)(), Ye = function(ee, Qe) {
        const {
          t: je
        } = (0, Ge.F)(), [Me, ae] = (0, le.useState)({
          status: "loading"
        });
        return (0, le.useEffect)((() => {
          let le = !1;
          return ae({
            status: "loading"
          }), gj.b.listReplays(Qe, ee).then((ee => {
            le || ae({
              status: "loaded",
              value: ee
            })
          })).catch((ee => {
            console.error("Failed to list studio replays", ee), le || ae({
              status: "error",
              message: (0, ze.j)(ee, je("studio:replaysLoadFailed"))
            })
          })), () => {
            le = !0
          }
        }), [ee]), Me
      }(Me, Re), [re, oe] = (0, Fe.k)(), Ke = (0, ze.E)(re.get(Tj)), ie = (0, ze.A)(re.get(Uj)), Ae = re.get(Lj), we = "loaded" === Ye.status ? (0, ze.b)(Ye.value.recordings, Ke, ie) : [], fe = "loaded" === Ye.status ? (0, ze.K)(Ye.value.recordings, we, Ae) : [], Pe = null !== (Qe = null !== Ae && void 0 !== Ae ? Ae : null === (je = fe[0]) || void 0 === je ? void 0 : je.recordingId) && void 0 !== Qe ? Qe : null, [me, pe] = (0, le.useState)(Ae), [ce, ve] = (0, le.useState)(!1), Se = (0, le.useRef)(null), he = (0, le.useRef)(null !== Ae), Te = (0, le.useRef)(null);

      function Ue(ee) {
        ee === me && ee === Pe || (Te.current = null, he.current = !0, ve(!0), pe(ee), oe((Qe => {
          (0, Fe.f)(Qe, Lj, ee)
        }), {
          push: !0
        }))
      }

      function qe(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        Pe !== me && (Te.current = Pe), oe((je => {
          (0, Fe.f)(je, Lj, Pe), (0, Fe.f)(je, Tj, (0, ze.h)(ee)), Qe && (0, Fe.f)(je, Uj, null)
        }))
      }
      if ((0, le.useEffect)((() => {
          null !== Ae && Ae !== Te.current && pe(Ae)
        }), [Ae]), (0, le.useEffect)((() => {
          he.current && null !== Se.current && (he.current = !1, Se.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [me, Ye.status]), "loading" === Ye.status) return (0, Ne.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, Ne.jsx)(ge.d, {})
      });
      if ("error" === Ye.status) return (0, Ne.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Ne.jsx)(Be.e, {
          name: "face-dizzy"
        }), Ye.message]
      });
      const {
        recordings: Je,
        dailyQuota: We
      } = Ye.value;
      if (0 === Je.length) return (0, Ne.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Ne.jsx)(Be.e, {
          name: "video"
        }), ne(0 === We ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const Ce = ze.F.filter((ee => Je.some((Qe => (0, ze.z)(Qe, ee))))),
        ye = Pe !== me;
      return (0, Ne.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, Ne.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== ie && (0, Ne.jsxs)(te.$, {
            active: !0,
            onClick: () => {
              qe(Ke, !0)
            },
            children: [ne("studio:replaysFilterEndedAt", {
              minutes: (0, Le.A)(ie.minute, ie.orLonger ? ie.minute : 1 / 0)
            }), (0, Ne.jsx)(Be.e, {
              name: "xmark"
            })]
          }), Ce.map((ee => (0, Ne.jsx)(te.$, {
            active: Ke.includes(ee),
            onClick: () => {
              ! function(ee) {
                qe(Ke.includes(ee) ? Ke.filter((Qe => Qe !== ee)) : [...Ke, ee])
              }(ee)
            },
            children: ne(qj[ee])
          }, ee))), We > 0 && (0, Ne.jsx)("span", {
            className: "StudioReplaysQuota",
            children: ne("studio:replaysQuota", {
              count: We
            })
          })]
        }), (0, Ne.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, Ne.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === we.length && (0, Ne.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [ne("studio:replaysNoMatch"), (0, Ne.jsx)(te.$, {
                onClick: () => {
                  qe([], !0)
                },
                children: ne("studio:replaysClearFilters")
              })]
            }), fe.map((ee => (0, Ne.jsx)(Wj, {
              item: ee,
              selected: ee.recordingId === Pe,
              onSelect: () => {
                Ue(ee.recordingId)
              }
            }, ee.recordingId)))]
          }), null !== Pe && (0, Ne.jsxs)("div", {
            ref: Se,
            className: ae()("StudioReplayViewer", {
              StudioReplayViewerWaiting: ye
            }),
            children: [!ye && (0, Ne.jsx)(Bj, {
              gameAnalyticsId: Me,
              recordingId: Pe,
              userContext: Re,
              autoPlay: ce
            }, Pe), ye && (0, Ne.jsx)(zj, {
              onPlay: () => {
                Ue(Pe)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);