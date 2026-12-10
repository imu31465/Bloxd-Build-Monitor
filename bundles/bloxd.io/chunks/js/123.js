export const id = 123;
export const ids = [123];
export const modules = {
  42026: (ff, tf, If) => {
    If.d(tf, {
      d: () => Lf,
      h: () => nf
    });
    var bf = If(28);
    let ef = !1;

    function Lf() {
      return ef
    }

    function nf(ff) {
      ef !== ff && (ef = ff, bf.f.Os("replayViewer|videoExportChanged"))
    }
  },
  37548: (ff, tf, If) => {
    If.d(tf, {
      e: () => Ef,
      i: () => Lf,
      m: () => ef
    });
    let bf = "/";

    function ef(ff) {
      bf = ff
    }

    function Lf() {
      return bf
    }
    let nf = !1;
    async function Ef(ff, tf) {
      if (!nf) {
        nf = !0;
        try {
          const [{
            reloadBloxd: bf
          }, {
            NotificationProvider: ef
          }] = await Promise.all([Promise.resolve().then((() => If(2142))), Promise.resolve().then((() => If(1641)))]);
          if (!ff || !0 === await ef.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void bf(tf)
        } catch (bf) {
          console.error("Leaving the replay failed", bf)
        }
        nf = !1
      }
    }
  },
  40265: (ff, tf, If) => {
    If.d(tf, {
      b: () => zf,
      c: () => sf,
      d: () => uf,
      h: () => Df
    });
    var bf = If(452),
      ef = If(1119),
      Lf = If(1200),
      nf = If(36);
    const Ef = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      af = "playSessionGameNameWithVariation",
      df = "wasMatchmakePlayer";

    function sf() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nf.m;
      (0, Lf.g)(ff, Ef)
    }

    function Df() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nf.m).setItem(df, !0)
    }

    function zf() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nf.m;
      return (0, Lf.e)(ff, Ef)
    }

    function uf(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nf.m;
      const If = (0, Lf.e)(tf, Ef),
        sf = function(ff) {
          const tf = ff.getItem(af);
          return "string" !== typeof tf ? null : tf
        }(tf),
        Df = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nf.m).getItem(df)
        }(tf);
      let zf;
      return zf = null !== If && null !== sf && (0, Lf.f)(tf, Ef) && function(ff, tf, If) {
          const ef = (0, bf.Tb)(ff),
            Lf = (0, bf.Tb)(tf),
            nf = (0, bf.Pb)(ff),
            Ef = (0, bf.Pb)(tf);
          return !(ef !== Lf || !If) || ef === Lf && nf === Ef
        }(sf, ff, Df) ? If : (0, ef.h)(), (0, Lf.k)(tf, Ef, zf), tf.setItem(af, ff),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nf.m).removeItem(df)
        }(tf), zf
    }
  },
  42091: (ff, tf, If) => {
    If.d(tf, {
      d: () => sf,
      h: () => nf,
      l: () => af,
      n: () => Lf,
      r: () => Ef,
      v: () => df
    });
    let bf = null,
      ef = null;

    function Lf(ff, tf) {
      return bf = ff, ef = null, Ef(tf), () => {
        bf === ff && (bf = null, ef = null)
      }
    }

    function nf() {
      return null === ef ? null : {
        ...ef
      }
    }

    function Ef(ff) {
      var tf;
      null !== (tf = bf) && void 0 !== tf && tf(ff) && (ef = {
        ...ff
      })
    }

    function af() {
      return "undefined" === typeof location ? null : function(ff) {
        const tf = new URLSearchParams(ff).get("renderDistanceMax");
        if (null === tf || !/^\d{1,2}$/.test(tf)) return null;
        const If = Number(tf);
        return If >= 1 && If <= 64 ? If : null
      }(location.search)
    }

    function df(ff, tf) {
      return null === tf ? ff : {
        horizontal: Math.min(ff.horizontal, tf),
        vertical: ff.vertical
      }
    }

    function sf(ff, tf) {
      return null === tf ? ff : df(null !== ff && void 0 !== ff ? ff : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, tf)
    }
  },
  6968: (ff, tf, If) => {
    If.d(tf, {
      b: () => af,
      c: () => Lf,
      e: () => Ef
    });
    var bf = If(3924),
      ef = If(6972);

    function Lf(ff) {
      let {
        action: tf,
        flags: If
      } = ff;
      return "mid-fire" === tf && 0 !== (If & bf.d.AltLeftClick)
    }
    const nf = new Set;

    function Ef(ff) {
      return nf.add(ff), () => {
        nf.delete(ff)
      }
    }

    function af(ff) {
      const tf = ef.b[255 & ff];
      if (void 0 === tf) return;
      const If = ff >>> 8 & 255,
        Lf = {
          action: tf,
          down: 0 !== (If & bf.d.Down),
          flags: If,
          press: ff >>> 16
        };
      for (const bf of nf) bf(Lf)
    }
  },
  42106: (ff, tf, If) => {
    If.d(tf, {
      d: () => ef,
      h: () => Lf
    });
    let bf = null;

    function ef(ff, tf) {
      bf = {
        conn: ff,
        reason: tf
      }
    }

    function Lf(ff) {
      var tf;
      const If = (null === (tf = bf) || void 0 === tf ? void 0 : tf.conn) === ff ? bf.reason : null;
      return bf = null, If
    }
  },
  39699: (ff, tf, If) => {
    If.d(tf, {
      b: () => sf,
      e: () => af,
      g: () => Ef,
      h: () => df
    });
    var bf = If(2426);
    let ef = null,
      Lf = 0;
    const nf = new Set;

    function Ef() {
      return ef
    }

    function af() {
      return Lf
    }

    function df(ff) {
      ef = ff, Lf++, (0, bf.c)();
      for (const tf of nf) tf()
    }

    function sf(ff) {
      nf.add(ff)
    }
  },
  42175: (ff, tf, If) => {
    If.d(tf, {
      d: () => Lf,
      h: () => ef
    });
    let bf = {
      fire: () => {},
      close: () => {}
    };

    function ef(ff) {
      bf = ff
    }

    function Lf() {
      return bf
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);