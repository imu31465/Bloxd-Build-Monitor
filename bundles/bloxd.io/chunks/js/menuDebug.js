export const id = 54;
export const ids = [54];
export const modules = {
  6858: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      startMenuDebug: () => Uf
    });
    var bf = If(28),
      ef = If(22),
      Lf = If(2412),
      nf = If(2847),
      Ef = If(440),
      af = If(2149);
    const df = 300,
      sf = 2e3,
      Df = 500,
      zf = 40;

    function uf(ff) {
      var tf;
      return null === ff ? null : "number" === typeof ff ? null !== (tf = Ef.r[ff]) && void 0 !== tf ? tf : String(ff) : ff
    }

    function Xf(ff) {
      const tf = (null !== ff && void 0 !== ff ? ff : "").trim().replace(/[\s=,:]+/g, ".").slice(0, zf);
      return "" === tf ? "-" : tf
    }

    function of(ff) {
      return ff ? "1" : "0"
    }

    function Cf(ff) {
      const tf = new Map;
      let If = 0,
        bf = ff.everythingMenu(),
        ef = ff.inGameMenu(),
        Lf = "inventory" === ef && ff.chestOpen(),
        nf = null,
        Ef = !1;
      const af = bf => {
        ff.defer((() => {
          (tf => {
            if (!Ef) {
              if (If === df) return Ef = !0, void ff.log(`menu line cap reached: ${df} lines logged this page load`);
              If++, ff.log(tf)
            }
          })(`${bf} ${function(ff,tf){const If=[...ff].filter((ff=>{let[,If]=ff;return tf-If<=sf})).sort(((ff,tf)=>tf[1]-ff[1])).map((ff=>{let[If,bf]=ff;return`
            $ {
              If
            }: $ {
              Math.max(0, Math.round(tf - bf))
            }
            `}));return If.length>0?`
            recent = $ {
              If.join(",")
            }
            `:"via=programmatic"}(tf,ff.now())} ${(()=>{const tf=ff.page();return`locked=${of(tf.locked)} hidden=${of(tf.hidden)} focus=${of(tf.focused)}`})()}`)
        }))
      };
      return {
        signal: If => {
          tf.set(If, ff.now())
        },
        everythingMenuChanged: ff => {
          const tf = bf;
          bf = ff, null === tf && null !== ff ? af(`menu open name=${Xf(ff)}`) : null !== tf && null === ff && af(`menu close name=${Xf(tf)}`)
        },
        inGameMenuChanged: tf => {
          const If = ef;
          if (ef = tf, "inventory" === tf) return void(Lf = ff.chestOpen() || null !== nf && ff.now() - nf <= Df);
          const bf = "inventory" === If && (Lf || ff.chestOpen());
          Lf = !1, bf && af(`chest close to=${Xf(tf)} menu=${Xf(ff.everythingMenu())} alive=${of(ff.alive())}`)
        },
        chestToggled: If => {
          if (!If) return void tf.set("serverClose", ff.now());
          nf = ff.now();
          af(`chest open again=${of("inventory"===ef)}`)
        }
      }
    }

    function wf(ff, tf) {
      try {
        return ff()
      } catch {
        return tf
      }
    }

    function Uf() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const tf = ff.document,
        If = Cf({
          log: ff => {
            (0, nf.i)("menu", ff)
          },
          now: () => ff.performance.now(),
          page: () => ({
            locked: null !== tf.pointerLockElement,
            hidden: "hidden" === tf.visibilityState,
            focused: tf.hasFocus()
          }),
          chestOpen: () => wf((() => null !== Lf.gameBridge.latest("inventory").chest), !1),
          alive: () => wf((() => Lf.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => uf(ef.c.get("openEverythingMenuName")),
          inGameMenu: () => ef.c.get("openInGameMenuName"),
          defer: ff => {
            queueMicrotask(ff)
          }
        });
      return ff.addEventListener("keydown", (ff => {
        const tf = ff.repeat ? null : "Escape" === (bf = ff).key ? "escape" : (0, af.e)(bf.target) ? null : "Tab" === bf.key ? "tab" : "key";
        var bf;
        null !== tf && If.signal(tf)
      }), {
        capture: !0,
        passive: !0
      }), ff.addEventListener("pointerdown", (() => {
        If.signal(null === tf.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), ff.addEventListener("blur", (() => {
        If.signal("blur")
      })), tf.addEventListener("pointerlockchange", (() => {
        null === tf.pointerLockElement && If.signal("lockLost")
      })), tf.addEventListener("fullscreenchange", (() => {
        null === tf.fullscreenElement && If.signal("fullscreenExit")
      })), tf.addEventListener("visibilitychange", (() => {
        "hidden" === tf.visibilityState && If.signal("hidden")
      })), bf.f.subscribe("appManagerUpdated|openEverythingMenuName", (ff => {
        If.everythingMenuChanged(uf(ff))
      })), bf.f.subscribe("appManagerUpdated|openInGameMenuName", (ff => {
        If.inGameMenuChanged(ff)
      })), Lf.gameBridge.subscribe("chestToggled", (ff => {
        If.chestToggled(ff)
      })), Lf.gameBridge.subscribe("localPlayerAliveSet", (ff => {
        ff || If.signal("death")
      })), If
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);