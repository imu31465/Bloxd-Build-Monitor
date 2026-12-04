export const id = 255;
export const ids = [255];
export const modules = {
  36589: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => gs,
      i: () => Ys,
      m: () => as
    });
    let Ps = "/";

    function as(ss) {
      Ps = ss
    }

    function Ys() {
      return Ps
    }
    let bs = !1;
    async function gs(ss, Ms) {
      if (!bs) {
        bs = !0;
        try {
          const [{
            reloadBloxd: Ps
          }, {
            NotificationProvider: as
          }] = await Promise.all([Promise.resolve().then((() => qs(2114))), Promise.resolve().then((() => qs(1666)))]);
          if (!ss || !0 === await as.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void Ps(Ms)
        } catch (Ps) {
          console.error("Leaving the replay failed", Ps)
        }
        bs = !1
      }
    }
  },
  44271: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => zs,
      g: () => bs,
      j: () => vs,
      m: () => Ys,
      o: () => gs,
      p: () => Fs
    });
    let Ps = null,
      as = null;

    function Ys(ss, Ms) {
      return Ps = ss, as = null, gs(Ms), () => {
        Ps === ss && (Ps = null, as = null)
      }
    }

    function bs() {
      return null === as ? null : {
        ...as
      }
    }

    function gs(ss) {
      var Ms;
      null !== (Ms = Ps) && void 0 !== Ms && Ms(ss) && (as = {
        ...ss
      })
    }

    function vs() {
      return "undefined" === typeof location ? null : function(ss) {
        const Ms = new URLSearchParams(ss).get("renderDistanceMax");
        if (null === Ms || !/^\d{1,2}$/.test(Ms)) return null;
        const qs = Number(Ms);
        return qs >= 1 && qs <= 64 ? qs : null
      }(location.search)
    }

    function Fs(ss, Ms) {
      return null === Ms ? ss : {
        horizontal: Math.min(ss.horizontal, Ms),
        vertical: ss.vertical
      }
    }

    function zs(ss, Ms) {
      return null === Ms ? ss : Fs(null !== ss && void 0 !== ss ? ss : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, Ms)
    }
  },
  44284: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as,
      g: () => Ys
    });
    let Ps = null;

    function as(ss, Ms) {
      Ps = {
        conn: ss,
        reason: Ms
      }
    }

    function Ys(ss) {
      var Ms;
      const qs = (null === (Ms = Ps) || void 0 === Ms ? void 0 : Ms.conn) === ss ? Ps.reason : null;
      return Ps = null, qs
    }
  },
  38846: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => zs,
      f: () => vs,
      h: () => gs,
      i: () => Fs
    });
    var Ps = qs(2389);
    let as = null,
      Ys = 0;
    const bs = new Set;

    function gs() {
      return as
    }

    function vs() {
      return Ys
    }

    function Fs(ss) {
      as = ss, Ys++, (0, Ps.c)();
      for (const Ms of bs) Ms()
    }

    function zs(ss) {
      bs.add(ss)
    }
  },
  44326: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ys,
      g: () => as
    });
    let Ps = {
      fire: () => {},
      close: () => {}
    };

    function as(ss) {
      Ps = ss
    }

    function Ys() {
      return Ps
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);