export const id = 129;
export const ids = [129];
export const modules = {
  44017: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Qk,
      e: () => wk
    });
    var rk = jk(29);
    let Yk = !1;

    function Qk() {
      return Yk
    }

    function wk(kk) {
      Yk !== kk && (Yk = kk, rk.l.EA("replayViewer|videoExportChanged"))
    }
  },
  39320: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Tk,
      d: () => Qk,
      e: () => Yk
    });
    let rk = "/";

    function Yk(kk) {
      rk = kk
    }

    function Qk() {
      return rk
    }
    let wk = !1;
    async function Tk(kk, Rk) {
      if (!wk) {
        wk = !0;
        try {
          const [{
            reloadBloxd: rk
          }, {
            NotificationProvider: Yk
          }] = await Promise.all([Promise.resolve().then((() => jk(2375))), Promise.resolve().then((() => jk(1828)))]);
          if (!kk || !0 === await Yk.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void rk(Rk)
        } catch (rk) {
          console.error("Leaving the replay failed", rk)
        }
        wk = !1
      }
    }
  },
  41976: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Ck,
      h: () => Uk,
      i: () => Ek,
      k: () => Ak
    });
    var rk = jk(472),
      Yk = jk(1158),
      Qk = jk(1247),
      wk = jk(39);
    const Tk = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      ck = "playSessionGameNameWithVariation",
      yk = "wasMatchmakePlayer";

    function Uk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.m;
      (0, Qk.f)(kk, Tk)
    }

    function Ak() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.m).setItem(yk, !0)
    }

    function Ck() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.m;
      return (0, Qk.b)(kk, Tk)
    }

    function Ek(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wk.m;
      const jk = (0, Qk.b)(Rk, Tk),
        Uk = function(kk) {
          const Rk = kk.getItem(ck);
          return "string" !== typeof Rk ? null : Rk
        }(Rk),
        Ak = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.m).getItem(yk)
        }(Rk);
      let Ck;
      return Ck = null !== jk && null !== Uk && (0, Qk.c)(Rk, Tk) && function(kk, Rk, jk) {
          const Yk = (0, rk.Tb)(kk),
            Qk = (0, rk.Tb)(Rk),
            wk = (0, rk.Qb)(kk),
            Tk = (0, rk.Qb)(Rk);
          return !(Yk !== Qk || !jk) || Yk === Qk && wk === Tk
        }(Uk, kk, Ak) ? jk : (0, Yk.f)(), (0, Qk.h)(Rk, Tk, Ck), Rk.setItem(ck, kk),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.m).removeItem(yk)
        }(Rk), Ck
    }
  },
  44088: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Ck,
      g: () => Tk,
      h: () => Uk,
      k: () => wk,
      o: () => ck,
      q: () => Ak
    });
    var rk = jk(5832);
    let Yk = null,
      Qk = null;

    function wk(kk, Rk) {
      return Yk = kk, Qk = null, ck(Rk), () => {
        Yk === kk && (Yk = null, Qk = null)
      }
    }

    function Tk() {
      return null === Qk ? null : {
        ...Qk
      }
    }

    function ck(kk) {
      var Rk;
      null !== (Rk = Yk) && void 0 !== Rk && Rk(kk) && (Qk = {
        ...kk
      })
    }
    const yk = 1;

    function Uk() {
      return function(kk, Rk) {
        return null === kk ? Rk : null === Rk ? kk : Math.min(kk, Rk)
      }("undefined" === typeof location ? null : function(kk) {
        const Rk = new URLSearchParams(kk).get("renderDistanceMax");
        if (null === Rk || !/^\d{1,2}$/.test(Rk)) return null;
        const jk = Number(Rk);
        return jk >= 1 && jk <= 64 ? jk : null
      }(location.search), (0, rk.n)() ? yk : null)
    }

    function Ak(kk, Rk) {
      return null === Rk ? kk : {
        horizontal: Math.min(kk.horizontal, Rk),
        vertical: kk.vertical
      }
    }

    function Ck(kk, Rk) {
      return null === Rk ? kk : Ak(null !== kk && void 0 !== kk ? kk : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, Rk)
    }
  },
  7809: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => ck,
      f: () => Qk,
      j: () => Tk
    });
    var rk = jk(4281),
      Yk = jk(7813);

    function Qk(kk) {
      let {
        action: Rk,
        flags: jk
      } = kk;
      return "mid-fire" === Rk && 0 !== (jk & rk.d.AltLeftClick)
    }
    const wk = new Set;

    function Tk(kk) {
      return wk.add(kk), () => {
        wk.delete(kk)
      }
    }

    function ck(kk) {
      const Rk = Yk.b[255 & kk];
      if (void 0 === Rk) return;
      const jk = kk >>> 8 & 255,
        Qk = {
          action: Rk,
          down: 0 !== (jk & rk.d.Down),
          flags: jk,
          press: kk >>> 16
        };
      for (const rk of wk) rk(Qk)
    }
  },
  44104: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Yk,
      g: () => Qk
    });
    let rk = null;

    function Yk(kk, Rk) {
      rk = {
        conn: kk,
        reason: Rk
      }
    }

    function Qk(kk) {
      var Rk;
      const jk = (null === (Rk = rk) || void 0 === Rk ? void 0 : Rk.conn) === kk ? rk.reason : null;
      return rk = null, jk
    }
  },
  41528: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Uk,
      e: () => ck,
      h: () => Tk,
      k: () => yk
    });
    var rk = jk(2617);
    let Yk = null,
      Qk = 0;
    const wk = new Set;

    function Tk() {
      return Yk
    }

    function ck() {
      return Qk
    }

    function yk(kk) {
      Yk = kk, Qk++, (0, rk.d)();
      for (const Rk of wk) Rk()
    }

    function Uk(kk) {
      wk.add(kk)
    }
  },
  44186: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Qk,
      e: () => Yk
    });
    let rk = {
      fire: () => {},
      close: () => {}
    };

    function Yk(kk) {
      rk = kk
    }

    function Qk() {
      return rk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);