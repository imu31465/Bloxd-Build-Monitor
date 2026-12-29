export const id = 126;
export const ids = [126];
export const modules = {
  44795: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Tk,
      f: () => wk
    });
    var Xk = Ck(26);
    let Sk = !1;

    function Tk() {
      return Sk
    }

    function wk(kk) {
      Sk !== kk && (Sk = kk, Xk.k.Xd("replayViewer|videoExportChanged"))
    }
  },
  44837: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Sk
    });
    let Xk = null;

    function Sk() {
      return Xk ??= Ck.e(78).then((() => Ck(56242))).then((kk => {
        let {
          TEXTURE_NAMES: ek
        } = kk;
        return ek
      }), (kk => {
        throw Xk = null, kk
      })), Xk
    }
  },
  11027: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => ik,
      h: () => Tk,
      k: () => Sk
    });
    let Xk = "/";

    function Sk(kk) {
      Xk = kk
    }

    function Tk() {
      return Xk
    }
    let wk = !1;
    async function ik(kk, ek) {
      if (!wk) {
        wk = !0;
        try {
          const [{
            reloadBloxd: Xk
          }, {
            NotificationProvider: Sk
          }] = await Promise.all([Promise.resolve().then((() => Ck(2501))), Promise.resolve().then((() => Ck(1874)))]);
          if (!kk || !0 === await Sk.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void Xk(ek)
        } catch (Xk) {
          console.error("Leaving the replay failed", Xk)
        }
        wk = !1
      }
    }
  },
  42911: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => uk,
      f: () => Yk,
      h: () => Kk,
      k: () => dk
    });
    var Xk = Ck(156),
      Sk = Ck(1148),
      Tk = Ck(1236),
      wk = Ck(34);
    const ik = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Gk = "playSessionGameNameWithVariation",
      Vk = "wasMatchmakePlayer";

    function Yk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.g;
      (0, Tk.f)(kk, ik)
    }

    function dk() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.g).setItem(Vk, !0)
    }

    function uk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.g;
      return (0, Tk.c)(kk, ik)
    }

    function Kk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wk.g;
      const Ck = (0, Tk.c)(ek, ik),
        Yk = function(kk) {
          const ek = kk.getItem(Gk);
          return "string" !== typeof ek ? null : ek
        }(ek),
        dk = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.g).getItem(Vk)
        }(ek);
      let uk;
      return uk = null !== Ck && null !== Yk && (0, Tk.e)(ek, ik) && function(kk, ek, Ck) {
          const Sk = (0, Xk.Kb)(kk),
            Tk = (0, Xk.Kb)(ek),
            wk = (0, Xk.Db)(kk),
            ik = (0, Xk.Db)(ek);
          return !(Sk !== Tk || !Ck) || Sk === Tk && wk === ik
        }(Yk, kk, dk) ? Ck : (0, Sk.c)(), (0, Tk.i)(ek, ik, uk), ek.setItem(Gk, kk),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.g).removeItem(Vk)
        }(ek), uk
    }
  },
  44899: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => uk,
      g: () => ik,
      j: () => Yk,
      l: () => wk,
      o: () => Gk,
      r: () => dk
    });
    var Xk = Ck(6506);
    let Sk = null,
      Tk = null;

    function wk(kk, ek) {
      return Sk = kk, Tk = null, Gk(ek), () => {
        Sk === kk && (Sk = null, Tk = null)
      }
    }

    function ik() {
      return null === Tk ? null : {
        ...Tk
      }
    }

    function Gk(kk) {
      var ek;
      null !== (ek = Sk) && void 0 !== ek && ek(kk) && (Tk = {
        ...kk
      })
    }
    const Vk = 1;

    function Yk() {
      return function(kk, ek) {
        return null === kk ? ek : null === ek ? kk : Math.min(kk, ek)
      }("undefined" === typeof location ? null : function(kk) {
        const ek = new URLSearchParams(kk).get("renderDistanceMax");
        if (null === ek || !/^\d{1,2}$/.test(ek)) return null;
        const Ck = Number(ek);
        return Ck >= 1 && Ck <= 64 ? Ck : null
      }(location.search), (0, Xk.h)() ? Vk : null)
    }

    function dk(kk, ek) {
      return null === ek ? kk : {
        horizontal: Math.min(kk.horizontal, ek),
        vertical: kk.vertical
      }
    }

    function uk(kk, ek) {
      return null === ek ? kk : dk(null !== kk && void 0 !== kk ? kk : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, ek)
    }
  },
  8620: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Gk,
      f: () => Tk,
      g: () => ik
    });
    var Xk = Ck(4728),
      Sk = Ck(8623);

    function Tk(kk) {
      let {
        action: ek,
        flags: Ck
      } = kk;
      return "mid-fire" === ek && 0 !== (Ck & Xk.b.AltLeftClick)
    }
    const wk = new Set;

    function ik(kk) {
      return wk.add(kk), () => {
        wk.delete(kk)
      }
    }

    function Gk(kk) {
      const ek = Sk.e[255 & kk];
      if (void 0 === ek) return;
      const Ck = kk >>> 8 & 255,
        Tk = {
          action: ek,
          down: 0 !== (Ck & Xk.b.Down),
          flags: Ck,
          press: kk >>> 16
        };
      for (const Xk of wk) Xk(Tk)
    }
  },
  44922: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Sk,
      h: () => Tk
    });
    let Xk = null;

    function Sk(kk, ek) {
      Xk = {
        conn: kk,
        reason: ek
      }
    }

    function Tk(kk) {
      var ek;
      const Ck = (null === (ek = Xk) || void 0 === ek ? void 0 : ek.conn) === kk ? Xk.reason : null;
      return Xk = null, Ck
    }
  },
  42402: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Yk,
      e: () => Gk,
      f: () => ik,
      i: () => Vk
    });
    var Xk = Ck(2770);
    let Sk = null,
      Tk = 0;
    const wk = new Set;

    function ik() {
      return Sk
    }

    function Gk() {
      return Tk
    }

    function Vk(kk) {
      Sk = kk, Tk++, (0, Xk.c)();
      for (const ek of wk) ek()
    }

    function Yk(kk) {
      wk.add(kk)
    }
  },
  45047: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Tk,
      d: () => Sk
    });
    let Xk = {
      fire: () => {},
      close: () => {}
    };

    function Sk(kk) {
      Xk = kk
    }

    function Tk() {
      return Xk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);