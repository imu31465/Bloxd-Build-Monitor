export const id = 53;
export const ids = [53];
export const modules = {
  6541: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      startMenuDebug: () => ws
    });
    var ks = ts(14),
      os = ts(12),
      Es = ts(2347),
      Ps = ts(4391),
      Os = ts(392),
      zs = ts(2086);
    const hs = 300,
      ps = 2e3,
      xs = 500,
      Ds = 40;

    function qs(ss) {
      var Cs;
      return null === ss ? null : "number" === typeof ss ? null !== (Cs = Os.l[ss]) && void 0 !== Cs ? Cs : String(ss) : ss
    }

    function fs(ss) {
      const Cs = (null !== ss && void 0 !== ss ? ss : "").trim().replace(/[\s=,:]+/g, ".").slice(0, Ds);
      return "" === Cs ? "-" : Cs
    }

    function Hs(ss) {
      return ss ? "1" : "0"
    }

    function Ts(ss) {
      const Cs = new Map;
      let ts = 0,
        ks = ss.everythingMenu(),
        os = ss.inGameMenu(),
        Es = "inventory" === os && ss.chestOpen(),
        Ps = null,
        Os = !1;
      const zs = ks => {
        ss.defer((() => {
          (Cs => {
            if (!Os) {
              if (ts === hs) return Os = !0, void ss.log(`menu line cap reached: ${hs} lines logged this page load`);
              ts++, ss.log(Cs)
            }
          })(`${ks} ${function(ss,Cs){const ts=[...ss].filter((ss=>{let[,ts]=ss;return Cs-ts<=ps})).sort(((ss,Cs)=>Cs[1]-ss[1])).map((ss=>{let[ts,ks]=ss;return`
            $ {
              ts
            }: $ {
              Math.max(0, Math.round(Cs - ks))
            }
            `}));return ts.length>0?`
            recent = $ {
              ts.join(",")
            }
            `:"via=programmatic"}(Cs,ss.now())} ${(()=>{const Cs=ss.page();return`locked=${Hs(Cs.locked)} hidden=${Hs(Cs.hidden)} focus=${Hs(Cs.focused)}`})()}`)
        }))
      };
      return {
        signal: ts => {
          Cs.set(ts, ss.now())
        },
        everythingMenuChanged: ss => {
          const Cs = ks;
          ks = ss, null === Cs && null !== ss ? zs(`menu open name=${fs(ss)}`) : null !== Cs && null === ss && zs(`menu close name=${fs(Cs)}`)
        },
        inGameMenuChanged: Cs => {
          const ts = os;
          if (os = Cs, "inventory" === Cs) return void(Es = ss.chestOpen() || null !== Ps && ss.now() - Ps <= xs);
          const ks = "inventory" === ts && (Es || ss.chestOpen());
          Es = !1, ks && zs(`chest close to=${fs(Cs)} menu=${fs(ss.everythingMenu())} alive=${Hs(ss.alive())}`)
        },
        chestToggled: ts => {
          if (!ts) return void Cs.set("serverClose", ss.now());
          Ps = ss.now();
          zs(`chest open again=${Hs("inventory"===os)}`)
        }
      }
    }

    function Ms(ss, Cs) {
      try {
        return ss()
      } catch {
        return Cs
      }
    }

    function ws() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const Cs = ss.document,
        ts = Ts({
          log: ss => {
            (0, Ps.k)("menu", ss)
          },
          now: () => ss.performance.now(),
          page: () => ({
            locked: null !== Cs.pointerLockElement,
            hidden: "hidden" === Cs.visibilityState,
            focused: Cs.hasFocus()
          }),
          chestOpen: () => Ms((() => null !== Es.gameBridge.latest("inventory").chest), !1),
          alive: () => Ms((() => Es.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => qs(os.c.get("openEverythingMenuName")),
          inGameMenu: () => os.c.get("openInGameMenuName"),
          defer: ss => {
            queueMicrotask(ss)
          }
        });
      return ss.addEventListener("keydown", (ss => {
        const Cs = ss.repeat ? null : "Escape" === (ks = ss).key ? "escape" : (0, zs.e)(ks.target) ? null : "Tab" === ks.key ? "tab" : "key";
        var ks;
        null !== Cs && ts.signal(Cs)
      }), {
        capture: !0,
        passive: !0
      }), ss.addEventListener("pointerdown", (() => {
        ts.signal(null === Cs.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), ss.addEventListener("blur", (() => {
        ts.signal("blur")
      })), Cs.addEventListener("pointerlockchange", (() => {
        null === Cs.pointerLockElement && ts.signal("lockLost")
      })), Cs.addEventListener("fullscreenchange", (() => {
        null === Cs.fullscreenElement && ts.signal("fullscreenExit")
      })), Cs.addEventListener("visibilitychange", (() => {
        "hidden" === Cs.visibilityState && ts.signal("hidden")
      })), ks.j.subscribe("appManagerUpdated|openEverythingMenuName", (ss => {
        ts.everythingMenuChanged(qs(ss))
      })), ks.j.subscribe("appManagerUpdated|openInGameMenuName", (ss => {
        ts.inGameMenuChanged(ss)
      })), Es.gameBridge.subscribe("chestToggled", (ss => {
        ts.chestToggled(ss)
      })), Es.gameBridge.subscribe("localPlayerAliveSet", (ss => {
        ss || ts.signal("death")
      })), ts
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);