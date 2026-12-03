export const id = 53;
export const ids = [53];
export const modules = {
  6320: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      startMenuDebug: () => qU
    });
    var tU = FU(25),
      aU = FU(22),
      gU = FU(2400),
      pU = FU(4437),
      nU = FU(371),
      NU = FU(2163);
    const dU = 300,
      AU = 2e3,
      oU = 500,
      WU = 40;

    function KU(UU) {
      var uU;
      return null === UU ? null : "number" === typeof UU ? null !== (uU = nU.q[UU]) && void 0 !== uU ? uU : String(UU) : UU
    }

    function xU(UU) {
      const uU = (null !== UU && void 0 !== UU ? UU : "").trim().replace(/[\s=,:]+/g, ".").slice(0, WU);
      return "" === uU ? "-" : uU
    }

    function LU(UU) {
      return UU ? "1" : "0"
    }

    function eU(UU) {
      const uU = new Map;
      let FU = 0,
        tU = UU.everythingMenu(),
        aU = UU.inGameMenu(),
        gU = "inventory" === aU && UU.chestOpen(),
        pU = null,
        nU = !1;
      const NU = tU => {
        UU.defer((() => {
          (uU => {
            if (!nU) {
              if (FU === dU) return nU = !0, void UU.log(`menu line cap reached: ${dU} lines logged this page load`);
              FU++, UU.log(uU)
            }
          })(`${tU} ${function(UU,uU){const FU=[...UU].filter((UU=>{let[,FU]=UU;return uU-FU<=AU})).sort(((UU,uU)=>uU[1]-UU[1])).map((UU=>{let[FU,tU]=UU;return`
            $ {
              FU
            }: $ {
              Math.max(0, Math.round(uU - tU))
            }
            `}));return FU.length>0?`
            recent = $ {
              FU.join(",")
            }
            `:"via=programmatic"}(uU,UU.now())} ${(()=>{const uU=UU.page();return`locked=${LU(uU.locked)} hidden=${LU(uU.hidden)} focus=${LU(uU.focused)}`})()}`)
        }))
      };
      return {
        signal: FU => {
          uU.set(FU, UU.now())
        },
        everythingMenuChanged: UU => {
          const uU = tU;
          tU = UU, null === uU && null !== UU ? NU(`menu open name=${xU(UU)}`) : null !== uU && null === UU && NU(`menu close name=${xU(uU)}`)
        },
        inGameMenuChanged: uU => {
          const FU = aU;
          if (aU = uU, "inventory" === uU) return void(gU = UU.chestOpen() || null !== pU && UU.now() - pU <= oU);
          const tU = "inventory" === FU && (gU || UU.chestOpen());
          gU = !1, tU && NU(`chest close to=${xU(uU)} menu=${xU(UU.everythingMenu())} alive=${LU(UU.alive())}`)
        },
        chestToggled: FU => {
          if (!FU) return void uU.set("serverClose", UU.now());
          pU = UU.now();
          NU(`chest open again=${LU("inventory"===aU)}`)
        }
      }
    }

    function bU(UU, uU) {
      try {
        return UU()
      } catch {
        return uU
      }
    }

    function qU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const uU = UU.document,
        FU = eU({
          log: UU => {
            (0, pU.l)("menu", UU)
          },
          now: () => UU.performance.now(),
          page: () => ({
            locked: null !== uU.pointerLockElement,
            hidden: "hidden" === uU.visibilityState,
            focused: uU.hasFocus()
          }),
          chestOpen: () => bU((() => null !== gU.gameBridge.latest("inventory").chest), !1),
          alive: () => bU((() => gU.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => KU(aU.d.get("openEverythingMenuName")),
          inGameMenu: () => aU.d.get("openInGameMenuName"),
          defer: UU => {
            queueMicrotask(UU)
          }
        });
      return UU.addEventListener("keydown", (UU => {
        const uU = UU.repeat ? null : "Escape" === (tU = UU).key ? "escape" : (0, NU.e)(tU.target) ? null : "Tab" === tU.key ? "tab" : "key";
        var tU;
        null !== uU && FU.signal(uU)
      }), {
        capture: !0,
        passive: !0
      }), UU.addEventListener("pointerdown", (() => {
        FU.signal(null === uU.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), UU.addEventListener("blur", (() => {
        FU.signal("blur")
      })), uU.addEventListener("pointerlockchange", (() => {
        null === uU.pointerLockElement && FU.signal("lockLost")
      })), uU.addEventListener("fullscreenchange", (() => {
        null === uU.fullscreenElement && FU.signal("fullscreenExit")
      })), uU.addEventListener("visibilitychange", (() => {
        "hidden" === uU.visibilityState && FU.signal("hidden")
      })), tU.h.subscribe("appManagerUpdated|openEverythingMenuName", (UU => {
        FU.everythingMenuChanged(KU(UU))
      })), tU.h.subscribe("appManagerUpdated|openInGameMenuName", (UU => {
        FU.inGameMenuChanged(UU)
      })), gU.gameBridge.subscribe("chestToggled", (UU => {
        FU.chestToggled(UU)
      })), gU.gameBridge.subscribe("localPlayerAliveSet", (UU => {
        UU || FU.signal("death")
      })), FU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);