export const id = 54;
export const ids = [54];
export const modules = {
  7134: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      startMenuDebug: () => AT
    });
    var dT = NT(32),
      yT = NT(26),
      rT = NT(2496),
      xT = NT(1608),
      YT = NT(425),
      GT = NT(2237);
    const oT = 300,
      VT = 2e3,
      hT = 500,
      mT = 40;

    function WT(TT) {
      var wT;
      return null === TT ? null : "number" === typeof TT ? null !== (wT = YT.i[TT]) && void 0 !== wT ? wT : String(TT) : TT
    }

    function BT(TT) {
      const wT = (null !== TT && void 0 !== TT ? TT : "").trim().replace(/[\s=,:]+/g, ".").slice(0, mT);
      return "" === wT ? "-" : wT
    }

    function FT(TT) {
      return TT ? "1" : "0"
    }

    function RT(TT) {
      const wT = new Map;
      let NT = 0,
        dT = TT.everythingMenu(),
        yT = TT.inGameMenu(),
        rT = "inventory" === yT && TT.chestOpen(),
        xT = null,
        YT = !1;
      const GT = dT => {
        TT.defer((() => {
          (wT => {
            if (!YT) {
              if (NT === oT) return YT = !0, void TT.log(`menu line cap reached: ${oT} lines logged this page load`);
              NT++, TT.log(wT)
            }
          })(`${dT} ${function(TT,wT){const NT=[...TT].filter((TT=>{let[,NT]=TT;return wT-NT<=VT})).sort(((TT,wT)=>wT[1]-TT[1])).map((TT=>{let[NT,dT]=TT;return`
            $ {
              NT
            }: $ {
              Math.max(0, Math.round(wT - dT))
            }
            `}));return NT.length>0?`
            recent = $ {
              NT.join(",")
            }
            `:"via=programmatic"}(wT,TT.now())} ${(()=>{const wT=TT.page();return`locked=${FT(wT.locked)} hidden=${FT(wT.hidden)} focus=${FT(wT.focused)}`})()}`)
        }))
      };
      return {
        signal: NT => {
          wT.set(NT, TT.now())
        },
        everythingMenuChanged: TT => {
          const wT = dT;
          dT = TT, null === wT && null !== TT ? GT(`menu open name=${BT(TT)}`) : null !== wT && null === TT && GT(`menu close name=${BT(wT)}`)
        },
        inGameMenuChanged: wT => {
          const NT = yT;
          if (yT = wT, "inventory" === wT) return void(rT = TT.chestOpen() || null !== xT && TT.now() - xT <= hT);
          const dT = "inventory" === NT && (rT || TT.chestOpen());
          rT = !1, dT && GT(`chest close to=${BT(wT)} menu=${BT(TT.everythingMenu())} alive=${FT(TT.alive())}`)
        },
        chestToggled: NT => {
          if (!NT) return void wT.set("serverClose", TT.now());
          xT = TT.now();
          GT(`chest open again=${FT("inventory"===yT)}`)
        }
      }
    }

    function ST(TT, wT) {
      try {
        return TT()
      } catch {
        return wT
      }
    }

    function AT() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const wT = TT.document,
        NT = RT({
          log: TT => {
            (0, xT.h)("menu", TT)
          },
          now: () => TT.performance.now(),
          page: () => ({
            locked: null !== wT.pointerLockElement,
            hidden: "hidden" === wT.visibilityState,
            focused: wT.hasFocus()
          }),
          chestOpen: () => ST((() => null !== rT.gameBridge.latest("inventory").chest), !1),
          alive: () => ST((() => rT.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => WT(yT.b.get("openEverythingMenuName")),
          inGameMenu: () => yT.b.get("openInGameMenuName"),
          defer: TT => {
            queueMicrotask(TT)
          }
        });
      return TT.addEventListener("keydown", (TT => {
        const wT = TT.repeat ? null : "Escape" === (dT = TT).key ? "escape" : (0, GT.d)(dT.target) ? null : "Tab" === dT.key ? "tab" : "key";
        var dT;
        null !== wT && NT.signal(wT)
      }), {
        capture: !0,
        passive: !0
      }), TT.addEventListener("pointerdown", (() => {
        NT.signal(null === wT.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), TT.addEventListener("blur", (() => {
        NT.signal("blur")
      })), wT.addEventListener("pointerlockchange", (() => {
        null === wT.pointerLockElement && NT.signal("lockLost")
      })), wT.addEventListener("fullscreenchange", (() => {
        null === wT.fullscreenElement && NT.signal("fullscreenExit")
      })), wT.addEventListener("visibilitychange", (() => {
        "hidden" === wT.visibilityState && NT.signal("hidden")
      })), dT.h.subscribe("appManagerUpdated|openEverythingMenuName", (TT => {
        NT.everythingMenuChanged(WT(TT))
      })), dT.h.subscribe("appManagerUpdated|openInGameMenuName", (TT => {
        NT.inGameMenuChanged(TT)
      })), rT.gameBridge.subscribe("chestToggled", (TT => {
        NT.chestToggled(TT)
      })), rT.gameBridge.subscribe("localPlayerAliveSet", (TT => {
        TT || NT.signal("death")
      })), NT
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);