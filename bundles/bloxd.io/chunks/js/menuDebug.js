export const id = 59;
export const ids = [59];
export const modules = {
  7708: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      startMenuDebug: () => uI
    });
    var pI = iI(19),
      rI = iI(2679),
      mI = iI(1746),
      EI = iI(1441),
      gI = iI(1429),
      wI = iI(7713);

    function MI(II, JI) {
      try {
        return II()
      } catch {
        return JI
      }
    }

    function uI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const JI = II.document,
        iI = (0, wI.d)({
          log: II => {
            (0, mI.k)("menu", II)
          },
          now: () => II.performance.now(),
          page: () => ({
            locked: null !== JI.pointerLockElement,
            hidden: "hidden" === JI.visibilityState,
            focused: JI.hasFocus()
          }),
          chestOpen: () => MI((() => null !== rI.gameBridge.latest("inventory").chest), !1),
          alive: () => MI((() => rI.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => (0, wI.g)(gI.b.stack()),
          inGameMenu: () => (0, EI.n)(gI.b.stack()),
          defer: II => {
            queueMicrotask(II)
          }
        });
      return II.addEventListener("keydown", (II => {
        const JI = II.repeat ? null : (0, wI.k)(II);
        null !== JI && iI.signal(JI)
      }), {
        capture: !0,
        passive: !0
      }), II.addEventListener("pointerdown", (() => {
        iI.signal(null === JI.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), II.addEventListener("blur", (() => {
        iI.signal("blur")
      })), JI.addEventListener("pointerlockchange", (() => {
        null === JI.pointerLockElement && iI.signal("lockLost")
      })), JI.addEventListener("fullscreenchange", (() => {
        null === JI.fullscreenElement && iI.signal("fullscreenExit")
      })), JI.addEventListener("visibilitychange", (() => {
        "hidden" === JI.visibilityState && iI.signal("hidden")
      })), pI.p.subscribe("appManagerUpdated|menuStack", (II => {
        iI.everythingMenuChanged((0, wI.g)(II)), iI.inGameMenuChanged((0, EI.n)(II))
      })), rI.gameBridge.subscribe("chestToggled", (II => {
        iI.chestToggled(II)
      })), rI.gameBridge.subscribe("localPlayerAliveSet", (II => {
        II || iI.signal("death")
      })), iI
    }
  },
  7713: (II, JI, iI) => {
    iI.d(JI, {
      d: () => kI,
      g: () => MI,
      k: () => eI
    });
    var pI = iI(2424),
      rI = iI(1441);
    const mI = 300,
      EI = 2e3,
      gI = 500,
      wI = 40;

    function MI(II) {
      const JI = II.findLast((II => "dialog" !== II.kind));
      return void 0 === JI ? null : (0, rI.m)(JI)
    }

    function uI(II) {
      const JI = (null !== II && void 0 !== II ? II : "").trim().replace(/[\s=,:]+/g, ".").slice(0, wI);
      return "" === JI ? "-" : JI
    }

    function xI(II) {
      return II ? "1" : "0"
    }

    function kI(II) {
      const JI = new Map;
      let iI = 0,
        pI = II.everythingMenu(),
        rI = II.inGameMenu(),
        wI = "inventory" === rI && II.chestOpen(),
        MI = null,
        kI = !1;
      const eI = pI => {
        II.defer((() => {
          (JI => {
            if (!kI) {
              if (iI === mI) return kI = !0, void II.log(`menu line cap reached: ${mI} lines logged this page load`);
              iI++, II.log(JI)
            }
          })(`${pI} ${function(II,JI){const iI=[...II].filter((II=>{let[,iI]=II;return JI-iI<=EI})).sort(((II,JI)=>JI[1]-II[1])).map((II=>{let[iI,pI]=II;return`
            $ {
              iI
            }: $ {
              Math.max(0, Math.round(JI - pI))
            }
            `}));return iI.length>0?`
            recent = $ {
              iI.join(",")
            }
            `:"via=programmatic"}(JI,II.now())} ${(()=>{const JI=II.page();return`locked=${xI(JI.locked)} hidden=${xI(JI.hidden)} focus=${xI(JI.focused)}`})()}`)
        }))
      };
      return {
        signal: iI => {
          JI.set(iI, II.now())
        },
        everythingMenuChanged: II => {
          const JI = pI;
          pI = II, null === JI && null !== II ? eI(`menu open name=${uI(II)}`) : null !== JI && null === II && eI(`menu close name=${uI(JI)}`)
        },
        inGameMenuChanged: JI => {
          const iI = rI;
          if (rI = JI, "inventory" === JI) return void(wI = II.chestOpen() || null !== MI && II.now() - MI <= gI);
          const pI = "inventory" === iI && (wI || II.chestOpen());
          wI = !1, pI && eI(`chest close to=${uI(JI)} menu=${uI(II.everythingMenu())} alive=${xI(II.alive())}`)
        },
        chestToggled: iI => {
          if (!iI) return void JI.set("serverClose", II.now());
          MI = II.now();
          eI(`chest open again=${xI("inventory"===rI)}`)
        }
      }
    }

    function eI(II) {
      return "Escape" === II.key ? "escape" : (0, pI.g)(II.target) ? null : "Tab" === II.key ? "tab" : "key"
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);