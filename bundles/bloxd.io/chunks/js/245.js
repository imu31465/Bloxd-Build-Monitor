export const id = 245;
export const ids = [245];
export const modules = {
  36286: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Qe,
      e: () => Ee,
      h: () => fe
    });
    let Be = "/";

    function fe(ee) {
      Be = ee
    }

    function Ee() {
      return Be
    }
    let Ne = !1;
    async function Qe(ee, Me) {
      if (!Ne) {
        Ne = !0;
        try {
          const [{
            reloadBloxd: Be
          }, {
            NotificationProvider: fe
          }] = await Promise.all([Promise.resolve().then((() => Pe(2034))), Promise.resolve().then((() => Pe(1605)))]);
          if (!ee || !0 === await fe.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void Be(Me)
        } catch (Be) {
          console.error("Leaving the replay failed", Be)
        }
        Ne = !1
      }
    }
  },
  43737: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ue,
      h: () => Ne,
      i: () => Fe,
      k: () => Ee,
      o: () => Qe,
      s: () => ge
    });
    let Be = null,
      fe = null;

    function Ee(ee, Me) {
      return Be = ee, fe = null, Qe(Me), () => {
        Be === ee && (Be = null, fe = null)
      }
    }

    function Ne() {
      return null === fe ? null : {
        ...fe
      }
    }

    function Qe(ee) {
      var Me;
      null !== (Me = Be) && void 0 !== Me && Me(ee) && (fe = {
        ...ee
      })
    }

    function Fe() {
      return "undefined" === typeof location ? null : function(ee) {
        const Me = new URLSearchParams(ee).get("renderDistanceMax");
        if (null === Me || !/^\d{1,2}$/.test(Me)) return null;
        const Pe = Number(Me);
        return Pe >= 1 && Pe <= 64 ? Pe : null
      }(location.search)
    }

    function ge(ee, Me) {
      return null === Me ? ee : {
        horizontal: Math.min(ee.horizontal, Me),
        vertical: ee.vertical
      }
    }

    function Ue(ee, Me) {
      return null === Me ? ee : ge(null !== ee && void 0 !== ee ? ee : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, Me)
    }
  },
  43756: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => fe,
      c: () => Ee
    });
    let Be = null;

    function fe(ee, Me) {
      Be = {
        conn: ee,
        reason: Me
      }
    }

    function Ee(ee) {
      var Me;
      const Pe = (null === (Me = Be) || void 0 === Me ? void 0 : Me.conn) === ee ? Be.reason : null;
      return Be = null, Pe
    }
  },
  38534: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ue,
      e: () => Fe,
      h: () => Qe,
      l: () => ge
    });
    var Be = Pe(2277);
    let fe = null,
      Ee = 0;
    const Ne = new Set;

    function Qe() {
      return fe
    }

    function Fe() {
      return Ee
    }

    function ge(ee) {
      fe = ee, Ee++, (0, Be.c)();
      for (const Me of Ne) Me()
    }

    function Ue(ee) {
      Ne.add(ee)
    }
  },
  43801: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee,
      h: () => fe
    });
    let Be = {
      fire: () => {},
      close: () => {}
    };

    function fe(ee) {
      Be = ee
    }

    function Ee() {
      return Be
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);