export const id = 343;
export const ids = [343];
export const modules = {
  43589: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => EN
    });
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe);
    const Ye = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      te = 3e3;

    function le(ee) {
      return ee.down && ee.inPlay && !ee.bound
    }

    function se(ee, Pe) {
      let Ne = 0,
        Me = ee.length;
      for (; Ne < Me;) {
        const qe = Ne + Me >> 1;
        ee[qe].atMs <= Pe ? Ne = qe + 1 : Me = qe
      }
      return Ne - 1
    }

    function Qe(ee) {
      let {
        code: Pe,
        unbound: Ne
      } = ee;
      return `${Pe}:${Ne}`
    }

    function xe(ee, Pe) {
      return Pe[1] - ee[1] || (ee[0] < Pe[0] ? -1 : 1)
    }
    const Re = {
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

    function Le(ee) {
      var Pe;
      const Ne = Re[ee];
      if (void 0 !== Ne) return Ne;
      const Me = null !== (Pe = /^(?:Key|Digit)(.)$/.exec(ee)) && void 0 !== Pe ? Pe : /^Numpad(.+)$/.exec(ee);
      return null !== Me ? ee.startsWith("Numpad") ? `Num ${Me[1]}` : Me[1] : ee
    }
    const me = 250,
      he = 60;
    var ue = Ne(1411);
    const He = 6;

    function Xe(ee) {
      const Pe = Math.max(0, Math.floor(ee / 1e3)),
        Ne = Math.floor(Pe / 3600),
        Me = Math.floor(Pe % 3600 / 60),
        qe = String(Pe % 60).padStart(2, "0");
      return Ne > 0 ? `${Ne}:${String(Me).padStart(2,"0")}:${qe}` : `${Me}:${qe}`
    }

    function de(ee, Pe) {
      return getComputedStyle(ee).getPropertyValue(Pe).trim()
    }

    function Ve(ee, Pe) {
      switch (ee.kind) {
        case "note":
          return ee.label;
        case "hidden":
          return Pe.tabHidden;
        default:
          return Pe[ee.kind]
      }
    }

    function Fe(ee) {
      let {
        draw: Pe,
        className: Ne
      } = ee;
      const qe = (0, Me.useRef)(null);
      return (0, Me.useEffect)((() => {
        const ee = qe.current,
          Ne = ee.getContext("2d");
        if (null === Pe || null === Ne) return;
        const {
          clientWidth: Me,
          clientHeight: ye
        } = ee, Ye = window.devicePixelRatio;
        ee.width = Math.round(Me * Ye), ee.height = Math.round(ye * Ye), Ne.setTransform(Ye, 0, 0, Ye, 0, 0), Pe(Ne, Me, ye, ee)
      }), [Pe]), (0, ue.jsx)("canvas", {
        ref: qe,
        className: Ne
      })
    }

    function Se(ee) {
      let {
        controller: Pe,
        frames: Ne,
        input: qe,
        markers: ye,
        inactiveRanges: Ye,
        videoGaps: se,
        labels: Qe
      } = ee;
      const {
        timeline: Re
      } = Pe, Se = (0, Me.useRef)(null), [Ze, je] = (0, Me.useState)(0), [Ke, ze] = (0, Me.useState)(null), We = (0, Me.useRef)(null), ke = Math.max(1, Re.durationMs);
      ! function(ee, Pe, Ne) {
        (0, Me.useEffect)((() => {
          let Me = 0,
            qe = NaN;
          const ye = () => {
            var Ye;
            Me = requestAnimationFrame(ye);
            const te = (null !== (Ye = Pe.current) && void 0 !== Ye ? Ye : ee.getPositionMs()) / Math.max(1, ee.timeline.durationMs) * 100;
            te !== qe && (qe = te, Ne.current.style.setProperty("--brv-position", `${te}%`))
          };
          return ye(), () => {
            cancelAnimationFrame(Me)
          }
        }), [ee])
      }(Pe, We, Se), (0, Me.useEffect)((() => {
        const ee = Se.current,
          Pe = new ResizeObserver((() => {
            je(ee.clientWidth)
          }));
        return Pe.observe(ee), () => {
          Pe.disconnect()
        }
      }), []);
      const De = (0, Me.useMemo)((() => 0 === Ze ? null : function(ee, Pe, Ne) {
          const Me = Math.max(1, Math.min(Ne, Math.floor(Pe.durationMs / me))),
            qe = Pe.durationMs / Me,
            ye = new Array(Me).fill(0);
          for (const Ye of ee) Pe.contains(Ye.atMs) && ye[Math.min(Me - 1, Math.floor(Pe.toPosition(Ye.atMs) / qe))]++;
          return {
            bucketMs: qe,
            fps: ye.map((ee => 0 === ee ? null : 1e3 * ee / qe))
          }
        }(Ne, Re, Math.round(Ze))), [Ne, Re, Ze]),
        Je = Pe.lowFps,
        ve = (0, Me.useMemo)((() => null === De ? null : (ee, Pe, Ne, Me) => {
          ! function(ee, Pe, Ne, Me, qe, ye) {
            ee.clearRect(0, 0, Ne, Me);
            const Ye = Ne / Pe.fps.length;
            Pe.fps.forEach(((Pe, Ne) => {
              if (null === Pe) return;
              const te = Math.max(1, Math.min(Pe, he) / he * Me);
              ee.fillStyle = Pe < qe ? ye.lowFps : ye.fps, ee.fillRect(Ne * Ye, Me - te, Math.max(1, Ye), te)
            }))
          }(ee, De, Pe, Ne, Je, {
            fps: de(Me, "--brv-fps"),
            lowFps: de(Me, "--brv-low-fps")
          })
        }), [De, Je]),
        pe = (0, Me.useMemo)((() => {
          if (0 === Ze || !qe.inputRecorded) return null;
          const ee = function(ee, Pe, Ne) {
            const Me = Math.max(1, Pe.durationMs) / Ne,
              qe = new Array(Ne).fill(0),
              ye = new Array(Ne).fill(0);
            for (const Ye of ee) {
              if (!Ye.down || !Pe.contains(Ye.atMs)) continue;
              const ee = Math.min(Ne - 1, Math.floor(Pe.toPosition(Ye.atMs) / Me));
              qe[ee]++, le(Ye) && ye[ee]++
            }
            return {
              presses: qe,
              unbound: ye
            }
          }(qe.keys, Re, Math.max(1, Math.round(Ze)));
          return (Pe, Ne, Me, qe) => {
            ! function(ee, Pe, Ne, Me, qe) {
              ee.clearRect(0, 0, Ne, Me);
              const ye = Ne / Pe.presses.length;
              Pe.presses.forEach(((Ne, Ye) => {
                if (0 === Ne) return;
                const te = Pe.unbound[Ye] > 0;
                ee.globalAlpha = te ? 1 : Math.min(1, .35 + .15 * Ne), ee.fillStyle = te ? qe.unbound : qe.presses, ee.fillRect(Ye * ye, 0, Math.max(te ? 2 : 1, ye), Me)
              })), ee.globalAlpha = 1
            }(Pe, ee, Ne, Me, {
              presses: de(qe, "--brv-key-press"),
              unbound: de(qe, "--brv-key-unbound")
            })
          }
        }), [qe, Re, Ze]),
        Ae = (0, Me.useMemo)((() => function(ee) {
          const Pe = [];
          for (const Me of ee) {
            var Ne;
            if (!le(Me)) continue;
            let ee = Pe.at(-1);
            (void 0 === ee || Me.atMs - ee.endMs > te) && (ee = {
              startMs: Me.atMs,
              endMs: Me.atMs,
              counts: new Map
            }, Pe.push(ee)), ee.endMs = Me.atMs, ee.counts.set(Me.code, (null !== (Ne = ee.counts.get(Me.code)) && void 0 !== Ne ? Ne : 0) + 1)
          }
          return Pe.map((ee => {
            let {
              startMs: Pe,
              endMs: Ne,
              counts: Me
            } = ee;
            return {
              startMs: Pe,
              endMs: Ne,
              keys: [...Me].sort(xe)
            }
          }))
        }(qe.keys.filter((ee => Re.contains(ee.atMs))))), [qe.keys, Re]),
        ne = ee => Re.toPosition(ee) / ke * 100,
        Ue = ee => ne(ee) / 100 * Ze,
        we = ee => {
          const Pe = Se.current.getBoundingClientRect();
          return {
            px: ee - Pe.left,
            positionMs: Math.max(0, Math.min(Pe.width, ee - Pe.left)) / Pe.width * ke
          }
        },
        Ee = null === Ke || 0 === Ze ? null : {
          px: Ke,
          positionMs: Math.max(0, Math.min(Ze, Ke)) / Ze * ke
        },
        Te = null === Ee || null === De ? null : function(ee, Pe) {
          const Ne = Math.max(0, Math.min(ee.fps.length - 1, Math.floor(Pe / ee.bucketMs))),
            Me = ee.fps[Ne];
          return null === Me ? null : Math.round(Me)
        }(De, Ee.positionMs),
        oe = null !== Ee && se.some((ee => Ee.px >= Ue(ee.startMs) && Ee.px < Ue(ee.endMs))),
        ge = null === Ee ? void 0 : ye.find((ee => {
          var Pe;
          return Ee.px >= Ue(ee.atMs) - He && Ee.px <= Ue(null !== (Pe = ee.endMs) && void 0 !== Pe ? Pe : ee.atMs) + He
        })),
        Ge = null === Ee ? void 0 : Ae.find((ee => Ee.px >= Ue(ee.startMs) - He && Ee.px <= Ue(ee.endMs) + He));
      return (0, ue.jsxs)("div", {
        ref: Se,
        className: qe.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: ee => {
          ee.currentTarget.setPointerCapture(ee.pointerId);
          const Pe = we(ee.clientX);
          ze(Pe.px), We.current = Pe.positionMs
        },
        onPointerMove: ee => {
          const Pe = we(ee.clientX);
          ze(Pe.px), null !== We.current && (We.current = Pe.positionMs)
        },
        onPointerUp: ee => {
          null !== We.current && (Pe.seekToPosition(we(ee.clientX).positionMs), We.current = null)
        },
        onPointerCancel: () => {
          We.current = null, ze(null)
        },
        onPointerLeave: () => {
          ze(null)
        },
        children: [(0, ue.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, ue.jsx)(Fe, {
            draw: ve,
            className: "brv-seekbar-canvas"
          }), Ye.map((ee => {
            const Pe = ne(ee.startMs);
            return (0, ue.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${Pe}%`,
                width: ne(ee.endMs) - Pe + "%"
              }
            }, ee.startMs)
          })), se.map((ee => {
            const Pe = ne(ee.startMs);
            return (0, ue.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${Pe}%`,
                width: ne(ee.endMs) - Pe + "%"
              }
            }, ee.startMs)
          })), (0, ue.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== Ee && (0, ue.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: Ee.px
            }
          })]
        }), qe.inputRecorded && (0, ue.jsx)(Fe, {
          draw: pe,
          className: "brv-seekbar-input"
        }), (0, ue.jsx)("div", {
          className: "brv-seekbar-markers",
          children: ye.map(((ee, Pe) => {
            var Ne;
            const Me = ne(ee.atMs),
              qe = void 0 !== ee.endMs;
            return (0, ue.jsx)("div", {
              className: `brv-marker brv-marker-${ee.kind}${qe?" brv-marker-range":""}`,
              style: {
                left: `${Me}%`,
                width: qe ? ne(null !== (Ne = ee.endMs) && void 0 !== Ne ? Ne : ee.atMs) - Me + "%" : void 0
              }
            }, Pe)
          }))
        }), (0, ue.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== Ee && (0, ue.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: Ee.px
          },
          children: [Xe(Ee.positionMs), null !== Te && ` \xb7 ${Qe.fps(Te)}`, void 0 !== ge && ` \xb7 ${Ve(ge,Qe)}`, oe && ` \xb7 ${Qe.videoGap}`, void 0 !== Ge && ` \xb7 ${Qe.unboundKeys((re=Ge.keys,re.map((ee=>{let[Pe,Ne]=ee;return Ne>1?`${Le(Pe)} \xd7${Ne}`:Le(Pe)})).join(", ")))}`]
        })]
      });
      var re
    }
    var Ze = Ne(7321),
      je = Ne(1535),
      Ke = Ne(7068),
      ze = Ne(1982),
      We = Ne(1974),
      ke = Ne(1874),
      De = Ne(9633),
      Je = Ne(8146),
      ve = Ne(8139);
    const pe = [.5, 1, 2, 4, 8, 16];
    var Ae = Ne(43595);

    function ne(ee) {
      const Pe = ee.filter((ee => ee.endMs > ee.startMs)).sort(((ee, Pe) => ee.startMs - Pe.startMs)),
        Ne = [];
      for (const Me of Pe) {
        const ee = Ne.at(-1);
        void 0 !== ee && Me.startMs <= ee.endMs ? ee.endMs = Math.max(ee.endMs, Me.endMs) : Ne.push({
          ...Me
        })
      }
      return Ne
    }
    class Ue {
      constructor(ee) {
        this.FR = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.FR = ne(ee), this.positionStarts = [];
        let Pe = 0;
        for (const Ne of this.FR) this.positionStarts.push(Pe), Pe += Ne.endMs - Ne.startMs;
        this.durationMs = Pe
      }
      get startMs() {
        var ee, Pe;
        return null !== (ee = null === (Pe = this.FR[0]) || void 0 === Pe ? void 0 : Pe.startMs) && void 0 !== ee ? ee : 0
      }
      get endMs() {
        var ee, Pe;
        return null !== (ee = null === (Pe = this.FR.at(-1)) || void 0 === Pe ? void 0 : Pe.endMs) && void 0 !== ee ? ee : 0
      }
      toPosition(ee) {
        for (let Pe = 0; Pe < this.FR.length; Pe++) {
          const Ne = this.FR[Pe];
          if (ee < Ne.endMs) return this.positionStarts[Pe] + Math.max(0, ee - Ne.startMs)
        }
        return this.durationMs
      }
      toTime(ee) {
        const Pe = Math.max(0, Math.min(this.durationMs, ee));
        for (let Ne = this.FR.length - 1; Ne >= 0; Ne--)
          if (Pe >= this.positionStarts[Ne]) return this.FR[Ne].startMs + (Pe - this.positionStarts[Ne]);
        return this.startMs
      }
      contains(ee) {
        return this.FR.some((Pe => ee >= Pe.startMs && ee < Pe.endMs))
      }
      nextPlayableTime(ee) {
        for (const Pe of this.FR) {
          if (ee < Pe.startMs) return Pe.startMs;
          if (ee < Pe.endMs) return ee
        }
        return null
      }
    }

    function we(ee) {
      return [...ee].sort(((ee, Pe) => ee.startMs - Pe.startMs))
    }

    function Ee(ee, Pe) {
      let Ne = 1 / 0,
        Me = -1 / 0;
      const qe = ee => {
        Ne = Math.min(Ne, ee), Me = Math.max(Me, ee)
      };
      for (const ye of [...ee.videoSegments, ...ee.telemetryChunks]) qe(ye.startMs), qe(ye.endMs);
      for (const ye of ee.domEvents) qe(Pe.toEpoch(ye.timestamp));
      return Ne < Me ? {
        startMs: Ne,
        endMs: Me
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class Te {
      constructor(ee, Pe) {
        this.wallNowMs = Pe, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = ee, this.anchorWallMs = Pe()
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
    const oe = "bloxd-clock";
    class ge {
      constructor(ee) {
        this.samples = void 0, this.samples = [];
        for (const Ne of ee) {
          var Pe;
          const ee = Ne.data;
          Ne.type === Ae.e.Custom && (null === ee || void 0 === ee ? void 0 : ee.tag) === oe && "number" === typeof(null === (Pe = ee.payload) || void 0 === Pe ? void 0 : Pe.epochMs) && this.samples.push({
            domMs: Ne.timestamp,
            offsetMs: ee.payload.epochMs - Ne.timestamp
          })
        }
        this.samples.sort(((ee, Pe) => ee.domMs - Pe.domMs))
      }
      toEpoch(ee) {
        return ee + this.offsetAtDom(ee)
      }
      toDom(ee) {
        return ee - this.offsetAtDom(ee)
      }
      offsetAtDom(ee) {
        var Pe, Ne;
        let Me = 0,
          qe = this.samples.length - 1;
        for (; Me < qe;) {
          const Pe = Math.ceil((Me + qe) / 2);
          this.samples[Pe].domMs <= ee ? Me = Pe : qe = Pe - 1
        }
        return null !== (Pe = null === (Ne = this.samples[Me]) || void 0 === Ne ? void 0 : Ne.offsetMs) && void 0 !== Pe ? Pe : 0
      }
    }
    const Ge = new Set([Ae.i.MouseMove, Ae.i.MouseInteraction, Ae.i.Scroll, Ae.i.Input, Ae.i.TouchMove, Ae.i.Drag]),
      re = "bloxd-active",
      Be = "player_death",
      Ce = "error",
      fe = {
        $exception: "error",
        [Ce]: "error",
        death: "death",
        [Be]: "death"
      };

    function Ie(ee, Pe, Ne) {
      return function(ee, Pe) {
        const Ne = [];
        for (const Me of ee) {
          let ee = Me.startMs;
          for (const qe of Pe) qe.endMs <= ee || qe.startMs >= Me.endMs || (qe.startMs > ee && Ne.push({
            startMs: ee,
            endMs: qe.startMs
          }), ee = Math.max(ee, qe.endMs));
          ee < Me.endMs && Ne.push({
            startMs: ee,
            endMs: Me.endMs
          })
        }
        return Ne
      }(function(ee) {
        const Pe = [];
        for (const Ne of ee) {
          const ee = Pe.at(-1);
          void 0 !== ee && Ne.atMs - ee.endMs <= 5e3 ? ee.endMs = Ne.atMs : Pe.push({
            startMs: Ne.atMs,
            endMs: Ne.atMs
          })
        }
        return Pe
      }(ee), ne([...Pe, ...Ne])).filter((ee => ee.endMs - ee.startMs >= 1e3))
    }

    function ie(ee) {
      var Pe, Ne, Me;
      return ee.type === Ae.e.IncrementalSnapshot ? Ge.has(null !== (Ne = null === (Me = ee.data) || void 0 === Me ? void 0 : Me.source) && void 0 !== Ne ? Ne : -1) : ee.type === Ae.e.Custom && (null === (Pe = ee.data) || void 0 === Pe ? void 0 : Pe.tag) === re
    }
    const Oe = {
        [Ae.k.MouseDown]: "mouse",
        [Ae.k.TouchStart]: "touch"
      },
      ce = {
        [Ae.k.MouseUp]: "mouse",
        [Ae.k.TouchEnd]: "touch",
        [Ae.k.TouchCancel]: "touch"
      };

    function ae(ee) {
      var Pe, Ne;
      const Me = ee.data;
      if (ee.type !== Ae.e.IncrementalSnapshot || (null === Me || void 0 === Me ? void 0 : Me.source) !== Ae.i.MouseInteraction) return null;
      const qe = Oe[null !== (Pe = Me.type) && void 0 !== Pe ? Pe : -1],
        ye = null !== qe && void 0 !== qe ? qe : ce[null !== (Ne = Me.type) && void 0 !== Ne ? Ne : -1];
      return void 0 === ye ? null : {
        kind: 1 === Me.pointerType ? "touch" : ye,
        change: void 0 === qe ? -1 : 1
      }
    }

    function be(ee) {
      var Pe;
      return ee.type === Ae.e.IncrementalSnapshot && (null === (Pe = ee.data) || void 0 === Pe ? void 0 : Pe.source) === Ae.i.Scroll
    }

    function eP(ee, Pe, Ne) {
      const Me = [],
        qe = {},
        ye = (ee, Pe) => {
          const Ne = qe[ee];
          void 0 !== Ne && (Me.push({
            startMs: Ne.sinceMs,
            endMs: Math.min(Pe, Ne.sinceMs + 6e4)
          }), delete qe[ee])
        };
      let Ye = 0;
      const te = ee => {
        for (; Ye < Ne.length && Ne[Ye].startMs <= ee; Ye++) ye("mouse", Ne[Ye].startMs), ye("touch", Ne[Ye].startMs)
      };
      for (const le of ee) {
        const ee = Pe.toEpoch(le.timestamp);
        te(ee);
        for (const Pe of ["mouse", "touch"]) void 0 !== qe[Pe] && ee - qe[Pe].sinceMs > 6e4 && ye(Pe, ee);
        if (be(le)) ye("touch", ee);
        else {
          const Pe = ae(le),
            Ne = null === Pe ? void 0 : qe[Pe.kind];
          1 === (null === Pe || void 0 === Pe ? void 0 : Pe.change) && void 0 === Ne ? qe[Pe.kind] = {
            count: 1,
            sinceMs: ee
          } : null !== Pe && void 0 !== Ne && (Ne.count += Pe.change, 0 === Ne.count && ye(Pe.kind, ee))
        }
        ie(le) && Me.push({
          startMs: ee,
          endMs: ee
        })
      }
      return te(1 / 0), ye("mouse", 1 / 0), ye("touch", 1 / 0), Me.sort(((ee, Pe) => ee.startMs - Pe.startMs))
    }

    function PP(ee, Pe) {
      const Ne = [];
      for (const Ye of ee)
        if (Ye.type === Ae.e.Custom) {
          var Me;
          const ee = null === (Me = Ye.data) || void 0 === Me ? void 0 : Me.tag,
            qe = void 0 === ee ? void 0 : fe[ee];
          void 0 !== qe && Ne.push({
            kind: qe,
            atMs: Pe.toEpoch(Ye.timestamp)
          })
        } else if (Ye.type === Ae.e.Plugin) {
        var qe, ye;
        const ee = Ye.data;
        "rrweb/console@1" !== (null === ee || void 0 === ee ? void 0 : ee.plugin) || "error" !== (null === (qe = ee.payload) || void 0 === qe ? void 0 : qe.level) && "assert" !== (null === (ye = ee.payload) || void 0 === ye ? void 0 : ye.level) || Ne.push({
          kind: "error",
          atMs: Pe.toEpoch(Ye.timestamp)
        })
      }
      return Ne
    }
    const NP = 3e6;
    class MP {
      constructor(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : NP;
        this.fetchUrls = ee, this.onUrls = Pe, this.wallNowMs = Ne, this.refreshableAfterMs = Me, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = Ne()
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
        const Pe = this.wallNowMs();
        this.lastRefreshWallMs = Pe;
        let Ne = !1;
        ee().then((ee => {
          this.destroyed || (this.urlsFetchedAtWallMs = Pe, this.onUrls(ee))
        })).catch((ee => {
          console.error("Failed to refresh the replay's URLs.", ee), Ne = !0
        })).finally((() => {
          this.inFlight = !1, Ne && this.request()
        }))
      }
    }
    class qP {
      constructor(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : NP;
        this.source = ee, this.description = Pe, this.wallNowMs = Ne, this.refreshableAfterMs = Me, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(ee) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const Pe = this.wallNowMs();
        for (const Ne of ee) this.entries.set(Ne.sequence, {
          urls: Ne,
          fetchedAtWallMs: Pe
        })
      }
      get(ee) {
        const Pe = this.getFresh(ee);
        return null !== Pe ? Pe : null === this.source || this.unavailable.has(ee) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(ee) {
        return null === this.getFresh(ee) && !this.unavailable.has(ee)
      }
      request(ee) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const Pe = ee.filter((ee => this.needs(ee)));
        Pe.length > 0 && this.fetch(this.source, Pe.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(ee) {
        const Pe = this.entries.get(ee);
        return void 0 === Pe ? null : null === this.source || this.wallNowMs() - Pe.fetchedAtWallMs < this.refreshableAfterMs ? Pe.urls : null
      }
      fetch(ee, Pe) {
        this.inFlight = !0;
        const Ne = this.wallNowMs();
        ee.load(Pe).then((ee => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const Me = new Set;
          for (const Pe of ee) this.entries.set(Pe.sequence, {
            urls: Pe,
            fetchedAtWallMs: Ne
          }), Me.add(Pe.sequence);
          for (const Ne of Pe) Me.has(Ne) || (console.warn(`Replay sequence ${Ne} has no ${this.description}.`), this.unavailable.add(Ne))
        })).catch((ee => {
          console.error(`Failed to fetch the replay's ${this.description}.`, ee), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class yP {
      constructor(ee, Pe, Ne, Me) {
        let qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          ye = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          Ye = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : NP;
        this.load = Pe, this.onLoaded = Ne, this.onFailed = Me, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = YP([]), this.hidden = [], this.destroyed = !1, this.chunks = [...ee].sort(((ee, Pe) => ee.startMs - Pe.startMs)).map((ee => ({
          chunk: ee,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new qP(qe, "telemetry URLs", ye, Ye), this.urls.reset(sP(ee))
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
      update(ee, Pe, Ne) {
        if (null === this.load || this.destroyed) return;
        const Me = Pe.toPosition(ee),
          qe = Pe.toTime(Me - 1e4),
          ye = Pe.toTime(Me + 6e4 * Math.max(1, Ne)),
          Ye = Pe.toTime(Me + 12e4 * Math.max(1, Ne)),
          te = this.chunks.filter((ee => "idle" === ee.status && ee.chunk.endMs >= qe && ee.chunk.startMs <= Ye)).sort(((Pe, Ne) => QP(ee, Pe.chunk) - QP(ee, Ne.chunk)));
        this.urls.request(te.flatMap((ee => {
          var Pe;
          let {
            chunk: Ne
          } = ee;
          return null !== (Pe = Ne.sequence) && void 0 !== Pe ? Pe : []
        })));
        for (const le of te) {
          if (this.loading >= 3) return;
          const ee = le.chunk.startMs <= ye ? this.getUrl(le.chunk) : null;
          null !== ee && this.startLoad(le, ee, this.load)
        }
      }
      replaceUrls(ee) {
        this.urls.reset(sP(ee));
        for (const Pe of this.chunks) {
          const Ne = ee.find((ee => ee.startMs === Pe.chunk.startMs && ee.endMs === Pe.chunk.endMs));
          void 0 !== Ne && (Pe.chunk = Ne, "failed" === Pe.status && (Pe.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(ee) {
        var Pe;
        if (void 0 === ee.sequence) return null !== (Pe = ee.url) && void 0 !== Pe ? Pe : null;
        const Ne = this.urls.get(ee.sequence);
        return "string" === typeof Ne ? null : Ne.url
      }
      startLoad(ee, Pe, Ne) {
        ee.status = "loading", ee.attempts++, this.loading++, Ne(Pe).then((Pe => {
          this.destroyed || (ee.status = "loaded", ee.telemetry = Pe, this.merge(), this.onLoaded())
        })).catch((Pe => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${ee.chunk.startMs}-${ee.chunk.endMs}.`, Pe), ee.status = ee.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const ee = function(ee) {
          const Pe = [];
          let Ne = !1;
          for (const Me of ee) {
            const ee = Pe.at(-1);
            if (null === Me.telemetry) {
              Ne = !1;
              continue
            }
            const qe = tP(Me.telemetry, Me.chunk);
            void 0 !== ee && Ne && Me.chunk.startMs <= ee.endMs + 1e3 ? (ee.telemetry.push(qe), ee.endMs = Me.chunk.endMs) : (Pe.push({
              telemetry: [qe],
              endMs: Me.chunk.endMs
            }), Ne = !0)
          }
          return Pe.map((ee => ({
            telemetry: lP(YP(ee.telemetry), ee.endMs),
            endMs: ee.endMs
          })))
        }(this.chunks);
        this.merged = YP(ee.map((ee => ee.telemetry))), this.hidden = ee.flatMap((ee => function(ee, Pe) {
          const Ne = [];
          let Me = null;
          for (const {
              atMs: qe,
              event: ye
            }
            of ee.events) "hidden" === ye && null === Me ? Me = qe : "visible" === ye && null !== Me && (Ne.push({
            startMs: Me,
            endMs: qe
          }), Me = null);
          return null !== Me && Ne.push({
            startMs: Me,
            endMs: Pe
          }), ne(Ne)
        }(ee.telemetry, ee.endMs)))
      }
    }

    function YP(ee) {
      return {
        inputRecorded: ee.some((ee => ee.keys.length > 0)),
        frames: ee.flatMap((ee => ee.frames)),
        states: ee.flatMap((ee => ee.states)),
        events: ee.flatMap((ee => ee.events)),
        actions: ee.flatMap((ee => ee.actions)),
        keys: ee.flatMap((ee => ee.keys))
      }
    }

    function tP(ee, Pe) {
      const {
        actions: Ne
      } = ee;
      return !ee.inputRecorded || Ne.length > 0 && Ne[0].atMs <= Pe.startMs + 1 ? ee : {
        ...ee,
        actions: [{
          atMs: Pe.startMs,
          bits: 0
        }, ...Ne]
      }
    }

    function lP(ee, Pe) {
      const Ne = ee.actions.at(-1);
      return void 0 === Ne || 0 === Ne.bits ? ee : {
        ...ee,
        actions: [...ee.actions, {
          atMs: Pe,
          bits: 0
        }]
      }
    }

    function sP(ee) {
      return ee.flatMap((ee => {
        let {
          sequence: Pe,
          url: Ne
        } = ee;
        return void 0 === Pe || void 0 === Ne ? [] : [{
          sequence: Pe,
          url: Ne
        }]
      }))
    }

    function QP(ee, Pe) {
      return ee < Pe.startMs ? Pe.startMs - ee : ee > Pe.endMs ? 2 * (ee - Pe.endMs) : 0
    }
    class xP {
      constructor(ee, Pe, Ne, Me) {
        this.data = ee, this.domClock = Pe, this.timeline = Ne, this.options = Me, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new yP(ee.telemetryChunks, Me.loadTelemetryChunk, (() => {
          this.rebuild()
        }), Me.onTelemetryFailed, Me.telemetryUrls), this.rebuild()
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
      update(ee, Pe) {
        this.telemetry.update(ee, this.timeline, Pe)
      }
      replaceTelemetryUrls(ee) {
        this.telemetry.replaceUrls(ee)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(ee) {
        return this.telemetry.hiddenRanges.some(RP(ee))
      }
      isVideoGapAt(ee) {
        return this.videoGapRanges.some(RP(ee))
      }
      rebuild() {
        const ee = this.telemetry.telemetry,
          Pe = this.telemetry.hiddenRanges;
        var Ne, Me;
        this.videoGapRanges = Ie(ee.frames, this.data.videoSegments, Pe), null !== this.activity && (Ne = this.activity.hidden, Me = Pe, Ne.length === Me.length && Ne.every(((ee, Pe) => ee.startMs === Me[Pe].startMs && ee.endMs === Me[Pe].endMs))) || (this.activity = {
          hidden: Pe,
          FR: eP(this.data.domEvents, this.domClock, Pe)
        }), this.inactiveRangeList = function(ee, Pe, Ne, Me) {
          const qe = [...Pe];
          if (ee.length > 0) {
            let Pe = Ne.startMs;
            for (const ye of [...ee, {
                startMs: Ne.endMs,
                endMs: Ne.endMs
              }]) {
              const ee = ye.startMs - 1e3;
              ee - Pe >= Me && qe.push({
                startMs: Pe,
                endMs: ee
              }), Pe = Math.max(Pe, ye.endMs)
            }
          }
          return ne(qe).filter((ee => ee.endMs - ee.startMs >= Me))
        }(this.activity.FR, Pe, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(ee) {
          const {
            timeline: Pe
          } = ee;
          return [...PP(ee.domEvents, ee.domClock), ...ee.telemetry.events.filter((ee => {
            let {
              event: Pe
            } = ee;
            return "contextLost" === Pe
          })).map((ee => {
            let {
              atMs: Pe
            } = ee;
            return {
              kind: "graphicsCrash",
              atMs: Pe
            }
          })), ...ee.hidden.map((ee => ({
            kind: "hidden",
            atMs: ee.startMs,
            endMs: ee.endMs
          }))), ...ee.extraMarkers].filter((ee => ee.atMs >= Pe.startMs && ee.atMs <= Pe.endMs && (Pe.contains(ee.atMs) || Pe.contains(ee.atMs - 1)))).sort(((ee, Pe) => ee.atMs - Pe.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: ee,
          extraMarkers: this.data.markers,
          hidden: Pe,
          timeline: this.timeline
        })
      }
    }

    function RP(ee) {
      return Pe => ee >= Pe.startMs && ee < Pe.endMs
    }
    class LP {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (ee, Pe, Ne) => {
            let {
              replayer: Me
            } = Ne;
            this.record(ee), Pe && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(Me)
            })))
          }
        }
      }
      settle(ee) {
        const Pe = ee.iframe.contentDocument;
        if (null === Pe || void 0 === Pe || !Pe.documentElement.classList.contains("rrweb-paused")) return;
        const Ne = ee.getMetaData().startTime + ee.getCurrentTime();
        ! function(ee, Pe, Ne, Me) {
          for (const qe of ee) {
            const ee = qe.effect,
              ye = Ne.get(Pe.getId(ee.target)),
              Ye = void 0 === ye ? 1 / 0 : Me - ye,
              te = Math.min(Math.max(Ye, Number(qe.currentTime)), Number(ee.getComputedTiming().endTime));
            Number.isFinite(te) && (qe.currentTime = te)
          }
        }(Pe.getAnimations(), ee.getMirror(), this.addedAt, Ne)
      }
      record(ee) {
        if (ee.type === Ae.e.FullSnapshot) this.addedAt.clear();
        else if (ee.type === Ae.e.IncrementalSnapshot && ee.data.source === Ae.i.Mutation) {
          for (const {
              id: Pe
            }
            of ee.data.removes) this.addedAt.delete(Pe);
          for (const {
              node: Pe
            }
            of ee.data.adds) this.addedAt.set(Pe.id, ee.timestamp)
        }
      }
    }
    const mP = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      hP = new Set(["srcset", "imagesrcset"]),
      uP = new Set(["to", "from", "by", "values"]),
      HP = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      XP = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      dP = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      VP = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      FP = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      SP = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      ZP = /^data:image\/(?!svg)/i,
      jP = "about:invalid";

    function KP(ee, Pe) {
      let {
        hosts: Ne
      } = Pe, Me = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const qe = ee.trim();
      if (/[\\\u0000-\u001f]/.test(qe)) return !1;
      if (!SP.test(qe)) return !0;
      let ye;
      try {
        ye = new URL(qe.startsWith("//") ? `https:${qe}` : qe)
      } catch {
        return !1
      }
      return "data:" === ye.protocol ? Me ? "text/css" !== qe.slice(5).split(/[,;]/)[0].trim().toLowerCase() : ZP.test(qe) : "blob:" === ye.protocol || ("http:" === ye.protocol || "https:" === ye.protocol) && Ne.some((ee => ye.hostname === ee || ye.hostname.endsWith(`.${ee}`)))
    }

    function zP(ee, Pe) {
      return ee.replace(XP, (function(ee) {
        for (var Ne = arguments.length, Me = new Array(Ne > 1 ? Ne - 1 : 0), qe = 1; qe < Ne; qe++) Me[qe - 1] = arguments[qe];
        if (KP(Me.slice(0, 7).find((ee => "string" === typeof ee)), Pe, !0)) return ee;
        const ye = ee.slice(0, 4).toLowerCase();
        return "url(" === ye ? `url("${jP}")` : "@imp" === ye ? `@import "${jP}"` : `"${jP}"`
      }))
    }

    function WP(ee) {
      return FP.test(ee.replace(XP, '""'))
    }

    function kP(ee) {
      let Pe = "between";
      for (let Ne = 0; Ne < ee.length; Ne++) {
        const Me = ee[Ne];
        if ("/" === Me && "*" === ee[Ne + 1]) {
          if (Ne = ee.indexOf("*/", Ne + 2), -1 === Ne) return "open";
          Ne++, Pe = "between"
        } else if ('"' === Me || "'" === Me) {
          for (Ne++; Ne < ee.length && ee[Ne] !== Me && !/[\n\r\f]/.test(ee[Ne]); Ne++) "\\" === ee[Ne] && Ne++;
          if (Ne >= ee.length) return "open";
          Pe = "token"
        } else "\\" === Me ? (Ne++, Pe = "token") : ";" === Me || "{" === Me || "}" === Me ? Pe = "between" : /\s/.test(Me) || (Pe = "token")
      }
      return Pe
    }

    function DP(ee, Pe) {
      const Ne = zP(ee, Pe);
      if (WP(Ne) || "open" === kP(Ne)) return "";
      if (!Ne.includes("\\")) return Ne;
      const Me = function(ee) {
        return ee.replace(VP, ((ee, Pe, Ne) => void 0 !== Pe ? String.fromCodePoint(Math.min(parseInt(Pe, 16), 1114111)) : null !== Ne && void 0 !== Ne ? Ne : ""))
      }(Ne);
      return zP(Me, Pe) !== Me || WP(Me) ? "" : Ne
    }

    function JP(ee, Pe) {
      const Ne = dP.test(ee) ? DP(ee, Pe) : ee;
      return Ne.split("/* rr_split */").every((ee => "between" === kP(ee))) ? Ne : ""
    }

    function vP(ee, Pe, Ne) {
      if ("string" === typeof Pe) {
        const Me = ee.toLowerCase();
        if (HP.has(Me)) return null;
        if (hP.has(Me)) return function(ee, Pe) {
          return ee.split(",").every((ee => {
            const Ne = ee.trim().split(/\s+/)[0];
            return void 0 === Ne || "" === Ne || KP(Ne, Pe)
          }))
        }(Pe, Ne) ? Pe : null;
        if (uP.has(Me)) {
          return Pe.split(";").every((ee => KP(ee, Ne))) ? vP("", Pe, Ne) : null
        }
        return mP.has(Me) ? KP(Pe, Ne) ? Pe : null : "_csstext" === Me ? JP(Pe, Ne) : dP.test(Pe) ? DP(Pe, Ne) : Pe
      }
      if (Array.isArray(Pe)) return Pe.map((ee => vP("", ee, Ne)));
      if (null !== Pe && "object" === typeof Pe) {
        const Me = "style" === ee.toLowerCase(),
          qe = {};
        for (const [ee, Ye] of Object.entries(Pe)) qe[ee] = vP(Me ? "" : ee, Ye, Ne);
        const {
          id: ye
        } = qe;
        if ("number" === typeof ye && Ne.styleTextIds.has(ye))
          for (const ee of ["textContent", "value"]) {
            const Pe = qe[ee];
            "string" === typeof Pe && (qe[ee] = JP(Pe, Ne))
          }
        return qe
      }
      return Pe
    }

    function pP(ee, Pe) {
      const Ne = (ee, Me) => {
        if (null === ee || "object" !== typeof ee) return;
        const qe = ee;
        if (Pe(qe, Me), Array.isArray(qe.childNodes))
          for (const Pe of qe.childNodes) Ne(Pe, qe.id)
      };
      for (const Me of ee) {
        const ee = Me.data;
        if (Me.type === Ae.e.FullSnapshot) Ne(null === ee || void 0 === ee ? void 0 : ee.node, null);
        else if (Me.type === Ae.e.IncrementalSnapshot && Array.isArray(null === ee || void 0 === ee ? void 0 : ee.adds))
          for (const Pe of ee.adds) Ne(null === Pe || void 0 === Pe ? void 0 : Pe.node, null === Pe || void 0 === Pe ? void 0 : Pe.parentId)
      }
    }

    function AP(ee) {
      const Pe = new Set,
        Ne = [];
      pP(ee, ((ee, Me) => {
        let {
          id: qe,
          tagName: ye
        } = ee;
        "number" === typeof qe && ("string" === typeof ye && "style" === ye.toLowerCase() && Pe.add(qe), Ne.push({
          id: qe,
          parentId: Me
        }))
      }));
      const Me = new Set;
      for (const {
          id: qe,
          parentId: ye
        }
        of Ne) "number" === typeof ye && Pe.has(ye) && Me.add(qe);
      return Me
    }
    const nP = {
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
      UP = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      wP = "(min-width: 0px)",
      EP = "(not (min-width: 0px))",
      TP = /@media\b[^{;]*/gi,
      oP = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      gP = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      GP = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function rP(ee) {
      const Pe = ee.attributes,
        Ne = null === Pe || void 0 === Pe ? void 0 : Pe.rel,
        Me = null === Pe || void 0 === Pe ? void 0 : Pe.href;
      return "link" === ee.tagName && "string" === typeof Ne && Ne.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof Me ? Me : null
    }

    function BP(ee) {
      const Pe = new Map;
      pP(ee, (ee => {
        const Ne = rP(ee);
        null !== Ne && Pe.set(ee.id, Ne)
      }));
      const Ne = new Map;
      for (const qe of ee) {
        const ee = qe.data;
        if (qe.type === Ae.e.IncrementalSnapshot && (null === ee || void 0 === ee ? void 0 : ee.source) === Ae.i.Mutation)
          for (const qe of null !== (Me = ee.attributes) && void 0 !== Me ? Me : []) {
            var Me;
            const ee = qe.attributes._cssText,
              ye = Pe.get(qe.id);
            "string" !== typeof ee || void 0 === ye || Ne.has(ye) || Ne.set(ye, ee)
          }
      }
      return Ne
    }

    function CP(ee, Pe, Ne) {
      var Me;
      if ("string" === typeof ee) {
        if (!Pe) return ee;
        const Me = function(ee) {
          return ee.replace(gP, "$1-webkit-mask-clip: $3; $2")
        }(ee);
        return null === Ne.pointer ? Me : function(ee, Pe) {
          return ee.replace(TP, (ee => ee.replace(oP, ((ee, Ne, Me) => {
            const qe = Ne.toLowerCase(),
              ye = nP[Pe][qe];
            if (void 0 === Me) return "none" === ye ? EP : wP;
            const Ye = Me.toLowerCase();
            return UP[qe].includes(Ye) ? Ye === ye ? wP : EP : ee
          }))))
        }(Me, Ne.pointer)
      }
      if (Array.isArray(ee)) {
        let Pe = !1;
        const Me = ee.map((ee => {
          const Me = CP(ee, !1, Ne);
          return Pe ||= Me !== ee, Me
        }));
        return Pe ? Me : ee
      }
      if (null === ee || "object" !== typeof ee) return ee;
      const qe = function(ee, Pe) {
          const Ne = ee.attributes,
            Me = rP(ee),
            qe = null !== Me && void 0 === (null === Ne || void 0 === Ne ? void 0 : Ne._cssText) ? Pe.sheets.get(Me) : void 0;
          return void 0 === qe ? ee : {
            ...ee,
            attributes: {
              ...Ne,
              _cssText: qe
            }
          }
        }(ee, Ne),
        {
          id: ye
        } = qe,
        Ye = "number" === typeof ye && Ne.styleTextIds.has(ye);
      let te = null;
      for (const [le, se] of Object.entries(qe)) {
        const ee = CP(se, GP.has(le) || Ye && ("textContent" === le || "value" === le), Ne);
        ee !== se && (te ??= {
          ...qe
        }, te[le] = ee)
      }
      return null !== (Me = te) && void 0 !== Me ? Me : qe
    }
    const fP = "brv-styles",
      IP = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      iP = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${IP.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class OP {
      static create(ee, Pe, Ne, Me, qe, ye, Ye, te) {
        if (!Pe.some((ee => ee.type === Ae.e.FullSnapshot))) return null;
        const le = function(ee, Pe) {
          const Ne = {
            sheets: BP(ee),
            styleTextIds: AP(ee),
            pointer: Pe
          };
          return ee.map((ee => {
            if (ee.type !== Ae.e.FullSnapshot && ee.type !== Ae.e.IncrementalSnapshot) return ee;
            const Pe = CP(ee.data, !1, Ne);
            return Pe === ee.data ? ee : {
              ...ee,
              data: Pe
            }
          }))
        }(function(ee, Pe) {
          const Ne = {
            hosts: Pe,
            styleTextIds: AP(ee)
          };
          return ee.map((ee => ee.type === Ae.e.Meta ? ee : {
            ...ee,
            data: vP("data", ee.data, Ne)
          }))
        }(Pe, ye), Ne);
        return new OP(ee, le, Me, qe, Ye, te)
      }
      constructor(ee, Pe, Ne, Me, qe, ye) {
        var Ye, te, le, se;
        this.domClock = Ne, this.canvasSelectors = Me, this.videoLayer = qe, this.replayer = void 0, this.pausedAnimations = new LP, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (Ye = null === (te = Pe[0]) || void 0 === te ? void 0 : te.timestamp) && void 0 !== Ye ? Ye : 0, this.lastDomMs = null !== (le = null === (se = Pe.at(-1)) || void 0 === se ? void 0 : se.timestamp) && void 0 !== le ? le : 0, this.replayer = new Ae.o(Pe, {
          root: ee,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: IP
        }), this.replayer.on("resize", (ee => {
          const {
            width: Pe,
            height: Ne
          } = ee;
          ye({
            width: Pe,
            height: Ne
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(ee, Pe) {
        const Ne = this.domOffsetAt(ee);
        Pe ? this.replayer.play(Ne) : this.replayer.pause(Ne), this.lastDomCheckMs = performance.now()
      }
      update(ee, Pe, Ne) {
        Ne - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = Ne, this.placeVideoOverCanvas()), Pe && Ne - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = Ne, this.checkDrift(ee))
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
        const Pe = this.domOffsetAt(ee);
        Pe >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - Pe) > 400 && this.replayer.play(Pe)
      }
      placeVideoOverCanvas() {
        const ee = this.replayer.iframe.contentDocument,
          Pe = null === ee ? null : function(ee, Pe) {
            for (const Ne of Pe) {
              const Pe = ee.querySelector(Ne);
              if (null !== Pe) return Pe
            }
            return null
          }(ee, this.canvasSelectors),
          Ne = this.videoLayer.element;
        null !== Pe ? (Ne.previousSibling !== Pe && Pe.after(Ne), Ne.style.display = "", Ne.style.left = `${Pe.offsetLeft}px`, Ne.style.top = `${Pe.offsetTop}px`, Ne.style.width = `${Pe.offsetWidth}px`, Ne.style.height = `${Pe.offsetHeight}px`) : Ne.style.display = "none"
      }
    }
    const cP = {
      width: 1280,
      height: 720
    };
    class aP {
      constructor(ee, Pe) {
        this.root = ee, this.onViewportChanged = Pe, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", ee.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(ee)
      }
      setViewport(ee) {
        var Pe;
        null === ee || ee.width <= 0 || ee.height <= 0 || ee.width === (null === (Pe = this.viewport) || void 0 === Pe ? void 0 : Pe.width) && ee.height === this.viewport.height || (this.viewport = ee, this.element.style.width = `${ee.width}px`, this.element.style.height = `${ee.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var ee;
        const Pe = null !== (ee = this.viewport) && void 0 !== ee ? ee : cP,
          Ne = this.root.getBoundingClientRect(),
          Me = Math.min(Ne.width / Pe.width, Ne.height / Pe.height),
          qe = (Ne.width - Pe.width * Me) / 2,
          ye = (Ne.height - Pe.height * Me) / 2;
        this.element.style.transform = `translate(${qe}px, ${ye}px) scale(${Me})`
      }
    }
    class bP {
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : NP;
        this.urls = void 0, this.urls = new qP(ee, "video URLs", Pe, Ne)
      }
      reset(ee) {
        this.urls.reset(ee.flatMap((ee => {
          var Pe;
          return null !== (Pe = function(ee) {
            return "url" in ee ? null === ee.url ? null : {
              sequence: ee.sequence,
              url: ee.url
            } : void 0 === ee.partUrls ? null : {
              sequence: ee.sequence,
              partUrls: ee.partUrls
            }
          }(ee)) && void 0 !== Pe ? Pe : []
        })))
      }
      get(ee) {
        return this.urls.get(ee)
      }
      update(ee, Pe, Ne) {
        this.urls.request(function(ee, Pe, Ne, Me) {
          return ee.filter((ee => ee.endMs > Pe && ee.startMs < Pe + Ne && Me(ee.sequence))).map((ee => ee.sequence))
        }(ee, Pe, 12e4 * Math.max(1, Ne), (ee => this.urls.needs(ee))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function eN(ee, Pe, Ne) {
      const Me = [];
      let qe = ee.length,
        ye = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, ee.length)
      }, (() => (async () => {
        for (; ye < qe;) {
          const te = ye++;
          try {
            Me[te] = await Pe(ee[te], Ne)
          } catch (Ye) {
            if (Ne.aborted) throw Ye;
            console.warn(`Replay video part ${te} failed to load; playing the parts before it.`, Ye), qe = Math.min(qe, te)
          }
        }
      })()))), Me.slice(0, qe)
    }

    function PN(ee) {
      const Pe = [];
      let Ne = 0;
      for (const Qe of ee) Pe.push(Ne), Ne += Qe.byteLength;
      let Me = 0;
      const qe = Ne => {
          for (; Pe[Me] > Ne;) Me--;
          for (; Me + 1 < Pe.length && Pe[Me + 1] <= Ne;) Me++;
          return ee[Me][Ne - Pe[Me]]
        },
        ye = ee => qe(ee) * 2 ** 24 + 65536 * qe(ee + 1) + 256 * qe(ee + 2) + qe(ee + 3);
      let Ye = 0,
        te = !1,
        le = !1,
        se = 0;
      for (; Ye + 8 <= Ne;) {
        const ee = String.fromCharCode(qe(Ye + 4), qe(Ye + 5), qe(Ye + 6), qe(Ye + 7));
        let Pe = ye(Ye);
        if (1 === Pe) {
          if (Ye + 16 > Ne) break;
          Pe = ye(Ye + 8) * 2 ** 32 + ye(Ye + 12)
        } else 0 === Pe && (Pe = Ne - Ye);
        if (Pe < 8 || Ye + Pe > Ne) break;
        Ye += Pe, "moov" === ee ? te = !0 : "moof" === ee ? le = !0 : "mdat" === ee && le ? (le = !1, se = Ye) : !le && se > 0 && (se = Ye)
      }
      return te && se > 0 ? se : null
    }
    async function NN(ee, Pe) {
      const Ne = await fetch(ee, {
        signal: Pe
      });
      if (!Ne.ok) throw new Error(`HTTP ${Ne.status}`);
      return Ne.arrayBuffer()
    }
    class MN {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : NN,
          Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = ee, this.capacity = Pe, this.blobs = new Map
      }
      get(ee, Pe) {
        const Ne = qN(ee, Pe),
          Me = this.blobs.get(Ne);
        return void 0 === Me ? null : (this.remember(Ne, Me), Me)
      }
      async load(ee, Pe, Ne) {
        const Me = await eN(Pe, this.fetchPart, Ne),
          qe = function(ee) {
            const Pe = ee.map((ee => new Uint8Array(ee))),
              Ne = PN(Pe);
            return null === Ne ? null : new Blob(function(ee, Pe) {
              const Ne = [];
              let Me = Pe;
              for (const qe of ee) {
                if (Me <= 0) break;
                Ne.push(qe.byteLength <= Me ? qe : qe.subarray(0, Me)), Me -= qe.byteLength
              }
              return Ne
            }(Pe, Ne), {
              type: "video/mp4"
            })
          }(Me);
        return null !== qe && Me.length === Pe.length && this.remember(qN(ee, Pe.length), qe), qe
      }
      remember(ee, Pe) {
        this.blobs.delete(ee), this.blobs.set(ee, Pe), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function qN(ee, Pe) {
      return `${ee}/${Pe}`
    }

    function yN(ee) {
      const Pe = function(ee) {
        return ee.map(((Pe, Ne) => {
          const Me = ee[Ne + 1];
          return void 0 === Me ? Pe.endMs : Math.min(Pe.endMs, Me.startMs)
        }))
      }(ee);
      return ee.map(((ee, Ne) => ({
        ...ee,
        endMs: Pe[Ne]
      }))).filter((ee => ee.endMs > ee.startMs))
    }

    function YN(ee, Pe) {
      let Ne = 0,
        Me = ee.length - 1;
      for (; Ne <= Me;) {
        const qe = Ne + Me >> 1,
          ye = ee[qe];
        if (Pe < ye.startMs) Me = qe - 1;
        else {
          if (!(Pe >= ye.endMs)) return ye;
          Ne = qe + 1
        }
      }
      return null
    }

    function tN(ee, Pe) {
      return (Pe - ee.startMs) / 1e3
    }

    function lN(ee) {
      return Math.max(.4, .1 * ee)
    }

    function sN(ee) {
      return Math.max(.0625, Math.min(16, ee))
    }
    class QN {
      constructor(ee, Pe, Ne, Me, qe, ye, Ye) {
        this.still = Pe, this.clock = Ne, this.frameDurationS = Me, this.wallNowMs = qe, this.onLoadFailed = Ye, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new MN, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = yN(ee), this.segmentUrls = new bP(ye), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(ee) {
        var Pe, Ne;
        const Me = null !== (Pe = null !== (Ne = YN(this.segments, ee)) && void 0 !== Ne ? Ne : this.segments.find((Pe => Pe.startMs > ee))) && void 0 !== Pe ? Pe : this.segments.at(-1);
        return void 0 === Me ? null : {
          width: Me.width,
          height: Me.height
        }
      }
      failedAt(ee) {
        const Pe = YN(this.segments, ee);
        return null !== Pe && this.failed.has(Pe.sequence)
      }
      replaceSegments(ee, Pe) {
        for (const Ne of this.slots.values()) this.release(Ne);
        this.slots.clear(), this.failed.clear(), this.segments = yN(ee), this.segmentUrls.reset(this.segments), this.still = Pe
      }
      update(ee) {
        var Pe, Ne;
        this.segmentUrls.update(this.segments, ee, this.clock.speed);
        const Me = YN(this.segments, ee),
          qe = function(ee, Pe) {
            const Ne = ee.find((ee => ee.startMs > Pe));
            return void 0 === Ne ? null : Ne.startMs - Pe <= ("parts" in Ne ? 15e3 : 8e3) ? Ne : null
          }(this.segments, ee);
        this.evictExcept([Me, qe, null !== (Pe = null === (Ne = this.shown) || void 0 === Ne ? void 0 : Ne.segment) && void 0 !== Pe ? Pe : null]), null !== qe && this.getSlot(qe), this.showStill(null === Me ? function(ee, Pe, Ne) {
          if (null === Pe) return null;
          const Me = ee.at(-1);
          return void 0 === Me ? Ne >= Pe.atMs - 1e4 ? Pe : null : Ne >= Me.endMs && Math.abs(Pe.atMs - Me.endMs) <= 1e4 ? Pe : null
        }(this.segments, this.still, ee) : null);
        const ye = null === Me ? null : this.getSlot(Me);
        if (null !== ye) {
          this.sync(ye, tN(ye.segment, ee)), ye.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !ye.video.seeking && this.show(ye);
          for (const ee of this.slots.values()) ee === ye || ee.video.paused || ee.video.pause()
        } else {
          null === Me && this.show(null);
          for (const ee of this.slots.values()) ee.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: ee,
          sumAbsDriftMs: Pe,
          maxAbsDriftMs: Ne,
          withinOneFrame: Me,
          seeks: qe
        } = this.stats;
        return {
          frames: ee,
          meanAbsDriftMs: 0 === ee ? 0 : Pe / ee,
          maxAbsDriftMs: Ne,
          withinOneFrame: 0 === ee ? 1 : Me / ee,
          seeks: qe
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
      sync(ee, Pe) {
        const {
          video: Ne
        } = ee;
        if (Ne.seeking) return;
        const {
          playing: Me,
          speed: qe
        } = this.clock, ye = Me && qe < 16, Ye = function(ee) {
          let {
            targetS: Pe,
            currentS: Ne,
            playing: Me,
            speed: qe,
            frameDurationS: ye
          } = ee;
          const Ye = Ne - Pe;
          if (!Me) return Math.abs(Ye) > ye / 2 ? {
            kind: "seek",
            mediaTimeS: Pe
          } : {
            kind: "none"
          };
          if (Math.abs(Ye) > lN(qe)) return {
            kind: "seek",
            mediaTimeS: Pe
          };
          if (Math.abs(Ye) < ye / 4) return {
            kind: "rate",
            playbackRate: sN(qe)
          };
          const te = qe - Ye / .5;
          return {
            kind: "rate",
            playbackRate: sN(Math.max(.5 * qe, Math.min(1.5 * qe, te)))
          }
        }({
          targetS: Pe,
          currentS: Ne.currentTime,
          playing: ye,
          speed: qe,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === Ye.kind) {
          const Pe = this.seekLatencyS * qe,
            te = Me ? ye ? Math.min(Pe, lN(qe) / 2) : Pe : 0;
          ee.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, ye && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), Ne.currentTime = Math.max(0, Ye.mediaTimeS + te)
        } else "rate" === Ye.kind && Math.abs(Ne.playbackRate - Ye.playbackRate) > .001 && (Ne.playbackRate = Ye.playbackRate);
        ye && Ne.paused && Ne.currentTime < Ne.duration ? (Ne.playbackRate = sN(qe), Ne.play().catch((ee => {
          console.warn("Replay video refused to play.", ee)
        }))) : ye || Ne.paused || Ne.pause()
      }
      getSlot(ee) {
        const Pe = this.slots.get(ee.sequence);
        if (void 0 !== Pe) return Pe;
        const Ne = "parts" in ee ? this.blobs.get(ee.sequence, ee.parts) : null,
          Me = null === Ne ? this.segmentUrls.get(ee.sequence) : null;
        if ("pending" === Me) return null;
        if ("failed" === Me) return this.failed.has(ee.sequence) || (console.error(`Replay video segment ${ee.sequence} has no URLs to load.`), this.markFailed(ee)), null;
        const qe = document.createElement("video");
        qe.className = "brv-video", qe.muted = !0, qe.playsInline = !0, qe.preload = "auto", qe.disablePictureInPicture = !0;
        const ye = {
          segment: ee,
          video: qe,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== Ne ? this.playBlob(ye, Ne) : null !== Me && ("url" in Me ? qe.src = Me.url : this.loadParts(ye, Me.partUrls)), qe.addEventListener("seeked", (() => {
          if (null !== ye.seekStartedWallMs) {
            const ee = (this.wallNowMs() - ye.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, ee), ye.seekStartedWallMs = null
          }
        })), qe.addEventListener("loadeddata", (() => {
          this.slots.get(ee.sequence) === ye && this.failed.delete(ee.sequence)
        })), qe.addEventListener("error", (() => {
          this.slots.get(ee.sequence) === ye && (console.error(`Replay video segment ${ee.sequence} failed to load.`, qe.error), this.markFailed(ee))
        })), this.watchFrames(ye), this.element.appendChild(qe), this.slots.set(ee.sequence, ye), ye
      }
      loadParts(ee, Pe) {
        this.blobs.load(ee.segment.sequence, Pe, ee.abort.signal).then((Pe => {
          if (this.slots.get(ee.segment.sequence) === ee) return null === Pe ? (console.error(`Replay video segment ${ee.segment.sequence} has no playable parts.`), void this.markFailed(ee.segment)) : void this.playBlob(ee, Pe)
        }), (Pe => {
          this.slots.get(ee.segment.sequence) === ee && (console.error(`Replay video segment ${ee.segment.sequence} failed to load.`, Pe), this.markFailed(ee.segment))
        }))
      }
      playBlob(ee, Pe) {
        ee.objectUrl = URL.createObjectURL(Pe), ee.video.src = ee.objectUrl
      }
      markFailed(ee) {
        this.failed.add(ee.sequence), this.onLoadFailed()
      }
      showStill(ee) {
        const Pe = null !== ee && ee.url !== this.failedStillUrl ? ee : null;
        null !== Pe && this.stillImage.getAttribute("src") !== Pe.url && (this.stillImage.src = Pe.url);
        const Ne = null !== Pe && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        Ne !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", Ne), this.stillShown = Ne)
      }
      show(ee) {
        var Pe;
        this.shown !== ee && (null === (Pe = this.shown) || void 0 === Pe || Pe.video.classList.remove("brv-video-shown"), null === ee || void 0 === ee || ee.video.classList.add("brv-video-shown"), this.shown = ee)
      }
      evictExcept(ee) {
        for (const [Pe, Ne] of this.slots) ee.includes(Ne.segment) || (this.release(Ne), this.slots.delete(Pe))
      }
      release(ee) {
        this.shown === ee && (this.shown = null), ee.abort.abort(), ee.video.pause(), ee.video.removeAttribute("src"), ee.video.load(), ee.video.remove(), null !== ee.objectUrl && URL.revokeObjectURL(ee.objectUrl)
      }
      watchFrames(ee) {
        const {
          video: Pe
        } = ee;
        if ("function" !== typeof Pe.requestVideoFrameCallback) return;
        const Ne = (Me, qe) => {
          if (!this.slots.has(ee.segment.sequence)) return;
          const ye = Pe.ownerDocument.defaultView,
            Ye = null === ye ? 0 : ye.performance.timeOrigin - performance.timeOrigin,
            te = tN(ee.segment, this.clock.timeAtWall(qe.expectedDisplayTime + Ye)),
            le = this.lastPresented,
            se = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== le && le.slot === ee && se && this.clock.playing && qe.mediaTime > le.mediaTimeS) {
            const ee = Math.abs(function(ee, Pe, Ne) {
              return Ne < ee ? 1e3 * (Ne - ee) : 1e3 * Math.max(0, Ne - Pe)
            }(le.mediaTimeS, qe.mediaTime, le.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += ee, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, ee), ee <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: ee,
            mediaTimeS: qe.mediaTime,
            clockMediaTimeS: te
          }, Pe.requestVideoFrameCallback(Ne)
        };
        Pe.requestVideoFrameCallback(Ne)
      }
    }
    const xN = 1 / 30,
      RN = ["#noa-canvas", "#noa-container"];
    class LN {
      constructor(ee, Pe) {
        var Ne, Me, qe, ye, Ye, te, le, se;
        let Qe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.tR = () => {
          this.frame = requestAnimationFrame(this.tR);
          const ee = performance.now();
          this.applySkips();
          const Pe = this.clock.timeMs();
          this.annotations.update(Pe, this.clock.speed), this.videoLayer.update(Pe), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(Pe)) : this.domLayer.update(Pe, this.clock.playing, ee);
          const Ne = this.getState();
          (null === this.lastState || function(ee, Pe) {
            return Object.keys(ee).some((Ne => "positionMs" === Ne ? Math.floor(ee.positionMs / 1e3) !== Math.floor(Pe.positionMs / 1e3) : ee[Ne] !== Pe[Ne]))
          }(Ne, this.lastState)) && this.emitState(Ne)
        };
        const xe = () => performance.now();
        this.lowFps = null !== (Ne = Qe.lowFps) && void 0 !== Ne ? Ne : 25;
        const Re = new ge(Pe.domEvents);
        this.timeline = new Ue(Pe.windows.length > 0 ? Pe.windows : [Ee(Pe, Re)]), this.chapters = [...Pe.chapters].sort(((ee, Pe) => ee.startMs - Pe.startMs)), this.annotations = new xP(Pe, Re, this.timeline, {
          inactivityThresholdMs: null !== (Me = Qe.inactivityThresholdMs) && void 0 !== Me ? Me : 1e4,
          loadTelemetryChunk: null !== (qe = Qe.loadTelemetryChunk) && void 0 !== qe ? qe : null,
          telemetryUrls: null !== (ye = Qe.telemetryUrls) && void 0 !== ye ? ye : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new MP(null !== (Ye = Qe.refreshUrls) && void 0 !== Ye ? Ye : null, (ee => {
          this.videoLayer.replaceSegments(we(ee.videoSegments), ee.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(ee.telemetryChunks)
        })), this.clock = new Te(this.timeline.startMs, xe), this.stage = new aP(ee, (() => {
          var ee;
          null === (ee = this.domLayer) || void 0 === ee || ee.invalidateCanvasRect()
        })), this.videoLayer = new QN(we(Pe.videoSegments), Pe.still, this.clock, xN, xe, null !== (te = Qe.segmentUrls) && void 0 !== te ? te : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = OP.create(this.stage.element, Pe.domEvents, Pe.recordedPointer, Re, null !== (le = Qe.canvasSelectors) && void 0 !== le ? le : RN, null !== (se = Qe.resourceHosts) && void 0 !== se ? se : [], this.videoLayer, (ee => {
          this.stage.setViewport(ee)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.tR()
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
        this.clock.pause(), this.seekBy(ee * xN * 1e3)
      }
      setSpeed(ee) {
        var Pe;
        this.clock.setSpeed(ee), null === (Pe = this.domLayer) || void 0 === Pe || Pe.setSpeed(ee), this.emit()
      }
      setSkipInactive(ee) {
        this.skipInactive = ee, this.emit()
      }
      goToChapter(ee) {
        const Pe = this.clock.timeMs(),
          Ne = 1 === ee ? this.chapters.find((ee => ee.startMs > Pe + 500)) : this.chapters.findLast((ee => ee.startMs < Pe - 2e3));
        void 0 !== Ne && this.seekToTime(Ne.startMs)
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
        const Pe = this.clock.timeMs(),
          Ne = this.timeline.nextPlayableTime(Pe);
        if (null === Ne) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const Me = this.skipInactive ? this.annotations.inactiveRanges.find((ee => Ne >= ee.startMs && Ne < ee.endMs - 500)) : void 0,
          qe = null !== (ee = null === Me || void 0 === Me ? void 0 : Me.endMs) && void 0 !== ee ? ee : Ne;
        qe !== Pe && this.seekToTime(qe)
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
        for (const Pe of this.listeners) Pe(ee)
      }
    }
    const mN = 2500,
      hN = 5;

    function uN(ee) {
      let {
        label: Pe,
        held: Ne,
        wide: Me = !1
      } = ee;
      return (0, ue.jsx)("span", {
        className: `brv-key${Ne?" brv-key-held":""}${Me?" brv-key-wide":""}`,
        children: Pe
      })
    }
    const HN = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function XN(ee) {
      const [Pe, Ne] = (0, Me.useState)({
        bits: 0,
        presses: []
      });
      return (0, Me.useEffect)((() => {
        let Pe = 0,
          Me = "";
        const qe = () => {
          Pe = requestAnimationFrame(qe);
          const ye = ee.timeline.toTime(ee.getPositionMs()),
            {
              actions: Ye,
              keys: te
            } = ee.input,
            Re = function(ee, Pe) {
              const Ne = se(ee, Pe);
              return Ne < 0 ? 0 : ee[Ne].bits
            }(Ye, ye),
            Le = function(ee, Pe, Ne, Me) {
              const qe = Math.floor(Pe / Ne) * Ne,
                ye = new Map;
              for (let Ye = se(ee, qe + Ne); Ye >= 0 && ee[Ye].atMs >= qe; Ye--) {
                const Pe = ee[Ye];
                if (!Pe.down || !Pe.inPlay || Pe.atMs === qe + Ne) continue;
                const Me = {
                    code: Pe.code,
                    unbound: le(Pe)
                  },
                  te = Qe(Me),
                  se = ye.get(te);
                void 0 === se ? ye.set(te, {
                  key: Me,
                  presses: 1
                }) : se.presses++
              }
              return [...ye].sort(((ee, Pe) => xe([ee[0], ee[1].presses], [Pe[0], Pe[1].presses]))).slice(0, Me).map((ee => {
                let [, {
                  key: Pe
                }] = ee;
                return Pe
              }))
            }(te, ye, mN, hN),
            me = `${Re};${Le.map((ee=>Qe(ee))).join(",")}`;
          me !== Me && (Me = me, Ne({
            bits: Re,
            presses: Le
          }))
        };
        return qe(), () => {
          cancelAnimationFrame(Pe)
        }
      }), [ee]), Pe
    }

    function dN(ee) {
      let {
        controller: Pe,
        labels: Ne
      } = ee;
      const {
        bits: Me,
        presses: qe
      } = XN(Pe), ye = ee => function(ee, Pe) {
        return 0 !== (ee & 1 << Ye.indexOf(Pe))
      }(Me, ee);
      return (0, ue.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, ue.jsx)("div", {
          className: "brv-input-slot",
          children: qe.map((ee => {
            const Pe = Le(ee.code);
            return (0, ue.jsx)("span", {
              className: ee.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: ee.unbound ? Ne.unboundKey(Pe) : Pe
            }, Qe(ee))
          }))
        }), (0, ue.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, ue.jsxs)("div", {
            className: "brv-keys",
            children: [(0, ue.jsx)("div", {
              className: "brv-keys-row",
              children: (0, ue.jsx)(uN, {
                label: "W",
                held: ye("forward")
              })
            }), (0, ue.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, ue.jsx)(uN, {
                label: "A",
                held: ye("left")
              }), (0, ue.jsx)(uN, {
                label: "S",
                held: ye("backward")
              }), (0, ue.jsx)(uN, {
                label: "D",
                held: ye("right")
              })]
            }), (0, ue.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, ue.jsx)(uN, {
                label: "Shift",
                held: ye("sprint")
              }), (0, ue.jsx)(uN, {
                label: "Ctrl",
                held: ye("crouch")
              }), (0, ue.jsx)(uN, {
                label: "Space",
                held: ye("jump"),
                wide: !0
              })]
            })]
          }), (0, ue.jsx)("div", {
            className: "brv-mouse",
            children: HN.map((ee => {
              let {
                action: Pe,
                className: Ne
              } = ee;
              return (0, ue.jsx)("span", {
                className: `${Ne}${ye(Pe)?" brv-key-held":""}`
              }, Pe)
            }))
          })]
        })]
      })
    }
    const VN = {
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

    function FN(ee) {
      let {
        path: Pe
      } = ee;
      return (0, ue.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, ue.jsx)("path", {
          d: Pe
        })
      })
    }
    const SN = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function ZN(ee) {
      let {
        label: Pe,
        onClick: Ne,
        children: Me
      } = ee;
      return (0, ue.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: Pe,
        "aria-label": Pe,
        onClick: Ne,
        children: Me
      })
    }

    function jN(ee) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === ee ? document.exitFullscreen() : ee.requestFullscreen()).catch((ee => {
        console.warn("Couldn't toggle fullscreen.", ee)
      }))
    }

    function KN(ee) {
      let {
        data: Pe,
        className: Ne,
        autoPlay: qe = !1,
        options: ye,
        labels: Ye = VN,
        onController: te
      } = ee;
      const le = (0, Me.useRef)(null),
        se = (0, Me.useRef)(null),
        Qe = (0, Me.useRef)(ye);
      Qe.current = ye;
      const xe = (0, Me.useRef)(qe);
      xe.current = qe;
      const Re = (0, Me.useRef)(te);
      Re.current = te;
      const [Le, me] = (0, Me.useState)(null), [he, He] = (0, Me.useState)(null), [de, Ve] = (0, Me.useState)(!0), Fe = () => {
        Ve((ee => !ee))
      };
      (0, Me.useEffect)((() => {
        var ee;
        ! function(ee) {
          if (null !== ee.getElementById(fP)) return;
          const Pe = ee.createElement("style");
          Pe.id = fP, Pe.textContent = iP, ee.head.appendChild(Pe)
        }(document);
        const Ne = new LN(le.current, Pe, Qe.current),
          Me = Ne.subscribe(He);
        return me(Ne), null === (ee = Re.current) || void 0 === ee || ee.call(Re, Ne), xe.current && Ne.play(), se.current.focus({
          preventScroll: !0
        }), () => {
          var ee;
          Me(), Ne.destroy(), null === (ee = Re.current) || void 0 === ee || ee.call(Re, null)
        }
      }), [Pe]);
      const Ze = null !== Le && Le.input.inputRecorded,
        je = null === Le || null === he ? void 0 : Le.chapters.findLast((ee => Le.timeline.toPosition(ee.startMs) <= he.positionMs));
      return (0, ue.jsxs)("div", {
        ref: se,
        className: void 0 === Ne ? "brv-player" : `brv-player ${Ne}`,
        tabIndex: 0,
        onKeyDown: ee => {
          if (ee.target instanceof HTMLSelectElement) return;
          if (" " === ee.key && ee.target !== ee.currentTarget && ee.target instanceof HTMLButtonElement) return;
          const Pe = function(ee) {
            let {
              key: Pe,
              shiftKey: Ne,
              ctrlKey: Me,
              metaKey: qe,
              altKey: ye
            } = ee;
            if (Me || qe || ye) return null;
            const Ye = Number(Pe) - 1;
            if (/^[1-9]$/.test(Pe) && Ye < pe.length) return {
              type: "setSpeed",
              speed: pe[Ye]
            };
            switch (Pe.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: Ne ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: Ne ? 1e3 : 5e3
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
                  type: "chapter", direction: Ne ? -1 : 1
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
          null !== Pe && null !== Le && null !== he && (ee.preventDefault(), function(ee, Pe, Ne, Me) {
            switch (Pe.type) {
              case "togglePlay":
                ee.togglePlay();
                break;
              case "seekBy":
                ee.seekBy(Pe.deltaMs);
                break;
              case "stepFrame":
                ee.stepFrame(Pe.direction);
                break;
              case "setSpeed":
                ee.setSpeed(Pe.speed);
                break;
              case "chapter":
                ee.goToChapter(Pe.direction);
                break;
              case "toggleSkipInactive":
                ee.setSkipInactive(!Ne.skipInactive);
                break;
              case "toggleFullscreen":
                jN(Me.root);
                break;
              case "toggleKeys":
                Me.toggleKeys()
            }
          }(Le, Pe, he, {
            root: ee.currentTarget,
            toggleKeys: Fe
          }))
        },
        children: [(0, ue.jsxs)("div", {
          ref: le,
          className: "brv-viewport",
          onClick: () => {
            null === Le || void 0 === Le || Le.togglePlay()
          },
          children: [null !== he && null !== he.notice && (0, ue.jsx)("div", {
            className: "brv-overlay",
            children: Ye[he.notice]
          }), null !== Le && de && Ze && (0, ue.jsx)(dN, {
            controller: Le,
            labels: Ye
          })]
        }), null !== Le && null !== he && (0, ue.jsxs)(ue.Fragment, {
          children: [(0, ue.jsx)(Se, {
            controller: Le,
            frames: Le.frames,
            input: Le.input,
            markers: Le.markers,
            inactiveRanges: Le.inactiveRanges,
            videoGaps: Le.videoGaps,
            labels: Ye
          }), Le.chapters.length > 1 && (0, ue.jsx)("div", {
            className: "brv-chapters",
            children: Le.chapters.map((ee => (0, ue.jsxs)("button", {
              type: "button",
              className: ee === je ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                Le.seekToPosition(Le.timeline.toPosition(ee.startMs))
              },
              children: [ee.label, " \xb7 ", Xe(ee.endMs - ee.startMs)]
            }, ee.startMs)))
          }), (0, ue.jsxs)("div", {
            className: "brv-controls",
            children: [(0, ue.jsx)(ZN, {
              label: he.playing ? Ye.pause : Ye.play,
              onClick: () => {
                Le.togglePlay()
              },
              children: (0, ue.jsx)(FN, {
                path: he.playing ? SN.pause : SN.play
              })
            }), (0, ue.jsxs)("span", {
              className: "brv-time",
              children: [Xe(he.positionMs), " / ", Xe(he.durationMs)]
            }), (0, ue.jsx)("select", {
              className: "brv-speed",
              value: he.speed,
              title: `${Ye.speed} (1-${pe.length})`,
              "aria-label": Ye.speed,
              onChange: ee => {
                Le.setSpeed(Number(ee.target.value))
              },
              children: pe.map((ee => (0, ue.jsxs)("option", {
                value: ee,
                children: [ee, "x"]
              }, ee)))
            }), (0, ue.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": he.skipInactive,
              title: `${Ye.skipInactive} (S)`,
              onClick: () => {
                Le.setSkipInactive(!he.skipInactive)
              },
              children: [(0, ue.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), Ye.skipInactive]
            }), Ze && (0, ue.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": de,
              title: `${Ye.keys} (I)`,
              onClick: Fe,
              children: [(0, ue.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), Ye.keys]
            }), document.fullscreenEnabled && (0, ue.jsx)(ZN, {
              label: Ye.fullscreen,
              onClick: () => {
                jN(se.current)
              },
              children: (0, ue.jsx)(FN, {
                path: SN.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var zN = Ne(8133);
    const WN = ["bloxd.io", window.location.hostname];

    function kN(ee) {
      let {
        gameAnalyticsId: Pe,
        recordingId: Ne,
        userContext: qe,
        autoPlay: ye
      } = ee;
      const {
        t: Ye
      } = (0, je.D)(), [te, le] = (0, Me.useState)({
        status: "loading"
      }), [se, Qe] = (0, Me.useState)(0), xe = (0, Me.useMemo)((() => function(ee) {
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
          fps: Pe => ee("studio:replayFps", {
            fps: Pe
          }),
          keys: ee("studio:replayKeys"),
          unboundKey: Pe => ee("studio:replayUnboundKey", {
            key: Pe
          }),
          unboundKeys: Pe => ee("studio:replayUnboundKeys", {
            keys: Pe
          })
        }
      }(Ye)), [Ye]), Re = (0, Me.useMemo)((() => ({
        resourceHosts: WN,
        loadTelemetryChunk: De.A,
        refreshUrls: async () => (0, De.s)(await zN.d.getReplay(qe, Pe, Ne)),
        segmentUrls: {
          load: async ee => (await zN.d.getReplaySegmentUrls(qe, Pe, Ne, ee, [])).videoSegments,
          maxSequences: ve.e
        },
        telemetryUrls: {
          load: async ee => (await zN.d.getReplaySegmentUrls(qe, Pe, Ne, [], ee)).telemetrySegments,
          maxSequences: ve.j
        }
      })), [Pe, Ne]);
      return (0, Me.useEffect)((() => {
        let ee = !1;
        return le({
          status: "loading"
        }), (0, De.E)({
          getReplay: () => zN.d.getReplay(qe, Pe, Ne),
          loadDomEvents: De.y,
          onPreparing: () => {
            le({
              status: "preparing"
            })
          },
          wait: ee => new Promise((Pe => {
            setTimeout(Pe, ee)
          })),
          isCancelled: () => ee
        }).then((Pe => {
          if (!ee && null !== Pe) {
            const ee = (0, De.v)(Pe.replay, Pe.domEvents, (ee => Ye("studio:replayVisit", {
              number: ee
            })));
            le({
              status: "loaded",
              value: ee
            })
          }
        })).catch((Pe => {
          console.error("Failed to load studio replay", Pe), ee || le({
            status: "error",
            message: (0, De.l)(Pe, Ye("studio:replayLoadFailed"))
          })
        })), () => {
          ee = !0
        }
      }), [Pe, Ne, se]), "loading" === te.status ? (0, ue.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, ue.jsx)(ze.b, {})
      }) : "preparing" === te.status ? (0, ue.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, ue.jsx)(ze.b, {}), Ye("studio:replayPreparing")]
      }) : "error" === te.status ? (0, ue.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [te.message, (0, ue.jsx)(We.Z, {
          onClick: () => {
            Qe((ee => ee + 1))
          },
          children: Ye("general:tryAgain")
        })]
      }) : (0, ue.jsx)(KN, {
        className: "StudioReplayPlayer",
        data: te.value,
        labels: xe,
        options: Re,
        autoPlay: ye || se > 0
      })
    }

    function DN(ee) {
      let {
        onPlay: Pe
      } = ee;
      const {
        t: Ne
      } = (0, je.D)();
      return (0, ue.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": Ne("general:play"),
        onClick: Pe,
        children: (0, ue.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, ue.jsx)(ke.b, {
            name: "play"
          })
        })
      })
    }
    var JN = Ne(1623);
    const vN = De.R.replay,
      pN = De.R.filters,
      AN = De.R.endedAt,
      nN = {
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
      UN = {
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

    function wN(ee) {
      let {
        item: Pe,
        selected: Ne,
        onSelect: Me
      } = ee;
      const {
        t: qe
      } = (0, je.D)(), Ye = (0, De.o)(Pe);
      return (0, ue.jsxs)("button", {
        type: "button",
        className: ye()("StudioReplayListItem", {
          StudioReplayListItemSelected: Ne
        }),
        onClick: Me,
        children: [(0, ue.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, ue.jsx)("span", {
            children: (0, De.i)(Pe.startedAtMs)
          }), (0, ue.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: Xe(Pe.inGameDurationMs)
          })]
        }), Ye.length > 0 && (0, ue.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: Ye.map((ee => (0, ue.jsx)("span", {
            className: ye()("StudioReplayTag", `StudioReplayTag-${ee}`),
            children: qe(UN[ee])
          }, ee)))
        })]
      })
    }

    function EN(ee) {
      let {
        gameAnalyticsId: Pe,
        userContext: Ne,
        availability: Me
      } = ee;
      const {
        t: qe
      } = (0, je.D)();
      return "on" === Me ? (0, ue.jsx)(TN, {
        gameAnalyticsId: Pe,
        userContext: Ne
      }) : "failed" === Me ? (0, ue.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, ue.jsx)(ke.b, {
          name: "face-dizzy"
        }), qe("studio:replaysStartFailed"), (0, ue.jsx)(We.Z, {
          onClick: () => {
            Ze.d.startNow()
          },
          children: qe("general:tryAgain")
        })]
      }) : (0, ue.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, ue.jsx)(ze.b, {})
      })
    }

    function TN(ee) {
      var Pe, Ne;
      let {
        gameAnalyticsId: qe,
        userContext: Ye
      } = ee;
      const {
        t: te
      } = (0, je.D)(), le = function(ee, Pe) {
        const {
          t: Ne
        } = (0, je.D)(), [qe, ye] = (0, Me.useState)({
          status: "loading"
        });
        return (0, Me.useEffect)((() => {
          let Me = !1;
          return ye({
            status: "loading"
          }), zN.d.listReplays(Pe, ee).then((ee => {
            Me || ye({
              status: "loaded",
              value: ee
            })
          })).catch((ee => {
            console.error("Failed to list studio replays", ee), Me || ye({
              status: "error",
              message: (0, De.l)(ee, Ne("studio:replaysLoadFailed"))
            })
          })), () => {
            Me = !0
          }
        }), [ee]), qe
      }(qe, Ye), [se, Qe] = (0, Ke.m)(), xe = (0, De.N)(se.get(pN)), Re = (0, De.J)(se.get(AN)), Le = se.get(vN), me = "loaded" === le.status ? (0, De.b)(le.value.recordings, xe, Re) : [], he = "loaded" === le.status ? (0, De.S)(le.value.recordings, me, Le) : [], He = null !== (Pe = null !== Le && void 0 !== Le ? Le : null === (Ne = he[0]) || void 0 === Ne ? void 0 : Ne.recordingId) && void 0 !== Pe ? Pe : null, [Xe, de] = (0, Me.useState)(Le), [Ve, Fe] = (0, Me.useState)(!1), Se = (0, Me.useRef)(null), Ze = (0, Me.useRef)(null !== Le), ve = (0, Me.useRef)(null);

      function pe(ee) {
        ee === Xe && ee === He || (ve.current = null, Ze.current = !0, Fe(!0), de(ee), Qe((Pe => {
          (0, Ke.h)(Pe, vN, ee)
        }), {
          push: !0
        }))
      }

      function Ae(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        He !== Xe && (ve.current = He), Qe((Ne => {
          (0, Ke.h)(Ne, vN, He), (0, Ke.h)(Ne, pN, (0, De.g)(ee)), Pe && (0, Ke.h)(Ne, AN, null)
        }))
      }
      if ((0, Me.useEffect)((() => {
          null !== Le && Le !== ve.current && de(Le)
        }), [Le]), (0, Me.useEffect)((() => {
          Ze.current && null !== Se.current && (Ze.current = !1, Se.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [Xe, le.status]), "loading" === le.status) return (0, ue.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, ue.jsx)(ze.b, {})
      });
      if ("error" === le.status) return (0, ue.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, ue.jsx)(ke.b, {
          name: "face-dizzy"
        }), le.message]
      });
      const {
        recordings: ne,
        dailyQuota: Ue
      } = le.value;
      if (0 === ne.length) return (0, ue.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, ue.jsx)(ke.b, {
          name: "video"
        }), te(0 === Ue ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const we = De.Q.filter((ee => ne.some((Pe => (0, De.H)(Pe, ee))))),
        Ee = He !== Xe;
      return (0, ue.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, ue.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== Re && (0, ue.jsxs)(We.Z, {
            active: !0,
            onClick: () => {
              Ae(xe, !0)
            },
            children: [te("studio:replaysFilterEndedAt", {
              minutes: (0, Je.y)(Re.minute, Re.orLonger ? Re.minute : 1 / 0)
            }), (0, ue.jsx)(ke.b, {
              name: "xmark"
            })]
          }), we.map((ee => (0, ue.jsx)(We.Z, {
            active: xe.includes(ee),
            onClick: () => {
              ! function(ee) {
                Ae(xe.includes(ee) ? xe.filter((Pe => Pe !== ee)) : [...xe, ee])
              }(ee)
            },
            children: te(nN[ee])
          }, ee))), Ue > 0 && (0, ue.jsx)("span", {
            className: "StudioReplaysQuota",
            children: te("studio:replaysQuota", {
              count: Ue
            })
          })]
        }), (0, ue.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, ue.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === me.length && (0, ue.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [te("studio:replaysNoMatch"), (0, ue.jsx)(We.Z, {
                onClick: () => {
                  Ae([], !0)
                },
                children: te("studio:replaysClearFilters")
              })]
            }), he.map((ee => (0, ue.jsx)(wN, {
              item: ee,
              selected: ee.recordingId === He,
              onSelect: () => {
                pe(ee.recordingId)
              }
            }, ee.recordingId)))]
          }), null !== He && (0, ue.jsxs)(JN.e, {
            level: 2,
            surface: "page",
            ref: Se,
            className: ye()("StudioReplayViewer", {
              StudioReplayViewerWaiting: Ee
            }),
            children: [!Ee && (0, ue.jsx)(kN, {
              gameAnalyticsId: qe,
              recordingId: He,
              userContext: Ye,
              autoPlay: Ve
            }, He), Ee && (0, ue.jsx)(DN, {
              onPlay: () => {
                pe(He)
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