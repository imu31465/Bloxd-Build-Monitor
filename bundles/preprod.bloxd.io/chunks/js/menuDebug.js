export const id = 53;
export const ids = [53];
export const modules = {
  6487: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      startMenuDebug: () => Os
    });
    var fs = xs(19),
      Bs = xs(16),
      Gs = xs(2367),
      Ys = xs(4348),
      Xs = xs(447),
      rs = xs(2106);
    const Es = 300,
      qs = 2e3,
      Ns = 500,
      Ks = 40;

    function ws(ss) {
      var ds;
      return null === ss ? null : "number" === typeof ss ? null !== (ds = Xs.u[ss]) && void 0 !== ds ? ds : String(ss) : ss
    }

    function Ls(ss) {
      const ds = (null !== ss && void 0 !== ss ? ss : "").trim().replace(/[\s=,:]+/g, ".").slice(0, Ks);
      return "" === ds ? "-" : ds
    }

    function Vs(ss) {
      return ss ? "1" : "0"
    }

    function Fs(ss) {
      const ds = new Map;
      let xs = 0,
        fs = ss.everythingMenu(),
        Bs = ss.inGameMenu(),
        Gs = "inventory" === Bs && ss.chestOpen(),
        Ys = null,
        Xs = !1;
      const rs = fs => {
        ss.defer((() => {
          (ds => {
            if (!Xs) {
              if (xs === Es) return Xs = !0, void ss.log(`menu line cap reached: ${Es} lines logged this page load`);
              xs++, ss.log(ds)
            }
          })(`${fs} ${function(ss,ds){const xs=[...ss].filter((ss=>{let[,xs]=ss;return ds-xs<=qs})).sort(((ss,ds)=>ds[1]-ss[1])).map((ss=>{let[xs,fs]=ss;return`
            $ {
              xs
            }: $ {
              Math.max(0, Math.round(ds - fs))
            }
            `}));return xs.length>0?`
            recent = $ {
              xs.join(",")
            }
            `:"via=programmatic"}(ds,ss.now())} ${(()=>{const ds=ss.page();return`locked=${Vs(ds.locked)} hidden=${Vs(ds.hidden)} focus=${Vs(ds.focused)}`})()}`)
        }))
      };
      return {
        signal: xs => {
          ds.set(xs, ss.now())
        },
        everythingMenuChanged: ss => {
          const ds = fs;
          fs = ss, null === ds && null !== ss ? rs(`menu open name=${Ls(ss)}`) : null !== ds && null === ss && rs(`menu close name=${Ls(ds)}`)
        },
        inGameMenuChanged: ds => {
          const xs = Bs;
          if (Bs = ds, "inventory" === ds) return void(Gs = ss.chestOpen() || null !== Ys && ss.now() - Ys <= Ns);
          const fs = "inventory" === xs && (Gs || ss.chestOpen());
          Gs = !1, fs && rs(`chest close to=${Ls(ds)} menu=${Ls(ss.everythingMenu())} alive=${Vs(ss.alive())}`)
        },
        chestToggled: xs => {
          if (!xs) return void ds.set("serverClose", ss.now());
          Ys = ss.now();
          rs(`chest open again=${Vs("inventory"===Bs)}`)
        }
      }
    }

    function is(ss, ds) {
      try {
        return ss()
      } catch {
        return ds
      }
    }

    function Os() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const ds = ss.document,
        xs = Fs({
          log: ss => {
            (0, Ys.k)("menu", ss)
          },
          now: () => ss.performance.now(),
          page: () => ({
            locked: null !== ds.pointerLockElement,
            hidden: "hidden" === ds.visibilityState,
            focused: ds.hasFocus()
          }),
          chestOpen: () => is((() => null !== Gs.gameBridge.latest("inventory").chest), !1),
          alive: () => is((() => Gs.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => ws(Bs.c.get("openEverythingMenuName")),
          inGameMenu: () => Bs.c.get("openInGameMenuName"),
          defer: ss => {
            queueMicrotask(ss)
          }
        });
      return ss.addEventListener("keydown", (ss => {
        const ds = ss.repeat ? null : "Escape" === (fs = ss).key ? "escape" : (0, rs.c)(fs.target) ? null : "Tab" === fs.key ? "tab" : "key";
        var fs;
        null !== ds && xs.signal(ds)
      }), {
        capture: !0,
        passive: !0
      }), ss.addEventListener("pointerdown", (() => {
        xs.signal(null === ds.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), ss.addEventListener("blur", (() => {
        xs.signal("blur")
      })), ds.addEventListener("pointerlockchange", (() => {
        null === ds.pointerLockElement && xs.signal("lockLost")
      })), ds.addEventListener("fullscreenchange", (() => {
        null === ds.fullscreenElement && xs.signal("fullscreenExit")
      })), ds.addEventListener("visibilitychange", (() => {
        "hidden" === ds.visibilityState && xs.signal("hidden")
      })), fs.k.subscribe("appManagerUpdated|openEverythingMenuName", (ss => {
        xs.everythingMenuChanged(ws(ss))
      })), fs.k.subscribe("appManagerUpdated|openInGameMenuName", (ss => {
        xs.inGameMenuChanged(ss)
      })), Gs.gameBridge.subscribe("chestToggled", (ss => {
        xs.chestToggled(ss)
      })), Gs.gameBridge.subscribe("localPlayerAliveSet", (ss => {
        ss || xs.signal("death")
      })), xs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);