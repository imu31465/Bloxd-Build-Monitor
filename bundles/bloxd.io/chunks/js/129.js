export const id = 129;
export const ids = [129];
export const modules = {
  43805: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw,
      g: () => jw
    });
    var Fw = Uw(25);
    let Dw = !1;

    function uw() {
      return Dw
    }

    function jw(ww) {
      Dw !== ww && (Dw = ww, Fw.l.Kt("replayViewer|videoExportChanged"))
    }
  },
  39064: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => pw,
      e: () => uw,
      g: () => Dw
    });
    let Fw = "/";

    function Dw(ww) {
      Fw = ww
    }

    function uw() {
      return Fw
    }
    let jw = !1;
    async function pw(ww, Pw) {
      if (!jw) {
        jw = !0;
        try {
          const [{
            reloadBloxd: Fw
          }, {
            NotificationProvider: Dw
          }] = await Promise.all([Promise.resolve().then((() => Uw(2360))), Promise.resolve().then((() => Uw(1813)))]);
          if (!ww || !0 === await Dw.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void Fw(Pw)
        } catch (Fw) {
          console.error("Leaving the replay failed", Fw)
        }
        jw = !1
      }
    }
  },
  41747: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => ew,
      g: () => Kw,
      k: () => Qw,
      n: () => tw
    });
    var Fw = Uw(472),
      Dw = Uw(1153),
      uw = Uw(1240),
      jw = Uw(36);
    const pw = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      ow = "playSessionGameNameWithVariation",
      Lw = "wasMatchmakePlayer";

    function Kw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jw.k;
      (0, uw.e)(ww, pw)
    }

    function tw() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jw.k).setItem(Lw, !0)
    }

    function ew() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jw.k;
      return (0, uw.c)(ww, pw)
    }

    function Qw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jw.k;
      const Uw = (0, uw.c)(Pw, pw),
        Kw = function(ww) {
          const Pw = ww.getItem(ow);
          return "string" !== typeof Pw ? null : Pw
        }(Pw),
        tw = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jw.k).getItem(Lw)
        }(Pw);
      let ew;
      return ew = null !== Uw && null !== Kw && (0, uw.d)(Pw, pw) && function(ww, Pw, Uw) {
          const Dw = (0, Fw.Wb)(ww),
            uw = (0, Fw.Wb)(Pw),
            jw = (0, Fw.Tb)(ww),
            pw = (0, Fw.Tb)(Pw);
          return !(Dw !== uw || !Uw) || Dw === uw && jw === pw
        }(Kw, ww, tw) ? Uw : (0, Dw.d)(), (0, uw.i)(Pw, pw, ew), Pw.setItem(ow, ww),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jw.k).removeItem(Lw)
        }(Pw), ew
    }
  },
  43885: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => ew,
      d: () => pw,
      e: () => Kw,
      h: () => jw,
      j: () => ow,
      n: () => tw
    });
    var Fw = Uw(5790);
    let Dw = null,
      uw = null;

    function jw(ww, Pw) {
      return Dw = ww, uw = null, ow(Pw), () => {
        Dw === ww && (Dw = null, uw = null)
      }
    }

    function pw() {
      return null === uw ? null : {
        ...uw
      }
    }

    function ow(ww) {
      var Pw;
      null !== (Pw = Dw) && void 0 !== Pw && Pw(ww) && (uw = {
        ...ww
      })
    }
    const Lw = 1;

    function Kw() {
      return function(ww, Pw) {
        return null === ww ? Pw : null === Pw ? ww : Math.min(ww, Pw)
      }("undefined" === typeof location ? null : function(ww) {
        const Pw = new URLSearchParams(ww).get("renderDistanceMax");
        if (null === Pw || !/^\d{1,2}$/.test(Pw)) return null;
        const Uw = Number(Pw);
        return Uw >= 1 && Uw <= 64 ? Uw : null
      }(location.search), (0, Fw.i)() ? Lw : null)
    }

    function tw(ww, Pw) {
      return null === Pw ? ww : {
        horizontal: Math.min(ww.horizontal, Pw),
        vertical: ww.vertical
      }
    }

    function ew(ww, Pw) {
      return null === Pw ? ww : tw(null !== ww && void 0 !== ww ? ww : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, Pw)
    }
  },
  7791: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ow,
      f: () => uw,
      i: () => pw
    });
    var Fw = Uw(4302),
      Dw = Uw(7800);

    function uw(ww) {
      let {
        action: Pw,
        flags: Uw
      } = ww;
      return "mid-fire" === Pw && 0 !== (Uw & Fw.d.AltLeftClick)
    }
    const jw = new Set;

    function pw(ww) {
      return jw.add(ww), () => {
        jw.delete(ww)
      }
    }

    function ow(ww) {
      const Pw = Dw.d[255 & ww];
      if (void 0 === Pw) return;
      const Uw = ww >>> 8 & 255,
        uw = {
          action: Pw,
          down: 0 !== (Uw & Fw.d.Down),
          flags: Uw,
          press: ww >>> 16
        };
      for (const Fw of jw) Fw(uw)
    }
  },
  43903: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Dw,
      c: () => uw
    });
    let Fw = null;

    function Dw(ww, Pw) {
      Fw = {
        conn: ww,
        reason: Pw
      }
    }

    function uw(ww) {
      var Pw;
      const Uw = (null === (Pw = Fw) || void 0 === Pw ? void 0 : Pw.conn) === ww ? Fw.reason : null;
      return Fw = null, Uw
    }
  },
  41258: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Kw,
      c: () => ow,
      d: () => pw,
      g: () => Lw
    });
    var Fw = Uw(2640);
    let Dw = null,
      uw = 0;
    const jw = new Set;

    function pw() {
      return Dw
    }

    function ow() {
      return uw
    }

    function Lw(ww) {
      Dw = ww, uw++, (0, Fw.c)();
      for (const Pw of jw) Pw()
    }

    function Kw(ww) {
      jw.add(ww)
    }
  },
  43987: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => uw,
      f: () => Dw
    });
    let Fw = {
      fire: () => {},
      close: () => {}
    };

    function Dw(ww) {
      Fw = ww
    }

    function uw() {
      return Fw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);