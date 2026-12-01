export const id = 307;
export const ids = [307];
export const modules = {
  43236: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      default: () => MO
    });
    var rx = Ox(64),
      Kx = Ox(1271),
      hx = Ox.n(Kx);
    const cx = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      Jx = 3e3;

    function tx(xx) {
      return xx.down && xx.inPlay && !xx.bound
    }

    function Sx(xx, Hx) {
      let Ox = 0,
        rx = xx.length;
      for (; Ox < rx;) {
        const Kx = Ox + rx >> 1;
        xx[Kx].atMs <= Hx ? Ox = Kx + 1 : rx = Kx
      }
      return Ox - 1
    }

    function Dx(xx) {
      let {
        code: Hx,
        unbound: Ox
      } = xx;
      return `${Hx}:${Ox}`
    }

    function ox(xx, Hx) {
      return Hx[1] - xx[1] || (xx[0] < Hx[0] ? -1 : 1)
    }
    const ix = {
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

    function Xx(xx) {
      var Hx;
      const Ox = ix[xx];
      if (void 0 !== Ox) return Ox;
      const rx = null !== (Hx = /^(?:Key|Digit)(.)$/.exec(xx)) && void 0 !== Hx ? Hx : /^Numpad(.+)$/.exec(xx);
      return null !== rx ? xx.startsWith("Numpad") ? `Num ${rx[1]}` : rx[1] : xx
    }
    const Ix = 250,
      jx = 60;
    var Nx = Ox(1484);
    const Ax = 6;

    function fx(xx) {
      const Hx = Math.max(0, Math.floor(xx / 1e3)),
        Ox = Math.floor(Hx / 3600),
        rx = Math.floor(Hx % 3600 / 60),
        Kx = String(Hx % 60).padStart(2, "0");
      return Ox > 0 ? `${Ox}:${String(rx).padStart(2,"0")}:${Kx}` : `${rx}:${Kx}`
    }

    function Tx(xx, Hx) {
      return getComputedStyle(xx).getPropertyValue(Hx).trim()
    }

    function ax(xx, Hx) {
      switch (xx.kind) {
        case "note":
          return xx.label;
        case "hidden":
          return Hx.tabHidden;
        default:
          return Hx[xx.kind]
      }
    }

    function Px(xx) {
      let {
        draw: Hx,
        className: Ox
      } = xx;
      const Kx = (0, rx.useRef)(null);
      return (0, rx.useEffect)((() => {
        const xx = Kx.current,
          Ox = xx.getContext("2d");
        if (null === Hx || null === Ox) return;
        const {
          clientWidth: rx,
          clientHeight: hx
        } = xx, cx = window.devicePixelRatio;
        xx.width = Math.round(rx * cx), xx.height = Math.round(hx * cx), Ox.setTransform(cx, 0, 0, cx, 0, 0), Hx(Ox, rx, hx, xx)
      }), [Hx]), (0, Nx.jsx)("canvas", {
        ref: Kx,
        className: Ox
      })
    }

    function zx(xx) {
      let {
        controller: Hx,
        frames: Ox,
        input: Kx,
        markers: hx,
        inactiveRanges: cx,
        videoGaps: Sx,
        labels: Dx
      } = xx;
      const {
        timeline: ix
      } = Hx, zx = (0, rx.useRef)(null), [Wx, Yx] = (0, rx.useState)(0), [Fx, ux] = (0, rx.useState)(null), dx = (0, rx.useRef)(null), Gx = Math.max(1, ix.durationMs);
      ! function(xx, Hx, Ox) {
        (0, rx.useEffect)((() => {
          let rx = 0,
            Kx = NaN;
          const hx = () => {
            var cx;
            rx = requestAnimationFrame(hx);
            const Jx = (null !== (cx = Hx.current) && void 0 !== cx ? cx : xx.getPositionMs()) / Math.max(1, xx.timeline.durationMs) * 100;
            Jx !== Kx && (Kx = Jx, Ox.current.style.setProperty("--brv-position", `${Jx}%`))
          };
          return hx(), () => {
            cancelAnimationFrame(rx)
          }
        }), [xx])
      }(Hx, dx, zx), (0, rx.useEffect)((() => {
        const xx = zx.current,
          Hx = new ResizeObserver((() => {
            Yx(xx.clientWidth)
          }));
        return Hx.observe(xx), () => {
          Hx.disconnect()
        }
      }), []);
      const bx = (0, rx.useMemo)((() => 0 === Wx ? null : function(xx, Hx, Ox) {
          const rx = Math.max(1, Math.min(Ox, Math.floor(Hx.durationMs / Ix))),
            Kx = Hx.durationMs / rx,
            hx = new Array(rx).fill(0);
          for (const cx of xx) Hx.contains(cx.atMs) && hx[Math.min(rx - 1, Math.floor(Hx.toPosition(cx.atMs) / Kx))]++;
          return {
            bucketMs: Kx,
            fps: hx.map((xx => 0 === xx ? null : 1e3 * xx / Kx))
          }
        }(Ox, ix, Math.round(Wx))), [Ox, ix, Wx]),
        Mx = Hx.lowFps,
        Qx = (0, rx.useMemo)((() => null === bx ? null : (xx, Hx, Ox, rx) => {
          ! function(xx, Hx, Ox, rx, Kx, hx) {
            xx.clearRect(0, 0, Ox, rx);
            const cx = Ox / Hx.fps.length;
            Hx.fps.forEach(((Hx, Ox) => {
              if (null === Hx) return;
              const Jx = Math.max(1, Math.min(Hx, jx) / jx * rx);
              xx.fillStyle = Hx < Kx ? hx.lowFps : hx.fps, xx.fillRect(Ox * cx, rx - Jx, Math.max(1, cx), Jx)
            }))
          }(xx, bx, Hx, Ox, Mx, {
            fps: Tx(rx, "--brv-fps"),
            lowFps: Tx(rx, "--brv-low-fps")
          })
        }), [bx, Mx]),
        mx = (0, rx.useMemo)((() => {
          if (0 === Wx || !Kx.inputRecorded) return null;
          const xx = function(xx, Hx, Ox) {
            const rx = Math.max(1, Hx.durationMs) / Ox,
              Kx = new Array(Ox).fill(0),
              hx = new Array(Ox).fill(0);
            for (const cx of xx) {
              if (!cx.down || !Hx.contains(cx.atMs)) continue;
              const xx = Math.min(Ox - 1, Math.floor(Hx.toPosition(cx.atMs) / rx));
              Kx[xx]++, tx(cx) && hx[xx]++
            }
            return {
              presses: Kx,
              unbound: hx
            }
          }(Kx.keys, ix, Math.max(1, Math.round(Wx)));
          return (Hx, Ox, rx, Kx) => {
            ! function(xx, Hx, Ox, rx, Kx) {
              xx.clearRect(0, 0, Ox, rx);
              const hx = Ox / Hx.presses.length;
              Hx.presses.forEach(((Ox, cx) => {
                if (0 === Ox) return;
                const Jx = Hx.unbound[cx] > 0;
                xx.globalAlpha = Jx ? 1 : Math.min(1, .35 + .15 * Ox), xx.fillStyle = Jx ? Kx.unbound : Kx.presses, xx.fillRect(cx * hx, 0, Math.max(Jx ? 2 : 1, hx), rx)
              })), xx.globalAlpha = 1
            }(Hx, xx, Ox, rx, {
              presses: Tx(Kx, "--brv-key-press"),
              unbound: Tx(Kx, "--brv-key-unbound")
            })
          }
        }), [Kx, ix, Wx]),
        sx = (0, rx.useMemo)((() => function(xx) {
          const Hx = [];
          for (const rx of xx) {
            var Ox;
            if (!tx(rx)) continue;
            let xx = Hx.at(-1);
            (void 0 === xx || rx.atMs - xx.endMs > Jx) && (xx = {
              startMs: rx.atMs,
              endMs: rx.atMs,
              counts: new Map
            }, Hx.push(xx)), xx.endMs = rx.atMs, xx.counts.set(rx.code, (null !== (Ox = xx.counts.get(rx.code)) && void 0 !== Ox ? Ox : 0) + 1)
          }
          return Hx.map((xx => {
            let {
              startMs: Hx,
              endMs: Ox,
              counts: rx
            } = xx;
            return {
              startMs: Hx,
              endMs: Ox,
              keys: [...rx].sort(ox)
            }
          }))
        }(Kx.keys.filter((xx => ix.contains(xx.atMs))))), [Kx.keys, ix]),
        nx = xx => ix.toPosition(xx) / Gx * 100,
        lx = xx => nx(xx) / 100 * Wx,
        ex = xx => {
          const Hx = zx.current.getBoundingClientRect();
          return {
            px: xx - Hx.left,
            positionMs: Math.max(0, Math.min(Hx.width, xx - Hx.left)) / Hx.width * Gx
          }
        },
        px = null === Fx || 0 === Wx ? null : {
          px: Fx,
          positionMs: Math.max(0, Math.min(Wx, Fx)) / Wx * Gx
        },
        Ex = null === px || null === bx ? null : function(xx, Hx) {
          const Ox = Math.max(0, Math.min(xx.fps.length - 1, Math.floor(Hx / xx.bucketMs))),
            rx = xx.fps[Ox];
          return null === rx ? null : Math.round(rx)
        }(bx, px.positionMs),
        Rx = null !== px && Sx.some((xx => px.px >= lx(xx.startMs) && px.px < lx(xx.endMs))),
        Ux = null === px ? void 0 : hx.find((xx => {
          var Hx;
          return px.px >= lx(xx.atMs) - Ax && px.px <= lx(null !== (Hx = xx.endMs) && void 0 !== Hx ? Hx : xx.atMs) + Ax
        })),
        qx = null === px ? void 0 : sx.find((xx => px.px >= lx(xx.startMs) - Ax && px.px <= lx(xx.endMs) + Ax));
      return (0, Nx.jsxs)("div", {
        ref: zx,
        className: Kx.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: xx => {
          xx.currentTarget.setPointerCapture(xx.pointerId);
          const Hx = ex(xx.clientX);
          ux(Hx.px), dx.current = Hx.positionMs
        },
        onPointerMove: xx => {
          const Hx = ex(xx.clientX);
          ux(Hx.px), null !== dx.current && (dx.current = Hx.positionMs)
        },
        onPointerUp: xx => {
          null !== dx.current && (Hx.seekToPosition(ex(xx.clientX).positionMs), dx.current = null)
        },
        onPointerCancel: () => {
          dx.current = null, ux(null)
        },
        onPointerLeave: () => {
          ux(null)
        },
        children: [(0, Nx.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, Nx.jsx)(Px, {
            draw: Qx,
            className: "brv-seekbar-canvas"
          }), cx.map((xx => {
            const Hx = nx(xx.startMs);
            return (0, Nx.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${Hx}%`,
                width: nx(xx.endMs) - Hx + "%"
              }
            }, xx.startMs)
          })), Sx.map((xx => {
            const Hx = nx(xx.startMs);
            return (0, Nx.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${Hx}%`,
                width: nx(xx.endMs) - Hx + "%"
              }
            }, xx.startMs)
          })), (0, Nx.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== px && (0, Nx.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: px.px
            }
          })]
        }), Kx.inputRecorded && (0, Nx.jsx)(Px, {
          draw: mx,
          className: "brv-seekbar-input"
        }), (0, Nx.jsx)("div", {
          className: "brv-seekbar-markers",
          children: hx.map(((xx, Hx) => {
            var Ox;
            const rx = nx(xx.atMs),
              Kx = void 0 !== xx.endMs;
            return (0, Nx.jsx)("div", {
              className: `brv-marker brv-marker-${xx.kind}${Kx?" brv-marker-range":""}`,
              style: {
                left: `${rx}%`,
                width: Kx ? nx(null !== (Ox = xx.endMs) && void 0 !== Ox ? Ox : xx.atMs) - rx + "%" : void 0
              }
            }, Hx)
          }))
        }), (0, Nx.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== px && (0, Nx.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: px.px
          },
          children: [fx(px.positionMs), null !== Ex && ` \xb7 ${Dx.fps(Ex)}`, void 0 !== Ux && ` \xb7 ${ax(Ux,Dx)}`, Rx && ` \xb7 ${Dx.videoGap}`, void 0 !== qx && ` \xb7 ${Dx.unboundKeys((Lx=qx.keys,Lx.map((xx=>{let[Hx,Ox]=xx;return Ox>1?`${Xx(Hx)} \xd7${Ox}`:Xx(Hx)})).join(", ")))}`]
        })]
      });
      var Lx
    }
    var Wx = Ox(5775),
      Yx = Ox(1360),
      Fx = Ox(5656),
      ux = Ox(1636),
      dx = Ox(1778),
      Gx = Ox(1641),
      bx = Ox(7818),
      Mx = Ox(6288),
      Qx = Ox(6279);
    const mx = [.5, 1, 2, 4, 8, 16];
    var sx = Ox(43245);

    function nx(xx) {
      const Hx = xx.filter((xx => xx.endMs > xx.startMs)).sort(((xx, Hx) => xx.startMs - Hx.startMs)),
        Ox = [];
      for (const rx of Hx) {
        const xx = Ox.at(-1);
        void 0 !== xx && rx.startMs <= xx.endMs ? xx.endMs = Math.max(xx.endMs, rx.endMs) : Ox.push({
          ...rx
        })
      }
      return Ox
    }
    class lx {
      constructor(xx) {
        this.bN = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.bN = nx(xx), this.positionStarts = [];
        let Hx = 0;
        for (const Ox of this.bN) this.positionStarts.push(Hx), Hx += Ox.endMs - Ox.startMs;
        this.durationMs = Hx
      }
      get startMs() {
        var xx, Hx;
        return null !== (xx = null === (Hx = this.bN[0]) || void 0 === Hx ? void 0 : Hx.startMs) && void 0 !== xx ? xx : 0
      }
      get endMs() {
        var xx, Hx;
        return null !== (xx = null === (Hx = this.bN.at(-1)) || void 0 === Hx ? void 0 : Hx.endMs) && void 0 !== xx ? xx : 0
      }
      toPosition(xx) {
        for (let Hx = 0; Hx < this.bN.length; Hx++) {
          const Ox = this.bN[Hx];
          if (xx < Ox.endMs) return this.positionStarts[Hx] + Math.max(0, xx - Ox.startMs)
        }
        return this.durationMs
      }
      toTime(xx) {
        const Hx = Math.max(0, Math.min(this.durationMs, xx));
        for (let Ox = this.bN.length - 1; Ox >= 0; Ox--)
          if (Hx >= this.positionStarts[Ox]) return this.bN[Ox].startMs + (Hx - this.positionStarts[Ox]);
        return this.startMs
      }
      contains(xx) {
        return this.bN.some((Hx => xx >= Hx.startMs && xx < Hx.endMs))
      }
      nextPlayableTime(xx) {
        for (const Hx of this.bN) {
          if (xx < Hx.startMs) return Hx.startMs;
          if (xx < Hx.endMs) return xx
        }
        return null
      }
    }

    function ex(xx) {
      return [...xx].sort(((xx, Hx) => xx.startMs - Hx.startMs))
    }

    function px(xx, Hx) {
      let Ox = 1 / 0,
        rx = -1 / 0;
      const Kx = xx => {
        Ox = Math.min(Ox, xx), rx = Math.max(rx, xx)
      };
      for (const hx of [...xx.videoSegments, ...xx.telemetryChunks]) Kx(hx.startMs), Kx(hx.endMs);
      for (const hx of xx.domEvents) Kx(Hx.toEpoch(hx.timestamp));
      return Ox < rx ? {
        startMs: Ox,
        endMs: rx
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class Ex {
      constructor(xx, Hx) {
        this.wallNowMs = Hx, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = xx, this.anchorWallMs = Hx()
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
      timeAtWall(xx) {
        return this.playingState ? this.anchorTimeMs + (xx - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(xx) {
        this.anchorTimeMs = xx, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(xx) {
        this.reanchor(), this.speedState = xx
      }
      reanchor() {
        const xx = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(xx), this.anchorWallMs = xx
      }
    }
    const Rx = "bloxd-clock";
    class Ux {
      constructor(xx) {
        this.samples = void 0, this.samples = [];
        for (const Ox of xx) {
          var Hx;
          const xx = Ox.data;
          Ox.type === sx.b.Custom && (null === xx || void 0 === xx ? void 0 : xx.tag) === Rx && "number" === typeof(null === (Hx = xx.payload) || void 0 === Hx ? void 0 : Hx.epochMs) && this.samples.push({
            domMs: Ox.timestamp,
            offsetMs: xx.payload.epochMs - Ox.timestamp
          })
        }
        this.samples.sort(((xx, Hx) => xx.domMs - Hx.domMs))
      }
      toEpoch(xx) {
        return xx + this.offsetAtDom(xx)
      }
      toDom(xx) {
        return xx - this.offsetAtDom(xx)
      }
      offsetAtDom(xx) {
        var Hx, Ox;
        let rx = 0,
          Kx = this.samples.length - 1;
        for (; rx < Kx;) {
          const Hx = Math.ceil((rx + Kx) / 2);
          this.samples[Hx].domMs <= xx ? rx = Hx : Kx = Hx - 1
        }
        return null !== (Hx = null === (Ox = this.samples[rx]) || void 0 === Ox ? void 0 : Ox.offsetMs) && void 0 !== Hx ? Hx : 0
      }
    }
    const qx = new Set([sx.f.MouseMove, sx.f.MouseInteraction, sx.f.Scroll, sx.f.Input, sx.f.TouchMove, sx.f.Drag]),
      Lx = "bloxd-active",
      Vx = "player_death",
      wx = "error",
      Bx = {
        $exception: "error",
        [wx]: "error",
        death: "death",
        [Vx]: "death"
      };

    function Zx(xx, Hx, Ox) {
      return function(xx, Hx) {
        const Ox = [];
        for (const rx of xx) {
          let xx = rx.startMs;
          for (const Kx of Hx) Kx.endMs <= xx || Kx.startMs >= rx.endMs || (Kx.startMs > xx && Ox.push({
            startMs: xx,
            endMs: Kx.startMs
          }), xx = Math.max(xx, Kx.endMs));
          xx < rx.endMs && Ox.push({
            startMs: xx,
            endMs: rx.endMs
          })
        }
        return Ox
      }(function(xx) {
        const Hx = [];
        for (const Ox of xx) {
          const xx = Hx.at(-1);
          void 0 !== xx && Ox.atMs - xx.endMs <= 5e3 ? xx.endMs = Ox.atMs : Hx.push({
            startMs: Ox.atMs,
            endMs: Ox.atMs
          })
        }
        return Hx
      }(xx), nx([...Hx, ...Ox])).filter((xx => xx.endMs - xx.startMs >= 1e3))
    }

    function gx(xx) {
      var Hx, Ox, rx;
      return xx.type === sx.b.IncrementalSnapshot ? qx.has(null !== (Ox = null === (rx = xx.data) || void 0 === rx ? void 0 : rx.source) && void 0 !== Ox ? Ox : -1) : xx.type === sx.b.Custom && (null === (Hx = xx.data) || void 0 === Hx ? void 0 : Hx.tag) === Lx
    }

    function Cx(xx, Hx) {
      const Ox = [];
      for (const cx of xx)
        if (cx.type === sx.b.Custom) {
          var rx;
          const xx = null === (rx = cx.data) || void 0 === rx ? void 0 : rx.tag,
            Kx = void 0 === xx ? void 0 : Bx[xx];
          void 0 !== Kx && Ox.push({
            kind: Kx,
            atMs: Hx.toEpoch(cx.timestamp)
          })
        } else if (cx.type === sx.b.Plugin) {
        var Kx, hx;
        const xx = cx.data;
        "rrweb/console@1" !== (null === xx || void 0 === xx ? void 0 : xx.plugin) || "error" !== (null === (Kx = xx.payload) || void 0 === Kx ? void 0 : Kx.level) && "assert" !== (null === (hx = xx.payload) || void 0 === hx ? void 0 : hx.level) || Ox.push({
          kind: "error",
          atMs: Hx.toEpoch(cx.timestamp)
        })
      }
      return Ox
    }
    const kx = 3e6;
    class yx {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kx;
        this.fetchUrls = xx, this.onUrls = Hx, this.wallNowMs = Ox, this.refreshableAfterMs = rx, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = Ox()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const xx = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        xx > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), xx) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(xx) {
        this.inFlight = !0;
        const Hx = this.wallNowMs();
        this.lastRefreshWallMs = Hx;
        let Ox = !1;
        xx().then((xx => {
          this.destroyed || (this.urlsFetchedAtWallMs = Hx, this.onUrls(xx))
        })).catch((xx => {
          console.error("Failed to refresh the replay's URLs.", xx), Ox = !0
        })).finally((() => {
          this.inFlight = !1, Ox && this.request()
        }))
      }
    }
    class vx {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kx;
        this.source = xx, this.description = Hx, this.wallNowMs = Ox, this.refreshableAfterMs = rx, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(xx) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const Hx = this.wallNowMs();
        for (const Ox of xx) this.entries.set(Ox.sequence, {
          urls: Ox,
          fetchedAtWallMs: Hx
        })
      }
      get(xx) {
        const Hx = this.getFresh(xx);
        return null !== Hx ? Hx : null === this.source || this.unavailable.has(xx) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(xx) {
        return null === this.getFresh(xx) && !this.unavailable.has(xx)
      }
      request(xx) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const Hx = xx.filter((xx => this.needs(xx)));
        Hx.length > 0 && this.fetch(this.source, Hx.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(xx) {
        const Hx = this.entries.get(xx);
        return void 0 === Hx ? null : null === this.source || this.wallNowMs() - Hx.fetchedAtWallMs < this.refreshableAfterMs ? Hx.urls : null
      }
      fetch(xx, Hx) {
        this.inFlight = !0;
        const Ox = this.wallNowMs();
        xx.load(Hx).then((xx => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const rx = new Set;
          for (const Hx of xx) this.entries.set(Hx.sequence, {
            urls: Hx,
            fetchedAtWallMs: Ox
          }), rx.add(Hx.sequence);
          for (const Ox of Hx) rx.has(Ox) || (console.warn(`Replay sequence ${Ox} has no ${this.description}.`), this.unavailable.add(Ox))
        })).catch((xx => {
          console.error(`Failed to fetch the replay's ${this.description}.`, xx), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class xH {
      constructor(xx, Hx, Ox, rx) {
        let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          cx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : kx;
        this.load = Hx, this.onLoaded = Ox, this.onFailed = rx, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = HH([]), this.hidden = [], this.destroyed = !1, this.chunks = [...xx].sort(((xx, Hx) => xx.startMs - Hx.startMs)).map((xx => ({
          chunk: xx,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new vx(Kx, "telemetry URLs", hx, cx), this.urls.reset(rH(xx))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((xx => "loaded" === xx.status)).length
      }
      update(xx, Hx, Ox) {
        if (null === this.load || this.destroyed) return;
        const rx = Hx.toPosition(xx),
          Kx = Hx.toTime(rx - 1e4),
          hx = Hx.toTime(rx + 6e4 * Math.max(1, Ox)),
          cx = Hx.toTime(rx + 12e4 * Math.max(1, Ox)),
          Jx = this.chunks.filter((xx => "idle" === xx.status && xx.chunk.endMs >= Kx && xx.chunk.startMs <= cx)).sort(((Hx, Ox) => KH(xx, Hx.chunk) - KH(xx, Ox.chunk)));
        this.urls.request(Jx.flatMap((xx => {
          var Hx;
          let {
            chunk: Ox
          } = xx;
          return null !== (Hx = Ox.sequence) && void 0 !== Hx ? Hx : []
        })));
        for (const tx of Jx) {
          if (this.loading >= 3) return;
          const xx = tx.chunk.startMs <= hx ? this.getUrl(tx.chunk) : null;
          null !== xx && this.startLoad(tx, xx, this.load)
        }
      }
      replaceUrls(xx) {
        this.urls.reset(rH(xx));
        for (const Hx of this.chunks) {
          const Ox = xx.find((xx => xx.startMs === Hx.chunk.startMs && xx.endMs === Hx.chunk.endMs));
          void 0 !== Ox && (Hx.chunk = Ox, "failed" === Hx.status && (Hx.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(xx) {
        var Hx;
        if (void 0 === xx.sequence) return null !== (Hx = xx.url) && void 0 !== Hx ? Hx : null;
        const Ox = this.urls.get(xx.sequence);
        return "string" === typeof Ox ? null : Ox.url
      }
      startLoad(xx, Hx, Ox) {
        xx.status = "loading", xx.attempts++, this.loading++, Ox(Hx).then((Hx => {
          this.destroyed || (xx.status = "loaded", xx.telemetry = Hx, this.merge(), this.onLoaded())
        })).catch((Hx => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${xx.chunk.startMs}-${xx.chunk.endMs}.`, Hx), xx.status = xx.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const xx = [];
        let Hx = !1;
        for (const rx of this.chunks) {
          const Ox = xx.at(-1);
          if (null === rx.telemetry) {
            Hx = !1;
            continue
          }
          const Kx = OH(rx.telemetry, rx.chunk);
          void 0 !== Ox && Hx && rx.chunk.startMs <= Ox.endMs + 1e3 ? (Ox.telemetry.push(Kx), Ox.endMs = rx.chunk.endMs) : (xx.push({
            telemetry: [Kx],
            endMs: rx.chunk.endMs
          }), Hx = !0)
        }
        const Ox = xx.map((xx => function(xx, Hx) {
          const Ox = xx.actions.at(-1);
          if (void 0 === Ox || 0 === Ox.bits) return xx;
          return {
            ...xx,
            actions: [...xx.actions, {
              atMs: Hx,
              bits: 0
            }]
          }
        }(HH(xx.telemetry), xx.endMs)));
        this.merged = HH(Ox), this.hidden = Ox.flatMap(((Hx, Ox) => function(xx, Hx) {
          const Ox = [];
          let rx = null;
          for (const {
              atMs: Kx,
              event: hx
            }
            of xx.events) "hidden" === hx && null === rx ? rx = Kx : "visible" === hx && null !== rx && (Ox.push({
            startMs: rx,
            endMs: Kx
          }), rx = null);
          return null !== rx && Ox.push({
            startMs: rx,
            endMs: Hx
          }), nx(Ox)
        }(Hx, xx[Ox].endMs)))
      }
    }

    function HH(xx) {
      return {
        inputRecorded: xx.some((xx => xx.keys.length > 0)),
        frames: xx.flatMap((xx => xx.frames)),
        states: xx.flatMap((xx => xx.states)),
        events: xx.flatMap((xx => xx.events)),
        actions: xx.flatMap((xx => xx.actions)),
        keys: xx.flatMap((xx => xx.keys))
      }
    }

    function OH(xx, Hx) {
      const {
        actions: Ox
      } = xx;
      return !xx.inputRecorded || Ox.length > 0 && Ox[0].atMs <= Hx.startMs + 1 ? xx : {
        ...xx,
        actions: [{
          atMs: Hx.startMs,
          bits: 0
        }, ...Ox]
      }
    }

    function rH(xx) {
      return xx.flatMap((xx => {
        let {
          sequence: Hx,
          url: Ox
        } = xx;
        return void 0 === Hx || void 0 === Ox ? [] : [{
          sequence: Hx,
          url: Ox
        }]
      }))
    }

    function KH(xx, Hx) {
      return xx < Hx.startMs ? Hx.startMs - xx : xx > Hx.endMs ? 2 * (xx - Hx.endMs) : 0
    }
    class hH {
      constructor(xx, Hx, Ox, rx) {
        this.data = xx, this.domClock = Hx, this.timeline = Ox, this.options = rx, this.telemetry = void 0, this.activityTimes = void 0, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.activityTimes = function(xx, Hx) {
          return xx.filter(gx).map((xx => Hx.toEpoch(xx.timestamp)))
        }(xx.domEvents, Hx), this.telemetry = new xH(xx.telemetryChunks, rx.loadTelemetryChunk, (() => {
          this.rebuild()
        }), rx.onTelemetryFailed, rx.telemetryUrls), this.rebuild()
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
      update(xx, Hx) {
        this.telemetry.update(xx, this.timeline, Hx)
      }
      replaceTelemetryUrls(xx) {
        this.telemetry.replaceUrls(xx)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(xx) {
        return this.telemetry.hiddenRanges.some(cH(xx))
      }
      isVideoGapAt(xx) {
        return this.videoGapRanges.some(cH(xx))
      }
      rebuild() {
        const xx = this.telemetry.telemetry,
          Hx = this.telemetry.hiddenRanges;
        this.videoGapRanges = Zx(xx.frames, this.data.videoSegments, Hx), this.inactiveRangeList = function(xx, Hx, Ox, rx) {
          const Kx = [...Hx];
          if (xx.length > 0) {
            const Hx = [Ox.startMs, ...xx, Ox.endMs];
            for (let xx = 1; xx < Hx.length; xx++) {
              const Ox = Hx[xx - 1],
                hx = Hx[xx] - 1e3;
              hx - Ox >= rx && Kx.push({
                startMs: Ox,
                endMs: hx
              })
            }
          }
          return nx(Kx).filter((xx => xx.endMs - xx.startMs >= rx))
        }(this.activityTimes, Hx, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(xx) {
          const {
            timeline: Hx
          } = xx;
          return [...Cx(xx.domEvents, xx.domClock), ...xx.telemetry.events.filter((xx => {
            let {
              event: Hx
            } = xx;
            return "contextLost" === Hx
          })).map((xx => {
            let {
              atMs: Hx
            } = xx;
            return {
              kind: "graphicsCrash",
              atMs: Hx
            }
          })), ...xx.hidden.map((xx => ({
            kind: "hidden",
            atMs: xx.startMs,
            endMs: xx.endMs
          }))), ...xx.extraMarkers].filter((xx => xx.atMs >= Hx.startMs && xx.atMs <= Hx.endMs && (Hx.contains(xx.atMs) || Hx.contains(xx.atMs - 1)))).sort(((xx, Hx) => xx.atMs - Hx.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: xx,
          extraMarkers: this.data.markers,
          hidden: Hx,
          timeline: this.timeline
        })
      }
    }

    function cH(xx) {
      return Hx => xx >= Hx.startMs && xx < Hx.endMs
    }
    class JH {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (xx, Hx, Ox) => {
            let {
              replayer: rx
            } = Ox;
            this.record(xx), Hx && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(rx)
            })))
          }
        }
      }
      settle(xx) {
        const Hx = xx.iframe.contentDocument;
        if (null === Hx || void 0 === Hx || !Hx.documentElement.classList.contains("rrweb-paused")) return;
        const Ox = xx.getMetaData().startTime + xx.getCurrentTime();
        ! function(xx, Hx, Ox, rx) {
          for (const Kx of xx) {
            const xx = Kx.effect,
              hx = Ox.get(Hx.getId(xx.target)),
              cx = void 0 === hx ? 1 / 0 : rx - hx,
              Jx = Math.min(Math.max(cx, Number(Kx.currentTime)), Number(xx.getComputedTiming().endTime));
            Number.isFinite(Jx) && (Kx.currentTime = Jx)
          }
        }(Hx.getAnimations(), xx.getMirror(), this.addedAt, Ox)
      }
      record(xx) {
        if (xx.type === sx.b.FullSnapshot) this.addedAt.clear();
        else if (xx.type === sx.b.IncrementalSnapshot && xx.data.source === sx.f.Mutation) {
          for (const {
              id: Hx
            }
            of xx.data.removes) this.addedAt.delete(Hx);
          for (const {
              node: Hx
            }
            of xx.data.adds) this.addedAt.set(Hx.id, xx.timestamp)
        }
      }
    }
    const tH = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      SH = new Set(["srcset", "imagesrcset"]),
      DH = new Set(["to", "from", "by", "values"]),
      oH = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      iH = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      XH = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      IH = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      jH = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      NH = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      AH = /^data:image\/(?!svg)/i,
      fH = "about:invalid";

    function TH(xx, Hx) {
      let {
        hosts: Ox
      } = Hx, rx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Kx = xx.trim();
      if (/[\\\u0000-\u001f]/.test(Kx)) return !1;
      if (!NH.test(Kx)) return !0;
      let hx;
      try {
        hx = new URL(Kx.startsWith("//") ? `https:${Kx}` : Kx)
      } catch {
        return !1
      }
      return "data:" === hx.protocol ? rx ? "text/css" !== Kx.slice(5).split(/[,;]/)[0].trim().toLowerCase() : AH.test(Kx) : "blob:" === hx.protocol || ("http:" === hx.protocol || "https:" === hx.protocol) && Ox.some((xx => hx.hostname === xx || hx.hostname.endsWith(`.${xx}`)))
    }

    function aH(xx, Hx) {
      return xx.replace(iH, (function(xx) {
        for (var Ox = arguments.length, rx = new Array(Ox > 1 ? Ox - 1 : 0), Kx = 1; Kx < Ox; Kx++) rx[Kx - 1] = arguments[Kx];
        if (TH(rx.slice(0, 7).find((xx => "string" === typeof xx)), Hx, !0)) return xx;
        const hx = xx.slice(0, 4).toLowerCase();
        return "url(" === hx ? `url("${fH}")` : "@imp" === hx ? `@import "${fH}"` : `"${fH}"`
      }))
    }

    function PH(xx) {
      return jH.test(xx.replace(iH, '""'))
    }

    function zH(xx) {
      let Hx = "between";
      for (let Ox = 0; Ox < xx.length; Ox++) {
        const rx = xx[Ox];
        if ("/" === rx && "*" === xx[Ox + 1]) {
          if (Ox = xx.indexOf("*/", Ox + 2), -1 === Ox) return "open";
          Ox++, Hx = "between"
        } else if ('"' === rx || "'" === rx) {
          for (Ox++; Ox < xx.length && xx[Ox] !== rx && !/[\n\r\f]/.test(xx[Ox]); Ox++) "\\" === xx[Ox] && Ox++;
          if (Ox >= xx.length) return "open";
          Hx = "token"
        } else "\\" === rx ? (Ox++, Hx = "token") : ";" === rx || "{" === rx || "}" === rx ? Hx = "between" : /\s/.test(rx) || (Hx = "token")
      }
      return Hx
    }

    function WH(xx, Hx) {
      const Ox = aH(xx, Hx);
      if (PH(Ox) || "open" === zH(Ox)) return "";
      if (!Ox.includes("\\")) return Ox;
      const rx = function(xx) {
        return xx.replace(IH, ((xx, Hx, Ox) => void 0 !== Hx ? String.fromCodePoint(Math.min(parseInt(Hx, 16), 1114111)) : null !== Ox && void 0 !== Ox ? Ox : ""))
      }(Ox);
      return aH(rx, Hx) !== rx || PH(rx) ? "" : Ox
    }

    function YH(xx, Hx) {
      const Ox = XH.test(xx) ? WH(xx, Hx) : xx;
      return Ox.split("/* rr_split */").every((xx => "between" === zH(xx))) ? Ox : ""
    }

    function FH(xx, Hx, Ox) {
      if ("string" === typeof Hx) {
        const rx = xx.toLowerCase();
        if (oH.has(rx)) return null;
        if (SH.has(rx)) return function(xx, Hx) {
          return xx.split(",").every((xx => {
            const Ox = xx.trim().split(/\s+/)[0];
            return void 0 === Ox || "" === Ox || TH(Ox, Hx)
          }))
        }(Hx, Ox) ? Hx : null;
        if (DH.has(rx)) {
          return Hx.split(";").every((xx => TH(xx, Ox))) ? FH("", Hx, Ox) : null
        }
        return tH.has(rx) ? TH(Hx, Ox) ? Hx : null : "_csstext" === rx ? YH(Hx, Ox) : XH.test(Hx) ? WH(Hx, Ox) : Hx
      }
      if (Array.isArray(Hx)) return Hx.map((xx => FH("", xx, Ox)));
      if (null !== Hx && "object" === typeof Hx) {
        const rx = "style" === xx.toLowerCase(),
          Kx = {};
        for (const [xx, cx] of Object.entries(Hx)) Kx[xx] = FH(rx ? "" : xx, cx, Ox);
        const {
          id: hx
        } = Kx;
        if ("number" === typeof hx && Ox.styleTextIds.has(hx))
          for (const xx of ["textContent", "value"]) {
            const Hx = Kx[xx];
            "string" === typeof Hx && (Kx[xx] = YH(Hx, Ox))
          }
        return Kx
      }
      return Hx
    }

    function uH(xx, Hx) {
      const Ox = (xx, rx) => {
        if (null === xx || "object" !== typeof xx) return;
        const Kx = xx;
        if (Hx(Kx, rx), Array.isArray(Kx.childNodes))
          for (const Hx of Kx.childNodes) Ox(Hx, Kx.id)
      };
      for (const rx of xx) {
        const xx = rx.data;
        if (rx.type === sx.b.FullSnapshot) Ox(null === xx || void 0 === xx ? void 0 : xx.node, null);
        else if (rx.type === sx.b.IncrementalSnapshot && Array.isArray(null === xx || void 0 === xx ? void 0 : xx.adds))
          for (const Hx of xx.adds) Ox(null === Hx || void 0 === Hx ? void 0 : Hx.node, null === Hx || void 0 === Hx ? void 0 : Hx.parentId)
      }
    }

    function dH(xx) {
      const Hx = new Set,
        Ox = [];
      uH(xx, ((xx, rx) => {
        let {
          id: Kx,
          tagName: hx
        } = xx;
        "number" === typeof Kx && ("string" === typeof hx && "style" === hx.toLowerCase() && Hx.add(Kx), Ox.push({
          id: Kx,
          parentId: rx
        }))
      }));
      const rx = new Set;
      for (const {
          id: Kx,
          parentId: hx
        }
        of Ox) "number" === typeof hx && Hx.has(hx) && rx.add(Kx);
      return rx
    }
    const GH = {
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
      bH = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      MH = "(min-width: 0px)",
      QH = "(not (min-width: 0px))",
      mH = /@media\b[^{;]*/gi,
      sH = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      nH = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function lH(xx, Hx) {
      return xx.replace(mH, (xx => xx.replace(sH, ((xx, Ox, rx) => {
        const Kx = Ox.toLowerCase(),
          hx = GH[Hx][Kx];
        if (void 0 === rx) return "none" === hx ? QH : MH;
        const cx = rx.toLowerCase();
        return bH[Kx].includes(cx) ? cx === hx ? MH : QH : xx
      }))))
    }

    function eH(xx) {
      const Hx = xx.attributes,
        Ox = null === Hx || void 0 === Hx ? void 0 : Hx.rel,
        rx = null === Hx || void 0 === Hx ? void 0 : Hx.href;
      return "link" === xx.tagName && "string" === typeof Ox && Ox.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof rx ? rx : null
    }

    function pH(xx) {
      const Hx = new Map;
      uH(xx, (xx => {
        const Ox = eH(xx);
        null !== Ox && Hx.set(xx.id, Ox)
      }));
      const Ox = new Map;
      for (const Kx of xx) {
        const xx = Kx.data;
        if (Kx.type === sx.b.IncrementalSnapshot && (null === xx || void 0 === xx ? void 0 : xx.source) === sx.f.Mutation)
          for (const Kx of null !== (rx = xx.attributes) && void 0 !== rx ? rx : []) {
            var rx;
            const xx = Kx.attributes._cssText,
              hx = Hx.get(Kx.id);
            "string" !== typeof xx || void 0 === hx || Ox.has(hx) || Ox.set(hx, xx)
          }
      }
      return Ox
    }

    function EH(xx, Hx, Ox) {
      var rx;
      if ("string" === typeof xx) return null !== Ox.pointer && nH.has(Hx) ? lH(xx, Ox.pointer) : xx;
      if (Array.isArray(xx)) {
        let Hx = !1;
        const rx = xx.map((xx => {
          const rx = EH(xx, "", Ox);
          return Hx ||= rx !== xx, rx
        }));
        return Hx ? rx : xx
      }
      if (null === xx || "object" !== typeof xx) return xx;
      const Kx = function(xx, Hx) {
        const Ox = xx.attributes,
          rx = eH(xx),
          Kx = null !== rx && void 0 === (null === Ox || void 0 === Ox ? void 0 : Ox._cssText) ? Hx.sheets.get(rx) : void 0;
        return void 0 === Kx ? xx : {
          ...xx,
          attributes: {
            ...Ox,
            _cssText: Kx
          }
        }
      }(xx, Ox);
      let hx = null;
      for (const [Jx, tx] of Object.entries(Kx)) {
        const xx = EH(tx, Jx, Ox);
        xx !== tx && (hx ??= {
          ...Kx
        }, hx[Jx] = xx)
      }
      const {
        id: cx
      } = Kx;
      if (null !== Ox.pointer && "number" === typeof cx && Ox.styleTextIds.has(cx))
        for (const Jx of ["textContent", "value"]) {
          const xx = Kx[Jx],
            Hx = "string" === typeof xx ? lH(xx, Ox.pointer) : xx;
          Hx !== xx && (hx ??= {
            ...Kx
          }, hx[Jx] = Hx)
        }
      return null !== (rx = hx) && void 0 !== rx ? rx : Kx
    }
    const RH = "brv-styles",
      UH = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      qH = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${UH.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class LH {
      static create(xx, Hx, Ox, rx, Kx, hx, cx, Jx) {
        if (!Hx.some((xx => xx.type === sx.b.FullSnapshot))) return null;
        const tx = function(xx, Hx) {
          const Ox = {
            sheets: pH(xx),
            styleTextIds: dH(xx),
            pointer: Hx
          };
          return xx.map((xx => {
            if (xx.type !== sx.b.FullSnapshot && xx.type !== sx.b.IncrementalSnapshot) return xx;
            const Hx = EH(xx.data, "data", Ox);
            return Hx === xx.data ? xx : {
              ...xx,
              data: Hx
            }
          }))
        }(function(xx, Hx) {
          const Ox = {
            hosts: Hx,
            styleTextIds: dH(xx)
          };
          return xx.map((xx => xx.type === sx.b.Meta ? xx : {
            ...xx,
            data: FH("data", xx.data, Ox)
          }))
        }(Hx, hx), Ox);
        return new LH(xx, tx, rx, Kx, cx, Jx)
      }
      constructor(xx, Hx, Ox, rx, Kx, hx) {
        var cx, Jx, tx, Sx;
        this.domClock = Ox, this.canvasSelectors = rx, this.videoLayer = Kx, this.replayer = void 0, this.pausedAnimations = new JH, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (cx = null === (Jx = Hx[0]) || void 0 === Jx ? void 0 : Jx.timestamp) && void 0 !== cx ? cx : 0, this.lastDomMs = null !== (tx = null === (Sx = Hx.at(-1)) || void 0 === Sx ? void 0 : Sx.timestamp) && void 0 !== tx ? tx : 0, this.replayer = new sx.h(Hx, {
          root: xx,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: UH
        }), this.replayer.on("resize", (xx => {
          const {
            width: Hx,
            height: Ox
          } = xx;
          hx({
            width: Hx,
            height: Ox
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(xx, Hx) {
        const Ox = this.domOffsetAt(xx);
        Hx ? this.replayer.play(Ox) : this.replayer.pause(Ox), this.lastDomCheckMs = performance.now()
      }
      update(xx, Hx, Ox) {
        Ox - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = Ox, this.placeVideoOverCanvas()), Hx && Ox - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = Ox, this.checkDrift(xx))
      }
      setSpeed(xx) {
        this.replayer.setConfig({
          speed: xx
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(xx) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(xx)) - this.firstDomMs)
      }
      checkDrift(xx) {
        const Hx = this.domOffsetAt(xx);
        Hx >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - Hx) > 400 && this.replayer.play(Hx)
      }
      placeVideoOverCanvas() {
        const xx = this.replayer.iframe.contentDocument,
          Hx = null === xx ? null : function(xx, Hx) {
            for (const Ox of Hx) {
              const Hx = xx.querySelector(Ox);
              if (null !== Hx) return Hx
            }
            return null
          }(xx, this.canvasSelectors),
          Ox = this.videoLayer.element;
        null !== Hx ? (Ox.previousSibling !== Hx && Hx.after(Ox), Ox.style.display = "", Ox.style.left = `${Hx.offsetLeft}px`, Ox.style.top = `${Hx.offsetTop}px`, Ox.style.width = `${Hx.offsetWidth}px`, Ox.style.height = `${Hx.offsetHeight}px`) : Ox.style.display = "none"
      }
    }
    const VH = {
      width: 1280,
      height: 720
    };
    class wH {
      constructor(xx, Hx) {
        this.root = xx, this.onViewportChanged = Hx, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", xx.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(xx)
      }
      setViewport(xx) {
        var Hx;
        null === xx || xx.width <= 0 || xx.height <= 0 || xx.width === (null === (Hx = this.viewport) || void 0 === Hx ? void 0 : Hx.width) && xx.height === this.viewport.height || (this.viewport = xx, this.element.style.width = `${xx.width}px`, this.element.style.height = `${xx.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var xx;
        const Hx = null !== (xx = this.viewport) && void 0 !== xx ? xx : VH,
          Ox = this.root.getBoundingClientRect(),
          rx = Math.min(Ox.width / Hx.width, Ox.height / Hx.height),
          Kx = (Ox.width - Hx.width * rx) / 2,
          hx = (Ox.height - Hx.height * rx) / 2;
        this.element.style.transform = `translate(${Kx}px, ${hx}px) scale(${rx})`
      }
    }
    class BH {
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kx;
        this.urls = void 0, this.urls = new vx(xx, "video URLs", Hx, Ox)
      }
      reset(xx) {
        this.urls.reset(xx.flatMap((xx => {
          var Hx;
          return null !== (Hx = function(xx) {
            return "url" in xx ? null === xx.url ? null : {
              sequence: xx.sequence,
              url: xx.url
            } : void 0 === xx.partUrls ? null : {
              sequence: xx.sequence,
              partUrls: xx.partUrls
            }
          }(xx)) && void 0 !== Hx ? Hx : []
        })))
      }
      get(xx) {
        return this.urls.get(xx)
      }
      update(xx, Hx, Ox) {
        this.urls.request(function(xx, Hx, Ox, rx) {
          return xx.filter((xx => xx.endMs > Hx && xx.startMs < Hx + Ox && rx(xx.sequence))).map((xx => xx.sequence))
        }(xx, Hx, 12e4 * Math.max(1, Ox), (xx => this.urls.needs(xx))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function ZH(xx, Hx, Ox) {
      const rx = [];
      let Kx = xx.length,
        hx = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, xx.length)
      }, (() => (async () => {
        for (; hx < Kx;) {
          const Jx = hx++;
          try {
            rx[Jx] = await Hx(xx[Jx], Ox)
          } catch (cx) {
            if (Ox.aborted) throw cx;
            console.warn(`Replay video part ${Jx} failed to load; playing the parts before it.`, cx), Kx = Math.min(Kx, Jx)
          }
        }
      })()))), rx.slice(0, Kx)
    }

    function gH(xx) {
      const Hx = [];
      let Ox = 0;
      for (const Dx of xx) Hx.push(Ox), Ox += Dx.byteLength;
      let rx = 0;
      const Kx = Ox => {
          for (; Hx[rx] > Ox;) rx--;
          for (; rx + 1 < Hx.length && Hx[rx + 1] <= Ox;) rx++;
          return xx[rx][Ox - Hx[rx]]
        },
        hx = xx => Kx(xx) * 2 ** 24 + 65536 * Kx(xx + 1) + 256 * Kx(xx + 2) + Kx(xx + 3);
      let cx = 0,
        Jx = !1,
        tx = !1,
        Sx = 0;
      for (; cx + 8 <= Ox;) {
        const xx = String.fromCharCode(Kx(cx + 4), Kx(cx + 5), Kx(cx + 6), Kx(cx + 7));
        let Hx = hx(cx);
        if (1 === Hx) {
          if (cx + 16 > Ox) break;
          Hx = hx(cx + 8) * 2 ** 32 + hx(cx + 12)
        } else 0 === Hx && (Hx = Ox - cx);
        if (Hx < 8 || cx + Hx > Ox) break;
        cx += Hx, "moov" === xx ? Jx = !0 : "moof" === xx ? tx = !0 : "mdat" === xx && tx ? (tx = !1, Sx = cx) : !tx && Sx > 0 && (Sx = cx)
      }
      return Jx && Sx > 0 ? Sx : null
    }
    async function CH(xx, Hx) {
      const Ox = await fetch(xx, {
        signal: Hx
      });
      if (!Ox.ok) throw new Error(`HTTP ${Ox.status}`);
      return Ox.arrayBuffer()
    }
    class kH {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : CH,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = xx, this.ji = Hx, this.blobs = new Map
      }
      get(xx, Hx) {
        const Ox = yH(xx, Hx),
          rx = this.blobs.get(Ox);
        return void 0 === rx ? null : (this.remember(Ox, rx), rx)
      }
      async load(xx, Hx, Ox) {
        const rx = await ZH(Hx, this.fetchPart, Ox),
          Kx = function(xx) {
            const Hx = xx.map((xx => new Uint8Array(xx))),
              Ox = gH(Hx);
            return null === Ox ? null : new Blob(function(xx, Hx) {
              const Ox = [];
              let rx = Hx;
              for (const Kx of xx) {
                if (rx <= 0) break;
                Ox.push(Kx.byteLength <= rx ? Kx : Kx.subarray(0, rx)), rx -= Kx.byteLength
              }
              return Ox
            }(Hx, Ox), {
              type: "video/mp4"
            })
          }(rx);
        return null !== Kx && rx.length === Hx.length && this.remember(yH(xx, Hx.length), Kx), Kx
      }
      remember(xx, Hx) {
        this.blobs.delete(xx), this.blobs.set(xx, Hx), this.blobs.size > this.ji && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function yH(xx, Hx) {
      return `${xx}/${Hx}`
    }

    function vH(xx) {
      const Hx = function(xx) {
        return xx.map(((Hx, Ox) => {
          const rx = xx[Ox + 1];
          return void 0 === rx ? Hx.endMs : Math.min(Hx.endMs, rx.startMs)
        }))
      }(xx);
      return xx.map(((xx, Ox) => ({
        ...xx,
        endMs: Hx[Ox]
      }))).filter((xx => xx.endMs > xx.startMs))
    }

    function xO(xx, Hx) {
      let Ox = 0,
        rx = xx.length - 1;
      for (; Ox <= rx;) {
        const Kx = Ox + rx >> 1,
          hx = xx[Kx];
        if (Hx < hx.startMs) rx = Kx - 1;
        else {
          if (!(Hx >= hx.endMs)) return hx;
          Ox = Kx + 1
        }
      }
      return null
    }

    function HO(xx, Hx) {
      return (Hx - xx.startMs) / 1e3
    }

    function OO(xx) {
      return Math.max(.4, .1 * xx)
    }

    function rO(xx) {
      return Math.max(.0625, Math.min(16, xx))
    }
    class KO {
      constructor(xx, Hx, Ox, rx, Kx, hx, cx) {
        this.still = Hx, this.clock = Ox, this.frameDurationS = rx, this.wallNowMs = Kx, this.onLoadFailed = cx, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new kH, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = vH(xx), this.segmentUrls = new BH(hx), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(xx) {
        var Hx, Ox;
        const rx = null !== (Hx = null !== (Ox = xO(this.segments, xx)) && void 0 !== Ox ? Ox : this.segments.find((Hx => Hx.startMs > xx))) && void 0 !== Hx ? Hx : this.segments.at(-1);
        return void 0 === rx ? null : {
          width: rx.width,
          height: rx.height
        }
      }
      failedAt(xx) {
        const Hx = xO(this.segments, xx);
        return null !== Hx && this.failed.has(Hx.sequence)
      }
      replaceSegments(xx, Hx) {
        for (const Ox of this.slots.values()) this.release(Ox);
        this.slots.clear(), this.failed.clear(), this.segments = vH(xx), this.segmentUrls.reset(this.segments), this.still = Hx
      }
      update(xx) {
        var Hx, Ox;
        this.segmentUrls.update(this.segments, xx, this.clock.speed);
        const rx = xO(this.segments, xx),
          Kx = function(xx, Hx) {
            const Ox = xx.find((xx => xx.startMs > Hx));
            return void 0 === Ox ? null : Ox.startMs - Hx <= ("parts" in Ox ? 15e3 : 8e3) ? Ox : null
          }(this.segments, xx);
        this.evictExcept([rx, Kx, null !== (Hx = null === (Ox = this.shown) || void 0 === Ox ? void 0 : Ox.segment) && void 0 !== Hx ? Hx : null]), null !== Kx && this.getSlot(Kx), this.showStill(null === rx ? function(xx, Hx, Ox) {
          if (null === Hx) return null;
          const rx = xx.at(-1);
          return void 0 === rx ? Ox >= Hx.atMs - 1e4 ? Hx : null : Ox >= rx.endMs && Math.abs(Hx.atMs - rx.endMs) <= 1e4 ? Hx : null
        }(this.segments, this.still, xx) : null);
        const hx = null === rx ? null : this.getSlot(rx);
        if (null !== hx) {
          this.sync(hx, HO(hx.segment, xx)), hx.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !hx.video.seeking && this.show(hx);
          for (const xx of this.slots.values()) xx === hx || xx.video.paused || xx.video.pause()
        } else {
          null === rx && this.show(null);
          for (const xx of this.slots.values()) xx.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: xx,
          sumAbsDriftMs: Hx,
          maxAbsDriftMs: Ox,
          withinOneFrame: rx,
          seeks: Kx
        } = this.stats;
        return {
          frames: xx,
          meanAbsDriftMs: 0 === xx ? 0 : Hx / xx,
          maxAbsDriftMs: Ox,
          withinOneFrame: 0 === xx ? 1 : rx / xx,
          seeks: Kx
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
        for (const xx of this.slots.values()) this.release(xx);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(xx, Hx) {
        const {
          video: Ox
        } = xx;
        if (Ox.seeking) return;
        const {
          playing: rx,
          speed: Kx
        } = this.clock, hx = rx && Kx < 16, cx = function(xx) {
          let {
            targetS: Hx,
            currentS: Ox,
            playing: rx,
            speed: Kx,
            frameDurationS: hx
          } = xx;
          const cx = Ox - Hx;
          if (!rx) return Math.abs(cx) > hx / 2 ? {
            kind: "seek",
            mediaTimeS: Hx
          } : {
            kind: "none"
          };
          if (Math.abs(cx) > OO(Kx)) return {
            kind: "seek",
            mediaTimeS: Hx
          };
          if (Math.abs(cx) < hx / 4) return {
            kind: "rate",
            playbackRate: rO(Kx)
          };
          const Jx = Kx - cx / .5;
          return {
            kind: "rate",
            playbackRate: rO(Math.max(.5 * Kx, Math.min(1.5 * Kx, Jx)))
          }
        }({
          targetS: Hx,
          currentS: Ox.currentTime,
          playing: hx,
          speed: Kx,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === cx.kind) {
          const Hx = this.seekLatencyS * Kx,
            Jx = rx ? hx ? Math.min(Hx, OO(Kx) / 2) : Hx : 0;
          xx.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, hx && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), Ox.currentTime = Math.max(0, cx.mediaTimeS + Jx)
        } else "rate" === cx.kind && Math.abs(Ox.playbackRate - cx.playbackRate) > .001 && (Ox.playbackRate = cx.playbackRate);
        hx && Ox.paused && Ox.currentTime < Ox.duration ? (Ox.playbackRate = rO(Kx), Ox.play().catch((xx => {
          console.warn("Replay video refused to play.", xx)
        }))) : hx || Ox.paused || Ox.pause()
      }
      getSlot(xx) {
        const Hx = this.slots.get(xx.sequence);
        if (void 0 !== Hx) return Hx;
        const Ox = "parts" in xx ? this.blobs.get(xx.sequence, xx.parts) : null,
          rx = null === Ox ? this.segmentUrls.get(xx.sequence) : null;
        if ("pending" === rx) return null;
        if ("failed" === rx) return this.failed.has(xx.sequence) || (console.error(`Replay video segment ${xx.sequence} has no URLs to load.`), this.markFailed(xx)), null;
        const Kx = document.createElement("video");
        Kx.className = "brv-video", Kx.muted = !0, Kx.playsInline = !0, Kx.preload = "auto", Kx.disablePictureInPicture = !0;
        const hx = {
          segment: xx,
          video: Kx,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== Ox ? this.playBlob(hx, Ox) : null !== rx && ("url" in rx ? Kx.src = rx.url : this.loadParts(hx, rx.partUrls)), Kx.addEventListener("seeked", (() => {
          if (null !== hx.seekStartedWallMs) {
            const xx = (this.wallNowMs() - hx.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, xx), hx.seekStartedWallMs = null
          }
        })), Kx.addEventListener("loadeddata", (() => {
          this.slots.get(xx.sequence) === hx && this.failed.delete(xx.sequence)
        })), Kx.addEventListener("error", (() => {
          this.slots.get(xx.sequence) === hx && (console.error(`Replay video segment ${xx.sequence} failed to load.`, Kx.error), this.markFailed(xx))
        })), this.watchFrames(hx), this.element.appendChild(Kx), this.slots.set(xx.sequence, hx), hx
      }
      loadParts(xx, Hx) {
        this.blobs.load(xx.segment.sequence, Hx, xx.abort.signal).then((Hx => {
          if (this.slots.get(xx.segment.sequence) === xx) return null === Hx ? (console.error(`Replay video segment ${xx.segment.sequence} has no playable parts.`), void this.markFailed(xx.segment)) : void this.playBlob(xx, Hx)
        }), (Hx => {
          this.slots.get(xx.segment.sequence) === xx && (console.error(`Replay video segment ${xx.segment.sequence} failed to load.`, Hx), this.markFailed(xx.segment))
        }))
      }
      playBlob(xx, Hx) {
        xx.objectUrl = URL.createObjectURL(Hx), xx.video.src = xx.objectUrl
      }
      markFailed(xx) {
        this.failed.add(xx.sequence), this.onLoadFailed()
      }
      showStill(xx) {
        const Hx = null !== xx && xx.url !== this.failedStillUrl ? xx : null;
        null !== Hx && this.stillImage.getAttribute("src") !== Hx.url && (this.stillImage.src = Hx.url);
        const Ox = null !== Hx && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        Ox !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", Ox), this.stillShown = Ox)
      }
      show(xx) {
        var Hx;
        this.shown !== xx && (null === (Hx = this.shown) || void 0 === Hx || Hx.video.classList.remove("brv-video-shown"), null === xx || void 0 === xx || xx.video.classList.add("brv-video-shown"), this.shown = xx)
      }
      evictExcept(xx) {
        for (const [Hx, Ox] of this.slots) xx.includes(Ox.segment) || (this.release(Ox), this.slots.delete(Hx))
      }
      release(xx) {
        this.shown === xx && (this.shown = null), xx.abort.abort(), xx.video.pause(), xx.video.removeAttribute("src"), xx.video.load(), xx.video.remove(), null !== xx.objectUrl && URL.revokeObjectURL(xx.objectUrl)
      }
      watchFrames(xx) {
        const {
          video: Hx
        } = xx;
        if ("function" !== typeof Hx.requestVideoFrameCallback) return;
        const Ox = (rx, Kx) => {
          if (!this.slots.has(xx.segment.sequence)) return;
          const hx = Hx.ownerDocument.defaultView,
            cx = null === hx ? 0 : hx.performance.timeOrigin - performance.timeOrigin,
            Jx = HO(xx.segment, this.clock.timeAtWall(Kx.expectedDisplayTime + cx)),
            tx = this.lastPresented,
            Sx = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== tx && tx.slot === xx && Sx && this.clock.playing && Kx.mediaTime > tx.mediaTimeS) {
            const xx = Math.abs(function(xx, Hx, Ox) {
              return Ox < xx ? 1e3 * (Ox - xx) : 1e3 * Math.max(0, Ox - Hx)
            }(tx.mediaTimeS, Kx.mediaTime, tx.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += xx, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, xx), xx <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: xx,
            mediaTimeS: Kx.mediaTime,
            clockMediaTimeS: Jx
          }, Hx.requestVideoFrameCallback(Ox)
        };
        Hx.requestVideoFrameCallback(Ox)
      }
    }
    const hO = 1 / 30,
      cO = ["#noa-canvas", "#noa-container"];
    class JO {
      constructor(xx, Hx) {
        var Ox, rx, Kx, hx, cx, Jx, tx, Sx;
        let Dx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.xi = () => {
          this.frame = requestAnimationFrame(this.xi);
          const xx = performance.now();
          this.applySkips();
          const Hx = this.clock.timeMs();
          this.annotations.update(Hx, this.clock.speed), this.videoLayer.update(Hx), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(Hx)) : this.domLayer.update(Hx, this.clock.playing, xx);
          const Ox = this.getState();
          (null === this.lastState || function(xx, Hx) {
            return Object.keys(xx).some((Ox => "positionMs" === Ox ? Math.floor(xx.positionMs / 1e3) !== Math.floor(Hx.positionMs / 1e3) : xx[Ox] !== Hx[Ox]))
          }(Ox, this.lastState)) && this.emitState(Ox)
        };
        const ox = () => performance.now();
        this.lowFps = null !== (Ox = Dx.lowFps) && void 0 !== Ox ? Ox : 25;
        const ix = new Ux(Hx.domEvents);
        this.timeline = new lx(Hx.windows.length > 0 ? Hx.windows : [px(Hx, ix)]), this.chapters = [...Hx.chapters].sort(((xx, Hx) => xx.startMs - Hx.startMs)), this.annotations = new hH(Hx, ix, this.timeline, {
          inactivityThresholdMs: null !== (rx = Dx.inactivityThresholdMs) && void 0 !== rx ? rx : 1e4,
          loadTelemetryChunk: null !== (Kx = Dx.loadTelemetryChunk) && void 0 !== Kx ? Kx : null,
          telemetryUrls: null !== (hx = Dx.telemetryUrls) && void 0 !== hx ? hx : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new yx(null !== (cx = Dx.refreshUrls) && void 0 !== cx ? cx : null, (xx => {
          this.videoLayer.replaceSegments(ex(xx.videoSegments), xx.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(xx.telemetryChunks)
        })), this.clock = new Ex(this.timeline.startMs, ox), this.stage = new wH(xx, (() => {
          var xx;
          null === (xx = this.domLayer) || void 0 === xx || xx.invalidateCanvasRect()
        })), this.videoLayer = new KO(ex(Hx.videoSegments), Hx.still, this.clock, hO, ox, null !== (Jx = Dx.segmentUrls) && void 0 !== Jx ? Jx : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = LH.create(this.stage.element, Hx.domEvents, Hx.recordedPointer, ix, null !== (tx = Dx.canvasSelectors) && void 0 !== tx ? tx : cO, null !== (Sx = Dx.resourceHosts) && void 0 !== Sx ? Sx : [], this.videoLayer, (xx => {
          this.stage.setViewport(xx)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.xi()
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
      subscribe(xx) {
        return this.listeners.add(xx), xx(this.getState()), () => {
          this.listeners.delete(xx)
        }
      }
      getState() {
        const xx = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(xx),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(xx),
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
      seekToPosition(xx) {
        this.seekToTime(this.timeline.toTime(xx))
      }
      seekBy(xx) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + xx)
      }
      stepFrame(xx) {
        this.clock.pause(), this.seekBy(xx * hO * 1e3)
      }
      setSpeed(xx) {
        var Hx;
        this.clock.setSpeed(xx), null === (Hx = this.domLayer) || void 0 === Hx || Hx.setSpeed(xx), this.emit()
      }
      setSkipInactive(xx) {
        this.skipInactive = xx, this.emit()
      }
      goToChapter(xx) {
        const Hx = this.clock.timeMs(),
          Ox = 1 === xx ? this.chapters.find((xx => xx.startMs > Hx + 500)) : this.chapters.findLast((xx => xx.startMs < Hx - 2e3));
        void 0 !== Ox && this.seekToTime(Ox.startMs)
      }
      destroy() {
        var xx;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (xx = this.domLayer) || void 0 === xx || xx.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(xx) {
        return this.annotations.isHiddenAt(xx) ? "tabHidden" : this.videoLayer.failedAt(xx) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(xx) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var xx;
        if (!this.clock.playing) return;
        const Hx = this.clock.timeMs(),
          Ox = this.timeline.nextPlayableTime(Hx);
        if (null === Ox) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const rx = this.skipInactive ? this.annotations.inactiveRanges.find((xx => Ox >= xx.startMs && Ox < xx.endMs - 500)) : void 0,
          Kx = null !== (xx = null === rx || void 0 === rx ? void 0 : rx.endMs) && void 0 !== xx ? xx : Ox;
        Kx !== Hx && this.seekToTime(Kx)
      }
      seekToTime(xx) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, xx))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var xx;
        null === (xx = this.domLayer) || void 0 === xx || xx.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(xx) {
        this.lastState = xx;
        for (const Hx of this.listeners) Hx(xx)
      }
    }
    const tO = 2500,
      SO = 5;

    function DO(xx) {
      let {
        label: Hx,
        UJ: Ox,
        wide: rx = !1
      } = xx;
      return (0, Nx.jsx)("span", {
        className: `brv-key${Ox?" brv-key-held":""}${rx?" brv-key-wide":""}`,
        children: Hx
      })
    }
    const oO = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function iO(xx) {
      const [Hx, Ox] = (0, rx.useState)({
        bits: 0,
        presses: []
      });
      return (0, rx.useEffect)((() => {
        let Hx = 0,
          rx = "";
        const Kx = () => {
          Hx = requestAnimationFrame(Kx);
          const hx = xx.timeline.toTime(xx.getPositionMs()),
            {
              actions: cx,
              keys: Jx
            } = xx.input,
            ix = function(xx, Hx) {
              const Ox = Sx(xx, Hx);
              return Ox < 0 ? 0 : xx[Ox].bits
            }(cx, hx),
            Xx = function(xx, Hx, Ox, rx) {
              const Kx = Math.floor(Hx / Ox) * Ox,
                hx = new Map;
              for (let cx = Sx(xx, Kx + Ox); cx >= 0 && xx[cx].atMs >= Kx; cx--) {
                const Hx = xx[cx];
                if (!Hx.down || !Hx.inPlay || Hx.atMs === Kx + Ox) continue;
                const rx = {
                    code: Hx.code,
                    unbound: tx(Hx)
                  },
                  Jx = Dx(rx),
                  Sx = hx.get(Jx);
                void 0 === Sx ? hx.set(Jx, {
                  key: rx,
                  presses: 1
                }) : Sx.presses++
              }
              return [...hx].sort(((xx, Hx) => ox([xx[0], xx[1].presses], [Hx[0], Hx[1].presses]))).slice(0, rx).map((xx => {
                let [, {
                  key: Hx
                }] = xx;
                return Hx
              }))
            }(Jx, hx, tO, SO),
            Ix = `${ix};${Xx.map((xx=>Dx(xx))).join(",")}`;
          Ix !== rx && (rx = Ix, Ox({
            bits: ix,
            presses: Xx
          }))
        };
        return Kx(), () => {
          cancelAnimationFrame(Hx)
        }
      }), [xx]), Hx
    }

    function XO(xx) {
      let {
        controller: Hx,
        labels: Ox
      } = xx;
      const {
        bits: rx,
        presses: Kx
      } = iO(Hx), hx = xx => function(xx, Hx) {
        return 0 !== (xx & 1 << cx.indexOf(Hx))
      }(rx, xx);
      return (0, Nx.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, Nx.jsx)("div", {
          className: "brv-input-slot",
          children: Kx.map((xx => {
            const Hx = Xx(xx.code);
            return (0, Nx.jsx)("span", {
              className: xx.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: xx.unbound ? Ox.unboundKey(Hx) : Hx
            }, Dx(xx))
          }))
        }), (0, Nx.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, Nx.jsxs)("div", {
            className: "brv-keys",
            children: [(0, Nx.jsx)("div", {
              className: "brv-keys-row",
              children: (0, Nx.jsx)(DO, {
                label: "W",
                UJ: hx("forward")
              })
            }), (0, Nx.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, Nx.jsx)(DO, {
                label: "A",
                UJ: hx("left")
              }), (0, Nx.jsx)(DO, {
                label: "S",
                UJ: hx("backward")
              }), (0, Nx.jsx)(DO, {
                label: "D",
                UJ: hx("right")
              })]
            }), (0, Nx.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, Nx.jsx)(DO, {
                label: "Shift",
                UJ: hx("sprint")
              }), (0, Nx.jsx)(DO, {
                label: "Ctrl",
                UJ: hx("crouch")
              }), (0, Nx.jsx)(DO, {
                label: "Space",
                UJ: hx("jump"),
                wide: !0
              })]
            })]
          }), (0, Nx.jsx)("div", {
            className: "brv-mouse",
            children: oO.map((xx => {
              let {
                action: Hx,
                className: Ox
              } = xx;
              return (0, Nx.jsx)("span", {
                className: `${Ox}${hx(Hx)?" brv-key-held":""}`
              }, Hx)
            }))
          })]
        })]
      })
    }
    const IO = {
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
      fps: xx => `${xx} FPS`,
      keys: "Keys",
      unboundKey: xx => `${xx} does nothing here`,
      unboundKeys: xx => `${xx} did nothing`
    };

    function jO(xx) {
      let {
        path: Hx
      } = xx;
      return (0, Nx.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, Nx.jsx)("path", {
          d: Hx
        })
      })
    }
    const NO = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function AO(xx) {
      let {
        label: Hx,
        onClick: Ox,
        children: rx
      } = xx;
      return (0, Nx.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: Hx,
        "aria-label": Hx,
        onClick: Ox,
        children: rx
      })
    }

    function fO(xx) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === xx ? document.exitFullscreen() : xx.requestFullscreen()).catch((xx => {
        console.warn("Couldn't toggle fullscreen.", xx)
      }))
    }

    function TO(xx) {
      let {
        data: Hx,
        className: Ox,
        autoPlay: Kx = !1,
        options: hx,
        labels: cx = IO,
        onController: Jx
      } = xx;
      const tx = (0, rx.useRef)(null),
        Sx = (0, rx.useRef)(null),
        Dx = (0, rx.useRef)(hx);
      Dx.current = hx;
      const ox = (0, rx.useRef)(Kx);
      ox.current = Kx;
      const ix = (0, rx.useRef)(Jx);
      ix.current = Jx;
      const [Xx, Ix] = (0, rx.useState)(null), [jx, Ax] = (0, rx.useState)(null), [Tx, ax] = (0, rx.useState)(!0), Px = () => {
        ax((xx => !xx))
      };
      (0, rx.useEffect)((() => {
        var xx;
        ! function(xx) {
          if (null !== xx.getElementById(RH)) return;
          const Hx = xx.createElement("style");
          Hx.id = RH, Hx.textContent = qH, xx.head.appendChild(Hx)
        }(document);
        const Ox = new JO(tx.current, Hx, Dx.current),
          rx = Ox.subscribe(Ax);
        return Ix(Ox), null === (xx = ix.current) || void 0 === xx || xx.call(ix, Ox), ox.current && Ox.play(), Sx.current.focus({
          preventScroll: !0
        }), () => {
          var xx;
          rx(), Ox.destroy(), null === (xx = ix.current) || void 0 === xx || xx.call(ix, null)
        }
      }), [Hx]);
      const Wx = null !== Xx && Xx.input.inputRecorded,
        Yx = null === Xx || null === jx ? void 0 : Xx.chapters.findLast((xx => Xx.timeline.toPosition(xx.startMs) <= jx.positionMs));
      return (0, Nx.jsxs)("div", {
        ref: Sx,
        className: void 0 === Ox ? "brv-player" : `brv-player ${Ox}`,
        tabIndex: 0,
        onKeyDown: xx => {
          if (xx.target instanceof HTMLSelectElement) return;
          if (" " === xx.key && xx.target !== xx.currentTarget && xx.target instanceof HTMLButtonElement) return;
          const Hx = function(xx) {
            let {
              key: Hx,
              shiftKey: Ox,
              ctrlKey: rx,
              metaKey: Kx,
              altKey: hx
            } = xx;
            if (rx || Kx || hx) return null;
            const cx = Number(Hx) - 1;
            if (/^[1-9]$/.test(Hx) && cx < mx.length) return {
              type: "setSpeed",
              speed: mx[cx]
            };
            switch (Hx.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: Ox ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: Ox ? 1e3 : 5e3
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
                  type: "chapter", direction: Ox ? -1 : 1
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
          }(xx);
          null !== Hx && null !== Xx && null !== jx && (xx.preventDefault(), function(xx, Hx, Ox, rx) {
            switch (Hx.type) {
              case "togglePlay":
                xx.togglePlay();
                break;
              case "seekBy":
                xx.seekBy(Hx.deltaMs);
                break;
              case "stepFrame":
                xx.stepFrame(Hx.direction);
                break;
              case "setSpeed":
                xx.setSpeed(Hx.speed);
                break;
              case "chapter":
                xx.goToChapter(Hx.direction);
                break;
              case "toggleSkipInactive":
                xx.setSkipInactive(!Ox.skipInactive);
                break;
              case "toggleFullscreen":
                fO(rx.root);
                break;
              case "toggleKeys":
                rx.toggleKeys()
            }
          }(Xx, Hx, jx, {
            root: xx.currentTarget,
            toggleKeys: Px
          }))
        },
        children: [(0, Nx.jsxs)("div", {
          ref: tx,
          className: "brv-viewport",
          onClick: () => {
            null === Xx || void 0 === Xx || Xx.togglePlay()
          },
          children: [null !== jx && null !== jx.notice && (0, Nx.jsx)("div", {
            className: "brv-overlay",
            children: cx[jx.notice]
          }), null !== Xx && Tx && Wx && (0, Nx.jsx)(XO, {
            controller: Xx,
            labels: cx
          })]
        }), null !== Xx && null !== jx && (0, Nx.jsxs)(Nx.Fragment, {
          children: [(0, Nx.jsx)(zx, {
            controller: Xx,
            frames: Xx.frames,
            input: Xx.input,
            markers: Xx.markers,
            inactiveRanges: Xx.inactiveRanges,
            videoGaps: Xx.videoGaps,
            labels: cx
          }), Xx.chapters.length > 1 && (0, Nx.jsx)("div", {
            className: "brv-chapters",
            children: Xx.chapters.map((xx => (0, Nx.jsxs)("button", {
              type: "button",
              className: xx === Yx ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                Xx.seekToPosition(Xx.timeline.toPosition(xx.startMs))
              },
              children: [xx.label, " \xb7 ", fx(xx.endMs - xx.startMs)]
            }, xx.startMs)))
          }), (0, Nx.jsxs)("div", {
            className: "brv-controls",
            children: [(0, Nx.jsx)(AO, {
              label: jx.playing ? cx.pause : cx.play,
              onClick: () => {
                Xx.togglePlay()
              },
              children: (0, Nx.jsx)(jO, {
                path: jx.playing ? NO.pause : NO.play
              })
            }), (0, Nx.jsxs)("span", {
              className: "brv-time",
              children: [fx(jx.positionMs), " / ", fx(jx.durationMs)]
            }), (0, Nx.jsx)("select", {
              className: "brv-speed",
              value: jx.speed,
              title: `${cx.speed} (1-${mx.length})`,
              "aria-label": cx.speed,
              onChange: xx => {
                Xx.setSpeed(Number(xx.target.value))
              },
              children: mx.map((xx => (0, Nx.jsxs)("option", {
                value: xx,
                children: [xx, "x"]
              }, xx)))
            }), (0, Nx.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": jx.skipInactive,
              title: `${cx.skipInactive} (S)`,
              onClick: () => {
                Xx.setSkipInactive(!jx.skipInactive)
              },
              children: [(0, Nx.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), cx.skipInactive]
            }), Wx && (0, Nx.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": Tx,
              title: `${cx.keys} (I)`,
              onClick: Px,
              children: [(0, Nx.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), cx.keys]
            }), document.fullscreenEnabled && (0, Nx.jsx)(AO, {
              label: cx.fullscreen,
              onClick: () => {
                fO(Sx.current)
              },
              children: (0, Nx.jsx)(jO, {
                path: NO.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var aO = Ox(6272);
    const PO = ["bloxd.io", window.location.hostname];

    function zO(xx) {
      let {
        gameAnalyticsId: Hx,
        recordingId: Ox,
        userContext: Kx,
        autoPlay: hx
      } = xx;
      const {
        t: cx
      } = (0, Yx.D)(), [Jx, tx] = (0, rx.useState)({
        status: "loading"
      }), [Sx, Dx] = (0, rx.useState)(0), ox = (0, rx.useMemo)((() => function(xx) {
        return {
          play: xx("studio:replayPlay"),
          pause: xx("studio:replayPause"),
          speed: xx("studio:replaySpeed"),
          skipInactive: xx("studio:replaySkipIdle"),
          fullscreen: xx("studio:replayFullscreen"),
          tabHidden: xx("studio:replayTabHidden"),
          videoFailed: xx("studio:replayVideoFailed"),
          nothingToShow: xx("studio:replayNothingToShow"),
          videoGap: xx("studio:replayVideoGap"),
          error: xx("general:error"),
          graphicsCrash: xx("studio:replayMarkerGraphicsCrash"),
          death: xx("studio:replayMarkerDeath"),
          fps: Hx => xx("studio:replayFps", {
            fps: Hx
          }),
          keys: xx("studio:replayKeys"),
          unboundKey: Hx => xx("studio:replayUnboundKey", {
            key: Hx
          }),
          unboundKeys: Hx => xx("studio:replayUnboundKeys", {
            keys: Hx
          })
        }
      }(cx)), [cx]), ix = (0, rx.useMemo)((() => ({
        resourceHosts: PO,
        loadTelemetryChunk: bx.z,
        refreshUrls: async () => (0, bx.q)(await aO.d.getReplay(Kx, Hx, Ox)),
        segmentUrls: {
          load: async xx => (await aO.d.getReplaySegmentUrls(Kx, Hx, Ox, xx, [])).videoSegments,
          maxSequences: Qx.c
        },
        telemetryUrls: {
          load: async xx => (await aO.d.getReplaySegmentUrls(Kx, Hx, Ox, [], xx)).telemetrySegments,
          maxSequences: Qx.g
        }
      })), [Hx, Ox]);
      return (0, rx.useEffect)((() => {
        let xx = !1;
        return tx({
          status: "loading"
        }), (0, bx.A)({
          getReplay: () => aO.d.getReplay(Kx, Hx, Ox),
          loadDomEvents: bx.v,
          onPreparing: () => {
            tx({
              status: "preparing"
            })
          },
          wait: xx => new Promise((Hx => {
            setTimeout(Hx, xx)
          })),
          isCancelled: () => xx
        }).then((Hx => {
          if (!xx && null !== Hx) {
            const xx = (0, bx.s)(Hx.replay, Hx.domEvents, (xx => cx("studio:replayVisit", {
              number: xx
            })));
            tx({
              status: "loaded",
              value: xx
            })
          }
        })).catch((Hx => {
          console.error("Failed to load studio replay", Hx), xx || tx({
            status: "error",
            message: (0, bx.m)(Hx, cx("studio:replayLoadFailed"))
          })
        })), () => {
          xx = !0
        }
      }), [Hx, Ox, Sx]), "loading" === Jx.status ? (0, Nx.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, Nx.jsx)(ux.c, {})
      }) : "preparing" === Jx.status ? (0, Nx.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, Nx.jsx)(ux.c, {}), cx("studio:replayPreparing")]
      }) : "error" === Jx.status ? (0, Nx.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [Jx.message, (0, Nx.jsx)(dx.R, {
          onClick: () => {
            Dx((xx => xx + 1))
          },
          children: cx("general:tryAgain")
        })]
      }) : (0, Nx.jsx)(TO, {
        className: "StudioReplayPlayer",
        data: Jx.value,
        labels: ox,
        options: ix,
        autoPlay: hx || Sx > 0
      })
    }

    function WO(xx) {
      let {
        onPlay: Hx
      } = xx;
      const {
        t: Ox
      } = (0, Yx.D)();
      return (0, Nx.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": Ox("general:play"),
        onClick: Hx,
        children: (0, Nx.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, Nx.jsx)(Gx.e, {
            name: "play"
          })
        })
      })
    }
    const YO = bx.N.replay,
      FO = bx.N.filters,
      uO = bx.N.endedAt,
      dO = {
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
      GO = {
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

    function bO(xx) {
      let {
        item: Hx,
        selected: Ox,
        onSelect: rx
      } = xx;
      const {
        t: Kx
      } = (0, Yx.D)(), cx = (0, bx.o)(Hx);
      return (0, Nx.jsxs)("button", {
        type: "button",
        className: hx()("StudioReplayListItem", {
          StudioReplayListItemSelected: Ox
        }),
        onClick: rx,
        children: [(0, Nx.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, Nx.jsx)("span", {
            children: (0, bx.i)(Hx.startedAtMs)
          }), (0, Nx.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: fx(Hx.inGameDurationMs)
          })]
        }), cx.length > 0 && (0, Nx.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: cx.map((xx => (0, Nx.jsx)("span", {
            className: hx()("StudioReplayTag", `StudioReplayTag-${xx}`),
            children: Kx(GO[xx])
          }, xx)))
        })]
      })
    }

    function MO(xx) {
      let {
        gameAnalyticsId: Hx,
        userContext: Ox,
        availability: rx
      } = xx;
      const {
        t: Kx
      } = (0, Yx.D)();
      return "on" === rx ? (0, Nx.jsx)(QO, {
        gameAnalyticsId: Hx,
        userContext: Ox
      }) : "failed" === rx ? (0, Nx.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Nx.jsx)(Gx.e, {
          name: "face-dizzy"
        }), Kx("studio:replaysStartFailed"), (0, Nx.jsx)(dx.R, {
          onClick: () => {
            Wx.e.startNow()
          },
          children: Kx("general:tryAgain")
        })]
      }) : (0, Nx.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, Nx.jsx)(ux.c, {})
      })
    }

    function QO(xx) {
      var Hx, Ox;
      let {
        gameAnalyticsId: Kx,
        userContext: cx
      } = xx;
      const {
        t: Jx
      } = (0, Yx.D)(), tx = function(xx, Hx) {
        const {
          t: Ox
        } = (0, Yx.D)(), [Kx, hx] = (0, rx.useState)({
          status: "loading"
        });
        return (0, rx.useEffect)((() => {
          let rx = !1;
          return hx({
            status: "loading"
          }), aO.d.listReplays(Hx, xx).then((xx => {
            rx || hx({
              status: "loaded",
              value: xx
            })
          })).catch((xx => {
            console.error("Failed to list studio replays", xx), rx || hx({
              status: "error",
              message: (0, bx.m)(xx, Ox("studio:replaysLoadFailed"))
            })
          })), () => {
            rx = !0
          }
        }), [xx]), Kx
      }(Kx, cx), [Sx, Dx] = (0, Fx.m)(), ox = (0, bx.I)(Sx.get(FO)), ix = (0, bx.E)(Sx.get(uO)), Xx = Sx.get(YO), Ix = "loaded" === tx.status ? (0, bx.b)(tx.value.recordings, ox, ix) : [], jx = "loaded" === tx.status ? (0, bx.P)(tx.value.recordings, Ix, Xx) : [], Ax = null !== (Hx = null !== Xx && void 0 !== Xx ? Xx : null === (Ox = jx[0]) || void 0 === Ox ? void 0 : Ox.recordingId) && void 0 !== Hx ? Hx : null, [fx, Tx] = (0, rx.useState)(Xx), [ax, Px] = (0, rx.useState)(!1), zx = (0, rx.useRef)(null), Wx = (0, rx.useRef)(null !== Xx), Qx = (0, rx.useRef)(null);

      function mx(xx) {
        xx === fx && xx === Ax || (Qx.current = null, Wx.current = !0, Px(!0), Tx(xx), Dx((Hx => {
          (0, Fx.i)(Hx, YO, xx)
        }), {
          push: !0
        }))
      }

      function sx(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        Ax !== fx && (Qx.current = Ax), Dx((Ox => {
          (0, Fx.i)(Ox, YO, Ax), (0, Fx.i)(Ox, FO, (0, bx.e)(xx)), Hx && (0, Fx.i)(Ox, uO, null)
        }))
      }
      if ((0, rx.useEffect)((() => {
          null !== Xx && Xx !== Qx.current && Tx(Xx)
        }), [Xx]), (0, rx.useEffect)((() => {
          Wx.current && null !== zx.current && (Wx.current = !1, zx.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [fx, tx.status]), "loading" === tx.status) return (0, Nx.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, Nx.jsx)(ux.c, {})
      });
      if ("error" === tx.status) return (0, Nx.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Nx.jsx)(Gx.e, {
          name: "face-dizzy"
        }), tx.message]
      });
      const {
        recordings: nx,
        dailyQuota: lx
      } = tx.value;
      if (0 === nx.length) return (0, Nx.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Nx.jsx)(Gx.e, {
          name: "video"
        }), Jx(0 === lx ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const ex = bx.J.filter((xx => nx.some((Hx => (0, bx.D)(Hx, xx))))),
        px = Ax !== fx;
      return (0, Nx.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, Nx.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== ix && (0, Nx.jsxs)(dx.R, {
            active: !0,
            onClick: () => {
              sx(ox, !0)
            },
            children: [Jx("studio:replaysFilterEndedAt", {
              minutes: (0, Mx.v)(ix.minute, ix.orLonger ? ix.minute : 1 / 0)
            }), (0, Nx.jsx)(Gx.e, {
              name: "xmark"
            })]
          }), ex.map((xx => (0, Nx.jsx)(dx.R, {
            active: ox.includes(xx),
            onClick: () => {
              ! function(xx) {
                sx(ox.includes(xx) ? ox.filter((Hx => Hx !== xx)) : [...ox, xx])
              }(xx)
            },
            children: Jx(dO[xx])
          }, xx))), lx > 0 && (0, Nx.jsx)("span", {
            className: "StudioReplaysQuota",
            children: Jx("studio:replaysQuota", {
              count: lx
            })
          })]
        }), (0, Nx.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, Nx.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === Ix.length && (0, Nx.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [Jx("studio:replaysNoMatch"), (0, Nx.jsx)(dx.R, {
                onClick: () => {
                  sx([], !0)
                },
                children: Jx("studio:replaysClearFilters")
              })]
            }), jx.map((xx => (0, Nx.jsx)(bO, {
              item: xx,
              selected: xx.recordingId === Ax,
              onSelect: () => {
                mx(xx.recordingId)
              }
            }, xx.recordingId)))]
          }), null !== Ax && (0, Nx.jsxs)("div", {
            ref: zx,
            className: hx()("StudioReplayViewer", {
              StudioReplayViewerWaiting: px
            }),
            children: [!px && (0, Nx.jsx)(zO, {
              gameAnalyticsId: Kx,
              recordingId: Ax,
              userContext: cx,
              autoPlay: ax
            }, Ax), px && (0, Nx.jsx)(WO, {
              onPlay: () => {
                mx(Ax)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);