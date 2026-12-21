export const id = 59;
export const ids = [59];
export const modules = {
  7665: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      startMenuDebug: () => Uk
    });
    var rk = jk(29),
      Yk = jk(2604),
      Qk = jk(1720),
      wk = jk(1397),
      Tk = jk(1386),
      ck = jk(7669);

    function yk(kk, Rk) {
      try {
        return kk()
      } catch {
        return Rk
      }
    }

    function Uk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const Rk = kk.document,
        jk = (0, ck.e)({
          log: kk => {
            (0, Qk.k)("menu", kk)
          },
          now: () => kk.performance.now(),
          page: () => ({
            locked: null !== Rk.pointerLockElement,
            hidden: "hidden" === Rk.visibilityState,
            focused: Rk.hasFocus()
          }),
          chestOpen: () => yk((() => null !== Yk.gameBridge.latest("inventory").chest), !1),
          alive: () => yk((() => Yk.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => (0, ck.i)(Tk.g.stack()),
          inGameMenu: () => (0, wk.o)(Tk.g.stack()),
          defer: kk => {
            queueMicrotask(kk)
          }
        });
      return kk.addEventListener("keydown", (kk => {
        const Rk = kk.repeat ? null : (0, ck.j)(kk);
        null !== Rk && jk.signal(Rk)
      }), {
        capture: !0,
        passive: !0
      }), kk.addEventListener("pointerdown", (() => {
        jk.signal(null === Rk.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), kk.addEventListener("blur", (() => {
        jk.signal("blur")
      })), Rk.addEventListener("pointerlockchange", (() => {
        null === Rk.pointerLockElement && jk.signal("lockLost")
      })), Rk.addEventListener("fullscreenchange", (() => {
        null === Rk.fullscreenElement && jk.signal("fullscreenExit")
      })), Rk.addEventListener("visibilitychange", (() => {
        "hidden" === Rk.visibilityState && jk.signal("hidden")
      })), rk.l.subscribe("appManagerUpdated|menuStack", (kk => {
        jk.everythingMenuChanged((0, ck.i)(kk)), jk.inGameMenuChanged((0, wk.o)(kk))
      })), Yk.gameBridge.subscribe("chestToggled", (kk => {
        jk.chestToggled(kk)
      })), Yk.gameBridge.subscribe("localPlayerAliveSet", (kk => {
        kk || jk.signal("death")
      })), jk
    }
  },
  7669: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Ck,
      i: () => yk,
      j: () => Ek
    });
    var rk = jk(2378),
      Yk = jk(1397);
    const Qk = 300,
      wk = 2e3,
      Tk = 500,
      ck = 40;

    function yk(kk) {
      const Rk = kk.findLast((kk => "dialog" !== kk.kind));
      return void 0 === Rk ? null : (0, Yk.n)(Rk)
    }

    function Uk(kk) {
      const Rk = (null !== kk && void 0 !== kk ? kk : "").trim().replace(/[\s=,:]+/g, ".").slice(0, ck);
      return "" === Rk ? "-" : Rk
    }

    function Ak(kk) {
      return kk ? "1" : "0"
    }

    function Ck(kk) {
      const Rk = new Map;
      let jk = 0,
        rk = kk.everythingMenu(),
        Yk = kk.inGameMenu(),
        ck = "inventory" === Yk && kk.chestOpen(),
        yk = null,
        Ck = !1;
      const Ek = rk => {
        kk.defer((() => {
          (Rk => {
            if (!Ck) {
              if (jk === Qk) return Ck = !0, void kk.log(`menu line cap reached: ${Qk} lines logged this page load`);
              jk++, kk.log(Rk)
            }
          })(`${rk} ${function(kk,Rk){const jk=[...kk].filter((kk=>{let[,jk]=kk;return Rk-jk<=wk})).sort(((kk,Rk)=>Rk[1]-kk[1])).map((kk=>{let[jk,rk]=kk;return`
            $ {
              jk
            }: $ {
              Math.max(0, Math.round(Rk - rk))
            }
            `}));return jk.length>0?`
            recent = $ {
              jk.join(",")
            }
            `:"via=programmatic"}(Rk,kk.now())} ${(()=>{const Rk=kk.page();return`locked=${Ak(Rk.locked)} hidden=${Ak(Rk.hidden)} focus=${Ak(Rk.focused)}`})()}`)
        }))
      };
      return {
        signal: jk => {
          Rk.set(jk, kk.now())
        },
        everythingMenuChanged: kk => {
          const Rk = rk;
          rk = kk, null === Rk && null !== kk ? Ek(`menu open name=${Uk(kk)}`) : null !== Rk && null === kk && Ek(`menu close name=${Uk(Rk)}`)
        },
        inGameMenuChanged: Rk => {
          const jk = Yk;
          if (Yk = Rk, "inventory" === Rk) return void(ck = kk.chestOpen() || null !== yk && kk.now() - yk <= Tk);
          const rk = "inventory" === jk && (ck || kk.chestOpen());
          ck = !1, rk && Ek(`chest close to=${Uk(Rk)} menu=${Uk(kk.everythingMenu())} alive=${Ak(kk.alive())}`)
        },
        chestToggled: jk => {
          if (!jk) return void Rk.set("serverClose", kk.now());
          yk = kk.now();
          Ek(`chest open again=${Ak("inventory"===Yk)}`)
        }
      }
    }

    function Ek(kk) {
      return "Escape" === kk.key ? "escape" : (0, rk.f)(kk.target) ? null : "Tab" === kk.key ? "tab" : "key"
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);