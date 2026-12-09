export const id = 53;
export const ids = [53];
export const modules = {
  7040: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      startMenuDebug: () => qt
    });
    var Lt = ht(26),
      Rt = ht(22),
      At = ht(2391),
      bt = ht(2792),
      Ut = ht(424),
      Gt = ht(2178);
    const et = 300,
      kt = 2e3,
      mt = 500,
      Tt = 40;

    function Ot(tt) {
      var pt;
      return null === tt ? null : "number" === typeof tt ? null !== (pt = Ut.q[tt]) && void 0 !== pt ? pt : String(tt) : tt
    }

    function rt(tt) {
      const pt = (null !== tt && void 0 !== tt ? tt : "").trim().replace(/[\s=,:]+/g, ".").slice(0, Tt);
      return "" === pt ? "-" : pt
    }

    function ft(tt) {
      return tt ? "1" : "0"
    }

    function Kt(tt) {
      const pt = new Map;
      let ht = 0,
        Lt = tt.everythingMenu(),
        Rt = tt.inGameMenu(),
        At = "inventory" === Rt && tt.chestOpen(),
        bt = null,
        Ut = !1;
      const Gt = Lt => {
        tt.defer((() => {
          (pt => {
            if (!Ut) {
              if (ht === et) return Ut = !0, void tt.log(`menu line cap reached: ${et} lines logged this page load`);
              ht++, tt.log(pt)
            }
          })(`${Lt} ${function(tt,pt){const ht=[...tt].filter((tt=>{let[,ht]=tt;return pt-ht<=kt})).sort(((tt,pt)=>pt[1]-tt[1])).map((tt=>{let[ht,Lt]=tt;return`
            $ {
              ht
            }: $ {
              Math.max(0, Math.round(pt - Lt))
            }
            `}));return ht.length>0?`
            recent = $ {
              ht.join(",")
            }
            `:"via=programmatic"}(pt,tt.now())} ${(()=>{const pt=tt.page();return`locked=${ft(pt.locked)} hidden=${ft(pt.hidden)} focus=${ft(pt.focused)}`})()}`)
        }))
      };
      return {
        signal: ht => {
          pt.set(ht, tt.now())
        },
        everythingMenuChanged: tt => {
          const pt = Lt;
          Lt = tt, null === pt && null !== tt ? Gt(`menu open name=${rt(tt)}`) : null !== pt && null === tt && Gt(`menu close name=${rt(pt)}`)
        },
        inGameMenuChanged: pt => {
          const ht = Rt;
          if (Rt = pt, "inventory" === pt) return void(At = tt.chestOpen() || null !== bt && tt.now() - bt <= mt);
          const Lt = "inventory" === ht && (At || tt.chestOpen());
          At = !1, Lt && Gt(`chest close to=${rt(pt)} menu=${rt(tt.everythingMenu())} alive=${ft(tt.alive())}`)
        },
        chestToggled: ht => {
          if (!ht) return void pt.set("serverClose", tt.now());
          bt = tt.now();
          Gt(`chest open again=${ft("inventory"===Rt)}`)
        }
      }
    }

    function it(tt, pt) {
      try {
        return tt()
      } catch {
        return pt
      }
    }

    function qt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const pt = tt.document,
        ht = Kt({
          log: tt => {
            (0, bt.j)("menu", tt)
          },
          now: () => tt.performance.now(),
          page: () => ({
            locked: null !== pt.pointerLockElement,
            hidden: "hidden" === pt.visibilityState,
            focused: pt.hasFocus()
          }),
          chestOpen: () => it((() => null !== At.gameBridge.latest("inventory").chest), !1),
          alive: () => it((() => At.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => Ot(Rt.b.get("openEverythingMenuName")),
          inGameMenu: () => Rt.b.get("openInGameMenuName"),
          defer: tt => {
            queueMicrotask(tt)
          }
        });
      return tt.addEventListener("keydown", (tt => {
        const pt = tt.repeat ? null : "Escape" === (Lt = tt).key ? "escape" : (0, Gt.d)(Lt.target) ? null : "Tab" === Lt.key ? "tab" : "key";
        var Lt;
        null !== pt && ht.signal(pt)
      }), {
        capture: !0,
        passive: !0
      }), tt.addEventListener("pointerdown", (() => {
        ht.signal(null === pt.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), tt.addEventListener("blur", (() => {
        ht.signal("blur")
      })), pt.addEventListener("pointerlockchange", (() => {
        null === pt.pointerLockElement && ht.signal("lockLost")
      })), pt.addEventListener("fullscreenchange", (() => {
        null === pt.fullscreenElement && ht.signal("fullscreenExit")
      })), pt.addEventListener("visibilitychange", (() => {
        "hidden" === pt.visibilityState && ht.signal("hidden")
      })), Lt.m.subscribe("appManagerUpdated|openEverythingMenuName", (tt => {
        ht.everythingMenuChanged(Ot(tt))
      })), Lt.m.subscribe("appManagerUpdated|openInGameMenuName", (tt => {
        ht.inGameMenuChanged(tt)
      })), At.gameBridge.subscribe("chestToggled", (tt => {
        ht.chestToggled(tt)
      })), At.gameBridge.subscribe("localPlayerAliveSet", (tt => {
        tt || ht.signal("death")
      })), ht
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);