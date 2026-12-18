export const id = 129;
export const ids = [129];
export const modules = {
  43830: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => ye,
      h: () => Ye
    });
    var Me = Ne(29);
    let qe = !1;

    function ye() {
      return qe
    }

    function Ye(ee) {
      qe !== ee && (qe = ee, Me.l.Dx("replayViewer|videoExportChanged"))
    }
  },
  39132: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => te,
      e: () => ye,
      i: () => qe
    });
    let Me = "/";

    function qe(ee) {
      Me = ee
    }

    function ye() {
      return Me
    }
    let Ye = !1;
    async function te(ee, Pe) {
      if (!Ye) {
        Ye = !0;
        try {
          const [{
            reloadBloxd: Me
          }, {
            NotificationProvider: qe
          }] = await Promise.all([Promise.resolve().then((() => Ne(2398))), Promise.resolve().then((() => Ne(1834)))]);
          if (!ee || !0 === await qe.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void Me(Pe)
        } catch (Me) {
          console.error("Leaving the replay failed", Me)
        }
        Ye = !1
      }
    }
  },
  41760: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Re,
      h: () => Qe,
      j: () => Le,
      n: () => xe
    });
    var Me = Ne(459),
      qe = Ne(1133),
      ye = Ne(1238),
      Ye = Ne(37);
    const te = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      le = "playSessionGameNameWithVariation",
      se = "wasMatchmakePlayer";

    function Qe() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ye.n;
      (0, ye.g)(ee, te)
    }

    function xe() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ye.n).setItem(se, !0)
    }

    function Re() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ye.n;
      return (0, ye.b)(ee, te)
    }

    function Le(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ye.n;
      const Ne = (0, ye.b)(Pe, te),
        Qe = function(ee) {
          const Pe = ee.getItem(le);
          return "string" !== typeof Pe ? null : Pe
        }(Pe),
        xe = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ye.n).getItem(se)
        }(Pe);
      let Re;
      return Re = null !== Ne && null !== Qe && (0, ye.d)(Pe, te) && function(ee, Pe, Ne) {
          const qe = (0, Me.Qb)(ee),
            ye = (0, Me.Qb)(Pe),
            Ye = (0, Me.Jb)(ee),
            te = (0, Me.Jb)(Pe);
          return !(qe !== ye || !Ne) || qe === ye && Ye === te
        }(Qe, ee, xe) ? Ne : (0, qe.d)(), (0, ye.k)(Pe, te, Re), Pe.setItem(le, ee),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ye.n).removeItem(se)
        }(Pe), Re
    }
  },
  43924: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Re,
      f: () => te,
      h: () => Qe,
      i: () => Ye,
      j: () => le,
      k: () => xe
    });
    var Me = Ne(5858);
    let qe = null,
      ye = null;

    function Ye(ee, Pe) {
      return qe = ee, ye = null, le(Pe), () => {
        qe === ee && (qe = null, ye = null)
      }
    }

    function te() {
      return null === ye ? null : {
        ...ye
      }
    }

    function le(ee) {
      var Pe;
      null !== (Pe = qe) && void 0 !== Pe && Pe(ee) && (ye = {
        ...ee
      })
    }
    const se = 1;

    function Qe() {
      return function(ee, Pe) {
        return null === ee ? Pe : null === Pe ? ee : Math.min(ee, Pe)
      }("undefined" === typeof location ? null : function(ee) {
        const Pe = new URLSearchParams(ee).get("renderDistanceMax");
        if (null === Pe || !/^\d{1,2}$/.test(Pe)) return null;
        const Ne = Number(Pe);
        return Ne >= 1 && Ne <= 64 ? Ne : null
      }(location.search), (0, Me.k)() ? se : null)
    }

    function xe(ee, Pe) {
      return null === Pe ? ee : {
        horizontal: Math.min(ee.horizontal, Pe),
        vertical: ee.vertical
      }
    }

    function Re(ee, Pe) {
      return null === Pe ? ee : xe(null !== ee && void 0 !== ee ? ee : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, Pe)
    }
  },
  7855: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => le,
      f: () => ye,
      i: () => te
    });
    var Me = Ne(4223),
      qe = Ne(7864);

    function ye(ee) {
      let {
        action: Pe,
        flags: Ne
      } = ee;
      return "mid-fire" === Pe && 0 !== (Ne & Me.b.AltLeftClick)
    }
    const Ye = new Set;

    function te(ee) {
      return Ye.add(ee), () => {
        Ye.delete(ee)
      }
    }

    function le(ee) {
      const Pe = qe.d[255 & ee];
      if (void 0 === Pe) return;
      const Ne = ee >>> 8 & 255,
        ye = {
          action: Pe,
          down: 0 !== (Ne & Me.b.Down),
          flags: Ne,
          press: ee >>> 16
        };
      for (const Me of Ye) Me(ye)
    }
  },
  43938: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => qe,
      f: () => ye
    });
    let Me = null;

    function qe(ee, Pe) {
      Me = {
        conn: ee,
        reason: Pe
      }
    }

    function ye(ee) {
      var Pe;
      const Ne = (null === (Pe = Me) || void 0 === Pe ? void 0 : Pe.conn) === ee ? Me.reason : null;
      return Me = null, Ne
    }
  },
  41280: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Qe,
      h: () => le,
      l: () => te,
      p: () => se
    });
    var Me = Ne(2653);
    let qe = null,
      ye = 0;
    const Ye = new Set;

    function te() {
      return qe
    }

    function le() {
      return ye
    }

    function se(ee) {
      qe = ee, ye++, (0, Me.b)();
      for (const Pe of Ye) Pe()
    }

    function Qe(ee) {
      Ye.add(ee)
    }
  },
  44017: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ye,
      g: () => qe
    });
    let Me = {
      fire: () => {},
      close: () => {}
    };

    function qe(ee) {
      Me = ee
    }

    function ye() {
      return Me
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);