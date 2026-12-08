export const id = 53;
export const ids = [53];
export const modules = {
  6733: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      startMenuDebug: () => LP
    });
    var AP = RP(23),
      fP = RP(16),
      sP = RP(2404),
      SP = RP(4492),
      GP = RP(445),
      lP = RP(2169);
    const wP = 300,
      IP = 2e3,
      gP = 500,
      jP = 40;

    function vP(PP) {
      var JP;
      return null === PP ? null : "number" === typeof PP ? null !== (JP = GP.r[PP]) && void 0 !== JP ? JP : String(PP) : PP
    }

    function yP(PP) {
      const JP = (null !== PP && void 0 !== PP ? PP : "").trim().replace(/[\s=,:]+/g, ".").slice(0, jP);
      return "" === JP ? "-" : JP
    }

    function zP(PP) {
      return PP ? "1" : "0"
    }

    function pP(PP) {
      const JP = new Map;
      let RP = 0,
        AP = PP.everythingMenu(),
        fP = PP.inGameMenu(),
        sP = "inventory" === fP && PP.chestOpen(),
        SP = null,
        GP = !1;
      const lP = AP => {
        PP.defer((() => {
          (JP => {
            if (!GP) {
              if (RP === wP) return GP = !0, void PP.log(`menu line cap reached: ${wP} lines logged this page load`);
              RP++, PP.log(JP)
            }
          })(`${AP} ${function(PP,JP){const RP=[...PP].filter((PP=>{let[,RP]=PP;return JP-RP<=IP})).sort(((PP,JP)=>JP[1]-PP[1])).map((PP=>{let[RP,AP]=PP;return`
            $ {
              RP
            }: $ {
              Math.max(0, Math.round(JP - AP))
            }
            `}));return RP.length>0?`
            recent = $ {
              RP.join(",")
            }
            `:"via=programmatic"}(JP,PP.now())} ${(()=>{const JP=PP.page();return`locked=${zP(JP.locked)} hidden=${zP(JP.hidden)} focus=${zP(JP.focused)}`})()}`)
        }))
      };
      return {
        signal: RP => {
          JP.set(RP, PP.now())
        },
        everythingMenuChanged: PP => {
          const JP = AP;
          AP = PP, null === JP && null !== PP ? lP(`menu open name=${yP(PP)}`) : null !== JP && null === PP && lP(`menu close name=${yP(JP)}`)
        },
        inGameMenuChanged: JP => {
          const RP = fP;
          if (fP = JP, "inventory" === JP) return void(sP = PP.chestOpen() || null !== SP && PP.now() - SP <= gP);
          const AP = "inventory" === RP && (sP || PP.chestOpen());
          sP = !1, AP && lP(`chest close to=${yP(JP)} menu=${yP(PP.everythingMenu())} alive=${zP(PP.alive())}`)
        },
        chestToggled: RP => {
          if (!RP) return void JP.set("serverClose", PP.now());
          SP = PP.now();
          lP(`chest open again=${zP("inventory"===fP)}`)
        }
      }
    }

    function xP(PP, JP) {
      try {
        return PP()
      } catch {
        return JP
      }
    }

    function LP() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const JP = PP.document,
        RP = pP({
          log: PP => {
            (0, SP.e)("menu", PP)
          },
          now: () => PP.performance.now(),
          page: () => ({
            locked: null !== JP.pointerLockElement,
            hidden: "hidden" === JP.visibilityState,
            focused: JP.hasFocus()
          }),
          chestOpen: () => xP((() => null !== sP.gameBridge.latest("inventory").chest), !1),
          alive: () => xP((() => sP.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => vP(fP.e.get("openEverythingMenuName")),
          inGameMenu: () => fP.e.get("openInGameMenuName"),
          defer: PP => {
            queueMicrotask(PP)
          }
        });
      return PP.addEventListener("keydown", (PP => {
        const JP = PP.repeat ? null : "Escape" === (AP = PP).key ? "escape" : (0, lP.d)(AP.target) ? null : "Tab" === AP.key ? "tab" : "key";
        var AP;
        null !== JP && RP.signal(JP)
      }), {
        capture: !0,
        passive: !0
      }), PP.addEventListener("pointerdown", (() => {
        RP.signal(null === JP.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), PP.addEventListener("blur", (() => {
        RP.signal("blur")
      })), JP.addEventListener("pointerlockchange", (() => {
        null === JP.pointerLockElement && RP.signal("lockLost")
      })), JP.addEventListener("fullscreenchange", (() => {
        null === JP.fullscreenElement && RP.signal("fullscreenExit")
      })), JP.addEventListener("visibilitychange", (() => {
        "hidden" === JP.visibilityState && RP.signal("hidden")
      })), AP.m.subscribe("appManagerUpdated|openEverythingMenuName", (PP => {
        RP.everythingMenuChanged(vP(PP))
      })), AP.m.subscribe("appManagerUpdated|openInGameMenuName", (PP => {
        RP.inGameMenuChanged(PP)
      })), sP.gameBridge.subscribe("chestToggled", (PP => {
        RP.chestToggled(PP)
      })), sP.gameBridge.subscribe("localPlayerAliveSet", (PP => {
        PP || RP.signal("death")
      })), RP
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);