export const id = 53;
export const ids = [53];
export const modules = {
  7087: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      startMenuDebug: () => RN
    });
    var tN = eN(27),
      ON = eN(21),
      VN = eN(2428),
      uN = eN(2892),
      KN = eN(435),
      HN = eN(2161);
    const FN = 300,
      fN = 2e3,
      rN = 500,
      dN = 40;

    function LN(NN) {
      var nN;
      return null === NN ? null : "number" === typeof NN ? null !== (nN = KN.o[NN]) && void 0 !== nN ? nN : String(NN) : NN
    }

    function BN(NN) {
      const nN = (null !== NN && void 0 !== NN ? NN : "").trim().replace(/[\s=,:]+/g, ".").slice(0, dN);
      return "" === nN ? "-" : nN
    }

    function jN(NN) {
      return NN ? "1" : "0"
    }

    function TN(NN) {
      const nN = new Map;
      let eN = 0,
        tN = NN.everythingMenu(),
        ON = NN.inGameMenu(),
        VN = "inventory" === ON && NN.chestOpen(),
        uN = null,
        KN = !1;
      const HN = tN => {
        NN.defer((() => {
          (nN => {
            if (!KN) {
              if (eN === FN) return KN = !0, void NN.log(`menu line cap reached: ${FN} lines logged this page load`);
              eN++, NN.log(nN)
            }
          })(`${tN} ${function(NN,nN){const eN=[...NN].filter((NN=>{let[,eN]=NN;return nN-eN<=fN})).sort(((NN,nN)=>nN[1]-NN[1])).map((NN=>{let[eN,tN]=NN;return`
            $ {
              eN
            }: $ {
              Math.max(0, Math.round(nN - tN))
            }
            `}));return eN.length>0?`
            recent = $ {
              eN.join(",")
            }
            `:"via=programmatic"}(nN,NN.now())} ${(()=>{const nN=NN.page();return`locked=${jN(nN.locked)} hidden=${jN(nN.hidden)} focus=${jN(nN.focused)}`})()}`)
        }))
      };
      return {
        signal: eN => {
          nN.set(eN, NN.now())
        },
        everythingMenuChanged: NN => {
          const nN = tN;
          tN = NN, null === nN && null !== NN ? HN(`menu open name=${BN(NN)}`) : null !== nN && null === NN && HN(`menu close name=${BN(nN)}`)
        },
        inGameMenuChanged: nN => {
          const eN = ON;
          if (ON = nN, "inventory" === nN) return void(VN = NN.chestOpen() || null !== uN && NN.now() - uN <= rN);
          const tN = "inventory" === eN && (VN || NN.chestOpen());
          VN = !1, tN && HN(`chest close to=${BN(nN)} menu=${BN(NN.everythingMenu())} alive=${jN(NN.alive())}`)
        },
        chestToggled: eN => {
          if (!eN) return void nN.set("serverClose", NN.now());
          uN = NN.now();
          HN(`chest open again=${jN("inventory"===ON)}`)
        }
      }
    }

    function hN(NN, nN) {
      try {
        return NN()
      } catch {
        return nN
      }
    }

    function RN() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const nN = NN.document,
        eN = TN({
          log: NN => {
            (0, uN.l)("menu", NN)
          },
          now: () => NN.performance.now(),
          page: () => ({
            locked: null !== nN.pointerLockElement,
            hidden: "hidden" === nN.visibilityState,
            focused: nN.hasFocus()
          }),
          chestOpen: () => hN((() => null !== VN.gameBridge.latest("inventory").chest), !1),
          alive: () => hN((() => VN.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => LN(ON.d.get("openEverythingMenuName")),
          inGameMenu: () => ON.d.get("openInGameMenuName"),
          defer: NN => {
            queueMicrotask(NN)
          }
        });
      return NN.addEventListener("keydown", (NN => {
        const nN = NN.repeat ? null : "Escape" === (tN = NN).key ? "escape" : (0, HN.d)(tN.target) ? null : "Tab" === tN.key ? "tab" : "key";
        var tN;
        null !== nN && eN.signal(nN)
      }), {
        capture: !0,
        passive: !0
      }), NN.addEventListener("pointerdown", (() => {
        eN.signal(null === nN.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), NN.addEventListener("blur", (() => {
        eN.signal("blur")
      })), nN.addEventListener("pointerlockchange", (() => {
        null === nN.pointerLockElement && eN.signal("lockLost")
      })), nN.addEventListener("fullscreenchange", (() => {
        null === nN.fullscreenElement && eN.signal("fullscreenExit")
      })), nN.addEventListener("visibilitychange", (() => {
        "hidden" === nN.visibilityState && eN.signal("hidden")
      })), tN.k.subscribe("appManagerUpdated|openEverythingMenuName", (NN => {
        eN.everythingMenuChanged(LN(NN))
      })), tN.k.subscribe("appManagerUpdated|openInGameMenuName", (NN => {
        eN.inGameMenuChanged(NN)
      })), VN.gameBridge.subscribe("chestToggled", (NN => {
        eN.chestToggled(NN)
      })), VN.gameBridge.subscribe("localPlayerAliveSet", (NN => {
        NN || eN.signal("death")
      })), eN
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);