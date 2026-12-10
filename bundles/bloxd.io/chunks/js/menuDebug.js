export const id = 53;
export const ids = [53];
export const modules = {
  6953: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      startMenuDebug: () => ls
    });
    var us = Gs(25),
      ns = Gs(22),
      cs = Gs(2309),
      Es = Gs(2745),
      Ks = Gs(405),
      bs = Gs(2099);
    const os = 300,
      Zs = 2e3,
      Us = 500,
      Ps = 40;

    function xs(ss) {
      var ws;
      return null === ss ? null : "number" === typeof ss ? null !== (ws = Ks.u[ss]) && void 0 !== ws ? ws : String(ss) : ss
    }

    function qs(ss) {
      const ws = (null !== ss && void 0 !== ss ? ss : "").trim().replace(/[\s=,:]+/g, ".").slice(0, Ps);
      return "" === ws ? "-" : ws
    }

    function ks(ss) {
      return ss ? "1" : "0"
    }

    function Qs(ss) {
      const ws = new Map;
      let Gs = 0,
        us = ss.everythingMenu(),
        ns = ss.inGameMenu(),
        cs = "inventory" === ns && ss.chestOpen(),
        Es = null,
        Ks = !1;
      const bs = us => {
        ss.defer((() => {
          (ws => {
            if (!Ks) {
              if (Gs === os) return Ks = !0, void ss.log(`menu line cap reached: ${os} lines logged this page load`);
              Gs++, ss.log(ws)
            }
          })(`${us} ${function(ss,ws){const Gs=[...ss].filter((ss=>{let[,Gs]=ss;return ws-Gs<=Zs})).sort(((ss,ws)=>ws[1]-ss[1])).map((ss=>{let[Gs,us]=ss;return`
            $ {
              Gs
            }: $ {
              Math.max(0, Math.round(ws - us))
            }
            `}));return Gs.length>0?`
            recent = $ {
              Gs.join(",")
            }
            `:"via=programmatic"}(ws,ss.now())} ${(()=>{const ws=ss.page();return`locked=${ks(ws.locked)} hidden=${ks(ws.hidden)} focus=${ks(ws.focused)}`})()}`)
        }))
      };
      return {
        signal: Gs => {
          ws.set(Gs, ss.now())
        },
        everythingMenuChanged: ss => {
          const ws = us;
          us = ss, null === ws && null !== ss ? bs(`menu open name=${qs(ss)}`) : null !== ws && null === ss && bs(`menu close name=${qs(ws)}`)
        },
        inGameMenuChanged: ws => {
          const Gs = ns;
          if (ns = ws, "inventory" === ws) return void(cs = ss.chestOpen() || null !== Es && ss.now() - Es <= Us);
          const us = "inventory" === Gs && (cs || ss.chestOpen());
          cs = !1, us && bs(`chest close to=${qs(ws)} menu=${qs(ss.everythingMenu())} alive=${ks(ss.alive())}`)
        },
        chestToggled: Gs => {
          if (!Gs) return void ws.set("serverClose", ss.now());
          Es = ss.now();
          bs(`chest open again=${ks("inventory"===ns)}`)
        }
      }
    }

    function Ms(ss, ws) {
      try {
        return ss()
      } catch {
        return ws
      }
    }

    function ls() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const ws = ss.document,
        Gs = Qs({
          log: ss => {
            (0, Es.l)("menu", ss)
          },
          now: () => ss.performance.now(),
          page: () => ({
            locked: null !== ws.pointerLockElement,
            hidden: "hidden" === ws.visibilityState,
            focused: ws.hasFocus()
          }),
          chestOpen: () => Ms((() => null !== cs.gameBridge.latest("inventory").chest), !1),
          alive: () => Ms((() => cs.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => xs(ns.e.get("openEverythingMenuName")),
          inGameMenu: () => ns.e.get("openInGameMenuName"),
          defer: ss => {
            queueMicrotask(ss)
          }
        });
      return ss.addEventListener("keydown", (ss => {
        const ws = ss.repeat ? null : "Escape" === (us = ss).key ? "escape" : (0, bs.e)(us.target) ? null : "Tab" === us.key ? "tab" : "key";
        var us;
        null !== ws && Gs.signal(ws)
      }), {
        capture: !0,
        passive: !0
      }), ss.addEventListener("pointerdown", (() => {
        Gs.signal(null === ws.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), ss.addEventListener("blur", (() => {
        Gs.signal("blur")
      })), ws.addEventListener("pointerlockchange", (() => {
        null === ws.pointerLockElement && Gs.signal("lockLost")
      })), ws.addEventListener("fullscreenchange", (() => {
        null === ws.fullscreenElement && Gs.signal("fullscreenExit")
      })), ws.addEventListener("visibilitychange", (() => {
        "hidden" === ws.visibilityState && Gs.signal("hidden")
      })), us.j.subscribe("appManagerUpdated|openEverythingMenuName", (ss => {
        Gs.everythingMenuChanged(xs(ss))
      })), us.j.subscribe("appManagerUpdated|openInGameMenuName", (ss => {
        Gs.inGameMenuChanged(ss)
      })), cs.gameBridge.subscribe("chestToggled", (ss => {
        Gs.chestToggled(ss)
      })), cs.gameBridge.subscribe("localPlayerAliveSet", (ss => {
        ss || Gs.signal("death")
      })), Gs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);