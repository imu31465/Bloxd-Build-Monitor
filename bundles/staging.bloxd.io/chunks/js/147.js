export const id = 147;
export const ids = [147, 711];
export const modules = {
  7643: (YY, QY, bY) => {
    var lY = bY(7646);

    function HY() {}

    function vY() {}
    vY.resetWarningCache = HY, YY.exports = function() {
      function YY(YY, QY, bY, HY, vY, qY) {
        if (qY !== lY) {
          var BY = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw BY.name = "Invariant Violation", BY
        }
      }

      function QY() {
        return YY
      }
      YY.isRequired = YY;
      var bY = {
        array: YY,
        bigint: YY,
        bool: YY,
        func: YY,
        number: YY,
        object: YY,
        string: YY,
        symbol: YY,
        any: YY,
        arrayOf: QY,
        element: YY,
        elementType: YY,
        instanceOf: QY,
        node: YY,
        objectOf: QY,
        oneOf: QY,
        oneOfType: QY,
        shape: QY,
        exact: QY,
        checkPropTypes: vY,
        resetWarningCache: HY
      };
      return bY.PropTypes = bY, bY
    }
  },
  7636: (YY, QY, bY) => {
    YY.exports = bY(7643)()
  },
  7646: YY => {
    YY.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  9416: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      default: () => pY
    });
    var lY = bY(1968),
      HY = bY(1900),
      vY = bY(1517),
      qY = bY(9419),
      BY = bY(9397),
      VY = bY(9379),
      yY = bY(1418);

    function pY() {
      const {
        t: YY
      } = (0, vY.B)(), QY = (0, lY.useNavigatePreserveSearch)();
      return (0, BY.d)(), (0, yY.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, yY.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, yY.jsx)(HY.c, {
            onClick: () => {
              QY(VY.O)
            },
            children: YY("shaderPackListing:backToPacks")
          })
        }), (0, yY.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: YY("shaderPackListing:publishTitle")
        }), (0, yY.jsx)(qY.ShaderPackPublishForm, {
          existing: null,
          onPublished: YY => {
            QY((0, VY.S)(YY.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);