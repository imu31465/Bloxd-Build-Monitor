export const id = 147;
export const ids = [147, 711];
export const modules = {
  7446: (OO, yO, EO) => {
    var kO = EO(7449);

    function LO() {}

    function zO() {}
    zO.resetWarningCache = LO, OO.exports = function() {
      function OO(OO, yO, EO, LO, zO, nO) {
        if (nO !== kO) {
          var dO = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw dO.name = "Invariant Violation", dO
        }
      }

      function yO() {
        return OO
      }
      OO.isRequired = OO;
      var EO = {
        array: OO,
        bigint: OO,
        bool: OO,
        func: OO,
        number: OO,
        object: OO,
        string: OO,
        symbol: OO,
        any: OO,
        arrayOf: yO,
        element: OO,
        elementType: OO,
        instanceOf: yO,
        node: OO,
        objectOf: yO,
        oneOf: yO,
        oneOfType: yO,
        shape: yO,
        exact: yO,
        checkPropTypes: zO,
        resetWarningCache: LO
      };
      return EO.PropTypes = EO, EO
    }
  },
  7444: (OO, yO, EO) => {
    OO.exports = EO(7446)()
  },
  7449: OO => {
    OO.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  9138: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => QO
    });
    var kO = EO(1829),
      LO = EO(1768),
      zO = EO(1358),
      nO = EO(9144),
      dO = EO(9123),
      BO = EO(9098),
      HO = EO(1265);

    function QO() {
      const {
        t: OO
      } = (0, zO.B)(), yO = (0, kO.useNavigatePreserveSearch)();
      return (0, dO.d)(), (0, HO.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, HO.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, HO.jsx)(LO.c, {
            onClick: () => {
              yO(BO.V)
            },
            children: OO("shaderPackListing:backToPacks")
          })
        }), (0, HO.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: OO("shaderPackListing:publishTitle")
        }), (0, HO.jsx)(nO.ShaderPackPublishForm, {
          existing: null,
          onPublished: OO => {
            yO((0, BO._)(OO.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);