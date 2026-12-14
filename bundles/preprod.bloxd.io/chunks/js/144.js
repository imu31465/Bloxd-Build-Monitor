export const id = 144;
export const ids = [144, 697];
export const modules = {
  7431: (TT, wT, NT) => {
    var dT = NT(7440);

    function yT() {}

    function rT() {}
    rT.resetWarningCache = yT, TT.exports = function() {
      function TT(TT, wT, NT, yT, rT, xT) {
        if (xT !== dT) {
          var YT = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw YT.name = "Invariant Violation", YT
        }
      }

      function wT() {
        return TT
      }
      TT.isRequired = TT;
      var NT = {
        array: TT,
        bigint: TT,
        bool: TT,
        func: TT,
        number: TT,
        object: TT,
        string: TT,
        symbol: TT,
        any: TT,
        arrayOf: wT,
        element: TT,
        elementType: TT,
        instanceOf: wT,
        node: TT,
        objectOf: wT,
        oneOf: wT,
        oneOfType: wT,
        shape: wT,
        exact: wT,
        checkPropTypes: rT,
        resetWarningCache: yT
      };
      return NT.PropTypes = NT, NT
    }
  },
  7422: (TT, wT, NT) => {
    TT.exports = NT(7431)()
  },
  7440: TT => {
    TT.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  9008: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      default: () => VT
    });
    var dT = NT(1891),
      yT = NT(1828),
      rT = NT(1414),
      xT = NT(9013),
      YT = NT(8988),
      GT = NT(8975),
      oT = NT(1513);

    function VT() {
      const {
        t: TT
      } = (0, rT.G)(), wT = (0, dT.useNavigatePreserveSearch)();
      return (0, YT.c)(), (0, oT.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, oT.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, oT.jsx)(yT.e, {
            onClick: () => {
              wT(GT.R)
            },
            children: TT("shaderPackListing:backToPacks")
          })
        }), (0, oT.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: TT("shaderPackListing:publishTitle")
        }), (0, oT.jsx)(xT.ShaderPackPublishForm, {
          existing: null,
          onPublished: TT => {
            wT((0, GT.X)(TT.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);