export const id = 264;
export const ids = [264];
export const modules = {
  37603: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ut,
      f: () => At,
      i: () => Rt
    });
    let Lt = "/";

    function Rt(tt) {
      Lt = tt
    }

    function At() {
      return Lt
    }
    let bt = !1;
    async function Ut(tt, pt) {
      if (!bt) {
        bt = !0;
        try {
          const [{
            reloadBloxd: Lt
          }, {
            NotificationProvider: Rt
          }] = await Promise.all([Promise.resolve().then((() => ht(2169))), Promise.resolve().then((() => ht(1631)))]);
          if (!tt || !0 === await Rt.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void Lt(pt)
        } catch (Lt) {
          console.error("Leaving the replay failed", Lt)
        }
        bt = !1
      }
    }
  },
  45593: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => kt,
      c: () => bt,
      g: () => Gt,
      h: () => At,
      k: () => Ut,
      l: () => et
    });
    let Lt = null,
      Rt = null;

    function At(tt, pt) {
      return Lt = tt, Rt = null, Ut(pt), () => {
        Lt === tt && (Lt = null, Rt = null)
      }
    }

    function bt() {
      return null === Rt ? null : {
        ...Rt
      }
    }

    function Ut(tt) {
      var pt;
      null !== (pt = Lt) && void 0 !== pt && pt(tt) && (Rt = {
        ...tt
      })
    }

    function Gt() {
      return "undefined" === typeof location ? null : function(tt) {
        const pt = new URLSearchParams(tt).get("renderDistanceMax");
        if (null === pt || !/^\d{1,2}$/.test(pt)) return null;
        const ht = Number(pt);
        return ht >= 1 && ht <= 64 ? ht : null
      }(location.search)
    }

    function et(tt, pt) {
      return null === pt ? tt : {
        horizontal: Math.min(tt.horizontal, pt),
        vertical: tt.vertical
      }
    }

    function kt(tt, pt) {
      return null === pt ? tt : et(null !== tt && void 0 !== tt ? tt : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, pt)
    }
  },
  45606: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt,
      e: () => At
    });
    let Lt = null;

    function Rt(tt, pt) {
      Lt = {
        conn: tt,
        reason: pt
      }
    }

    function At(tt) {
      var pt;
      const ht = (null === (pt = Lt) || void 0 === pt ? void 0 : pt.conn) === tt ? Lt.reason : null;
      return Lt = null, ht
    }
  },
  39905: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => kt,
      g: () => Gt,
      j: () => Ut,
      l: () => et
    });
    var Lt = ht(2403);
    let Rt = null,
      At = 0;
    const bt = new Set;

    function Ut() {
      return Rt
    }

    function Gt() {
      return At
    }

    function et(tt) {
      Rt = tt, At++, (0, Lt.b)();
      for (const pt of bt) pt()
    }

    function kt(tt) {
      bt.add(tt)
    }
  },
  45651: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At,
      f: () => Rt
    });
    let Lt = {
      fire: () => {},
      close: () => {}
    };

    function Rt(tt) {
      Lt = tt
    }

    function At() {
      return Lt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);