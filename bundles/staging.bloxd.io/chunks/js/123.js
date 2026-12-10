export const id = 123;
export const ids = [123];
export const modules = {
  42058: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Vr,
      g: () => Zr
    });
    var mr = or(25);
    let xr = !1;

    function Vr() {
      return xr
    }

    function Zr(rr) {
      xr !== rr && (xr = rr, mr.l.Un("replayViewer|videoExportChanged"))
    }
  },
  37577: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => dr,
      f: () => Vr,
      i: () => xr
    });
    let mr = "/";

    function xr(rr) {
      mr = rr
    }

    function Vr() {
      return mr
    }
    let Zr = !1;
    async function dr(rr, Wr) {
      if (!Zr) {
        Zr = !0;
        try {
          const [{
            reloadBloxd: mr
          }, {
            NotificationProvider: xr
          }] = await Promise.all([Promise.resolve().then((() => or(2083))), Promise.resolve().then((() => or(1604)))]);
          if (!rr || !0 === await xr.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void mr(Wr)
        } catch (mr) {
          console.error("Leaving the replay failed", mr)
        }
        Zr = !1
      }
    }
  },
  40251: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Sr,
      h: () => Xr,
      j: () => Er,
      l: () => nr
    });
    var mr = or(423),
      xr = or(1076),
      Vr = or(1139),
      Zr = or(37);
    const dr = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Rr = "playSessionGameNameWithVariation",
      gr = "wasMatchmakePlayer";

    function Xr() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zr.j;
      (0, Vr.h)(rr, dr)
    }

    function nr() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zr.j).setItem(gr, !0)
    }

    function Sr() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zr.j;
      return (0, Vr.b)(rr, dr)
    }

    function Er(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zr.j;
      const or = (0, Vr.b)(Wr, dr),
        Xr = function(rr) {
          const Wr = rr.getItem(Rr);
          return "string" !== typeof Wr ? null : Wr
        }(Wr),
        nr = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zr.j).getItem(gr)
        }(Wr);
      let Sr;
      return Sr = null !== or && null !== Xr && (0, Vr.e)(Wr, dr) && function(rr, Wr, or) {
          const xr = (0, mr.Zb)(rr),
            Vr = (0, mr.Zb)(Wr),
            Zr = (0, mr.Ub)(rr),
            dr = (0, mr.Ub)(Wr);
          return !(xr !== Vr || !or) || xr === Vr && Zr === dr
        }(Xr, rr, nr) ? or : (0, xr.h)(), (0, Vr.l)(Wr, dr, Sr), Wr.setItem(Rr, rr),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zr.j).removeItem(gr)
        }(Wr), Sr
    }
  },
  42118: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Xr,
      c: () => Zr,
      f: () => Rr,
      i: () => Vr,
      j: () => dr,
      m: () => gr
    });
    let mr = null,
      xr = null;

    function Vr(rr, Wr) {
      return mr = rr, xr = null, dr(Wr), () => {
        mr === rr && (mr = null, xr = null)
      }
    }

    function Zr() {
      return null === xr ? null : {
        ...xr
      }
    }

    function dr(rr) {
      var Wr;
      null !== (Wr = mr) && void 0 !== Wr && Wr(rr) && (xr = {
        ...rr
      })
    }

    function Rr() {
      return "undefined" === typeof location ? null : function(rr) {
        const Wr = new URLSearchParams(rr).get("renderDistanceMax");
        if (null === Wr || !/^\d{1,2}$/.test(Wr)) return null;
        const or = Number(Wr);
        return or >= 1 && or <= 64 ? or : null
      }(location.search)
    }

    function gr(rr, Wr) {
      return null === Wr ? rr : {
        horizontal: Math.min(rr.horizontal, Wr),
        vertical: rr.vertical
      }
    }

    function Xr(rr, Wr) {
      return null === Wr ? rr : gr(null !== rr && void 0 !== rr ? rr : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, Wr)
    }
  },
  7008: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Rr,
      f: () => Vr,
      j: () => dr
    });
    var mr = or(3903),
      xr = or(7016);

    function Vr(rr) {
      let {
        action: Wr,
        flags: or
      } = rr;
      return "mid-fire" === Wr && 0 !== (or & mr.b.AltLeftClick)
    }
    const Zr = new Set;

    function dr(rr) {
      return Zr.add(rr), () => {
        Zr.delete(rr)
      }
    }

    function Rr(rr) {
      const Wr = xr.d[255 & rr];
      if (void 0 === Wr) return;
      const or = rr >>> 8 & 255,
        Vr = {
          action: Wr,
          down: 0 !== (or & mr.b.Down),
          flags: or,
          press: rr >>> 16
        };
      for (const mr of Zr) mr(Vr)
    }
  },
  42134: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => xr,
      e: () => Vr
    });
    let mr = null;

    function xr(rr, Wr) {
      mr = {
        conn: rr,
        reason: Wr
      }
    }

    function Vr(rr) {
      var Wr;
      const or = (null === (Wr = mr) || void 0 === Wr ? void 0 : Wr.conn) === rr ? mr.reason : null;
      return mr = null, or
    }
  },
  39686: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Xr,
      e: () => Rr,
      f: () => dr,
      j: () => gr
    });
    var mr = or(2336);
    let xr = null,
      Vr = 0;
    const Zr = new Set;

    function dr() {
      return xr
    }

    function Rr() {
      return Vr
    }

    function gr(rr) {
      xr = rr, Vr++, (0, mr.d)();
      for (const Wr of Zr) Wr()
    }

    function Xr(rr) {
      Zr.add(rr)
    }
  },
  42204: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Vr,
      e: () => xr
    });
    let mr = {
      fire: () => {},
      close: () => {}
    };

    function xr(rr) {
      mr = rr
    }

    function Vr() {
      return mr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);