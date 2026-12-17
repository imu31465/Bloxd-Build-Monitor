export const id = 160;
export const ids = [160, 727];
export const modules = {
  7911: (OO, DO, MO) => {
    var TO = MO(7919);

    function SO() {}

    function HO() {}
    HO.resetWarningCache = SO, OO.exports = function() {
      function OO(OO, DO, MO, SO, HO, IO) {
        if (IO !== TO) {
          var uO = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw uO.name = "Invariant Violation", uO
        }
      }

      function DO() {
        return OO
      }
      OO.isRequired = OO;
      var MO = {
        array: OO,
        bigint: OO,
        bool: OO,
        func: OO,
        number: OO,
        object: OO,
        string: OO,
        symbol: OO,
        any: OO,
        arrayOf: DO,
        element: OO,
        elementType: OO,
        instanceOf: DO,
        node: OO,
        objectOf: DO,
        oneOf: DO,
        oneOfType: DO,
        shape: DO,
        exact: DO,
        checkPropTypes: HO,
        resetWarningCache: SO
      };
      return MO.PropTypes = MO, MO
    }
  },
  7908: (OO, DO, MO) => {
    OO.exports = MO(7911)()
  },
  7919: OO => {
    OO.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  10033: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => QO
    });
    var TO = MO(2005),
      SO = MO(6557),
      HO = MO(1489),
      IO = MO(10039),
      uO = MO(10015),
      kO = MO(7815),
      aO = MO(1386);

    function QO() {
      const {
        t: OO
      } = (0, HO.E)(), DO = (0, TO.useNavigatePreserveSearch)();
      return (0, uO.b)(), (0, aO.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, aO.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, aO.jsx)(SO.d, {
            onClick: () => {
              DO(kO.V)
            },
            children: OO("shaderPackListing:backToPacks")
          })
        }), (0, aO.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: OO("shaderPackListing:publishTitle")
        }), (0, aO.jsx)(IO.ShaderPackPublishForm, {
          existing: null,
          onPublished: OO => {
            DO((0, kO.$)(OO.packId), {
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