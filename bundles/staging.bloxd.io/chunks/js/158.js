export const id = 158;
export const ids = [158, 730];
export const modules = {
  7971: (ww, Pw, Uw) => {
    var Fw = Uw(7974);

    function Dw() {}

    function uw() {}
    uw.resetWarningCache = Dw, ww.exports = function() {
      function ww(ww, Pw, Uw, Dw, uw, jw) {
        if (jw !== Fw) {
          var pw = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw pw.name = "Invariant Violation", pw
        }
      }

      function Pw() {
        return ww
      }
      ww.isRequired = ww;
      var Uw = {
        array: ww,
        bigint: ww,
        bool: ww,
        func: ww,
        number: ww,
        object: ww,
        string: ww,
        symbol: ww,
        any: ww,
        arrayOf: Pw,
        element: ww,
        elementType: ww,
        instanceOf: Pw,
        node: ww,
        objectOf: Pw,
        oneOf: Pw,
        oneOfType: Pw,
        shape: Pw,
        exact: Pw,
        checkPropTypes: uw,
        resetWarningCache: Dw
      };
      return Uw.PropTypes = Uw, Uw
    }
  },
  7966: (ww, Pw, Uw) => {
    ww.exports = Uw(7971)()
  },
  7974: ww => {
    ww.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  9604: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => Kw
    });
    var Fw = Uw(2014),
      Dw = Uw(6524),
      uw = Uw(1527),
      jw = Uw(9609),
      pw = Uw(9587),
      ow = Uw(7875),
      Lw = Uw(1428);

    function Kw() {
      const {
        t: ww
      } = (0, uw.F)(), Pw = (0, Fw.useNavigatePreserveSearch)();
      return (0, pw.c)(), (0, Lw.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, Lw.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, Lw.jsx)(Dw.b, {
            onClick: () => {
              Pw(ow.Z)
            },
            children: ww("shaderPackListing:backToPacks")
          })
        }), (0, Lw.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: ww("shaderPackListing:publishTitle")
        }), (0, Lw.jsx)(jw.ShaderPackPublishForm, {
          existing: null,
          onPublished: ww => {
            Pw((0, ow.eb)(ww.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);