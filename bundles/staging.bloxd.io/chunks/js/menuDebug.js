export const id = 53;
export const ids = [53];
export const modules = {
  6396: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      startMenuDebug: () => ts
    });
    var Ps = qs(28),
      as = qs(25),
      Ys = qs(2375),
      bs = qs(4321),
      gs = qs(436),
      vs = qs(2117);
    const Fs = 300,
      zs = 2e3,
      Xs = 500,
      ds = 40;

    function os(ss) {
      var Ms;
      return null === ss ? null : "number" === typeof ss ? null !== (Ms = gs.q[ss]) && void 0 !== Ms ? Ms : String(ss) : ss
    }

    function Bs(ss) {
      const Ms = (null !== ss && void 0 !== ss ? ss : "").trim().replace(/[\s=,:]+/g, ".").slice(0, ds);
      return "" === Ms ? "-" : Ms
    }

    function Os(ss) {
      return ss ? "1" : "0"
    }

    function is(ss) {
      const Ms = new Map;
      let qs = 0,
        Ps = ss.everythingMenu(),
        as = ss.inGameMenu(),
        Ys = "inventory" === as && ss.chestOpen(),
        bs = null,
        gs = !1;
      const vs = Ps => {
        ss.defer((() => {
          (Ms => {
            if (!gs) {
              if (qs === Fs) return gs = !0, void ss.log(`menu line cap reached: ${Fs} lines logged this page load`);
              qs++, ss.log(Ms)
            }
          })(`${Ps} ${function(ss,Ms){const qs=[...ss].filter((ss=>{let[,qs]=ss;return Ms-qs<=zs})).sort(((ss,Ms)=>Ms[1]-ss[1])).map((ss=>{let[qs,Ps]=ss;return`
            $ {
              qs
            }: $ {
              Math.max(0, Math.round(Ms - Ps))
            }
            `}));return qs.length>0?`
            recent = $ {
              qs.join(",")
            }
            `:"via=programmatic"}(Ms,ss.now())} ${(()=>{const Ms=ss.page();return`locked=${Os(Ms.locked)} hidden=${Os(Ms.hidden)} focus=${Os(Ms.focused)}`})()}`)
        }))
      };
      return {
        signal: qs => {
          Ms.set(qs, ss.now())
        },
        everythingMenuChanged: ss => {
          const Ms = Ps;
          Ps = ss, null === Ms && null !== ss ? vs(`menu open name=${Bs(ss)}`) : null !== Ms && null === ss && vs(`menu close name=${Bs(Ms)}`)
        },
        inGameMenuChanged: Ms => {
          const qs = as;
          if (as = Ms, "inventory" === Ms) return void(Ys = ss.chestOpen() || null !== bs && ss.now() - bs <= Xs);
          const Ps = "inventory" === qs && (Ys || ss.chestOpen());
          Ys = !1, Ps && vs(`chest close to=${Bs(Ms)} menu=${Bs(ss.everythingMenu())} alive=${Os(ss.alive())}`)
        },
        chestToggled: qs => {
          if (!qs) return void Ms.set("serverClose", ss.now());
          bs = ss.now();
          vs(`chest open again=${Os("inventory"===as)}`)
        }
      }
    }

    function Ds(ss, Ms) {
      try {
        return ss()
      } catch {
        return Ms
      }
    }

    function ts() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const Ms = ss.document,
        qs = is({
          log: ss => {
            (0, bs.k)("menu", ss)
          },
          now: () => ss.performance.now(),
          page: () => ({
            locked: null !== Ms.pointerLockElement,
            hidden: "hidden" === Ms.visibilityState,
            focused: Ms.hasFocus()
          }),
          chestOpen: () => Ds((() => null !== Ys.gameBridge.latest("inventory").chest), !1),
          alive: () => Ds((() => Ys.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => os(as.d.get("openEverythingMenuName")),
          inGameMenu: () => as.d.get("openInGameMenuName"),
          defer: ss => {
            queueMicrotask(ss)
          }
        });
      return ss.addEventListener("keydown", (ss => {
        const Ms = ss.repeat ? null : "Escape" === (Ps = ss).key ? "escape" : (0, vs.e)(Ps.target) ? null : "Tab" === Ps.key ? "tab" : "key";
        var Ps;
        null !== Ms && qs.signal(Ms)
      }), {
        capture: !0,
        passive: !0
      }), ss.addEventListener("pointerdown", (() => {
        qs.signal(null === Ms.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), ss.addEventListener("blur", (() => {
        qs.signal("blur")
      })), Ms.addEventListener("pointerlockchange", (() => {
        null === Ms.pointerLockElement && qs.signal("lockLost")
      })), Ms.addEventListener("fullscreenchange", (() => {
        null === Ms.fullscreenElement && qs.signal("fullscreenExit")
      })), Ms.addEventListener("visibilitychange", (() => {
        "hidden" === Ms.visibilityState && qs.signal("hidden")
      })), Ps.l.subscribe("appManagerUpdated|openEverythingMenuName", (ss => {
        qs.everythingMenuChanged(os(ss))
      })), Ps.l.subscribe("appManagerUpdated|openInGameMenuName", (ss => {
        qs.inGameMenuChanged(ss)
      })), Ys.gameBridge.subscribe("chestToggled", (ss => {
        qs.chestToggled(ss)
      })), Ys.gameBridge.subscribe("localPlayerAliveSet", (ss => {
        ss || qs.signal("death")
      })), qs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);