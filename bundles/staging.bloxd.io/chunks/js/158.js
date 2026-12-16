export const id = 158;
export const ids = [158, 730];
export const modules = {
  8038: (II, JI, iI) => {
    var pI = iI(8047);

    function rI() {}

    function mI() {}
    mI.resetWarningCache = rI, II.exports = function() {
      function II(II, JI, iI, rI, mI, EI) {
        if (EI !== pI) {
          var gI = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw gI.name = "Invariant Violation", gI
        }
      }

      function JI() {
        return II
      }
      II.isRequired = II;
      var iI = {
        array: II,
        bigint: II,
        bool: II,
        func: II,
        number: II,
        object: II,
        string: II,
        symbol: II,
        any: II,
        arrayOf: JI,
        element: II,
        elementType: II,
        instanceOf: JI,
        node: II,
        objectOf: JI,
        oneOf: JI,
        oneOfType: JI,
        shape: JI,
        exact: JI,
        checkPropTypes: mI,
        resetWarningCache: rI
      };
      return iI.PropTypes = iI, iI
    }
  },
  8036: (II, JI, iI) => {
    II.exports = iI(8038)()
  },
  8047: II => {
    II.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  9834: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => uI
    });
    var pI = iI(2083),
      rI = iI(6638),
      mI = iI(1566),
      EI = iI(9841),
      gI = iI(9824),
      wI = iI(7938),
      MI = iI(1453);

    function uI() {
      const {
        t: II
      } = (0, mI.D)(), JI = (0, pI.useNavigatePreserveSearch)();
      return (0, gI.e)(), (0, MI.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, MI.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, MI.jsx)(rI.d, {
            onClick: () => {
              JI(wI.Y)
            },
            children: II("shaderPackListing:backToPacks")
          })
        }), (0, MI.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: II("shaderPackListing:publishTitle")
        }), (0, MI.jsx)(EI.ShaderPackPublishForm, {
          existing: null,
          onPublished: II => {
            JI((0, wI.bb)(II.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);