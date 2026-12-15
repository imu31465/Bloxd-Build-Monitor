export const id = 57;
export const ids = [57];
export const modules = {
  7403: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      startMenuDebug: () => zD
    });
    var kD = FD(22),
      sD = FD(2711),
      UD = FD(1633),
      xD = FD(1334),
      dD = FD(1324),
      uD = FD(7405);

    function pD(DD, JD) {
      try {
        return DD()
      } catch {
        return JD
      }
    }

    function zD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const JD = DD.document,
        FD = (0, uD.b)({
          log: DD => {
            (0, UD.h)("menu", DD)
          },
          now: () => DD.performance.now(),
          page: () => ({
            locked: null !== JD.pointerLockElement,
            hidden: "hidden" === JD.visibilityState,
            focused: JD.hasFocus()
          }),
          chestOpen: () => pD((() => null !== sD.gameBridge.latest("inventory").chest), !1),
          alive: () => pD((() => sD.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => (0, uD.d)(dD.d.stack()),
          inGameMenu: () => (0, xD.v)(dD.d.stack()),
          defer: DD => {
            queueMicrotask(DD)
          }
        });
      return DD.addEventListener("keydown", (DD => {
        const JD = DD.repeat ? null : (0, uD.h)(DD);
        null !== JD && FD.signal(JD)
      }), {
        capture: !0,
        passive: !0
      }), DD.addEventListener("pointerdown", (() => {
        FD.signal(null === JD.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), DD.addEventListener("blur", (() => {
        FD.signal("blur")
      })), JD.addEventListener("pointerlockchange", (() => {
        null === JD.pointerLockElement && FD.signal("lockLost")
      })), JD.addEventListener("fullscreenchange", (() => {
        null === JD.fullscreenElement && FD.signal("fullscreenExit")
      })), JD.addEventListener("visibilitychange", (() => {
        "hidden" === JD.visibilityState && FD.signal("hidden")
      })), kD.h.subscribe("appManagerUpdated|menuStack", (DD => {
        FD.everythingMenuChanged((0, uD.d)(DD)), FD.inGameMenuChanged((0, xD.v)(DD))
      })), sD.gameBridge.subscribe("chestToggled", (DD => {
        FD.chestToggled(DD)
      })), sD.gameBridge.subscribe("localPlayerAliveSet", (DD => {
        DD || FD.signal("death")
      })), FD
    }
  },
  7405: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => tD,
      d: () => pD,
      h: () => eD
    });
    var kD = FD(2484),
      sD = FD(1334);
    const UD = 300,
      xD = 2e3,
      dD = 500,
      uD = 40;

    function pD(DD) {
      const JD = DD.findLast((DD => "dialog" !== DD.kind));
      return void 0 === JD ? null : (0, sD.r)(JD)
    }

    function zD(DD) {
      const JD = (null !== DD && void 0 !== DD ? DD : "").trim().replace(/[\s=,:]+/g, ".").slice(0, uD);
      return "" === JD ? "-" : JD
    }

    function jD(DD) {
      return DD ? "1" : "0"
    }

    function tD(DD) {
      const JD = new Map;
      let FD = 0,
        kD = DD.everythingMenu(),
        sD = DD.inGameMenu(),
        uD = "inventory" === sD && DD.chestOpen(),
        pD = null,
        tD = !1;
      const eD = kD => {
        DD.defer((() => {
          (JD => {
            if (!tD) {
              if (FD === UD) return tD = !0, void DD.log(`menu line cap reached: ${UD} lines logged this page load`);
              FD++, DD.log(JD)
            }
          })(`${kD} ${function(DD,JD){const FD=[...DD].filter((DD=>{let[,FD]=DD;return JD-FD<=xD})).sort(((DD,JD)=>JD[1]-DD[1])).map((DD=>{let[FD,kD]=DD;return`
            $ {
              FD
            }: $ {
              Math.max(0, Math.round(JD - kD))
            }
            `}));return FD.length>0?`
            recent = $ {
              FD.join(",")
            }
            `:"via=programmatic"}(JD,DD.now())} ${(()=>{const JD=DD.page();return`locked=${jD(JD.locked)} hidden=${jD(JD.hidden)} focus=${jD(JD.focused)}`})()}`)
        }))
      };
      return {
        signal: FD => {
          JD.set(FD, DD.now())
        },
        everythingMenuChanged: DD => {
          const JD = kD;
          kD = DD, null === JD && null !== DD ? eD(`menu open name=${zD(DD)}`) : null !== JD && null === DD && eD(`menu close name=${zD(JD)}`)
        },
        inGameMenuChanged: JD => {
          const FD = sD;
          if (sD = JD, "inventory" === JD) return void(uD = DD.chestOpen() || null !== pD && DD.now() - pD <= dD);
          const kD = "inventory" === FD && (uD || DD.chestOpen());
          uD = !1, kD && eD(`chest close to=${zD(JD)} menu=${zD(DD.everythingMenu())} alive=${jD(DD.alive())}`)
        },
        chestToggled: FD => {
          if (!FD) return void JD.set("serverClose", DD.now());
          pD = DD.now();
          eD(`chest open again=${jD("inventory"===sD)}`)
        }
      }
    }

    function eD(DD) {
      return "Escape" === DD.key ? "escape" : (0, kD.g)(DD.target) ? null : "Tab" === DD.key ? "tab" : "key"
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);