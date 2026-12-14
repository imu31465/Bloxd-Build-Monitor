export const id = 123;
export const ids = [123];
export const modules = {
  43039: (pp, op, gp) => {
    gp.d(op, {
      d: () => zp,
      e: () => Op
    });
    var Zp = gp(20);
    let Tp = !1;

    function zp() {
      return Tp
    }

    function Op(pp) {
      Tp !== pp && (Tp = pp, Zp.e.Zl("replayViewer|videoExportChanged"))
    }
  },
  38568: (pp, op, gp) => {
    gp.d(op, {
      c: () => Dp,
      d: () => zp,
      f: () => Tp
    });
    let Zp = "/";

    function Tp(pp) {
      Zp = pp
    }

    function zp() {
      return Zp
    }
    let Op = !1;
    async function Dp(pp, op) {
      if (!Op) {
        Op = !0;
        try {
          const [{
            reloadBloxd: Zp
          }, {
            NotificationProvider: Tp
          }] = await Promise.all([Promise.resolve().then((() => gp(2348))), Promise.resolve().then((() => gp(1840)))]);
          if (!pp || !0 === await Tp.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void Zp(op)
        } catch (Zp) {
          console.error("Leaving the replay failed", Zp)
        }
        Op = !1
      }
    }
  },
  41241: (pp, op, gp) => {
    gp.d(op, {
      b: () => bp,
      e: () => Ip,
      f: () => jp,
      h: () => lp
    });
    var Zp = gp(441),
      Tp = gp(1184),
      zp = gp(1274),
      Op = gp(33);
    const Dp = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      ap = "playSessionGameNameWithVariation",
      Bp = "wasMatchmakePlayer";

    function Ip() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Op.n;
      (0, zp.h)(pp, Dp)
    }

    function lp() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Op.n).setItem(Bp, !0)
    }

    function bp() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Op.n;
      return (0, zp.b)(pp, Dp)
    }

    function jp(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Op.n;
      const gp = (0, zp.b)(op, Dp),
        Ip = function(pp) {
          const op = pp.getItem(ap);
          return "string" !== typeof op ? null : op
        }(op),
        lp = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Op.n).getItem(Bp)
        }(op);
      let bp;
      return bp = null !== gp && null !== Ip && (0, zp.e)(op, Dp) && function(pp, op, gp) {
          const Tp = (0, Zp.Ob)(pp),
            zp = (0, Zp.Ob)(op),
            Op = (0, Zp.Lb)(pp),
            Dp = (0, Zp.Lb)(op);
          return !(Tp !== zp || !gp) || Tp === zp && Op === Dp
        }(Ip, pp, lp) ? gp : (0, Tp.g)(), (0, zp.l)(op, Dp, bp), op.setItem(ap, pp),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Op.n).removeItem(Bp)
        }(op), bp
    }
  },
  43089: (pp, op, gp) => {
    gp.d(op, {
      e: () => bp,
      f: () => Dp,
      j: () => Ip,
      n: () => Op,
      o: () => ap,
      s: () => lp
    });
    var Zp = gp(5657);
    let Tp = null,
      zp = null;

    function Op(pp, op) {
      return Tp = pp, zp = null, ap(op), () => {
        Tp === pp && (Tp = null, zp = null)
      }
    }

    function Dp() {
      return null === zp ? null : {
        ...zp
      }
    }

    function ap(pp) {
      var op;
      null !== (op = Tp) && void 0 !== op && op(pp) && (zp = {
        ...pp
      })
    }
    const Bp = 1;

    function Ip() {
      return function(pp, op) {
        return null === pp ? op : null === op ? pp : Math.min(pp, op)
      }("undefined" === typeof location ? null : function(pp) {
        const op = new URLSearchParams(pp).get("renderDistanceMax");
        if (null === op || !/^\d{1,2}$/.test(op)) return null;
        const gp = Number(op);
        return gp >= 1 && gp <= 64 ? gp : null
      }(location.search), (0, Zp.l)() ? Bp : null)
    }

    function lp(pp, op) {
      return null === op ? pp : {
        horizontal: Math.min(pp.horizontal, op),
        vertical: pp.vertical
      }
    }

    function bp(pp, op) {
      return null === op ? pp : lp(null !== pp && void 0 !== pp ? pp : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, op)
    }
  },
  7427: (pp, op, gp) => {
    gp.d(op, {
      b: () => ap,
      e: () => zp,
      f: () => Dp
    });
    var Zp = gp(4213),
      Tp = gp(7435);

    function zp(pp) {
      let {
        action: op,
        flags: gp
      } = pp;
      return "mid-fire" === op && 0 !== (gp & Zp.c.AltLeftClick)
    }
    const Op = new Set;

    function Dp(pp) {
      return Op.add(pp), () => {
        Op.delete(pp)
      }
    }

    function ap(pp) {
      const op = Tp.c[255 & pp];
      if (void 0 === op) return;
      const gp = pp >>> 8 & 255,
        zp = {
          action: op,
          down: 0 !== (gp & Zp.c.Down),
          flags: gp,
          press: pp >>> 16
        };
      for (const Zp of Op) Zp(zp)
    }
  },
  43107: (pp, op, gp) => {
    gp.d(op, {
      d: () => Tp,
      f: () => zp
    });
    let Zp = null;

    function Tp(pp, op) {
      Zp = {
        conn: pp,
        reason: op
      }
    }

    function zp(pp) {
      var op;
      const gp = (null === (op = Zp) || void 0 === op ? void 0 : op.conn) === pp ? Zp.reason : null;
      return Zp = null, gp
    }
  },
  40731: (pp, op, gp) => {
    gp.d(op, {
      c: () => Ip,
      e: () => ap,
      f: () => Dp,
      h: () => Bp
    });
    var Zp = gp(2623);
    let Tp = null,
      zp = 0;
    const Op = new Set;

    function Dp() {
      return Tp
    }

    function ap() {
      return zp
    }

    function Bp(pp) {
      Tp = pp, zp++, (0, Zp.d)();
      for (const op of Op) op()
    }

    function Ip(pp) {
      Op.add(pp)
    }
  },
  43190: (pp, op, gp) => {
    gp.d(op, {
      d: () => zp,
      e: () => Tp
    });
    let Zp = {
      fire: () => {},
      close: () => {}
    };

    function Tp(pp) {
      Zp = pp
    }

    function zp() {
      return Zp
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);