export const id = 259;
export const ids = [259];
export const modules = {
  37277: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ne,
      g: () => ae,
      k: () => Me
    });
    let le = "/";

    function Me(ee) {
      le = ee
    }

    function ae() {
      return le
    }
    let Re = !1;
    async function ne(ee, Qe) {
      if (!Re) {
        Re = !0;
        try {
          const [{
            reloadBloxd: le
          }, {
            NotificationProvider: Me
          }] = await Promise.all([Promise.resolve().then((() => je(2119))), Promise.resolve().then((() => je(1638)))]);
          if (!ee || !0 === await Me.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void le(Qe)
        } catch (le) {
          console.error("Leaving the replay failed", le)
        }
        Re = !1
      }
    }
  },
  45201: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => oe,
      e: () => Re,
      f: () => Ye,
      i: () => ae,
      j: () => ne,
      n: () => re
    });
    let le = null,
      Me = null;

    function ae(ee, Qe) {
      return le = ee, Me = null, ne(Qe), () => {
        le === ee && (le = null, Me = null)
      }
    }

    function Re() {
      return null === Me ? null : {
        ...Me
      }
    }

    function ne(ee) {
      var Qe;
      null !== (Qe = le) && void 0 !== Qe && Qe(ee) && (Me = {
        ...ee
      })
    }

    function Ye() {
      return "undefined" === typeof location ? null : function(ee) {
        const Qe = new URLSearchParams(ee).get("renderDistanceMax");
        if (null === Qe || !/^\d{1,2}$/.test(Qe)) return null;
        const je = Number(Qe);
        return je >= 1 && je <= 64 ? je : null
      }(location.search)
    }

    function re(ee, Qe) {
      return null === Qe ? ee : {
        horizontal: Math.min(ee.horizontal, Qe),
        vertical: ee.vertical
      }
    }

    function oe(ee, Qe) {
      return null === Qe ? ee : re(null !== ee && void 0 !== ee ? ee : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, Qe)
    }
  },
  45220: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me,
      h: () => ae
    });
    let le = null;

    function Me(ee, Qe) {
      le = {
        conn: ee,
        reason: Qe
      }
    }

    function ae(ee) {
      var Qe;
      const je = (null === (Qe = le) || void 0 === Qe ? void 0 : Qe.conn) === ee ? le.reason : null;
      return le = null, je
    }
  },
  39559: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => oe,
      d: () => Ye,
      f: () => ne,
      j: () => re
    });
    var le = je(2393);
    let Me = null,
      ae = 0;
    const Re = new Set;

    function ne() {
      return Me
    }

    function Ye() {
      return ae
    }

    function re(ee) {
      Me = ee, ae++, (0, le.e)();
      for (const Qe of Re) Qe()
    }

    function oe(ee) {
      Re.add(ee)
    }
  },
  45262: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae,
      d: () => Me
    });
    let le = {
      fire: () => {},
      close: () => {}
    };

    function Me(ee) {
      le = ee
    }

    function ae() {
      return le
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);