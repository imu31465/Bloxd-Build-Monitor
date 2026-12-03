export const id = 53;
export const ids = [53];
export const modules = {
  6314: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      startMenuDebug: () => EI
    });
    var WI = sI(35),
      QI = sI(30),
      TI = sI(2452),
      eI = sI(4371),
      gI = sI(406),
      MI = sI(2202);
    const OI = 300,
      lI = 2e3,
      AI = 500,
      cI = 40;

    function zI(II) {
      var RI;
      return null === II ? null : "number" === typeof II ? null !== (RI = gI.p[II]) && void 0 !== RI ? RI : String(II) : II
    }

    function JI(II) {
      const RI = (null !== II && void 0 !== II ? II : "").trim().replace(/[\s=,:]+/g, ".").slice(0, cI);
      return "" === RI ? "-" : RI
    }

    function qI(II) {
      return II ? "1" : "0"
    }

    function XI(II) {
      const RI = new Map;
      let sI = 0,
        WI = II.everythingMenu(),
        QI = II.inGameMenu(),
        TI = "inventory" === QI && II.chestOpen(),
        eI = null,
        gI = !1;
      const MI = WI => {
        II.defer((() => {
          (RI => {
            if (!gI) {
              if (sI === OI) return gI = !0, void II.log(`menu line cap reached: ${OI} lines logged this page load`);
              sI++, II.log(RI)
            }
          })(`${WI} ${function(II,RI){const sI=[...II].filter((II=>{let[,sI]=II;return RI-sI<=lI})).sort(((II,RI)=>RI[1]-II[1])).map((II=>{let[sI,WI]=II;return`
            $ {
              sI
            }: $ {
              Math.max(0, Math.round(RI - WI))
            }
            `}));return sI.length>0?`
            recent = $ {
              sI.join(",")
            }
            `:"via=programmatic"}(RI,II.now())} ${(()=>{const RI=II.page();return`locked=${qI(RI.locked)} hidden=${qI(RI.hidden)} focus=${qI(RI.focused)}`})()}`)
        }))
      };
      return {
        signal: sI => {
          RI.set(sI, II.now())
        },
        everythingMenuChanged: II => {
          const RI = WI;
          WI = II, null === RI && null !== II ? MI(`menu open name=${JI(II)}`) : null !== RI && null === II && MI(`menu close name=${JI(RI)}`)
        },
        inGameMenuChanged: RI => {
          const sI = QI;
          if (QI = RI, "inventory" === RI) return void(TI = II.chestOpen() || null !== eI && II.now() - eI <= AI);
          const WI = "inventory" === sI && (TI || II.chestOpen());
          TI = !1, WI && MI(`chest close to=${JI(RI)} menu=${JI(II.everythingMenu())} alive=${qI(II.alive())}`)
        },
        chestToggled: sI => {
          if (!sI) return void RI.set("serverClose", II.now());
          eI = II.now();
          MI(`chest open again=${qI("inventory"===QI)}`)
        }
      }
    }

    function wI(II, RI) {
      try {
        return II()
      } catch {
        return RI
      }
    }

    function EI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const RI = II.document,
        sI = XI({
          log: II => {
            (0, eI.o)("menu", II)
          },
          now: () => II.performance.now(),
          page: () => ({
            locked: null !== RI.pointerLockElement,
            hidden: "hidden" === RI.visibilityState,
            focused: RI.hasFocus()
          }),
          chestOpen: () => wI((() => null !== TI.gameBridge.latest("inventory").chest), !1),
          alive: () => wI((() => TI.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => zI(QI.b.get("openEverythingMenuName")),
          inGameMenu: () => QI.b.get("openInGameMenuName"),
          defer: II => {
            queueMicrotask(II)
          }
        });
      return II.addEventListener("keydown", (II => {
        const RI = II.repeat ? null : "Escape" === (WI = II).key ? "escape" : (0, MI.e)(WI.target) ? null : "Tab" === WI.key ? "tab" : "key";
        var WI;
        null !== RI && sI.signal(RI)
      }), {
        capture: !0,
        passive: !0
      }), II.addEventListener("pointerdown", (() => {
        sI.signal(null === RI.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), II.addEventListener("blur", (() => {
        sI.signal("blur")
      })), RI.addEventListener("pointerlockchange", (() => {
        null === RI.pointerLockElement && sI.signal("lockLost")
      })), RI.addEventListener("fullscreenchange", (() => {
        null === RI.fullscreenElement && sI.signal("fullscreenExit")
      })), RI.addEventListener("visibilitychange", (() => {
        "hidden" === RI.visibilityState && sI.signal("hidden")
      })), WI.m.subscribe("appManagerUpdated|openEverythingMenuName", (II => {
        sI.everythingMenuChanged(zI(II))
      })), WI.m.subscribe("appManagerUpdated|openInGameMenuName", (II => {
        sI.inGameMenuChanged(II)
      })), TI.gameBridge.subscribe("chestToggled", (II => {
        sI.chestToggled(II)
      })), TI.gameBridge.subscribe("localPlayerAliveSet", (II => {
        II || sI.signal("death")
      })), sI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);