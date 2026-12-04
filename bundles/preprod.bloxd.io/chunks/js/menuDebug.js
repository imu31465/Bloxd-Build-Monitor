export const id = 53;
export const ids = [53];
export const modules = {
  6382: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      startMenuDebug: () => SF
    });
    var KF = IF(34),
      sF = IF(26),
      AF = IF(2300),
      uF = IF(4290),
      iF = IF(440),
      bF = IF(2032);
    const oF = 300,
      rF = 2e3,
      GF = 500,
      kF = 40;

    function QF(FF) {
      var cF;
      return null === FF ? null : "number" === typeof FF ? null !== (cF = iF.q[FF]) && void 0 !== cF ? cF : String(FF) : FF
    }

    function YF(FF) {
      const cF = (null !== FF && void 0 !== FF ? FF : "").trim().replace(/[\s=,:]+/g, ".").slice(0, kF);
      return "" === cF ? "-" : cF
    }

    function zF(FF) {
      return FF ? "1" : "0"
    }

    function BF(FF) {
      const cF = new Map;
      let IF = 0,
        KF = FF.everythingMenu(),
        sF = FF.inGameMenu(),
        AF = "inventory" === sF && FF.chestOpen(),
        uF = null,
        iF = !1;
      const bF = KF => {
        FF.defer((() => {
          (cF => {
            if (!iF) {
              if (IF === oF) return iF = !0, void FF.log(`menu line cap reached: ${oF} lines logged this page load`);
              IF++, FF.log(cF)
            }
          })(`${KF} ${function(FF,cF){const IF=[...FF].filter((FF=>{let[,IF]=FF;return cF-IF<=rF})).sort(((FF,cF)=>cF[1]-FF[1])).map((FF=>{let[IF,KF]=FF;return`
            $ {
              IF
            }: $ {
              Math.max(0, Math.round(cF - KF))
            }
            `}));return IF.length>0?`
            recent = $ {
              IF.join(",")
            }
            `:"via=programmatic"}(cF,FF.now())} ${(()=>{const cF=FF.page();return`locked=${zF(cF.locked)} hidden=${zF(cF.hidden)} focus=${zF(cF.focused)}`})()}`)
        }))
      };
      return {
        signal: IF => {
          cF.set(IF, FF.now())
        },
        everythingMenuChanged: FF => {
          const cF = KF;
          KF = FF, null === cF && null !== FF ? bF(`menu open name=${YF(FF)}`) : null !== cF && null === FF && bF(`menu close name=${YF(cF)}`)
        },
        inGameMenuChanged: cF => {
          const IF = sF;
          if (sF = cF, "inventory" === cF) return void(AF = FF.chestOpen() || null !== uF && FF.now() - uF <= GF);
          const KF = "inventory" === IF && (AF || FF.chestOpen());
          AF = !1, KF && bF(`chest close to=${YF(cF)} menu=${YF(FF.everythingMenu())} alive=${zF(FF.alive())}`)
        },
        chestToggled: IF => {
          if (!IF) return void cF.set("serverClose", FF.now());
          uF = FF.now();
          bF(`chest open again=${zF("inventory"===sF)}`)
        }
      }
    }

    function JF(FF, cF) {
      try {
        return FF()
      } catch {
        return cF
      }
    }

    function SF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const cF = FF.document,
        IF = BF({
          log: FF => {
            (0, uF.i)("menu", FF)
          },
          now: () => FF.performance.now(),
          page: () => ({
            locked: null !== cF.pointerLockElement,
            hidden: "hidden" === cF.visibilityState,
            focused: cF.hasFocus()
          }),
          chestOpen: () => JF((() => null !== AF.gameBridge.latest("inventory").chest), !1),
          alive: () => JF((() => AF.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => QF(sF.c.get("openEverythingMenuName")),
          inGameMenu: () => sF.c.get("openInGameMenuName"),
          defer: FF => {
            queueMicrotask(FF)
          }
        });
      return FF.addEventListener("keydown", (FF => {
        const cF = FF.repeat ? null : "Escape" === (KF = FF).key ? "escape" : (0, bF.c)(KF.target) ? null : "Tab" === KF.key ? "tab" : "key";
        var KF;
        null !== cF && IF.signal(cF)
      }), {
        capture: !0,
        passive: !0
      }), FF.addEventListener("pointerdown", (() => {
        IF.signal(null === cF.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), FF.addEventListener("blur", (() => {
        IF.signal("blur")
      })), cF.addEventListener("pointerlockchange", (() => {
        null === cF.pointerLockElement && IF.signal("lockLost")
      })), cF.addEventListener("fullscreenchange", (() => {
        null === cF.fullscreenElement && IF.signal("fullscreenExit")
      })), cF.addEventListener("visibilitychange", (() => {
        "hidden" === cF.visibilityState && IF.signal("hidden")
      })), KF.k.subscribe("appManagerUpdated|openEverythingMenuName", (FF => {
        IF.everythingMenuChanged(QF(FF))
      })), KF.k.subscribe("appManagerUpdated|openInGameMenuName", (FF => {
        IF.inGameMenuChanged(FF)
      })), AF.gameBridge.subscribe("chestToggled", (FF => {
        IF.chestToggled(FF)
      })), AF.gameBridge.subscribe("localPlayerAliveSet", (FF => {
        FF || IF.signal("death")
      })), IF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);