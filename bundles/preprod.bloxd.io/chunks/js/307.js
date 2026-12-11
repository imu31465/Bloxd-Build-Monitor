export const id = 307;
export const ids = [307];
export const modules = {
  41998: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => yH
    });
    var Kx = Hx(76),
      rx = Hx(1311),
      vx = Hx.n(rx);
    const Bx = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      ox = 3e3;

    function fx(xx) {
      return xx.down && xx.inPlay && !xx.bound
    }

    function cx(xx, Ex) {
      let Hx = 0,
        Kx = xx.length;
      for (; Hx < Kx;) {
        const rx = Hx + Kx >> 1;
        xx[rx].atMs <= Ex ? Hx = rx + 1 : Kx = rx
      }
      return Hx - 1
    }

    function Tx(xx) {
      let {
        code: Ex,
        unbound: Hx
      } = xx;
      return `${Ex}:${Hx}`
    }

    function px(xx, Ex) {
      return Ex[1] - xx[1] || (xx[0] < Ex[0] ? -1 : 1)
    }
    const hx = {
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

    function Px(xx) {
      var Ex;
      const Hx = hx[xx];
      if (void 0 !== Hx) return Hx;
      const Kx = null !== (Ex = /^(?:Key|Digit)(.)$/.exec(xx)) && void 0 !== Ex ? Ex : /^Numpad(.+)$/.exec(xx);
      return null !== Kx ? xx.startsWith("Numpad") ? `Num ${Kx[1]}` : Kx[1] : xx
    }
    const Zx = 250,
      jx = 60;
    var Yx = Hx(1482);
    const Sx = 6;

    function dx(xx) {
      const Ex = Math.max(0, Math.floor(xx / 1e3)),
        Hx = Math.floor(Ex / 3600),
        Kx = Math.floor(Ex % 3600 / 60),
        rx = String(Ex % 60).padStart(2, "0");
      return Hx > 0 ? `${Hx}:${String(Kx).padStart(2,"0")}:${rx}` : `${Kx}:${rx}`
    }

    function Gx(xx, Ex) {
      return getComputedStyle(xx).getPropertyValue(Ex).trim()
    }

    function ux(xx, Ex) {
      switch (xx.kind) {
        case "note":
          return xx.label;
        case "hidden":
          return Ex.tabHidden;
        default:
          return Ex[xx.kind]
      }
    }

    function ax(xx) {
      let {
        draw: Ex,
        className: Hx
      } = xx;
      const rx = (0, Kx.useRef)(null);
      return (0, Kx.useEffect)((() => {
        const xx = rx.current,
          Hx = xx.getContext("2d");
        if (null === Ex || null === Hx) return;
        const {
          clientWidth: Kx,
          clientHeight: vx
        } = xx, Bx = window.devicePixelRatio;
        xx.width = Math.round(Kx * Bx), xx.height = Math.round(vx * Bx), Hx.setTransform(Bx, 0, 0, Bx, 0, 0), Ex(Hx, Kx, vx, xx)
      }), [Ex]), (0, Yx.jsx)("canvas", {
        ref: rx,
        className: Hx
      })
    }

    function Rx(xx) {
      let {
        controller: Ex,
        frames: Hx,
        input: rx,
        markers: vx,
        inactiveRanges: Bx,
        videoGaps: cx,
        labels: Tx
      } = xx;
      const {
        timeline: hx
      } = Ex, Rx = (0, Kx.useRef)(null), [tx, Ax] = (0, Kx.useState)(0), [bx, Qx] = (0, Kx.useState)(null), nx = (0, Kx.useRef)(null), wx = Math.max(1, hx.durationMs);
      ! function(xx, Ex, Hx) {
        (0, Kx.useEffect)((() => {
          let Kx = 0,
            rx = NaN;
          const vx = () => {
            var Bx;
            Kx = requestAnimationFrame(vx);
            const ox = (null !== (Bx = Ex.current) && void 0 !== Bx ? Bx : xx.getPositionMs()) / Math.max(1, xx.timeline.durationMs) * 100;
            ox !== rx && (rx = ox, Hx.current.style.setProperty("--brv-position", `${ox}%`))
          };
          return vx(), () => {
            cancelAnimationFrame(Kx)
          }
        }), [xx])
      }(Ex, nx, Rx), (0, Kx.useEffect)((() => {
        const xx = Rx.current,
          Ex = new ResizeObserver((() => {
            Ax(xx.clientWidth)
          }));
        return Ex.observe(xx), () => {
          Ex.disconnect()
        }
      }), []);
      const Dx = (0, Kx.useMemo)((() => 0 === tx ? null : function(xx, Ex, Hx) {
          const Kx = Math.max(1, Math.min(Hx, Math.floor(Ex.durationMs / Zx))),
            rx = Ex.durationMs / Kx,
            vx = new Array(Kx).fill(0);
          for (const Bx of xx) Ex.contains(Bx.atMs) && vx[Math.min(Kx - 1, Math.floor(Ex.toPosition(Bx.atMs) / rx))]++;
          return {
            bucketMs: rx,
            fps: vx.map((xx => 0 === xx ? null : 1e3 * xx / rx))
          }
        }(Hx, hx, Math.round(tx))), [Hx, hx, tx]),
        Fx = Ex.lowFps,
        Xx = (0, Kx.useMemo)((() => null === Dx ? null : (xx, Ex, Hx, Kx) => {
          ! function(xx, Ex, Hx, Kx, rx, vx) {
            xx.clearRect(0, 0, Hx, Kx);
            const Bx = Hx / Ex.fps.length;
            Ex.fps.forEach(((Ex, Hx) => {
              if (null === Ex) return;
              const ox = Math.max(1, Math.min(Ex, jx) / jx * Kx);
              xx.fillStyle = Ex < rx ? vx.lowFps : vx.fps, xx.fillRect(Hx * Bx, Kx - ox, Math.max(1, Bx), ox)
            }))
          }(xx, Dx, Ex, Hx, Fx, {
            fps: Gx(Kx, "--brv-fps"),
            lowFps: Gx(Kx, "--brv-low-fps")
          })
        }), [Dx, Fx]),
        qx = (0, Kx.useMemo)((() => {
          if (0 === tx || !rx.inputRecorded) return null;
          const xx = function(xx, Ex, Hx) {
            const Kx = Math.max(1, Ex.durationMs) / Hx,
              rx = new Array(Hx).fill(0),
              vx = new Array(Hx).fill(0);
            for (const Bx of xx) {
              if (!Bx.down || !Ex.contains(Bx.atMs)) continue;
              const xx = Math.min(Hx - 1, Math.floor(Ex.toPosition(Bx.atMs) / Kx));
              rx[xx]++, fx(Bx) && vx[xx]++
            }
            return {
              presses: rx,
              unbound: vx
            }
          }(rx.keys, hx, Math.max(1, Math.round(tx)));
          return (Ex, Hx, Kx, rx) => {
            ! function(xx, Ex, Hx, Kx, rx) {
              xx.clearRect(0, 0, Hx, Kx);
              const vx = Hx / Ex.presses.length;
              Ex.presses.forEach(((Hx, Bx) => {
                if (0 === Hx) return;
                const ox = Ex.unbound[Bx] > 0;
                xx.globalAlpha = ox ? 1 : Math.min(1, .35 + .15 * Hx), xx.fillStyle = ox ? rx.unbound : rx.presses, xx.fillRect(Bx * vx, 0, Math.max(ox ? 2 : 1, vx), Kx)
              })), xx.globalAlpha = 1
            }(Ex, xx, Hx, Kx, {
              presses: Gx(rx, "--brv-key-press"),
              unbound: Gx(rx, "--brv-key-unbound")
            })
          }
        }), [rx, hx, tx]),
        gx = (0, Kx.useMemo)((() => function(xx) {
          const Ex = [];
          for (const Kx of xx) {
            var Hx;
            if (!fx(Kx)) continue;
            let xx = Ex.at(-1);
            (void 0 === xx || Kx.atMs - xx.endMs > ox) && (xx = {
              startMs: Kx.atMs,
              endMs: Kx.atMs,
              counts: new Map
            }, Ex.push(xx)), xx.endMs = Kx.atMs, xx.counts.set(Kx.code, (null !== (Hx = xx.counts.get(Kx.code)) && void 0 !== Hx ? Hx : 0) + 1)
          }
          return Ex.map((xx => {
            let {
              startMs: Ex,
              endMs: Hx,
              counts: Kx
            } = xx;
            return {
              startMs: Ex,
              endMs: Hx,
              keys: [...Kx].sort(px)
            }
          }))
        }(rx.keys.filter((xx => hx.contains(xx.atMs))))), [rx.keys, hx]),
        Vx = xx => hx.toPosition(xx) / wx * 100,
        Ix = xx => Vx(xx) / 100 * tx,
        lx = xx => {
          const Ex = Rx.current.getBoundingClientRect();
          return {
            px: xx - Ex.left,
            positionMs: Math.max(0, Math.min(Ex.width, xx - Ex.left)) / Ex.width * wx
          }
        },
        yx = null === bx || 0 === tx ? null : {
          px: bx,
          positionMs: Math.max(0, Math.min(tx, bx)) / tx * wx
        },
        Ux = null === yx || null === Dx ? null : function(xx, Ex) {
          const Hx = Math.max(0, Math.min(xx.fps.length - 1, Math.floor(Ex / xx.bucketMs))),
            Kx = xx.fps[Hx];
          return null === Kx ? null : Math.round(Kx)
        }(Dx, yx.positionMs),
        kx = null !== yx && cx.some((xx => yx.px >= Ix(xx.startMs) && yx.px < Ix(xx.endMs))),
        Mx = null === yx ? void 0 : vx.find((xx => {
          var Ex;
          return yx.px >= Ix(xx.atMs) - Sx && yx.px <= Ix(null !== (Ex = xx.endMs) && void 0 !== Ex ? Ex : xx.atMs) + Sx
        })),
        Jx = null === yx ? void 0 : gx.find((xx => yx.px >= Ix(xx.startMs) - Sx && yx.px <= Ix(xx.endMs) + Sx));
      return (0, Yx.jsxs)("div", {
        ref: Rx,
        className: rx.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: xx => {
          xx.currentTarget.setPointerCapture(xx.pointerId);
          const Ex = lx(xx.clientX);
          Qx(Ex.px), nx.current = Ex.positionMs
        },
        onPointerMove: xx => {
          const Ex = lx(xx.clientX);
          Qx(Ex.px), null !== nx.current && (nx.current = Ex.positionMs)
        },
        onPointerUp: xx => {
          null !== nx.current && (Ex.seekToPosition(lx(xx.clientX).positionMs), nx.current = null)
        },
        onPointerCancel: () => {
          nx.current = null, Qx(null)
        },
        onPointerLeave: () => {
          Qx(null)
        },
        children: [(0, Yx.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, Yx.jsx)(ax, {
            draw: Xx,
            className: "brv-seekbar-canvas"
          }), Bx.map((xx => {
            const Ex = Vx(xx.startMs);
            return (0, Yx.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${Ex}%`,
                width: Vx(xx.endMs) - Ex + "%"
              }
            }, xx.startMs)
          })), cx.map((xx => {
            const Ex = Vx(xx.startMs);
            return (0, Yx.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${Ex}%`,
                width: Vx(xx.endMs) - Ex + "%"
              }
            }, xx.startMs)
          })), (0, Yx.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== yx && (0, Yx.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: yx.px
            }
          })]
        }), rx.inputRecorded && (0, Yx.jsx)(ax, {
          draw: qx,
          className: "brv-seekbar-input"
        }), (0, Yx.jsx)("div", {
          className: "brv-seekbar-markers",
          children: vx.map(((xx, Ex) => {
            var Hx;
            const Kx = Vx(xx.atMs),
              rx = void 0 !== xx.endMs;
            return (0, Yx.jsx)("div", {
              className: `brv-marker brv-marker-${xx.kind}${rx?" brv-marker-range":""}`,
              style: {
                left: `${Kx}%`,
                width: rx ? Vx(null !== (Hx = xx.endMs) && void 0 !== Hx ? Hx : xx.atMs) - Kx + "%" : void 0
              }
            }, Ex)
          }))
        }), (0, Yx.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== yx && (0, Yx.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: yx.px
          },
          children: [dx(yx.positionMs), null !== Ux && ` \xb7 ${Tx.fps(Ux)}`, void 0 !== Mx && ` \xb7 ${ux(Mx,Tx)}`, kx && ` \xb7 ${Tx.videoGap}`, void 0 !== Jx && ` \xb7 ${Tx.unboundKeys((ex=Jx.keys,ex.map((xx=>{let[Ex,Hx]=xx;return Hx>1?`${Px(Ex)} \xd7${Hx}`:Px(Ex)})).join(", ")))}`]
        })]
      });
      var ex
    }
    var tx = Hx(6662),
      Ax = Hx(1391),
      bx = Hx(6455),
      Qx = Hx(1781),
      nx = Hx(1772),
      wx = Hx(1700),
      Dx = Hx(8886),
      Fx = Hx(7433),
      Xx = Hx(7431);
    const qx = [.5, 1, 2, 4, 8, 16];
    var gx = Hx(42005);

    function Vx(xx) {
      const Ex = xx.filter((xx => xx.endMs > xx.startMs)).sort(((xx, Ex) => xx.startMs - Ex.startMs)),
        Hx = [];
      for (const Kx of Ex) {
        const xx = Hx.at(-1);
        void 0 !== xx && Kx.startMs <= xx.endMs ? xx.endMs = Math.max(xx.endMs, Kx.endMs) : Hx.push({
          ...Kx
        })
      }
      return Hx
    }
    class Ix {
      constructor(xx) {
        this.Ph = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.Ph = Vx(xx), this.positionStarts = [];
        let Ex = 0;
        for (const Hx of this.Ph) this.positionStarts.push(Ex), Ex += Hx.endMs - Hx.startMs;
        this.durationMs = Ex
      }
      get startMs() {
        var xx, Ex;
        return null !== (xx = null === (Ex = this.Ph[0]) || void 0 === Ex ? void 0 : Ex.startMs) && void 0 !== xx ? xx : 0
      }
      get endMs() {
        var xx, Ex;
        return null !== (xx = null === (Ex = this.Ph.at(-1)) || void 0 === Ex ? void 0 : Ex.endMs) && void 0 !== xx ? xx : 0
      }
      toPosition(xx) {
        for (let Ex = 0; Ex < this.Ph.length; Ex++) {
          const Hx = this.Ph[Ex];
          if (xx < Hx.endMs) return this.positionStarts[Ex] + Math.max(0, xx - Hx.startMs)
        }
        return this.durationMs
      }
      toTime(xx) {
        const Ex = Math.max(0, Math.min(this.durationMs, xx));
        for (let Hx = this.Ph.length - 1; Hx >= 0; Hx--)
          if (Ex >= this.positionStarts[Hx]) return this.Ph[Hx].startMs + (Ex - this.positionStarts[Hx]);
        return this.startMs
      }
      contains(xx) {
        return this.Ph.some((Ex => xx >= Ex.startMs && xx < Ex.endMs))
      }
      nextPlayableTime(xx) {
        for (const Ex of this.Ph) {
          if (xx < Ex.startMs) return Ex.startMs;
          if (xx < Ex.endMs) return xx
        }
        return null
      }
    }

    function lx(xx) {
      return [...xx].sort(((xx, Ex) => xx.startMs - Ex.startMs))
    }

    function yx(xx, Ex) {
      let Hx = 1 / 0,
        Kx = -1 / 0;
      const rx = xx => {
        Hx = Math.min(Hx, xx), Kx = Math.max(Kx, xx)
      };
      for (const vx of [...xx.videoSegments, ...xx.telemetryChunks]) rx(vx.startMs), rx(vx.endMs);
      for (const vx of xx.domEvents) rx(Ex.toEpoch(vx.timestamp));
      return Hx < Kx ? {
        startMs: Hx,
        endMs: Kx
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class Ux {
      constructor(xx, Ex) {
        this.wallNowMs = Ex, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = xx, this.anchorWallMs = Ex()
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
    const kx = "bloxd-clock";
    class Mx {
      constructor(xx) {
        this.samples = void 0, this.samples = [];
        for (const Hx of xx) {
          var Ex;
          const xx = Hx.data;
          Hx.type === gx.d.Custom && (null === xx || void 0 === xx ? void 0 : xx.tag) === kx && "number" === typeof(null === (Ex = xx.payload) || void 0 === Ex ? void 0 : Ex.epochMs) && this.samples.push({
            domMs: Hx.timestamp,
            offsetMs: xx.payload.epochMs - Hx.timestamp
          })
        }
        this.samples.sort(((xx, Ex) => xx.domMs - Ex.domMs))
      }
      toEpoch(xx) {
        return xx + this.offsetAtDom(xx)
      }
      toDom(xx) {
        return xx - this.offsetAtDom(xx)
      }
      offsetAtDom(xx) {
        var Ex, Hx;
        let Kx = 0,
          rx = this.samples.length - 1;
        for (; Kx < rx;) {
          const Ex = Math.ceil((Kx + rx) / 2);
          this.samples[Ex].domMs <= xx ? Kx = Ex : rx = Ex - 1
        }
        return null !== (Ex = null === (Hx = this.samples[Kx]) || void 0 === Hx ? void 0 : Hx.offsetMs) && void 0 !== Ex ? Ex : 0
      }
    }
    const Jx = new Set([gx.f.MouseMove, gx.f.MouseInteraction, gx.f.Scroll, gx.f.Input, gx.f.TouchMove, gx.f.Drag]),
      ex = "bloxd-active",
      mx = "player_death",
      Lx = "error",
      Ox = {
        $exception: "error",
        [Lx]: "error",
        death: "death",
        [mx]: "death"
      };

    function Wx(xx, Ex, Hx) {
      return function(xx, Ex) {
        const Hx = [];
        for (const Kx of xx) {
          let xx = Kx.startMs;
          for (const rx of Ex) rx.endMs <= xx || rx.startMs >= Kx.endMs || (rx.startMs > xx && Hx.push({
            startMs: xx,
            endMs: rx.startMs
          }), xx = Math.max(xx, rx.endMs));
          xx < Kx.endMs && Hx.push({
            startMs: xx,
            endMs: Kx.endMs
          })
        }
        return Hx
      }(function(xx) {
        const Ex = [];
        for (const Hx of xx) {
          const xx = Ex.at(-1);
          void 0 !== xx && Hx.atMs - xx.endMs <= 5e3 ? xx.endMs = Hx.atMs : Ex.push({
            startMs: Hx.atMs,
            endMs: Hx.atMs
          })
        }
        return Ex
      }(xx), Vx([...Ex, ...Hx])).filter((xx => xx.endMs - xx.startMs >= 1e3))
    }

    function ix(xx) {
      var Ex, Hx, Kx;
      return xx.type === gx.d.IncrementalSnapshot ? Jx.has(null !== (Hx = null === (Kx = xx.data) || void 0 === Kx ? void 0 : Kx.source) && void 0 !== Hx ? Hx : -1) : xx.type === gx.d.Custom && (null === (Ex = xx.data) || void 0 === Ex ? void 0 : Ex.tag) === ex
    }
    const zx = {
        [gx.i.MouseDown]: "mouse",
        [gx.i.TouchStart]: "touch"
      },
      Nx = {
        [gx.i.MouseUp]: "mouse",
        [gx.i.TouchEnd]: "touch",
        [gx.i.TouchCancel]: "touch"
      };

    function Cx(xx) {
      var Ex, Hx;
      const Kx = xx.data;
      if (xx.type !== gx.d.IncrementalSnapshot || (null === Kx || void 0 === Kx ? void 0 : Kx.source) !== gx.f.MouseInteraction) return null;
      const rx = zx[null !== (Ex = Kx.type) && void 0 !== Ex ? Ex : -1],
        vx = null !== rx && void 0 !== rx ? rx : Nx[null !== (Hx = Kx.type) && void 0 !== Hx ? Hx : -1];
      return void 0 === vx ? null : {
        kind: 1 === Kx.pointerType ? "touch" : vx,
        change: void 0 === rx ? -1 : 1
      }
    }

    function sx(xx) {
      var Ex;
      return xx.type === gx.d.IncrementalSnapshot && (null === (Ex = xx.data) || void 0 === Ex ? void 0 : Ex.source) === gx.f.Scroll
    }

    function xE(xx, Ex, Hx) {
      const Kx = [],
        rx = {},
        vx = (xx, Ex) => {
          const Hx = rx[xx];
          void 0 !== Hx && (Kx.push({
            startMs: Hx.sinceMs,
            endMs: Math.min(Ex, Hx.sinceMs + 6e4)
          }), delete rx[xx])
        };
      let Bx = 0;
      const ox = xx => {
        for (; Bx < Hx.length && Hx[Bx].startMs <= xx; Bx++) vx("mouse", Hx[Bx].startMs), vx("touch", Hx[Bx].startMs)
      };
      for (const fx of xx) {
        const xx = Ex.toEpoch(fx.timestamp);
        ox(xx);
        for (const Ex of ["mouse", "touch"]) void 0 !== rx[Ex] && xx - rx[Ex].sinceMs > 6e4 && vx(Ex, xx);
        if (sx(fx)) vx("touch", xx);
        else {
          const Ex = Cx(fx),
            Hx = null === Ex ? void 0 : rx[Ex.kind];
          1 === (null === Ex || void 0 === Ex ? void 0 : Ex.change) && void 0 === Hx ? rx[Ex.kind] = {
            count: 1,
            sinceMs: xx
          } : null !== Ex && void 0 !== Hx && (Hx.count += Ex.change, 0 === Hx.count && vx(Ex.kind, xx))
        }
        ix(fx) && Kx.push({
          startMs: xx,
          endMs: xx
        })
      }
      return ox(1 / 0), vx("mouse", 1 / 0), vx("touch", 1 / 0), Kx.sort(((xx, Ex) => xx.startMs - Ex.startMs))
    }

    function EE(xx, Ex) {
      const Hx = [];
      for (const Bx of xx)
        if (Bx.type === gx.d.Custom) {
          var Kx;
          const xx = null === (Kx = Bx.data) || void 0 === Kx ? void 0 : Kx.tag,
            rx = void 0 === xx ? void 0 : Ox[xx];
          void 0 !== rx && Hx.push({
            kind: rx,
            atMs: Ex.toEpoch(Bx.timestamp)
          })
        } else if (Bx.type === gx.d.Plugin) {
        var rx, vx;
        const xx = Bx.data;
        "rrweb/console@1" !== (null === xx || void 0 === xx ? void 0 : xx.plugin) || "error" !== (null === (rx = xx.payload) || void 0 === rx ? void 0 : rx.level) && "assert" !== (null === (vx = xx.payload) || void 0 === vx ? void 0 : vx.level) || Hx.push({
          kind: "error",
          atMs: Ex.toEpoch(Bx.timestamp)
        })
      }
      return Hx
    }
    const HE = 3e6;
    class KE {
      constructor(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : HE;
        this.fetchUrls = xx, this.onUrls = Ex, this.wallNowMs = Hx, this.refreshableAfterMs = Kx, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = Hx()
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
        const Ex = this.wallNowMs();
        this.lastRefreshWallMs = Ex;
        let Hx = !1;
        xx().then((xx => {
          this.destroyed || (this.urlsFetchedAtWallMs = Ex, this.onUrls(xx))
        })).catch((xx => {
          console.error("Failed to refresh the replay's URLs.", xx), Hx = !0
        })).finally((() => {
          this.inFlight = !1, Hx && this.request()
        }))
      }
    }
    class rE {
      constructor(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : HE;
        this.source = xx, this.description = Ex, this.wallNowMs = Hx, this.refreshableAfterMs = Kx, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(xx) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const Ex = this.wallNowMs();
        for (const Hx of xx) this.entries.set(Hx.sequence, {
          urls: Hx,
          fetchedAtWallMs: Ex
        })
      }
      get(xx) {
        const Ex = this.getFresh(xx);
        return null !== Ex ? Ex : null === this.source || this.unavailable.has(xx) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(xx) {
        return null === this.getFresh(xx) && !this.unavailable.has(xx)
      }
      request(xx) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const Ex = xx.filter((xx => this.needs(xx)));
        Ex.length > 0 && this.fetch(this.source, Ex.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(xx) {
        const Ex = this.entries.get(xx);
        return void 0 === Ex ? null : null === this.source || this.wallNowMs() - Ex.fetchedAtWallMs < this.refreshableAfterMs ? Ex.urls : null
      }
      fetch(xx, Ex) {
        this.inFlight = !0;
        const Hx = this.wallNowMs();
        xx.load(Ex).then((xx => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const Kx = new Set;
          for (const Ex of xx) this.entries.set(Ex.sequence, {
            urls: Ex,
            fetchedAtWallMs: Hx
          }), Kx.add(Ex.sequence);
          for (const Hx of Ex) Kx.has(Hx) || (console.warn(`Replay sequence ${Hx} has no ${this.description}.`), this.unavailable.add(Hx))
        })).catch((xx => {
          console.error(`Failed to fetch the replay's ${this.description}.`, xx), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class vE {
      constructor(xx, Ex, Hx, Kx) {
        let rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          vx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          Bx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : HE;
        this.load = Ex, this.onLoaded = Hx, this.onFailed = Kx, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = BE([]), this.hidden = [], this.destroyed = !1, this.chunks = [...xx].sort(((xx, Ex) => xx.startMs - Ex.startMs)).map((xx => ({
          chunk: xx,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new rE(rx, "telemetry URLs", vx, Bx), this.urls.reset(cE(xx))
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
      update(xx, Ex, Hx) {
        if (null === this.load || this.destroyed) return;
        const Kx = Ex.toPosition(xx),
          rx = Ex.toTime(Kx - 1e4),
          vx = Ex.toTime(Kx + 6e4 * Math.max(1, Hx)),
          Bx = Ex.toTime(Kx + 12e4 * Math.max(1, Hx)),
          ox = this.chunks.filter((xx => "idle" === xx.status && xx.chunk.endMs >= rx && xx.chunk.startMs <= Bx)).sort(((Ex, Hx) => TE(xx, Ex.chunk) - TE(xx, Hx.chunk)));
        this.urls.request(ox.flatMap((xx => {
          var Ex;
          let {
            chunk: Hx
          } = xx;
          return null !== (Ex = Hx.sequence) && void 0 !== Ex ? Ex : []
        })));
        for (const fx of ox) {
          if (this.loading >= 3) return;
          const xx = fx.chunk.startMs <= vx ? this.getUrl(fx.chunk) : null;
          null !== xx && this.startLoad(fx, xx, this.load)
        }
      }
      replaceUrls(xx) {
        this.urls.reset(cE(xx));
        for (const Ex of this.chunks) {
          const Hx = xx.find((xx => xx.startMs === Ex.chunk.startMs && xx.endMs === Ex.chunk.endMs));
          void 0 !== Hx && (Ex.chunk = Hx, "failed" === Ex.status && (Ex.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(xx) {
        var Ex;
        if (void 0 === xx.sequence) return null !== (Ex = xx.url) && void 0 !== Ex ? Ex : null;
        const Hx = this.urls.get(xx.sequence);
        return "string" === typeof Hx ? null : Hx.url
      }
      startLoad(xx, Ex, Hx) {
        xx.status = "loading", xx.attempts++, this.loading++, Hx(Ex).then((Ex => {
          this.destroyed || (xx.status = "loaded", xx.telemetry = Ex, this.merge(), this.onLoaded())
        })).catch((Ex => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${xx.chunk.startMs}-${xx.chunk.endMs}.`, Ex), xx.status = xx.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const xx = function(xx) {
          const Ex = [];
          let Hx = !1;
          for (const Kx of xx) {
            const xx = Ex.at(-1);
            if (null === Kx.telemetry) {
              Hx = !1;
              continue
            }
            const rx = oE(Kx.telemetry, Kx.chunk);
            void 0 !== xx && Hx && Kx.chunk.startMs <= xx.endMs + 1e3 ? (xx.telemetry.push(rx), xx.endMs = Kx.chunk.endMs) : (Ex.push({
              telemetry: [rx],
              endMs: Kx.chunk.endMs
            }), Hx = !0)
          }
          return Ex.map((xx => ({
            telemetry: fE(BE(xx.telemetry), xx.endMs),
            endMs: xx.endMs
          })))
        }(this.chunks);
        this.merged = BE(xx.map((xx => xx.telemetry))), this.hidden = xx.flatMap((xx => function(xx, Ex) {
          const Hx = [];
          let Kx = null;
          for (const {
              atMs: rx,
              event: vx
            }
            of xx.events) "hidden" === vx && null === Kx ? Kx = rx : "visible" === vx && null !== Kx && (Hx.push({
            startMs: Kx,
            endMs: rx
          }), Kx = null);
          return null !== Kx && Hx.push({
            startMs: Kx,
            endMs: Ex
          }), Vx(Hx)
        }(xx.telemetry, xx.endMs)))
      }
    }

    function BE(xx) {
      return {
        inputRecorded: xx.some((xx => xx.keys.length > 0)),
        frames: xx.flatMap((xx => xx.frames)),
        states: xx.flatMap((xx => xx.states)),
        events: xx.flatMap((xx => xx.events)),
        actions: xx.flatMap((xx => xx.actions)),
        keys: xx.flatMap((xx => xx.keys))
      }
    }

    function oE(xx, Ex) {
      const {
        actions: Hx
      } = xx;
      return !xx.inputRecorded || Hx.length > 0 && Hx[0].atMs <= Ex.startMs + 1 ? xx : {
        ...xx,
        actions: [{
          atMs: Ex.startMs,
          bits: 0
        }, ...Hx]
      }
    }

    function fE(xx, Ex) {
      const Hx = xx.actions.at(-1);
      return void 0 === Hx || 0 === Hx.bits ? xx : {
        ...xx,
        actions: [...xx.actions, {
          atMs: Ex,
          bits: 0
        }]
      }
    }

    function cE(xx) {
      return xx.flatMap((xx => {
        let {
          sequence: Ex,
          url: Hx
        } = xx;
        return void 0 === Ex || void 0 === Hx ? [] : [{
          sequence: Ex,
          url: Hx
        }]
      }))
    }

    function TE(xx, Ex) {
      return xx < Ex.startMs ? Ex.startMs - xx : xx > Ex.endMs ? 2 * (xx - Ex.endMs) : 0
    }
    class pE {
      constructor(xx, Ex, Hx, Kx) {
        this.data = xx, this.domClock = Ex, this.timeline = Hx, this.options = Kx, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new vE(xx.telemetryChunks, Kx.loadTelemetryChunk, (() => {
          this.rebuild()
        }), Kx.onTelemetryFailed, Kx.telemetryUrls), this.rebuild()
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
      update(xx, Ex) {
        this.telemetry.update(xx, this.timeline, Ex)
      }
      replaceTelemetryUrls(xx) {
        this.telemetry.replaceUrls(xx)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(xx) {
        return this.telemetry.hiddenRanges.some(hE(xx))
      }
      isVideoGapAt(xx) {
        return this.videoGapRanges.some(hE(xx))
      }
      rebuild() {
        const xx = this.telemetry.telemetry,
          Ex = this.telemetry.hiddenRanges;
        var Hx, Kx;
        this.videoGapRanges = Wx(xx.frames, this.data.videoSegments, Ex), null !== this.activity && (Hx = this.activity.hidden, Kx = Ex, Hx.length === Kx.length && Hx.every(((xx, Ex) => xx.startMs === Kx[Ex].startMs && xx.endMs === Kx[Ex].endMs))) || (this.activity = {
          hidden: Ex,
          Ph: xE(this.data.domEvents, this.domClock, Ex)
        }), this.inactiveRangeList = function(xx, Ex, Hx, Kx) {
          const rx = [...Ex];
          if (xx.length > 0) {
            let Ex = Hx.startMs;
            for (const vx of [...xx, {
                startMs: Hx.endMs,
                endMs: Hx.endMs
              }]) {
              const xx = vx.startMs - 1e3;
              xx - Ex >= Kx && rx.push({
                startMs: Ex,
                endMs: xx
              }), Ex = Math.max(Ex, vx.endMs)
            }
          }
          return Vx(rx).filter((xx => xx.endMs - xx.startMs >= Kx))
        }(this.activity.Ph, Ex, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(xx) {
          const {
            timeline: Ex
          } = xx;
          return [...EE(xx.domEvents, xx.domClock), ...xx.telemetry.events.filter((xx => {
            let {
              event: Ex
            } = xx;
            return "contextLost" === Ex
          })).map((xx => {
            let {
              atMs: Ex
            } = xx;
            return {
              kind: "graphicsCrash",
              atMs: Ex
            }
          })), ...xx.hidden.map((xx => ({
            kind: "hidden",
            atMs: xx.startMs,
            endMs: xx.endMs
          }))), ...xx.extraMarkers].filter((xx => xx.atMs >= Ex.startMs && xx.atMs <= Ex.endMs && (Ex.contains(xx.atMs) || Ex.contains(xx.atMs - 1)))).sort(((xx, Ex) => xx.atMs - Ex.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: xx,
          extraMarkers: this.data.markers,
          hidden: Ex,
          timeline: this.timeline
        })
      }
    }

    function hE(xx) {
      return Ex => xx >= Ex.startMs && xx < Ex.endMs
    }
    class PE {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (xx, Ex, Hx) => {
            let {
              replayer: Kx
            } = Hx;
            this.record(xx), Ex && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(Kx)
            })))
          }
        }
      }
      settle(xx) {
        const Ex = xx.iframe.contentDocument;
        if (null === Ex || void 0 === Ex || !Ex.documentElement.classList.contains("rrweb-paused")) return;
        const Hx = xx.getMetaData().startTime + xx.getCurrentTime();
        ! function(xx, Ex, Hx, Kx) {
          for (const rx of xx) {
            const xx = rx.effect,
              vx = Hx.get(Ex.getId(xx.target)),
              Bx = void 0 === vx ? 1 / 0 : Kx - vx,
              ox = Math.min(Math.max(Bx, Number(rx.currentTime)), Number(xx.getComputedTiming().endTime));
            Number.isFinite(ox) && (rx.currentTime = ox)
          }
        }(Ex.getAnimations(), xx.getMirror(), this.addedAt, Hx)
      }
      record(xx) {
        if (xx.type === gx.d.FullSnapshot) this.addedAt.clear();
        else if (xx.type === gx.d.IncrementalSnapshot && xx.data.source === gx.f.Mutation) {
          for (const {
              id: Ex
            }
            of xx.data.removes) this.addedAt.delete(Ex);
          for (const {
              node: Ex
            }
            of xx.data.adds) this.addedAt.set(Ex.id, xx.timestamp)
        }
      }
    }
    const ZE = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      jE = new Set(["srcset", "imagesrcset"]),
      YE = new Set(["to", "from", "by", "values"]),
      SE = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      dE = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      GE = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      uE = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      aE = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      RE = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      tE = /^data:image\/(?!svg)/i,
      AE = "about:invalid";

    function bE(xx, Ex) {
      let {
        hosts: Hx
      } = Ex, Kx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const rx = xx.trim();
      if (/[\\\u0000-\u001f]/.test(rx)) return !1;
      if (!RE.test(rx)) return !0;
      let vx;
      try {
        vx = new URL(rx.startsWith("//") ? `https:${rx}` : rx)
      } catch {
        return !1
      }
      return "data:" === vx.protocol ? Kx ? "text/css" !== rx.slice(5).split(/[,;]/)[0].trim().toLowerCase() : tE.test(rx) : "blob:" === vx.protocol || ("http:" === vx.protocol || "https:" === vx.protocol) && Hx.some((xx => vx.hostname === xx || vx.hostname.endsWith(`.${xx}`)))
    }

    function QE(xx, Ex) {
      return xx.replace(dE, (function(xx) {
        for (var Hx = arguments.length, Kx = new Array(Hx > 1 ? Hx - 1 : 0), rx = 1; rx < Hx; rx++) Kx[rx - 1] = arguments[rx];
        if (bE(Kx.slice(0, 7).find((xx => "string" === typeof xx)), Ex, !0)) return xx;
        const vx = xx.slice(0, 4).toLowerCase();
        return "url(" === vx ? `url("${AE}")` : "@imp" === vx ? `@import "${AE}"` : `"${AE}"`
      }))
    }

    function nE(xx) {
      return aE.test(xx.replace(dE, '""'))
    }

    function wE(xx) {
      let Ex = "between";
      for (let Hx = 0; Hx < xx.length; Hx++) {
        const Kx = xx[Hx];
        if ("/" === Kx && "*" === xx[Hx + 1]) {
          if (Hx = xx.indexOf("*/", Hx + 2), -1 === Hx) return "open";
          Hx++, Ex = "between"
        } else if ('"' === Kx || "'" === Kx) {
          for (Hx++; Hx < xx.length && xx[Hx] !== Kx && !/[\n\r\f]/.test(xx[Hx]); Hx++) "\\" === xx[Hx] && Hx++;
          if (Hx >= xx.length) return "open";
          Ex = "token"
        } else "\\" === Kx ? (Hx++, Ex = "token") : ";" === Kx || "{" === Kx || "}" === Kx ? Ex = "between" : /\s/.test(Kx) || (Ex = "token")
      }
      return Ex
    }

    function DE(xx, Ex) {
      const Hx = QE(xx, Ex);
      if (nE(Hx) || "open" === wE(Hx)) return "";
      if (!Hx.includes("\\")) return Hx;
      const Kx = function(xx) {
        return xx.replace(uE, ((xx, Ex, Hx) => void 0 !== Ex ? String.fromCodePoint(Math.min(parseInt(Ex, 16), 1114111)) : null !== Hx && void 0 !== Hx ? Hx : ""))
      }(Hx);
      return QE(Kx, Ex) !== Kx || nE(Kx) ? "" : Hx
    }

    function FE(xx, Ex) {
      const Hx = GE.test(xx) ? DE(xx, Ex) : xx;
      return Hx.split("/* rr_split */").every((xx => "between" === wE(xx))) ? Hx : ""
    }

    function XE(xx, Ex, Hx) {
      if ("string" === typeof Ex) {
        const Kx = xx.toLowerCase();
        if (SE.has(Kx)) return null;
        if (jE.has(Kx)) return function(xx, Ex) {
          return xx.split(",").every((xx => {
            const Hx = xx.trim().split(/\s+/)[0];
            return void 0 === Hx || "" === Hx || bE(Hx, Ex)
          }))
        }(Ex, Hx) ? Ex : null;
        if (YE.has(Kx)) {
          return Ex.split(";").every((xx => bE(xx, Hx))) ? XE("", Ex, Hx) : null
        }
        return ZE.has(Kx) ? bE(Ex, Hx) ? Ex : null : "_csstext" === Kx ? FE(Ex, Hx) : GE.test(Ex) ? DE(Ex, Hx) : Ex
      }
      if (Array.isArray(Ex)) return Ex.map((xx => XE("", xx, Hx)));
      if (null !== Ex && "object" === typeof Ex) {
        const Kx = "style" === xx.toLowerCase(),
          rx = {};
        for (const [xx, Bx] of Object.entries(Ex)) rx[xx] = XE(Kx ? "" : xx, Bx, Hx);
        const {
          id: vx
        } = rx;
        if ("number" === typeof vx && Hx.styleTextIds.has(vx))
          for (const xx of ["textContent", "value"]) {
            const Ex = rx[xx];
            "string" === typeof Ex && (rx[xx] = FE(Ex, Hx))
          }
        return rx
      }
      return Ex
    }

    function qE(xx, Ex) {
      const Hx = (xx, Kx) => {
        if (null === xx || "object" !== typeof xx) return;
        const rx = xx;
        if (Ex(rx, Kx), Array.isArray(rx.childNodes))
          for (const Ex of rx.childNodes) Hx(Ex, rx.id)
      };
      for (const Kx of xx) {
        const xx = Kx.data;
        if (Kx.type === gx.d.FullSnapshot) Hx(null === xx || void 0 === xx ? void 0 : xx.node, null);
        else if (Kx.type === gx.d.IncrementalSnapshot && Array.isArray(null === xx || void 0 === xx ? void 0 : xx.adds))
          for (const Ex of xx.adds) Hx(null === Ex || void 0 === Ex ? void 0 : Ex.node, null === Ex || void 0 === Ex ? void 0 : Ex.parentId)
      }
    }

    function gE(xx) {
      const Ex = new Set,
        Hx = [];
      qE(xx, ((xx, Kx) => {
        let {
          id: rx,
          tagName: vx
        } = xx;
        "number" === typeof rx && ("string" === typeof vx && "style" === vx.toLowerCase() && Ex.add(rx), Hx.push({
          id: rx,
          parentId: Kx
        }))
      }));
      const Kx = new Set;
      for (const {
          id: rx,
          parentId: vx
        }
        of Hx) "number" === typeof vx && Ex.has(vx) && Kx.add(rx);
      return Kx
    }
    const VE = {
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
      IE = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      lE = "(min-width: 0px)",
      yE = "(not (min-width: 0px))",
      UE = /@media\b[^{;]*/gi,
      kE = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      ME = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      JE = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function eE(xx) {
      const Ex = xx.attributes,
        Hx = null === Ex || void 0 === Ex ? void 0 : Ex.rel,
        Kx = null === Ex || void 0 === Ex ? void 0 : Ex.href;
      return "link" === xx.tagName && "string" === typeof Hx && Hx.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof Kx ? Kx : null
    }

    function mE(xx) {
      const Ex = new Map;
      qE(xx, (xx => {
        const Hx = eE(xx);
        null !== Hx && Ex.set(xx.id, Hx)
      }));
      const Hx = new Map;
      for (const rx of xx) {
        const xx = rx.data;
        if (rx.type === gx.d.IncrementalSnapshot && (null === xx || void 0 === xx ? void 0 : xx.source) === gx.f.Mutation)
          for (const rx of null !== (Kx = xx.attributes) && void 0 !== Kx ? Kx : []) {
            var Kx;
            const xx = rx.attributes._cssText,
              vx = Ex.get(rx.id);
            "string" !== typeof xx || void 0 === vx || Hx.has(vx) || Hx.set(vx, xx)
          }
      }
      return Hx
    }

    function LE(xx, Ex, Hx) {
      var Kx;
      if ("string" === typeof xx) {
        if (!Ex) return xx;
        const Kx = function(xx) {
          return xx.replace(ME, "$1-webkit-mask-clip: $3; $2")
        }(xx);
        return null === Hx.pointer ? Kx : function(xx, Ex) {
          return xx.replace(UE, (xx => xx.replace(kE, ((xx, Hx, Kx) => {
            const rx = Hx.toLowerCase(),
              vx = VE[Ex][rx];
            if (void 0 === Kx) return "none" === vx ? yE : lE;
            const Bx = Kx.toLowerCase();
            return IE[rx].includes(Bx) ? Bx === vx ? lE : yE : xx
          }))))
        }(Kx, Hx.pointer)
      }
      if (Array.isArray(xx)) {
        let Ex = !1;
        const Kx = xx.map((xx => {
          const Kx = LE(xx, !1, Hx);
          return Ex ||= Kx !== xx, Kx
        }));
        return Ex ? Kx : xx
      }
      if (null === xx || "object" !== typeof xx) return xx;
      const rx = function(xx, Ex) {
          const Hx = xx.attributes,
            Kx = eE(xx),
            rx = null !== Kx && void 0 === (null === Hx || void 0 === Hx ? void 0 : Hx._cssText) ? Ex.sheets.get(Kx) : void 0;
          return void 0 === rx ? xx : {
            ...xx,
            attributes: {
              ...Hx,
              _cssText: rx
            }
          }
        }(xx, Hx),
        {
          id: vx
        } = rx,
        Bx = "number" === typeof vx && Hx.styleTextIds.has(vx);
      let ox = null;
      for (const [fx, cx] of Object.entries(rx)) {
        const xx = LE(cx, JE.has(fx) || Bx && ("textContent" === fx || "value" === fx), Hx);
        xx !== cx && (ox ??= {
          ...rx
        }, ox[fx] = xx)
      }
      return null !== (Kx = ox) && void 0 !== Kx ? Kx : rx
    }
    const OE = "brv-styles",
      WE = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      iE = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${WE.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class zE {
      static create(xx, Ex, Hx, Kx, rx, vx, Bx, ox) {
        if (!Ex.some((xx => xx.type === gx.d.FullSnapshot))) return null;
        const fx = function(xx, Ex) {
          const Hx = {
            sheets: mE(xx),
            styleTextIds: gE(xx),
            pointer: Ex
          };
          return xx.map((xx => {
            if (xx.type !== gx.d.FullSnapshot && xx.type !== gx.d.IncrementalSnapshot) return xx;
            const Ex = LE(xx.data, !1, Hx);
            return Ex === xx.data ? xx : {
              ...xx,
              data: Ex
            }
          }))
        }(function(xx, Ex) {
          const Hx = {
            hosts: Ex,
            styleTextIds: gE(xx)
          };
          return xx.map((xx => xx.type === gx.d.Meta ? xx : {
            ...xx,
            data: XE("data", xx.data, Hx)
          }))
        }(Ex, vx), Hx);
        return new zE(xx, fx, Kx, rx, Bx, ox)
      }
      constructor(xx, Ex, Hx, Kx, rx, vx) {
        var Bx, ox, fx, cx;
        this.domClock = Hx, this.canvasSelectors = Kx, this.videoLayer = rx, this.replayer = void 0, this.pausedAnimations = new PE, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (Bx = null === (ox = Ex[0]) || void 0 === ox ? void 0 : ox.timestamp) && void 0 !== Bx ? Bx : 0, this.lastDomMs = null !== (fx = null === (cx = Ex.at(-1)) || void 0 === cx ? void 0 : cx.timestamp) && void 0 !== fx ? fx : 0, this.replayer = new gx.k(Ex, {
          root: xx,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: WE
        }), this.replayer.on("resize", (xx => {
          const {
            width: Ex,
            height: Hx
          } = xx;
          vx({
            width: Ex,
            height: Hx
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(xx, Ex) {
        const Hx = this.domOffsetAt(xx);
        Ex ? this.replayer.play(Hx) : this.replayer.pause(Hx), this.lastDomCheckMs = performance.now()
      }
      update(xx, Ex, Hx) {
        Hx - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = Hx, this.placeVideoOverCanvas()), Ex && Hx - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = Hx, this.checkDrift(xx))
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
        const Ex = this.domOffsetAt(xx);
        Ex >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - Ex) > 400 && this.replayer.play(Ex)
      }
      placeVideoOverCanvas() {
        const xx = this.replayer.iframe.contentDocument,
          Ex = null === xx ? null : function(xx, Ex) {
            for (const Hx of Ex) {
              const Ex = xx.querySelector(Hx);
              if (null !== Ex) return Ex
            }
            return null
          }(xx, this.canvasSelectors),
          Hx = this.videoLayer.element;
        null !== Ex ? (Hx.previousSibling !== Ex && Ex.after(Hx), Hx.style.display = "", Hx.style.left = `${Ex.offsetLeft}px`, Hx.style.top = `${Ex.offsetTop}px`, Hx.style.width = `${Ex.offsetWidth}px`, Hx.style.height = `${Ex.offsetHeight}px`) : Hx.style.display = "none"
      }
    }
    const NE = {
      width: 1280,
      height: 720
    };
    class CE {
      constructor(xx, Ex) {
        this.root = xx, this.onViewportChanged = Ex, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", xx.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(xx)
      }
      setViewport(xx) {
        var Ex;
        null === xx || xx.width <= 0 || xx.height <= 0 || xx.width === (null === (Ex = this.viewport) || void 0 === Ex ? void 0 : Ex.width) && xx.height === this.viewport.height || (this.viewport = xx, this.element.style.width = `${xx.width}px`, this.element.style.height = `${xx.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var xx;
        const Ex = null !== (xx = this.viewport) && void 0 !== xx ? xx : NE,
          Hx = this.root.getBoundingClientRect(),
          Kx = Math.min(Hx.width / Ex.width, Hx.height / Ex.height),
          rx = (Hx.width - Ex.width * Kx) / 2,
          vx = (Hx.height - Ex.height * Kx) / 2;
        this.element.style.transform = `translate(${rx}px, ${vx}px) scale(${Kx})`
      }
    }
    class sE {
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : HE;
        this.urls = void 0, this.urls = new rE(xx, "video URLs", Ex, Hx)
      }
      reset(xx) {
        this.urls.reset(xx.flatMap((xx => {
          var Ex;
          return null !== (Ex = function(xx) {
            return "url" in xx ? null === xx.url ? null : {
              sequence: xx.sequence,
              url: xx.url
            } : void 0 === xx.partUrls ? null : {
              sequence: xx.sequence,
              partUrls: xx.partUrls
            }
          }(xx)) && void 0 !== Ex ? Ex : []
        })))
      }
      get(xx) {
        return this.urls.get(xx)
      }
      update(xx, Ex, Hx) {
        this.urls.request(function(xx, Ex, Hx, Kx) {
          return xx.filter((xx => xx.endMs > Ex && xx.startMs < Ex + Hx && Kx(xx.sequence))).map((xx => xx.sequence))
        }(xx, Ex, 12e4 * Math.max(1, Hx), (xx => this.urls.needs(xx))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function xH(xx, Ex, Hx) {
      const Kx = [];
      let rx = xx.length,
        vx = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, xx.length)
      }, (() => (async () => {
        for (; vx < rx;) {
          const ox = vx++;
          try {
            Kx[ox] = await Ex(xx[ox], Hx)
          } catch (Bx) {
            if (Hx.aborted) throw Bx;
            console.warn(`Replay video part ${ox} failed to load; playing the parts before it.`, Bx), rx = Math.min(rx, ox)
          }
        }
      })()))), Kx.slice(0, rx)
    }

    function EH(xx) {
      const Ex = [];
      let Hx = 0;
      for (const Tx of xx) Ex.push(Hx), Hx += Tx.byteLength;
      let Kx = 0;
      const rx = Hx => {
          for (; Ex[Kx] > Hx;) Kx--;
          for (; Kx + 1 < Ex.length && Ex[Kx + 1] <= Hx;) Kx++;
          return xx[Kx][Hx - Ex[Kx]]
        },
        vx = xx => rx(xx) * 2 ** 24 + 65536 * rx(xx + 1) + 256 * rx(xx + 2) + rx(xx + 3);
      let Bx = 0,
        ox = !1,
        fx = !1,
        cx = 0;
      for (; Bx + 8 <= Hx;) {
        const xx = String.fromCharCode(rx(Bx + 4), rx(Bx + 5), rx(Bx + 6), rx(Bx + 7));
        let Ex = vx(Bx);
        if (1 === Ex) {
          if (Bx + 16 > Hx) break;
          Ex = vx(Bx + 8) * 2 ** 32 + vx(Bx + 12)
        } else 0 === Ex && (Ex = Hx - Bx);
        if (Ex < 8 || Bx + Ex > Hx) break;
        Bx += Ex, "moov" === xx ? ox = !0 : "moof" === xx ? fx = !0 : "mdat" === xx && fx ? (fx = !1, cx = Bx) : !fx && cx > 0 && (cx = Bx)
      }
      return ox && cx > 0 ? cx : null
    }
    async function HH(xx, Ex) {
      const Hx = await fetch(xx, {
        signal: Ex
      });
      if (!Hx.ok) throw new Error(`HTTP ${Hx.status}`);
      return Hx.arrayBuffer()
    }
    class KH {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : HH,
          Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = xx, this.capacity = Ex, this.blobs = new Map
      }
      get(xx, Ex) {
        const Hx = rH(xx, Ex),
          Kx = this.blobs.get(Hx);
        return void 0 === Kx ? null : (this.remember(Hx, Kx), Kx)
      }
      async load(xx, Ex, Hx) {
        const Kx = await xH(Ex, this.fetchPart, Hx),
          rx = function(xx) {
            const Ex = xx.map((xx => new Uint8Array(xx))),
              Hx = EH(Ex);
            return null === Hx ? null : new Blob(function(xx, Ex) {
              const Hx = [];
              let Kx = Ex;
              for (const rx of xx) {
                if (Kx <= 0) break;
                Hx.push(rx.byteLength <= Kx ? rx : rx.subarray(0, Kx)), Kx -= rx.byteLength
              }
              return Hx
            }(Ex, Hx), {
              type: "video/mp4"
            })
          }(Kx);
        return null !== rx && Kx.length === Ex.length && this.remember(rH(xx, Ex.length), rx), rx
      }
      remember(xx, Ex) {
        this.blobs.delete(xx), this.blobs.set(xx, Ex), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function rH(xx, Ex) {
      return `${xx}/${Ex}`
    }

    function vH(xx) {
      const Ex = function(xx) {
        return xx.map(((Ex, Hx) => {
          const Kx = xx[Hx + 1];
          return void 0 === Kx ? Ex.endMs : Math.min(Ex.endMs, Kx.startMs)
        }))
      }(xx);
      return xx.map(((xx, Hx) => ({
        ...xx,
        endMs: Ex[Hx]
      }))).filter((xx => xx.endMs > xx.startMs))
    }

    function BH(xx, Ex) {
      let Hx = 0,
        Kx = xx.length - 1;
      for (; Hx <= Kx;) {
        const rx = Hx + Kx >> 1,
          vx = xx[rx];
        if (Ex < vx.startMs) Kx = rx - 1;
        else {
          if (!(Ex >= vx.endMs)) return vx;
          Hx = rx + 1
        }
      }
      return null
    }

    function oH(xx, Ex) {
      return (Ex - xx.startMs) / 1e3
    }

    function fH(xx) {
      return Math.max(.4, .1 * xx)
    }

    function cH(xx) {
      return Math.max(.0625, Math.min(16, xx))
    }
    class TH {
      constructor(xx, Ex, Hx, Kx, rx, vx, Bx) {
        this.still = Ex, this.clock = Hx, this.frameDurationS = Kx, this.wallNowMs = rx, this.onLoadFailed = Bx, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new KH, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = vH(xx), this.segmentUrls = new sE(vx), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(xx) {
        var Ex, Hx;
        const Kx = null !== (Ex = null !== (Hx = BH(this.segments, xx)) && void 0 !== Hx ? Hx : this.segments.find((Ex => Ex.startMs > xx))) && void 0 !== Ex ? Ex : this.segments.at(-1);
        return void 0 === Kx ? null : {
          width: Kx.width,
          height: Kx.height
        }
      }
      failedAt(xx) {
        const Ex = BH(this.segments, xx);
        return null !== Ex && this.failed.has(Ex.sequence)
      }
      replaceSegments(xx, Ex) {
        for (const Hx of this.slots.values()) this.release(Hx);
        this.slots.clear(), this.failed.clear(), this.segments = vH(xx), this.segmentUrls.reset(this.segments), this.still = Ex
      }
      update(xx) {
        var Ex, Hx;
        this.segmentUrls.update(this.segments, xx, this.clock.speed);
        const Kx = BH(this.segments, xx),
          rx = function(xx, Ex) {
            const Hx = xx.find((xx => xx.startMs > Ex));
            return void 0 === Hx ? null : Hx.startMs - Ex <= ("parts" in Hx ? 15e3 : 8e3) ? Hx : null
          }(this.segments, xx);
        this.evictExcept([Kx, rx, null !== (Ex = null === (Hx = this.shown) || void 0 === Hx ? void 0 : Hx.segment) && void 0 !== Ex ? Ex : null]), null !== rx && this.getSlot(rx), this.showStill(null === Kx ? function(xx, Ex, Hx) {
          if (null === Ex) return null;
          const Kx = xx.at(-1);
          return void 0 === Kx ? Hx >= Ex.atMs - 1e4 ? Ex : null : Hx >= Kx.endMs && Math.abs(Ex.atMs - Kx.endMs) <= 1e4 ? Ex : null
        }(this.segments, this.still, xx) : null);
        const vx = null === Kx ? null : this.getSlot(Kx);
        if (null !== vx) {
          this.sync(vx, oH(vx.segment, xx)), vx.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !vx.video.seeking && this.show(vx);
          for (const xx of this.slots.values()) xx === vx || xx.video.paused || xx.video.pause()
        } else {
          null === Kx && this.show(null);
          for (const xx of this.slots.values()) xx.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: xx,
          sumAbsDriftMs: Ex,
          maxAbsDriftMs: Hx,
          withinOneFrame: Kx,
          seeks: rx
        } = this.stats;
        return {
          frames: xx,
          meanAbsDriftMs: 0 === xx ? 0 : Ex / xx,
          maxAbsDriftMs: Hx,
          withinOneFrame: 0 === xx ? 1 : Kx / xx,
          seeks: rx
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
      sync(xx, Ex) {
        const {
          video: Hx
        } = xx;
        if (Hx.seeking) return;
        const {
          playing: Kx,
          speed: rx
        } = this.clock, vx = Kx && rx < 16, Bx = function(xx) {
          let {
            targetS: Ex,
            currentS: Hx,
            playing: Kx,
            speed: rx,
            frameDurationS: vx
          } = xx;
          const Bx = Hx - Ex;
          if (!Kx) return Math.abs(Bx) > vx / 2 ? {
            kind: "seek",
            mediaTimeS: Ex
          } : {
            kind: "none"
          };
          if (Math.abs(Bx) > fH(rx)) return {
            kind: "seek",
            mediaTimeS: Ex
          };
          if (Math.abs(Bx) < vx / 4) return {
            kind: "rate",
            playbackRate: cH(rx)
          };
          const ox = rx - Bx / .5;
          return {
            kind: "rate",
            playbackRate: cH(Math.max(.5 * rx, Math.min(1.5 * rx, ox)))
          }
        }({
          targetS: Ex,
          currentS: Hx.currentTime,
          playing: vx,
          speed: rx,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === Bx.kind) {
          const Ex = this.seekLatencyS * rx,
            ox = Kx ? vx ? Math.min(Ex, fH(rx) / 2) : Ex : 0;
          xx.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, vx && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), Hx.currentTime = Math.max(0, Bx.mediaTimeS + ox)
        } else "rate" === Bx.kind && Math.abs(Hx.playbackRate - Bx.playbackRate) > .001 && (Hx.playbackRate = Bx.playbackRate);
        vx && Hx.paused && Hx.currentTime < Hx.duration ? (Hx.playbackRate = cH(rx), Hx.play().catch((xx => {
          console.warn("Replay video refused to play.", xx)
        }))) : vx || Hx.paused || Hx.pause()
      }
      getSlot(xx) {
        const Ex = this.slots.get(xx.sequence);
        if (void 0 !== Ex) return Ex;
        const Hx = "parts" in xx ? this.blobs.get(xx.sequence, xx.parts) : null,
          Kx = null === Hx ? this.segmentUrls.get(xx.sequence) : null;
        if ("pending" === Kx) return null;
        if ("failed" === Kx) return this.failed.has(xx.sequence) || (console.error(`Replay video segment ${xx.sequence} has no URLs to load.`), this.markFailed(xx)), null;
        const rx = document.createElement("video");
        rx.className = "brv-video", rx.muted = !0, rx.playsInline = !0, rx.preload = "auto", rx.disablePictureInPicture = !0;
        const vx = {
          segment: xx,
          video: rx,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== Hx ? this.playBlob(vx, Hx) : null !== Kx && ("url" in Kx ? rx.src = Kx.url : this.loadParts(vx, Kx.partUrls)), rx.addEventListener("seeked", (() => {
          if (null !== vx.seekStartedWallMs) {
            const xx = (this.wallNowMs() - vx.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, xx), vx.seekStartedWallMs = null
          }
        })), rx.addEventListener("loadeddata", (() => {
          this.slots.get(xx.sequence) === vx && this.failed.delete(xx.sequence)
        })), rx.addEventListener("error", (() => {
          this.slots.get(xx.sequence) === vx && (console.error(`Replay video segment ${xx.sequence} failed to load.`, rx.error), this.markFailed(xx))
        })), this.watchFrames(vx), this.element.appendChild(rx), this.slots.set(xx.sequence, vx), vx
      }
      loadParts(xx, Ex) {
        this.blobs.load(xx.segment.sequence, Ex, xx.abort.signal).then((Ex => {
          if (this.slots.get(xx.segment.sequence) === xx) return null === Ex ? (console.error(`Replay video segment ${xx.segment.sequence} has no playable parts.`), void this.markFailed(xx.segment)) : void this.playBlob(xx, Ex)
        }), (Ex => {
          this.slots.get(xx.segment.sequence) === xx && (console.error(`Replay video segment ${xx.segment.sequence} failed to load.`, Ex), this.markFailed(xx.segment))
        }))
      }
      playBlob(xx, Ex) {
        xx.objectUrl = URL.createObjectURL(Ex), xx.video.src = xx.objectUrl
      }
      markFailed(xx) {
        this.failed.add(xx.sequence), this.onLoadFailed()
      }
      showStill(xx) {
        const Ex = null !== xx && xx.url !== this.failedStillUrl ? xx : null;
        null !== Ex && this.stillImage.getAttribute("src") !== Ex.url && (this.stillImage.src = Ex.url);
        const Hx = null !== Ex && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        Hx !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", Hx), this.stillShown = Hx)
      }
      show(xx) {
        var Ex;
        this.shown !== xx && (null === (Ex = this.shown) || void 0 === Ex || Ex.video.classList.remove("brv-video-shown"), null === xx || void 0 === xx || xx.video.classList.add("brv-video-shown"), this.shown = xx)
      }
      evictExcept(xx) {
        for (const [Ex, Hx] of this.slots) xx.includes(Hx.segment) || (this.release(Hx), this.slots.delete(Ex))
      }
      release(xx) {
        this.shown === xx && (this.shown = null), xx.abort.abort(), xx.video.pause(), xx.video.removeAttribute("src"), xx.video.load(), xx.video.remove(), null !== xx.objectUrl && URL.revokeObjectURL(xx.objectUrl)
      }
      watchFrames(xx) {
        const {
          video: Ex
        } = xx;
        if ("function" !== typeof Ex.requestVideoFrameCallback) return;
        const Hx = (Kx, rx) => {
          if (!this.slots.has(xx.segment.sequence)) return;
          const vx = Ex.ownerDocument.defaultView,
            Bx = null === vx ? 0 : vx.performance.timeOrigin - performance.timeOrigin,
            ox = oH(xx.segment, this.clock.timeAtWall(rx.expectedDisplayTime + Bx)),
            fx = this.lastPresented,
            cx = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== fx && fx.slot === xx && cx && this.clock.playing && rx.mediaTime > fx.mediaTimeS) {
            const xx = Math.abs(function(xx, Ex, Hx) {
              return Hx < xx ? 1e3 * (Hx - xx) : 1e3 * Math.max(0, Hx - Ex)
            }(fx.mediaTimeS, rx.mediaTime, fx.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += xx, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, xx), xx <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: xx,
            mediaTimeS: rx.mediaTime,
            clockMediaTimeS: ox
          }, Ex.requestVideoFrameCallback(Hx)
        };
        Ex.requestVideoFrameCallback(Hx)
      }
    }
    const pH = 1 / 30,
      hH = ["#noa-canvas", "#noa-container"];
    class PH {
      constructor(xx, Ex) {
        var Hx, Kx, rx, vx, Bx, ox, fx, cx;
        let Tx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.zp = () => {
          this.frame = requestAnimationFrame(this.zp);
          const xx = performance.now();
          this.applySkips();
          const Ex = this.clock.timeMs();
          this.annotations.update(Ex, this.clock.speed), this.videoLayer.update(Ex), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(Ex)) : this.domLayer.update(Ex, this.clock.playing, xx);
          const Hx = this.getState();
          (null === this.lastState || function(xx, Ex) {
            return Object.keys(xx).some((Hx => "positionMs" === Hx ? Math.floor(xx.positionMs / 1e3) !== Math.floor(Ex.positionMs / 1e3) : xx[Hx] !== Ex[Hx]))
          }(Hx, this.lastState)) && this.emitState(Hx)
        };
        const px = () => performance.now();
        this.lowFps = null !== (Hx = Tx.lowFps) && void 0 !== Hx ? Hx : 25;
        const hx = new Mx(Ex.domEvents);
        this.timeline = new Ix(Ex.windows.length > 0 ? Ex.windows : [yx(Ex, hx)]), this.chapters = [...Ex.chapters].sort(((xx, Ex) => xx.startMs - Ex.startMs)), this.annotations = new pE(Ex, hx, this.timeline, {
          inactivityThresholdMs: null !== (Kx = Tx.inactivityThresholdMs) && void 0 !== Kx ? Kx : 1e4,
          loadTelemetryChunk: null !== (rx = Tx.loadTelemetryChunk) && void 0 !== rx ? rx : null,
          telemetryUrls: null !== (vx = Tx.telemetryUrls) && void 0 !== vx ? vx : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new KE(null !== (Bx = Tx.refreshUrls) && void 0 !== Bx ? Bx : null, (xx => {
          this.videoLayer.replaceSegments(lx(xx.videoSegments), xx.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(xx.telemetryChunks)
        })), this.clock = new Ux(this.timeline.startMs, px), this.stage = new CE(xx, (() => {
          var xx;
          null === (xx = this.domLayer) || void 0 === xx || xx.invalidateCanvasRect()
        })), this.videoLayer = new TH(lx(Ex.videoSegments), Ex.still, this.clock, pH, px, null !== (ox = Tx.segmentUrls) && void 0 !== ox ? ox : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = zE.create(this.stage.element, Ex.domEvents, Ex.recordedPointer, hx, null !== (fx = Tx.canvasSelectors) && void 0 !== fx ? fx : hH, null !== (cx = Tx.resourceHosts) && void 0 !== cx ? cx : [], this.videoLayer, (xx => {
          this.stage.setViewport(xx)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.zp()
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
        this.clock.pause(), this.seekBy(xx * pH * 1e3)
      }
      setSpeed(xx) {
        var Ex;
        this.clock.setSpeed(xx), null === (Ex = this.domLayer) || void 0 === Ex || Ex.setSpeed(xx), this.emit()
      }
      setSkipInactive(xx) {
        this.skipInactive = xx, this.emit()
      }
      goToChapter(xx) {
        const Ex = this.clock.timeMs(),
          Hx = 1 === xx ? this.chapters.find((xx => xx.startMs > Ex + 500)) : this.chapters.findLast((xx => xx.startMs < Ex - 2e3));
        void 0 !== Hx && this.seekToTime(Hx.startMs)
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
        const Ex = this.clock.timeMs(),
          Hx = this.timeline.nextPlayableTime(Ex);
        if (null === Hx) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const Kx = this.skipInactive ? this.annotations.inactiveRanges.find((xx => Hx >= xx.startMs && Hx < xx.endMs - 500)) : void 0,
          rx = null !== (xx = null === Kx || void 0 === Kx ? void 0 : Kx.endMs) && void 0 !== xx ? xx : Hx;
        rx !== Ex && this.seekToTime(rx)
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
        for (const Ex of this.listeners) Ex(xx)
      }
    }
    const ZH = 2500,
      jH = 5;

    function YH(xx) {
      let {
        label: Ex,
        held: Hx,
        wide: Kx = !1
      } = xx;
      return (0, Yx.jsx)("span", {
        className: `brv-key${Hx?" brv-key-held":""}${Kx?" brv-key-wide":""}`,
        children: Ex
      })
    }
    const SH = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function dH(xx) {
      const [Ex, Hx] = (0, Kx.useState)({
        bits: 0,
        presses: []
      });
      return (0, Kx.useEffect)((() => {
        let Ex = 0,
          Kx = "";
        const rx = () => {
          Ex = requestAnimationFrame(rx);
          const vx = xx.timeline.toTime(xx.getPositionMs()),
            {
              actions: Bx,
              keys: ox
            } = xx.input,
            hx = function(xx, Ex) {
              const Hx = cx(xx, Ex);
              return Hx < 0 ? 0 : xx[Hx].bits
            }(Bx, vx),
            Px = function(xx, Ex, Hx, Kx) {
              const rx = Math.floor(Ex / Hx) * Hx,
                vx = new Map;
              for (let Bx = cx(xx, rx + Hx); Bx >= 0 && xx[Bx].atMs >= rx; Bx--) {
                const Ex = xx[Bx];
                if (!Ex.down || !Ex.inPlay || Ex.atMs === rx + Hx) continue;
                const Kx = {
                    code: Ex.code,
                    unbound: fx(Ex)
                  },
                  ox = Tx(Kx),
                  cx = vx.get(ox);
                void 0 === cx ? vx.set(ox, {
                  key: Kx,
                  presses: 1
                }) : cx.presses++
              }
              return [...vx].sort(((xx, Ex) => px([xx[0], xx[1].presses], [Ex[0], Ex[1].presses]))).slice(0, Kx).map((xx => {
                let [, {
                  key: Ex
                }] = xx;
                return Ex
              }))
            }(ox, vx, ZH, jH),
            Zx = `${hx};${Px.map((xx=>Tx(xx))).join(",")}`;
          Zx !== Kx && (Kx = Zx, Hx({
            bits: hx,
            presses: Px
          }))
        };
        return rx(), () => {
          cancelAnimationFrame(Ex)
        }
      }), [xx]), Ex
    }

    function GH(xx) {
      let {
        controller: Ex,
        labels: Hx
      } = xx;
      const {
        bits: Kx,
        presses: rx
      } = dH(Ex), vx = xx => function(xx, Ex) {
        return 0 !== (xx & 1 << Bx.indexOf(Ex))
      }(Kx, xx);
      return (0, Yx.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, Yx.jsx)("div", {
          className: "brv-input-slot",
          children: rx.map((xx => {
            const Ex = Px(xx.code);
            return (0, Yx.jsx)("span", {
              className: xx.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: xx.unbound ? Hx.unboundKey(Ex) : Ex
            }, Tx(xx))
          }))
        }), (0, Yx.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, Yx.jsxs)("div", {
            className: "brv-keys",
            children: [(0, Yx.jsx)("div", {
              className: "brv-keys-row",
              children: (0, Yx.jsx)(YH, {
                label: "W",
                held: vx("forward")
              })
            }), (0, Yx.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, Yx.jsx)(YH, {
                label: "A",
                held: vx("left")
              }), (0, Yx.jsx)(YH, {
                label: "S",
                held: vx("backward")
              }), (0, Yx.jsx)(YH, {
                label: "D",
                held: vx("right")
              })]
            }), (0, Yx.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, Yx.jsx)(YH, {
                label: "Shift",
                held: vx("sprint")
              }), (0, Yx.jsx)(YH, {
                label: "Ctrl",
                held: vx("crouch")
              }), (0, Yx.jsx)(YH, {
                label: "Space",
                held: vx("jump"),
                wide: !0
              })]
            })]
          }), (0, Yx.jsx)("div", {
            className: "brv-mouse",
            children: SH.map((xx => {
              let {
                action: Ex,
                className: Hx
              } = xx;
              return (0, Yx.jsx)("span", {
                className: `${Hx}${vx(Ex)?" brv-key-held":""}`
              }, Ex)
            }))
          })]
        })]
      })
    }
    const uH = {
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

    function aH(xx) {
      let {
        path: Ex
      } = xx;
      return (0, Yx.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, Yx.jsx)("path", {
          d: Ex
        })
      })
    }
    const RH = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function tH(xx) {
      let {
        label: Ex,
        onClick: Hx,
        children: Kx
      } = xx;
      return (0, Yx.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: Ex,
        "aria-label": Ex,
        onClick: Hx,
        children: Kx
      })
    }

    function AH(xx) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === xx ? document.exitFullscreen() : xx.requestFullscreen()).catch((xx => {
        console.warn("Couldn't toggle fullscreen.", xx)
      }))
    }

    function bH(xx) {
      let {
        data: Ex,
        className: Hx,
        autoPlay: rx = !1,
        options: vx,
        labels: Bx = uH,
        onController: ox
      } = xx;
      const fx = (0, Kx.useRef)(null),
        cx = (0, Kx.useRef)(null),
        Tx = (0, Kx.useRef)(vx);
      Tx.current = vx;
      const px = (0, Kx.useRef)(rx);
      px.current = rx;
      const hx = (0, Kx.useRef)(ox);
      hx.current = ox;
      const [Px, Zx] = (0, Kx.useState)(null), [jx, Sx] = (0, Kx.useState)(null), [Gx, ux] = (0, Kx.useState)(!0), ax = () => {
        ux((xx => !xx))
      };
      (0, Kx.useEffect)((() => {
        var xx;
        ! function(xx) {
          if (null !== xx.getElementById(OE)) return;
          const Ex = xx.createElement("style");
          Ex.id = OE, Ex.textContent = iE, xx.head.appendChild(Ex)
        }(document);
        const Hx = new PH(fx.current, Ex, Tx.current),
          Kx = Hx.subscribe(Sx);
        return Zx(Hx), null === (xx = hx.current) || void 0 === xx || xx.call(hx, Hx), px.current && Hx.play(), cx.current.focus({
          preventScroll: !0
        }), () => {
          var xx;
          Kx(), Hx.destroy(), null === (xx = hx.current) || void 0 === xx || xx.call(hx, null)
        }
      }), [Ex]);
      const tx = null !== Px && Px.input.inputRecorded,
        Ax = null === Px || null === jx ? void 0 : Px.chapters.findLast((xx => Px.timeline.toPosition(xx.startMs) <= jx.positionMs));
      return (0, Yx.jsxs)("div", {
        ref: cx,
        className: void 0 === Hx ? "brv-player" : `brv-player ${Hx}`,
        tabIndex: 0,
        onKeyDown: xx => {
          if (xx.target instanceof HTMLSelectElement) return;
          if (" " === xx.key && xx.target !== xx.currentTarget && xx.target instanceof HTMLButtonElement) return;
          const Ex = function(xx) {
            let {
              key: Ex,
              shiftKey: Hx,
              ctrlKey: Kx,
              metaKey: rx,
              altKey: vx
            } = xx;
            if (Kx || rx || vx) return null;
            const Bx = Number(Ex) - 1;
            if (/^[1-9]$/.test(Ex) && Bx < qx.length) return {
              type: "setSpeed",
              speed: qx[Bx]
            };
            switch (Ex.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: Hx ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: Hx ? 1e3 : 5e3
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
                  type: "chapter", direction: Hx ? -1 : 1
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
          null !== Ex && null !== Px && null !== jx && (xx.preventDefault(), function(xx, Ex, Hx, Kx) {
            switch (Ex.type) {
              case "togglePlay":
                xx.togglePlay();
                break;
              case "seekBy":
                xx.seekBy(Ex.deltaMs);
                break;
              case "stepFrame":
                xx.stepFrame(Ex.direction);
                break;
              case "setSpeed":
                xx.setSpeed(Ex.speed);
                break;
              case "chapter":
                xx.goToChapter(Ex.direction);
                break;
              case "toggleSkipInactive":
                xx.setSkipInactive(!Hx.skipInactive);
                break;
              case "toggleFullscreen":
                AH(Kx.root);
                break;
              case "toggleKeys":
                Kx.toggleKeys()
            }
          }(Px, Ex, jx, {
            root: xx.currentTarget,
            toggleKeys: ax
          }))
        },
        children: [(0, Yx.jsxs)("div", {
          ref: fx,
          className: "brv-viewport",
          onClick: () => {
            null === Px || void 0 === Px || Px.togglePlay()
          },
          children: [null !== jx && null !== jx.notice && (0, Yx.jsx)("div", {
            className: "brv-overlay",
            children: Bx[jx.notice]
          }), null !== Px && Gx && tx && (0, Yx.jsx)(GH, {
            controller: Px,
            labels: Bx
          })]
        }), null !== Px && null !== jx && (0, Yx.jsxs)(Yx.Fragment, {
          children: [(0, Yx.jsx)(Rx, {
            controller: Px,
            frames: Px.frames,
            input: Px.input,
            markers: Px.markers,
            inactiveRanges: Px.inactiveRanges,
            videoGaps: Px.videoGaps,
            labels: Bx
          }), Px.chapters.length > 1 && (0, Yx.jsx)("div", {
            className: "brv-chapters",
            children: Px.chapters.map((xx => (0, Yx.jsxs)("button", {
              type: "button",
              className: xx === Ax ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                Px.seekToPosition(Px.timeline.toPosition(xx.startMs))
              },
              children: [xx.label, " \xb7 ", dx(xx.endMs - xx.startMs)]
            }, xx.startMs)))
          }), (0, Yx.jsxs)("div", {
            className: "brv-controls",
            children: [(0, Yx.jsx)(tH, {
              label: jx.playing ? Bx.pause : Bx.play,
              onClick: () => {
                Px.togglePlay()
              },
              children: (0, Yx.jsx)(aH, {
                path: jx.playing ? RH.pause : RH.play
              })
            }), (0, Yx.jsxs)("span", {
              className: "brv-time",
              children: [dx(jx.positionMs), " / ", dx(jx.durationMs)]
            }), (0, Yx.jsx)("select", {
              className: "brv-speed",
              value: jx.speed,
              title: `${Bx.speed} (1-${qx.length})`,
              "aria-label": Bx.speed,
              onChange: xx => {
                Px.setSpeed(Number(xx.target.value))
              },
              children: qx.map((xx => (0, Yx.jsxs)("option", {
                value: xx,
                children: [xx, "x"]
              }, xx)))
            }), (0, Yx.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": jx.skipInactive,
              title: `${Bx.skipInactive} (S)`,
              onClick: () => {
                Px.setSkipInactive(!jx.skipInactive)
              },
              children: [(0, Yx.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), Bx.skipInactive]
            }), tx && (0, Yx.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": Gx,
              title: `${Bx.keys} (I)`,
              onClick: ax,
              children: [(0, Yx.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), Bx.keys]
            }), document.fullscreenEnabled && (0, Yx.jsx)(tH, {
              label: Bx.fullscreen,
              onClick: () => {
                AH(cx.current)
              },
              children: (0, Yx.jsx)(aH, {
                path: RH.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var QH = Hx(7425);
    const nH = ["bloxd.io", window.location.hostname];

    function wH(xx) {
      let {
        gameAnalyticsId: Ex,
        recordingId: Hx,
        userContext: rx,
        autoPlay: vx
      } = xx;
      const {
        t: Bx
      } = (0, Ax.J)(), [ox, fx] = (0, Kx.useState)({
        status: "loading"
      }), [cx, Tx] = (0, Kx.useState)(0), px = (0, Kx.useMemo)((() => function(xx) {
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
          fps: Ex => xx("studio:replayFps", {
            fps: Ex
          }),
          keys: xx("studio:replayKeys"),
          unboundKey: Ex => xx("studio:replayUnboundKey", {
            key: Ex
          }),
          unboundKeys: Ex => xx("studio:replayUnboundKeys", {
            keys: Ex
          })
        }
      }(Bx)), [Bx]), hx = (0, Kx.useMemo)((() => ({
        resourceHosts: nH,
        loadTelemetryChunk: Dx.E,
        refreshUrls: async () => (0, Dx.w)(await QH.c.getReplay(rx, Ex, Hx)),
        segmentUrls: {
          load: async xx => (await QH.c.getReplaySegmentUrls(rx, Ex, Hx, xx, [])).videoSegments,
          maxSequences: Xx.b
        },
        telemetryUrls: {
          load: async xx => (await QH.c.getReplaySegmentUrls(rx, Ex, Hx, [], xx)).telemetrySegments,
          maxSequences: Xx.g
        }
      })), [Ex, Hx]);
      return (0, Kx.useEffect)((() => {
        let xx = !1;
        return fx({
          status: "loading"
        }), (0, Dx.I)({
          getReplay: () => QH.c.getReplay(rx, Ex, Hx),
          loadDomEvents: Dx.D,
          onPreparing: () => {
            fx({
              status: "preparing"
            })
          },
          wait: xx => new Promise((Ex => {
            setTimeout(Ex, xx)
          })),
          isCancelled: () => xx
        }).then((Ex => {
          if (!xx && null !== Ex) {
            const xx = (0, Dx.z)(Ex.replay, Ex.domEvents, (xx => Bx("studio:replayVisit", {
              number: xx
            })));
            fx({
              status: "loaded",
              value: xx
            })
          }
        })).catch((Ex => {
          console.error("Failed to load studio replay", Ex), xx || fx({
            status: "error",
            message: (0, Dx.p)(Ex, Bx("studio:replayLoadFailed"))
          })
        })), () => {
          xx = !0
        }
      }), [Ex, Hx, cx]), "loading" === ox.status ? (0, Yx.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, Yx.jsx)(Qx.d, {})
      }) : "preparing" === ox.status ? (0, Yx.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, Yx.jsx)(Qx.d, {}), Bx("studio:replayPreparing")]
      }) : "error" === ox.status ? (0, Yx.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [ox.message, (0, Yx.jsx)(nx.ab, {
          onClick: () => {
            Tx((xx => xx + 1))
          },
          children: Bx("general:tryAgain")
        })]
      }) : (0, Yx.jsx)(bH, {
        className: "StudioReplayPlayer",
        data: ox.value,
        labels: px,
        options: hx,
        autoPlay: vx || cx > 0
      })
    }

    function DH(xx) {
      let {
        onPlay: Ex
      } = xx;
      const {
        t: Hx
      } = (0, Ax.J)();
      return (0, Yx.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": Hx("general:play"),
        onClick: Ex,
        children: (0, Yx.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, Yx.jsx)(wx.c, {
            name: "play"
          })
        })
      })
    }
    var FH = Hx(1475);
    const XH = Dx.U.replay,
      qH = Dx.U.filters,
      gH = Dx.U.endedAt,
      VH = {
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
      IH = {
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

    function lH(xx) {
      let {
        item: Ex,
        selected: Hx,
        onSelect: Kx
      } = xx;
      const {
        t: rx
      } = (0, Ax.J)(), Bx = (0, Dx.s)(Ex);
      return (0, Yx.jsxs)("button", {
        type: "button",
        className: vx()("StudioReplayListItem", {
          StudioReplayListItemSelected: Hx
        }),
        onClick: Kx,
        children: [(0, Yx.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, Yx.jsx)("span", {
            children: (0, Dx.n)(Ex.startedAtMs)
          }), (0, Yx.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: dx(Ex.inGameDurationMs)
          })]
        }), Bx.length > 0 && (0, Yx.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: Bx.map((xx => (0, Yx.jsx)("span", {
            className: vx()("StudioReplayTag", `StudioReplayTag-${xx}`),
            children: rx(IH[xx])
          }, xx)))
        })]
      })
    }

    function yH(xx) {
      let {
        gameAnalyticsId: Ex,
        userContext: Hx,
        availability: Kx
      } = xx;
      const {
        t: rx
      } = (0, Ax.J)();
      return "on" === Kx ? (0, Yx.jsx)(UH, {
        gameAnalyticsId: Ex,
        userContext: Hx
      }) : "failed" === Kx ? (0, Yx.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Yx.jsx)(wx.c, {
          name: "face-dizzy"
        }), rx("studio:replaysStartFailed"), (0, Yx.jsx)(nx.ab, {
          onClick: () => {
            tx.c.startNow()
          },
          children: rx("general:tryAgain")
        })]
      }) : (0, Yx.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, Yx.jsx)(Qx.d, {})
      })
    }

    function UH(xx) {
      var Ex, Hx;
      let {
        gameAnalyticsId: rx,
        userContext: Bx
      } = xx;
      const {
        t: ox
      } = (0, Ax.J)(), fx = function(xx, Ex) {
        const {
          t: Hx
        } = (0, Ax.J)(), [rx, vx] = (0, Kx.useState)({
          status: "loading"
        });
        return (0, Kx.useEffect)((() => {
          let Kx = !1;
          return vx({
            status: "loading"
          }), QH.c.listReplays(Ex, xx).then((xx => {
            Kx || vx({
              status: "loaded",
              value: xx
            })
          })).catch((xx => {
            console.error("Failed to list studio replays", xx), Kx || vx({
              status: "error",
              message: (0, Dx.p)(xx, Hx("studio:replaysLoadFailed"))
            })
          })), () => {
            Kx = !0
          }
        }), [xx]), rx
      }(rx, Bx), [cx, Tx] = (0, bx.s)(), px = (0, Dx.O)(cx.get(qH)), hx = (0, Dx.K)(cx.get(gH)), Px = cx.get(XH), Zx = "loaded" === fx.status ? (0, Dx.d)(fx.value.recordings, px, hx) : [], jx = "loaded" === fx.status ? (0, Dx.X)(fx.value.recordings, Zx, Px) : [], Sx = null !== (Ex = null !== Px && void 0 !== Px ? Px : null === (Hx = jx[0]) || void 0 === Hx ? void 0 : Hx.recordingId) && void 0 !== Ex ? Ex : null, [dx, Gx] = (0, Kx.useState)(Px), [ux, ax] = (0, Kx.useState)(!1), Rx = (0, Kx.useRef)(null), tx = (0, Kx.useRef)(null !== Px), Xx = (0, Kx.useRef)(null);

      function qx(xx) {
        xx === dx && xx === Sx || (Xx.current = null, tx.current = !0, ax(!0), Gx(xx), Tx((Ex => {
          (0, bx.m)(Ex, XH, xx)
        }), {
          push: !0
        }))
      }

      function gx(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        Sx !== dx && (Xx.current = Sx), Tx((Hx => {
          (0, bx.m)(Hx, XH, Sx), (0, bx.m)(Hx, qH, (0, Dx.j)(xx)), Ex && (0, bx.m)(Hx, gH, null)
        }))
      }
      if ((0, Kx.useEffect)((() => {
          null !== Px && Px !== Xx.current && Gx(Px)
        }), [Px]), (0, Kx.useEffect)((() => {
          tx.current && null !== Rx.current && (tx.current = !1, Rx.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [dx, fx.status]), "loading" === fx.status) return (0, Yx.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, Yx.jsx)(Qx.d, {})
      });
      if ("error" === fx.status) return (0, Yx.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Yx.jsx)(wx.c, {
          name: "face-dizzy"
        }), fx.message]
      });
      const {
        recordings: Vx,
        dailyQuota: Ix
      } = fx.value;
      if (0 === Vx.length) return (0, Yx.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Yx.jsx)(wx.c, {
          name: "video"
        }), ox(0 === Ix ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const lx = Dx.S.filter((xx => Vx.some((Ex => (0, Dx.J)(Ex, xx))))),
        yx = Sx !== dx;
      return (0, Yx.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, Yx.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== hx && (0, Yx.jsxs)(nx.ab, {
            active: !0,
            onClick: () => {
              gx(px, !0)
            },
            children: [ox("studio:replaysFilterEndedAt", {
              minutes: (0, Fx.w)(hx.minute, hx.orLonger ? hx.minute : 1 / 0)
            }), (0, Yx.jsx)(wx.c, {
              name: "xmark"
            })]
          }), lx.map((xx => (0, Yx.jsx)(nx.ab, {
            active: px.includes(xx),
            onClick: () => {
              ! function(xx) {
                gx(px.includes(xx) ? px.filter((Ex => Ex !== xx)) : [...px, xx])
              }(xx)
            },
            children: ox(VH[xx])
          }, xx))), Ix > 0 && (0, Yx.jsx)("span", {
            className: "StudioReplaysQuota",
            children: ox("studio:replaysQuota", {
              count: Ix
            })
          })]
        }), (0, Yx.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, Yx.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === Zx.length && (0, Yx.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [ox("studio:replaysNoMatch"), (0, Yx.jsx)(nx.ab, {
                onClick: () => {
                  gx([], !0)
                },
                children: ox("studio:replaysClearFilters")
              })]
            }), jx.map((xx => (0, Yx.jsx)(lH, {
              item: xx,
              selected: xx.recordingId === Sx,
              onSelect: () => {
                qx(xx.recordingId)
              }
            }, xx.recordingId)))]
          }), null !== Sx && (0, Yx.jsxs)(FH.b, {
            level: 2,
            surface: "page",
            ref: Rx,
            className: vx()("StudioReplayViewer", {
              StudioReplayViewerWaiting: yx
            }),
            children: [!yx && (0, Yx.jsx)(wH, {
              gameAnalyticsId: rx,
              recordingId: Sx,
              userContext: Bx,
              autoPlay: ux
            }, Sx), yx && (0, Yx.jsx)(DH, {
              onPlay: () => {
                qx(Sx)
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