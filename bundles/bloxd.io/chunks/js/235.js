export const id = 235;
export const ids = [235];
export const modules = {
  35840: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ls,
      e: () => Ds,
      f: () => ws
    });
    let Ts = "/";

    function ws(ss) {
      Ts = ss
    }

    function Ds() {
      return Ts
    }
    let Ks = !1;
    async function ls(ss, Qs) {
      if (!Ks) {
        Ks = !0;
        try {
          const [{
            reloadBloxd: Ts
          }, {
            NotificationProvider: ws
          }] = await Promise.all([Promise.resolve().then((() => fs(1921))), Promise.resolve().then((() => fs(1521)))]);
          if (!ss || !0 === await ws.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void Ts(Qs)
        } catch (Ts) {
          console.error("Leaving the replay failed", Ts)
        }
        Ks = !1
      }
    }
  },
  43153: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Us,
      c: () => Ks,
      d: () => Fs,
      e: () => Ds,
      f: () => ls,
      g: () => vs
    });
    let Ts = null,
      ws = null;

    function Ds(ss, Qs) {
      return Ts = ss, ws = null, ls(Qs), () => {
        Ts === ss && (Ts = null, ws = null)
      }
    }

    function Ks() {
      return null === ws ? null : {
        ...ws
      }
    }

    function ls(ss) {
      var Qs;
      null !== (Qs = Ts) && void 0 !== Qs && Qs(ss) && (ws = {
        ...ss
      })
    }

    function Fs() {
      return "undefined" === typeof location ? null : function(ss) {
        const Qs = new URLSearchParams(ss).get("renderDistanceMax");
        if (null === Qs || !/^\d{1,2}$/.test(Qs)) return null;
        const fs = Number(Qs);
        return fs >= 1 && fs <= 64 ? fs : null
      }(location.search)
    }

    function vs(ss, Qs) {
      return null === Qs ? ss : {
        horizontal: Math.min(ss.horizontal, Qs),
        vertical: ss.vertical
      }
    }

    function Us(ss, Qs) {
      return null === Qs ? ss : vs(null !== ss && void 0 !== ss ? ss : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, Qs)
    }
  },
  43172: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ws,
      h: () => Ds
    });
    let Ts = null;

    function ws(ss, Qs) {
      Ts = {
        conn: ss,
        reason: Qs
      }
    }

    function Ds(ss) {
      var Qs;
      const fs = (null === (Qs = Ts) || void 0 === Qs ? void 0 : Qs.conn) === ss ? Ts.reason : null;
      return Ts = null, fs
    }
  },
  38090: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Us,
      g: () => Fs,
      h: () => ls,
      l: () => vs
    });
    var Ts = fs(2156);
    let ws = null,
      Ds = 0;
    const Ks = new Set;

    function ls() {
      return ws
    }

    function Fs() {
      return Ds
    }

    function vs(ss) {
      ws = ss, Ds++, (0, Ts.c)();
      for (const Qs of Ks) Qs()
    }

    function Us(ss) {
      Ks.add(ss)
    }
  },
  43222: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ds,
      g: () => ws
    });
    let Ts = {
      fire: () => {},
      close: () => {}
    };

    function ws(ss) {
      Ts = ss
    }

    function Ds() {
      return Ts
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);