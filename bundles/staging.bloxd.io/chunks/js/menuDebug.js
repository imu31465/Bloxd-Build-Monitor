export const id = 59;
export const ids = [59];
export const modules = {
  7704: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      startMenuDebug: () => Qe
    });
    var Me = Ne(29),
      qe = Ne(2640),
      ye = Ne(1723),
      Ye = Ne(1389),
      te = Ne(1381),
      le = Ne(7707);

    function se(ee, Pe) {
      try {
        return ee()
      } catch {
        return Pe
      }
    }

    function Qe() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const Pe = ee.document,
        Ne = (0, le.e)({
          log: ee => {
            (0, ye.l)("menu", ee)
          },
          now: () => ee.performance.now(),
          page: () => ({
            locked: null !== Pe.pointerLockElement,
            hidden: "hidden" === Pe.visibilityState,
            focused: Pe.hasFocus()
          }),
          chestOpen: () => se((() => null !== qe.gameBridge.latest("inventory").chest), !1),
          alive: () => se((() => qe.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => (0, le.h)(te.h.stack()),
          inGameMenu: () => (0, Ye.w)(te.h.stack()),
          defer: ee => {
            queueMicrotask(ee)
          }
        });
      return ee.addEventListener("keydown", (ee => {
        const Pe = ee.repeat ? null : (0, le.k)(ee);
        null !== Pe && Ne.signal(Pe)
      }), {
        capture: !0,
        passive: !0
      }), ee.addEventListener("pointerdown", (() => {
        Ne.signal(null === Pe.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), ee.addEventListener("blur", (() => {
        Ne.signal("blur")
      })), Pe.addEventListener("pointerlockchange", (() => {
        null === Pe.pointerLockElement && Ne.signal("lockLost")
      })), Pe.addEventListener("fullscreenchange", (() => {
        null === Pe.fullscreenElement && Ne.signal("fullscreenExit")
      })), Pe.addEventListener("visibilitychange", (() => {
        "hidden" === Pe.visibilityState && Ne.signal("hidden")
      })), Me.l.subscribe("appManagerUpdated|menuStack", (ee => {
        Ne.everythingMenuChanged((0, le.h)(ee)), Ne.inGameMenuChanged((0, Ye.w)(ee))
      })), qe.gameBridge.subscribe("chestToggled", (ee => {
        Ne.chestToggled(ee)
      })), qe.gameBridge.subscribe("localPlayerAliveSet", (ee => {
        ee || Ne.signal("death")
      })), Ne
    }
  },
  7707: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Re,
      h: () => se,
      k: () => Le
    });
    var Me = Ne(2405),
      qe = Ne(1389);
    const ye = 300,
      Ye = 2e3,
      te = 500,
      le = 40;

    function se(ee) {
      const Pe = ee.findLast((ee => "dialog" !== ee.kind));
      return void 0 === Pe ? null : (0, qe.u)(Pe)
    }

    function Qe(ee) {
      const Pe = (null !== ee && void 0 !== ee ? ee : "").trim().replace(/[\s=,:]+/g, ".").slice(0, le);
      return "" === Pe ? "-" : Pe
    }

    function xe(ee) {
      return ee ? "1" : "0"
    }

    function Re(ee) {
      const Pe = new Map;
      let Ne = 0,
        Me = ee.everythingMenu(),
        qe = ee.inGameMenu(),
        le = "inventory" === qe && ee.chestOpen(),
        se = null,
        Re = !1;
      const Le = Me => {
        ee.defer((() => {
          (Pe => {
            if (!Re) {
              if (Ne === ye) return Re = !0, void ee.log(`menu line cap reached: ${ye} lines logged this page load`);
              Ne++, ee.log(Pe)
            }
          })(`${Me} ${function(ee,Pe){const Ne=[...ee].filter((ee=>{let[,Ne]=ee;return Pe-Ne<=Ye})).sort(((ee,Pe)=>Pe[1]-ee[1])).map((ee=>{let[Ne,Me]=ee;return`
            $ {
              Ne
            }: $ {
              Math.max(0, Math.round(Pe - Me))
            }
            `}));return Ne.length>0?`
            recent = $ {
              Ne.join(",")
            }
            `:"via=programmatic"}(Pe,ee.now())} ${(()=>{const Pe=ee.page();return`locked=${xe(Pe.locked)} hidden=${xe(Pe.hidden)} focus=${xe(Pe.focused)}`})()}`)
        }))
      };
      return {
        signal: Ne => {
          Pe.set(Ne, ee.now())
        },
        everythingMenuChanged: ee => {
          const Pe = Me;
          Me = ee, null === Pe && null !== ee ? Le(`menu open name=${Qe(ee)}`) : null !== Pe && null === ee && Le(`menu close name=${Qe(Pe)}`)
        },
        inGameMenuChanged: Pe => {
          const Ne = qe;
          if (qe = Pe, "inventory" === Pe) return void(le = ee.chestOpen() || null !== se && ee.now() - se <= te);
          const Me = "inventory" === Ne && (le || ee.chestOpen());
          le = !1, Me && Le(`chest close to=${Qe(Pe)} menu=${Qe(ee.everythingMenu())} alive=${xe(ee.alive())}`)
        },
        chestToggled: Ne => {
          if (!Ne) return void Pe.set("serverClose", ee.now());
          se = ee.now();
          Le(`chest open again=${xe("inventory"===qe)}`)
        }
      }
    }

    function Le(ee) {
      return "Escape" === ee.key ? "escape" : (0, Me.h)(ee.target) ? null : "Tab" === ee.key ? "tab" : "key"
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);