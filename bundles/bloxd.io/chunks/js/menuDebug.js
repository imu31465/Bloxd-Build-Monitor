export const id = 59;
export const ids = [59];
export const modules = {
  7829: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      startMenuDebug: () => qU
    });
    var nU = eU(22),
      FU = eU(2690),
      OU = eU(1731),
      pU = eU(1424),
      KU = eU(1414),
      TU = eU(7835);

    function wU(UU, jU) {
      try {
        return UU()
      } catch {
        return jU
      }
    }

    function qU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const jU = UU.document,
        eU = (0, TU.c)({
          log: UU => {
            (0, OU.h)("menu", UU)
          },
          now: () => UU.performance.now(),
          page: () => ({
            locked: null !== jU.pointerLockElement,
            hidden: "hidden" === jU.visibilityState,
            focused: jU.hasFocus()
          }),
          chestOpen: () => wU((() => null !== FU.gameBridge.latest("inventory").chest), !1),
          alive: () => wU((() => FU.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => (0, TU.f)(KU.d.stack()),
          inGameMenu: () => (0, pU.n)(KU.d.stack()),
          defer: UU => {
            queueMicrotask(UU)
          }
        });
      return UU.addEventListener("keydown", (UU => {
        const jU = UU.repeat ? null : (0, TU.j)(UU);
        null !== jU && eU.signal(jU)
      }), {
        capture: !0,
        passive: !0
      }), UU.addEventListener("pointerdown", (() => {
        eU.signal(null === jU.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), UU.addEventListener("blur", (() => {
        eU.signal("blur")
      })), jU.addEventListener("pointerlockchange", (() => {
        null === jU.pointerLockElement && eU.signal("lockLost")
      })), jU.addEventListener("fullscreenchange", (() => {
        null === jU.fullscreenElement && eU.signal("fullscreenExit")
      })), jU.addEventListener("visibilitychange", (() => {
        "hidden" === jU.visibilityState && eU.signal("hidden")
      })), nU.m.subscribe("appManagerUpdated|menuStack", (UU => {
        eU.everythingMenuChanged((0, TU.f)(UU)), eU.inGameMenuChanged((0, pU.n)(UU))
      })), FU.gameBridge.subscribe("chestToggled", (UU => {
        eU.chestToggled(UU)
      })), FU.gameBridge.subscribe("localPlayerAliveSet", (UU => {
        UU || eU.signal("death")
      })), eU
    }
  },
  7835: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => AU,
      f: () => wU,
      j: () => lU
    });
    var nU = eU(2436),
      FU = eU(1424);
    const OU = 300,
      pU = 2e3,
      KU = 500,
      TU = 40;

    function wU(UU) {
      const jU = UU.findLast((UU => "dialog" !== UU.kind));
      return void 0 === jU ? null : (0, FU.m)(jU)
    }

    function qU(UU) {
      const jU = (null !== UU && void 0 !== UU ? UU : "").trim().replace(/[\s=,:]+/g, ".").slice(0, TU);
      return "" === jU ? "-" : jU
    }

    function uU(UU) {
      return UU ? "1" : "0"
    }

    function AU(UU) {
      const jU = new Map;
      let eU = 0,
        nU = UU.everythingMenu(),
        FU = UU.inGameMenu(),
        TU = "inventory" === FU && UU.chestOpen(),
        wU = null,
        AU = !1;
      const lU = nU => {
        UU.defer((() => {
          (jU => {
            if (!AU) {
              if (eU === OU) return AU = !0, void UU.log(`menu line cap reached: ${OU} lines logged this page load`);
              eU++, UU.log(jU)
            }
          })(`${nU} ${function(UU,jU){const eU=[...UU].filter((UU=>{let[,eU]=UU;return jU-eU<=pU})).sort(((UU,jU)=>jU[1]-UU[1])).map((UU=>{let[eU,nU]=UU;return`
            $ {
              eU
            }: $ {
              Math.max(0, Math.round(jU - nU))
            }
            `}));return eU.length>0?`
            recent = $ {
              eU.join(",")
            }
            `:"via=programmatic"}(jU,UU.now())} ${(()=>{const jU=UU.page();return`locked=${uU(jU.locked)} hidden=${uU(jU.hidden)} focus=${uU(jU.focused)}`})()}`)
        }))
      };
      return {
        signal: eU => {
          jU.set(eU, UU.now())
        },
        everythingMenuChanged: UU => {
          const jU = nU;
          nU = UU, null === jU && null !== UU ? lU(`menu open name=${qU(UU)}`) : null !== jU && null === UU && lU(`menu close name=${qU(jU)}`)
        },
        inGameMenuChanged: jU => {
          const eU = FU;
          if (FU = jU, "inventory" === jU) return void(TU = UU.chestOpen() || null !== wU && UU.now() - wU <= KU);
          const nU = "inventory" === eU && (TU || UU.chestOpen());
          TU = !1, nU && lU(`chest close to=${qU(jU)} menu=${qU(UU.everythingMenu())} alive=${uU(UU.alive())}`)
        },
        chestToggled: eU => {
          if (!eU) return void jU.set("serverClose", UU.now());
          wU = UU.now();
          lU(`chest open again=${uU("inventory"===FU)}`)
        }
      }
    }

    function lU(UU) {
      return "Escape" === UU.key ? "escape" : (0, nU.g)(UU.target) ? null : "Tab" === UU.key ? "tab" : "key"
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);