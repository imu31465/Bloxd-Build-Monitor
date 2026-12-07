export const id = 53;
export const ids = [53];
export const modules = {
  6701: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      startMenuDebug: () => vx
    });
    var Zx = gx(32),
      Px = gx(24),
      Ux = gx(2406),
      bx = gx(4468),
      Fx = gx(475),
      fx = gx(2166);
    const zx = 300,
      kx = 2e3,
      sx = 500,
      ax = 40;

    function wx(xx) {
      var px;
      return null === xx ? null : "number" === typeof xx ? null !== (px = Fx.k[xx]) && void 0 !== px ? px : String(xx) : xx
    }

    function Nx(xx) {
      const px = (null !== xx && void 0 !== xx ? xx : "").trim().replace(/[\s=,:]+/g, ".").slice(0, ax);
      return "" === px ? "-" : px
    }

    function lx(xx) {
      return xx ? "1" : "0"
    }

    function Ix(xx) {
      const px = new Map;
      let gx = 0,
        Zx = xx.everythingMenu(),
        Px = xx.inGameMenu(),
        Ux = "inventory" === Px && xx.chestOpen(),
        bx = null,
        Fx = !1;
      const fx = Zx => {
        xx.defer((() => {
          (px => {
            if (!Fx) {
              if (gx === zx) return Fx = !0, void xx.log(`menu line cap reached: ${zx} lines logged this page load`);
              gx++, xx.log(px)
            }
          })(`${Zx} ${function(xx,px){const gx=[...xx].filter((xx=>{let[,gx]=xx;return px-gx<=kx})).sort(((xx,px)=>px[1]-xx[1])).map((xx=>{let[gx,Zx]=xx;return`
            $ {
              gx
            }: $ {
              Math.max(0, Math.round(px - Zx))
            }
            `}));return gx.length>0?`
            recent = $ {
              gx.join(",")
            }
            `:"via=programmatic"}(px,xx.now())} ${(()=>{const px=xx.page();return`locked=${lx(px.locked)} hidden=${lx(px.hidden)} focus=${lx(px.focused)}`})()}`)
        }))
      };
      return {
        signal: gx => {
          px.set(gx, xx.now())
        },
        everythingMenuChanged: xx => {
          const px = Zx;
          Zx = xx, null === px && null !== xx ? fx(`menu open name=${Nx(xx)}`) : null !== px && null === xx && fx(`menu close name=${Nx(px)}`)
        },
        inGameMenuChanged: px => {
          const gx = Px;
          if (Px = px, "inventory" === px) return void(Ux = xx.chestOpen() || null !== bx && xx.now() - bx <= sx);
          const Zx = "inventory" === gx && (Ux || xx.chestOpen());
          Ux = !1, Zx && fx(`chest close to=${Nx(px)} menu=${Nx(xx.everythingMenu())} alive=${lx(xx.alive())}`)
        },
        chestToggled: gx => {
          if (!gx) return void px.set("serverClose", xx.now());
          bx = xx.now();
          fx(`chest open again=${lx("inventory"===Px)}`)
        }
      }
    }

    function cx(xx, px) {
      try {
        return xx()
      } catch {
        return px
      }
    }

    function vx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const px = xx.document,
        gx = Ix({
          log: xx => {
            (0, bx.i)("menu", xx)
          },
          now: () => xx.performance.now(),
          page: () => ({
            locked: null !== px.pointerLockElement,
            hidden: "hidden" === px.visibilityState,
            focused: px.hasFocus()
          }),
          chestOpen: () => cx((() => null !== Ux.gameBridge.latest("inventory").chest), !1),
          alive: () => cx((() => Ux.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => wx(Px.e.get("openEverythingMenuName")),
          inGameMenu: () => Px.e.get("openInGameMenuName"),
          defer: xx => {
            queueMicrotask(xx)
          }
        });
      return xx.addEventListener("keydown", (xx => {
        const px = xx.repeat ? null : "Escape" === (Zx = xx).key ? "escape" : (0, fx.c)(Zx.target) ? null : "Tab" === Zx.key ? "tab" : "key";
        var Zx;
        null !== px && gx.signal(px)
      }), {
        capture: !0,
        passive: !0
      }), xx.addEventListener("pointerdown", (() => {
        gx.signal(null === px.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), xx.addEventListener("blur", (() => {
        gx.signal("blur")
      })), px.addEventListener("pointerlockchange", (() => {
        null === px.pointerLockElement && gx.signal("lockLost")
      })), px.addEventListener("fullscreenchange", (() => {
        null === px.fullscreenElement && gx.signal("fullscreenExit")
      })), px.addEventListener("visibilitychange", (() => {
        "hidden" === px.visibilityState && gx.signal("hidden")
      })), Zx.m.subscribe("appManagerUpdated|openEverythingMenuName", (xx => {
        gx.everythingMenuChanged(wx(xx))
      })), Zx.m.subscribe("appManagerUpdated|openInGameMenuName", (xx => {
        gx.inGameMenuChanged(xx)
      })), Ux.gameBridge.subscribe("chestToggled", (xx => {
        gx.chestToggled(xx)
      })), Ux.gameBridge.subscribe("localPlayerAliveSet", (xx => {
        xx || gx.signal("death")
      })), gx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);