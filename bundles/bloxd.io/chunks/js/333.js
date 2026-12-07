export const id = 333;
export const ids = [333];
export const modules = {
  44583: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      default: () => Wg
    });
    var Zx = gx(74),
      Px = gx(1352),
      Ux = gx.n(Px);
    const bx = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      Fx = 3e3;

    function fx(xx) {
      return xx.down && xx.inPlay && !xx.bound
    }

    function zx(xx, px) {
      let gx = 0,
        Zx = xx.length;
      for (; gx < Zx;) {
        const Px = gx + Zx >> 1;
        xx[Px].atMs <= px ? gx = Px + 1 : Zx = Px
      }
      return gx - 1
    }

    function kx(xx) {
      let {
        code: px,
        unbound: gx
      } = xx;
      return `${px}:${gx}`
    }

    function sx(xx, px) {
      return px[1] - xx[1] || (xx[0] < px[0] ? -1 : 1)
    }
    const ax = {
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

    function wx(xx) {
      var px;
      const gx = ax[xx];
      if (void 0 !== gx) return gx;
      const Zx = null !== (px = /^(?:Key|Digit)(.)$/.exec(xx)) && void 0 !== px ? px : /^Numpad(.+)$/.exec(xx);
      return null !== Zx ? xx.startsWith("Numpad") ? `Num ${Zx[1]}` : Zx[1] : xx
    }
    const Nx = 250,
      lx = 60;
    var Ix = gx(1526);
    const cx = 6;

    function vx(xx) {
      const px = Math.max(0, Math.floor(xx / 1e3)),
        gx = Math.floor(px / 3600),
        Zx = Math.floor(px % 3600 / 60),
        Px = String(px % 60).padStart(2, "0");
      return gx > 0 ? `${gx}:${String(Zx).padStart(2,"0")}:${Px}` : `${Zx}:${Px}`
    }

    function dx(xx, px) {
      return getComputedStyle(xx).getPropertyValue(px).trim()
    }

    function Yx(xx, px) {
      switch (xx.kind) {
        case "note":
          return xx.label;
        case "hidden":
          return px.tabHidden;
        default:
          return px[xx.kind]
      }
    }

    function qx(xx) {
      let {
        draw: px,
        className: gx
      } = xx;
      const Px = (0, Zx.useRef)(null);
      return (0, Zx.useEffect)((() => {
        const xx = Px.current,
          gx = xx.getContext("2d");
        if (null === px || null === gx) return;
        const {
          clientWidth: Zx,
          clientHeight: Ux
        } = xx, bx = window.devicePixelRatio;
        xx.width = Math.round(Zx * bx), xx.height = Math.round(Ux * bx), gx.setTransform(bx, 0, 0, bx, 0, 0), px(gx, Zx, Ux, xx)
      }), [px]), (0, Ix.jsx)("canvas", {
        ref: Px,
        className: gx
      })
    }

    function hx(xx) {
      let {
        controller: px,
        frames: gx,
        input: Px,
        markers: Ux,
        inactiveRanges: bx,
        videoGaps: zx,
        labels: kx
      } = xx;
      const {
        timeline: ax
      } = px, hx = (0, Zx.useRef)(null), [nx, ox] = (0, Zx.useState)(0), [Lx, Tx] = (0, Zx.useState)(null), Cx = (0, Zx.useRef)(null), Hx = Math.max(1, ax.durationMs);
      ! function(xx, px, gx) {
        (0, Zx.useEffect)((() => {
          let Zx = 0,
            Px = NaN;
          const Ux = () => {
            var bx;
            Zx = requestAnimationFrame(Ux);
            const Fx = (null !== (bx = px.current) && void 0 !== bx ? bx : xx.getPositionMs()) / Math.max(1, xx.timeline.durationMs) * 100;
            Fx !== Px && (Px = Fx, gx.current.style.setProperty("--brv-position", `${Fx}%`))
          };
          return Ux(), () => {
            cancelAnimationFrame(Zx)
          }
        }), [xx])
      }(px, Cx, hx), (0, Zx.useEffect)((() => {
        const xx = hx.current,
          px = new ResizeObserver((() => {
            ox(xx.clientWidth)
          }));
        return px.observe(xx), () => {
          px.disconnect()
        }
      }), []);
      const Bx = (0, Zx.useMemo)((() => 0 === nx ? null : function(xx, px, gx) {
          const Zx = Math.max(1, Math.min(gx, Math.floor(px.durationMs / Nx))),
            Px = px.durationMs / Zx,
            Ux = new Array(Zx).fill(0);
          for (const bx of xx) px.contains(bx.atMs) && Ux[Math.min(Zx - 1, Math.floor(px.toPosition(bx.atMs) / Px))]++;
          return {
            bucketMs: Px,
            fps: Ux.map((xx => 0 === xx ? null : 1e3 * xx / Px))
          }
        }(gx, ax, Math.round(nx))), [gx, ax, nx]),
        ex = px.lowFps,
        Xx = (0, Zx.useMemo)((() => null === Bx ? null : (xx, px, gx, Zx) => {
          ! function(xx, px, gx, Zx, Px, Ux) {
            xx.clearRect(0, 0, gx, Zx);
            const bx = gx / px.fps.length;
            px.fps.forEach(((px, gx) => {
              if (null === px) return;
              const Fx = Math.max(1, Math.min(px, lx) / lx * Zx);
              xx.fillStyle = px < Px ? Ux.lowFps : Ux.fps, xx.fillRect(gx * bx, Zx - Fx, Math.max(1, bx), Fx)
            }))
          }(xx, Bx, px, gx, ex, {
            fps: dx(Zx, "--brv-fps"),
            lowFps: dx(Zx, "--brv-low-fps")
          })
        }), [Bx, ex]),
        yx = (0, Zx.useMemo)((() => {
          if (0 === nx || !Px.inputRecorded) return null;
          const xx = function(xx, px, gx) {
            const Zx = Math.max(1, px.durationMs) / gx,
              Px = new Array(gx).fill(0),
              Ux = new Array(gx).fill(0);
            for (const bx of xx) {
              if (!bx.down || !px.contains(bx.atMs)) continue;
              const xx = Math.min(gx - 1, Math.floor(px.toPosition(bx.atMs) / Zx));
              Px[xx]++, fx(bx) && Ux[xx]++
            }
            return {
              presses: Px,
              unbound: Ux
            }
          }(Px.keys, ax, Math.max(1, Math.round(nx)));
          return (px, gx, Zx, Px) => {
            ! function(xx, px, gx, Zx, Px) {
              xx.clearRect(0, 0, gx, Zx);
              const Ux = gx / px.presses.length;
              px.presses.forEach(((gx, bx) => {
                if (0 === gx) return;
                const Fx = px.unbound[bx] > 0;
                xx.globalAlpha = Fx ? 1 : Math.min(1, .35 + .15 * gx), xx.fillStyle = Fx ? Px.unbound : Px.presses, xx.fillRect(bx * Ux, 0, Math.max(Fx ? 2 : 1, Ux), Zx)
              })), xx.globalAlpha = 1
            }(px, xx, gx, Zx, {
              presses: dx(Px, "--brv-key-press"),
              unbound: dx(Px, "--brv-key-unbound")
            })
          }
        }), [Px, ax, nx]),
        Dx = (0, Zx.useMemo)((() => function(xx) {
          const px = [];
          for (const Zx of xx) {
            var gx;
            if (!fx(Zx)) continue;
            let xx = px.at(-1);
            (void 0 === xx || Zx.atMs - xx.endMs > Fx) && (xx = {
              startMs: Zx.atMs,
              endMs: Zx.atMs,
              counts: new Map
            }, px.push(xx)), xx.endMs = Zx.atMs, xx.counts.set(Zx.code, (null !== (gx = xx.counts.get(Zx.code)) && void 0 !== gx ? gx : 0) + 1)
          }
          return px.map((xx => {
            let {
              startMs: px,
              endMs: gx,
              counts: Zx
            } = xx;
            return {
              startMs: px,
              endMs: gx,
              keys: [...Zx].sort(sx)
            }
          }))
        }(Px.keys.filter((xx => ax.contains(xx.atMs))))), [Px.keys, ax]),
        Jx = xx => ax.toPosition(xx) / Hx * 100,
        Qx = xx => Jx(xx) / 100 * nx,
        Kx = xx => {
          const px = hx.current.getBoundingClientRect();
          return {
            px: xx - px.left,
            positionMs: Math.max(0, Math.min(px.width, xx - px.left)) / px.width * Hx
          }
        },
        Wx = null === Lx || 0 === nx ? null : {
          px: Lx,
          positionMs: Math.max(0, Math.min(nx, Lx)) / nx * Hx
        },
        tx = null === Wx || null === Bx ? null : function(xx, px) {
          const gx = Math.max(0, Math.min(xx.fps.length - 1, Math.floor(px / xx.bucketMs))),
            Zx = xx.fps[gx];
          return null === Zx ? null : Math.round(Zx)
        }(Bx, Wx.positionMs),
        Ox = null !== Wx && zx.some((xx => Wx.px >= Qx(xx.startMs) && Wx.px < Qx(xx.endMs))),
        Vx = null === Wx ? void 0 : Ux.find((xx => {
          var px;
          return Wx.px >= Qx(xx.atMs) - cx && Wx.px <= Qx(null !== (px = xx.endMs) && void 0 !== px ? px : xx.atMs) + cx
        })),
        Mx = null === Wx ? void 0 : Dx.find((xx => Wx.px >= Qx(xx.startMs) - cx && Wx.px <= Qx(xx.endMs) + cx));
      return (0, Ix.jsxs)("div", {
        ref: hx,
        className: Px.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: xx => {
          xx.currentTarget.setPointerCapture(xx.pointerId);
          const px = Kx(xx.clientX);
          Tx(px.px), Cx.current = px.positionMs
        },
        onPointerMove: xx => {
          const px = Kx(xx.clientX);
          Tx(px.px), null !== Cx.current && (Cx.current = px.positionMs)
        },
        onPointerUp: xx => {
          null !== Cx.current && (px.seekToPosition(Kx(xx.clientX).positionMs), Cx.current = null)
        },
        onPointerCancel: () => {
          Cx.current = null, Tx(null)
        },
        onPointerLeave: () => {
          Tx(null)
        },
        children: [(0, Ix.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, Ix.jsx)(qx, {
            draw: Xx,
            className: "brv-seekbar-canvas"
          }), bx.map((xx => {
            const px = Jx(xx.startMs);
            return (0, Ix.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${px}%`,
                width: Jx(xx.endMs) - px + "%"
              }
            }, xx.startMs)
          })), zx.map((xx => {
            const px = Jx(xx.startMs);
            return (0, Ix.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${px}%`,
                width: Jx(xx.endMs) - px + "%"
              }
            }, xx.startMs)
          })), (0, Ix.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== Wx && (0, Ix.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: Wx.px
            }
          })]
        }), Px.inputRecorded && (0, Ix.jsx)(qx, {
          draw: yx,
          className: "brv-seekbar-input"
        }), (0, Ix.jsx)("div", {
          className: "brv-seekbar-markers",
          children: Ux.map(((xx, px) => {
            var gx;
            const Zx = Jx(xx.atMs),
              Px = void 0 !== xx.endMs;
            return (0, Ix.jsx)("div", {
              className: `brv-marker brv-marker-${xx.kind}${Px?" brv-marker-range":""}`,
              style: {
                left: `${Zx}%`,
                width: Px ? Jx(null !== (gx = xx.endMs) && void 0 !== gx ? gx : xx.atMs) - Zx + "%" : void 0
              }
            }, px)
          }))
        }), (0, Ix.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== Wx && (0, Ix.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: Wx.px
          },
          children: [vx(Wx.positionMs), null !== tx && ` \xb7 ${kx.fps(tx)}`, void 0 !== Vx && ` \xb7 ${Yx(Vx,kx)}`, Ox && ` \xb7 ${kx.videoGap}`, void 0 !== Mx && ` \xb7 ${kx.unboundKeys((Gx=Mx.keys,Gx.map((xx=>{let[px,gx]=xx;return gx>1?`${wx(px)} \xd7${gx}`:wx(px)})).join(", ")))}`]
        })]
      });
      var Gx
    }
    var nx = gx(6303),
      ox = gx(1429),
      Lx = gx(6146),
      Tx = gx(1780),
      Cx = gx(1770),
      Hx = gx(1693),
      Bx = gx(8585),
      ex = gx(7123),
      Xx = gx(7121);
    const yx = [.5, 1, 2, 4, 8, 16];
    var Dx = gx(44589);

    function Jx(xx) {
      const px = xx.filter((xx => xx.endMs > xx.startMs)).sort(((xx, px) => xx.startMs - px.startMs)),
        gx = [];
      for (const Zx of px) {
        const xx = gx.at(-1);
        void 0 !== xx && Zx.startMs <= xx.endMs ? xx.endMs = Math.max(xx.endMs, Zx.endMs) : gx.push({
          ...Zx
        })
      }
      return gx
    }
    class Qx {
      constructor(xx) {
        this.hI = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.hI = Jx(xx), this.positionStarts = [];
        let px = 0;
        for (const gx of this.hI) this.positionStarts.push(px), px += gx.endMs - gx.startMs;
        this.durationMs = px
      }
      get startMs() {
        var xx, px;
        return null !== (xx = null === (px = this.hI[0]) || void 0 === px ? void 0 : px.startMs) && void 0 !== xx ? xx : 0
      }
      get endMs() {
        var xx, px;
        return null !== (xx = null === (px = this.hI.at(-1)) || void 0 === px ? void 0 : px.endMs) && void 0 !== xx ? xx : 0
      }
      toPosition(xx) {
        for (let px = 0; px < this.hI.length; px++) {
          const gx = this.hI[px];
          if (xx < gx.endMs) return this.positionStarts[px] + Math.max(0, xx - gx.startMs)
        }
        return this.durationMs
      }
      toTime(xx) {
        const px = Math.max(0, Math.min(this.durationMs, xx));
        for (let gx = this.hI.length - 1; gx >= 0; gx--)
          if (px >= this.positionStarts[gx]) return this.hI[gx].startMs + (px - this.positionStarts[gx]);
        return this.startMs
      }
      contains(xx) {
        return this.hI.some((px => xx >= px.startMs && xx < px.endMs))
      }
      nextPlayableTime(xx) {
        for (const px of this.hI) {
          if (xx < px.startMs) return px.startMs;
          if (xx < px.endMs) return xx
        }
        return null
      }
    }

    function Kx(xx) {
      return [...xx].sort(((xx, px) => xx.startMs - px.startMs))
    }

    function Wx(xx, px) {
      let gx = 1 / 0,
        Zx = -1 / 0;
      const Px = xx => {
        gx = Math.min(gx, xx), Zx = Math.max(Zx, xx)
      };
      for (const Ux of [...xx.videoSegments, ...xx.telemetryChunks]) Px(Ux.startMs), Px(Ux.endMs);
      for (const Ux of xx.domEvents) Px(px.toEpoch(Ux.timestamp));
      return gx < Zx ? {
        startMs: gx,
        endMs: Zx
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class tx {
      constructor(xx, px) {
        this.wallNowMs = px, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = xx, this.anchorWallMs = px()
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
    const Ox = "bloxd-clock";
    class Vx {
      constructor(xx) {
        this.samples = void 0, this.samples = [];
        for (const gx of xx) {
          var px;
          const xx = gx.data;
          gx.type === Dx.b.Custom && (null === xx || void 0 === xx ? void 0 : xx.tag) === Ox && "number" === typeof(null === (px = xx.payload) || void 0 === px ? void 0 : px.epochMs) && this.samples.push({
            domMs: gx.timestamp,
            offsetMs: xx.payload.epochMs - gx.timestamp
          })
        }
        this.samples.sort(((xx, px) => xx.domMs - px.domMs))
      }
      toEpoch(xx) {
        return xx + this.offsetAtDom(xx)
      }
      toDom(xx) {
        return xx - this.offsetAtDom(xx)
      }
      offsetAtDom(xx) {
        var px, gx;
        let Zx = 0,
          Px = this.samples.length - 1;
        for (; Zx < Px;) {
          const px = Math.ceil((Zx + Px) / 2);
          this.samples[px].domMs <= xx ? Zx = px : Px = px - 1
        }
        return null !== (px = null === (gx = this.samples[Zx]) || void 0 === gx ? void 0 : gx.offsetMs) && void 0 !== px ? px : 0
      }
    }
    const Mx = new Set([Dx.c.MouseMove, Dx.c.MouseInteraction, Dx.c.Scroll, Dx.c.Input, Dx.c.TouchMove, Dx.c.Drag]),
      Gx = "bloxd-active",
      Sx = "player_death",
      ux = "error",
      ix = {
        $exception: "error",
        [ux]: "error",
        death: "death",
        [Sx]: "death"
      };

    function rx(xx, px, gx) {
      return function(xx, px) {
        const gx = [];
        for (const Zx of xx) {
          let xx = Zx.startMs;
          for (const Px of px) Px.endMs <= xx || Px.startMs >= Zx.endMs || (Px.startMs > xx && gx.push({
            startMs: xx,
            endMs: Px.startMs
          }), xx = Math.max(xx, Px.endMs));
          xx < Zx.endMs && gx.push({
            startMs: xx,
            endMs: Zx.endMs
          })
        }
        return gx
      }(function(xx) {
        const px = [];
        for (const gx of xx) {
          const xx = px.at(-1);
          void 0 !== xx && gx.atMs - xx.endMs <= 5e3 ? xx.endMs = gx.atMs : px.push({
            startMs: gx.atMs,
            endMs: gx.atMs
          })
        }
        return px
      }(xx), Jx([...px, ...gx])).filter((xx => xx.endMs - xx.startMs >= 1e3))
    }

    function mx(xx) {
      var px, gx, Zx;
      return xx.type === Dx.b.IncrementalSnapshot ? Mx.has(null !== (gx = null === (Zx = xx.data) || void 0 === Zx ? void 0 : Zx.source) && void 0 !== gx ? gx : -1) : xx.type === Dx.b.Custom && (null === (px = xx.data) || void 0 === px ? void 0 : px.tag) === Gx
    }
    const Ex = {
        [Dx.f.MouseDown]: "mouse",
        [Dx.f.TouchStart]: "touch"
      },
      jx = {
        [Dx.f.MouseUp]: "mouse",
        [Dx.f.TouchEnd]: "touch",
        [Dx.f.TouchCancel]: "touch"
      };

    function Rx(xx) {
      var px, gx;
      const Zx = xx.data;
      if (xx.type !== Dx.b.IncrementalSnapshot || (null === Zx || void 0 === Zx ? void 0 : Zx.source) !== Dx.c.MouseInteraction) return null;
      const Px = Ex[null !== (px = Zx.type) && void 0 !== px ? px : -1],
        Ux = null !== Px && void 0 !== Px ? Px : jx[null !== (gx = Zx.type) && void 0 !== gx ? gx : -1];
      return void 0 === Ux ? null : {
        kind: 1 === Zx.pointerType ? "touch" : Ux,
        change: void 0 === Px ? -1 : 1
      }
    }

    function Ax(xx) {
      var px;
      return xx.type === Dx.b.IncrementalSnapshot && (null === (px = xx.data) || void 0 === px ? void 0 : px.source) === Dx.c.Scroll
    }

    function xp(xx, px, gx) {
      const Zx = [],
        Px = {},
        Ux = (xx, px) => {
          const gx = Px[xx];
          void 0 !== gx && (Zx.push({
            startMs: gx.sinceMs,
            endMs: Math.min(px, gx.sinceMs + 6e4)
          }), delete Px[xx])
        };
      let bx = 0;
      const Fx = xx => {
        for (; bx < gx.length && gx[bx].startMs <= xx; bx++) Ux("mouse", gx[bx].startMs), Ux("touch", gx[bx].startMs)
      };
      for (const fx of xx) {
        const xx = px.toEpoch(fx.timestamp);
        Fx(xx);
        for (const px of ["mouse", "touch"]) void 0 !== Px[px] && xx - Px[px].sinceMs > 6e4 && Ux(px, xx);
        if (Ax(fx)) Ux("touch", xx);
        else {
          const px = Rx(fx),
            gx = null === px ? void 0 : Px[px.kind];
          1 === (null === px || void 0 === px ? void 0 : px.change) && void 0 === gx ? Px[px.kind] = {
            count: 1,
            sinceMs: xx
          } : null !== px && void 0 !== gx && (gx.count += px.change, 0 === gx.count && Ux(px.kind, xx))
        }
        mx(fx) && Zx.push({
          startMs: xx,
          endMs: xx
        })
      }
      return Fx(1 / 0), Ux("mouse", 1 / 0), Ux("touch", 1 / 0), Zx.sort(((xx, px) => xx.startMs - px.startMs))
    }

    function pp(xx, px) {
      const gx = [];
      for (const bx of xx)
        if (bx.type === Dx.b.Custom) {
          var Zx;
          const xx = null === (Zx = bx.data) || void 0 === Zx ? void 0 : Zx.tag,
            Px = void 0 === xx ? void 0 : ix[xx];
          void 0 !== Px && gx.push({
            kind: Px,
            atMs: px.toEpoch(bx.timestamp)
          })
        } else if (bx.type === Dx.b.Plugin) {
        var Px, Ux;
        const xx = bx.data;
        "rrweb/console@1" !== (null === xx || void 0 === xx ? void 0 : xx.plugin) || "error" !== (null === (Px = xx.payload) || void 0 === Px ? void 0 : Px.level) && "assert" !== (null === (Ux = xx.payload) || void 0 === Ux ? void 0 : Ux.level) || gx.push({
          kind: "error",
          atMs: px.toEpoch(bx.timestamp)
        })
      }
      return gx
    }
    const gp = 3e6;
    class Zp {
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : gp;
        this.fetchUrls = xx, this.onUrls = px, this.wallNowMs = gx, this.refreshableAfterMs = Zx, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = gx()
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
        const px = this.wallNowMs();
        this.lastRefreshWallMs = px;
        let gx = !1;
        xx().then((xx => {
          this.destroyed || (this.urlsFetchedAtWallMs = px, this.onUrls(xx))
        })).catch((xx => {
          console.error("Failed to refresh the replay's URLs.", xx), gx = !0
        })).finally((() => {
          this.inFlight = !1, gx && this.request()
        }))
      }
    }
    class Pp {
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : gp;
        this.source = xx, this.description = px, this.wallNowMs = gx, this.refreshableAfterMs = Zx, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(xx) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const px = this.wallNowMs();
        for (const gx of xx) this.entries.set(gx.sequence, {
          urls: gx,
          fetchedAtWallMs: px
        })
      }
      get(xx) {
        const px = this.getFresh(xx);
        return null !== px ? px : null === this.source || this.unavailable.has(xx) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(xx) {
        return null === this.getFresh(xx) && !this.unavailable.has(xx)
      }
      request(xx) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const px = xx.filter((xx => this.needs(xx)));
        px.length > 0 && this.fetch(this.source, px.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(xx) {
        const px = this.entries.get(xx);
        return void 0 === px ? null : null === this.source || this.wallNowMs() - px.fetchedAtWallMs < this.refreshableAfterMs ? px.urls : null
      }
      fetch(xx, px) {
        this.inFlight = !0;
        const gx = this.wallNowMs();
        xx.load(px).then((xx => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const Zx = new Set;
          for (const px of xx) this.entries.set(px.sequence, {
            urls: px,
            fetchedAtWallMs: gx
          }), Zx.add(px.sequence);
          for (const gx of px) Zx.has(gx) || (console.warn(`Replay sequence ${gx} has no ${this.description}.`), this.unavailable.add(gx))
        })).catch((xx => {
          console.error(`Failed to fetch the replay's ${this.description}.`, xx), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class Up {
      constructor(xx, px, gx, Zx) {
        let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          bx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : gp;
        this.load = px, this.onLoaded = gx, this.onFailed = Zx, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = bp([]), this.hidden = [], this.destroyed = !1, this.chunks = [...xx].sort(((xx, px) => xx.startMs - px.startMs)).map((xx => ({
          chunk: xx,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new Pp(Px, "telemetry URLs", Ux, bx), this.urls.reset(zp(xx))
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
      update(xx, px, gx) {
        if (null === this.load || this.destroyed) return;
        const Zx = px.toPosition(xx),
          Px = px.toTime(Zx - 1e4),
          Ux = px.toTime(Zx + 6e4 * Math.max(1, gx)),
          bx = px.toTime(Zx + 12e4 * Math.max(1, gx)),
          Fx = this.chunks.filter((xx => "idle" === xx.status && xx.chunk.endMs >= Px && xx.chunk.startMs <= bx)).sort(((px, gx) => kp(xx, px.chunk) - kp(xx, gx.chunk)));
        this.urls.request(Fx.flatMap((xx => {
          var px;
          let {
            chunk: gx
          } = xx;
          return null !== (px = gx.sequence) && void 0 !== px ? px : []
        })));
        for (const fx of Fx) {
          if (this.loading >= 3) return;
          const xx = fx.chunk.startMs <= Ux ? this.getUrl(fx.chunk) : null;
          null !== xx && this.startLoad(fx, xx, this.load)
        }
      }
      replaceUrls(xx) {
        this.urls.reset(zp(xx));
        for (const px of this.chunks) {
          const gx = xx.find((xx => xx.startMs === px.chunk.startMs && xx.endMs === px.chunk.endMs));
          void 0 !== gx && (px.chunk = gx, "failed" === px.status && (px.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(xx) {
        var px;
        if (void 0 === xx.sequence) return null !== (px = xx.url) && void 0 !== px ? px : null;
        const gx = this.urls.get(xx.sequence);
        return "string" === typeof gx ? null : gx.url
      }
      startLoad(xx, px, gx) {
        xx.status = "loading", xx.attempts++, this.loading++, gx(px).then((px => {
          this.destroyed || (xx.status = "loaded", xx.telemetry = px, this.merge(), this.onLoaded())
        })).catch((px => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${xx.chunk.startMs}-${xx.chunk.endMs}.`, px), xx.status = xx.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const xx = function(xx) {
          const px = [];
          let gx = !1;
          for (const Zx of xx) {
            const xx = px.at(-1);
            if (null === Zx.telemetry) {
              gx = !1;
              continue
            }
            const Px = Fp(Zx.telemetry, Zx.chunk);
            void 0 !== xx && gx && Zx.chunk.startMs <= xx.endMs + 1e3 ? (xx.telemetry.push(Px), xx.endMs = Zx.chunk.endMs) : (px.push({
              telemetry: [Px],
              endMs: Zx.chunk.endMs
            }), gx = !0)
          }
          return px.map((xx => ({
            telemetry: fp(bp(xx.telemetry), xx.endMs),
            endMs: xx.endMs
          })))
        }(this.chunks);
        this.merged = bp(xx.map((xx => xx.telemetry))), this.hidden = xx.flatMap((xx => function(xx, px) {
          const gx = [];
          let Zx = null;
          for (const {
              atMs: Px,
              event: Ux
            }
            of xx.events) "hidden" === Ux && null === Zx ? Zx = Px : "visible" === Ux && null !== Zx && (gx.push({
            startMs: Zx,
            endMs: Px
          }), Zx = null);
          return null !== Zx && gx.push({
            startMs: Zx,
            endMs: px
          }), Jx(gx)
        }(xx.telemetry, xx.endMs)))
      }
    }

    function bp(xx) {
      return {
        inputRecorded: xx.some((xx => xx.keys.length > 0)),
        frames: xx.flatMap((xx => xx.frames)),
        states: xx.flatMap((xx => xx.states)),
        events: xx.flatMap((xx => xx.events)),
        actions: xx.flatMap((xx => xx.actions)),
        keys: xx.flatMap((xx => xx.keys))
      }
    }

    function Fp(xx, px) {
      const {
        actions: gx
      } = xx;
      return !xx.inputRecorded || gx.length > 0 && gx[0].atMs <= px.startMs + 1 ? xx : {
        ...xx,
        actions: [{
          atMs: px.startMs,
          bits: 0
        }, ...gx]
      }
    }

    function fp(xx, px) {
      const gx = xx.actions.at(-1);
      return void 0 === gx || 0 === gx.bits ? xx : {
        ...xx,
        actions: [...xx.actions, {
          atMs: px,
          bits: 0
        }]
      }
    }

    function zp(xx) {
      return xx.flatMap((xx => {
        let {
          sequence: px,
          url: gx
        } = xx;
        return void 0 === px || void 0 === gx ? [] : [{
          sequence: px,
          url: gx
        }]
      }))
    }

    function kp(xx, px) {
      return xx < px.startMs ? px.startMs - xx : xx > px.endMs ? 2 * (xx - px.endMs) : 0
    }
    class sp {
      constructor(xx, px, gx, Zx) {
        this.data = xx, this.domClock = px, this.timeline = gx, this.options = Zx, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new Up(xx.telemetryChunks, Zx.loadTelemetryChunk, (() => {
          this.rebuild()
        }), Zx.onTelemetryFailed, Zx.telemetryUrls), this.rebuild()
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
      update(xx, px) {
        this.telemetry.update(xx, this.timeline, px)
      }
      replaceTelemetryUrls(xx) {
        this.telemetry.replaceUrls(xx)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(xx) {
        return this.telemetry.hiddenRanges.some(ap(xx))
      }
      isVideoGapAt(xx) {
        return this.videoGapRanges.some(ap(xx))
      }
      rebuild() {
        const xx = this.telemetry.telemetry,
          px = this.telemetry.hiddenRanges;
        var gx, Zx;
        this.videoGapRanges = rx(xx.frames, this.data.videoSegments, px), null !== this.activity && (gx = this.activity.hidden, Zx = px, gx.length === Zx.length && gx.every(((xx, px) => xx.startMs === Zx[px].startMs && xx.endMs === Zx[px].endMs))) || (this.activity = {
          hidden: px,
          hI: xp(this.data.domEvents, this.domClock, px)
        }), this.inactiveRangeList = function(xx, px, gx, Zx) {
          const Px = [...px];
          if (xx.length > 0) {
            let px = gx.startMs;
            for (const Ux of [...xx, {
                startMs: gx.endMs,
                endMs: gx.endMs
              }]) {
              const xx = Ux.startMs - 1e3;
              xx - px >= Zx && Px.push({
                startMs: px,
                endMs: xx
              }), px = Math.max(px, Ux.endMs)
            }
          }
          return Jx(Px).filter((xx => xx.endMs - xx.startMs >= Zx))
        }(this.activity.hI, px, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(xx) {
          const {
            timeline: px
          } = xx;
          return [...pp(xx.domEvents, xx.domClock), ...xx.telemetry.events.filter((xx => {
            let {
              event: px
            } = xx;
            return "contextLost" === px
          })).map((xx => {
            let {
              atMs: px
            } = xx;
            return {
              kind: "graphicsCrash",
              atMs: px
            }
          })), ...xx.hidden.map((xx => ({
            kind: "hidden",
            atMs: xx.startMs,
            endMs: xx.endMs
          }))), ...xx.extraMarkers].filter((xx => xx.atMs >= px.startMs && xx.atMs <= px.endMs && (px.contains(xx.atMs) || px.contains(xx.atMs - 1)))).sort(((xx, px) => xx.atMs - px.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: xx,
          extraMarkers: this.data.markers,
          hidden: px,
          timeline: this.timeline
        })
      }
    }

    function ap(xx) {
      return px => xx >= px.startMs && xx < px.endMs
    }
    class wp {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (xx, px, gx) => {
            let {
              replayer: Zx
            } = gx;
            this.record(xx), px && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(Zx)
            })))
          }
        }
      }
      settle(xx) {
        const px = xx.iframe.contentDocument;
        if (null === px || void 0 === px || !px.documentElement.classList.contains("rrweb-paused")) return;
        const gx = xx.getMetaData().startTime + xx.getCurrentTime();
        ! function(xx, px, gx, Zx) {
          for (const Px of xx) {
            const xx = Px.effect,
              Ux = gx.get(px.getId(xx.target)),
              bx = void 0 === Ux ? 1 / 0 : Zx - Ux,
              Fx = Math.min(Math.max(bx, Number(Px.currentTime)), Number(xx.getComputedTiming().endTime));
            Number.isFinite(Fx) && (Px.currentTime = Fx)
          }
        }(px.getAnimations(), xx.getMirror(), this.addedAt, gx)
      }
      record(xx) {
        if (xx.type === Dx.b.FullSnapshot) this.addedAt.clear();
        else if (xx.type === Dx.b.IncrementalSnapshot && xx.data.source === Dx.c.Mutation) {
          for (const {
              id: px
            }
            of xx.data.removes) this.addedAt.delete(px);
          for (const {
              node: px
            }
            of xx.data.adds) this.addedAt.set(px.id, xx.timestamp)
        }
      }
    }
    const Np = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      lp = new Set(["srcset", "imagesrcset"]),
      Ip = new Set(["to", "from", "by", "values"]),
      cp = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      vp = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      dp = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      Yp = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      qp = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      hp = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      np = /^data:image\/(?!svg)/i,
      op = "about:invalid";

    function Lp(xx, px) {
      let {
        hosts: gx
      } = px, Zx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Px = xx.trim();
      if (/[\\\u0000-\u001f]/.test(Px)) return !1;
      if (!hp.test(Px)) return !0;
      let Ux;
      try {
        Ux = new URL(Px.startsWith("//") ? `https:${Px}` : Px)
      } catch {
        return !1
      }
      return "data:" === Ux.protocol ? Zx ? "text/css" !== Px.slice(5).split(/[,;]/)[0].trim().toLowerCase() : np.test(Px) : "blob:" === Ux.protocol || ("http:" === Ux.protocol || "https:" === Ux.protocol) && gx.some((xx => Ux.hostname === xx || Ux.hostname.endsWith(`.${xx}`)))
    }

    function Tp(xx, px) {
      return xx.replace(vp, (function(xx) {
        for (var gx = arguments.length, Zx = new Array(gx > 1 ? gx - 1 : 0), Px = 1; Px < gx; Px++) Zx[Px - 1] = arguments[Px];
        if (Lp(Zx.slice(0, 7).find((xx => "string" === typeof xx)), px, !0)) return xx;
        const Ux = xx.slice(0, 4).toLowerCase();
        return "url(" === Ux ? `url("${op}")` : "@imp" === Ux ? `@import "${op}"` : `"${op}"`
      }))
    }

    function Cp(xx) {
      return qp.test(xx.replace(vp, '""'))
    }

    function Hp(xx) {
      let px = "between";
      for (let gx = 0; gx < xx.length; gx++) {
        const Zx = xx[gx];
        if ("/" === Zx && "*" === xx[gx + 1]) {
          if (gx = xx.indexOf("*/", gx + 2), -1 === gx) return "open";
          gx++, px = "between"
        } else if ('"' === Zx || "'" === Zx) {
          for (gx++; gx < xx.length && xx[gx] !== Zx && !/[\n\r\f]/.test(xx[gx]); gx++) "\\" === xx[gx] && gx++;
          if (gx >= xx.length) return "open";
          px = "token"
        } else "\\" === Zx ? (gx++, px = "token") : ";" === Zx || "{" === Zx || "}" === Zx ? px = "between" : /\s/.test(Zx) || (px = "token")
      }
      return px
    }

    function Bp(xx, px) {
      const gx = Tp(xx, px);
      if (Cp(gx) || "open" === Hp(gx)) return "";
      if (!gx.includes("\\")) return gx;
      const Zx = function(xx) {
        return xx.replace(Yp, ((xx, px, gx) => void 0 !== px ? String.fromCodePoint(Math.min(parseInt(px, 16), 1114111)) : null !== gx && void 0 !== gx ? gx : ""))
      }(gx);
      return Tp(Zx, px) !== Zx || Cp(Zx) ? "" : gx
    }

    function ep(xx, px) {
      const gx = dp.test(xx) ? Bp(xx, px) : xx;
      return gx.split("/* rr_split */").every((xx => "between" === Hp(xx))) ? gx : ""
    }

    function Xp(xx, px, gx) {
      if ("string" === typeof px) {
        const Zx = xx.toLowerCase();
        if (cp.has(Zx)) return null;
        if (lp.has(Zx)) return function(xx, px) {
          return xx.split(",").every((xx => {
            const gx = xx.trim().split(/\s+/)[0];
            return void 0 === gx || "" === gx || Lp(gx, px)
          }))
        }(px, gx) ? px : null;
        if (Ip.has(Zx)) {
          return px.split(";").every((xx => Lp(xx, gx))) ? Xp("", px, gx) : null
        }
        return Np.has(Zx) ? Lp(px, gx) ? px : null : "_csstext" === Zx ? ep(px, gx) : dp.test(px) ? Bp(px, gx) : px
      }
      if (Array.isArray(px)) return px.map((xx => Xp("", xx, gx)));
      if (null !== px && "object" === typeof px) {
        const Zx = "style" === xx.toLowerCase(),
          Px = {};
        for (const [xx, bx] of Object.entries(px)) Px[xx] = Xp(Zx ? "" : xx, bx, gx);
        const {
          id: Ux
        } = Px;
        if ("number" === typeof Ux && gx.styleTextIds.has(Ux))
          for (const xx of ["textContent", "value"]) {
            const px = Px[xx];
            "string" === typeof px && (Px[xx] = ep(px, gx))
          }
        return Px
      }
      return px
    }

    function yp(xx, px) {
      const gx = (xx, Zx) => {
        if (null === xx || "object" !== typeof xx) return;
        const Px = xx;
        if (px(Px, Zx), Array.isArray(Px.childNodes))
          for (const px of Px.childNodes) gx(px, Px.id)
      };
      for (const Zx of xx) {
        const xx = Zx.data;
        if (Zx.type === Dx.b.FullSnapshot) gx(null === xx || void 0 === xx ? void 0 : xx.node, null);
        else if (Zx.type === Dx.b.IncrementalSnapshot && Array.isArray(null === xx || void 0 === xx ? void 0 : xx.adds))
          for (const px of xx.adds) gx(null === px || void 0 === px ? void 0 : px.node, null === px || void 0 === px ? void 0 : px.parentId)
      }
    }

    function Dp(xx) {
      const px = new Set,
        gx = [];
      yp(xx, ((xx, Zx) => {
        let {
          id: Px,
          tagName: Ux
        } = xx;
        "number" === typeof Px && ("string" === typeof Ux && "style" === Ux.toLowerCase() && px.add(Px), gx.push({
          id: Px,
          parentId: Zx
        }))
      }));
      const Zx = new Set;
      for (const {
          id: Px,
          parentId: Ux
        }
        of gx) "number" === typeof Ux && px.has(Ux) && Zx.add(Px);
      return Zx
    }
    const Jp = {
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
      Qp = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      Kp = "(min-width: 0px)",
      Wp = "(not (min-width: 0px))",
      tp = /@media\b[^{;]*/gi,
      Op = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      Vp = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      Mp = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function Gp(xx) {
      const px = xx.attributes,
        gx = null === px || void 0 === px ? void 0 : px.rel,
        Zx = null === px || void 0 === px ? void 0 : px.href;
      return "link" === xx.tagName && "string" === typeof gx && gx.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof Zx ? Zx : null
    }

    function Sp(xx) {
      const px = new Map;
      yp(xx, (xx => {
        const gx = Gp(xx);
        null !== gx && px.set(xx.id, gx)
      }));
      const gx = new Map;
      for (const Px of xx) {
        const xx = Px.data;
        if (Px.type === Dx.b.IncrementalSnapshot && (null === xx || void 0 === xx ? void 0 : xx.source) === Dx.c.Mutation)
          for (const Px of null !== (Zx = xx.attributes) && void 0 !== Zx ? Zx : []) {
            var Zx;
            const xx = Px.attributes._cssText,
              Ux = px.get(Px.id);
            "string" !== typeof xx || void 0 === Ux || gx.has(Ux) || gx.set(Ux, xx)
          }
      }
      return gx
    }

    function ip(xx, px, gx) {
      var Zx;
      if ("string" === typeof xx) {
        if (!px) return xx;
        const Zx = function(xx) {
          return xx.replace(Vp, "$1-webkit-mask-clip: $3; $2")
        }(xx);
        return null === gx.pointer ? Zx : function(xx, px) {
          return xx.replace(tp, (xx => xx.replace(Op, ((xx, gx, Zx) => {
            const Px = gx.toLowerCase(),
              Ux = Jp[px][Px];
            if (void 0 === Zx) return "none" === Ux ? Wp : Kp;
            const bx = Zx.toLowerCase();
            return Qp[Px].includes(bx) ? bx === Ux ? Kp : Wp : xx
          }))))
        }(Zx, gx.pointer)
      }
      if (Array.isArray(xx)) {
        let px = !1;
        const Zx = xx.map((xx => {
          const Zx = ip(xx, !1, gx);
          return px ||= Zx !== xx, Zx
        }));
        return px ? Zx : xx
      }
      if (null === xx || "object" !== typeof xx) return xx;
      const Px = function(xx, px) {
          const gx = xx.attributes,
            Zx = Gp(xx),
            Px = null !== Zx && void 0 === (null === gx || void 0 === gx ? void 0 : gx._cssText) ? px.sheets.get(Zx) : void 0;
          return void 0 === Px ? xx : {
            ...xx,
            attributes: {
              ...gx,
              _cssText: Px
            }
          }
        }(xx, gx),
        {
          id: Ux
        } = Px,
        bx = "number" === typeof Ux && gx.styleTextIds.has(Ux);
      let Fx = null;
      for (const [fx, zx] of Object.entries(Px)) {
        const xx = ip(zx, Mp.has(fx) || bx && ("textContent" === fx || "value" === fx), gx);
        xx !== zx && (Fx ??= {
          ...Px
        }, Fx[fx] = xx)
      }
      return null !== (Zx = Fx) && void 0 !== Zx ? Zx : Px
    }
    const rp = "brv-styles",
      mp = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      Ep = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${mp.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class jp {
      static create(xx, px, gx, Zx, Px, Ux, bx, Fx) {
        if (!px.some((xx => xx.type === Dx.b.FullSnapshot))) return null;
        const fx = function(xx, px) {
          const gx = {
            sheets: Sp(xx),
            styleTextIds: Dp(xx),
            pointer: px
          };
          return xx.map((xx => {
            if (xx.type !== Dx.b.FullSnapshot && xx.type !== Dx.b.IncrementalSnapshot) return xx;
            const px = ip(xx.data, !1, gx);
            return px === xx.data ? xx : {
              ...xx,
              data: px
            }
          }))
        }(function(xx, px) {
          const gx = {
            hosts: px,
            styleTextIds: Dp(xx)
          };
          return xx.map((xx => xx.type === Dx.b.Meta ? xx : {
            ...xx,
            data: Xp("data", xx.data, gx)
          }))
        }(px, Ux), gx);
        return new jp(xx, fx, Zx, Px, bx, Fx)
      }
      constructor(xx, px, gx, Zx, Px, Ux) {
        var bx, Fx, fx, zx;
        this.domClock = gx, this.canvasSelectors = Zx, this.videoLayer = Px, this.replayer = void 0, this.pausedAnimations = new wp, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (bx = null === (Fx = px[0]) || void 0 === Fx ? void 0 : Fx.timestamp) && void 0 !== bx ? bx : 0, this.lastDomMs = null !== (fx = null === (zx = px.at(-1)) || void 0 === zx ? void 0 : zx.timestamp) && void 0 !== fx ? fx : 0, this.replayer = new Dx.h(px, {
          root: xx,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: mp
        }), this.replayer.on("resize", (xx => {
          const {
            width: px,
            height: gx
          } = xx;
          Ux({
            width: px,
            height: gx
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(xx, px) {
        const gx = this.domOffsetAt(xx);
        px ? this.replayer.play(gx) : this.replayer.pause(gx), this.lastDomCheckMs = performance.now()
      }
      update(xx, px, gx) {
        gx - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = gx, this.placeVideoOverCanvas()), px && gx - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = gx, this.checkDrift(xx))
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
        const px = this.domOffsetAt(xx);
        px >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - px) > 400 && this.replayer.play(px)
      }
      placeVideoOverCanvas() {
        const xx = this.replayer.iframe.contentDocument,
          px = null === xx ? null : function(xx, px) {
            for (const gx of px) {
              const px = xx.querySelector(gx);
              if (null !== px) return px
            }
            return null
          }(xx, this.canvasSelectors),
          gx = this.videoLayer.element;
        null !== px ? (gx.previousSibling !== px && px.after(gx), gx.style.display = "", gx.style.left = `${px.offsetLeft}px`, gx.style.top = `${px.offsetTop}px`, gx.style.width = `${px.offsetWidth}px`, gx.style.height = `${px.offsetHeight}px`) : gx.style.display = "none"
      }
    }
    const Rp = {
      width: 1280,
      height: 720
    };
    class Ap {
      constructor(xx, px) {
        this.root = xx, this.onViewportChanged = px, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", xx.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(xx)
      }
      setViewport(xx) {
        var px;
        null === xx || xx.width <= 0 || xx.height <= 0 || xx.width === (null === (px = this.viewport) || void 0 === px ? void 0 : px.width) && xx.height === this.viewport.height || (this.viewport = xx, this.element.style.width = `${xx.width}px`, this.element.style.height = `${xx.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var xx;
        const px = null !== (xx = this.viewport) && void 0 !== xx ? xx : Rp,
          gx = this.root.getBoundingClientRect(),
          Zx = Math.min(gx.width / px.width, gx.height / px.height),
          Px = (gx.width - px.width * Zx) / 2,
          Ux = (gx.height - px.height * Zx) / 2;
        this.element.style.transform = `translate(${Px}px, ${Ux}px) scale(${Zx})`
      }
    }
    class xg {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : gp;
        this.urls = void 0, this.urls = new Pp(xx, "video URLs", px, gx)
      }
      reset(xx) {
        this.urls.reset(xx.flatMap((xx => {
          var px;
          return null !== (px = function(xx) {
            return "url" in xx ? null === xx.url ? null : {
              sequence: xx.sequence,
              url: xx.url
            } : void 0 === xx.partUrls ? null : {
              sequence: xx.sequence,
              partUrls: xx.partUrls
            }
          }(xx)) && void 0 !== px ? px : []
        })))
      }
      get(xx) {
        return this.urls.get(xx)
      }
      update(xx, px, gx) {
        this.urls.request(function(xx, px, gx, Zx) {
          return xx.filter((xx => xx.endMs > px && xx.startMs < px + gx && Zx(xx.sequence))).map((xx => xx.sequence))
        }(xx, px, 12e4 * Math.max(1, gx), (xx => this.urls.needs(xx))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function pg(xx, px, gx) {
      const Zx = [];
      let Px = xx.length,
        Ux = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, xx.length)
      }, (() => (async () => {
        for (; Ux < Px;) {
          const Fx = Ux++;
          try {
            Zx[Fx] = await px(xx[Fx], gx)
          } catch (bx) {
            if (gx.aborted) throw bx;
            console.warn(`Replay video part ${Fx} failed to load; playing the parts before it.`, bx), Px = Math.min(Px, Fx)
          }
        }
      })()))), Zx.slice(0, Px)
    }

    function gg(xx) {
      const px = [];
      let gx = 0;
      for (const kx of xx) px.push(gx), gx += kx.byteLength;
      let Zx = 0;
      const Px = gx => {
          for (; px[Zx] > gx;) Zx--;
          for (; Zx + 1 < px.length && px[Zx + 1] <= gx;) Zx++;
          return xx[Zx][gx - px[Zx]]
        },
        Ux = xx => Px(xx) * 2 ** 24 + 65536 * Px(xx + 1) + 256 * Px(xx + 2) + Px(xx + 3);
      let bx = 0,
        Fx = !1,
        fx = !1,
        zx = 0;
      for (; bx + 8 <= gx;) {
        const xx = String.fromCharCode(Px(bx + 4), Px(bx + 5), Px(bx + 6), Px(bx + 7));
        let px = Ux(bx);
        if (1 === px) {
          if (bx + 16 > gx) break;
          px = Ux(bx + 8) * 2 ** 32 + Ux(bx + 12)
        } else 0 === px && (px = gx - bx);
        if (px < 8 || bx + px > gx) break;
        bx += px, "moov" === xx ? Fx = !0 : "moof" === xx ? fx = !0 : "mdat" === xx && fx ? (fx = !1, zx = bx) : !fx && zx > 0 && (zx = bx)
      }
      return Fx && zx > 0 ? zx : null
    }
    async function Zg(xx, px) {
      const gx = await fetch(xx, {
        signal: px
      });
      if (!gx.ok) throw new Error(`HTTP ${gx.status}`);
      return gx.arrayBuffer()
    }
    class Pg {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zg,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = xx, this.capacity = px, this.blobs = new Map
      }
      get(xx, px) {
        const gx = Ug(xx, px),
          Zx = this.blobs.get(gx);
        return void 0 === Zx ? null : (this.remember(gx, Zx), Zx)
      }
      async load(xx, px, gx) {
        const Zx = await pg(px, this.fetchPart, gx),
          Px = function(xx) {
            const px = xx.map((xx => new Uint8Array(xx))),
              gx = gg(px);
            return null === gx ? null : new Blob(function(xx, px) {
              const gx = [];
              let Zx = px;
              for (const Px of xx) {
                if (Zx <= 0) break;
                gx.push(Px.byteLength <= Zx ? Px : Px.subarray(0, Zx)), Zx -= Px.byteLength
              }
              return gx
            }(px, gx), {
              type: "video/mp4"
            })
          }(Zx);
        return null !== Px && Zx.length === px.length && this.remember(Ug(xx, px.length), Px), Px
      }
      remember(xx, px) {
        this.blobs.delete(xx), this.blobs.set(xx, px), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function Ug(xx, px) {
      return `${xx}/${px}`
    }

    function bg(xx) {
      const px = function(xx) {
        return xx.map(((px, gx) => {
          const Zx = xx[gx + 1];
          return void 0 === Zx ? px.endMs : Math.min(px.endMs, Zx.startMs)
        }))
      }(xx);
      return xx.map(((xx, gx) => ({
        ...xx,
        endMs: px[gx]
      }))).filter((xx => xx.endMs > xx.startMs))
    }

    function Fg(xx, px) {
      let gx = 0,
        Zx = xx.length - 1;
      for (; gx <= Zx;) {
        const Px = gx + Zx >> 1,
          Ux = xx[Px];
        if (px < Ux.startMs) Zx = Px - 1;
        else {
          if (!(px >= Ux.endMs)) return Ux;
          gx = Px + 1
        }
      }
      return null
    }

    function fg(xx, px) {
      return (px - xx.startMs) / 1e3
    }

    function zg(xx) {
      return Math.max(.4, .1 * xx)
    }

    function kg(xx) {
      return Math.max(.0625, Math.min(16, xx))
    }
    class sg {
      constructor(xx, px, gx, Zx, Px, Ux, bx) {
        this.still = px, this.clock = gx, this.frameDurationS = Zx, this.wallNowMs = Px, this.onLoadFailed = bx, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new Pg, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = bg(xx), this.segmentUrls = new xg(Ux), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(xx) {
        var px, gx;
        const Zx = null !== (px = null !== (gx = Fg(this.segments, xx)) && void 0 !== gx ? gx : this.segments.find((px => px.startMs > xx))) && void 0 !== px ? px : this.segments.at(-1);
        return void 0 === Zx ? null : {
          width: Zx.width,
          height: Zx.height
        }
      }
      failedAt(xx) {
        const px = Fg(this.segments, xx);
        return null !== px && this.failed.has(px.sequence)
      }
      replaceSegments(xx, px) {
        for (const gx of this.slots.values()) this.release(gx);
        this.slots.clear(), this.failed.clear(), this.segments = bg(xx), this.segmentUrls.reset(this.segments), this.still = px
      }
      update(xx) {
        var px, gx;
        this.segmentUrls.update(this.segments, xx, this.clock.speed);
        const Zx = Fg(this.segments, xx),
          Px = function(xx, px) {
            const gx = xx.find((xx => xx.startMs > px));
            return void 0 === gx ? null : gx.startMs - px <= ("parts" in gx ? 15e3 : 8e3) ? gx : null
          }(this.segments, xx);
        this.evictExcept([Zx, Px, null !== (px = null === (gx = this.shown) || void 0 === gx ? void 0 : gx.segment) && void 0 !== px ? px : null]), null !== Px && this.getSlot(Px), this.showStill(null === Zx ? function(xx, px, gx) {
          if (null === px) return null;
          const Zx = xx.at(-1);
          return void 0 === Zx ? gx >= px.atMs - 1e4 ? px : null : gx >= Zx.endMs && Math.abs(px.atMs - Zx.endMs) <= 1e4 ? px : null
        }(this.segments, this.still, xx) : null);
        const Ux = null === Zx ? null : this.getSlot(Zx);
        if (null !== Ux) {
          this.sync(Ux, fg(Ux.segment, xx)), Ux.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !Ux.video.seeking && this.show(Ux);
          for (const xx of this.slots.values()) xx === Ux || xx.video.paused || xx.video.pause()
        } else {
          null === Zx && this.show(null);
          for (const xx of this.slots.values()) xx.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: xx,
          sumAbsDriftMs: px,
          maxAbsDriftMs: gx,
          withinOneFrame: Zx,
          seeks: Px
        } = this.stats;
        return {
          frames: xx,
          meanAbsDriftMs: 0 === xx ? 0 : px / xx,
          maxAbsDriftMs: gx,
          withinOneFrame: 0 === xx ? 1 : Zx / xx,
          seeks: Px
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
      sync(xx, px) {
        const {
          video: gx
        } = xx;
        if (gx.seeking) return;
        const {
          playing: Zx,
          speed: Px
        } = this.clock, Ux = Zx && Px < 16, bx = function(xx) {
          let {
            targetS: px,
            currentS: gx,
            playing: Zx,
            speed: Px,
            frameDurationS: Ux
          } = xx;
          const bx = gx - px;
          if (!Zx) return Math.abs(bx) > Ux / 2 ? {
            kind: "seek",
            mediaTimeS: px
          } : {
            kind: "none"
          };
          if (Math.abs(bx) > zg(Px)) return {
            kind: "seek",
            mediaTimeS: px
          };
          if (Math.abs(bx) < Ux / 4) return {
            kind: "rate",
            playbackRate: kg(Px)
          };
          const Fx = Px - bx / .5;
          return {
            kind: "rate",
            playbackRate: kg(Math.max(.5 * Px, Math.min(1.5 * Px, Fx)))
          }
        }({
          targetS: px,
          currentS: gx.currentTime,
          playing: Ux,
          speed: Px,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === bx.kind) {
          const px = this.seekLatencyS * Px,
            Fx = Zx ? Ux ? Math.min(px, zg(Px) / 2) : px : 0;
          xx.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, Ux && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), gx.currentTime = Math.max(0, bx.mediaTimeS + Fx)
        } else "rate" === bx.kind && Math.abs(gx.playbackRate - bx.playbackRate) > .001 && (gx.playbackRate = bx.playbackRate);
        Ux && gx.paused && gx.currentTime < gx.duration ? (gx.playbackRate = kg(Px), gx.play().catch((xx => {
          console.warn("Replay video refused to play.", xx)
        }))) : Ux || gx.paused || gx.pause()
      }
      getSlot(xx) {
        const px = this.slots.get(xx.sequence);
        if (void 0 !== px) return px;
        const gx = "parts" in xx ? this.blobs.get(xx.sequence, xx.parts) : null,
          Zx = null === gx ? this.segmentUrls.get(xx.sequence) : null;
        if ("pending" === Zx) return null;
        if ("failed" === Zx) return this.failed.has(xx.sequence) || (console.error(`Replay video segment ${xx.sequence} has no URLs to load.`), this.markFailed(xx)), null;
        const Px = document.createElement("video");
        Px.className = "brv-video", Px.muted = !0, Px.playsInline = !0, Px.preload = "auto", Px.disablePictureInPicture = !0;
        const Ux = {
          segment: xx,
          video: Px,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== gx ? this.playBlob(Ux, gx) : null !== Zx && ("url" in Zx ? Px.src = Zx.url : this.loadParts(Ux, Zx.partUrls)), Px.addEventListener("seeked", (() => {
          if (null !== Ux.seekStartedWallMs) {
            const xx = (this.wallNowMs() - Ux.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, xx), Ux.seekStartedWallMs = null
          }
        })), Px.addEventListener("loadeddata", (() => {
          this.slots.get(xx.sequence) === Ux && this.failed.delete(xx.sequence)
        })), Px.addEventListener("error", (() => {
          this.slots.get(xx.sequence) === Ux && (console.error(`Replay video segment ${xx.sequence} failed to load.`, Px.error), this.markFailed(xx))
        })), this.watchFrames(Ux), this.element.appendChild(Px), this.slots.set(xx.sequence, Ux), Ux
      }
      loadParts(xx, px) {
        this.blobs.load(xx.segment.sequence, px, xx.abort.signal).then((px => {
          if (this.slots.get(xx.segment.sequence) === xx) return null === px ? (console.error(`Replay video segment ${xx.segment.sequence} has no playable parts.`), void this.markFailed(xx.segment)) : void this.playBlob(xx, px)
        }), (px => {
          this.slots.get(xx.segment.sequence) === xx && (console.error(`Replay video segment ${xx.segment.sequence} failed to load.`, px), this.markFailed(xx.segment))
        }))
      }
      playBlob(xx, px) {
        xx.objectUrl = URL.createObjectURL(px), xx.video.src = xx.objectUrl
      }
      markFailed(xx) {
        this.failed.add(xx.sequence), this.onLoadFailed()
      }
      showStill(xx) {
        const px = null !== xx && xx.url !== this.failedStillUrl ? xx : null;
        null !== px && this.stillImage.getAttribute("src") !== px.url && (this.stillImage.src = px.url);
        const gx = null !== px && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        gx !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", gx), this.stillShown = gx)
      }
      show(xx) {
        var px;
        this.shown !== xx && (null === (px = this.shown) || void 0 === px || px.video.classList.remove("brv-video-shown"), null === xx || void 0 === xx || xx.video.classList.add("brv-video-shown"), this.shown = xx)
      }
      evictExcept(xx) {
        for (const [px, gx] of this.slots) xx.includes(gx.segment) || (this.release(gx), this.slots.delete(px))
      }
      release(xx) {
        this.shown === xx && (this.shown = null), xx.abort.abort(), xx.video.pause(), xx.video.removeAttribute("src"), xx.video.load(), xx.video.remove(), null !== xx.objectUrl && URL.revokeObjectURL(xx.objectUrl)
      }
      watchFrames(xx) {
        const {
          video: px
        } = xx;
        if ("function" !== typeof px.requestVideoFrameCallback) return;
        const gx = (Zx, Px) => {
          if (!this.slots.has(xx.segment.sequence)) return;
          const Ux = px.ownerDocument.defaultView,
            bx = null === Ux ? 0 : Ux.performance.timeOrigin - performance.timeOrigin,
            Fx = fg(xx.segment, this.clock.timeAtWall(Px.expectedDisplayTime + bx)),
            fx = this.lastPresented,
            zx = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== fx && fx.slot === xx && zx && this.clock.playing && Px.mediaTime > fx.mediaTimeS) {
            const xx = Math.abs(function(xx, px, gx) {
              return gx < xx ? 1e3 * (gx - xx) : 1e3 * Math.max(0, gx - px)
            }(fx.mediaTimeS, Px.mediaTime, fx.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += xx, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, xx), xx <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: xx,
            mediaTimeS: Px.mediaTime,
            clockMediaTimeS: Fx
          }, px.requestVideoFrameCallback(gx)
        };
        px.requestVideoFrameCallback(gx)
      }
    }
    const ag = 1 / 30,
      wg = ["#noa-canvas", "#noa-container"];
    class Ng {
      constructor(xx, px) {
        var gx, Zx, Px, Ux, bx, Fx, fx, zx;
        let kx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.Hs = () => {
          this.frame = requestAnimationFrame(this.Hs);
          const xx = performance.now();
          this.applySkips();
          const px = this.clock.timeMs();
          this.annotations.update(px, this.clock.speed), this.videoLayer.update(px), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(px)) : this.domLayer.update(px, this.clock.playing, xx);
          const gx = this.getState();
          (null === this.lastState || function(xx, px) {
            return Object.keys(xx).some((gx => "positionMs" === gx ? Math.floor(xx.positionMs / 1e3) !== Math.floor(px.positionMs / 1e3) : xx[gx] !== px[gx]))
          }(gx, this.lastState)) && this.emitState(gx)
        };
        const sx = () => performance.now();
        this.lowFps = null !== (gx = kx.lowFps) && void 0 !== gx ? gx : 25;
        const ax = new Vx(px.domEvents);
        this.timeline = new Qx(px.windows.length > 0 ? px.windows : [Wx(px, ax)]), this.chapters = [...px.chapters].sort(((xx, px) => xx.startMs - px.startMs)), this.annotations = new sp(px, ax, this.timeline, {
          inactivityThresholdMs: null !== (Zx = kx.inactivityThresholdMs) && void 0 !== Zx ? Zx : 1e4,
          loadTelemetryChunk: null !== (Px = kx.loadTelemetryChunk) && void 0 !== Px ? Px : null,
          telemetryUrls: null !== (Ux = kx.telemetryUrls) && void 0 !== Ux ? Ux : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new Zp(null !== (bx = kx.refreshUrls) && void 0 !== bx ? bx : null, (xx => {
          this.videoLayer.replaceSegments(Kx(xx.videoSegments), xx.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(xx.telemetryChunks)
        })), this.clock = new tx(this.timeline.startMs, sx), this.stage = new Ap(xx, (() => {
          var xx;
          null === (xx = this.domLayer) || void 0 === xx || xx.invalidateCanvasRect()
        })), this.videoLayer = new sg(Kx(px.videoSegments), px.still, this.clock, ag, sx, null !== (Fx = kx.segmentUrls) && void 0 !== Fx ? Fx : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = jp.create(this.stage.element, px.domEvents, px.recordedPointer, ax, null !== (fx = kx.canvasSelectors) && void 0 !== fx ? fx : wg, null !== (zx = kx.resourceHosts) && void 0 !== zx ? zx : [], this.videoLayer, (xx => {
          this.stage.setViewport(xx)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.Hs()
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
        this.clock.pause(), this.seekBy(xx * ag * 1e3)
      }
      setSpeed(xx) {
        var px;
        this.clock.setSpeed(xx), null === (px = this.domLayer) || void 0 === px || px.setSpeed(xx), this.emit()
      }
      setSkipInactive(xx) {
        this.skipInactive = xx, this.emit()
      }
      goToChapter(xx) {
        const px = this.clock.timeMs(),
          gx = 1 === xx ? this.chapters.find((xx => xx.startMs > px + 500)) : this.chapters.findLast((xx => xx.startMs < px - 2e3));
        void 0 !== gx && this.seekToTime(gx.startMs)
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
        const px = this.clock.timeMs(),
          gx = this.timeline.nextPlayableTime(px);
        if (null === gx) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const Zx = this.skipInactive ? this.annotations.inactiveRanges.find((xx => gx >= xx.startMs && gx < xx.endMs - 500)) : void 0,
          Px = null !== (xx = null === Zx || void 0 === Zx ? void 0 : Zx.endMs) && void 0 !== xx ? xx : gx;
        Px !== px && this.seekToTime(Px)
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
        for (const px of this.listeners) px(xx)
      }
    }
    const lg = 2500,
      Ig = 5;

    function cg(xx) {
      let {
        label: px,
        vk: gx,
        wide: Zx = !1
      } = xx;
      return (0, Ix.jsx)("span", {
        className: `brv-key${gx?" brv-key-held":""}${Zx?" brv-key-wide":""}`,
        children: px
      })
    }
    const vg = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function dg(xx) {
      const [px, gx] = (0, Zx.useState)({
        bits: 0,
        presses: []
      });
      return (0, Zx.useEffect)((() => {
        let px = 0,
          Zx = "";
        const Px = () => {
          px = requestAnimationFrame(Px);
          const Ux = xx.timeline.toTime(xx.getPositionMs()),
            {
              actions: bx,
              keys: Fx
            } = xx.input,
            ax = function(xx, px) {
              const gx = zx(xx, px);
              return gx < 0 ? 0 : xx[gx].bits
            }(bx, Ux),
            wx = function(xx, px, gx, Zx) {
              const Px = Math.floor(px / gx) * gx,
                Ux = new Map;
              for (let bx = zx(xx, Px + gx); bx >= 0 && xx[bx].atMs >= Px; bx--) {
                const px = xx[bx];
                if (!px.down || !px.inPlay || px.atMs === Px + gx) continue;
                const Zx = {
                    code: px.code,
                    unbound: fx(px)
                  },
                  Fx = kx(Zx),
                  zx = Ux.get(Fx);
                void 0 === zx ? Ux.set(Fx, {
                  key: Zx,
                  presses: 1
                }) : zx.presses++
              }
              return [...Ux].sort(((xx, px) => sx([xx[0], xx[1].presses], [px[0], px[1].presses]))).slice(0, Zx).map((xx => {
                let [, {
                  key: px
                }] = xx;
                return px
              }))
            }(Fx, Ux, lg, Ig),
            Nx = `${ax};${wx.map((xx=>kx(xx))).join(",")}`;
          Nx !== Zx && (Zx = Nx, gx({
            bits: ax,
            presses: wx
          }))
        };
        return Px(), () => {
          cancelAnimationFrame(px)
        }
      }), [xx]), px
    }

    function Yg(xx) {
      let {
        controller: px,
        labels: gx
      } = xx;
      const {
        bits: Zx,
        presses: Px
      } = dg(px), Ux = xx => function(xx, px) {
        return 0 !== (xx & 1 << bx.indexOf(px))
      }(Zx, xx);
      return (0, Ix.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, Ix.jsx)("div", {
          className: "brv-input-slot",
          children: Px.map((xx => {
            const px = wx(xx.code);
            return (0, Ix.jsx)("span", {
              className: xx.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: xx.unbound ? gx.unboundKey(px) : px
            }, kx(xx))
          }))
        }), (0, Ix.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, Ix.jsxs)("div", {
            className: "brv-keys",
            children: [(0, Ix.jsx)("div", {
              className: "brv-keys-row",
              children: (0, Ix.jsx)(cg, {
                label: "W",
                vk: Ux("forward")
              })
            }), (0, Ix.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, Ix.jsx)(cg, {
                label: "A",
                vk: Ux("left")
              }), (0, Ix.jsx)(cg, {
                label: "S",
                vk: Ux("backward")
              }), (0, Ix.jsx)(cg, {
                label: "D",
                vk: Ux("right")
              })]
            }), (0, Ix.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, Ix.jsx)(cg, {
                label: "Shift",
                vk: Ux("sprint")
              }), (0, Ix.jsx)(cg, {
                label: "Ctrl",
                vk: Ux("crouch")
              }), (0, Ix.jsx)(cg, {
                label: "Space",
                vk: Ux("jump"),
                wide: !0
              })]
            })]
          }), (0, Ix.jsx)("div", {
            className: "brv-mouse",
            children: vg.map((xx => {
              let {
                action: px,
                className: gx
              } = xx;
              return (0, Ix.jsx)("span", {
                className: `${gx}${Ux(px)?" brv-key-held":""}`
              }, px)
            }))
          })]
        })]
      })
    }
    const qg = {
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

    function hg(xx) {
      let {
        path: px
      } = xx;
      return (0, Ix.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, Ix.jsx)("path", {
          d: px
        })
      })
    }
    const ng = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function og(xx) {
      let {
        label: px,
        onClick: gx,
        children: Zx
      } = xx;
      return (0, Ix.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: px,
        "aria-label": px,
        onClick: gx,
        children: Zx
      })
    }

    function Lg(xx) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === xx ? document.exitFullscreen() : xx.requestFullscreen()).catch((xx => {
        console.warn("Couldn't toggle fullscreen.", xx)
      }))
    }

    function Tg(xx) {
      let {
        data: px,
        className: gx,
        autoPlay: Px = !1,
        options: Ux,
        labels: bx = qg,
        onController: Fx
      } = xx;
      const fx = (0, Zx.useRef)(null),
        zx = (0, Zx.useRef)(null),
        kx = (0, Zx.useRef)(Ux);
      kx.current = Ux;
      const sx = (0, Zx.useRef)(Px);
      sx.current = Px;
      const ax = (0, Zx.useRef)(Fx);
      ax.current = Fx;
      const [wx, Nx] = (0, Zx.useState)(null), [lx, cx] = (0, Zx.useState)(null), [dx, Yx] = (0, Zx.useState)(!0), qx = () => {
        Yx((xx => !xx))
      };
      (0, Zx.useEffect)((() => {
        var xx;
        ! function(xx) {
          if (null !== xx.getElementById(rp)) return;
          const px = xx.createElement("style");
          px.id = rp, px.textContent = Ep, xx.head.appendChild(px)
        }(document);
        const gx = new Ng(fx.current, px, kx.current),
          Zx = gx.subscribe(cx);
        return Nx(gx), null === (xx = ax.current) || void 0 === xx || xx.call(ax, gx), sx.current && gx.play(), zx.current.focus({
          preventScroll: !0
        }), () => {
          var xx;
          Zx(), gx.destroy(), null === (xx = ax.current) || void 0 === xx || xx.call(ax, null)
        }
      }), [px]);
      const nx = null !== wx && wx.input.inputRecorded,
        ox = null === wx || null === lx ? void 0 : wx.chapters.findLast((xx => wx.timeline.toPosition(xx.startMs) <= lx.positionMs));
      return (0, Ix.jsxs)("div", {
        ref: zx,
        className: void 0 === gx ? "brv-player" : `brv-player ${gx}`,
        tabIndex: 0,
        onKeyDown: xx => {
          if (xx.target instanceof HTMLSelectElement) return;
          if (" " === xx.key && xx.target !== xx.currentTarget && xx.target instanceof HTMLButtonElement) return;
          const px = function(xx) {
            let {
              key: px,
              shiftKey: gx,
              ctrlKey: Zx,
              metaKey: Px,
              altKey: Ux
            } = xx;
            if (Zx || Px || Ux) return null;
            const bx = Number(px) - 1;
            if (/^[1-9]$/.test(px) && bx < yx.length) return {
              type: "setSpeed",
              speed: yx[bx]
            };
            switch (px.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: gx ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: gx ? 1e3 : 5e3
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
                  type: "chapter", direction: gx ? -1 : 1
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
          null !== px && null !== wx && null !== lx && (xx.preventDefault(), function(xx, px, gx, Zx) {
            switch (px.type) {
              case "togglePlay":
                xx.togglePlay();
                break;
              case "seekBy":
                xx.seekBy(px.deltaMs);
                break;
              case "stepFrame":
                xx.stepFrame(px.direction);
                break;
              case "setSpeed":
                xx.setSpeed(px.speed);
                break;
              case "chapter":
                xx.goToChapter(px.direction);
                break;
              case "toggleSkipInactive":
                xx.setSkipInactive(!gx.skipInactive);
                break;
              case "toggleFullscreen":
                Lg(Zx.root);
                break;
              case "toggleKeys":
                Zx.toggleKeys()
            }
          }(wx, px, lx, {
            root: xx.currentTarget,
            toggleKeys: qx
          }))
        },
        children: [(0, Ix.jsxs)("div", {
          ref: fx,
          className: "brv-viewport",
          onClick: () => {
            null === wx || void 0 === wx || wx.togglePlay()
          },
          children: [null !== lx && null !== lx.notice && (0, Ix.jsx)("div", {
            className: "brv-overlay",
            children: bx[lx.notice]
          }), null !== wx && dx && nx && (0, Ix.jsx)(Yg, {
            controller: wx,
            labels: bx
          })]
        }), null !== wx && null !== lx && (0, Ix.jsxs)(Ix.Fragment, {
          children: [(0, Ix.jsx)(hx, {
            controller: wx,
            frames: wx.frames,
            input: wx.input,
            markers: wx.markers,
            inactiveRanges: wx.inactiveRanges,
            videoGaps: wx.videoGaps,
            labels: bx
          }), wx.chapters.length > 1 && (0, Ix.jsx)("div", {
            className: "brv-chapters",
            children: wx.chapters.map((xx => (0, Ix.jsxs)("button", {
              type: "button",
              className: xx === ox ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                wx.seekToPosition(wx.timeline.toPosition(xx.startMs))
              },
              children: [xx.label, " \xb7 ", vx(xx.endMs - xx.startMs)]
            }, xx.startMs)))
          }), (0, Ix.jsxs)("div", {
            className: "brv-controls",
            children: [(0, Ix.jsx)(og, {
              label: lx.playing ? bx.pause : bx.play,
              onClick: () => {
                wx.togglePlay()
              },
              children: (0, Ix.jsx)(hg, {
                path: lx.playing ? ng.pause : ng.play
              })
            }), (0, Ix.jsxs)("span", {
              className: "brv-time",
              children: [vx(lx.positionMs), " / ", vx(lx.durationMs)]
            }), (0, Ix.jsx)("select", {
              className: "brv-speed",
              value: lx.speed,
              title: `${bx.speed} (1-${yx.length})`,
              "aria-label": bx.speed,
              onChange: xx => {
                wx.setSpeed(Number(xx.target.value))
              },
              children: yx.map((xx => (0, Ix.jsxs)("option", {
                value: xx,
                children: [xx, "x"]
              }, xx)))
            }), (0, Ix.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": lx.skipInactive,
              title: `${bx.skipInactive} (S)`,
              onClick: () => {
                wx.setSkipInactive(!lx.skipInactive)
              },
              children: [(0, Ix.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), bx.skipInactive]
            }), nx && (0, Ix.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": dx,
              title: `${bx.keys} (I)`,
              onClick: qx,
              children: [(0, Ix.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), bx.keys]
            }), document.fullscreenEnabled && (0, Ix.jsx)(og, {
              label: bx.fullscreen,
              onClick: () => {
                Lg(zx.current)
              },
              children: (0, Ix.jsx)(hg, {
                path: ng.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var Cg = gx(7117);
    const Hg = ["bloxd.io", window.location.hostname];

    function Bg(xx) {
      let {
        gameAnalyticsId: px,
        recordingId: gx,
        userContext: Px,
        autoPlay: Ux
      } = xx;
      const {
        t: bx
      } = (0, ox.D)(), [Fx, fx] = (0, Zx.useState)({
        status: "loading"
      }), [zx, kx] = (0, Zx.useState)(0), sx = (0, Zx.useMemo)((() => function(xx) {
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
          fps: px => xx("studio:replayFps", {
            fps: px
          }),
          keys: xx("studio:replayKeys"),
          unboundKey: px => xx("studio:replayUnboundKey", {
            key: px
          }),
          unboundKeys: px => xx("studio:replayUnboundKeys", {
            keys: px
          })
        }
      }(bx)), [bx]), ax = (0, Zx.useMemo)((() => ({
        resourceHosts: Hg,
        loadTelemetryChunk: Bx.A,
        refreshUrls: async () => (0, Bx.s)(await Cg.d.getReplay(Px, px, gx)),
        segmentUrls: {
          load: async xx => (await Cg.d.getReplaySegmentUrls(Px, px, gx, xx, [])).videoSegments,
          maxSequences: Xx.d
        },
        telemetryUrls: {
          load: async xx => (await Cg.d.getReplaySegmentUrls(Px, px, gx, [], xx)).telemetrySegments,
          maxSequences: Xx.f
        }
      })), [px, gx]);
      return (0, Zx.useEffect)((() => {
        let xx = !1;
        return fx({
          status: "loading"
        }), (0, Bx.D)({
          getReplay: () => Cg.d.getReplay(Px, px, gx),
          loadDomEvents: Bx.w,
          onPreparing: () => {
            fx({
              status: "preparing"
            })
          },
          wait: xx => new Promise((px => {
            setTimeout(px, xx)
          })),
          isCancelled: () => xx
        }).then((px => {
          if (!xx && null !== px) {
            const xx = (0, Bx.t)(px.replay, px.domEvents, (xx => bx("studio:replayVisit", {
              number: xx
            })));
            fx({
              status: "loaded",
              value: xx
            })
          }
        })).catch((px => {
          console.error("Failed to load studio replay", px), xx || fx({
            status: "error",
            message: (0, Bx.o)(px, bx("studio:replayLoadFailed"))
          })
        })), () => {
          xx = !0
        }
      }), [px, gx, zx]), "loading" === Fx.status ? (0, Ix.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, Ix.jsx)(Tx.e, {})
      }) : "preparing" === Fx.status ? (0, Ix.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, Ix.jsx)(Tx.e, {}), bx("studio:replayPreparing")]
      }) : "error" === Fx.status ? (0, Ix.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [Fx.message, (0, Ix.jsx)(Cx.S, {
          onClick: () => {
            kx((xx => xx + 1))
          },
          children: bx("general:tryAgain")
        })]
      }) : (0, Ix.jsx)(Tg, {
        className: "StudioReplayPlayer",
        data: Fx.value,
        labels: sx,
        options: ax,
        autoPlay: Ux || zx > 0
      })
    }

    function eg(xx) {
      let {
        onPlay: px
      } = xx;
      const {
        t: gx
      } = (0, ox.D)();
      return (0, Ix.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": gx("general:play"),
        onClick: px,
        children: (0, Ix.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, Ix.jsx)(Hx.b, {
            name: "play"
          })
        })
      })
    }
    const Xg = Bx.Q.replay,
      yg = Bx.Q.filters,
      Dg = Bx.Q.endedAt,
      Jg = {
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
      Qg = {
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

    function Kg(xx) {
      let {
        item: px,
        selected: gx,
        onSelect: Zx
      } = xx;
      const {
        t: Px
      } = (0, ox.D)(), bx = (0, Bx.q)(px);
      return (0, Ix.jsxs)("button", {
        type: "button",
        className: Ux()("StudioReplayListItem", {
          StudioReplayListItemSelected: gx
        }),
        onClick: Zx,
        children: [(0, Ix.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, Ix.jsx)("span", {
            children: (0, Bx.l)(px.startedAtMs)
          }), (0, Ix.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: vx(px.inGameDurationMs)
          })]
        }), bx.length > 0 && (0, Ix.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: bx.map((xx => (0, Ix.jsx)("span", {
            className: Ux()("StudioReplayTag", `StudioReplayTag-${xx}`),
            children: Px(Qg[xx])
          }, xx)))
        })]
      })
    }

    function Wg(xx) {
      let {
        gameAnalyticsId: px,
        userContext: gx,
        availability: Zx
      } = xx;
      const {
        t: Px
      } = (0, ox.D)();
      return "on" === Zx ? (0, Ix.jsx)(tg, {
        gameAnalyticsId: px,
        userContext: gx
      }) : "failed" === Zx ? (0, Ix.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Ix.jsx)(Hx.b, {
          name: "face-dizzy"
        }), Px("studio:replaysStartFailed"), (0, Ix.jsx)(Cx.S, {
          onClick: () => {
            nx.b.startNow()
          },
          children: Px("general:tryAgain")
        })]
      }) : (0, Ix.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, Ix.jsx)(Tx.e, {})
      })
    }

    function tg(xx) {
      var px, gx;
      let {
        gameAnalyticsId: Px,
        userContext: bx
      } = xx;
      const {
        t: Fx
      } = (0, ox.D)(), fx = function(xx, px) {
        const {
          t: gx
        } = (0, ox.D)(), [Px, Ux] = (0, Zx.useState)({
          status: "loading"
        });
        return (0, Zx.useEffect)((() => {
          let Zx = !1;
          return Ux({
            status: "loading"
          }), Cg.d.listReplays(px, xx).then((xx => {
            Zx || Ux({
              status: "loaded",
              value: xx
            })
          })).catch((xx => {
            console.error("Failed to list studio replays", xx), Zx || Ux({
              status: "error",
              message: (0, Bx.o)(xx, gx("studio:replaysLoadFailed"))
            })
          })), () => {
            Zx = !0
          }
        }), [xx]), Px
      }(Px, bx), [zx, kx] = (0, Lx.l)(), sx = (0, Bx.M)(zx.get(yg)), ax = (0, Bx.K)(zx.get(Dg)), wx = zx.get(Xg), Nx = "loaded" === fx.status ? (0, Bx.d)(fx.value.recordings, sx, ax) : [], lx = "loaded" === fx.status ? (0, Bx.S)(fx.value.recordings, Nx, wx) : [], cx = null !== (px = null !== wx && void 0 !== wx ? wx : null === (gx = lx[0]) || void 0 === gx ? void 0 : gx.recordingId) && void 0 !== px ? px : null, [vx, dx] = (0, Zx.useState)(wx), [Yx, qx] = (0, Zx.useState)(!1), hx = (0, Zx.useRef)(null), nx = (0, Zx.useRef)(null !== wx), Xx = (0, Zx.useRef)(null);

      function yx(xx) {
        xx === vx && xx === cx || (Xx.current = null, nx.current = !0, qx(!0), dx(xx), kx((px => {
          (0, Lx.f)(px, Xg, xx)
        }), {
          push: !0
        }))
      }

      function Dx(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        cx !== vx && (Xx.current = cx), kx((gx => {
          (0, Lx.f)(gx, Xg, cx), (0, Lx.f)(gx, yg, (0, Bx.j)(xx)), px && (0, Lx.f)(gx, Dg, null)
        }))
      }
      if ((0, Zx.useEffect)((() => {
          null !== wx && wx !== Xx.current && dx(wx)
        }), [wx]), (0, Zx.useEffect)((() => {
          nx.current && null !== hx.current && (nx.current = !1, hx.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [vx, fx.status]), "loading" === fx.status) return (0, Ix.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, Ix.jsx)(Tx.e, {})
      });
      if ("error" === fx.status) return (0, Ix.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Ix.jsx)(Hx.b, {
          name: "face-dizzy"
        }), fx.message]
      });
      const {
        recordings: Jx,
        dailyQuota: Qx
      } = fx.value;
      if (0 === Jx.length) return (0, Ix.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Ix.jsx)(Hx.b, {
          name: "video"
        }), Fx(0 === Qx ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const Kx = Bx.N.filter((xx => Jx.some((px => (0, Bx.G)(px, xx))))),
        Wx = cx !== vx;
      return (0, Ix.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, Ix.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== ax && (0, Ix.jsxs)(Cx.S, {
            active: !0,
            onClick: () => {
              Dx(sx, !0)
            },
            children: [Fx("studio:replaysFilterEndedAt", {
              minutes: (0, ex.B)(ax.minute, ax.orLonger ? ax.minute : 1 / 0)
            }), (0, Ix.jsx)(Hx.b, {
              name: "xmark"
            })]
          }), Kx.map((xx => (0, Ix.jsx)(Cx.S, {
            active: sx.includes(xx),
            onClick: () => {
              ! function(xx) {
                Dx(sx.includes(xx) ? sx.filter((px => px !== xx)) : [...sx, xx])
              }(xx)
            },
            children: Fx(Jg[xx])
          }, xx))), Qx > 0 && (0, Ix.jsx)("span", {
            className: "StudioReplaysQuota",
            children: Fx("studio:replaysQuota", {
              count: Qx
            })
          })]
        }), (0, Ix.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, Ix.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === Nx.length && (0, Ix.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [Fx("studio:replaysNoMatch"), (0, Ix.jsx)(Cx.S, {
                onClick: () => {
                  Dx([], !0)
                },
                children: Fx("studio:replaysClearFilters")
              })]
            }), lx.map((xx => (0, Ix.jsx)(Kg, {
              item: xx,
              selected: xx.recordingId === cx,
              onSelect: () => {
                yx(xx.recordingId)
              }
            }, xx.recordingId)))]
          }), null !== cx && (0, Ix.jsxs)("div", {
            ref: hx,
            className: Ux()("StudioReplayViewer", {
              StudioReplayViewerWaiting: Wx
            }),
            children: [!Wx && (0, Ix.jsx)(Bg, {
              gameAnalyticsId: Px,
              recordingId: cx,
              userContext: bx,
              autoPlay: Yx
            }, cx), Wx && (0, Ix.jsx)(eg, {
              onPlay: () => {
                yx(cx)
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