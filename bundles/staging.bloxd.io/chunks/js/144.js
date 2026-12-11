export const id = 144;
export const ids = [144, 688];
export const modules = {
  7367: (xx, Ex, Hx) => {
    var Kx = Hx(7370);

    function rx() {}

    function vx() {}
    vx.resetWarningCache = rx, xx.exports = function() {
      function xx(xx, Ex, Hx, rx, vx, Bx) {
        if (Bx !== Kx) {
          var ox = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw ox.name = "Invariant Violation", ox
        }
      }

      function Ex() {
        return xx
      }
      xx.isRequired = xx;
      var Hx = {
        array: xx,
        bigint: xx,
        bool: xx,
        func: xx,
        number: xx,
        object: xx,
        string: xx,
        symbol: xx,
        any: xx,
        arrayOf: Ex,
        element: xx,
        elementType: xx,
        instanceOf: Ex,
        node: xx,
        objectOf: Ex,
        oneOf: Ex,
        oneOfType: Ex,
        shape: Ex,
        exact: Ex,
        checkPropTypes: vx,
        resetWarningCache: rx
      };
      return Hx.PropTypes = Hx, Hx
    }
  },
  7360: (xx, Ex, Hx) => {
    xx.exports = Hx(7367)()
  },
  7370: xx => {
    xx.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  9005: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => Tx
    });
    var Kx = Hx(1845),
      rx = Hx(1772),
      vx = Hx(1391),
      Bx = Hx(9013),
      ox = Hx(8991),
      fx = Hx(8972),
      cx = Hx(1482);

    function Tx() {
      const {
        t: xx
      } = (0, vx.J)(), Ex = (0, Kx.useNavigatePreserveSearch)();
      return (0, ox.e)(), (0, cx.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, cx.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, cx.jsx)(rx.c, {
            onClick: () => {
              Ex(fx.db)
            },
            children: xx("shaderPackListing:backToPacks")
          })
        }), (0, cx.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: xx("shaderPackListing:publishTitle")
        }), (0, cx.jsx)(Bx.ShaderPackPublishForm, {
          existing: null,
          onPublished: xx => {
            Ex((0, fx.ib)(xx.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);