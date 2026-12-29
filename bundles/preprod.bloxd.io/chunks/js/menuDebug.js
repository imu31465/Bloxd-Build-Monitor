export const id = 58;
export const ids = [58];
export const modules = {
  8385: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      startMenuDebug: () => Yk
    });
    var Xk = Ck(26),
      Sk = Ck(2756),
      Tk = Ck(2417),
      wk = Ck(1386),
      ik = Ck(1369),
      Gk = Ck(8391);

    function Vk(kk, ek) {
      try {
        return kk()
      } catch {
        return ek
      }
    }

    function Yk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const ek = kk.document,
        Ck = (0, Gk.d)({
          log: kk => {
            (0, Tk.i)("menu", kk)
          },
          now: () => kk.performance.now(),
          page: () => ({
            locked: null !== ek.pointerLockElement,
            hidden: "hidden" === ek.visibilityState,
            focused: ek.hasFocus()
          }),
          chestOpen: () => Vk((() => null !== Sk.gameBridge.latest("inventory").chest), !1),
          alive: () => Vk((() => Sk.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => (0, Gk.g)(ik.g.stack()),
          inGameMenu: () => (0, wk.x)(ik.g.stack()),
          defer: kk => {
            queueMicrotask(kk)
          }
        });
      return kk.addEventListener("keydown", (kk => {
        const ek = kk.repeat ? null : (0, Gk.k)(kk);
        null !== ek && Ck.signal(ek)
      }), {
        capture: !0,
        passive: !0
      }), kk.addEventListener("pointerdown", (() => {
        Ck.signal(null === ek.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), kk.addEventListener("blur", (() => {
        Ck.signal("blur")
      })), ek.addEventListener("pointerlockchange", (() => {
        null === ek.pointerLockElement && Ck.signal("lockLost")
      })), ek.addEventListener("fullscreenchange", (() => {
        null === ek.fullscreenElement && Ck.signal("fullscreenExit")
      })), ek.addEventListener("visibilitychange", (() => {
        "hidden" === ek.visibilityState && Ck.signal("hidden")
      })), Xk.k.subscribe("appManagerUpdated|menuStack", (kk => {
        Ck.everythingMenuChanged((0, Gk.g)(kk)), Ck.inGameMenuChanged((0, wk.x)(kk))
      })), Sk.gameBridge.subscribe("chestToggled", (kk => {
        Ck.chestToggled(kk)
      })), Sk.gameBridge.subscribe("localPlayerAliveSet", (kk => {
        kk || Ck.signal("death")
      })), Ck
    }
  },
  8391: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => uk,
      g: () => Vk,
      k: () => Kk
    });
    var Xk = Ck(7623),
      Sk = Ck(1386);
    const Tk = 300,
      wk = 2e3,
      ik = 500,
      Gk = 40;

    function Vk(kk) {
      const ek = kk.findLast((kk => "dialog" !== kk.kind));
      return void 0 === ek ? null : (0, Sk.u)(ek)
    }

    function Yk(kk) {
      const ek = (null !== kk && void 0 !== kk ? kk : "").trim().replace(/[\s=,:]+/g, ".").slice(0, Gk);
      return "" === ek ? "-" : ek
    }

    function dk(kk) {
      return kk ? "1" : "0"
    }

    function uk(kk) {
      const ek = new Map;
      let Ck = 0,
        Xk = kk.everythingMenu(),
        Sk = kk.inGameMenu(),
        Gk = "inventory" === Sk && kk.chestOpen(),
        Vk = null,
        uk = !1;
      const Kk = Xk => {
        kk.defer((() => {
          (ek => {
            if (!uk) {
              if (Ck === Tk) return uk = !0, void kk.log(`menu line cap reached: ${Tk} lines logged this page load`);
              Ck++, kk.log(ek)
            }
          })(`${Xk} ${function(kk,ek){const Ck=[...kk].filter((kk=>{let[,Ck]=kk;return ek-Ck<=wk})).sort(((kk,ek)=>ek[1]-kk[1])).map((kk=>{let[Ck,Xk]=kk;return`
            $ {
              Ck
            }: $ {
              Math.max(0, Math.round(ek - Xk))
            }
            `}));return Ck.length>0?`
            recent = $ {
              Ck.join(",")
            }
            `:"via=programmatic"}(ek,kk.now())} ${(()=>{const ek=kk.page();return`locked=${dk(ek.locked)} hidden=${dk(ek.hidden)} focus=${dk(ek.focused)}`})()}`)
        }))
      };
      return {
        signal: Ck => {
          ek.set(Ck, kk.now())
        },
        everythingMenuChanged: kk => {
          const ek = Xk;
          Xk = kk, null === ek && null !== kk ? Kk(`menu open name=${Yk(kk)}`) : null !== ek && null === kk && Kk(`menu close name=${Yk(ek)}`)
        },
        inGameMenuChanged: ek => {
          const Ck = Sk;
          if (Sk = ek, "inventory" === ek) return void(Gk = kk.chestOpen() || null !== Vk && kk.now() - Vk <= ik);
          const Xk = "inventory" === Ck && (Gk || kk.chestOpen());
          Gk = !1, Xk && Kk(`chest close to=${Yk(ek)} menu=${Yk(kk.everythingMenu())} alive=${dk(kk.alive())}`)
        },
        chestToggled: Ck => {
          if (!Ck) return void ek.set("serverClose", kk.now());
          Vk = kk.now();
          Kk(`chest open again=${dk("inventory"===Sk)}`)
        }
      }
    }

    function Kk(kk) {
      return "Escape" === kk.key ? "escape" : (0, Xk.f)(kk.target) ? null : "Tab" === kk.key ? "tab" : "key"
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);