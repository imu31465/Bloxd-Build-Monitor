export const id = 54;
export const ids = [54];
export const modules = {
  6862: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      startMenuDebug: () => Dr
    });
    var mr = or(25),
      xr = or(20),
      Vr = or(2321),
      Zr = or(2763),
      dr = or(412),
      Rr = or(2088);
    const gr = 300,
      Xr = 2e3,
      nr = 500,
      Sr = 40;

    function Er(rr) {
      var Wr;
      return null === rr ? null : "number" === typeof rr ? null !== (Wr = dr.o[rr]) && void 0 !== Wr ? Wr : String(rr) : rr
    }

    function Br(rr) {
      const Wr = (null !== rr && void 0 !== rr ? rr : "").trim().replace(/[\s=,:]+/g, ".").slice(0, Sr);
      return "" === Wr ? "-" : Wr
    }

    function Nr(rr) {
      return rr ? "1" : "0"
    }

    function Ur(rr) {
      const Wr = new Map;
      let or = 0,
        mr = rr.everythingMenu(),
        xr = rr.inGameMenu(),
        Vr = "inventory" === xr && rr.chestOpen(),
        Zr = null,
        dr = !1;
      const Rr = mr => {
        rr.defer((() => {
          (Wr => {
            if (!dr) {
              if (or === gr) return dr = !0, void rr.log(`menu line cap reached: ${gr} lines logged this page load`);
              or++, rr.log(Wr)
            }
          })(`${mr} ${function(rr,Wr){const or=[...rr].filter((rr=>{let[,or]=rr;return Wr-or<=Xr})).sort(((rr,Wr)=>Wr[1]-rr[1])).map((rr=>{let[or,mr]=rr;return`
            $ {
              or
            }: $ {
              Math.max(0, Math.round(Wr - mr))
            }
            `}));return or.length>0?`
            recent = $ {
              or.join(",")
            }
            `:"via=programmatic"}(Wr,rr.now())} ${(()=>{const Wr=rr.page();return`locked=${Nr(Wr.locked)} hidden=${Nr(Wr.hidden)} focus=${Nr(Wr.focused)}`})()}`)
        }))
      };
      return {
        signal: or => {
          Wr.set(or, rr.now())
        },
        everythingMenuChanged: rr => {
          const Wr = mr;
          mr = rr, null === Wr && null !== rr ? Rr(`menu open name=${Br(rr)}`) : null !== Wr && null === rr && Rr(`menu close name=${Br(Wr)}`)
        },
        inGameMenuChanged: Wr => {
          const or = xr;
          if (xr = Wr, "inventory" === Wr) return void(Vr = rr.chestOpen() || null !== Zr && rr.now() - Zr <= nr);
          const mr = "inventory" === or && (Vr || rr.chestOpen());
          Vr = !1, mr && Rr(`chest close to=${Br(Wr)} menu=${Br(rr.everythingMenu())} alive=${Nr(rr.alive())}`)
        },
        chestToggled: or => {
          if (!or) return void Wr.set("serverClose", rr.now());
          Zr = rr.now();
          Rr(`chest open again=${Nr("inventory"===xr)}`)
        }
      }
    }

    function zr(rr, Wr) {
      try {
        return rr()
      } catch {
        return Wr
      }
    }

    function Dr() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const Wr = rr.document,
        or = Ur({
          log: rr => {
            (0, Zr.k)("menu", rr)
          },
          now: () => rr.performance.now(),
          page: () => ({
            locked: null !== Wr.pointerLockElement,
            hidden: "hidden" === Wr.visibilityState,
            focused: Wr.hasFocus()
          }),
          chestOpen: () => zr((() => null !== Vr.gameBridge.latest("inventory").chest), !1),
          alive: () => zr((() => Vr.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => Er(xr.d.get("openEverythingMenuName")),
          inGameMenu: () => xr.d.get("openInGameMenuName"),
          defer: rr => {
            queueMicrotask(rr)
          }
        });
      return rr.addEventListener("keydown", (rr => {
        const Wr = rr.repeat ? null : "Escape" === (mr = rr).key ? "escape" : (0, Rr.e)(mr.target) ? null : "Tab" === mr.key ? "tab" : "key";
        var mr;
        null !== Wr && or.signal(Wr)
      }), {
        capture: !0,
        passive: !0
      }), rr.addEventListener("pointerdown", (() => {
        or.signal(null === Wr.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), rr.addEventListener("blur", (() => {
        or.signal("blur")
      })), Wr.addEventListener("pointerlockchange", (() => {
        null === Wr.pointerLockElement && or.signal("lockLost")
      })), Wr.addEventListener("fullscreenchange", (() => {
        null === Wr.fullscreenElement && or.signal("fullscreenExit")
      })), Wr.addEventListener("visibilitychange", (() => {
        "hidden" === Wr.visibilityState && or.signal("hidden")
      })), mr.l.subscribe("appManagerUpdated|openEverythingMenuName", (rr => {
        or.everythingMenuChanged(Er(rr))
      })), mr.l.subscribe("appManagerUpdated|openInGameMenuName", (rr => {
        or.inGameMenuChanged(rr)
      })), Vr.gameBridge.subscribe("chestToggled", (rr => {
        or.chestToggled(rr)
      })), Vr.gameBridge.subscribe("localPlayerAliveSet", (rr => {
        rr || or.signal("death")
      })), or
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);