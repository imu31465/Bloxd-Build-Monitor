export const id = 147;
export const ids = [147, 711];
export const modules = {
  7603: (pp, op, gp) => {
    var Zp = gp(7610);

    function Tp() {}

    function zp() {}
    zp.resetWarningCache = Tp, pp.exports = function() {
      function pp(pp, op, gp, Tp, zp, Op) {
        if (Op !== Zp) {
          var Dp = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Dp.name = "Invariant Violation", Dp
        }
      }

      function op() {
        return pp
      }
      pp.isRequired = pp;
      var gp = {
        array: pp,
        bigint: pp,
        bool: pp,
        func: pp,
        number: pp,
        object: pp,
        string: pp,
        symbol: pp,
        any: pp,
        arrayOf: op,
        element: pp,
        elementType: pp,
        instanceOf: op,
        node: pp,
        objectOf: op,
        oneOf: op,
        oneOfType: op,
        shape: op,
        exact: op,
        checkPropTypes: zp,
        resetWarningCache: Tp
      };
      return gp.PropTypes = gp, gp
    }
  },
  7600: (pp, op, gp) => {
    pp.exports = gp(7603)()
  },
  7610: pp => {
    pp.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  9260: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => Ip
    });
    var Zp = gp(2023),
      Tp = gp(1954),
      zp = gp(1521),
      Op = gp(9264),
      Dp = gp(9241),
      ap = gp(9224),
      Bp = gp(1620);

    function Ip() {
      const {
        t: pp
      } = (0, zp.D)(), op = (0, Zp.useNavigatePreserveSearch)();
      return (0, Dp.d)(), (0, Bp.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, Bp.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, Bp.jsx)(Tp.b, {
            onClick: () => {
              op(ap.Q)
            },
            children: pp("shaderPackListing:backToPacks")
          })
        }), (0, Bp.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: pp("shaderPackListing:publishTitle")
        }), (0, Bp.jsx)(Op.ShaderPackPublishForm, {
          existing: null,
          onPublished: pp => {
            op((0, ap.T)(pp.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);