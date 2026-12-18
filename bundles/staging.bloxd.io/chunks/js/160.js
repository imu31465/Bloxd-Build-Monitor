export const id = 160;
export const ids = [160, 730];
export const modules = {
  8075: (ee, Pe, Ne) => {
    var Me = Ne(8081);

    function qe() {}

    function ye() {}
    ye.resetWarningCache = qe, ee.exports = function() {
      function ee(ee, Pe, Ne, qe, ye, Ye) {
        if (Ye !== Me) {
          var te = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw te.name = "Invariant Violation", te
        }
      }

      function Pe() {
        return ee
      }
      ee.isRequired = ee;
      var Ne = {
        array: ee,
        bigint: ee,
        bool: ee,
        func: ee,
        number: ee,
        object: ee,
        string: ee,
        symbol: ee,
        any: ee,
        arrayOf: Pe,
        element: ee,
        elementType: ee,
        instanceOf: Pe,
        node: ee,
        objectOf: Pe,
        oneOf: Pe,
        oneOfType: Pe,
        shape: Pe,
        exact: Pe,
        checkPropTypes: ye,
        resetWarningCache: qe
      };
      return Ne.PropTypes = Ne, Ne
    }
  },
  8068: (ee, Pe, Ne) => {
    ee.exports = Ne(8075)()
  },
  8081: ee => {
    ee.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  10191: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => Qe
    });
    var Me = Ne(2028),
      qe = Ne(6617),
      ye = Ne(1535),
      Ye = Ne(10195),
      te = Ne(10179),
      le = Ne(7938),
      se = Ne(1411);

    function Qe() {
      const {
        t: ee
      } = (0, ye.D)(), Pe = (0, Me.useNavigatePreserveSearch)();
      return (0, te.b)(), (0, se.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, se.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, se.jsx)(qe.b, {
            onClick: () => {
              Pe(le.Z)
            },
            children: ee("shaderPackListing:backToPacks")
          })
        }), (0, se.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: ee("shaderPackListing:publishTitle")
        }), (0, se.jsx)(Ye.ShaderPackPublishForm, {
          existing: null,
          onPublished: ee => {
            Pe((0, le.fb)(ee.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);