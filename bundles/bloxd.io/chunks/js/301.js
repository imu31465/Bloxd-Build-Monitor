export const id = 301;
export const ids = [301];
export const modules = {
  42309: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      default: () => cb
    });
    var dt = bt(44),
      qt = bt(1116),
      Kt = bt.n(qt);
    const Wt = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      Dt = 3e3;

    function Qt(tt) {
      return tt.down && tt.inPlay && !tt.bound
    }

    function Ct(tt, jt) {
      let bt = 0,
        dt = tt.length;
      for (; bt < dt;) {
        const qt = bt + dt >> 1;
        tt[qt].atMs <= jt ? bt = qt + 1 : dt = qt
      }
      return bt - 1
    }

    function Jt(tt) {
      let {
        code: jt,
        unbound: bt
      } = tt;
      return `${jt}:${bt}`
    }

    function Vt(tt, jt) {
      return jt[1] - tt[1] || (tt[0] < jt[0] ? -1 : 1)
    }
    const pt = {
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

    function It(tt) {
      var jt;
      const bt = pt[tt];
      if (void 0 !== bt) return bt;
      const dt = null !== (jt = /^(?:Key|Digit)(.)$/.exec(tt)) && void 0 !== jt ? jt : /^Numpad(.+)$/.exec(tt);
      return null !== dt ? tt.startsWith("Numpad") ? `Num ${dt[1]}` : dt[1] : tt
    }
    const Tt = 250,
      nt = 60;
    var ot = bt(1317);
    const rt = 6;

    function it(tt) {
      const jt = Math.max(0, Math.floor(tt / 1e3)),
        bt = Math.floor(jt / 3600),
        dt = Math.floor(jt % 3600 / 60),
        qt = String(jt % 60).padStart(2, "0");
      return bt > 0 ? `${bt}:${String(dt).padStart(2,"0")}:${qt}` : `${dt}:${qt}`
    }

    function Rt(tt, jt) {
      return getComputedStyle(tt).getPropertyValue(jt).trim()
    }

    function zt(tt, jt) {
      switch (tt.kind) {
        case "note":
          return tt.label;
        case "hidden":
          return jt.tabHidden;
        default:
          return jt[tt.kind]
      }
    }

    function lt(tt) {
      let {
        draw: jt,
        className: bt
      } = tt;
      const qt = (0, dt.useRef)(null);
      return (0, dt.useEffect)((() => {
        const tt = qt.current,
          bt = tt.getContext("2d");
        if (null === jt || null === bt) return;
        const {
          clientWidth: dt,
          clientHeight: Kt
        } = tt, Wt = window.devicePixelRatio;
        tt.width = Math.round(dt * Wt), tt.height = Math.round(Kt * Wt), bt.setTransform(Wt, 0, 0, Wt, 0, 0), jt(bt, dt, Kt, tt)
      }), [jt]), (0, ot.jsx)("canvas", {
        ref: qt,
        className: bt
      })
    }

    function Bt(tt) {
      let {
        controller: jt,
        frames: bt,
        input: qt,
        markers: Kt,
        inactiveRanges: Wt,
        videoGaps: Ct,
        labels: Jt
      } = tt;
      const {
        timeline: pt
      } = jt, Bt = (0, dt.useRef)(null), [Yt, Nt] = (0, dt.useState)(0), [vt, Ot] = (0, dt.useState)(null), St = (0, dt.useRef)(null), Mt = Math.max(1, pt.durationMs);
      ! function(tt, jt, bt) {
        (0, dt.useEffect)((() => {
          let dt = 0,
            qt = NaN;
          const Kt = () => {
            var Wt;
            dt = requestAnimationFrame(Kt);
            const Dt = (null !== (Wt = jt.current) && void 0 !== Wt ? Wt : tt.getPositionMs()) / Math.max(1, tt.timeline.durationMs) * 100;
            Dt !== qt && (qt = Dt, bt.current.style.setProperty("--brv-position", `${Dt}%`))
          };
          return Kt(), () => {
            cancelAnimationFrame(dt)
          }
        }), [tt])
      }(jt, St, Bt), (0, dt.useEffect)((() => {
        const tt = Bt.current,
          jt = new ResizeObserver((() => {
            Nt(tt.clientWidth)
          }));
        return jt.observe(tt), () => {
          jt.disconnect()
        }
      }), []);
      const Ht = (0, dt.useMemo)((() => 0 === Yt ? null : function(tt, jt, bt) {
          const dt = Math.max(1, Math.min(bt, Math.floor(jt.durationMs / Tt))),
            qt = jt.durationMs / dt,
            Kt = new Array(dt).fill(0);
          for (const Wt of tt) jt.contains(Wt.atMs) && Kt[Math.min(dt - 1, Math.floor(jt.toPosition(Wt.atMs) / qt))]++;
          return {
            bucketMs: qt,
            fps: Kt.map((tt => 0 === tt ? null : 1e3 * tt / qt))
          }
        }(bt, pt, Math.round(Yt))), [bt, pt, Yt]),
        ct = jt.lowFps,
        st = (0, dt.useMemo)((() => null === Ht ? null : (tt, jt, bt, dt) => {
          ! function(tt, jt, bt, dt, qt, Kt) {
            tt.clearRect(0, 0, bt, dt);
            const Wt = bt / jt.fps.length;
            jt.fps.forEach(((jt, bt) => {
              if (null === jt) return;
              const Dt = Math.max(1, Math.min(jt, nt) / nt * dt);
              tt.fillStyle = jt < qt ? Kt.lowFps : Kt.fps, tt.fillRect(bt * Wt, dt - Dt, Math.max(1, Wt), Dt)
            }))
          }(tt, Ht, jt, bt, ct, {
            fps: Rt(dt, "--brv-fps"),
            lowFps: Rt(dt, "--brv-low-fps")
          })
        }), [Ht, ct]),
        mt = (0, dt.useMemo)((() => {
          if (0 === Yt || !qt.inputRecorded) return null;
          const tt = function(tt, jt, bt) {
            const dt = Math.max(1, jt.durationMs) / bt,
              qt = new Array(bt).fill(0),
              Kt = new Array(bt).fill(0);
            for (const Wt of tt) {
              if (!Wt.down || !jt.contains(Wt.atMs)) continue;
              const tt = Math.min(bt - 1, Math.floor(jt.toPosition(Wt.atMs) / dt));
              qt[tt]++, Qt(Wt) && Kt[tt]++
            }
            return {
              presses: qt,
              unbound: Kt
            }
          }(qt.keys, pt, Math.max(1, Math.round(Yt)));
          return (jt, bt, dt, qt) => {
            ! function(tt, jt, bt, dt, qt) {
              tt.clearRect(0, 0, bt, dt);
              const Kt = bt / jt.presses.length;
              jt.presses.forEach(((bt, Wt) => {
                if (0 === bt) return;
                const Dt = jt.unbound[Wt] > 0;
                tt.globalAlpha = Dt ? 1 : Math.min(1, .35 + .15 * bt), tt.fillStyle = Dt ? qt.unbound : qt.presses, tt.fillRect(Wt * Kt, 0, Math.max(Dt ? 2 : 1, Kt), dt)
              })), tt.globalAlpha = 1
            }(jt, tt, bt, dt, {
              presses: Rt(qt, "--brv-key-press"),
              unbound: Rt(qt, "--brv-key-unbound")
            })
          }
        }), [qt, pt, Yt]),
        et = (0, dt.useMemo)((() => function(tt) {
          const jt = [];
          for (const dt of tt) {
            var bt;
            if (!Qt(dt)) continue;
            let tt = jt.at(-1);
            (void 0 === tt || dt.atMs - tt.endMs > Dt) && (tt = {
              startMs: dt.atMs,
              endMs: dt.atMs,
              counts: new Map
            }, jt.push(tt)), tt.endMs = dt.atMs, tt.counts.set(dt.code, (null !== (bt = tt.counts.get(dt.code)) && void 0 !== bt ? bt : 0) + 1)
          }
          return jt.map((tt => {
            let {
              startMs: jt,
              endMs: bt,
              counts: dt
            } = tt;
            return {
              startMs: jt,
              endMs: bt,
              keys: [...dt].sort(Vt)
            }
          }))
        }(qt.keys.filter((tt => pt.contains(tt.atMs))))), [qt.keys, pt]),
        Ut = tt => pt.toPosition(tt) / Mt * 100,
        Gt = tt => Ut(tt) / 100 * Yt,
        xt = tt => {
          const jt = Bt.current.getBoundingClientRect();
          return {
            px: tt - jt.left,
            positionMs: Math.max(0, Math.min(jt.width, tt - jt.left)) / jt.width * Mt
          }
        },
        ht = null === vt || 0 === Yt ? null : {
          px: vt,
          positionMs: Math.max(0, Math.min(Yt, vt)) / Yt * Mt
        },
        Zt = null === ht || null === Ht ? null : function(tt, jt) {
          const bt = Math.max(0, Math.min(tt.fps.length - 1, Math.floor(jt / tt.bucketMs))),
            dt = tt.fps[bt];
          return null === dt ? null : Math.round(dt)
        }(Ht, ht.positionMs),
        Pt = null !== ht && Ct.some((tt => ht.px >= Gt(tt.startMs) && ht.px < Gt(tt.endMs))),
        ut = null === ht ? void 0 : Kt.find((tt => {
          var jt;
          return ht.px >= Gt(tt.atMs) - rt && ht.px <= Gt(null !== (jt = tt.endMs) && void 0 !== jt ? jt : tt.atMs) + rt
        })),
        gt = null === ht ? void 0 : et.find((tt => ht.px >= Gt(tt.startMs) - rt && ht.px <= Gt(tt.endMs) + rt));
      return (0, ot.jsxs)("div", {
        ref: Bt,
        className: qt.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: tt => {
          tt.currentTarget.setPointerCapture(tt.pointerId);
          const jt = xt(tt.clientX);
          Ot(jt.px), St.current = jt.positionMs
        },
        onPointerMove: tt => {
          const jt = xt(tt.clientX);
          Ot(jt.px), null !== St.current && (St.current = jt.positionMs)
        },
        onPointerUp: tt => {
          null !== St.current && (jt.seekToPosition(xt(tt.clientX).positionMs), St.current = null)
        },
        onPointerCancel: () => {
          St.current = null, Ot(null)
        },
        onPointerLeave: () => {
          Ot(null)
        },
        children: [(0, ot.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, ot.jsx)(lt, {
            draw: st,
            className: "brv-seekbar-canvas"
          }), Wt.map((tt => {
            const jt = Ut(tt.startMs);
            return (0, ot.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${jt}%`,
                width: Ut(tt.endMs) - jt + "%"
              }
            }, tt.startMs)
          })), Ct.map((tt => {
            const jt = Ut(tt.startMs);
            return (0, ot.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${jt}%`,
                width: Ut(tt.endMs) - jt + "%"
              }
            }, tt.startMs)
          })), (0, ot.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== ht && (0, ot.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: ht.px
            }
          })]
        }), qt.inputRecorded && (0, ot.jsx)(lt, {
          draw: mt,
          className: "brv-seekbar-input"
        }), (0, ot.jsx)("div", {
          className: "brv-seekbar-markers",
          children: Kt.map(((tt, jt) => {
            var bt;
            const dt = Ut(tt.atMs),
              qt = void 0 !== tt.endMs;
            return (0, ot.jsx)("div", {
              className: `brv-marker brv-marker-${tt.kind}${qt?" brv-marker-range":""}`,
              style: {
                left: `${dt}%`,
                width: qt ? Ut(null !== (bt = tt.endMs) && void 0 !== bt ? bt : tt.atMs) - dt + "%" : void 0
              }
            }, jt)
          }))
        }), (0, ot.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== ht && (0, ot.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: ht.px
          },
          children: [it(ht.positionMs), null !== Zt && ` \xb7 ${Jt.fps(Zt)}`, void 0 !== ut && ` \xb7 ${zt(ut,Jt)}`, Pt && ` \xb7 ${Jt.videoGap}`, void 0 !== gt && ` \xb7 ${Jt.unboundKeys((Xt=gt.keys,Xt.map((tt=>{let[jt,bt]=tt;return bt>1?`${It(jt)} \xd7${bt}`:It(jt)})).join(", ")))}`]
        })]
      });
      var Xt
    }
    var Yt = bt(5416),
      Nt = bt(1204),
      vt = bt(5303),
      Ot = bt(1427),
      St = bt(1545),
      Mt = bt(1434),
      Ht = bt(7447),
      ct = bt(6005),
      st = bt(6e3);
    const mt = [.5, 1, 2, 4, 8, 16];
    var et = bt(42317);

    function Ut(tt) {
      const jt = tt.filter((tt => tt.endMs > tt.startMs)).sort(((tt, jt) => tt.startMs - jt.startMs)),
        bt = [];
      for (const dt of jt) {
        const tt = bt.at(-1);
        void 0 !== tt && dt.startMs <= tt.endMs ? tt.endMs = Math.max(tt.endMs, dt.endMs) : bt.push({
          ...dt
        })
      }
      return bt
    }
    class Gt {
      constructor(tt) {
        this.Dn = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.Dn = Ut(tt), this.positionStarts = [];
        let jt = 0;
        for (const bt of this.Dn) this.positionStarts.push(jt), jt += bt.endMs - bt.startMs;
        this.durationMs = jt
      }
      get startMs() {
        var tt, jt;
        return null !== (tt = null === (jt = this.Dn[0]) || void 0 === jt ? void 0 : jt.startMs) && void 0 !== tt ? tt : 0
      }
      get endMs() {
        var tt, jt;
        return null !== (tt = null === (jt = this.Dn.at(-1)) || void 0 === jt ? void 0 : jt.endMs) && void 0 !== tt ? tt : 0
      }
      toPosition(tt) {
        for (let jt = 0; jt < this.Dn.length; jt++) {
          const bt = this.Dn[jt];
          if (tt < bt.endMs) return this.positionStarts[jt] + Math.max(0, tt - bt.startMs)
        }
        return this.durationMs
      }
      toTime(tt) {
        const jt = Math.max(0, Math.min(this.durationMs, tt));
        for (let bt = this.Dn.length - 1; bt >= 0; bt--)
          if (jt >= this.positionStarts[bt]) return this.Dn[bt].startMs + (jt - this.positionStarts[bt]);
        return this.startMs
      }
      contains(tt) {
        return this.Dn.some((jt => tt >= jt.startMs && tt < jt.endMs))
      }
      nextPlayableTime(tt) {
        for (const jt of this.Dn) {
          if (tt < jt.startMs) return jt.startMs;
          if (tt < jt.endMs) return tt
        }
        return null
      }
    }

    function xt(tt) {
      return [...tt].sort(((tt, jt) => tt.startMs - jt.startMs))
    }

    function ht(tt, jt) {
      let bt = 1 / 0,
        dt = -1 / 0;
      const qt = tt => {
        bt = Math.min(bt, tt), dt = Math.max(dt, tt)
      };
      for (const Kt of [...tt.videoSegments, ...tt.telemetryChunks]) qt(Kt.startMs), qt(Kt.endMs);
      for (const Kt of tt.domEvents) qt(jt.toEpoch(Kt.timestamp));
      return bt < dt ? {
        startMs: bt,
        endMs: dt
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class Zt {
      constructor(tt, jt) {
        this.wallNowMs = jt, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = tt, this.anchorWallMs = jt()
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
      timeAtWall(tt) {
        return this.playingState ? this.anchorTimeMs + (tt - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(tt) {
        this.anchorTimeMs = tt, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(tt) {
        this.reanchor(), this.speedState = tt
      }
      reanchor() {
        const tt = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(tt), this.anchorWallMs = tt
      }
    }
    const Pt = "bloxd-clock";
    class ut {
      constructor(tt) {
        this.samples = void 0, this.samples = [];
        for (const bt of tt) {
          var jt;
          const tt = bt.data;
          bt.type === et.b.Custom && (null === tt || void 0 === tt ? void 0 : tt.tag) === Pt && "number" === typeof(null === (jt = tt.payload) || void 0 === jt ? void 0 : jt.epochMs) && this.samples.push({
            domMs: bt.timestamp,
            offsetMs: tt.payload.epochMs - bt.timestamp
          })
        }
        this.samples.sort(((tt, jt) => tt.domMs - jt.domMs))
      }
      toEpoch(tt) {
        return tt + this.offsetAtDom(tt)
      }
      toDom(tt) {
        return tt - this.offsetAtDom(tt)
      }
      offsetAtDom(tt) {
        var jt, bt;
        let dt = 0,
          qt = this.samples.length - 1;
        for (; dt < qt;) {
          const jt = Math.ceil((dt + qt) / 2);
          this.samples[jt].domMs <= tt ? dt = jt : qt = jt - 1
        }
        return null !== (jt = null === (bt = this.samples[dt]) || void 0 === bt ? void 0 : bt.offsetMs) && void 0 !== jt ? jt : 0
      }
    }
    const gt = new Set([et.e.MouseMove, et.e.MouseInteraction, et.e.Scroll, et.e.Input, et.e.TouchMove, et.e.Drag]),
      Xt = "bloxd-active",
      Et = "player_death",
      Ft = "error",
      yt = {
        $exception: "error",
        [Ft]: "error",
        death: "death",
        [Et]: "death"
      };

    function Lt(tt, jt, bt) {
      return function(tt, jt) {
        const bt = [];
        for (const dt of tt) {
          let tt = dt.startMs;
          for (const qt of jt) qt.endMs <= tt || qt.startMs >= dt.endMs || (qt.startMs > tt && bt.push({
            startMs: tt,
            endMs: qt.startMs
          }), tt = Math.max(tt, qt.endMs));
          tt < dt.endMs && bt.push({
            startMs: tt,
            endMs: dt.endMs
          })
        }
        return bt
      }(function(tt) {
        const jt = [];
        for (const bt of tt) {
          const tt = jt.at(-1);
          void 0 !== tt && bt.atMs - tt.endMs <= 5e3 ? tt.endMs = bt.atMs : jt.push({
            startMs: bt.atMs,
            endMs: bt.atMs
          })
        }
        return jt
      }(tt), Ut([...jt, ...bt])).filter((tt => tt.endMs - tt.startMs >= 1e3))
    }

    function kt(tt) {
      var jt, bt, dt;
      return tt.type === et.b.IncrementalSnapshot ? gt.has(null !== (bt = null === (dt = tt.data) || void 0 === dt ? void 0 : dt.source) && void 0 !== bt ? bt : -1) : tt.type === et.b.Custom && (null === (jt = tt.data) || void 0 === jt ? void 0 : jt.tag) === Xt
    }

    function ft(tt, jt) {
      const bt = [];
      for (const Wt of tt)
        if (Wt.type === et.b.Custom) {
          var dt;
          const tt = null === (dt = Wt.data) || void 0 === dt ? void 0 : dt.tag,
            qt = void 0 === tt ? void 0 : yt[tt];
          void 0 !== qt && bt.push({
            kind: qt,
            atMs: jt.toEpoch(Wt.timestamp)
          })
        } else if (Wt.type === et.b.Plugin) {
        var qt, Kt;
        const tt = Wt.data;
        "rrweb/console@1" !== (null === tt || void 0 === tt ? void 0 : tt.plugin) || "error" !== (null === (qt = tt.payload) || void 0 === qt ? void 0 : qt.level) && "assert" !== (null === (Kt = tt.payload) || void 0 === Kt ? void 0 : Kt.level) || bt.push({
          kind: "error",
          atMs: jt.toEpoch(Wt.timestamp)
        })
      }
      return bt
    }
    const wt = 3e6;
    class At {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : wt;
        this.fetchUrls = tt, this.onUrls = jt, this.wallNowMs = bt, this.refreshableAfterMs = dt, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = bt()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const tt = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        tt > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), tt) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(tt) {
        this.inFlight = !0;
        const jt = this.wallNowMs();
        this.lastRefreshWallMs = jt;
        let bt = !1;
        tt().then((tt => {
          this.destroyed || (this.urlsFetchedAtWallMs = jt, this.onUrls(tt))
        })).catch((tt => {
          console.error("Failed to refresh the replay's URLs.", tt), bt = !0
        })).finally((() => {
          this.inFlight = !1, bt && this.request()
        }))
      }
    }
    class tj {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : wt;
        this.source = tt, this.description = jt, this.wallNowMs = bt, this.refreshableAfterMs = dt, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(tt) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const jt = this.wallNowMs();
        for (const bt of tt) this.entries.set(bt.sequence, {
          urls: bt,
          fetchedAtWallMs: jt
        })
      }
      get(tt) {
        const jt = this.getFresh(tt);
        return null !== jt ? jt : null === this.source || this.unavailable.has(tt) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(tt) {
        return null === this.getFresh(tt) && !this.unavailable.has(tt)
      }
      request(tt) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const jt = tt.filter((tt => this.needs(tt)));
        jt.length > 0 && this.fetch(this.source, jt.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(tt) {
        const jt = this.entries.get(tt);
        return void 0 === jt ? null : null === this.source || this.wallNowMs() - jt.fetchedAtWallMs < this.refreshableAfterMs ? jt.urls : null
      }
      fetch(tt, jt) {
        this.inFlight = !0;
        const bt = this.wallNowMs();
        tt.load(jt).then((tt => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const dt = new Set;
          for (const jt of tt) this.entries.set(jt.sequence, {
            urls: jt,
            fetchedAtWallMs: bt
          }), dt.add(jt.sequence);
          for (const bt of jt) dt.has(bt) || (console.warn(`Replay sequence ${bt} has no ${this.description}.`), this.unavailable.add(bt))
        })).catch((tt => {
          console.error(`Failed to fetch the replay's ${this.description}.`, tt), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class jj {
      constructor(tt, jt, bt, dt) {
        let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          Wt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : wt;
        this.load = jt, this.onLoaded = bt, this.onFailed = dt, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = bj([]), this.hidden = [], this.destroyed = !1, this.chunks = [...tt].sort(((tt, jt) => tt.startMs - jt.startMs)).map((tt => ({
          chunk: tt,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new tj(qt, "telemetry URLs", Kt, Wt), this.urls.reset(qj(tt))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((tt => "loaded" === tt.status)).length
      }
      update(tt, jt, bt) {
        if (null === this.load || this.destroyed) return;
        const dt = jt.toPosition(tt),
          qt = jt.toTime(dt - 1e4),
          Kt = jt.toTime(dt + 6e4 * Math.max(1, bt)),
          Wt = jt.toTime(dt + 12e4 * Math.max(1, bt)),
          Dt = this.chunks.filter((tt => "idle" === tt.status && tt.chunk.endMs >= qt && tt.chunk.startMs <= Wt)).sort(((jt, bt) => Kj(tt, jt.chunk) - Kj(tt, bt.chunk)));
        this.urls.request(Dt.flatMap((tt => {
          var jt;
          let {
            chunk: bt
          } = tt;
          return null !== (jt = bt.sequence) && void 0 !== jt ? jt : []
        })));
        for (const Qt of Dt) {
          if (this.loading >= 3) return;
          const tt = Qt.chunk.startMs <= Kt ? this.getUrl(Qt.chunk) : null;
          null !== tt && this.startLoad(Qt, tt, this.load)
        }
      }
      replaceUrls(tt) {
        this.urls.reset(qj(tt));
        for (const jt of this.chunks) {
          const bt = tt.find((tt => tt.startMs === jt.chunk.startMs && tt.endMs === jt.chunk.endMs));
          void 0 !== bt && (jt.chunk = bt, "failed" === jt.status && (jt.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(tt) {
        var jt;
        if (void 0 === tt.sequence) return null !== (jt = tt.url) && void 0 !== jt ? jt : null;
        const bt = this.urls.get(tt.sequence);
        return "string" === typeof bt ? null : bt.url
      }
      startLoad(tt, jt, bt) {
        tt.status = "loading", tt.attempts++, this.loading++, bt(jt).then((jt => {
          this.destroyed || (tt.status = "loaded", tt.telemetry = jt, this.merge(), this.onLoaded())
        })).catch((jt => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${tt.chunk.startMs}-${tt.chunk.endMs}.`, jt), tt.status = tt.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const tt = [];
        let jt = !1;
        for (const dt of this.chunks) {
          const bt = tt.at(-1);
          if (null === dt.telemetry) {
            jt = !1;
            continue
          }
          const qt = dj(dt.telemetry, dt.chunk);
          void 0 !== bt && jt && dt.chunk.startMs <= bt.endMs + 1e3 ? (bt.telemetry.push(qt), bt.endMs = dt.chunk.endMs) : (tt.push({
            telemetry: [qt],
            endMs: dt.chunk.endMs
          }), jt = !0)
        }
        const bt = tt.map((tt => function(tt, jt) {
          const bt = tt.actions.at(-1);
          if (void 0 === bt || 0 === bt.bits) return tt;
          return {
            ...tt,
            actions: [...tt.actions, {
              atMs: jt,
              bits: 0
            }]
          }
        }(bj(tt.telemetry), tt.endMs)));
        this.merged = bj(bt), this.hidden = bt.flatMap(((jt, bt) => function(tt, jt) {
          const bt = [];
          let dt = null;
          for (const {
              atMs: qt,
              event: Kt
            }
            of tt.events) "hidden" === Kt && null === dt ? dt = qt : "visible" === Kt && null !== dt && (bt.push({
            startMs: dt,
            endMs: qt
          }), dt = null);
          return null !== dt && bt.push({
            startMs: dt,
            endMs: jt
          }), Ut(bt)
        }(jt, tt[bt].endMs)))
      }
    }

    function bj(tt) {
      return {
        inputRecorded: tt.some((tt => tt.keys.length > 0)),
        frames: tt.flatMap((tt => tt.frames)),
        states: tt.flatMap((tt => tt.states)),
        events: tt.flatMap((tt => tt.events)),
        actions: tt.flatMap((tt => tt.actions)),
        keys: tt.flatMap((tt => tt.keys))
      }
    }

    function dj(tt, jt) {
      const {
        actions: bt
      } = tt;
      return !tt.inputRecorded || bt.length > 0 && bt[0].atMs <= jt.startMs + 1 ? tt : {
        ...tt,
        actions: [{
          atMs: jt.startMs,
          bits: 0
        }, ...bt]
      }
    }

    function qj(tt) {
      return tt.flatMap((tt => {
        let {
          sequence: jt,
          url: bt
        } = tt;
        return void 0 === jt || void 0 === bt ? [] : [{
          sequence: jt,
          url: bt
        }]
      }))
    }

    function Kj(tt, jt) {
      return tt < jt.startMs ? jt.startMs - tt : tt > jt.endMs ? 2 * (tt - jt.endMs) : 0
    }
    class Wj {
      constructor(tt, jt, bt, dt) {
        this.data = tt, this.domClock = jt, this.timeline = bt, this.options = dt, this.telemetry = void 0, this.activityTimes = void 0, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.activityTimes = function(tt, jt) {
          return tt.filter(kt).map((tt => jt.toEpoch(tt.timestamp)))
        }(tt.domEvents, jt), this.telemetry = new jj(tt.telemetryChunks, dt.loadTelemetryChunk, (() => {
          this.rebuild()
        }), dt.onTelemetryFailed, dt.telemetryUrls), this.rebuild()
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
      update(tt, jt) {
        this.telemetry.update(tt, this.timeline, jt)
      }
      replaceTelemetryUrls(tt) {
        this.telemetry.replaceUrls(tt)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(tt) {
        return this.telemetry.hiddenRanges.some(Dj(tt))
      }
      isVideoGapAt(tt) {
        return this.videoGapRanges.some(Dj(tt))
      }
      rebuild() {
        const tt = this.telemetry.telemetry,
          jt = this.telemetry.hiddenRanges;
        this.videoGapRanges = Lt(tt.frames, this.data.videoSegments, jt), this.inactiveRangeList = function(tt, jt, bt, dt) {
          const qt = [...jt];
          if (tt.length > 0) {
            const jt = [bt.startMs, ...tt, bt.endMs];
            for (let tt = 1; tt < jt.length; tt++) {
              const bt = jt[tt - 1],
                Kt = jt[tt] - 1e3;
              Kt - bt >= dt && qt.push({
                startMs: bt,
                endMs: Kt
              })
            }
          }
          return Ut(qt).filter((tt => tt.endMs - tt.startMs >= dt))
        }(this.activityTimes, jt, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(tt) {
          const {
            timeline: jt
          } = tt;
          return [...ft(tt.domEvents, tt.domClock), ...tt.telemetry.events.filter((tt => {
            let {
              event: jt
            } = tt;
            return "contextLost" === jt
          })).map((tt => {
            let {
              atMs: jt
            } = tt;
            return {
              kind: "graphicsCrash",
              atMs: jt
            }
          })), ...tt.hidden.map((tt => ({
            kind: "hidden",
            atMs: tt.startMs,
            endMs: tt.endMs
          }))), ...tt.extraMarkers].filter((tt => tt.atMs >= jt.startMs && tt.atMs <= jt.endMs && (jt.contains(tt.atMs) || jt.contains(tt.atMs - 1)))).sort(((tt, jt) => tt.atMs - jt.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: tt,
          extraMarkers: this.data.markers,
          hidden: jt,
          timeline: this.timeline
        })
      }
    }

    function Dj(tt) {
      return jt => tt >= jt.startMs && tt < jt.endMs
    }
    class aj {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (tt, jt, bt) => {
            let {
              replayer: dt
            } = bt;
            this.record(tt), jt && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(dt)
            })))
          }
        }
      }
      settle(tt) {
        const jt = tt.iframe.contentDocument;
        if (null === jt || void 0 === jt || !jt.documentElement.classList.contains("rrweb-paused")) return;
        const bt = tt.getMetaData().startTime + tt.getCurrentTime();
        ! function(tt, jt, bt, dt) {
          for (const qt of tt) {
            const tt = qt.effect,
              Kt = bt.get(jt.getId(tt.target)),
              Wt = void 0 === Kt ? 1 / 0 : dt - Kt,
              Dt = Math.min(Math.max(Wt, Number(qt.currentTime)), Number(tt.getComputedTiming().endTime));
            Number.isFinite(Dt) && (qt.currentTime = Dt)
          }
        }(jt.getAnimations(), tt.getMirror(), this.addedAt, bt)
      }
      record(tt) {
        if (tt.type === et.b.FullSnapshot) this.addedAt.clear();
        else if (tt.type === et.b.IncrementalSnapshot && tt.data.source === et.e.Mutation) {
          for (const {
              id: jt
            }
            of tt.data.removes) this.addedAt.delete(jt);
          for (const {
              node: jt
            }
            of tt.data.adds) this.addedAt.set(jt.id, tt.timestamp)
        }
      }
    }
    const Qj = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      Cj = new Set(["srcset", "imagesrcset"]),
      Jj = new Set(["to", "from", "by", "values"]),
      Vj = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      pj = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      Ij = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      Tj = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      nj = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      oj = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      rj = /^data:image\/(?!svg)/i,
      ij = "about:invalid";

    function Rj(tt, jt) {
      let {
        hosts: bt
      } = jt, dt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const qt = tt.trim();
      if (/[\\\u0000-\u001f]/.test(qt)) return !1;
      if (!oj.test(qt)) return !0;
      let Kt;
      try {
        Kt = new URL(qt.startsWith("//") ? `https:${qt}` : qt)
      } catch {
        return !1
      }
      return "data:" === Kt.protocol ? dt ? "text/css" !== qt.slice(5).split(/[,;]/)[0].trim().toLowerCase() : rj.test(qt) : "blob:" === Kt.protocol || ("http:" === Kt.protocol || "https:" === Kt.protocol) && bt.some((tt => Kt.hostname === tt || Kt.hostname.endsWith(`.${tt}`)))
    }

    function zj(tt, jt) {
      return tt.replace(pj, (function(tt) {
        for (var bt = arguments.length, dt = new Array(bt > 1 ? bt - 1 : 0), qt = 1; qt < bt; qt++) dt[qt - 1] = arguments[qt];
        if (Rj(dt.slice(0, 7).find((tt => "string" === typeof tt)), jt, !0)) return tt;
        const Kt = tt.slice(0, 4).toLowerCase();
        return "url(" === Kt ? `url("${ij}")` : "@imp" === Kt ? `@import "${ij}"` : `"${ij}"`
      }))
    }

    function lj(tt) {
      return nj.test(tt.replace(pj, '""'))
    }

    function Bj(tt) {
      let jt = "between";
      for (let bt = 0; bt < tt.length; bt++) {
        const dt = tt[bt];
        if ("/" === dt && "*" === tt[bt + 1]) {
          if (bt = tt.indexOf("*/", bt + 2), -1 === bt) return "open";
          bt++, jt = "between"
        } else if ('"' === dt || "'" === dt) {
          for (bt++; bt < tt.length && tt[bt] !== dt && !/[\n\r\f]/.test(tt[bt]); bt++) "\\" === tt[bt] && bt++;
          if (bt >= tt.length) return "open";
          jt = "token"
        } else "\\" === dt ? (bt++, jt = "token") : ";" === dt || "{" === dt || "}" === dt ? jt = "between" : /\s/.test(dt) || (jt = "token")
      }
      return jt
    }

    function Yj(tt, jt) {
      const bt = zj(tt, jt);
      if (lj(bt) || "open" === Bj(bt)) return "";
      if (!bt.includes("\\")) return bt;
      const dt = function(tt) {
        return tt.replace(Tj, ((tt, jt, bt) => void 0 !== jt ? String.fromCodePoint(Math.min(parseInt(jt, 16), 1114111)) : null !== bt && void 0 !== bt ? bt : ""))
      }(bt);
      return zj(dt, jt) !== dt || lj(dt) ? "" : bt
    }

    function Nj(tt, jt) {
      const bt = Ij.test(tt) ? Yj(tt, jt) : tt;
      return bt.split("/* rr_split */").every((tt => "between" === Bj(tt))) ? bt : ""
    }

    function vj(tt, jt, bt) {
      if ("string" === typeof jt) {
        const dt = tt.toLowerCase();
        if (Vj.has(dt)) return null;
        if (Cj.has(dt)) return function(tt, jt) {
          return tt.split(",").every((tt => {
            const bt = tt.trim().split(/\s+/)[0];
            return void 0 === bt || "" === bt || Rj(bt, jt)
          }))
        }(jt, bt) ? jt : null;
        if (Jj.has(dt)) {
          return jt.split(";").every((tt => Rj(tt, bt))) ? vj("", jt, bt) : null
        }
        return Qj.has(dt) ? Rj(jt, bt) ? jt : null : "_csstext" === dt ? Nj(jt, bt) : Ij.test(jt) ? Yj(jt, bt) : jt
      }
      if (Array.isArray(jt)) return jt.map((tt => vj("", tt, bt)));
      if (null !== jt && "object" === typeof jt) {
        const dt = "style" === tt.toLowerCase(),
          qt = {};
        for (const [tt, Wt] of Object.entries(jt)) qt[tt] = vj(dt ? "" : tt, Wt, bt);
        const {
          id: Kt
        } = qt;
        if ("number" === typeof Kt && bt.styleTextIds.has(Kt))
          for (const tt of ["textContent", "value"]) {
            const jt = qt[tt];
            "string" === typeof jt && (qt[tt] = Nj(jt, bt))
          }
        return qt
      }
      return jt
    }

    function Oj(tt, jt) {
      const bt = (tt, dt) => {
        if (null === tt || "object" !== typeof tt) return;
        const qt = tt;
        if (jt(qt, dt), Array.isArray(qt.childNodes))
          for (const jt of qt.childNodes) bt(jt, qt.id)
      };
      for (const dt of tt) {
        const tt = dt.data;
        if (dt.type === et.b.FullSnapshot) bt(null === tt || void 0 === tt ? void 0 : tt.node, null);
        else if (dt.type === et.b.IncrementalSnapshot && Array.isArray(null === tt || void 0 === tt ? void 0 : tt.adds))
          for (const jt of tt.adds) bt(null === jt || void 0 === jt ? void 0 : jt.node, null === jt || void 0 === jt ? void 0 : jt.parentId)
      }
    }

    function Sj(tt) {
      const jt = new Set,
        bt = [];
      Oj(tt, ((tt, dt) => {
        let {
          id: qt,
          tagName: Kt
        } = tt;
        "number" === typeof qt && ("string" === typeof Kt && "style" === Kt.toLowerCase() && jt.add(qt), bt.push({
          id: qt,
          parentId: dt
        }))
      }));
      const dt = new Set;
      for (const {
          id: qt,
          parentId: Kt
        }
        of bt) "number" === typeof Kt && jt.has(Kt) && dt.add(qt);
      return dt
    }
    const Mj = {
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
      Hj = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      cj = "(min-width: 0px)",
      sj = "(not (min-width: 0px))",
      mj = /@media\b[^{;]*/gi,
      ej = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      Uj = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function Gj(tt, jt) {
      return tt.replace(mj, (tt => tt.replace(ej, ((tt, bt, dt) => {
        const qt = bt.toLowerCase(),
          Kt = Mj[jt][qt];
        if (void 0 === dt) return "none" === Kt ? sj : cj;
        const Wt = dt.toLowerCase();
        return Hj[qt].includes(Wt) ? Wt === Kt ? cj : sj : tt
      }))))
    }

    function xj(tt) {
      const jt = tt.attributes,
        bt = null === jt || void 0 === jt ? void 0 : jt.rel,
        dt = null === jt || void 0 === jt ? void 0 : jt.href;
      return "link" === tt.tagName && "string" === typeof bt && bt.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof dt ? dt : null
    }

    function hj(tt) {
      const jt = new Map;
      Oj(tt, (tt => {
        const bt = xj(tt);
        null !== bt && jt.set(tt.id, bt)
      }));
      const bt = new Map;
      for (const qt of tt) {
        const tt = qt.data;
        if (qt.type === et.b.IncrementalSnapshot && (null === tt || void 0 === tt ? void 0 : tt.source) === et.e.Mutation)
          for (const qt of null !== (dt = tt.attributes) && void 0 !== dt ? dt : []) {
            var dt;
            const tt = qt.attributes._cssText,
              Kt = jt.get(qt.id);
            "string" !== typeof tt || void 0 === Kt || bt.has(Kt) || bt.set(Kt, tt)
          }
      }
      return bt
    }

    function Zj(tt, jt, bt) {
      var dt;
      if ("string" === typeof tt) return null !== bt.pointer && Uj.has(jt) ? Gj(tt, bt.pointer) : tt;
      if (Array.isArray(tt)) {
        let jt = !1;
        const dt = tt.map((tt => {
          const dt = Zj(tt, "", bt);
          return jt ||= dt !== tt, dt
        }));
        return jt ? dt : tt
      }
      if (null === tt || "object" !== typeof tt) return tt;
      const qt = function(tt, jt) {
        const bt = tt.attributes,
          dt = xj(tt),
          qt = null !== dt && void 0 === (null === bt || void 0 === bt ? void 0 : bt._cssText) ? jt.sheets.get(dt) : void 0;
        return void 0 === qt ? tt : {
          ...tt,
          attributes: {
            ...bt,
            _cssText: qt
          }
        }
      }(tt, bt);
      let Kt = null;
      for (const [Dt, Qt] of Object.entries(qt)) {
        const tt = Zj(Qt, Dt, bt);
        tt !== Qt && (Kt ??= {
          ...qt
        }, Kt[Dt] = tt)
      }
      const {
        id: Wt
      } = qt;
      if (null !== bt.pointer && "number" === typeof Wt && bt.styleTextIds.has(Wt))
        for (const Dt of ["textContent", "value"]) {
          const tt = qt[Dt],
            jt = "string" === typeof tt ? Gj(tt, bt.pointer) : tt;
          jt !== tt && (Kt ??= {
            ...qt
          }, Kt[Dt] = jt)
        }
      return null !== (dt = Kt) && void 0 !== dt ? dt : qt
    }
    const Pj = "brv-styles",
      uj = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      gj = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${uj.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class Xj {
      static create(tt, jt, bt, dt, qt, Kt, Wt, Dt) {
        if (!jt.some((tt => tt.type === et.b.FullSnapshot))) return null;
        const Qt = function(tt, jt) {
          const bt = {
            sheets: hj(tt),
            styleTextIds: Sj(tt),
            pointer: jt
          };
          return tt.map((tt => {
            if (tt.type !== et.b.FullSnapshot && tt.type !== et.b.IncrementalSnapshot) return tt;
            const jt = Zj(tt.data, "data", bt);
            return jt === tt.data ? tt : {
              ...tt,
              data: jt
            }
          }))
        }(function(tt, jt) {
          const bt = {
            hosts: jt,
            styleTextIds: Sj(tt)
          };
          return tt.map((tt => tt.type === et.b.Meta ? tt : {
            ...tt,
            data: vj("data", tt.data, bt)
          }))
        }(jt, Kt), bt);
        return new Xj(tt, Qt, dt, qt, Wt, Dt)
      }
      constructor(tt, jt, bt, dt, qt, Kt) {
        var Wt, Dt, Qt, Ct;
        this.domClock = bt, this.canvasSelectors = dt, this.videoLayer = qt, this.replayer = void 0, this.pausedAnimations = new aj, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (Wt = null === (Dt = jt[0]) || void 0 === Dt ? void 0 : Dt.timestamp) && void 0 !== Wt ? Wt : 0, this.lastDomMs = null !== (Qt = null === (Ct = jt.at(-1)) || void 0 === Ct ? void 0 : Ct.timestamp) && void 0 !== Qt ? Qt : 0, this.replayer = new et.g(jt, {
          root: tt,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: uj
        }), this.replayer.on("resize", (tt => {
          const {
            width: jt,
            height: bt
          } = tt;
          Kt({
            width: jt,
            height: bt
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(tt, jt) {
        const bt = this.domOffsetAt(tt);
        jt ? this.replayer.play(bt) : this.replayer.pause(bt), this.lastDomCheckMs = performance.now()
      }
      update(tt, jt, bt) {
        bt - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = bt, this.placeVideoOverCanvas()), jt && bt - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = bt, this.checkDrift(tt))
      }
      setSpeed(tt) {
        this.replayer.setConfig({
          speed: tt
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(tt) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(tt)) - this.firstDomMs)
      }
      checkDrift(tt) {
        const jt = this.domOffsetAt(tt);
        jt >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - jt) > 400 && this.replayer.play(jt)
      }
      placeVideoOverCanvas() {
        const tt = this.replayer.iframe.contentDocument,
          jt = null === tt ? null : function(tt, jt) {
            for (const bt of jt) {
              const jt = tt.querySelector(bt);
              if (null !== jt) return jt
            }
            return null
          }(tt, this.canvasSelectors),
          bt = this.videoLayer.element;
        null !== jt ? (bt.previousSibling !== jt && jt.after(bt), bt.style.display = "", bt.style.left = `${jt.offsetLeft}px`, bt.style.top = `${jt.offsetTop}px`, bt.style.width = `${jt.offsetWidth}px`, bt.style.height = `${jt.offsetHeight}px`) : bt.style.display = "none"
      }
    }
    const Ej = {
      width: 1280,
      height: 720
    };
    class Fj {
      constructor(tt, jt) {
        this.root = tt, this.onViewportChanged = jt, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", tt.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(tt)
      }
      setViewport(tt) {
        var jt;
        null === tt || tt.width <= 0 || tt.height <= 0 || tt.width === (null === (jt = this.viewport) || void 0 === jt ? void 0 : jt.width) && tt.height === this.viewport.height || (this.viewport = tt, this.element.style.width = `${tt.width}px`, this.element.style.height = `${tt.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var tt;
        const jt = null !== (tt = this.viewport) && void 0 !== tt ? tt : Ej,
          bt = this.root.getBoundingClientRect(),
          dt = Math.min(bt.width / jt.width, bt.height / jt.height),
          qt = (bt.width - jt.width * dt) / 2,
          Kt = (bt.height - jt.height * dt) / 2;
        this.element.style.transform = `translate(${qt}px, ${Kt}px) scale(${dt})`
      }
    }
    class yj {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wt;
        this.urls = void 0, this.urls = new tj(tt, "video URLs", jt, bt)
      }
      reset(tt) {
        this.urls.reset(tt.flatMap((tt => {
          var jt;
          return null !== (jt = function(tt) {
            return "url" in tt ? null === tt.url ? null : {
              sequence: tt.sequence,
              url: tt.url
            } : void 0 === tt.partUrls ? null : {
              sequence: tt.sequence,
              partUrls: tt.partUrls
            }
          }(tt)) && void 0 !== jt ? jt : []
        })))
      }
      get(tt) {
        return this.urls.get(tt)
      }
      update(tt, jt, bt) {
        this.urls.request(function(tt, jt, bt, dt) {
          return tt.filter((tt => tt.endMs > jt && tt.startMs < jt + bt && dt(tt.sequence))).map((tt => tt.sequence))
        }(tt, jt, 12e4 * Math.max(1, bt), (tt => this.urls.needs(tt))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function Lj(tt, jt, bt) {
      const dt = [];
      let qt = tt.length,
        Kt = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, tt.length)
      }, (() => (async () => {
        for (; Kt < qt;) {
          const Dt = Kt++;
          try {
            dt[Dt] = await jt(tt[Dt], bt)
          } catch (Wt) {
            if (bt.aborted) throw Wt;
            console.warn(`Replay video part ${Dt} failed to load; playing the parts before it.`, Wt), qt = Math.min(qt, Dt)
          }
        }
      })()))), dt.slice(0, qt)
    }

    function kj(tt) {
      const jt = [];
      let bt = 0;
      for (const Jt of tt) jt.push(bt), bt += Jt.byteLength;
      let dt = 0;
      const qt = bt => {
          for (; jt[dt] > bt;) dt--;
          for (; dt + 1 < jt.length && jt[dt + 1] <= bt;) dt++;
          return tt[dt][bt - jt[dt]]
        },
        Kt = tt => qt(tt) * 2 ** 24 + 65536 * qt(tt + 1) + 256 * qt(tt + 2) + qt(tt + 3);
      let Wt = 0,
        Dt = !1,
        Qt = !1,
        Ct = 0;
      for (; Wt + 8 <= bt;) {
        const tt = String.fromCharCode(qt(Wt + 4), qt(Wt + 5), qt(Wt + 6), qt(Wt + 7));
        let jt = Kt(Wt);
        if (1 === jt) {
          if (Wt + 16 > bt) break;
          jt = Kt(Wt + 8) * 2 ** 32 + Kt(Wt + 12)
        } else 0 === jt && (jt = bt - Wt);
        if (jt < 8 || Wt + jt > bt) break;
        Wt += jt, "moov" === tt ? Dt = !0 : "moof" === tt ? Qt = !0 : "mdat" === tt && Qt ? (Qt = !1, Ct = Wt) : !Qt && Ct > 0 && (Ct = Wt)
      }
      return Dt && Ct > 0 ? Ct : null
    }
    async function fj(tt, jt) {
      const bt = await fetch(tt, {
        signal: jt
      });
      if (!bt.ok) throw new Error(`HTTP ${bt.status}`);
      return bt.arrayBuffer()
    }
    class wj {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fj,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = tt, this.EJ = jt, this.blobs = new Map
      }
      get(tt, jt) {
        const bt = Aj(tt, jt),
          dt = this.blobs.get(bt);
        return void 0 === dt ? null : (this.remember(bt, dt), dt)
      }
      async load(tt, jt, bt) {
        const dt = await Lj(jt, this.fetchPart, bt),
          qt = function(tt) {
            const jt = tt.map((tt => new Uint8Array(tt))),
              bt = kj(jt);
            return null === bt ? null : new Blob(function(tt, jt) {
              const bt = [];
              let dt = jt;
              for (const qt of tt) {
                if (dt <= 0) break;
                bt.push(qt.byteLength <= dt ? qt : qt.subarray(0, dt)), dt -= qt.byteLength
              }
              return bt
            }(jt, bt), {
              type: "video/mp4"
            })
          }(dt);
        return null !== qt && dt.length === jt.length && this.remember(Aj(tt, jt.length), qt), qt
      }
      remember(tt, jt) {
        this.blobs.delete(tt), this.blobs.set(tt, jt), this.blobs.size > this.EJ && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function Aj(tt, jt) {
      return `${tt}/${jt}`
    }

    function tb(tt) {
      const jt = function(tt) {
        return tt.map(((jt, bt) => {
          const dt = tt[bt + 1];
          return void 0 === dt ? jt.endMs : Math.min(jt.endMs, dt.startMs)
        }))
      }(tt);
      return tt.map(((tt, bt) => ({
        ...tt,
        endMs: jt[bt]
      }))).filter((tt => tt.endMs > tt.startMs))
    }

    function jb(tt, jt) {
      let bt = 0,
        dt = tt.length - 1;
      for (; bt <= dt;) {
        const qt = bt + dt >> 1,
          Kt = tt[qt];
        if (jt < Kt.startMs) dt = qt - 1;
        else {
          if (!(jt >= Kt.endMs)) return Kt;
          bt = qt + 1
        }
      }
      return null
    }

    function bb(tt, jt) {
      return (jt - tt.startMs) / 1e3
    }

    function db(tt) {
      return Math.max(.4, .1 * tt)
    }

    function qb(tt) {
      return Math.max(.0625, Math.min(16, tt))
    }
    class Kb {
      constructor(tt, jt, bt, dt, qt, Kt, Wt) {
        this.still = jt, this.clock = bt, this.frameDurationS = dt, this.wallNowMs = qt, this.onLoadFailed = Wt, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new wj, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = tb(tt), this.segmentUrls = new yj(Kt), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(tt) {
        var jt, bt;
        const dt = null !== (jt = null !== (bt = jb(this.segments, tt)) && void 0 !== bt ? bt : this.segments.find((jt => jt.startMs > tt))) && void 0 !== jt ? jt : this.segments.at(-1);
        return void 0 === dt ? null : {
          width: dt.width,
          height: dt.height
        }
      }
      failedAt(tt) {
        const jt = jb(this.segments, tt);
        return null !== jt && this.failed.has(jt.sequence)
      }
      replaceSegments(tt, jt) {
        for (const bt of this.slots.values()) this.release(bt);
        this.slots.clear(), this.failed.clear(), this.segments = tb(tt), this.segmentUrls.reset(this.segments), this.still = jt
      }
      update(tt) {
        var jt, bt;
        this.segmentUrls.update(this.segments, tt, this.clock.speed);
        const dt = jb(this.segments, tt),
          qt = function(tt, jt) {
            const bt = tt.find((tt => tt.startMs > jt));
            return void 0 === bt ? null : bt.startMs - jt <= ("parts" in bt ? 15e3 : 8e3) ? bt : null
          }(this.segments, tt);
        this.evictExcept([dt, qt, null !== (jt = null === (bt = this.shown) || void 0 === bt ? void 0 : bt.segment) && void 0 !== jt ? jt : null]), null !== qt && this.getSlot(qt), this.showStill(null === dt ? function(tt, jt, bt) {
          if (null === jt) return null;
          const dt = tt.at(-1);
          return void 0 === dt ? bt >= jt.atMs - 1e4 ? jt : null : bt >= dt.endMs && Math.abs(jt.atMs - dt.endMs) <= 1e4 ? jt : null
        }(this.segments, this.still, tt) : null);
        const Kt = null === dt ? null : this.getSlot(dt);
        if (null !== Kt) {
          this.sync(Kt, bb(Kt.segment, tt)), Kt.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !Kt.video.seeking && this.show(Kt);
          for (const tt of this.slots.values()) tt === Kt || tt.video.paused || tt.video.pause()
        } else {
          null === dt && this.show(null);
          for (const tt of this.slots.values()) tt.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: tt,
          sumAbsDriftMs: jt,
          maxAbsDriftMs: bt,
          withinOneFrame: dt,
          seeks: qt
        } = this.stats;
        return {
          frames: tt,
          meanAbsDriftMs: 0 === tt ? 0 : jt / tt,
          maxAbsDriftMs: bt,
          withinOneFrame: 0 === tt ? 1 : dt / tt,
          seeks: qt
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
        for (const tt of this.slots.values()) this.release(tt);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(tt, jt) {
        const {
          video: bt
        } = tt;
        if (bt.seeking) return;
        const {
          playing: dt,
          speed: qt
        } = this.clock, Kt = dt && qt < 16, Wt = function(tt) {
          let {
            targetS: jt,
            currentS: bt,
            playing: dt,
            speed: qt,
            frameDurationS: Kt
          } = tt;
          const Wt = bt - jt;
          if (!dt) return Math.abs(Wt) > Kt / 2 ? {
            kind: "seek",
            mediaTimeS: jt
          } : {
            kind: "none"
          };
          if (Math.abs(Wt) > db(qt)) return {
            kind: "seek",
            mediaTimeS: jt
          };
          if (Math.abs(Wt) < Kt / 4) return {
            kind: "rate",
            playbackRate: qb(qt)
          };
          const Dt = qt - Wt / .5;
          return {
            kind: "rate",
            playbackRate: qb(Math.max(.5 * qt, Math.min(1.5 * qt, Dt)))
          }
        }({
          targetS: jt,
          currentS: bt.currentTime,
          playing: Kt,
          speed: qt,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === Wt.kind) {
          const jt = this.seekLatencyS * qt,
            Dt = dt ? Kt ? Math.min(jt, db(qt) / 2) : jt : 0;
          tt.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, Kt && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), bt.currentTime = Math.max(0, Wt.mediaTimeS + Dt)
        } else "rate" === Wt.kind && Math.abs(bt.playbackRate - Wt.playbackRate) > .001 && (bt.playbackRate = Wt.playbackRate);
        Kt && bt.paused && bt.currentTime < bt.duration ? (bt.playbackRate = qb(qt), bt.play().catch((tt => {
          console.warn("Replay video refused to play.", tt)
        }))) : Kt || bt.paused || bt.pause()
      }
      getSlot(tt) {
        const jt = this.slots.get(tt.sequence);
        if (void 0 !== jt) return jt;
        const bt = "parts" in tt ? this.blobs.get(tt.sequence, tt.parts) : null,
          dt = null === bt ? this.segmentUrls.get(tt.sequence) : null;
        if ("pending" === dt) return null;
        if ("failed" === dt) return this.failed.has(tt.sequence) || (console.error(`Replay video segment ${tt.sequence} has no URLs to load.`), this.markFailed(tt)), null;
        const qt = document.createElement("video");
        qt.className = "brv-video", qt.muted = !0, qt.playsInline = !0, qt.preload = "auto", qt.disablePictureInPicture = !0;
        const Kt = {
          segment: tt,
          video: qt,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== bt ? this.playBlob(Kt, bt) : null !== dt && ("url" in dt ? qt.src = dt.url : this.loadParts(Kt, dt.partUrls)), qt.addEventListener("seeked", (() => {
          if (null !== Kt.seekStartedWallMs) {
            const tt = (this.wallNowMs() - Kt.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, tt), Kt.seekStartedWallMs = null
          }
        })), qt.addEventListener("loadeddata", (() => {
          this.slots.get(tt.sequence) === Kt && this.failed.delete(tt.sequence)
        })), qt.addEventListener("error", (() => {
          this.slots.get(tt.sequence) === Kt && (console.error(`Replay video segment ${tt.sequence} failed to load.`, qt.error), this.markFailed(tt))
        })), this.watchFrames(Kt), this.element.appendChild(qt), this.slots.set(tt.sequence, Kt), Kt
      }
      loadParts(tt, jt) {
        this.blobs.load(tt.segment.sequence, jt, tt.abort.signal).then((jt => {
          if (this.slots.get(tt.segment.sequence) === tt) return null === jt ? (console.error(`Replay video segment ${tt.segment.sequence} has no playable parts.`), void this.markFailed(tt.segment)) : void this.playBlob(tt, jt)
        }), (jt => {
          this.slots.get(tt.segment.sequence) === tt && (console.error(`Replay video segment ${tt.segment.sequence} failed to load.`, jt), this.markFailed(tt.segment))
        }))
      }
      playBlob(tt, jt) {
        tt.objectUrl = URL.createObjectURL(jt), tt.video.src = tt.objectUrl
      }
      markFailed(tt) {
        this.failed.add(tt.sequence), this.onLoadFailed()
      }
      showStill(tt) {
        const jt = null !== tt && tt.url !== this.failedStillUrl ? tt : null;
        null !== jt && this.stillImage.getAttribute("src") !== jt.url && (this.stillImage.src = jt.url);
        const bt = null !== jt && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        bt !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", bt), this.stillShown = bt)
      }
      show(tt) {
        var jt;
        this.shown !== tt && (null === (jt = this.shown) || void 0 === jt || jt.video.classList.remove("brv-video-shown"), null === tt || void 0 === tt || tt.video.classList.add("brv-video-shown"), this.shown = tt)
      }
      evictExcept(tt) {
        for (const [jt, bt] of this.slots) tt.includes(bt.segment) || (this.release(bt), this.slots.delete(jt))
      }
      release(tt) {
        this.shown === tt && (this.shown = null), tt.abort.abort(), tt.video.pause(), tt.video.removeAttribute("src"), tt.video.load(), tt.video.remove(), null !== tt.objectUrl && URL.revokeObjectURL(tt.objectUrl)
      }
      watchFrames(tt) {
        const {
          video: jt
        } = tt;
        if ("function" !== typeof jt.requestVideoFrameCallback) return;
        const bt = (dt, qt) => {
          if (!this.slots.has(tt.segment.sequence)) return;
          const Kt = jt.ownerDocument.defaultView,
            Wt = null === Kt ? 0 : Kt.performance.timeOrigin - performance.timeOrigin,
            Dt = bb(tt.segment, this.clock.timeAtWall(qt.expectedDisplayTime + Wt)),
            Qt = this.lastPresented,
            Ct = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== Qt && Qt.slot === tt && Ct && this.clock.playing && qt.mediaTime > Qt.mediaTimeS) {
            const tt = Math.abs(function(tt, jt, bt) {
              return bt < tt ? 1e3 * (bt - tt) : 1e3 * Math.max(0, bt - jt)
            }(Qt.mediaTimeS, qt.mediaTime, Qt.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += tt, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, tt), tt <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: tt,
            mediaTimeS: qt.mediaTime,
            clockMediaTimeS: Dt
          }, jt.requestVideoFrameCallback(bt)
        };
        jt.requestVideoFrameCallback(bt)
      }
    }
    const Wb = 1 / 30,
      Db = ["#noa-canvas", "#noa-container"];
    class ab {
      constructor(tt, jt) {
        var bt, dt, qt, Kt, Wt, Dt, Qt, Ct;
        let Jt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.BJ = () => {
          this.frame = requestAnimationFrame(this.BJ);
          const tt = performance.now();
          this.applySkips();
          const jt = this.clock.timeMs();
          this.annotations.update(jt, this.clock.speed), this.videoLayer.update(jt), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(jt)) : this.domLayer.update(jt, this.clock.playing, tt);
          const bt = this.getState();
          (null === this.lastState || function(tt, jt) {
            return Object.keys(tt).some((bt => "positionMs" === bt ? Math.floor(tt.positionMs / 1e3) !== Math.floor(jt.positionMs / 1e3) : tt[bt] !== jt[bt]))
          }(bt, this.lastState)) && this.emitState(bt)
        };
        const Vt = () => performance.now();
        this.lowFps = null !== (bt = Jt.lowFps) && void 0 !== bt ? bt : 25;
        const pt = new ut(jt.domEvents);
        this.timeline = new Gt(jt.windows.length > 0 ? jt.windows : [ht(jt, pt)]), this.chapters = [...jt.chapters].sort(((tt, jt) => tt.startMs - jt.startMs)), this.annotations = new Wj(jt, pt, this.timeline, {
          inactivityThresholdMs: null !== (dt = Jt.inactivityThresholdMs) && void 0 !== dt ? dt : 1e4,
          loadTelemetryChunk: null !== (qt = Jt.loadTelemetryChunk) && void 0 !== qt ? qt : null,
          telemetryUrls: null !== (Kt = Jt.telemetryUrls) && void 0 !== Kt ? Kt : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new At(null !== (Wt = Jt.refreshUrls) && void 0 !== Wt ? Wt : null, (tt => {
          this.videoLayer.replaceSegments(xt(tt.videoSegments), tt.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(tt.telemetryChunks)
        })), this.clock = new Zt(this.timeline.startMs, Vt), this.stage = new Fj(tt, (() => {
          var tt;
          null === (tt = this.domLayer) || void 0 === tt || tt.invalidateCanvasRect()
        })), this.videoLayer = new Kb(xt(jt.videoSegments), jt.still, this.clock, Wb, Vt, null !== (Dt = Jt.segmentUrls) && void 0 !== Dt ? Dt : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = Xj.create(this.stage.element, jt.domEvents, jt.recordedPointer, pt, null !== (Qt = Jt.canvasSelectors) && void 0 !== Qt ? Qt : Db, null !== (Ct = Jt.resourceHosts) && void 0 !== Ct ? Ct : [], this.videoLayer, (tt => {
          this.stage.setViewport(tt)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.BJ()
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
      subscribe(tt) {
        return this.listeners.add(tt), tt(this.getState()), () => {
          this.listeners.delete(tt)
        }
      }
      getState() {
        const tt = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(tt),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(tt),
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
      seekToPosition(tt) {
        this.seekToTime(this.timeline.toTime(tt))
      }
      seekBy(tt) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + tt)
      }
      stepFrame(tt) {
        this.clock.pause(), this.seekBy(tt * Wb * 1e3)
      }
      setSpeed(tt) {
        var jt;
        this.clock.setSpeed(tt), null === (jt = this.domLayer) || void 0 === jt || jt.setSpeed(tt), this.emit()
      }
      setSkipInactive(tt) {
        this.skipInactive = tt, this.emit()
      }
      goToChapter(tt) {
        const jt = this.clock.timeMs(),
          bt = 1 === tt ? this.chapters.find((tt => tt.startMs > jt + 500)) : this.chapters.findLast((tt => tt.startMs < jt - 2e3));
        void 0 !== bt && this.seekToTime(bt.startMs)
      }
      destroy() {
        var tt;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (tt = this.domLayer) || void 0 === tt || tt.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(tt) {
        return this.annotations.isHiddenAt(tt) ? "tabHidden" : this.videoLayer.failedAt(tt) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(tt) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var tt;
        if (!this.clock.playing) return;
        const jt = this.clock.timeMs(),
          bt = this.timeline.nextPlayableTime(jt);
        if (null === bt) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const dt = this.skipInactive ? this.annotations.inactiveRanges.find((tt => bt >= tt.startMs && bt < tt.endMs - 500)) : void 0,
          qt = null !== (tt = null === dt || void 0 === dt ? void 0 : dt.endMs) && void 0 !== tt ? tt : bt;
        qt !== jt && this.seekToTime(qt)
      }
      seekToTime(tt) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, tt))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var tt;
        null === (tt = this.domLayer) || void 0 === tt || tt.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(tt) {
        this.lastState = tt;
        for (const jt of this.listeners) jt(tt)
      }
    }
    const Qb = 2500,
      Cb = 5;

    function Jb(tt) {
      let {
        label: jt,
        ED: bt,
        wide: dt = !1
      } = tt;
      return (0, ot.jsx)("span", {
        className: `brv-key${bt?" brv-key-held":""}${dt?" brv-key-wide":""}`,
        children: jt
      })
    }
    const Vb = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function pb(tt) {
      const [jt, bt] = (0, dt.useState)({
        bits: 0,
        presses: []
      });
      return (0, dt.useEffect)((() => {
        let jt = 0,
          dt = "";
        const qt = () => {
          jt = requestAnimationFrame(qt);
          const Kt = tt.timeline.toTime(tt.getPositionMs()),
            {
              actions: Wt,
              keys: Dt
            } = tt.input,
            pt = function(tt, jt) {
              const bt = Ct(tt, jt);
              return bt < 0 ? 0 : tt[bt].bits
            }(Wt, Kt),
            It = function(tt, jt, bt, dt) {
              const qt = Math.floor(jt / bt) * bt,
                Kt = new Map;
              for (let Wt = Ct(tt, qt + bt); Wt >= 0 && tt[Wt].atMs >= qt; Wt--) {
                const jt = tt[Wt];
                if (!jt.down || !jt.inPlay || jt.atMs === qt + bt) continue;
                const dt = {
                    code: jt.code,
                    unbound: Qt(jt)
                  },
                  Dt = Jt(dt),
                  Ct = Kt.get(Dt);
                void 0 === Ct ? Kt.set(Dt, {
                  key: dt,
                  presses: 1
                }) : Ct.presses++
              }
              return [...Kt].sort(((tt, jt) => Vt([tt[0], tt[1].presses], [jt[0], jt[1].presses]))).slice(0, dt).map((tt => {
                let [, {
                  key: jt
                }] = tt;
                return jt
              }))
            }(Dt, Kt, Qb, Cb),
            Tt = `${pt};${It.map((tt=>Jt(tt))).join(",")}`;
          Tt !== dt && (dt = Tt, bt({
            bits: pt,
            presses: It
          }))
        };
        return qt(), () => {
          cancelAnimationFrame(jt)
        }
      }), [tt]), jt
    }

    function Ib(tt) {
      let {
        controller: jt,
        labels: bt
      } = tt;
      const {
        bits: dt,
        presses: qt
      } = pb(jt), Kt = tt => function(tt, jt) {
        return 0 !== (tt & 1 << Wt.indexOf(jt))
      }(dt, tt);
      return (0, ot.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, ot.jsx)("div", {
          className: "brv-input-slot",
          children: qt.map((tt => {
            const jt = It(tt.code);
            return (0, ot.jsx)("span", {
              className: tt.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: tt.unbound ? bt.unboundKey(jt) : jt
            }, Jt(tt))
          }))
        }), (0, ot.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, ot.jsxs)("div", {
            className: "brv-keys",
            children: [(0, ot.jsx)("div", {
              className: "brv-keys-row",
              children: (0, ot.jsx)(Jb, {
                label: "W",
                ED: Kt("forward")
              })
            }), (0, ot.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, ot.jsx)(Jb, {
                label: "A",
                ED: Kt("left")
              }), (0, ot.jsx)(Jb, {
                label: "S",
                ED: Kt("backward")
              }), (0, ot.jsx)(Jb, {
                label: "D",
                ED: Kt("right")
              })]
            }), (0, ot.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, ot.jsx)(Jb, {
                label: "Shift",
                ED: Kt("sprint")
              }), (0, ot.jsx)(Jb, {
                label: "Ctrl",
                ED: Kt("crouch")
              }), (0, ot.jsx)(Jb, {
                label: "Space",
                ED: Kt("jump"),
                wide: !0
              })]
            })]
          }), (0, ot.jsx)("div", {
            className: "brv-mouse",
            children: Vb.map((tt => {
              let {
                action: jt,
                className: bt
              } = tt;
              return (0, ot.jsx)("span", {
                className: `${bt}${Kt(jt)?" brv-key-held":""}`
              }, jt)
            }))
          })]
        })]
      })
    }
    const Tb = {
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
      fps: tt => `${tt} FPS`,
      keys: "Keys",
      unboundKey: tt => `${tt} does nothing here`,
      unboundKeys: tt => `${tt} did nothing`
    };

    function nb(tt) {
      let {
        path: jt
      } = tt;
      return (0, ot.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, ot.jsx)("path", {
          d: jt
        })
      })
    }
    const ob = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function rb(tt) {
      let {
        label: jt,
        onClick: bt,
        children: dt
      } = tt;
      return (0, ot.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: jt,
        "aria-label": jt,
        onClick: bt,
        children: dt
      })
    }

    function ib(tt) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === tt ? document.exitFullscreen() : tt.requestFullscreen()).catch((tt => {
        console.warn("Couldn't toggle fullscreen.", tt)
      }))
    }

    function Rb(tt) {
      let {
        data: jt,
        className: bt,
        autoPlay: qt = !1,
        options: Kt,
        labels: Wt = Tb,
        onController: Dt
      } = tt;
      const Qt = (0, dt.useRef)(null),
        Ct = (0, dt.useRef)(null),
        Jt = (0, dt.useRef)(Kt);
      Jt.current = Kt;
      const Vt = (0, dt.useRef)(qt);
      Vt.current = qt;
      const pt = (0, dt.useRef)(Dt);
      pt.current = Dt;
      const [It, Tt] = (0, dt.useState)(null), [nt, rt] = (0, dt.useState)(null), [Rt, zt] = (0, dt.useState)(!0), lt = () => {
        zt((tt => !tt))
      };
      (0, dt.useEffect)((() => {
        var tt;
        ! function(tt) {
          if (null !== tt.getElementById(Pj)) return;
          const jt = tt.createElement("style");
          jt.id = Pj, jt.textContent = gj, tt.head.appendChild(jt)
        }(document);
        const bt = new ab(Qt.current, jt, Jt.current),
          dt = bt.subscribe(rt);
        return Tt(bt), null === (tt = pt.current) || void 0 === tt || tt.call(pt, bt), Vt.current && bt.play(), Ct.current.focus({
          preventScroll: !0
        }), () => {
          var tt;
          dt(), bt.destroy(), null === (tt = pt.current) || void 0 === tt || tt.call(pt, null)
        }
      }), [jt]);
      const Yt = null !== It && It.input.inputRecorded,
        Nt = null === It || null === nt ? void 0 : It.chapters.findLast((tt => It.timeline.toPosition(tt.startMs) <= nt.positionMs));
      return (0, ot.jsxs)("div", {
        ref: Ct,
        className: void 0 === bt ? "brv-player" : `brv-player ${bt}`,
        tabIndex: 0,
        onKeyDown: tt => {
          if (tt.target instanceof HTMLSelectElement) return;
          if (" " === tt.key && tt.target !== tt.currentTarget && tt.target instanceof HTMLButtonElement) return;
          const jt = function(tt) {
            let {
              key: jt,
              shiftKey: bt,
              ctrlKey: dt,
              metaKey: qt,
              altKey: Kt
            } = tt;
            if (dt || qt || Kt) return null;
            const Wt = Number(jt) - 1;
            if (/^[1-9]$/.test(jt) && Wt < mt.length) return {
              type: "setSpeed",
              speed: mt[Wt]
            };
            switch (jt.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: bt ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: bt ? 1e3 : 5e3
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
                  type: "chapter", direction: bt ? -1 : 1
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
          }(tt);
          null !== jt && null !== It && null !== nt && (tt.preventDefault(), function(tt, jt, bt, dt) {
            switch (jt.type) {
              case "togglePlay":
                tt.togglePlay();
                break;
              case "seekBy":
                tt.seekBy(jt.deltaMs);
                break;
              case "stepFrame":
                tt.stepFrame(jt.direction);
                break;
              case "setSpeed":
                tt.setSpeed(jt.speed);
                break;
              case "chapter":
                tt.goToChapter(jt.direction);
                break;
              case "toggleSkipInactive":
                tt.setSkipInactive(!bt.skipInactive);
                break;
              case "toggleFullscreen":
                ib(dt.root);
                break;
              case "toggleKeys":
                dt.toggleKeys()
            }
          }(It, jt, nt, {
            root: tt.currentTarget,
            toggleKeys: lt
          }))
        },
        children: [(0, ot.jsxs)("div", {
          ref: Qt,
          className: "brv-viewport",
          onClick: () => {
            null === It || void 0 === It || It.togglePlay()
          },
          children: [null !== nt && null !== nt.notice && (0, ot.jsx)("div", {
            className: "brv-overlay",
            children: Wt[nt.notice]
          }), null !== It && Rt && Yt && (0, ot.jsx)(Ib, {
            controller: It,
            labels: Wt
          })]
        }), null !== It && null !== nt && (0, ot.jsxs)(ot.Fragment, {
          children: [(0, ot.jsx)(Bt, {
            controller: It,
            frames: It.frames,
            input: It.input,
            markers: It.markers,
            inactiveRanges: It.inactiveRanges,
            videoGaps: It.videoGaps,
            labels: Wt
          }), It.chapters.length > 1 && (0, ot.jsx)("div", {
            className: "brv-chapters",
            children: It.chapters.map((tt => (0, ot.jsxs)("button", {
              type: "button",
              className: tt === Nt ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                It.seekToPosition(It.timeline.toPosition(tt.startMs))
              },
              children: [tt.label, " \xb7 ", it(tt.endMs - tt.startMs)]
            }, tt.startMs)))
          }), (0, ot.jsxs)("div", {
            className: "brv-controls",
            children: [(0, ot.jsx)(rb, {
              label: nt.playing ? Wt.pause : Wt.play,
              onClick: () => {
                It.togglePlay()
              },
              children: (0, ot.jsx)(nb, {
                path: nt.playing ? ob.pause : ob.play
              })
            }), (0, ot.jsxs)("span", {
              className: "brv-time",
              children: [it(nt.positionMs), " / ", it(nt.durationMs)]
            }), (0, ot.jsx)("select", {
              className: "brv-speed",
              value: nt.speed,
              title: `${Wt.speed} (1-${mt.length})`,
              "aria-label": Wt.speed,
              onChange: tt => {
                It.setSpeed(Number(tt.target.value))
              },
              children: mt.map((tt => (0, ot.jsxs)("option", {
                value: tt,
                children: [tt, "x"]
              }, tt)))
            }), (0, ot.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": nt.skipInactive,
              title: `${Wt.skipInactive} (S)`,
              onClick: () => {
                It.setSkipInactive(!nt.skipInactive)
              },
              children: [(0, ot.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), Wt.skipInactive]
            }), Yt && (0, ot.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": Rt,
              title: `${Wt.keys} (I)`,
              onClick: lt,
              children: [(0, ot.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), Wt.keys]
            }), document.fullscreenEnabled && (0, ot.jsx)(rb, {
              label: Wt.fullscreen,
              onClick: () => {
                ib(Ct.current)
              },
              children: (0, ot.jsx)(nb, {
                path: ob.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var zb = bt(5995);
    const lb = ["bloxd.io", window.location.hostname];

    function Bb(tt) {
      let {
        gameAnalyticsId: jt,
        recordingId: bt,
        userContext: qt,
        autoPlay: Kt
      } = tt;
      const {
        t: Wt
      } = (0, Nt.J)(), [Dt, Qt] = (0, dt.useState)({
        status: "loading"
      }), [Ct, Jt] = (0, dt.useState)(0), Vt = (0, dt.useMemo)((() => function(tt) {
        return {
          play: tt("studio:replayPlay"),
          pause: tt("studio:replayPause"),
          speed: tt("studio:replaySpeed"),
          skipInactive: tt("studio:replaySkipIdle"),
          fullscreen: tt("studio:replayFullscreen"),
          tabHidden: tt("studio:replayTabHidden"),
          videoFailed: tt("studio:replayVideoFailed"),
          nothingToShow: tt("studio:replayNothingToShow"),
          videoGap: tt("studio:replayVideoGap"),
          error: tt("general:error"),
          graphicsCrash: tt("studio:replayMarkerGraphicsCrash"),
          death: tt("studio:replayMarkerDeath"),
          fps: jt => tt("studio:replayFps", {
            fps: jt
          }),
          keys: tt("studio:replayKeys"),
          unboundKey: jt => tt("studio:replayUnboundKey", {
            key: jt
          }),
          unboundKeys: jt => tt("studio:replayUnboundKeys", {
            keys: jt
          })
        }
      }(Wt)), [Wt]), pt = (0, dt.useMemo)((() => ({
        resourceHosts: lb,
        loadTelemetryChunk: Ht.x,
        refreshUrls: async () => (0, Ht.n)(await zb.c.getReplay(qt, jt, bt)),
        segmentUrls: {
          load: async tt => (await zb.c.getReplaySegmentUrls(qt, jt, bt, tt, [])).videoSegments,
          maxSequences: st.e
        },
        telemetryUrls: {
          load: async tt => (await zb.c.getReplaySegmentUrls(qt, jt, bt, [], tt)).telemetrySegments,
          maxSequences: st.k
        }
      })), [jt, bt]);
      return (0, dt.useEffect)((() => {
        let tt = !1;
        return Qt({
          status: "loading"
        }), (0, Ht.A)({
          getReplay: () => zb.c.getReplay(qt, jt, bt),
          loadDomEvents: Ht.u,
          onPreparing: () => {
            Qt({
              status: "preparing"
            })
          },
          wait: tt => new Promise((jt => {
            setTimeout(jt, tt)
          })),
          isCancelled: () => tt
        }).then((jt => {
          if (!tt && null !== jt) {
            const tt = (0, Ht.q)(jt.replay, jt.domEvents, (tt => Wt("studio:replayVisit", {
              number: tt
            })));
            Qt({
              status: "loaded",
              value: tt
            })
          }
        })).catch((jt => {
          console.error("Failed to load studio replay", jt), tt || Qt({
            status: "error",
            message: (0, Ht.i)(jt, Wt("studio:replayLoadFailed"))
          })
        })), () => {
          tt = !0
        }
      }), [jt, bt, Ct]), "loading" === Dt.status ? (0, ot.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, ot.jsx)(Ot.b, {})
      }) : "preparing" === Dt.status ? (0, ot.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, ot.jsx)(Ot.b, {}), Wt("studio:replayPreparing")]
      }) : "error" === Dt.status ? (0, ot.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [Dt.message, (0, ot.jsx)(St.P, {
          onClick: () => {
            Jt((tt => tt + 1))
          },
          children: Wt("general:tryAgain")
        })]
      }) : (0, ot.jsx)(Rb, {
        className: "StudioReplayPlayer",
        data: Dt.value,
        labels: Vt,
        options: pt,
        autoPlay: Kt || Ct > 0
      })
    }

    function Yb(tt) {
      let {
        onPlay: jt
      } = tt;
      const {
        t: bt
      } = (0, Nt.J)();
      return (0, ot.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": bt("general:play"),
        onClick: jt,
        children: (0, ot.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, ot.jsx)(Mt.d, {
            name: "play"
          })
        })
      })
    }
    const Nb = Ht.Q.replay,
      vb = Ht.Q.filters,
      Ob = Ht.Q.endedAt,
      Sb = {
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
      Mb = {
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

    function Hb(tt) {
      let {
        item: jt,
        selected: bt,
        onSelect: dt
      } = tt;
      const {
        t: qt
      } = (0, Nt.J)(), Wt = (0, Ht.m)(jt);
      return (0, ot.jsxs)("button", {
        type: "button",
        className: Kt()("StudioReplayListItem", {
          StudioReplayListItemSelected: bt
        }),
        onClick: dt,
        children: [(0, ot.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, ot.jsx)("span", {
            children: (0, Ht.g)(jt.startedAtMs)
          }), (0, ot.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: it(jt.inGameDurationMs)
          })]
        }), Wt.length > 0 && (0, ot.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: Wt.map((tt => (0, ot.jsx)("span", {
            className: Kt()("StudioReplayTag", `StudioReplayTag-${tt}`),
            children: qt(Mb[tt])
          }, tt)))
        })]
      })
    }

    function cb(tt) {
      let {
        gameAnalyticsId: jt,
        userContext: bt,
        availability: dt
      } = tt;
      const {
        t: qt
      } = (0, Nt.J)();
      return "on" === dt ? (0, ot.jsx)(sb, {
        gameAnalyticsId: jt,
        userContext: bt
      }) : "failed" === dt ? (0, ot.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, ot.jsx)(Mt.d, {
          name: "face-dizzy"
        }), qt("studio:replaysStartFailed"), (0, ot.jsx)(St.P, {
          onClick: () => {
            Yt.e.startNow()
          },
          children: qt("general:tryAgain")
        })]
      }) : (0, ot.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, ot.jsx)(Ot.b, {})
      })
    }

    function sb(tt) {
      var jt, bt;
      let {
        gameAnalyticsId: qt,
        userContext: Wt
      } = tt;
      const {
        t: Dt
      } = (0, Nt.J)(), Qt = function(tt, jt) {
        const {
          t: bt
        } = (0, Nt.J)(), [qt, Kt] = (0, dt.useState)({
          status: "loading"
        });
        return (0, dt.useEffect)((() => {
          let dt = !1;
          return Kt({
            status: "loading"
          }), zb.c.listReplays(jt, tt).then((tt => {
            dt || Kt({
              status: "loaded",
              value: tt
            })
          })).catch((tt => {
            console.error("Failed to list studio replays", tt), dt || Kt({
              status: "error",
              message: (0, Ht.i)(tt, bt("studio:replaysLoadFailed"))
            })
          })), () => {
            dt = !0
          }
        }), [tt]), qt
      }(qt, Wt), [Ct, Jt] = (0, vt.l)(), Vt = (0, Ht.J)(Ct.get(vb)), pt = (0, Ht.F)(Ct.get(Ob)), It = Ct.get(Nb), Tt = "loaded" === Qt.status ? (0, Ht.b)(Qt.value.recordings, Vt, pt) : [], nt = "loaded" === Qt.status ? (0, Ht.U)(Qt.value.recordings, Tt, It) : [], rt = null !== (jt = null !== It && void 0 !== It ? It : null === (bt = nt[0]) || void 0 === bt ? void 0 : bt.recordingId) && void 0 !== jt ? jt : null, [it, Rt] = (0, dt.useState)(It), [zt, lt] = (0, dt.useState)(!1), Bt = (0, dt.useRef)(null), Yt = (0, dt.useRef)(null !== It), st = (0, dt.useRef)(null);

      function mt(tt) {
        tt === it && tt === rt || (st.current = null, Yt.current = !0, lt(!0), Rt(tt), Jt((jt => {
          (0, vt.g)(jt, Nb, tt)
        }), {
          push: !0
        }))
      }

      function et(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        rt !== it && (st.current = rt), Jt((bt => {
          (0, vt.g)(bt, Nb, rt), (0, vt.g)(bt, vb, (0, Ht.f)(tt)), jt && (0, vt.g)(bt, Ob, null)
        }))
      }
      if ((0, dt.useEffect)((() => {
          null !== It && It !== st.current && Rt(It)
        }), [It]), (0, dt.useEffect)((() => {
          Yt.current && null !== Bt.current && (Yt.current = !1, Bt.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [it, Qt.status]), "loading" === Qt.status) return (0, ot.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, ot.jsx)(Ot.b, {})
      });
      if ("error" === Qt.status) return (0, ot.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, ot.jsx)(Mt.d, {
          name: "face-dizzy"
        }), Qt.message]
      });
      const {
        recordings: Ut,
        dailyQuota: Gt
      } = Qt.value;
      if (0 === Ut.length) return (0, ot.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, ot.jsx)(Mt.d, {
          name: "video"
        }), Dt(0 === Gt ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const xt = Ht.M.filter((tt => Ut.some((jt => (0, Ht.D)(jt, tt))))),
        ht = rt !== it;
      return (0, ot.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, ot.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== pt && (0, ot.jsxs)(St.P, {
            active: !0,
            onClick: () => {
              et(Vt, !0)
            },
            children: [Dt("studio:replaysFilterEndedAt", {
              minutes: (0, ct.x)(pt.minute, pt.orLonger ? pt.minute : 1 / 0)
            }), (0, ot.jsx)(Mt.d, {
              name: "xmark"
            })]
          }), xt.map((tt => (0, ot.jsx)(St.P, {
            active: Vt.includes(tt),
            onClick: () => {
              ! function(tt) {
                et(Vt.includes(tt) ? Vt.filter((jt => jt !== tt)) : [...Vt, tt])
              }(tt)
            },
            children: Dt(Sb[tt])
          }, tt))), Gt > 0 && (0, ot.jsx)("span", {
            className: "StudioReplaysQuota",
            children: Dt("studio:replaysQuota", {
              count: Gt
            })
          })]
        }), (0, ot.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, ot.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === Tt.length && (0, ot.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [Dt("studio:replaysNoMatch"), (0, ot.jsx)(St.P, {
                onClick: () => {
                  et([], !0)
                },
                children: Dt("studio:replaysClearFilters")
              })]
            }), nt.map((tt => (0, ot.jsx)(Hb, {
              item: tt,
              selected: tt.recordingId === rt,
              onSelect: () => {
                mt(tt.recordingId)
              }
            }, tt.recordingId)))]
          }), null !== rt && (0, ot.jsxs)("div", {
            ref: Bt,
            className: Kt()("StudioReplayViewer", {
              StudioReplayViewerWaiting: ht
            }),
            children: [!ht && (0, ot.jsx)(Bb, {
              gameAnalyticsId: qt,
              recordingId: rt,
              userContext: Wt,
              autoPlay: zt
            }, rt), ht && (0, ot.jsx)(Yb, {
              onPlay: () => {
                mt(rt)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);