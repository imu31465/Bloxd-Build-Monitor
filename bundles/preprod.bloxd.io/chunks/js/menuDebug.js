export const id = 54;
export const ids = [54];
export const modules = {
  7289: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      startMenuDebug: () => Ip
    });
    var Zp = gp(20),
      Tp = gp(2611),
      zp = gp(1735),
      Op = gp(1415),
      Dp = gp(1401),
      ap = gp(7298);

    function Bp(pp, op) {
      try {
        return pp()
      } catch {
        return op
      }
    }

    function Ip() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const op = pp.document,
        gp = (0, ap.e)({
          log: pp => {
            (0, zp.l)("menu", pp)
          },
          now: () => pp.performance.now(),
          page: () => ({
            locked: null !== op.pointerLockElement,
            hidden: "hidden" === op.visibilityState,
            focused: op.hasFocus()
          }),
          chestOpen: () => Bp((() => null !== Tp.gameBridge.latest("inventory").chest), !1),
          alive: () => Bp((() => Tp.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => (0, ap.h)(Dp.b.stack()),
          inGameMenu: () => (0, Op.r)(Dp.b.stack()),
          defer: pp => {
            queueMicrotask(pp)
          }
        });
      return pp.addEventListener("keydown", (pp => {
        const op = pp.repeat ? null : (0, ap.l)(pp);
        null !== op && gp.signal(op)
      }), {
        capture: !0,
        passive: !0
      }), pp.addEventListener("pointerdown", (() => {
        gp.signal(null === op.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), pp.addEventListener("blur", (() => {
        gp.signal("blur")
      })), op.addEventListener("pointerlockchange", (() => {
        null === op.pointerLockElement && gp.signal("lockLost")
      })), op.addEventListener("fullscreenchange", (() => {
        null === op.fullscreenElement && gp.signal("fullscreenExit")
      })), op.addEventListener("visibilitychange", (() => {
        "hidden" === op.visibilityState && gp.signal("hidden")
      })), Zp.e.subscribe("appManagerUpdated|menuStack", (pp => {
        gp.everythingMenuChanged((0, ap.h)(pp)), gp.inGameMenuChanged((0, Op.r)(pp))
      })), Tp.gameBridge.subscribe("chestToggled", (pp => {
        gp.chestToggled(pp)
      })), Tp.gameBridge.subscribe("localPlayerAliveSet", (pp => {
        pp || gp.signal("death")
      })), gp
    }
  },
  7298: (pp, op, gp) => {
    gp.d(op, {
      e: () => bp,
      h: () => Bp,
      l: () => jp
    });
    var Zp = gp(2353),
      Tp = gp(1415);
    const zp = 300,
      Op = 2e3,
      Dp = 500,
      ap = 40;

    function Bp(pp) {
      const op = pp.findLast((pp => "dialog" !== pp.kind));
      return void 0 === op ? null : (0, Tp.q)(op)
    }

    function Ip(pp) {
      const op = (null !== pp && void 0 !== pp ? pp : "").trim().replace(/[\s=,:]+/g, ".").slice(0, ap);
      return "" === op ? "-" : op
    }

    function lp(pp) {
      return pp ? "1" : "0"
    }

    function bp(pp) {
      const op = new Map;
      let gp = 0,
        Zp = pp.everythingMenu(),
        Tp = pp.inGameMenu(),
        ap = "inventory" === Tp && pp.chestOpen(),
        Bp = null,
        bp = !1;
      const jp = Zp => {
        pp.defer((() => {
          (op => {
            if (!bp) {
              if (gp === zp) return bp = !0, void pp.log(`menu line cap reached: ${zp} lines logged this page load`);
              gp++, pp.log(op)
            }
          })(`${Zp} ${function(pp,op){const gp=[...pp].filter((pp=>{let[,gp]=pp;return op-gp<=Op})).sort(((pp,op)=>op[1]-pp[1])).map((pp=>{let[gp,Zp]=pp;return`
            $ {
              gp
            }: $ {
              Math.max(0, Math.round(op - Zp))
            }
            `}));return gp.length>0?`
            recent = $ {
              gp.join(",")
            }
            `:"via=programmatic"}(op,pp.now())} ${(()=>{const op=pp.page();return`locked=${lp(op.locked)} hidden=${lp(op.hidden)} focus=${lp(op.focused)}`})()}`)
        }))
      };
      return {
        signal: gp => {
          op.set(gp, pp.now())
        },
        everythingMenuChanged: pp => {
          const op = Zp;
          Zp = pp, null === op && null !== pp ? jp(`menu open name=${Ip(pp)}`) : null !== op && null === pp && jp(`menu close name=${Ip(op)}`)
        },
        inGameMenuChanged: op => {
          const gp = Tp;
          if (Tp = op, "inventory" === op) return void(ap = pp.chestOpen() || null !== Bp && pp.now() - Bp <= Dp);
          const Zp = "inventory" === gp && (ap || pp.chestOpen());
          ap = !1, Zp && jp(`chest close to=${Ip(op)} menu=${Ip(pp.everythingMenu())} alive=${lp(pp.alive())}`)
        },
        chestToggled: gp => {
          if (!gp) return void op.set("serverClose", pp.now());
          Bp = pp.now();
          jp(`chest open again=${lp("inventory"===Tp)}`)
        }
      }
    }

    function jp(pp) {
      return "Escape" === pp.key ? "escape" : (0, Zp.d)(pp.target) ? null : "Tab" === pp.key ? "tab" : "key"
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);