export const id = 313;
export const ids = [313];
export const modules = {
  43502: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => wP
    });
    var Be = Pe(59),
      fe = Pe(1251),
      Ee = Pe.n(fe);
    const Ne = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      Qe = 3e3;

    function Fe(ee) {
      return ee.down && ee.inPlay && !ee.bound
    }

    function ge(ee, Me) {
      let Pe = 0,
        Be = ee.length;
      for (; Pe < Be;) {
        const fe = Pe + Be >> 1;
        ee[fe].atMs <= Me ? Pe = fe + 1 : Be = fe
      }
      return Pe - 1
    }

    function Ue(ee) {
      let {
        code: Me,
        unbound: Pe
      } = ee;
      return `${Me}:${Pe}`
    }

    function Ke(ee, Me) {
      return Me[1] - ee[1] || (ee[0] < Me[0] ? -1 : 1)
    }
    const ke = {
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

    function ie(ee) {
      var Me;
      const Pe = ke[ee];
      if (void 0 !== Pe) return Pe;
      const Be = null !== (Me = /^(?:Key|Digit)(.)$/.exec(ee)) && void 0 !== Me ? Me : /^Numpad(.+)$/.exec(ee);
      return null !== Be ? ee.startsWith("Numpad") ? `Num ${Be[1]}` : Be[1] : ee
    }
    const de = 250,
      me = 60;
    var Oe = Pe(1456);
    const Re = 6;

    function ue(ee) {
      const Me = Math.max(0, Math.floor(ee / 1e3)),
        Pe = Math.floor(Me / 3600),
        Be = Math.floor(Me % 3600 / 60),
        fe = String(Me % 60).padStart(2, "0");
      return Pe > 0 ? `${Pe}:${String(Be).padStart(2,"0")}:${fe}` : `${Be}:${fe}`
    }

    function Ze(ee, Me) {
      return getComputedStyle(ee).getPropertyValue(Me).trim()
    }

    function Se(ee, Me) {
      switch (ee.kind) {
        case "note":
          return ee.label;
        case "hidden":
          return Me.tabHidden;
        default:
          return Me[ee.kind]
      }
    }

    function re(ee) {
      let {
        draw: Me,
        className: Pe
      } = ee;
      const fe = (0, Be.useRef)(null);
      return (0, Be.useEffect)((() => {
        const ee = fe.current,
          Pe = ee.getContext("2d");
        if (null === Me || null === Pe) return;
        const {
          clientWidth: Be,
          clientHeight: Ee
        } = ee, Ne = window.devicePixelRatio;
        ee.width = Math.round(Be * Ne), ee.height = Math.round(Ee * Ne), Pe.setTransform(Ne, 0, 0, Ne, 0, 0), Me(Pe, Be, Ee, ee)
      }), [Me]), (0, Oe.jsx)("canvas", {
        ref: fe,
        className: Pe
      })
    }

    function Ie(ee) {
      let {
        controller: Me,
        frames: Pe,
        input: fe,
        markers: Ee,
        inactiveRanges: Ne,
        videoGaps: ge,
        labels: Ue
      } = ee;
      const {
        timeline: ke
      } = Me, Ie = (0, Be.useRef)(null), [De, be] = (0, Be.useState)(0), [ve, ne] = (0, Be.useState)(null), Ae = (0, Be.useRef)(null), ae = Math.max(1, ke.durationMs);
      ! function(ee, Me, Pe) {
        (0, Be.useEffect)((() => {
          let Be = 0,
            fe = NaN;
          const Ee = () => {
            var Ne;
            Be = requestAnimationFrame(Ee);
            const Qe = (null !== (Ne = Me.current) && void 0 !== Ne ? Ne : ee.getPositionMs()) / Math.max(1, ee.timeline.durationMs) * 100;
            Qe !== fe && (fe = Qe, Pe.current.style.setProperty("--brv-position", `${Qe}%`))
          };
          return Ee(), () => {
            cancelAnimationFrame(Be)
          }
        }), [ee])
      }(Me, Ae, Ie), (0, Be.useEffect)((() => {
        const ee = Ie.current,
          Me = new ResizeObserver((() => {
            be(ee.clientWidth)
          }));
        return Me.observe(ee), () => {
          Me.disconnect()
        }
      }), []);
      const oe = (0, Be.useMemo)((() => 0 === De ? null : function(ee, Me, Pe) {
          const Be = Math.max(1, Math.min(Pe, Math.floor(Me.durationMs / de))),
            fe = Me.durationMs / Be,
            Ee = new Array(Be).fill(0);
          for (const Ne of ee) Me.contains(Ne.atMs) && Ee[Math.min(Be - 1, Math.floor(Me.toPosition(Ne.atMs) / fe))]++;
          return {
            bucketMs: fe,
            fps: Ee.map((ee => 0 === ee ? null : 1e3 * ee / fe))
          }
        }(Pe, ke, Math.round(De))), [Pe, ke, De]),
        we = Me.lowFps,
        Je = (0, Be.useMemo)((() => null === oe ? null : (ee, Me, Pe, Be) => {
          ! function(ee, Me, Pe, Be, fe, Ee) {
            ee.clearRect(0, 0, Pe, Be);
            const Ne = Pe / Me.fps.length;
            Me.fps.forEach(((Me, Pe) => {
              if (null === Me) return;
              const Qe = Math.max(1, Math.min(Me, me) / me * Be);
              ee.fillStyle = Me < fe ? Ee.lowFps : Ee.fps, ee.fillRect(Pe * Ne, Be - Qe, Math.max(1, Ne), Qe)
            }))
          }(ee, oe, Me, Pe, we, {
            fps: Ze(Be, "--brv-fps"),
            lowFps: Ze(Be, "--brv-low-fps")
          })
        }), [oe, we]),
        Xe = (0, Be.useMemo)((() => {
          if (0 === De || !fe.inputRecorded) return null;
          const ee = function(ee, Me, Pe) {
            const Be = Math.max(1, Me.durationMs) / Pe,
              fe = new Array(Pe).fill(0),
              Ee = new Array(Pe).fill(0);
            for (const Ne of ee) {
              if (!Ne.down || !Me.contains(Ne.atMs)) continue;
              const ee = Math.min(Pe - 1, Math.floor(Me.toPosition(Ne.atMs) / Be));
              fe[ee]++, Fe(Ne) && Ee[ee]++
            }
            return {
              presses: fe,
              unbound: Ee
            }
          }(fe.keys, ke, Math.max(1, Math.round(De)));
          return (Me, Pe, Be, fe) => {
            ! function(ee, Me, Pe, Be, fe) {
              ee.clearRect(0, 0, Pe, Be);
              const Ee = Pe / Me.presses.length;
              Me.presses.forEach(((Pe, Ne) => {
                if (0 === Pe) return;
                const Qe = Me.unbound[Ne] > 0;
                ee.globalAlpha = Qe ? 1 : Math.min(1, .35 + .15 * Pe), ee.fillStyle = Qe ? fe.unbound : fe.presses, ee.fillRect(Ne * Ee, 0, Math.max(Qe ? 2 : 1, Ee), Be)
              })), ee.globalAlpha = 1
            }(Me, ee, Pe, Be, {
              presses: Ze(fe, "--brv-key-press"),
              unbound: Ze(fe, "--brv-key-unbound")
            })
          }
        }), [fe, ke, De]),
        le = (0, Be.useMemo)((() => function(ee) {
          const Me = [];
          for (const Be of ee) {
            var Pe;
            if (!Fe(Be)) continue;
            let ee = Me.at(-1);
            (void 0 === ee || Be.atMs - ee.endMs > Qe) && (ee = {
              startMs: Be.atMs,
              endMs: Be.atMs,
              counts: new Map
            }, Me.push(ee)), ee.endMs = Be.atMs, ee.counts.set(Be.code, (null !== (Pe = ee.counts.get(Be.code)) && void 0 !== Pe ? Pe : 0) + 1)
          }
          return Me.map((ee => {
            let {
              startMs: Me,
              endMs: Pe,
              counts: Be
            } = ee;
            return {
              startMs: Me,
              endMs: Pe,
              keys: [...Be].sort(Ke)
            }
          }))
        }(fe.keys.filter((ee => ke.contains(ee.atMs))))), [fe.keys, ke]),
        Ge = ee => ke.toPosition(ee) / ae * 100,
        Ve = ee => Ge(ee) / 100 * De,
        ye = ee => {
          const Me = Ie.current.getBoundingClientRect();
          return {
            px: ee - Me.left,
            positionMs: Math.max(0, Math.min(Me.width, ee - Me.left)) / Me.width * ae
          }
        },
        Le = null === ve || 0 === De ? null : {
          px: ve,
          positionMs: Math.max(0, Math.min(De, ve)) / De * ae
        },
        Ce = null === Le || null === oe ? null : function(ee, Me) {
          const Pe = Math.max(0, Math.min(ee.fps.length - 1, Math.floor(Me / ee.bucketMs))),
            Be = ee.fps[Pe];
          return null === Be ? null : Math.round(Be)
        }(oe, Le.positionMs),
        We = null !== Le && ge.some((ee => Le.px >= Ve(ee.startMs) && Le.px < Ve(ee.endMs))),
        Ye = null === Le ? void 0 : Ee.find((ee => {
          var Me;
          return Le.px >= Ve(ee.atMs) - Re && Le.px <= Ve(null !== (Me = ee.endMs) && void 0 !== Me ? Me : ee.atMs) + Re
        })),
        Te = null === Le ? void 0 : le.find((ee => Le.px >= Ve(ee.startMs) - Re && Le.px <= Ve(ee.endMs) + Re));
      return (0, Oe.jsxs)("div", {
        ref: Ie,
        className: fe.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: ee => {
          ee.currentTarget.setPointerCapture(ee.pointerId);
          const Me = ye(ee.clientX);
          ne(Me.px), Ae.current = Me.positionMs
        },
        onPointerMove: ee => {
          const Me = ye(ee.clientX);
          ne(Me.px), null !== Ae.current && (Ae.current = Me.positionMs)
        },
        onPointerUp: ee => {
          null !== Ae.current && (Me.seekToPosition(ye(ee.clientX).positionMs), Ae.current = null)
        },
        onPointerCancel: () => {
          Ae.current = null, ne(null)
        },
        onPointerLeave: () => {
          ne(null)
        },
        children: [(0, Oe.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, Oe.jsx)(re, {
            draw: Je,
            className: "brv-seekbar-canvas"
          }), Ne.map((ee => {
            const Me = Ge(ee.startMs);
            return (0, Oe.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${Me}%`,
                width: Ge(ee.endMs) - Me + "%"
              }
            }, ee.startMs)
          })), ge.map((ee => {
            const Me = Ge(ee.startMs);
            return (0, Oe.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${Me}%`,
                width: Ge(ee.endMs) - Me + "%"
              }
            }, ee.startMs)
          })), (0, Oe.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== Le && (0, Oe.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: Le.px
            }
          })]
        }), fe.inputRecorded && (0, Oe.jsx)(re, {
          draw: Xe,
          className: "brv-seekbar-input"
        }), (0, Oe.jsx)("div", {
          className: "brv-seekbar-markers",
          children: Ee.map(((ee, Me) => {
            var Pe;
            const Be = Ge(ee.atMs),
              fe = void 0 !== ee.endMs;
            return (0, Oe.jsx)("div", {
              className: `brv-marker brv-marker-${ee.kind}${fe?" brv-marker-range":""}`,
              style: {
                left: `${Be}%`,
                width: fe ? Ge(null !== (Pe = ee.endMs) && void 0 !== Pe ? Pe : ee.atMs) - Be + "%" : void 0
              }
            }, Me)
          }))
        }), (0, Oe.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== Le && (0, Oe.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: Le.px
          },
          children: [ue(Le.positionMs), null !== Ce && ` \xb7 ${Ue.fps(Ce)}`, void 0 !== Ye && ` \xb7 ${Se(Ye,Ue)}`, We && ` \xb7 ${Ue.videoGap}`, void 0 !== Te && ` \xb7 ${Ue.unboundKeys((xe=Te.keys,xe.map((ee=>{let[Me,Pe]=ee;return Pe>1?`${ie(Me)} \xd7${Pe}`:ie(Me)})).join(", ")))}`]
        })]
      });
      var xe
    }
    var De = Pe(5702),
      be = Pe(1355),
      ve = Pe(5541),
      ne = Pe(1576),
      Ae = Pe(1702),
      ae = Pe(1585),
      oe = Pe(7682),
      we = Pe(6233),
      Je = Pe(6231);
    const Xe = [.5, 1, 2, 4, 8, 16];
    var le = Pe(43504);

    function Ge(ee) {
      const Me = ee.filter((ee => ee.endMs > ee.startMs)).sort(((ee, Me) => ee.startMs - Me.startMs)),
        Pe = [];
      for (const Be of Me) {
        const ee = Pe.at(-1);
        void 0 !== ee && Be.startMs <= ee.endMs ? ee.endMs = Math.max(ee.endMs, Be.endMs) : Pe.push({
          ...Be
        })
      }
      return Pe
    }
    class Ve {
      constructor(ee) {
        this.OO = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.OO = Ge(ee), this.positionStarts = [];
        let Me = 0;
        for (const Pe of this.OO) this.positionStarts.push(Me), Me += Pe.endMs - Pe.startMs;
        this.durationMs = Me
      }
      get startMs() {
        var ee, Me;
        return null !== (ee = null === (Me = this.OO[0]) || void 0 === Me ? void 0 : Me.startMs) && void 0 !== ee ? ee : 0
      }
      get endMs() {
        var ee, Me;
        return null !== (ee = null === (Me = this.OO.at(-1)) || void 0 === Me ? void 0 : Me.endMs) && void 0 !== ee ? ee : 0
      }
      toPosition(ee) {
        for (let Me = 0; Me < this.OO.length; Me++) {
          const Pe = this.OO[Me];
          if (ee < Pe.endMs) return this.positionStarts[Me] + Math.max(0, ee - Pe.startMs)
        }
        return this.durationMs
      }
      toTime(ee) {
        const Me = Math.max(0, Math.min(this.durationMs, ee));
        for (let Pe = this.OO.length - 1; Pe >= 0; Pe--)
          if (Me >= this.positionStarts[Pe]) return this.OO[Pe].startMs + (Me - this.positionStarts[Pe]);
        return this.startMs
      }
      contains(ee) {
        return this.OO.some((Me => ee >= Me.startMs && ee < Me.endMs))
      }
      nextPlayableTime(ee) {
        for (const Me of this.OO) {
          if (ee < Me.startMs) return Me.startMs;
          if (ee < Me.endMs) return ee
        }
        return null
      }
    }

    function ye(ee) {
      return [...ee].sort(((ee, Me) => ee.startMs - Me.startMs))
    }

    function Le(ee, Me) {
      let Pe = 1 / 0,
        Be = -1 / 0;
      const fe = ee => {
        Pe = Math.min(Pe, ee), Be = Math.max(Be, ee)
      };
      for (const Ee of [...ee.videoSegments, ...ee.telemetryChunks]) fe(Ee.startMs), fe(Ee.endMs);
      for (const Ee of ee.domEvents) fe(Me.toEpoch(Ee.timestamp));
      return Pe < Be ? {
        startMs: Pe,
        endMs: Be
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class Ce {
      constructor(ee, Me) {
        this.wallNowMs = Me, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = ee, this.anchorWallMs = Me()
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
    const We = "bloxd-clock";
    class Ye {
      constructor(ee) {
        this.samples = void 0, this.samples = [];
        for (const Pe of ee) {
          var Me;
          const ee = Pe.data;
          Pe.type === le.c.Custom && (null === ee || void 0 === ee ? void 0 : ee.tag) === We && "number" === typeof(null === (Me = ee.payload) || void 0 === Me ? void 0 : Me.epochMs) && this.samples.push({
            domMs: Pe.timestamp,
            offsetMs: ee.payload.epochMs - Pe.timestamp
          })
        }
        this.samples.sort(((ee, Me) => ee.domMs - Me.domMs))
      }
      toEpoch(ee) {
        return ee + this.offsetAtDom(ee)
      }
      toDom(ee) {
        return ee - this.offsetAtDom(ee)
      }
      offsetAtDom(ee) {
        var Me, Pe;
        let Be = 0,
          fe = this.samples.length - 1;
        for (; Be < fe;) {
          const Me = Math.ceil((Be + fe) / 2);
          this.samples[Me].domMs <= ee ? Be = Me : fe = Me - 1
        }
        return null !== (Me = null === (Pe = this.samples[Be]) || void 0 === Pe ? void 0 : Pe.offsetMs) && void 0 !== Me ? Me : 0
      }
    }
    const Te = new Set([le.d.MouseMove, le.d.MouseInteraction, le.d.Scroll, le.d.Input, le.d.TouchMove, le.d.Drag]),
      xe = "bloxd-active",
      He = "player_death",
      qe = "error",
      ze = {
        $exception: "error",
        [qe]: "error",
        death: "death",
        [He]: "death"
      };

    function pe(ee, Me, Pe) {
      return function(ee, Me) {
        const Pe = [];
        for (const Be of ee) {
          let ee = Be.startMs;
          for (const fe of Me) fe.endMs <= ee || fe.startMs >= Be.endMs || (fe.startMs > ee && Pe.push({
            startMs: ee,
            endMs: fe.startMs
          }), ee = Math.max(ee, fe.endMs));
          ee < Be.endMs && Pe.push({
            startMs: ee,
            endMs: Be.endMs
          })
        }
        return Pe
      }(function(ee) {
        const Me = [];
        for (const Pe of ee) {
          const ee = Me.at(-1);
          void 0 !== ee && Pe.atMs - ee.endMs <= 5e3 ? ee.endMs = Pe.atMs : Me.push({
            startMs: Pe.atMs,
            endMs: Pe.atMs
          })
        }
        return Me
      }(ee), Ge([...Me, ...Pe])).filter((ee => ee.endMs - ee.startMs >= 1e3))
    }

    function ce(ee) {
      var Me, Pe, Be;
      return ee.type === le.c.IncrementalSnapshot ? Te.has(null !== (Pe = null === (Be = ee.data) || void 0 === Be ? void 0 : Be.source) && void 0 !== Pe ? Pe : -1) : ee.type === le.c.Custom && (null === (Me = ee.data) || void 0 === Me ? void 0 : Me.tag) === xe
    }

    function je(ee, Me) {
      const Pe = [];
      for (const Ne of ee)
        if (Ne.type === le.c.Custom) {
          var Be;
          const ee = null === (Be = Ne.data) || void 0 === Be ? void 0 : Be.tag,
            fe = void 0 === ee ? void 0 : ze[ee];
          void 0 !== fe && Pe.push({
            kind: fe,
            atMs: Me.toEpoch(Ne.timestamp)
          })
        } else if (Ne.type === le.c.Plugin) {
        var fe, Ee;
        const ee = Ne.data;
        "rrweb/console@1" !== (null === ee || void 0 === ee ? void 0 : ee.plugin) || "error" !== (null === (fe = ee.payload) || void 0 === fe ? void 0 : fe.level) && "assert" !== (null === (Ee = ee.payload) || void 0 === Ee ? void 0 : Ee.level) || Pe.push({
          kind: "error",
          atMs: Me.toEpoch(Ne.timestamp)
        })
      }
      return Pe
    }
    const se = 3e6;
    class he {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : se;
        this.fetchUrls = ee, this.onUrls = Me, this.wallNowMs = Pe, this.refreshableAfterMs = Be, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = Pe()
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
        const Me = this.wallNowMs();
        this.lastRefreshWallMs = Me;
        let Pe = !1;
        ee().then((ee => {
          this.destroyed || (this.urlsFetchedAtWallMs = Me, this.onUrls(ee))
        })).catch((ee => {
          console.error("Failed to refresh the replay's URLs.", ee), Pe = !0
        })).finally((() => {
          this.inFlight = !1, Pe && this.request()
        }))
      }
    }
    class te {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : se;
        this.source = ee, this.description = Me, this.wallNowMs = Pe, this.refreshableAfterMs = Be, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(ee) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const Me = this.wallNowMs();
        for (const Pe of ee) this.entries.set(Pe.sequence, {
          urls: Pe,
          fetchedAtWallMs: Me
        })
      }
      get(ee) {
        const Me = this.getFresh(ee);
        return null !== Me ? Me : null === this.source || this.unavailable.has(ee) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(ee) {
        return null === this.getFresh(ee) && !this.unavailable.has(ee)
      }
      request(ee) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const Me = ee.filter((ee => this.needs(ee)));
        Me.length > 0 && this.fetch(this.source, Me.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(ee) {
        const Me = this.entries.get(ee);
        return void 0 === Me ? null : null === this.source || this.wallNowMs() - Me.fetchedAtWallMs < this.refreshableAfterMs ? Me.urls : null
      }
      fetch(ee, Me) {
        this.inFlight = !0;
        const Pe = this.wallNowMs();
        ee.load(Me).then((ee => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const Be = new Set;
          for (const Me of ee) this.entries.set(Me.sequence, {
            urls: Me,
            fetchedAtWallMs: Pe
          }), Be.add(Me.sequence);
          for (const Pe of Me) Be.has(Pe) || (console.warn(`Replay sequence ${Pe} has no ${this.description}.`), this.unavailable.add(Pe))
        })).catch((ee => {
          console.error(`Failed to fetch the replay's ${this.description}.`, ee), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class eM {
      constructor(ee, Me, Pe, Be) {
        let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          Ne = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : se;
        this.load = Me, this.onLoaded = Pe, this.onFailed = Be, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = MM([]), this.hidden = [], this.destroyed = !1, this.chunks = [...ee].sort(((ee, Me) => ee.startMs - Me.startMs)).map((ee => ({
          chunk: ee,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new te(fe, "telemetry URLs", Ee, Ne), this.urls.reset(BM(ee))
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
      update(ee, Me, Pe) {
        if (null === this.load || this.destroyed) return;
        const Be = Me.toPosition(ee),
          fe = Me.toTime(Be - 1e4),
          Ee = Me.toTime(Be + 6e4 * Math.max(1, Pe)),
          Ne = Me.toTime(Be + 12e4 * Math.max(1, Pe)),
          Qe = this.chunks.filter((ee => "idle" === ee.status && ee.chunk.endMs >= fe && ee.chunk.startMs <= Ne)).sort(((Me, Pe) => fM(ee, Me.chunk) - fM(ee, Pe.chunk)));
        this.urls.request(Qe.flatMap((ee => {
          var Me;
          let {
            chunk: Pe
          } = ee;
          return null !== (Me = Pe.sequence) && void 0 !== Me ? Me : []
        })));
        for (const Fe of Qe) {
          if (this.loading >= 3) return;
          const ee = Fe.chunk.startMs <= Ee ? this.getUrl(Fe.chunk) : null;
          null !== ee && this.startLoad(Fe, ee, this.load)
        }
      }
      replaceUrls(ee) {
        this.urls.reset(BM(ee));
        for (const Me of this.chunks) {
          const Pe = ee.find((ee => ee.startMs === Me.chunk.startMs && ee.endMs === Me.chunk.endMs));
          void 0 !== Pe && (Me.chunk = Pe, "failed" === Me.status && (Me.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(ee) {
        var Me;
        if (void 0 === ee.sequence) return null !== (Me = ee.url) && void 0 !== Me ? Me : null;
        const Pe = this.urls.get(ee.sequence);
        return "string" === typeof Pe ? null : Pe.url
      }
      startLoad(ee, Me, Pe) {
        ee.status = "loading", ee.attempts++, this.loading++, Pe(Me).then((Me => {
          this.destroyed || (ee.status = "loaded", ee.telemetry = Me, this.merge(), this.onLoaded())
        })).catch((Me => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${ee.chunk.startMs}-${ee.chunk.endMs}.`, Me), ee.status = ee.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const ee = [];
        let Me = !1;
        for (const Be of this.chunks) {
          const Pe = ee.at(-1);
          if (null === Be.telemetry) {
            Me = !1;
            continue
          }
          const fe = PM(Be.telemetry, Be.chunk);
          void 0 !== Pe && Me && Be.chunk.startMs <= Pe.endMs + 1e3 ? (Pe.telemetry.push(fe), Pe.endMs = Be.chunk.endMs) : (ee.push({
            telemetry: [fe],
            endMs: Be.chunk.endMs
          }), Me = !0)
        }
        const Pe = ee.map((ee => function(ee, Me) {
          const Pe = ee.actions.at(-1);
          if (void 0 === Pe || 0 === Pe.bits) return ee;
          return {
            ...ee,
            actions: [...ee.actions, {
              atMs: Me,
              bits: 0
            }]
          }
        }(MM(ee.telemetry), ee.endMs)));
        this.merged = MM(Pe), this.hidden = Pe.flatMap(((Me, Pe) => function(ee, Me) {
          const Pe = [];
          let Be = null;
          for (const {
              atMs: fe,
              event: Ee
            }
            of ee.events) "hidden" === Ee && null === Be ? Be = fe : "visible" === Ee && null !== Be && (Pe.push({
            startMs: Be,
            endMs: fe
          }), Be = null);
          return null !== Be && Pe.push({
            startMs: Be,
            endMs: Me
          }), Ge(Pe)
        }(Me, ee[Pe].endMs)))
      }
    }

    function MM(ee) {
      return {
        inputRecorded: ee.some((ee => ee.keys.length > 0)),
        frames: ee.flatMap((ee => ee.frames)),
        states: ee.flatMap((ee => ee.states)),
        events: ee.flatMap((ee => ee.events)),
        actions: ee.flatMap((ee => ee.actions)),
        keys: ee.flatMap((ee => ee.keys))
      }
    }

    function PM(ee, Me) {
      const {
        actions: Pe
      } = ee;
      return !ee.inputRecorded || Pe.length > 0 && Pe[0].atMs <= Me.startMs + 1 ? ee : {
        ...ee,
        actions: [{
          atMs: Me.startMs,
          bits: 0
        }, ...Pe]
      }
    }

    function BM(ee) {
      return ee.flatMap((ee => {
        let {
          sequence: Me,
          url: Pe
        } = ee;
        return void 0 === Me || void 0 === Pe ? [] : [{
          sequence: Me,
          url: Pe
        }]
      }))
    }

    function fM(ee, Me) {
      return ee < Me.startMs ? Me.startMs - ee : ee > Me.endMs ? 2 * (ee - Me.endMs) : 0
    }
    class EM {
      constructor(ee, Me, Pe, Be) {
        this.data = ee, this.domClock = Me, this.timeline = Pe, this.options = Be, this.telemetry = void 0, this.activityTimes = void 0, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.activityTimes = function(ee, Me) {
          return ee.filter(ce).map((ee => Me.toEpoch(ee.timestamp)))
        }(ee.domEvents, Me), this.telemetry = new eM(ee.telemetryChunks, Be.loadTelemetryChunk, (() => {
          this.rebuild()
        }), Be.onTelemetryFailed, Be.telemetryUrls), this.rebuild()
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
      update(ee, Me) {
        this.telemetry.update(ee, this.timeline, Me)
      }
      replaceTelemetryUrls(ee) {
        this.telemetry.replaceUrls(ee)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(ee) {
        return this.telemetry.hiddenRanges.some(NM(ee))
      }
      isVideoGapAt(ee) {
        return this.videoGapRanges.some(NM(ee))
      }
      rebuild() {
        const ee = this.telemetry.telemetry,
          Me = this.telemetry.hiddenRanges;
        this.videoGapRanges = pe(ee.frames, this.data.videoSegments, Me), this.inactiveRangeList = function(ee, Me, Pe, Be) {
          const fe = [...Me];
          if (ee.length > 0) {
            const Me = [Pe.startMs, ...ee, Pe.endMs];
            for (let ee = 1; ee < Me.length; ee++) {
              const Pe = Me[ee - 1],
                Ee = Me[ee] - 1e3;
              Ee - Pe >= Be && fe.push({
                startMs: Pe,
                endMs: Ee
              })
            }
          }
          return Ge(fe).filter((ee => ee.endMs - ee.startMs >= Be))
        }(this.activityTimes, Me, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(ee) {
          const {
            timeline: Me
          } = ee;
          return [...je(ee.domEvents, ee.domClock), ...ee.telemetry.events.filter((ee => {
            let {
              event: Me
            } = ee;
            return "contextLost" === Me
          })).map((ee => {
            let {
              atMs: Me
            } = ee;
            return {
              kind: "graphicsCrash",
              atMs: Me
            }
          })), ...ee.hidden.map((ee => ({
            kind: "hidden",
            atMs: ee.startMs,
            endMs: ee.endMs
          }))), ...ee.extraMarkers].filter((ee => ee.atMs >= Me.startMs && ee.atMs <= Me.endMs && (Me.contains(ee.atMs) || Me.contains(ee.atMs - 1)))).sort(((ee, Me) => ee.atMs - Me.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: ee,
          extraMarkers: this.data.markers,
          hidden: Me,
          timeline: this.timeline
        })
      }
    }

    function NM(ee) {
      return Me => ee >= Me.startMs && ee < Me.endMs
    }
    class QM {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (ee, Me, Pe) => {
            let {
              replayer: Be
            } = Pe;
            this.record(ee), Me && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(Be)
            })))
          }
        }
      }
      settle(ee) {
        const Me = ee.iframe.contentDocument;
        if (null === Me || void 0 === Me || !Me.documentElement.classList.contains("rrweb-paused")) return;
        const Pe = ee.getMetaData().startTime + ee.getCurrentTime();
        ! function(ee, Me, Pe, Be) {
          for (const fe of ee) {
            const ee = fe.effect,
              Ee = Pe.get(Me.getId(ee.target)),
              Ne = void 0 === Ee ? 1 / 0 : Be - Ee,
              Qe = Math.min(Math.max(Ne, Number(fe.currentTime)), Number(ee.getComputedTiming().endTime));
            Number.isFinite(Qe) && (fe.currentTime = Qe)
          }
        }(Me.getAnimations(), ee.getMirror(), this.addedAt, Pe)
      }
      record(ee) {
        if (ee.type === le.c.FullSnapshot) this.addedAt.clear();
        else if (ee.type === le.c.IncrementalSnapshot && ee.data.source === le.d.Mutation) {
          for (const {
              id: Me
            }
            of ee.data.removes) this.addedAt.delete(Me);
          for (const {
              node: Me
            }
            of ee.data.adds) this.addedAt.set(Me.id, ee.timestamp)
        }
      }
    }
    const FM = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      gM = new Set(["srcset", "imagesrcset"]),
      UM = new Set(["to", "from", "by", "values"]),
      KM = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      kM = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      iM = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      dM = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      mM = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      OM = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      RM = /^data:image\/(?!svg)/i,
      uM = "about:invalid";

    function ZM(ee, Me) {
      let {
        hosts: Pe
      } = Me, Be = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const fe = ee.trim();
      if (/[\\\u0000-\u001f]/.test(fe)) return !1;
      if (!OM.test(fe)) return !0;
      let Ee;
      try {
        Ee = new URL(fe.startsWith("//") ? `https:${fe}` : fe)
      } catch {
        return !1
      }
      return "data:" === Ee.protocol ? Be ? "text/css" !== fe.slice(5).split(/[,;]/)[0].trim().toLowerCase() : RM.test(fe) : "blob:" === Ee.protocol || ("http:" === Ee.protocol || "https:" === Ee.protocol) && Pe.some((ee => Ee.hostname === ee || Ee.hostname.endsWith(`.${ee}`)))
    }

    function SM(ee, Me) {
      return ee.replace(kM, (function(ee) {
        for (var Pe = arguments.length, Be = new Array(Pe > 1 ? Pe - 1 : 0), fe = 1; fe < Pe; fe++) Be[fe - 1] = arguments[fe];
        if (ZM(Be.slice(0, 7).find((ee => "string" === typeof ee)), Me, !0)) return ee;
        const Ee = ee.slice(0, 4).toLowerCase();
        return "url(" === Ee ? `url("${uM}")` : "@imp" === Ee ? `@import "${uM}"` : `"${uM}"`
      }))
    }

    function rM(ee) {
      return mM.test(ee.replace(kM, '""'))
    }

    function IM(ee) {
      let Me = "between";
      for (let Pe = 0; Pe < ee.length; Pe++) {
        const Be = ee[Pe];
        if ("/" === Be && "*" === ee[Pe + 1]) {
          if (Pe = ee.indexOf("*/", Pe + 2), -1 === Pe) return "open";
          Pe++, Me = "between"
        } else if ('"' === Be || "'" === Be) {
          for (Pe++; Pe < ee.length && ee[Pe] !== Be && !/[\n\r\f]/.test(ee[Pe]); Pe++) "\\" === ee[Pe] && Pe++;
          if (Pe >= ee.length) return "open";
          Me = "token"
        } else "\\" === Be ? (Pe++, Me = "token") : ";" === Be || "{" === Be || "}" === Be ? Me = "between" : /\s/.test(Be) || (Me = "token")
      }
      return Me
    }

    function DM(ee, Me) {
      const Pe = SM(ee, Me);
      if (rM(Pe) || "open" === IM(Pe)) return "";
      if (!Pe.includes("\\")) return Pe;
      const Be = function(ee) {
        return ee.replace(dM, ((ee, Me, Pe) => void 0 !== Me ? String.fromCodePoint(Math.min(parseInt(Me, 16), 1114111)) : null !== Pe && void 0 !== Pe ? Pe : ""))
      }(Pe);
      return SM(Be, Me) !== Be || rM(Be) ? "" : Pe
    }

    function bM(ee, Me) {
      const Pe = iM.test(ee) ? DM(ee, Me) : ee;
      return Pe.split("/* rr_split */").every((ee => "between" === IM(ee))) ? Pe : ""
    }

    function vM(ee, Me, Pe) {
      if ("string" === typeof Me) {
        const Be = ee.toLowerCase();
        if (KM.has(Be)) return null;
        if (gM.has(Be)) return function(ee, Me) {
          return ee.split(",").every((ee => {
            const Pe = ee.trim().split(/\s+/)[0];
            return void 0 === Pe || "" === Pe || ZM(Pe, Me)
          }))
        }(Me, Pe) ? Me : null;
        if (UM.has(Be)) {
          return Me.split(";").every((ee => ZM(ee, Pe))) ? vM("", Me, Pe) : null
        }
        return FM.has(Be) ? ZM(Me, Pe) ? Me : null : "_csstext" === Be ? bM(Me, Pe) : iM.test(Me) ? DM(Me, Pe) : Me
      }
      if (Array.isArray(Me)) return Me.map((ee => vM("", ee, Pe)));
      if (null !== Me && "object" === typeof Me) {
        const Be = "style" === ee.toLowerCase(),
          fe = {};
        for (const [ee, Ne] of Object.entries(Me)) fe[ee] = vM(Be ? "" : ee, Ne, Pe);
        const {
          id: Ee
        } = fe;
        if ("number" === typeof Ee && Pe.styleTextIds.has(Ee))
          for (const ee of ["textContent", "value"]) {
            const Me = fe[ee];
            "string" === typeof Me && (fe[ee] = bM(Me, Pe))
          }
        return fe
      }
      return Me
    }

    function nM(ee, Me) {
      const Pe = (ee, Be) => {
        if (null === ee || "object" !== typeof ee) return;
        const fe = ee;
        if (Me(fe, Be), Array.isArray(fe.childNodes))
          for (const Me of fe.childNodes) Pe(Me, fe.id)
      };
      for (const Be of ee) {
        const ee = Be.data;
        if (Be.type === le.c.FullSnapshot) Pe(null === ee || void 0 === ee ? void 0 : ee.node, null);
        else if (Be.type === le.c.IncrementalSnapshot && Array.isArray(null === ee || void 0 === ee ? void 0 : ee.adds))
          for (const Me of ee.adds) Pe(null === Me || void 0 === Me ? void 0 : Me.node, null === Me || void 0 === Me ? void 0 : Me.parentId)
      }
    }

    function AM(ee) {
      const Me = new Set,
        Pe = [];
      nM(ee, ((ee, Be) => {
        let {
          id: fe,
          tagName: Ee
        } = ee;
        "number" === typeof fe && ("string" === typeof Ee && "style" === Ee.toLowerCase() && Me.add(fe), Pe.push({
          id: fe,
          parentId: Be
        }))
      }));
      const Be = new Set;
      for (const {
          id: fe,
          parentId: Ee
        }
        of Pe) "number" === typeof Ee && Me.has(Ee) && Be.add(fe);
      return Be
    }
    const aM = {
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
      oM = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      wM = "(min-width: 0px)",
      JM = "(not (min-width: 0px))",
      XM = /@media\b[^{;]*/gi,
      lM = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      GM = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      VM = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function yM(ee) {
      const Me = ee.attributes,
        Pe = null === Me || void 0 === Me ? void 0 : Me.rel,
        Be = null === Me || void 0 === Me ? void 0 : Me.href;
      return "link" === ee.tagName && "string" === typeof Pe && Pe.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof Be ? Be : null
    }

    function LM(ee) {
      const Me = new Map;
      nM(ee, (ee => {
        const Pe = yM(ee);
        null !== Pe && Me.set(ee.id, Pe)
      }));
      const Pe = new Map;
      for (const fe of ee) {
        const ee = fe.data;
        if (fe.type === le.c.IncrementalSnapshot && (null === ee || void 0 === ee ? void 0 : ee.source) === le.d.Mutation)
          for (const fe of null !== (Be = ee.attributes) && void 0 !== Be ? Be : []) {
            var Be;
            const ee = fe.attributes._cssText,
              Ee = Me.get(fe.id);
            "string" !== typeof ee || void 0 === Ee || Pe.has(Ee) || Pe.set(Ee, ee)
          }
      }
      return Pe
    }

    function CM(ee, Me, Pe) {
      var Be;
      if ("string" === typeof ee) {
        if (!Me) return ee;
        const Be = function(ee) {
          return ee.replace(GM, "$1-webkit-mask-clip: $3; $2")
        }(ee);
        return null === Pe.pointer ? Be : function(ee, Me) {
          return ee.replace(XM, (ee => ee.replace(lM, ((ee, Pe, Be) => {
            const fe = Pe.toLowerCase(),
              Ee = aM[Me][fe];
            if (void 0 === Be) return "none" === Ee ? JM : wM;
            const Ne = Be.toLowerCase();
            return oM[fe].includes(Ne) ? Ne === Ee ? wM : JM : ee
          }))))
        }(Be, Pe.pointer)
      }
      if (Array.isArray(ee)) {
        let Me = !1;
        const Be = ee.map((ee => {
          const Be = CM(ee, !1, Pe);
          return Me ||= Be !== ee, Be
        }));
        return Me ? Be : ee
      }
      if (null === ee || "object" !== typeof ee) return ee;
      const fe = function(ee, Me) {
          const Pe = ee.attributes,
            Be = yM(ee),
            fe = null !== Be && void 0 === (null === Pe || void 0 === Pe ? void 0 : Pe._cssText) ? Me.sheets.get(Be) : void 0;
          return void 0 === fe ? ee : {
            ...ee,
            attributes: {
              ...Pe,
              _cssText: fe
            }
          }
        }(ee, Pe),
        {
          id: Ee
        } = fe,
        Ne = "number" === typeof Ee && Pe.styleTextIds.has(Ee);
      let Qe = null;
      for (const [Fe, ge] of Object.entries(fe)) {
        const ee = CM(ge, VM.has(Fe) || Ne && ("textContent" === Fe || "value" === Fe), Pe);
        ee !== ge && (Qe ??= {
          ...fe
        }, Qe[Fe] = ee)
      }
      return null !== (Be = Qe) && void 0 !== Be ? Be : fe
    }
    const WM = "brv-styles",
      YM = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      TM = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${YM.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class xM {
      static create(ee, Me, Pe, Be, fe, Ee, Ne, Qe) {
        if (!Me.some((ee => ee.type === le.c.FullSnapshot))) return null;
        const Fe = function(ee, Me) {
          const Pe = {
            sheets: LM(ee),
            styleTextIds: AM(ee),
            pointer: Me
          };
          return ee.map((ee => {
            if (ee.type !== le.c.FullSnapshot && ee.type !== le.c.IncrementalSnapshot) return ee;
            const Me = CM(ee.data, !1, Pe);
            return Me === ee.data ? ee : {
              ...ee,
              data: Me
            }
          }))
        }(function(ee, Me) {
          const Pe = {
            hosts: Me,
            styleTextIds: AM(ee)
          };
          return ee.map((ee => ee.type === le.c.Meta ? ee : {
            ...ee,
            data: vM("data", ee.data, Pe)
          }))
        }(Me, Ee), Pe);
        return new xM(ee, Fe, Be, fe, Ne, Qe)
      }
      constructor(ee, Me, Pe, Be, fe, Ee) {
        var Ne, Qe, Fe, ge;
        this.domClock = Pe, this.canvasSelectors = Be, this.videoLayer = fe, this.replayer = void 0, this.pausedAnimations = new QM, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (Ne = null === (Qe = Me[0]) || void 0 === Qe ? void 0 : Qe.timestamp) && void 0 !== Ne ? Ne : 0, this.lastDomMs = null !== (Fe = null === (ge = Me.at(-1)) || void 0 === ge ? void 0 : ge.timestamp) && void 0 !== Fe ? Fe : 0, this.replayer = new le.h(Me, {
          root: ee,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: YM
        }), this.replayer.on("resize", (ee => {
          const {
            width: Me,
            height: Pe
          } = ee;
          Ee({
            width: Me,
            height: Pe
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(ee, Me) {
        const Pe = this.domOffsetAt(ee);
        Me ? this.replayer.play(Pe) : this.replayer.pause(Pe), this.lastDomCheckMs = performance.now()
      }
      update(ee, Me, Pe) {
        Pe - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = Pe, this.placeVideoOverCanvas()), Me && Pe - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = Pe, this.checkDrift(ee))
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
        const Me = this.domOffsetAt(ee);
        Me >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - Me) > 400 && this.replayer.play(Me)
      }
      placeVideoOverCanvas() {
        const ee = this.replayer.iframe.contentDocument,
          Me = null === ee ? null : function(ee, Me) {
            for (const Pe of Me) {
              const Me = ee.querySelector(Pe);
              if (null !== Me) return Me
            }
            return null
          }(ee, this.canvasSelectors),
          Pe = this.videoLayer.element;
        null !== Me ? (Pe.previousSibling !== Me && Me.after(Pe), Pe.style.display = "", Pe.style.left = `${Me.offsetLeft}px`, Pe.style.top = `${Me.offsetTop}px`, Pe.style.width = `${Me.offsetWidth}px`, Pe.style.height = `${Me.offsetHeight}px`) : Pe.style.display = "none"
      }
    }
    const HM = {
      width: 1280,
      height: 720
    };
    class qM {
      constructor(ee, Me) {
        this.root = ee, this.onViewportChanged = Me, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", ee.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(ee)
      }
      setViewport(ee) {
        var Me;
        null === ee || ee.width <= 0 || ee.height <= 0 || ee.width === (null === (Me = this.viewport) || void 0 === Me ? void 0 : Me.width) && ee.height === this.viewport.height || (this.viewport = ee, this.element.style.width = `${ee.width}px`, this.element.style.height = `${ee.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var ee;
        const Me = null !== (ee = this.viewport) && void 0 !== ee ? ee : HM,
          Pe = this.root.getBoundingClientRect(),
          Be = Math.min(Pe.width / Me.width, Pe.height / Me.height),
          fe = (Pe.width - Me.width * Be) / 2,
          Ee = (Pe.height - Me.height * Be) / 2;
        this.element.style.transform = `translate(${fe}px, ${Ee}px) scale(${Be})`
      }
    }
    class zM {
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : se;
        this.urls = void 0, this.urls = new te(ee, "video URLs", Me, Pe)
      }
      reset(ee) {
        this.urls.reset(ee.flatMap((ee => {
          var Me;
          return null !== (Me = function(ee) {
            return "url" in ee ? null === ee.url ? null : {
              sequence: ee.sequence,
              url: ee.url
            } : void 0 === ee.partUrls ? null : {
              sequence: ee.sequence,
              partUrls: ee.partUrls
            }
          }(ee)) && void 0 !== Me ? Me : []
        })))
      }
      get(ee) {
        return this.urls.get(ee)
      }
      update(ee, Me, Pe) {
        this.urls.request(function(ee, Me, Pe, Be) {
          return ee.filter((ee => ee.endMs > Me && ee.startMs < Me + Pe && Be(ee.sequence))).map((ee => ee.sequence))
        }(ee, Me, 12e4 * Math.max(1, Pe), (ee => this.urls.needs(ee))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function pM(ee, Me, Pe) {
      const Be = [];
      let fe = ee.length,
        Ee = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, ee.length)
      }, (() => (async () => {
        for (; Ee < fe;) {
          const Qe = Ee++;
          try {
            Be[Qe] = await Me(ee[Qe], Pe)
          } catch (Ne) {
            if (Pe.aborted) throw Ne;
            console.warn(`Replay video part ${Qe} failed to load; playing the parts before it.`, Ne), fe = Math.min(fe, Qe)
          }
        }
      })()))), Be.slice(0, fe)
    }

    function cM(ee) {
      const Me = [];
      let Pe = 0;
      for (const Ue of ee) Me.push(Pe), Pe += Ue.byteLength;
      let Be = 0;
      const fe = Pe => {
          for (; Me[Be] > Pe;) Be--;
          for (; Be + 1 < Me.length && Me[Be + 1] <= Pe;) Be++;
          return ee[Be][Pe - Me[Be]]
        },
        Ee = ee => fe(ee) * 2 ** 24 + 65536 * fe(ee + 1) + 256 * fe(ee + 2) + fe(ee + 3);
      let Ne = 0,
        Qe = !1,
        Fe = !1,
        ge = 0;
      for (; Ne + 8 <= Pe;) {
        const ee = String.fromCharCode(fe(Ne + 4), fe(Ne + 5), fe(Ne + 6), fe(Ne + 7));
        let Me = Ee(Ne);
        if (1 === Me) {
          if (Ne + 16 > Pe) break;
          Me = Ee(Ne + 8) * 2 ** 32 + Ee(Ne + 12)
        } else 0 === Me && (Me = Pe - Ne);
        if (Me < 8 || Ne + Me > Pe) break;
        Ne += Me, "moov" === ee ? Qe = !0 : "moof" === ee ? Fe = !0 : "mdat" === ee && Fe ? (Fe = !1, ge = Ne) : !Fe && ge > 0 && (ge = Ne)
      }
      return Qe && ge > 0 ? ge : null
    }
    async function jM(ee, Me) {
      const Pe = await fetch(ee, {
        signal: Me
      });
      if (!Pe.ok) throw new Error(`HTTP ${Pe.status}`);
      return Pe.arrayBuffer()
    }
    class sM {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jM,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = ee, this.TK = Me, this.blobs = new Map
      }
      get(ee, Me) {
        const Pe = hM(ee, Me),
          Be = this.blobs.get(Pe);
        return void 0 === Be ? null : (this.remember(Pe, Be), Be)
      }
      async load(ee, Me, Pe) {
        const Be = await pM(Me, this.fetchPart, Pe),
          fe = function(ee) {
            const Me = ee.map((ee => new Uint8Array(ee))),
              Pe = cM(Me);
            return null === Pe ? null : new Blob(function(ee, Me) {
              const Pe = [];
              let Be = Me;
              for (const fe of ee) {
                if (Be <= 0) break;
                Pe.push(fe.byteLength <= Be ? fe : fe.subarray(0, Be)), Be -= fe.byteLength
              }
              return Pe
            }(Me, Pe), {
              type: "video/mp4"
            })
          }(Be);
        return null !== fe && Be.length === Me.length && this.remember(hM(ee, Me.length), fe), fe
      }
      remember(ee, Me) {
        this.blobs.delete(ee), this.blobs.set(ee, Me), this.blobs.size > this.TK && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function hM(ee, Me) {
      return `${ee}/${Me}`
    }

    function tM(ee) {
      const Me = function(ee) {
        return ee.map(((Me, Pe) => {
          const Be = ee[Pe + 1];
          return void 0 === Be ? Me.endMs : Math.min(Me.endMs, Be.startMs)
        }))
      }(ee);
      return ee.map(((ee, Pe) => ({
        ...ee,
        endMs: Me[Pe]
      }))).filter((ee => ee.endMs > ee.startMs))
    }

    function eP(ee, Me) {
      let Pe = 0,
        Be = ee.length - 1;
      for (; Pe <= Be;) {
        const fe = Pe + Be >> 1,
          Ee = ee[fe];
        if (Me < Ee.startMs) Be = fe - 1;
        else {
          if (!(Me >= Ee.endMs)) return Ee;
          Pe = fe + 1
        }
      }
      return null
    }

    function MP(ee, Me) {
      return (Me - ee.startMs) / 1e3
    }

    function PP(ee) {
      return Math.max(.4, .1 * ee)
    }

    function BP(ee) {
      return Math.max(.0625, Math.min(16, ee))
    }
    class fP {
      constructor(ee, Me, Pe, Be, fe, Ee, Ne) {
        this.still = Me, this.clock = Pe, this.frameDurationS = Be, this.wallNowMs = fe, this.onLoadFailed = Ne, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new sM, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = tM(ee), this.segmentUrls = new zM(Ee), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(ee) {
        var Me, Pe;
        const Be = null !== (Me = null !== (Pe = eP(this.segments, ee)) && void 0 !== Pe ? Pe : this.segments.find((Me => Me.startMs > ee))) && void 0 !== Me ? Me : this.segments.at(-1);
        return void 0 === Be ? null : {
          width: Be.width,
          height: Be.height
        }
      }
      failedAt(ee) {
        const Me = eP(this.segments, ee);
        return null !== Me && this.failed.has(Me.sequence)
      }
      replaceSegments(ee, Me) {
        for (const Pe of this.slots.values()) this.release(Pe);
        this.slots.clear(), this.failed.clear(), this.segments = tM(ee), this.segmentUrls.reset(this.segments), this.still = Me
      }
      update(ee) {
        var Me, Pe;
        this.segmentUrls.update(this.segments, ee, this.clock.speed);
        const Be = eP(this.segments, ee),
          fe = function(ee, Me) {
            const Pe = ee.find((ee => ee.startMs > Me));
            return void 0 === Pe ? null : Pe.startMs - Me <= ("parts" in Pe ? 15e3 : 8e3) ? Pe : null
          }(this.segments, ee);
        this.evictExcept([Be, fe, null !== (Me = null === (Pe = this.shown) || void 0 === Pe ? void 0 : Pe.segment) && void 0 !== Me ? Me : null]), null !== fe && this.getSlot(fe), this.showStill(null === Be ? function(ee, Me, Pe) {
          if (null === Me) return null;
          const Be = ee.at(-1);
          return void 0 === Be ? Pe >= Me.atMs - 1e4 ? Me : null : Pe >= Be.endMs && Math.abs(Me.atMs - Be.endMs) <= 1e4 ? Me : null
        }(this.segments, this.still, ee) : null);
        const Ee = null === Be ? null : this.getSlot(Be);
        if (null !== Ee) {
          this.sync(Ee, MP(Ee.segment, ee)), Ee.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !Ee.video.seeking && this.show(Ee);
          for (const ee of this.slots.values()) ee === Ee || ee.video.paused || ee.video.pause()
        } else {
          null === Be && this.show(null);
          for (const ee of this.slots.values()) ee.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: ee,
          sumAbsDriftMs: Me,
          maxAbsDriftMs: Pe,
          withinOneFrame: Be,
          seeks: fe
        } = this.stats;
        return {
          frames: ee,
          meanAbsDriftMs: 0 === ee ? 0 : Me / ee,
          maxAbsDriftMs: Pe,
          withinOneFrame: 0 === ee ? 1 : Be / ee,
          seeks: fe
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
      sync(ee, Me) {
        const {
          video: Pe
        } = ee;
        if (Pe.seeking) return;
        const {
          playing: Be,
          speed: fe
        } = this.clock, Ee = Be && fe < 16, Ne = function(ee) {
          let {
            targetS: Me,
            currentS: Pe,
            playing: Be,
            speed: fe,
            frameDurationS: Ee
          } = ee;
          const Ne = Pe - Me;
          if (!Be) return Math.abs(Ne) > Ee / 2 ? {
            kind: "seek",
            mediaTimeS: Me
          } : {
            kind: "none"
          };
          if (Math.abs(Ne) > PP(fe)) return {
            kind: "seek",
            mediaTimeS: Me
          };
          if (Math.abs(Ne) < Ee / 4) return {
            kind: "rate",
            playbackRate: BP(fe)
          };
          const Qe = fe - Ne / .5;
          return {
            kind: "rate",
            playbackRate: BP(Math.max(.5 * fe, Math.min(1.5 * fe, Qe)))
          }
        }({
          targetS: Me,
          currentS: Pe.currentTime,
          playing: Ee,
          speed: fe,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === Ne.kind) {
          const Me = this.seekLatencyS * fe,
            Qe = Be ? Ee ? Math.min(Me, PP(fe) / 2) : Me : 0;
          ee.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, Ee && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), Pe.currentTime = Math.max(0, Ne.mediaTimeS + Qe)
        } else "rate" === Ne.kind && Math.abs(Pe.playbackRate - Ne.playbackRate) > .001 && (Pe.playbackRate = Ne.playbackRate);
        Ee && Pe.paused && Pe.currentTime < Pe.duration ? (Pe.playbackRate = BP(fe), Pe.play().catch((ee => {
          console.warn("Replay video refused to play.", ee)
        }))) : Ee || Pe.paused || Pe.pause()
      }
      getSlot(ee) {
        const Me = this.slots.get(ee.sequence);
        if (void 0 !== Me) return Me;
        const Pe = "parts" in ee ? this.blobs.get(ee.sequence, ee.parts) : null,
          Be = null === Pe ? this.segmentUrls.get(ee.sequence) : null;
        if ("pending" === Be) return null;
        if ("failed" === Be) return this.failed.has(ee.sequence) || (console.error(`Replay video segment ${ee.sequence} has no URLs to load.`), this.markFailed(ee)), null;
        const fe = document.createElement("video");
        fe.className = "brv-video", fe.muted = !0, fe.playsInline = !0, fe.preload = "auto", fe.disablePictureInPicture = !0;
        const Ee = {
          segment: ee,
          video: fe,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== Pe ? this.playBlob(Ee, Pe) : null !== Be && ("url" in Be ? fe.src = Be.url : this.loadParts(Ee, Be.partUrls)), fe.addEventListener("seeked", (() => {
          if (null !== Ee.seekStartedWallMs) {
            const ee = (this.wallNowMs() - Ee.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, ee), Ee.seekStartedWallMs = null
          }
        })), fe.addEventListener("loadeddata", (() => {
          this.slots.get(ee.sequence) === Ee && this.failed.delete(ee.sequence)
        })), fe.addEventListener("error", (() => {
          this.slots.get(ee.sequence) === Ee && (console.error(`Replay video segment ${ee.sequence} failed to load.`, fe.error), this.markFailed(ee))
        })), this.watchFrames(Ee), this.element.appendChild(fe), this.slots.set(ee.sequence, Ee), Ee
      }
      loadParts(ee, Me) {
        this.blobs.load(ee.segment.sequence, Me, ee.abort.signal).then((Me => {
          if (this.slots.get(ee.segment.sequence) === ee) return null === Me ? (console.error(`Replay video segment ${ee.segment.sequence} has no playable parts.`), void this.markFailed(ee.segment)) : void this.playBlob(ee, Me)
        }), (Me => {
          this.slots.get(ee.segment.sequence) === ee && (console.error(`Replay video segment ${ee.segment.sequence} failed to load.`, Me), this.markFailed(ee.segment))
        }))
      }
      playBlob(ee, Me) {
        ee.objectUrl = URL.createObjectURL(Me), ee.video.src = ee.objectUrl
      }
      markFailed(ee) {
        this.failed.add(ee.sequence), this.onLoadFailed()
      }
      showStill(ee) {
        const Me = null !== ee && ee.url !== this.failedStillUrl ? ee : null;
        null !== Me && this.stillImage.getAttribute("src") !== Me.url && (this.stillImage.src = Me.url);
        const Pe = null !== Me && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        Pe !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", Pe), this.stillShown = Pe)
      }
      show(ee) {
        var Me;
        this.shown !== ee && (null === (Me = this.shown) || void 0 === Me || Me.video.classList.remove("brv-video-shown"), null === ee || void 0 === ee || ee.video.classList.add("brv-video-shown"), this.shown = ee)
      }
      evictExcept(ee) {
        for (const [Me, Pe] of this.slots) ee.includes(Pe.segment) || (this.release(Pe), this.slots.delete(Me))
      }
      release(ee) {
        this.shown === ee && (this.shown = null), ee.abort.abort(), ee.video.pause(), ee.video.removeAttribute("src"), ee.video.load(), ee.video.remove(), null !== ee.objectUrl && URL.revokeObjectURL(ee.objectUrl)
      }
      watchFrames(ee) {
        const {
          video: Me
        } = ee;
        if ("function" !== typeof Me.requestVideoFrameCallback) return;
        const Pe = (Be, fe) => {
          if (!this.slots.has(ee.segment.sequence)) return;
          const Ee = Me.ownerDocument.defaultView,
            Ne = null === Ee ? 0 : Ee.performance.timeOrigin - performance.timeOrigin,
            Qe = MP(ee.segment, this.clock.timeAtWall(fe.expectedDisplayTime + Ne)),
            Fe = this.lastPresented,
            ge = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== Fe && Fe.slot === ee && ge && this.clock.playing && fe.mediaTime > Fe.mediaTimeS) {
            const ee = Math.abs(function(ee, Me, Pe) {
              return Pe < ee ? 1e3 * (Pe - ee) : 1e3 * Math.max(0, Pe - Me)
            }(Fe.mediaTimeS, fe.mediaTime, Fe.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += ee, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, ee), ee <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: ee,
            mediaTimeS: fe.mediaTime,
            clockMediaTimeS: Qe
          }, Me.requestVideoFrameCallback(Pe)
        };
        Me.requestVideoFrameCallback(Pe)
      }
    }
    const EP = 1 / 30,
      NP = ["#noa-canvas", "#noa-container"];
    class QP {
      constructor(ee, Me) {
        var Pe, Be, fe, Ee, Ne, Qe, Fe, ge;
        let Ue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.IK = () => {
          this.frame = requestAnimationFrame(this.IK);
          const ee = performance.now();
          this.applySkips();
          const Me = this.clock.timeMs();
          this.annotations.update(Me, this.clock.speed), this.videoLayer.update(Me), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(Me)) : this.domLayer.update(Me, this.clock.playing, ee);
          const Pe = this.getState();
          (null === this.lastState || function(ee, Me) {
            return Object.keys(ee).some((Pe => "positionMs" === Pe ? Math.floor(ee.positionMs / 1e3) !== Math.floor(Me.positionMs / 1e3) : ee[Pe] !== Me[Pe]))
          }(Pe, this.lastState)) && this.emitState(Pe)
        };
        const Ke = () => performance.now();
        this.lowFps = null !== (Pe = Ue.lowFps) && void 0 !== Pe ? Pe : 25;
        const ke = new Ye(Me.domEvents);
        this.timeline = new Ve(Me.windows.length > 0 ? Me.windows : [Le(Me, ke)]), this.chapters = [...Me.chapters].sort(((ee, Me) => ee.startMs - Me.startMs)), this.annotations = new EM(Me, ke, this.timeline, {
          inactivityThresholdMs: null !== (Be = Ue.inactivityThresholdMs) && void 0 !== Be ? Be : 1e4,
          loadTelemetryChunk: null !== (fe = Ue.loadTelemetryChunk) && void 0 !== fe ? fe : null,
          telemetryUrls: null !== (Ee = Ue.telemetryUrls) && void 0 !== Ee ? Ee : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new he(null !== (Ne = Ue.refreshUrls) && void 0 !== Ne ? Ne : null, (ee => {
          this.videoLayer.replaceSegments(ye(ee.videoSegments), ee.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(ee.telemetryChunks)
        })), this.clock = new Ce(this.timeline.startMs, Ke), this.stage = new qM(ee, (() => {
          var ee;
          null === (ee = this.domLayer) || void 0 === ee || ee.invalidateCanvasRect()
        })), this.videoLayer = new fP(ye(Me.videoSegments), Me.still, this.clock, EP, Ke, null !== (Qe = Ue.segmentUrls) && void 0 !== Qe ? Qe : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = xM.create(this.stage.element, Me.domEvents, Me.recordedPointer, ke, null !== (Fe = Ue.canvasSelectors) && void 0 !== Fe ? Fe : NP, null !== (ge = Ue.resourceHosts) && void 0 !== ge ? ge : [], this.videoLayer, (ee => {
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
        this.clock.pause(), this.seekBy(ee * EP * 1e3)
      }
      setSpeed(ee) {
        var Me;
        this.clock.setSpeed(ee), null === (Me = this.domLayer) || void 0 === Me || Me.setSpeed(ee), this.emit()
      }
      setSkipInactive(ee) {
        this.skipInactive = ee, this.emit()
      }
      goToChapter(ee) {
        const Me = this.clock.timeMs(),
          Pe = 1 === ee ? this.chapters.find((ee => ee.startMs > Me + 500)) : this.chapters.findLast((ee => ee.startMs < Me - 2e3));
        void 0 !== Pe && this.seekToTime(Pe.startMs)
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
        const Me = this.clock.timeMs(),
          Pe = this.timeline.nextPlayableTime(Me);
        if (null === Pe) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const Be = this.skipInactive ? this.annotations.inactiveRanges.find((ee => Pe >= ee.startMs && Pe < ee.endMs - 500)) : void 0,
          fe = null !== (ee = null === Be || void 0 === Be ? void 0 : Be.endMs) && void 0 !== ee ? ee : Pe;
        fe !== Me && this.seekToTime(fe)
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
        for (const Me of this.listeners) Me(ee)
      }
    }
    const FP = 2500,
      gP = 5;

    function UP(ee) {
      let {
        label: Me,
        Gg: Pe,
        wide: Be = !1
      } = ee;
      return (0, Oe.jsx)("span", {
        className: `brv-key${Pe?" brv-key-held":""}${Be?" brv-key-wide":""}`,
        children: Me
      })
    }
    const KP = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function kP(ee) {
      const [Me, Pe] = (0, Be.useState)({
        bits: 0,
        presses: []
      });
      return (0, Be.useEffect)((() => {
        let Me = 0,
          Be = "";
        const fe = () => {
          Me = requestAnimationFrame(fe);
          const Ee = ee.timeline.toTime(ee.getPositionMs()),
            {
              actions: Ne,
              keys: Qe
            } = ee.input,
            ke = function(ee, Me) {
              const Pe = ge(ee, Me);
              return Pe < 0 ? 0 : ee[Pe].bits
            }(Ne, Ee),
            ie = function(ee, Me, Pe, Be) {
              const fe = Math.floor(Me / Pe) * Pe,
                Ee = new Map;
              for (let Ne = ge(ee, fe + Pe); Ne >= 0 && ee[Ne].atMs >= fe; Ne--) {
                const Me = ee[Ne];
                if (!Me.down || !Me.inPlay || Me.atMs === fe + Pe) continue;
                const Be = {
                    code: Me.code,
                    unbound: Fe(Me)
                  },
                  Qe = Ue(Be),
                  ge = Ee.get(Qe);
                void 0 === ge ? Ee.set(Qe, {
                  key: Be,
                  presses: 1
                }) : ge.presses++
              }
              return [...Ee].sort(((ee, Me) => Ke([ee[0], ee[1].presses], [Me[0], Me[1].presses]))).slice(0, Be).map((ee => {
                let [, {
                  key: Me
                }] = ee;
                return Me
              }))
            }(Qe, Ee, FP, gP),
            de = `${ke};${ie.map((ee=>Ue(ee))).join(",")}`;
          de !== Be && (Be = de, Pe({
            bits: ke,
            presses: ie
          }))
        };
        return fe(), () => {
          cancelAnimationFrame(Me)
        }
      }), [ee]), Me
    }

    function iP(ee) {
      let {
        controller: Me,
        labels: Pe
      } = ee;
      const {
        bits: Be,
        presses: fe
      } = kP(Me), Ee = ee => function(ee, Me) {
        return 0 !== (ee & 1 << Ne.indexOf(Me))
      }(Be, ee);
      return (0, Oe.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, Oe.jsx)("div", {
          className: "brv-input-slot",
          children: fe.map((ee => {
            const Me = ie(ee.code);
            return (0, Oe.jsx)("span", {
              className: ee.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: ee.unbound ? Pe.unboundKey(Me) : Me
            }, Ue(ee))
          }))
        }), (0, Oe.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, Oe.jsxs)("div", {
            className: "brv-keys",
            children: [(0, Oe.jsx)("div", {
              className: "brv-keys-row",
              children: (0, Oe.jsx)(UP, {
                label: "W",
                Gg: Ee("forward")
              })
            }), (0, Oe.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, Oe.jsx)(UP, {
                label: "A",
                Gg: Ee("left")
              }), (0, Oe.jsx)(UP, {
                label: "S",
                Gg: Ee("backward")
              }), (0, Oe.jsx)(UP, {
                label: "D",
                Gg: Ee("right")
              })]
            }), (0, Oe.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, Oe.jsx)(UP, {
                label: "Shift",
                Gg: Ee("sprint")
              }), (0, Oe.jsx)(UP, {
                label: "Ctrl",
                Gg: Ee("crouch")
              }), (0, Oe.jsx)(UP, {
                label: "Space",
                Gg: Ee("jump"),
                wide: !0
              })]
            })]
          }), (0, Oe.jsx)("div", {
            className: "brv-mouse",
            children: KP.map((ee => {
              let {
                action: Me,
                className: Pe
              } = ee;
              return (0, Oe.jsx)("span", {
                className: `${Pe}${Ee(Me)?" brv-key-held":""}`
              }, Me)
            }))
          })]
        })]
      })
    }
    const dP = {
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

    function mP(ee) {
      let {
        path: Me
      } = ee;
      return (0, Oe.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, Oe.jsx)("path", {
          d: Me
        })
      })
    }
    const OP = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function RP(ee) {
      let {
        label: Me,
        onClick: Pe,
        children: Be
      } = ee;
      return (0, Oe.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: Me,
        "aria-label": Me,
        onClick: Pe,
        children: Be
      })
    }

    function uP(ee) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === ee ? document.exitFullscreen() : ee.requestFullscreen()).catch((ee => {
        console.warn("Couldn't toggle fullscreen.", ee)
      }))
    }

    function ZP(ee) {
      let {
        data: Me,
        className: Pe,
        autoPlay: fe = !1,
        options: Ee,
        labels: Ne = dP,
        onController: Qe
      } = ee;
      const Fe = (0, Be.useRef)(null),
        ge = (0, Be.useRef)(null),
        Ue = (0, Be.useRef)(Ee);
      Ue.current = Ee;
      const Ke = (0, Be.useRef)(fe);
      Ke.current = fe;
      const ke = (0, Be.useRef)(Qe);
      ke.current = Qe;
      const [ie, de] = (0, Be.useState)(null), [me, Re] = (0, Be.useState)(null), [Ze, Se] = (0, Be.useState)(!0), re = () => {
        Se((ee => !ee))
      };
      (0, Be.useEffect)((() => {
        var ee;
        ! function(ee) {
          if (null !== ee.getElementById(WM)) return;
          const Me = ee.createElement("style");
          Me.id = WM, Me.textContent = TM, ee.head.appendChild(Me)
        }(document);
        const Pe = new QP(Fe.current, Me, Ue.current),
          Be = Pe.subscribe(Re);
        return de(Pe), null === (ee = ke.current) || void 0 === ee || ee.call(ke, Pe), Ke.current && Pe.play(), ge.current.focus({
          preventScroll: !0
        }), () => {
          var ee;
          Be(), Pe.destroy(), null === (ee = ke.current) || void 0 === ee || ee.call(ke, null)
        }
      }), [Me]);
      const De = null !== ie && ie.input.inputRecorded,
        be = null === ie || null === me ? void 0 : ie.chapters.findLast((ee => ie.timeline.toPosition(ee.startMs) <= me.positionMs));
      return (0, Oe.jsxs)("div", {
        ref: ge,
        className: void 0 === Pe ? "brv-player" : `brv-player ${Pe}`,
        tabIndex: 0,
        onKeyDown: ee => {
          if (ee.target instanceof HTMLSelectElement) return;
          if (" " === ee.key && ee.target !== ee.currentTarget && ee.target instanceof HTMLButtonElement) return;
          const Me = function(ee) {
            let {
              key: Me,
              shiftKey: Pe,
              ctrlKey: Be,
              metaKey: fe,
              altKey: Ee
            } = ee;
            if (Be || fe || Ee) return null;
            const Ne = Number(Me) - 1;
            if (/^[1-9]$/.test(Me) && Ne < Xe.length) return {
              type: "setSpeed",
              speed: Xe[Ne]
            };
            switch (Me.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: Pe ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: Pe ? 1e3 : 5e3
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
                  type: "chapter", direction: Pe ? -1 : 1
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
          null !== Me && null !== ie && null !== me && (ee.preventDefault(), function(ee, Me, Pe, Be) {
            switch (Me.type) {
              case "togglePlay":
                ee.togglePlay();
                break;
              case "seekBy":
                ee.seekBy(Me.deltaMs);
                break;
              case "stepFrame":
                ee.stepFrame(Me.direction);
                break;
              case "setSpeed":
                ee.setSpeed(Me.speed);
                break;
              case "chapter":
                ee.goToChapter(Me.direction);
                break;
              case "toggleSkipInactive":
                ee.setSkipInactive(!Pe.skipInactive);
                break;
              case "toggleFullscreen":
                uP(Be.root);
                break;
              case "toggleKeys":
                Be.toggleKeys()
            }
          }(ie, Me, me, {
            root: ee.currentTarget,
            toggleKeys: re
          }))
        },
        children: [(0, Oe.jsxs)("div", {
          ref: Fe,
          className: "brv-viewport",
          onClick: () => {
            null === ie || void 0 === ie || ie.togglePlay()
          },
          children: [null !== me && null !== me.notice && (0, Oe.jsx)("div", {
            className: "brv-overlay",
            children: Ne[me.notice]
          }), null !== ie && Ze && De && (0, Oe.jsx)(iP, {
            controller: ie,
            labels: Ne
          })]
        }), null !== ie && null !== me && (0, Oe.jsxs)(Oe.Fragment, {
          children: [(0, Oe.jsx)(Ie, {
            controller: ie,
            frames: ie.frames,
            input: ie.input,
            markers: ie.markers,
            inactiveRanges: ie.inactiveRanges,
            videoGaps: ie.videoGaps,
            labels: Ne
          }), ie.chapters.length > 1 && (0, Oe.jsx)("div", {
            className: "brv-chapters",
            children: ie.chapters.map((ee => (0, Oe.jsxs)("button", {
              type: "button",
              className: ee === be ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                ie.seekToPosition(ie.timeline.toPosition(ee.startMs))
              },
              children: [ee.label, " \xb7 ", ue(ee.endMs - ee.startMs)]
            }, ee.startMs)))
          }), (0, Oe.jsxs)("div", {
            className: "brv-controls",
            children: [(0, Oe.jsx)(RP, {
              label: me.playing ? Ne.pause : Ne.play,
              onClick: () => {
                ie.togglePlay()
              },
              children: (0, Oe.jsx)(mP, {
                path: me.playing ? OP.pause : OP.play
              })
            }), (0, Oe.jsxs)("span", {
              className: "brv-time",
              children: [ue(me.positionMs), " / ", ue(me.durationMs)]
            }), (0, Oe.jsx)("select", {
              className: "brv-speed",
              value: me.speed,
              title: `${Ne.speed} (1-${Xe.length})`,
              "aria-label": Ne.speed,
              onChange: ee => {
                ie.setSpeed(Number(ee.target.value))
              },
              children: Xe.map((ee => (0, Oe.jsxs)("option", {
                value: ee,
                children: [ee, "x"]
              }, ee)))
            }), (0, Oe.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": me.skipInactive,
              title: `${Ne.skipInactive} (S)`,
              onClick: () => {
                ie.setSkipInactive(!me.skipInactive)
              },
              children: [(0, Oe.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), Ne.skipInactive]
            }), De && (0, Oe.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": Ze,
              title: `${Ne.keys} (I)`,
              onClick: re,
              children: [(0, Oe.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), Ne.keys]
            }), document.fullscreenEnabled && (0, Oe.jsx)(RP, {
              label: Ne.fullscreen,
              onClick: () => {
                uP(ge.current)
              },
              children: (0, Oe.jsx)(mP, {
                path: OP.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var SP = Pe(6229);
    const rP = ["bloxd.io", window.location.hostname];

    function IP(ee) {
      let {
        gameAnalyticsId: Me,
        recordingId: Pe,
        userContext: fe,
        autoPlay: Ee
      } = ee;
      const {
        t: Ne
      } = (0, be.A)(), [Qe, Fe] = (0, Be.useState)({
        status: "loading"
      }), [ge, Ue] = (0, Be.useState)(0), Ke = (0, Be.useMemo)((() => function(ee) {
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
          fps: Me => ee("studio:replayFps", {
            fps: Me
          }),
          keys: ee("studio:replayKeys"),
          unboundKey: Me => ee("studio:replayUnboundKey", {
            key: Me
          }),
          unboundKeys: Me => ee("studio:replayUnboundKeys", {
            keys: Me
          })
        }
      }(Ne)), [Ne]), ke = (0, Be.useMemo)((() => ({
        resourceHosts: rP,
        loadTelemetryChunk: oe.D,
        refreshUrls: async () => (0, oe.v)(await SP.e.getReplay(fe, Me, Pe)),
        segmentUrls: {
          load: async ee => (await SP.e.getReplaySegmentUrls(fe, Me, Pe, ee, [])).videoSegments,
          maxSequences: Je.b
        },
        telemetryUrls: {
          load: async ee => (await SP.e.getReplaySegmentUrls(fe, Me, Pe, [], ee)).telemetrySegments,
          maxSequences: Je.g
        }
      })), [Me, Pe]);
      return (0, Be.useEffect)((() => {
        let ee = !1;
        return Fe({
          status: "loading"
        }), (0, oe.E)({
          getReplay: () => SP.e.getReplay(fe, Me, Pe),
          loadDomEvents: oe.z,
          onPreparing: () => {
            Fe({
              status: "preparing"
            })
          },
          wait: ee => new Promise((Me => {
            setTimeout(Me, ee)
          })),
          isCancelled: () => ee
        }).then((Me => {
          if (!ee && null !== Me) {
            const ee = (0, oe.y)(Me.replay, Me.domEvents, (ee => Ne("studio:replayVisit", {
              number: ee
            })));
            Fe({
              status: "loaded",
              value: ee
            })
          }
        })).catch((Me => {
          console.error("Failed to load studio replay", Me), ee || Fe({
            status: "error",
            message: (0, oe.p)(Me, Ne("studio:replayLoadFailed"))
          })
        })), () => {
          ee = !0
        }
      }), [Me, Pe, ge]), "loading" === Qe.status ? (0, Oe.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, Oe.jsx)(ne.d, {})
      }) : "preparing" === Qe.status ? (0, Oe.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, Oe.jsx)(ne.d, {}), Ne("studio:replayPreparing")]
      }) : "error" === Qe.status ? (0, Oe.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [Qe.message, (0, Oe.jsx)(Ae.S, {
          onClick: () => {
            Ue((ee => ee + 1))
          },
          children: Ne("general:tryAgain")
        })]
      }) : (0, Oe.jsx)(ZP, {
        className: "StudioReplayPlayer",
        data: Qe.value,
        labels: Ke,
        options: ke,
        autoPlay: Ee || ge > 0
      })
    }

    function DP(ee) {
      let {
        onPlay: Me
      } = ee;
      const {
        t: Pe
      } = (0, be.A)();
      return (0, Oe.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": Pe("general:play"),
        onClick: Me,
        children: (0, Oe.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, Oe.jsx)(ae.c, {
            name: "play"
          })
        })
      })
    }
    const bP = oe.P.replay,
      vP = oe.P.filters,
      nP = oe.P.endedAt,
      AP = {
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
      aP = {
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

    function oP(ee) {
      let {
        item: Me,
        selected: Pe,
        onSelect: Be
      } = ee;
      const {
        t: fe
      } = (0, be.A)(), Ne = (0, oe.s)(Me);
      return (0, Oe.jsxs)("button", {
        type: "button",
        className: Ee()("StudioReplayListItem", {
          StudioReplayListItemSelected: Pe
        }),
        onClick: Be,
        children: [(0, Oe.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, Oe.jsx)("span", {
            children: (0, oe.n)(Me.startedAtMs)
          }), (0, Oe.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: ue(Me.inGameDurationMs)
          })]
        }), Ne.length > 0 && (0, Oe.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: Ne.map((ee => (0, Oe.jsx)("span", {
            className: Ee()("StudioReplayTag", `StudioReplayTag-${ee}`),
            children: fe(aP[ee])
          }, ee)))
        })]
      })
    }

    function wP(ee) {
      let {
        gameAnalyticsId: Me,
        userContext: Pe,
        availability: Be
      } = ee;
      const {
        t: fe
      } = (0, be.A)();
      return "on" === Be ? (0, Oe.jsx)(JP, {
        gameAnalyticsId: Me,
        userContext: Pe
      }) : "failed" === Be ? (0, Oe.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Oe.jsx)(ae.c, {
          name: "face-dizzy"
        }), fe("studio:replaysStartFailed"), (0, Oe.jsx)(Ae.S, {
          onClick: () => {
            De.b.startNow()
          },
          children: fe("general:tryAgain")
        })]
      }) : (0, Oe.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, Oe.jsx)(ne.d, {})
      })
    }

    function JP(ee) {
      var Me, Pe;
      let {
        gameAnalyticsId: fe,
        userContext: Ne
      } = ee;
      const {
        t: Qe
      } = (0, be.A)(), Fe = function(ee, Me) {
        const {
          t: Pe
        } = (0, be.A)(), [fe, Ee] = (0, Be.useState)({
          status: "loading"
        });
        return (0, Be.useEffect)((() => {
          let Be = !1;
          return Ee({
            status: "loading"
          }), SP.e.listReplays(Me, ee).then((ee => {
            Be || Ee({
              status: "loaded",
              value: ee
            })
          })).catch((ee => {
            console.error("Failed to list studio replays", ee), Be || Ee({
              status: "error",
              message: (0, oe.p)(ee, Pe("studio:replaysLoadFailed"))
            })
          })), () => {
            Be = !0
          }
        }), [ee]), fe
      }(fe, Ne), [ge, Ue] = (0, ve.o)(), Ke = (0, oe.J)(ge.get(vP)), ke = (0, oe.I)(ge.get(nP)), ie = ge.get(bP), de = "loaded" === Fe.status ? (0, oe.c)(Fe.value.recordings, Ke, ke) : [], me = "loaded" === Fe.status ? (0, oe.R)(Fe.value.recordings, de, ie) : [], Re = null !== (Me = null !== ie && void 0 !== ie ? ie : null === (Pe = me[0]) || void 0 === Pe ? void 0 : Pe.recordingId) && void 0 !== Me ? Me : null, [ue, Ze] = (0, Be.useState)(ie), [Se, re] = (0, Be.useState)(!1), Ie = (0, Be.useRef)(null), De = (0, Be.useRef)(null !== ie), Je = (0, Be.useRef)(null);

      function Xe(ee) {
        ee === ue && ee === Re || (Je.current = null, De.current = !0, re(!0), Ze(ee), Ue((Me => {
          (0, ve.j)(Me, bP, ee)
        }), {
          push: !0
        }))
      }

      function le(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        Re !== ue && (Je.current = Re), Ue((Pe => {
          (0, ve.j)(Pe, bP, Re), (0, ve.j)(Pe, vP, (0, oe.k)(ee)), Me && (0, ve.j)(Pe, nP, null)
        }))
      }
      if ((0, Be.useEffect)((() => {
          null !== ie && ie !== Je.current && Ze(ie)
        }), [ie]), (0, Be.useEffect)((() => {
          De.current && null !== Ie.current && (De.current = !1, Ie.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [ue, Fe.status]), "loading" === Fe.status) return (0, Oe.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, Oe.jsx)(ne.d, {})
      });
      if ("error" === Fe.status) return (0, Oe.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Oe.jsx)(ae.c, {
          name: "face-dizzy"
        }), Fe.message]
      });
      const {
        recordings: Ge,
        dailyQuota: Ve
      } = Fe.value;
      if (0 === Ge.length) return (0, Oe.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Oe.jsx)(ae.c, {
          name: "video"
        }), Qe(0 === Ve ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const ye = oe.L.filter((ee => Ge.some((Me => (0, oe.F)(Me, ee))))),
        Le = Re !== ue;
      return (0, Oe.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, Oe.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== ke && (0, Oe.jsxs)(Ae.S, {
            active: !0,
            onClick: () => {
              le(Ke, !0)
            },
            children: [Qe("studio:replaysFilterEndedAt", {
              minutes: (0, we.u)(ke.minute, ke.orLonger ? ke.minute : 1 / 0)
            }), (0, Oe.jsx)(ae.c, {
              name: "xmark"
            })]
          }), ye.map((ee => (0, Oe.jsx)(Ae.S, {
            active: Ke.includes(ee),
            onClick: () => {
              ! function(ee) {
                le(Ke.includes(ee) ? Ke.filter((Me => Me !== ee)) : [...Ke, ee])
              }(ee)
            },
            children: Qe(AP[ee])
          }, ee))), Ve > 0 && (0, Oe.jsx)("span", {
            className: "StudioReplaysQuota",
            children: Qe("studio:replaysQuota", {
              count: Ve
            })
          })]
        }), (0, Oe.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, Oe.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === de.length && (0, Oe.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [Qe("studio:replaysNoMatch"), (0, Oe.jsx)(Ae.S, {
                onClick: () => {
                  le([], !0)
                },
                children: Qe("studio:replaysClearFilters")
              })]
            }), me.map((ee => (0, Oe.jsx)(oP, {
              item: ee,
              selected: ee.recordingId === Re,
              onSelect: () => {
                Xe(ee.recordingId)
              }
            }, ee.recordingId)))]
          }), null !== Re && (0, Oe.jsxs)("div", {
            ref: Ie,
            className: Ee()("StudioReplayViewer", {
              StudioReplayViewerWaiting: Le
            }),
            children: [!Le && (0, Oe.jsx)(IP, {
              gameAnalyticsId: fe,
              recordingId: Re,
              userContext: Ne,
              autoPlay: Se
            }, Re), Le && (0, Oe.jsx)(DP, {
              onPlay: () => {
                Xe(Re)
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