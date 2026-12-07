export const id = 53;
export const ids = [53];
export const modules = {
  6697: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      startMenuDebug: () => ab
    });
    var Yb = Qb(30),
      Vb = Qb(23),
      Hb = Qb(2415),
      Sb = Qb(4419),
      rb = Qb(430),
      fb = Qb(2173);
    const mb = 300,
      Ab = 2e3,
      Fb = 500,
      wb = 40;

    function Xb(bb) {
      var Lb;
      return null === bb ? null : "number" === typeof bb ? null !== (Lb = rb.p[bb]) && void 0 !== Lb ? Lb : String(bb) : bb
    }

    function Gb(bb) {
      const Lb = (null !== bb && void 0 !== bb ? bb : "").trim().replace(/[\s=,:]+/g, ".").slice(0, wb);
      return "" === Lb ? "-" : Lb
    }

    function Tb(bb) {
      return bb ? "1" : "0"
    }

    function kb(bb) {
      const Lb = new Map;
      let Qb = 0,
        Yb = bb.everythingMenu(),
        Vb = bb.inGameMenu(),
        Hb = "inventory" === Vb && bb.chestOpen(),
        Sb = null,
        rb = !1;
      const fb = Yb => {
        bb.defer((() => {
          (Lb => {
            if (!rb) {
              if (Qb === mb) return rb = !0, void bb.log(`menu line cap reached: ${mb} lines logged this page load`);
              Qb++, bb.log(Lb)
            }
          })(`${Yb} ${function(bb,Lb){const Qb=[...bb].filter((bb=>{let[,Qb]=bb;return Lb-Qb<=Ab})).sort(((bb,Lb)=>Lb[1]-bb[1])).map((bb=>{let[Qb,Yb]=bb;return`
            $ {
              Qb
            }: $ {
              Math.max(0, Math.round(Lb - Yb))
            }
            `}));return Qb.length>0?`
            recent = $ {
              Qb.join(",")
            }
            `:"via=programmatic"}(Lb,bb.now())} ${(()=>{const Lb=bb.page();return`locked=${Tb(Lb.locked)} hidden=${Tb(Lb.hidden)} focus=${Tb(Lb.focused)}`})()}`)
        }))
      };
      return {
        signal: Qb => {
          Lb.set(Qb, bb.now())
        },
        everythingMenuChanged: bb => {
          const Lb = Yb;
          Yb = bb, null === Lb && null !== bb ? fb(`menu open name=${Gb(bb)}`) : null !== Lb && null === bb && fb(`menu close name=${Gb(Lb)}`)
        },
        inGameMenuChanged: Lb => {
          const Qb = Vb;
          if (Vb = Lb, "inventory" === Lb) return void(Hb = bb.chestOpen() || null !== Sb && bb.now() - Sb <= Fb);
          const Yb = "inventory" === Qb && (Hb || bb.chestOpen());
          Hb = !1, Yb && fb(`chest close to=${Gb(Lb)} menu=${Gb(bb.everythingMenu())} alive=${Tb(bb.alive())}`)
        },
        chestToggled: Qb => {
          if (!Qb) return void Lb.set("serverClose", bb.now());
          Sb = bb.now();
          fb(`chest open again=${Tb("inventory"===Vb)}`)
        }
      }
    }

    function ib(bb, Lb) {
      try {
        return bb()
      } catch {
        return Lb
      }
    }

    function ab() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const Lb = bb.document,
        Qb = kb({
          log: bb => {
            (0, Sb.j)("menu", bb)
          },
          now: () => bb.performance.now(),
          page: () => ({
            locked: null !== Lb.pointerLockElement,
            hidden: "hidden" === Lb.visibilityState,
            focused: Lb.hasFocus()
          }),
          chestOpen: () => ib((() => null !== Hb.gameBridge.latest("inventory").chest), !1),
          alive: () => ib((() => Hb.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => Xb(Vb.c.get("openEverythingMenuName")),
          inGameMenu: () => Vb.c.get("openInGameMenuName"),
          defer: bb => {
            queueMicrotask(bb)
          }
        });
      return bb.addEventListener("keydown", (bb => {
        const Lb = bb.repeat ? null : "Escape" === (Yb = bb).key ? "escape" : (0, fb.b)(Yb.target) ? null : "Tab" === Yb.key ? "tab" : "key";
        var Yb;
        null !== Lb && Qb.signal(Lb)
      }), {
        capture: !0,
        passive: !0
      }), bb.addEventListener("pointerdown", (() => {
        Qb.signal(null === Lb.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), bb.addEventListener("blur", (() => {
        Qb.signal("blur")
      })), Lb.addEventListener("pointerlockchange", (() => {
        null === Lb.pointerLockElement && Qb.signal("lockLost")
      })), Lb.addEventListener("fullscreenchange", (() => {
        null === Lb.fullscreenElement && Qb.signal("fullscreenExit")
      })), Lb.addEventListener("visibilitychange", (() => {
        "hidden" === Lb.visibilityState && Qb.signal("hidden")
      })), Yb.i.subscribe("appManagerUpdated|openEverythingMenuName", (bb => {
        Qb.everythingMenuChanged(Xb(bb))
      })), Yb.i.subscribe("appManagerUpdated|openInGameMenuName", (bb => {
        Qb.inGameMenuChanged(bb)
      })), Hb.gameBridge.subscribe("chestToggled", (bb => {
        Qb.chestToggled(bb)
      })), Hb.gameBridge.subscribe("localPlayerAliveSet", (bb => {
        bb || Qb.signal("death")
      })), Qb
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);