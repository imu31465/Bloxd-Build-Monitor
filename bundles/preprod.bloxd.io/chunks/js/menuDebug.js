export const id = 59;
export const ids = [59];
export const modules = {
  7598: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      startMenuDebug: () => QO
    });
    var TO = MO(18),
      SO = MO(2601),
      HO = MO(1687),
      IO = MO(1372),
      uO = MO(1357),
      kO = MO(7604);

    function aO(OO, DO) {
      try {
        return OO()
      } catch {
        return DO
      }
    }

    function QO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const DO = OO.document,
        MO = (0, kO.e)({
          log: OO => {
            (0, HO.f)("menu", OO)
          },
          now: () => OO.performance.now(),
          page: () => ({
            locked: null !== DO.pointerLockElement,
            hidden: "hidden" === DO.visibilityState,
            focused: DO.hasFocus()
          }),
          chestOpen: () => aO((() => null !== SO.gameBridge.latest("inventory").chest), !1),
          alive: () => aO((() => SO.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => (0, kO.i)(uO.i.stack()),
          inGameMenu: () => (0, IO.p)(uO.i.stack()),
          defer: OO => {
            queueMicrotask(OO)
          }
        });
      return OO.addEventListener("keydown", (OO => {
        const DO = OO.repeat ? null : (0, kO.m)(OO);
        null !== DO && MO.signal(DO)
      }), {
        capture: !0,
        passive: !0
      }), OO.addEventListener("pointerdown", (() => {
        MO.signal(null === DO.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), OO.addEventListener("blur", (() => {
        MO.signal("blur")
      })), DO.addEventListener("pointerlockchange", (() => {
        null === DO.pointerLockElement && MO.signal("lockLost")
      })), DO.addEventListener("fullscreenchange", (() => {
        null === DO.fullscreenElement && MO.signal("fullscreenExit")
      })), DO.addEventListener("visibilitychange", (() => {
        "hidden" === DO.visibilityState && MO.signal("hidden")
      })), TO.k.subscribe("appManagerUpdated|menuStack", (OO => {
        MO.everythingMenuChanged((0, kO.i)(OO)), MO.inGameMenuChanged((0, IO.p)(OO))
      })), SO.gameBridge.subscribe("chestToggled", (OO => {
        MO.chestToggled(OO)
      })), SO.gameBridge.subscribe("localPlayerAliveSet", (OO => {
        OO || MO.signal("death")
      })), MO
    }
  },
  7604: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => gO,
      i: () => aO,
      m: () => zO
    });
    var TO = MO(2345),
      SO = MO(1372);
    const HO = 300,
      IO = 2e3,
      uO = 500,
      kO = 40;

    function aO(OO) {
      const DO = OO.findLast((OO => "dialog" !== OO.kind));
      return void 0 === DO ? null : (0, SO.o)(DO)
    }

    function QO(OO) {
      const DO = (null !== OO && void 0 !== OO ? OO : "").trim().replace(/[\s=,:]+/g, ".").slice(0, kO);
      return "" === DO ? "-" : DO
    }

    function LO(OO) {
      return OO ? "1" : "0"
    }

    function gO(OO) {
      const DO = new Map;
      let MO = 0,
        TO = OO.everythingMenu(),
        SO = OO.inGameMenu(),
        kO = "inventory" === SO && OO.chestOpen(),
        aO = null,
        gO = !1;
      const zO = TO => {
        OO.defer((() => {
          (DO => {
            if (!gO) {
              if (MO === HO) return gO = !0, void OO.log(`menu line cap reached: ${HO} lines logged this page load`);
              MO++, OO.log(DO)
            }
          })(`${TO} ${function(OO,DO){const MO=[...OO].filter((OO=>{let[,MO]=OO;return DO-MO<=IO})).sort(((OO,DO)=>DO[1]-OO[1])).map((OO=>{let[MO,TO]=OO;return`
            $ {
              MO
            }: $ {
              Math.max(0, Math.round(DO - TO))
            }
            `}));return MO.length>0?`
            recent = $ {
              MO.join(",")
            }
            `:"via=programmatic"}(DO,OO.now())} ${(()=>{const DO=OO.page();return`locked=${LO(DO.locked)} hidden=${LO(DO.hidden)} focus=${LO(DO.focused)}`})()}`)
        }))
      };
      return {
        signal: MO => {
          DO.set(MO, OO.now())
        },
        everythingMenuChanged: OO => {
          const DO = TO;
          TO = OO, null === DO && null !== OO ? zO(`menu open name=${QO(OO)}`) : null !== DO && null === OO && zO(`menu close name=${QO(DO)}`)
        },
        inGameMenuChanged: DO => {
          const MO = SO;
          if (SO = DO, "inventory" === DO) return void(kO = OO.chestOpen() || null !== aO && OO.now() - aO <= uO);
          const TO = "inventory" === MO && (kO || OO.chestOpen());
          kO = !1, TO && zO(`chest close to=${QO(DO)} menu=${QO(OO.everythingMenu())} alive=${LO(OO.alive())}`)
        },
        chestToggled: MO => {
          if (!MO) return void DO.set("serverClose", OO.now());
          aO = OO.now();
          zO(`chest open again=${LO("inventory"===SO)}`)
        }
      }
    }

    function zO(OO) {
      return "Escape" === OO.key ? "escape" : (0, TO.d)(OO.target) ? null : "Tab" === OO.key ? "tab" : "key"
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);