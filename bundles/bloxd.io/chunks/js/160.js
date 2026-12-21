export const id = 160;
export const ids = [160, 730];
export const modules = {
  8001: (kk, Rk, jk) => {
    var rk = jk(8010);

    function Yk() {}

    function Qk() {}
    Qk.resetWarningCache = Yk, kk.exports = function() {
      function kk(kk, Rk, jk, Yk, Qk, wk) {
        if (wk !== rk) {
          var Tk = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Tk.name = "Invariant Violation", Tk
        }
      }

      function Rk() {
        return kk
      }
      kk.isRequired = kk;
      var jk = {
        array: kk,
        bigint: kk,
        bool: kk,
        func: kk,
        number: kk,
        object: kk,
        string: kk,
        symbol: kk,
        any: kk,
        arrayOf: Rk,
        element: kk,
        elementType: kk,
        instanceOf: Rk,
        node: kk,
        objectOf: Rk,
        oneOf: Rk,
        oneOfType: Rk,
        shape: Rk,
        exact: Rk,
        checkPropTypes: Qk,
        resetWarningCache: Yk
      };
      return jk.PropTypes = jk, jk
    }
  },
  7994: (kk, Rk, jk) => {
    kk.exports = jk(8001)()
  },
  8010: kk => {
    kk.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  10086: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => Uk
    });
    var rk = jk(2034),
      Yk = jk(6591),
      Qk = jk(1528),
      wk = jk(10088),
      Tk = jk(10068),
      ck = jk(7887),
      yk = jk(1413);

    function Uk() {
      const {
        t: kk
      } = (0, Qk.D)(), Rk = (0, rk.useNavigatePreserveSearch)();
      return (0, Tk.e)(), (0, yk.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, yk.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, yk.jsx)(Yk.b, {
            onClick: () => {
              Rk(ck.X)
            },
            children: kk("shaderPackListing:backToPacks")
          })
        }), (0, yk.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: kk("shaderPackListing:publishTitle")
        }), (0, yk.jsx)(wk.ShaderPackPublishForm, {
          existing: null,
          onPublished: kk => {
            Rk((0, ck.$)(kk.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);