export const id = 155;
export const ids = [155, 724];
export const modules = {
  7736: (DD, JD, FD) => {
    var kD = FD(7739);

    function sD() {}

    function UD() {}
    UD.resetWarningCache = sD, DD.exports = function() {
      function DD(DD, JD, FD, sD, UD, xD) {
        if (xD !== kD) {
          var dD = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw dD.name = "Invariant Violation", dD
        }
      }

      function JD() {
        return DD
      }
      DD.isRequired = DD;
      var FD = {
        array: DD,
        bigint: DD,
        bool: DD,
        func: DD,
        number: DD,
        object: DD,
        string: DD,
        symbol: DD,
        any: DD,
        arrayOf: JD,
        element: DD,
        elementType: DD,
        instanceOf: JD,
        node: DD,
        objectOf: JD,
        oneOf: JD,
        oneOfType: JD,
        shape: JD,
        exact: JD,
        checkPropTypes: UD,
        resetWarningCache: sD
      };
      return FD.PropTypes = FD, FD
    }
  },
  7727: (DD, JD, FD) => {
    DD.exports = FD(7736)()
  },
  7739: DD => {
    DD.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  9458: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => zD
    });
    var kD = FD(1942),
      sD = FD(6352),
      UD = FD(1447),
      xD = FD(9462),
      dD = FD(9436),
      uD = FD(7630),
      pD = FD(1349);

    function zD() {
      const {
        t: DD
      } = (0, UD.I)(), JD = (0, kD.useNavigatePreserveSearch)();
      return (0, dD.b)(), (0, pD.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, pD.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, pD.jsx)(sD.d, {
            onClick: () => {
              JD(uD.$)
            },
            children: DD("shaderPackListing:backToPacks")
          })
        }), (0, pD.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: DD("shaderPackListing:publishTitle")
        }), (0, pD.jsx)(xD.ShaderPackPublishForm, {
          existing: null,
          onPublished: DD => {
            JD((0, uD.eb)(DD.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);