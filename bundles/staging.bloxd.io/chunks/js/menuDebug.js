export const id = 59;
export const ids = [59];
export const modules = {
  7636: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      startMenuDebug: () => Kw
    });
    var Fw = Uw(25),
      Dw = Uw(2629),
      uw = Uw(1691),
      jw = Uw(1409),
      pw = Uw(1392),
      ow = Uw(7642);

    function Lw(ww, Pw) {
      try {
        return ww()
      } catch {
        return Pw
      }
    }

    function Kw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const Pw = ww.document,
        Uw = (0, ow.e)({
          log: ww => {
            (0, uw.i)("menu", ww)
          },
          now: () => ww.performance.now(),
          page: () => ({
            locked: null !== Pw.pointerLockElement,
            hidden: "hidden" === Pw.visibilityState,
            focused: Pw.hasFocus()
          }),
          chestOpen: () => Lw((() => null !== Dw.gameBridge.latest("inventory").chest), !1),
          alive: () => Lw((() => Dw.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => (0, ow.f)(pw.b.stack()),
          inGameMenu: () => (0, jw.n)(pw.b.stack()),
          defer: ww => {
            queueMicrotask(ww)
          }
        });
      return ww.addEventListener("keydown", (ww => {
        const Pw = ww.repeat ? null : (0, ow.i)(ww);
        null !== Pw && Uw.signal(Pw)
      }), {
        capture: !0,
        passive: !0
      }), ww.addEventListener("pointerdown", (() => {
        Uw.signal(null === Pw.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), ww.addEventListener("blur", (() => {
        Uw.signal("blur")
      })), Pw.addEventListener("pointerlockchange", (() => {
        null === Pw.pointerLockElement && Uw.signal("lockLost")
      })), Pw.addEventListener("fullscreenchange", (() => {
        null === Pw.fullscreenElement && Uw.signal("fullscreenExit")
      })), Pw.addEventListener("visibilitychange", (() => {
        "hidden" === Pw.visibilityState && Uw.signal("hidden")
      })), Fw.l.subscribe("appManagerUpdated|menuStack", (ww => {
        Uw.everythingMenuChanged((0, ow.f)(ww)), Uw.inGameMenuChanged((0, jw.n)(ww))
      })), Dw.gameBridge.subscribe("chestToggled", (ww => {
        Uw.chestToggled(ww)
      })), Dw.gameBridge.subscribe("localPlayerAliveSet", (ww => {
        ww || Uw.signal("death")
      })), Uw
    }
  },
  7642: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ew,
      f: () => Lw,
      i: () => Qw
    });
    var Fw = Uw(2368),
      Dw = Uw(1409);
    const uw = 300,
      jw = 2e3,
      pw = 500,
      ow = 40;

    function Lw(ww) {
      const Pw = ww.findLast((ww => "dialog" !== ww.kind));
      return void 0 === Pw ? null : (0, Dw.l)(Pw)
    }

    function Kw(ww) {
      const Pw = (null !== ww && void 0 !== ww ? ww : "").trim().replace(/[\s=,:]+/g, ".").slice(0, ow);
      return "" === Pw ? "-" : Pw
    }

    function tw(ww) {
      return ww ? "1" : "0"
    }

    function ew(ww) {
      const Pw = new Map;
      let Uw = 0,
        Fw = ww.everythingMenu(),
        Dw = ww.inGameMenu(),
        ow = "inventory" === Dw && ww.chestOpen(),
        Lw = null,
        ew = !1;
      const Qw = Fw => {
        ww.defer((() => {
          (Pw => {
            if (!ew) {
              if (Uw === uw) return ew = !0, void ww.log(`menu line cap reached: ${uw} lines logged this page load`);
              Uw++, ww.log(Pw)
            }
          })(`${Fw} ${function(ww,Pw){const Uw=[...ww].filter((ww=>{let[,Uw]=ww;return Pw-Uw<=jw})).sort(((ww,Pw)=>Pw[1]-ww[1])).map((ww=>{let[Uw,Fw]=ww;return`
            $ {
              Uw
            }: $ {
              Math.max(0, Math.round(Pw - Fw))
            }
            `}));return Uw.length>0?`
            recent = $ {
              Uw.join(",")
            }
            `:"via=programmatic"}(Pw,ww.now())} ${(()=>{const Pw=ww.page();return`locked=${tw(Pw.locked)} hidden=${tw(Pw.hidden)} focus=${tw(Pw.focused)}`})()}`)
        }))
      };
      return {
        signal: Uw => {
          Pw.set(Uw, ww.now())
        },
        everythingMenuChanged: ww => {
          const Pw = Fw;
          Fw = ww, null === Pw && null !== ww ? Qw(`menu open name=${Kw(ww)}`) : null !== Pw && null === ww && Qw(`menu close name=${Kw(Pw)}`)
        },
        inGameMenuChanged: Pw => {
          const Uw = Dw;
          if (Dw = Pw, "inventory" === Pw) return void(ow = ww.chestOpen() || null !== Lw && ww.now() - Lw <= pw);
          const Fw = "inventory" === Uw && (ow || ww.chestOpen());
          ow = !1, Fw && Qw(`chest close to=${Kw(Pw)} menu=${Kw(ww.everythingMenu())} alive=${tw(ww.alive())}`)
        },
        chestToggled: Uw => {
          if (!Uw) return void Pw.set("serverClose", ww.now());
          Lw = ww.now();
          Qw(`chest open again=${tw("inventory"===Dw)}`)
        }
      }
    }

    function Qw(ww) {
      return "Escape" === ww.key ? "escape" : (0, Fw.e)(ww.target) ? null : "Tab" === ww.key ? "tab" : "key"
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);