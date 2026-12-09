export const id = 53;
export const ids = [53];
export const modules = {
  6729: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      startMenuDebug: () => me
    });
    var le = je(28),
      Me = je(20),
      ae = je(2379),
      Re = je(4462),
      ne = je(439),
      Ye = je(2121);
    const re = 300,
      oe = 2e3,
      Ke = 500,
      ie = 40;

    function Ae(ee) {
      var Qe;
      return null === ee ? null : "number" === typeof ee ? null !== (Qe = ne.r[ee]) && void 0 !== Qe ? Qe : String(ee) : ee
    }

    function we(ee) {
      const Qe = (null !== ee && void 0 !== ee ? ee : "").trim().replace(/[\s=,:]+/g, ".").slice(0, ie);
      return "" === Qe ? "-" : Qe
    }

    function fe(ee) {
      return ee ? "1" : "0"
    }

    function Ne(ee) {
      const Qe = new Map;
      let je = 0,
        le = ee.everythingMenu(),
        Me = ee.inGameMenu(),
        ae = "inventory" === Me && ee.chestOpen(),
        Re = null,
        ne = !1;
      const Ye = le => {
        ee.defer((() => {
          (Qe => {
            if (!ne) {
              if (je === re) return ne = !0, void ee.log(`menu line cap reached: ${re} lines logged this page load`);
              je++, ee.log(Qe)
            }
          })(`${le} ${function(ee,Qe){const je=[...ee].filter((ee=>{let[,je]=ee;return Qe-je<=oe})).sort(((ee,Qe)=>Qe[1]-ee[1])).map((ee=>{let[je,le]=ee;return`
            $ {
              je
            }: $ {
              Math.max(0, Math.round(Qe - le))
            }
            `}));return je.length>0?`
            recent = $ {
              je.join(",")
            }
            `:"via=programmatic"}(Qe,ee.now())} ${(()=>{const Qe=ee.page();return`locked=${fe(Qe.locked)} hidden=${fe(Qe.hidden)} focus=${fe(Qe.focused)}`})()}`)
        }))
      };
      return {
        signal: je => {
          Qe.set(je, ee.now())
        },
        everythingMenuChanged: ee => {
          const Qe = le;
          le = ee, null === Qe && null !== ee ? Ye(`menu open name=${we(ee)}`) : null !== Qe && null === ee && Ye(`menu close name=${we(Qe)}`)
        },
        inGameMenuChanged: Qe => {
          const je = Me;
          if (Me = Qe, "inventory" === Qe) return void(ae = ee.chestOpen() || null !== Re && ee.now() - Re <= Ke);
          const le = "inventory" === je && (ae || ee.chestOpen());
          ae = !1, le && Ye(`chest close to=${we(Qe)} menu=${we(ee.everythingMenu())} alive=${fe(ee.alive())}`)
        },
        chestToggled: je => {
          if (!je) return void Qe.set("serverClose", ee.now());
          Re = ee.now();
          Ye(`chest open again=${fe("inventory"===Me)}`)
        }
      }
    }

    function Pe(ee, Qe) {
      try {
        return ee()
      } catch {
        return Qe
      }
    }

    function me() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const Qe = ee.document,
        je = Ne({
          log: ee => {
            (0, Re.p)("menu", ee)
          },
          now: () => ee.performance.now(),
          page: () => ({
            locked: null !== Qe.pointerLockElement,
            hidden: "hidden" === Qe.visibilityState,
            focused: Qe.hasFocus()
          }),
          chestOpen: () => Pe((() => null !== ae.gameBridge.latest("inventory").chest), !1),
          alive: () => Pe((() => ae.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => Ae(Me.d.get("openEverythingMenuName")),
          inGameMenu: () => Me.d.get("openInGameMenuName"),
          defer: ee => {
            queueMicrotask(ee)
          }
        });
      return ee.addEventListener("keydown", (ee => {
        const Qe = ee.repeat ? null : "Escape" === (le = ee).key ? "escape" : (0, Ye.d)(le.target) ? null : "Tab" === le.key ? "tab" : "key";
        var le;
        null !== Qe && je.signal(Qe)
      }), {
        capture: !0,
        passive: !0
      }), ee.addEventListener("pointerdown", (() => {
        je.signal(null === Qe.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), ee.addEventListener("blur", (() => {
        je.signal("blur")
      })), Qe.addEventListener("pointerlockchange", (() => {
        null === Qe.pointerLockElement && je.signal("lockLost")
      })), Qe.addEventListener("fullscreenchange", (() => {
        null === Qe.fullscreenElement && je.signal("fullscreenExit")
      })), Qe.addEventListener("visibilitychange", (() => {
        "hidden" === Qe.visibilityState && je.signal("hidden")
      })), le.i.subscribe("appManagerUpdated|openEverythingMenuName", (ee => {
        je.everythingMenuChanged(Ae(ee))
      })), le.i.subscribe("appManagerUpdated|openInGameMenuName", (ee => {
        je.inGameMenuChanged(ee)
      })), ae.gameBridge.subscribe("chestToggled", (ee => {
        je.chestToggled(ee)
      })), ae.gameBridge.subscribe("localPlayerAliveSet", (ee => {
        ee || je.signal("death")
      })), je
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);