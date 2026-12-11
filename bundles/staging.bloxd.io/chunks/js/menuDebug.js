export const id = 54;
export const ids = [54];
export const modules = {
  7045: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      startMenuDebug: () => dx
    });
    var Kx = Hx(30),
      rx = Hx(25),
      vx = Hx(2437),
      Bx = Hx(2888),
      ox = Hx(452),
      fx = Hx(2192);
    const cx = 300,
      Tx = 2e3,
      px = 500,
      hx = 40;

    function Px(xx) {
      var Ex;
      return null === xx ? null : "number" === typeof xx ? null !== (Ex = ox.l[xx]) && void 0 !== Ex ? Ex : String(xx) : xx
    }

    function Zx(xx) {
      const Ex = (null !== xx && void 0 !== xx ? xx : "").trim().replace(/[\s=,:]+/g, ".").slice(0, hx);
      return "" === Ex ? "-" : Ex
    }

    function jx(xx) {
      return xx ? "1" : "0"
    }

    function Yx(xx) {
      const Ex = new Map;
      let Hx = 0,
        Kx = xx.everythingMenu(),
        rx = xx.inGameMenu(),
        vx = "inventory" === rx && xx.chestOpen(),
        Bx = null,
        ox = !1;
      const fx = Kx => {
        xx.defer((() => {
          (Ex => {
            if (!ox) {
              if (Hx === cx) return ox = !0, void xx.log(`menu line cap reached: ${cx} lines logged this page load`);
              Hx++, xx.log(Ex)
            }
          })(`${Kx} ${function(xx,Ex){const Hx=[...xx].filter((xx=>{let[,Hx]=xx;return Ex-Hx<=Tx})).sort(((xx,Ex)=>Ex[1]-xx[1])).map((xx=>{let[Hx,Kx]=xx;return`
            $ {
              Hx
            }: $ {
              Math.max(0, Math.round(Ex - Kx))
            }
            `}));return Hx.length>0?`
            recent = $ {
              Hx.join(",")
            }
            `:"via=programmatic"}(Ex,xx.now())} ${(()=>{const Ex=xx.page();return`locked=${jx(Ex.locked)} hidden=${jx(Ex.hidden)} focus=${jx(Ex.focused)}`})()}`)
        }))
      };
      return {
        signal: Hx => {
          Ex.set(Hx, xx.now())
        },
        everythingMenuChanged: xx => {
          const Ex = Kx;
          Kx = xx, null === Ex && null !== xx ? fx(`menu open name=${Zx(xx)}`) : null !== Ex && null === xx && fx(`menu close name=${Zx(Ex)}`)
        },
        inGameMenuChanged: Ex => {
          const Hx = rx;
          if (rx = Ex, "inventory" === Ex) return void(vx = xx.chestOpen() || null !== Bx && xx.now() - Bx <= px);
          const Kx = "inventory" === Hx && (vx || xx.chestOpen());
          vx = !1, Kx && fx(`chest close to=${Zx(Ex)} menu=${Zx(xx.everythingMenu())} alive=${jx(xx.alive())}`)
        },
        chestToggled: Hx => {
          if (!Hx) return void Ex.set("serverClose", xx.now());
          Bx = xx.now();
          fx(`chest open again=${jx("inventory"===rx)}`)
        }
      }
    }

    function Sx(xx, Ex) {
      try {
        return xx()
      } catch {
        return Ex
      }
    }

    function dx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const Ex = xx.document,
        Hx = Yx({
          log: xx => {
            (0, Bx.m)("menu", xx)
          },
          now: () => xx.performance.now(),
          page: () => ({
            locked: null !== Ex.pointerLockElement,
            hidden: "hidden" === Ex.visibilityState,
            focused: Ex.hasFocus()
          }),
          chestOpen: () => Sx((() => null !== vx.gameBridge.latest("inventory").chest), !1),
          alive: () => Sx((() => vx.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => Px(rx.d.get("openEverythingMenuName")),
          inGameMenu: () => rx.d.get("openInGameMenuName"),
          defer: xx => {
            queueMicrotask(xx)
          }
        });
      return xx.addEventListener("keydown", (xx => {
        const Ex = xx.repeat ? null : "Escape" === (Kx = xx).key ? "escape" : (0, fx.d)(Kx.target) ? null : "Tab" === Kx.key ? "tab" : "key";
        var Kx;
        null !== Ex && Hx.signal(Ex)
      }), {
        capture: !0,
        passive: !0
      }), xx.addEventListener("pointerdown", (() => {
        Hx.signal(null === Ex.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), xx.addEventListener("blur", (() => {
        Hx.signal("blur")
      })), Ex.addEventListener("pointerlockchange", (() => {
        null === Ex.pointerLockElement && Hx.signal("lockLost")
      })), Ex.addEventListener("fullscreenchange", (() => {
        null === Ex.fullscreenElement && Hx.signal("fullscreenExit")
      })), Ex.addEventListener("visibilitychange", (() => {
        "hidden" === Ex.visibilityState && Hx.signal("hidden")
      })), Kx.l.subscribe("appManagerUpdated|openEverythingMenuName", (xx => {
        Hx.everythingMenuChanged(Px(xx))
      })), Kx.l.subscribe("appManagerUpdated|openInGameMenuName", (xx => {
        Hx.inGameMenuChanged(xx)
      })), vx.gameBridge.subscribe("chestToggled", (xx => {
        Hx.chestToggled(xx)
      })), vx.gameBridge.subscribe("localPlayerAliveSet", (xx => {
        xx || Hx.signal("death")
      })), Hx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);