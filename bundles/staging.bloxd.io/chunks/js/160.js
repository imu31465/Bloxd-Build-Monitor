export const id = 160;
export const ids = [160, 727];
export const modules = {
  8181: (UU, jU, eU) => {
    var nU = eU(8187);

    function FU() {}

    function OU() {}
    OU.resetWarningCache = FU, UU.exports = function() {
      function UU(UU, jU, eU, FU, OU, pU) {
        if (pU !== nU) {
          var KU = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw KU.name = "Invariant Violation", KU
        }
      }

      function jU() {
        return UU
      }
      UU.isRequired = UU;
      var eU = {
        array: UU,
        bigint: UU,
        bool: UU,
        func: UU,
        number: UU,
        object: UU,
        string: UU,
        symbol: UU,
        any: UU,
        arrayOf: jU,
        element: UU,
        elementType: UU,
        instanceOf: jU,
        node: UU,
        objectOf: jU,
        oneOf: jU,
        oneOfType: jU,
        shape: jU,
        exact: jU,
        checkPropTypes: OU,
        resetWarningCache: FU
      };
      return eU.PropTypes = eU, eU
    }
  },
  8179: (UU, jU, eU) => {
    UU.exports = eU(8181)()
  },
  8187: UU => {
    UU.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  10359: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => qU
    });
    var nU = eU(2037),
      FU = eU(6735),
      OU = eU(1527),
      pU = eU(10361),
      KU = eU(10348),
      TU = eU(8070),
      wU = eU(1435);

    function qU() {
      const {
        t: UU
      } = (0, OU.P)(), jU = (0, nU.useNavigatePreserveSearch)();
      return (0, KU.b)(), (0, wU.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, wU.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, wU.jsx)(FU.d, {
            onClick: () => {
              jU(TU.T)
            },
            children: UU("shaderPackListing:backToPacks")
          })
        }), (0, wU.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: UU("shaderPackListing:publishTitle")
        }), (0, wU.jsx)(pU.ShaderPackPublishForm, {
          existing: null,
          onPublished: UU => {
            jU((0, TU.X)(UU.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);