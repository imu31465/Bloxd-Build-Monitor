export const id = 54;
export const ids = [54];
export const modules = {
  7125: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      startMenuDebug: () => QO
    });
    var kO = EO(24),
      LO = EO(2436),
      zO = EO(1527),
      nO = EO(1245),
      dO = EO(1235),
      BO = EO(7132);

    function HO(OO, yO) {
      try {
        return OO()
      } catch {
        return yO
      }
    }

    function QO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const yO = OO.document,
        EO = (0, BO.c)({
          log: OO => {
            (0, zO.j)("menu", OO)
          },
          now: () => OO.performance.now(),
          page: () => ({
            locked: null !== yO.pointerLockElement,
            hidden: "hidden" === yO.visibilityState,
            focused: yO.hasFocus()
          }),
          chestOpen: () => HO((() => null !== LO.gameBridge.latest("inventory").chest), !1),
          alive: () => HO((() => LO.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => (0, BO.d)(dO.c.stack()),
          inGameMenu: () => (0, nO.r)(dO.c.stack()),
          defer: OO => {
            queueMicrotask(OO)
          }
        });
      return OO.addEventListener("keydown", (OO => {
        const yO = OO.repeat ? null : (0, BO.h)(OO);
        null !== yO && EO.signal(yO)
      }), {
        capture: !0,
        passive: !0
      }), OO.addEventListener("pointerdown", (() => {
        EO.signal(null === yO.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), OO.addEventListener("blur", (() => {
        EO.signal("blur")
      })), yO.addEventListener("pointerlockchange", (() => {
        null === yO.pointerLockElement && EO.signal("lockLost")
      })), yO.addEventListener("fullscreenchange", (() => {
        null === yO.fullscreenElement && EO.signal("fullscreenExit")
      })), yO.addEventListener("visibilitychange", (() => {
        "hidden" === yO.visibilityState && EO.signal("hidden")
      })), kO.l.subscribe("appManagerUpdated|menuStack", (OO => {
        EO.everythingMenuChanged((0, BO.d)(OO)), EO.inGameMenuChanged((0, nO.r)(OO))
      })), LO.gameBridge.subscribe("chestToggled", (OO => {
        EO.chestToggled(OO)
      })), LO.gameBridge.subscribe("localPlayerAliveSet", (OO => {
        OO || EO.signal("death")
      })), EO
    }
  },
  7132: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => VO,
      d: () => HO,
      h: () => tO
    });
    var kO = EO(2167),
      LO = EO(1245);
    const zO = 300,
      nO = 2e3,
      dO = 500,
      BO = 40;

    function HO(OO) {
      const yO = OO.findLast((OO => "dialog" !== OO.kind));
      return void 0 === yO ? null : (0, LO.p)(yO)
    }

    function QO(OO) {
      const yO = (null !== OO && void 0 !== OO ? OO : "").trim().replace(/[\s=,:]+/g, ".").slice(0, BO);
      return "" === yO ? "-" : yO
    }

    function hO(OO) {
      return OO ? "1" : "0"
    }

    function VO(OO) {
      const yO = new Map;
      let EO = 0,
        kO = OO.everythingMenu(),
        LO = OO.inGameMenu(),
        BO = "inventory" === LO && OO.chestOpen(),
        HO = null,
        VO = !1;
      const tO = kO => {
        OO.defer((() => {
          (yO => {
            if (!VO) {
              if (EO === zO) return VO = !0, void OO.log(`menu line cap reached: ${zO} lines logged this page load`);
              EO++, OO.log(yO)
            }
          })(`${kO} ${function(OO,yO){const EO=[...OO].filter((OO=>{let[,EO]=OO;return yO-EO<=nO})).sort(((OO,yO)=>yO[1]-OO[1])).map((OO=>{let[EO,kO]=OO;return`
            $ {
              EO
            }: $ {
              Math.max(0, Math.round(yO - kO))
            }
            `}));return EO.length>0?`
            recent = $ {
              EO.join(",")
            }
            `:"via=programmatic"}(yO,OO.now())} ${(()=>{const yO=OO.page();return`locked=${hO(yO.locked)} hidden=${hO(yO.hidden)} focus=${hO(yO.focused)}`})()}`)
        }))
      };
      return {
        signal: EO => {
          yO.set(EO, OO.now())
        },
        everythingMenuChanged: OO => {
          const yO = kO;
          kO = OO, null === yO && null !== OO ? tO(`menu open name=${QO(OO)}`) : null !== yO && null === OO && tO(`menu close name=${QO(yO)}`)
        },
        inGameMenuChanged: yO => {
          const EO = LO;
          if (LO = yO, "inventory" === yO) return void(BO = OO.chestOpen() || null !== HO && OO.now() - HO <= dO);
          const kO = "inventory" === EO && (BO || OO.chestOpen());
          BO = !1, kO && tO(`chest close to=${QO(yO)} menu=${QO(OO.everythingMenu())} alive=${hO(OO.alive())}`)
        },
        chestToggled: EO => {
          if (!EO) return void yO.set("serverClose", OO.now());
          HO = OO.now();
          tO(`chest open again=${hO("inventory"===LO)}`)
        }
      }
    }

    function tO(OO) {
      return "Escape" === OO.key ? "escape" : (0, kO.f)(OO.target) ? null : "Tab" === OO.key ? "tab" : "key"
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);