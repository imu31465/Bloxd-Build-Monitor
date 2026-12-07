export const id = 271;
export const ids = [271];
export const modules = {
  39248: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      capturePreviewPicture: () => vx,
      holdPreviewsLow: () => Ux.f,
      openLiveFigure: () => cx,
      pageRenderBackend: () => wx.D,
      rasterNametag: () => ax.rasterNametag,
      yoursOnly: () => Nx
    });
    var Zx = gx(37019),
      Px = gx(37004),
      Ux = gx(39250),
      bx = gx(39257),
      Fx = gx(4809),
      fx = gx(5530);
    var zx = gx(39262),
      kx = gx(39277),
      sx = gx(39280),
      ax = gx(39283),
      wx = gx(39433);
    const Nx = !1,
      lx = {
        minGapMs: 250,
        now: () => performance.now(),
        skip: Ux.x
      },
      Ix = bx.e * fx.e / fx.d;

    function cx(xx, px, gx, fx) {
      const ax = Px.g.openCharacter(xx, "player");
      let wx = !1,
        Nx = !1,
        cx = null,
        vx = {
          alpha: Zx.d.player.yaw,
          beta: Zx.d.player.pitch
        };
      let dx = null,
        Yx = null;
      const qx = async () => {
        const xx = ax.dev.canvas(),
          px = await (Zx = () => xx.isConnected && (0, kx.e)(xx), Px = Ux.b, bx = () => !wx && ax.isReady(), Fx = lx, new Promise((xx => {
            let px = Number.NEGATIVE_INFINITY;
            const gx = () => {
              Px((() => {
                try {
                  if (!bx()) return void xx(!1);
                  if (Fx.skip()) return void xx(!0);
                  const Px = Fx.now();
                  if (Px - px >= Fx.minGapMs && (px = Px, Zx())) return void xx(!0);
                  gx()
                } catch (Px) {
                  console.warn("[loading-character] couldn't read a figure's frame", Px), xx(!1)
                }
              }))
            };
            gx()
          })));
        var Zx, Px, bx, Fx;
        return !px || wx || Nx || (Nx = !0, gx(!0)), px
      };
      return ax.ready.then((() => !wx && (0, sx.f)(ax, px, Ux.b))).then((async xx => {
        if (!wx && ax.isReady() && await qx() && xx) return (0, zx.g)(ax.dev.canvas(), (() => !wx && ax.isReady()), fx, sx.b)
      })).catch((xx => {
        console.warn("[loading-character] a figure couldn't draw", xx)
      })), {
        resize: (xx, px) => {
          const Zx = (0, bx.i)(xx, px, window.devicePixelRatio, void 0, Ix),
            Px = null !== cx && (cx[0] !== Zx[0] || cx[1] !== Zx[1]);
          cx = Zx, ax.resize(xx, px, Ix), Px && Nx && (Nx = !1, gx(!1), qx())
        },
        turn: (xx, px) => {
          !wx && ax.isReady() && ((xx, px) => {
            vx = (0, Fx.j)(vx, xx, px), ax.setOrbit({
              yaw: vx.alpha,
              pitch: vx.beta
            })
          })(xx, px)
        },
        readHitMask: () => {
          var xx;
          null === (xx = Yx) || void 0 === xx || xx();
          const px = xx => {
            Yx = (0, Ux.b)((() => {
              Yx = null;
              const gx = ax.dev.canvas(),
                Zx = !wx && ax.isReady() && gx.isConnected ? (0, kx.f)(gx) : null;
              null !== Zx ? dx = Zx : xx > 1 && !wx && px(xx - 1)
            }))
          };
          px(sx.b)
        },
        hitMask: () => dx,
        close: () => {
          var xx;
          wx = !0, null === (xx = Yx) || void 0 === xx || xx(), ax.close()
        }
      }
    }

    function vx(xx, px) {
      return new Promise((gx => {
        const Zx = Px => {
          (0, Ux.b)((() => {
            if (!px()) return void gx(null);
            const Ux = xx.isConnected ? (0, zx.k)((0, zx.c)(xx)) : null;
            null !== Ux || Px <= 1 || !xx.isConnected ? gx(Ux) : Zx(Px - 1)
          }))
        };
        Zx(sx.b)
      }))
    }
  },
  39257: (xx, px, gx) => {
    gx.d(px, {
      e: () => Zx,
      i: () => Ux
    });
    const Zx = 4e5,
      Px = 2;

    function Ux(xx, px, gx) {
      let [Ux, bx] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [xx, px], Fx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Zx, fx = Math.min(Number.isFinite(gx) && gx > 0 ? gx : 1, Px);
      const zx = Math.max(0, Ux, xx) * Math.max(0, bx, px) * fx * fx;
      return zx > Fx && (fx *= Math.sqrt(Fx / zx)), [Math.max(1, Math.floor(Math.max(0, xx) * fx)), Math.max(1, Math.floor(Math.max(0, px) * fx))]
    }
  },
  39630: (xx, px, gx) => {
    function Zx(xx) {
      return "fetch" === xx || "timeout" === xx || "integrity" === xx ? "download" : "browser"
    }
    gx.d(px, {
      c: () => Px,
      f: () => fx,
      j: () => kx,
      l: () => Fx,
      o: () => bx,
      p: () => zx,
      q: () => Zx,
      r: () => Ux
    });
    const Px = "https://discord.gg/playbloxd";

    function Ux(xx, px) {
      return "download" === xx ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === xx || "noContext" === xx || "graphicsLost" === xx ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${xx}Title`,
        help: `wasmUnsupported:${xx}Help${px?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: px ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: px ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === xx ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function bx(xx, px) {
      return {
        ...Ux(xx, px),
        help: px ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${xx}StillHelp`
      }
    }

    function Fx(xx) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${xx}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function fx(xx, px) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: px ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: xx.code
        },
        discordLink: px,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function zx() {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:turnstilePageTitle",
        help: "wasmScreens:turnstilePageHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function kx(xx, px, gx) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: gx ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: xx.reason
        },
        discordLink: null === xx.name,
        confirm: px ? "general:reconnect" : xx.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);