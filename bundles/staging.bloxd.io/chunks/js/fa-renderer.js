/*! For license information please see bvbs3a.fa-renderer.9949d76e.chunk.js.LICENSE.txt */
export const id = 43;
export const ids = [43];
export const modules = {
  9217: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      FontAwesomeIcon: () => Ax
    });
    var Kx = Hx(9208),
      rx = Hx(7360),
      vx = Hx.n(rx),
      Bx = Hx(76);

    function ox(xx, Ex) {
      (null == Ex || Ex > xx.length) && (Ex = xx.length);
      for (var Hx = 0, Kx = Array(Ex); Hx < Ex; Hx++) Kx[Hx] = xx[Hx];
      return Kx
    }

    function fx(xx, Ex, Hx) {
      return (Ex = function(xx) {
        var Ex = function(xx, Ex) {
          if ("object" != typeof xx || !xx) return xx;
          var Hx = xx[Symbol.toPrimitive];
          if (void 0 !== Hx) {
            var Kx = Hx.call(xx, Ex || "default");
            if ("object" != typeof Kx) return Kx;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Ex ? String : Number)(xx)
        }(xx, "string");
        return "symbol" == typeof Ex ? Ex : Ex + ""
      }(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function cx(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function Tx(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? cx(Object(Hx), !0).forEach((function(Ex) {
          fx(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : cx(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function px(xx, Ex) {
      return function(xx) {
        if (Array.isArray(xx)) return xx
      }(xx) || function(xx, Ex) {
        var Hx = null == xx ? null : "undefined" != typeof Symbol && xx[Symbol.iterator] || xx["@@iterator"];
        if (null != Hx) {
          var Kx, rx, vx, Bx, ox = [],
            fx = !0,
            cx = !1;
          try {
            if (vx = (Hx = Hx.call(xx)).next, 0 === Ex) {
              if (Object(Hx) !== Hx) return;
              fx = !1
            } else
              for (; !(fx = (Kx = vx.call(Hx)).done) && (ox.push(Kx.value), ox.length !== Ex); fx = !0);
          } catch (xx) {
            cx = !0, rx = xx
          } finally {
            try {
              if (!fx && null != Hx.return && (Bx = Hx.return(), Object(Bx) !== Bx)) return
            } finally {
              if (cx) throw rx
            }
          }
          return ox
        }
      }(xx, Ex) || Zx(xx, Ex) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function hx(xx) {
      return function(xx) {
        if (Array.isArray(xx)) return ox(xx)
      }(xx) || function(xx) {
        if ("undefined" != typeof Symbol && null != xx[Symbol.iterator] || null != xx["@@iterator"]) return Array.from(xx)
      }(xx) || Zx(xx) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Px(xx) {
      return Px = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, Px(xx)
    }

    function Zx(xx, Ex) {
      if (xx) {
        if ("string" == typeof xx) return ox(xx, Ex);
        var Hx = {}.toString.call(xx).slice(8, -1);
        return "Object" === Hx && xx.constructor && (Hx = xx.constructor.name), "Map" === Hx || "Set" === Hx ? Array.from(xx) : "Arguments" === Hx || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Hx) ? ox(xx, Ex) : void 0
      }
    }
    var jx;
    try {
      var Yx = Hx(9220);
      jx = Yx.version
    } catch (Qx) {
      jx = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function Sx(xx) {
      var Ex = xx.beat,
        Hx = xx.fade,
        Kx = xx.beatFade,
        rx = xx.bounce,
        vx = xx.shake,
        Bx = xx.flash,
        ox = xx.spin,
        cx = xx.spinPulse,
        Tx = xx.spinReverse,
        hx = xx.pulse,
        Px = xx.fixedWidth,
        Zx = xx.inverse,
        Yx = xx.border,
        Sx = xx.listItem,
        dx = xx.flip,
        Gx = xx.size,
        ux = xx.rotation,
        ax = xx.pull,
        Rx = xx.swapOpacity,
        tx = xx.rotateBy,
        Ax = xx.widthAuto,
        bx = function(xx, Ex) {
          for (var Hx = px(xx.split("-"), 2), Kx = Hx[0], rx = Hx[1], vx = px(Ex.split("-"), 2), Bx = vx[0], ox = vx[1], fx = Kx.split("."), cx = Bx.split("."), Tx = 0; Tx < Math.max(fx.length, cx.length); Tx++) {
            var hx = fx[Tx] || "0",
              Px = cx[Tx] || "0",
              Zx = parseInt(hx, 10),
              jx = parseInt(Px, 10);
            if (Zx !== jx) return Zx > jx
          }
          for (var Yx = 0; Yx < Math.max(fx.length, cx.length); Yx++) {
            var Sx = fx[Yx] || "0",
              dx = cx[Yx] || "0";
            if (Sx !== dx && Sx.length !== dx.length) return Sx.length < dx.length
          }
          return !(rx && !ox)
        }(jx, "7.0.0"),
        Qx = fx(fx(fx(fx(fx(fx({
          "fa-beat": Ex,
          "fa-fade": Hx,
          "fa-beat-fade": Kx,
          "fa-bounce": rx,
          "fa-shake": vx,
          "fa-flash": Bx,
          "fa-spin": ox,
          "fa-spin-reverse": Tx,
          "fa-spin-pulse": cx,
          "fa-pulse": hx,
          "fa-fw": Px,
          "fa-inverse": Zx,
          "fa-border": Yx,
          "fa-li": Sx,
          "fa-flip": !0 === dx,
          "fa-flip-horizontal": "horizontal" === dx || "both" === dx,
          "fa-flip-vertical": "vertical" === dx || "both" === dx
        }, "fa-".concat(Gx), "undefined" !== typeof Gx && null !== Gx), "fa-rotate-".concat(ux), "undefined" !== typeof ux && null !== ux && 0 !== ux), "fa-pull-".concat(ax), "undefined" !== typeof ax && null !== ax), "fa-swap-opacity", Rx), "fa-rotate-by", bx && tx), "fa-width-auto", bx && Ax);
      return Object.keys(Qx).map((function(xx) {
        return Qx[xx] ? xx : null
      })).filter((function(xx) {
        return xx
      }))
    }

    function dx(xx) {
      return Ex = xx, (Ex -= 0) === Ex ? xx : (xx = xx.replace(/[\-_\s]+(.)?/g, (function(xx, Ex) {
        return Ex ? Ex.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + xx.substr(1);
      var Ex
    }
    var Gx = ["style"];
    var ux = !1;
    try {
      ux = !0
    } catch (Qx) {}

    function ax(xx) {
      return xx && "object" === Px(xx) && xx.prefix && xx.iconName && xx.icon ? xx : Kx.parse.icon ? Kx.parse.icon(xx) : null === xx ? null : xx && "object" === Px(xx) && xx.prefix && xx.iconName ? xx : Array.isArray(xx) && 2 === xx.length ? {
        prefix: xx[0],
        iconName: xx[1]
      } : "string" === typeof xx ? {
        prefix: "fas",
        iconName: xx
      } : void 0
    }

    function Rx(xx, Ex) {
      return Array.isArray(Ex) && Ex.length > 0 || !Array.isArray(Ex) && Ex ? fx({}, xx, Ex) : {}
    }
    var tx = {
        border: !1,
        className: "",
        mask: null,
        maskId: null,
        fixedWidth: !1,
        inverse: !1,
        flip: !1,
        icon: null,
        listItem: !1,
        pull: null,
        pulse: !1,
        rotation: null,
        rotateBy: !1,
        size: null,
        spin: !1,
        spinPulse: !1,
        spinReverse: !1,
        beat: !1,
        fade: !1,
        beatFade: !1,
        bounce: !1,
        shake: !1,
        symbol: !1,
        title: "",
        titleId: null,
        transform: null,
        swapOpacity: !1,
        widthAuto: !1
      },
      Ax = Bx.forwardRef((function(xx, Ex) {
        var Hx = Tx(Tx({}, tx), xx),
          rx = Hx.icon,
          vx = Hx.mask,
          Bx = Hx.symbol,
          ox = Hx.className,
          fx = Hx.title,
          cx = Hx.titleId,
          px = Hx.maskId,
          Px = ax(rx),
          Zx = Rx("classes", [].concat(hx(Sx(Hx)), hx((ox || "").split(" ")))),
          jx = Rx("transform", "string" === typeof Hx.transform ? Kx.parse.transform(Hx.transform) : Hx.transform),
          Yx = Rx("mask", ax(vx)),
          dx = (0, Kx.icon)(Px, Tx(Tx(Tx(Tx({}, Zx), jx), Yx), {}, {
            symbol: Bx,
            title: fx,
            titleId: cx,
            maskId: px
          }));
        if (!dx) return function() {
          var xx;
          !ux && console && "function" === typeof console.error && (xx = console).error.apply(xx, arguments)
        }("Could not find icon", Px), null;
        var Gx = dx.abstract,
          Ax = {
            ref: Ex
          };
        return Object.keys(Hx).forEach((function(xx) {
          tx.hasOwnProperty(xx) || (Ax[xx] = Hx[xx])
        })), bx(Gx[0], Ax)
      }));
    Ax.displayName = "FontAwesomeIcon", Ax.propTypes = {
      beat: vx().bool,
      border: vx().bool,
      beatFade: vx().bool,
      bounce: vx().bool,
      className: vx().string,
      fade: vx().bool,
      flash: vx().bool,
      mask: vx().oneOfType([vx().object, vx().array, vx().string]),
      maskId: vx().string,
      fixedWidth: vx().bool,
      inverse: vx().bool,
      flip: vx().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: vx().oneOfType([vx().object, vx().array, vx().string]),
      listItem: vx().bool,
      pull: vx().oneOf(["right", "left"]),
      pulse: vx().bool,
      rotation: vx().oneOf([0, 90, 180, 270]),
      rotateBy: vx().bool,
      shake: vx().bool,
      size: vx().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: vx().bool,
      spinPulse: vx().bool,
      spinReverse: vx().bool,
      symbol: vx().oneOfType([vx().bool, vx().string]),
      title: vx().string,
      titleId: vx().string,
      transform: vx().oneOfType([vx().string, vx().object]),
      swapOpacity: vx().bool,
      widthAuto: vx().bool
    };
    var bx = function xx(Ex, Hx) {
      var Kx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof Hx) return Hx;
      var rx = (Hx.children || []).map((function(Hx) {
          return xx(Ex, Hx)
        })),
        vx = Object.keys(Hx.attributes || {}).reduce((function(xx, Ex) {
          var Kx = Hx.attributes[Ex];
          switch (Ex) {
            case "class":
              xx.attrs.className = Kx, delete Hx.attributes.class;
              break;
            case "style":
              xx.attrs.style = Kx.split(";").map((function(xx) {
                return xx.trim()
              })).filter((function(xx) {
                return xx
              })).reduce((function(xx, Ex) {
                var Hx, Kx = Ex.indexOf(":"),
                  rx = dx(Ex.slice(0, Kx)),
                  vx = Ex.slice(Kx + 1).trim();
                return rx.startsWith("webkit") ? xx[(Hx = rx, Hx.charAt(0).toUpperCase() + Hx.slice(1))] = vx : xx[rx] = vx, xx
              }), {});
              break;
            default:
              0 === Ex.indexOf("aria-") || 0 === Ex.indexOf("data-") ? xx.attrs[Ex.toLowerCase()] = Kx : xx.attrs[dx(Ex)] = Kx
          }
          return xx
        }), {
          attrs: {}
        }),
        Bx = Kx.style,
        ox = void 0 === Bx ? {} : Bx,
        fx = function(xx, Ex) {
          if (null == xx) return {};
          var Hx, Kx, rx = function(xx, Ex) {
            if (null == xx) return {};
            var Hx = {};
            for (var Kx in xx)
              if ({}.hasOwnProperty.call(xx, Kx)) {
                if (-1 !== Ex.indexOf(Kx)) continue;
                Hx[Kx] = xx[Kx]
              } return Hx
          }(xx, Ex);
          if (Object.getOwnPropertySymbols) {
            var vx = Object.getOwnPropertySymbols(xx);
            for (Kx = 0; Kx < vx.length; Kx++) Hx = vx[Kx], -1 === Ex.indexOf(Hx) && {}.propertyIsEnumerable.call(xx, Hx) && (rx[Hx] = xx[Hx])
          }
          return rx
        }(Kx, Gx);
      return vx.attrs.style = Tx(Tx({}, vx.attrs.style), ox), Ex.apply(void 0, [Hx.tag, Tx(Tx({}, vx.attrs), fx)].concat(hx(rx)))
    }.bind(null, Bx.createElement)
  },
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
  9208: (xx, Ex, Hx) => {
    function Kx(xx, Ex) {
      (null == Ex || Ex > xx.length) && (Ex = xx.length);
      for (var Hx = 0, Kx = Array(Ex); Hx < Ex; Hx++) Kx[Hx] = xx[Hx];
      return Kx
    }

    function rx(xx, Ex) {
      for (var Hx = 0; Hx < Ex.length; Hx++) {
        var Kx = Ex[Hx];
        Kx.enumerable = Kx.enumerable || !1, Kx.configurable = !0, "value" in Kx && (Kx.writable = !0), Object.defineProperty(xx, px(Kx.key), Kx)
      }
    }

    function vx(xx, Ex) {
      var Hx = "undefined" != typeof Symbol && xx[Symbol.iterator] || xx["@@iterator"];
      if (!Hx) {
        if (Array.isArray(xx) || (Hx = Px(xx)) || Ex && xx && "number" == typeof xx.length) {
          Hx && (xx = Hx);
          var Kx = 0,
            rx = function() {};
          return {
            s: rx,
            n: function() {
              return Kx >= xx.length ? {
                done: !0
              } : {
                done: !1,
                value: xx[Kx++]
              }
            },
            e: function(xx) {
              throw xx
            },
            f: rx
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var vx, Bx = !0,
        ox = !1;
      return {
        s: function() {
          Hx = Hx.call(xx)
        },
        n: function() {
          var xx = Hx.next();
          return Bx = xx.done, xx
        },
        e: function(xx) {
          ox = !0, vx = xx
        },
        f: function() {
          try {
            Bx || null == Hx.return || Hx.return()
          } finally {
            if (ox) throw vx
          }
        }
      }
    }

    function Bx(xx, Ex, Hx) {
      return (Ex = px(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function ox(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function fx(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? ox(Object(Hx), !0).forEach((function(Ex) {
          Bx(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : ox(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function cx(xx, Ex) {
      return function(xx) {
        if (Array.isArray(xx)) return xx
      }(xx) || function(xx, Ex) {
        var Hx = null == xx ? null : "undefined" != typeof Symbol && xx[Symbol.iterator] || xx["@@iterator"];
        if (null != Hx) {
          var Kx, rx, vx, Bx, ox = [],
            fx = !0,
            cx = !1;
          try {
            if (vx = (Hx = Hx.call(xx)).next, 0 === Ex) {
              if (Object(Hx) !== Hx) return;
              fx = !1
            } else
              for (; !(fx = (Kx = vx.call(Hx)).done) && (ox.push(Kx.value), ox.length !== Ex); fx = !0);
          } catch (xx) {
            cx = !0, rx = xx
          } finally {
            try {
              if (!fx && null != Hx.return && (Bx = Hx.return(), Object(Bx) !== Bx)) return
            } finally {
              if (cx) throw rx
            }
          }
          return ox
        }
      }(xx, Ex) || Px(xx, Ex) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Tx(xx) {
      return function(xx) {
        if (Array.isArray(xx)) return Kx(xx)
      }(xx) || function(xx) {
        if ("undefined" != typeof Symbol && null != xx[Symbol.iterator] || null != xx["@@iterator"]) return Array.from(xx)
      }(xx) || Px(xx) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function px(xx) {
      var Ex = function(xx, Ex) {
        if ("object" != typeof xx || !xx) return xx;
        var Hx = xx[Symbol.toPrimitive];
        if (void 0 !== Hx) {
          var Kx = Hx.call(xx, Ex || "default");
          if ("object" != typeof Kx) return Kx;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Ex ? String : Number)(xx)
      }(xx, "string");
      return "symbol" == typeof Ex ? Ex : Ex + ""
    }

    function hx(xx) {
      return hx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, hx(xx)
    }

    function Px(xx, Ex) {
      if (xx) {
        if ("string" == typeof xx) return Kx(xx, Ex);
        var Hx = {}.toString.call(xx).slice(8, -1);
        return "Object" === Hx && xx.constructor && (Hx = xx.constructor.name), "Map" === Hx || "Set" === Hx ? Array.from(xx) : "Arguments" === Hx || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Hx) ? Kx(xx, Ex) : void 0
      }
    }
    Hx.r(Ex), Hx.d(Ex, {
      api: () => zH,
      config: () => Hr,
      counter: () => pr,
      dom: () => rr,
      findIconDefinition: () => Br,
      icon: () => fr,
      layer: () => cr,
      library: () => Kr,
      noAuto: () => Er,
      parse: () => vr,
      text: () => Tr,
      toHtml: () => or
    });
    var Zx = function() {},
      jx = {},
      Yx = {},
      Sx = null,
      dx = {
        mark: Zx,
        measure: Zx
      };
    try {
      "undefined" !== typeof window && (jx = window), "undefined" !== typeof document && (Yx = document), "undefined" !== typeof MutationObserver && (Sx = MutationObserver), "undefined" !== typeof performance && (dx = performance)
    } catch (ex) {}
    var Gx, ux, ax = (jx.navigator || {}).userAgent,
      Rx = void 0 === ax ? "" : ax,
      tx = jx,
      Ax = Yx,
      bx = Sx,
      Qx = dx,
      nx = (tx.document, !!Ax.documentElement && !!Ax.head && "function" === typeof Ax.addEventListener && "function" === typeof Ax.createElement),
      wx = ~Rx.indexOf("MSIE") || ~Rx.indexOf("Trident/"),
      Dx = {
        classic: {
          fa: "solid",
          fas: "solid",
          "fa-solid": "solid",
          far: "regular",
          "fa-regular": "regular",
          fal: "light",
          "fa-light": "light",
          fat: "thin",
          "fa-thin": "thin",
          fab: "brands",
          "fa-brands": "brands"
        },
        duotone: {
          fa: "solid",
          fad: "solid",
          "fa-solid": "solid",
          "fa-duotone": "solid",
          fadr: "regular",
          "fa-regular": "regular",
          fadl: "light",
          "fa-light": "light",
          fadt: "thin",
          "fa-thin": "thin"
        },
        sharp: {
          fa: "solid",
          fass: "solid",
          "fa-solid": "solid",
          fasr: "regular",
          "fa-regular": "regular",
          fasl: "light",
          "fa-light": "light",
          fast: "thin",
          "fa-thin": "thin"
        },
        "sharp-duotone": {
          fa: "solid",
          fasds: "solid",
          "fa-solid": "solid",
          fasdr: "regular",
          "fa-regular": "regular",
          fasdl: "light",
          "fa-light": "light",
          fasdt: "thin",
          "fa-thin": "thin"
        },
        slab: {
          "fa-regular": "regular",
          faslr: "regular"
        },
        "slab-press": {
          "fa-regular": "regular",
          faslpr: "regular"
        },
        thumbprint: {
          "fa-light": "light",
          fatl: "light"
        },
        whiteboard: {
          "fa-semibold": "semibold",
          fawsb: "semibold"
        },
        notdog: {
          "fa-solid": "solid",
          fans: "solid"
        },
        "notdog-duo": {
          "fa-solid": "solid",
          fands: "solid"
        },
        etch: {
          "fa-solid": "solid",
          faes: "solid"
        },
        graphite: {
          "fa-thin": "thin",
          fagt: "thin"
        },
        jelly: {
          "fa-regular": "regular",
          fajr: "regular"
        },
        "jelly-fill": {
          "fa-regular": "regular",
          fajfr: "regular"
        },
        "jelly-duo": {
          "fa-regular": "regular",
          fajdr: "regular"
        },
        chisel: {
          "fa-regular": "regular",
          facr: "regular"
        },
        utility: {
          "fa-semibold": "semibold",
          fausb: "semibold"
        },
        "utility-duo": {
          "fa-semibold": "semibold",
          faudsb: "semibold"
        },
        "utility-fill": {
          "fa-semibold": "semibold",
          faufsb: "semibold"
        }
      },
      Fx = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      Xx = "classic",
      qx = "duotone",
      gx = "sharp",
      Vx = "sharp-duotone",
      Ix = "chisel",
      lx = "etch",
      yx = "graphite",
      Ux = "jelly",
      kx = "jelly-duo",
      Mx = "jelly-fill",
      Jx = "notdog",
      ex = "notdog-duo",
      mx = "slab",
      Lx = "slab-press",
      Ox = "thumbprint",
      Wx = "utility",
      ix = "utility-duo",
      zx = "utility-fill",
      Nx = "whiteboard",
      Cx = [Xx, qx, gx, Vx, Ix, lx, yx, Ux, kx, Mx, Jx, ex, mx, Lx, Ox, Wx, ix, zx, Nx],
      sx = (Bx(Bx(Bx(Bx(Bx(Bx(Bx(Bx(Bx(Bx(Gx = {}, Xx, "Classic"), qx, "Duotone"), gx, "Sharp"), Vx, "Sharp Duotone"), Ix, "Chisel"), lx, "Etch"), yx, "Graphite"), Ux, "Jelly"), kx, "Jelly Duo"), Mx, "Jelly Fill"), Bx(Bx(Bx(Bx(Bx(Bx(Bx(Bx(Bx(Gx, Jx, "Notdog"), ex, "Notdog Duo"), mx, "Slab"), Lx, "Slab Press"), Ox, "Thumbprint"), Wx, "Utility"), ix, "Utility Duo"), zx, "Utility Fill"), Nx, "Whiteboard"), new Map([
        ["classic", {
          defaultShortPrefixId: "fas",
          defaultStyleId: "solid",
          styleIds: ["solid", "regular", "light", "thin", "brands"],
          futureStyleIds: [],
          defaultFontWeight: 900
        }],
        ["duotone", {
          defaultShortPrefixId: "fad",
          defaultStyleId: "solid",
          styleIds: ["solid", "regular", "light", "thin"],
          futureStyleIds: [],
          defaultFontWeight: 900
        }],
        ["sharp", {
          defaultShortPrefixId: "fass",
          defaultStyleId: "solid",
          styleIds: ["solid", "regular", "light", "thin"],
          futureStyleIds: [],
          defaultFontWeight: 900
        }],
        ["sharp-duotone", {
          defaultShortPrefixId: "fasds",
          defaultStyleId: "solid",
          styleIds: ["solid", "regular", "light", "thin"],
          futureStyleIds: [],
          defaultFontWeight: 900
        }],
        ["chisel", {
          defaultShortPrefixId: "facr",
          defaultStyleId: "regular",
          styleIds: ["regular"],
          futureStyleIds: [],
          defaultFontWeight: 400
        }],
        ["etch", {
          defaultShortPrefixId: "faes",
          defaultStyleId: "solid",
          styleIds: ["solid"],
          futureStyleIds: [],
          defaultFontWeight: 900
        }],
        ["graphite", {
          defaultShortPrefixId: "fagt",
          defaultStyleId: "thin",
          styleIds: ["thin"],
          futureStyleIds: [],
          defaultFontWeight: 100
        }],
        ["jelly", {
          defaultShortPrefixId: "fajr",
          defaultStyleId: "regular",
          styleIds: ["regular"],
          futureStyleIds: [],
          defaultFontWeight: 400
        }],
        ["jelly-duo", {
          defaultShortPrefixId: "fajdr",
          defaultStyleId: "regular",
          styleIds: ["regular"],
          futureStyleIds: [],
          defaultFontWeight: 400
        }],
        ["jelly-fill", {
          defaultShortPrefixId: "fajfr",
          defaultStyleId: "regular",
          styleIds: ["regular"],
          futureStyleIds: [],
          defaultFontWeight: 400
        }],
        ["notdog", {
          defaultShortPrefixId: "fans",
          defaultStyleId: "solid",
          styleIds: ["solid"],
          futureStyleIds: [],
          defaultFontWeight: 900
        }],
        ["notdog-duo", {
          defaultShortPrefixId: "fands",
          defaultStyleId: "solid",
          styleIds: ["solid"],
          futureStyleIds: [],
          defaultFontWeight: 900
        }],
        ["slab", {
          defaultShortPrefixId: "faslr",
          defaultStyleId: "regular",
          styleIds: ["regular"],
          futureStyleIds: [],
          defaultFontWeight: 400
        }],
        ["slab-press", {
          defaultShortPrefixId: "faslpr",
          defaultStyleId: "regular",
          styleIds: ["regular"],
          futureStyleIds: [],
          defaultFontWeight: 400
        }],
        ["thumbprint", {
          defaultShortPrefixId: "fatl",
          defaultStyleId: "light",
          styleIds: ["light"],
          futureStyleIds: [],
          defaultFontWeight: 300
        }],
        ["utility", {
          defaultShortPrefixId: "fausb",
          defaultStyleId: "semibold",
          styleIds: ["semibold"],
          futureStyleIds: [],
          defaultFontWeight: 600
        }],
        ["utility-duo", {
          defaultShortPrefixId: "faudsb",
          defaultStyleId: "semibold",
          styleIds: ["semibold"],
          futureStyleIds: [],
          defaultFontWeight: 600
        }],
        ["utility-fill", {
          defaultShortPrefixId: "faufsb",
          defaultStyleId: "semibold",
          styleIds: ["semibold"],
          futureStyleIds: [],
          defaultFontWeight: 600
        }],
        ["whiteboard", {
          defaultShortPrefixId: "fawsb",
          defaultStyleId: "semibold",
          styleIds: ["semibold"],
          futureStyleIds: [],
          defaultFontWeight: 600
        }]
      ])),
      xE = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      EE = {
        fak: "kit",
        "fa-kit": "kit"
      },
      HE = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      KE = (Bx(Bx({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      rE = {
        "kit-duotone": "fakd"
      },
      vE = "duotone-group",
      BE = "swap-opacity",
      oE = "primary",
      fE = "secondary",
      cE = (Bx(Bx(Bx(Bx(Bx(Bx(Bx(Bx(Bx(Bx(ux = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), Bx(Bx(Bx(Bx(Bx(Bx(Bx(Bx(Bx(ux, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), Bx(Bx({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        classic: {
          fab: "fa-brands",
          fad: "fa-duotone",
          fal: "fa-light",
          far: "fa-regular",
          fas: "fa-solid",
          fat: "fa-thin"
        },
        duotone: {
          fadr: "fa-regular",
          fadl: "fa-light",
          fadt: "fa-thin"
        },
        sharp: {
          fass: "fa-solid",
          fasr: "fa-regular",
          fasl: "fa-light",
          fast: "fa-thin"
        },
        "sharp-duotone": {
          fasds: "fa-solid",
          fasdr: "fa-regular",
          fasdl: "fa-light",
          fasdt: "fa-thin"
        },
        slab: {
          faslr: "fa-regular"
        },
        "slab-press": {
          faslpr: "fa-regular"
        },
        whiteboard: {
          fawsb: "fa-semibold"
        },
        thumbprint: {
          fatl: "fa-light"
        },
        notdog: {
          fans: "fa-solid"
        },
        "notdog-duo": {
          fands: "fa-solid"
        },
        etch: {
          faes: "fa-solid"
        },
        graphite: {
          fagt: "fa-thin"
        },
        jelly: {
          fajr: "fa-regular"
        },
        "jelly-fill": {
          fajfr: "fa-regular"
        },
        "jelly-duo": {
          fajdr: "fa-regular"
        },
        chisel: {
          facr: "fa-regular"
        },
        utility: {
          fausb: "fa-semibold"
        },
        "utility-duo": {
          faudsb: "fa-semibold"
        },
        "utility-fill": {
          faufsb: "fa-semibold"
        }
      }),
      TE = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      pE = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      hE = pE.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      PE = [].concat(Tx(Object.keys({
        classic: ["fas", "far", "fal", "fat", "fad"],
        duotone: ["fadr", "fadl", "fadt"],
        sharp: ["fass", "fasr", "fasl", "fast"],
        "sharp-duotone": ["fasds", "fasdr", "fasdl", "fasdt"],
        slab: ["faslr"],
        "slab-press": ["faslpr"],
        whiteboard: ["fawsb"],
        thumbprint: ["fatl"],
        notdog: ["fans"],
        "notdog-duo": ["fands"],
        etch: ["faes"],
        graphite: ["fagt"],
        jelly: ["fajr"],
        "jelly-fill": ["fajfr"],
        "jelly-duo": ["fajdr"],
        chisel: ["facr"],
        utility: ["fausb"],
        "utility-duo": ["faudsb"],
        "utility-fill": ["faufsb"]
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", vE, BE, oE, fE]).concat(pE.map((function(xx) {
        return "".concat(xx, "x")
      }))).concat(hE.map((function(xx) {
        return "w-".concat(xx)
      }))),
      ZE = "___FONT_AWESOME___",
      jE = "svg-inline--fa",
      YE = "data-fa-i2svg",
      SE = "data-fa-pseudo-element",
      dE = "data-prefix",
      GE = "data-icon",
      uE = "fontawesome-i2svg",
      aE = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      RE = ["::before", "::after", ":before", ":after"],
      tE = function() {
        try {
          return !0
        } catch (xx) {
          return !1
        }
      }();

    function AE(xx) {
      return new Proxy(xx, {
        get: function(xx, Ex) {
          return Ex in xx ? xx[Ex] : xx[Xx]
        }
      })
    }
    var bE = fx({}, Dx);
    bE[Xx] = fx(fx(fx(fx({}, {
      "fa-duotone": "duotone"
    }), Dx[Xx]), EE), HE);
    var QE = AE(bE),
      nE = fx({}, {
        chisel: {
          regular: "facr"
        },
        classic: {
          brands: "fab",
          light: "fal",
          regular: "far",
          solid: "fas",
          thin: "fat"
        },
        duotone: {
          light: "fadl",
          regular: "fadr",
          solid: "fad",
          thin: "fadt"
        },
        etch: {
          solid: "faes"
        },
        graphite: {
          thin: "fagt"
        },
        jelly: {
          regular: "fajr"
        },
        "jelly-duo": {
          regular: "fajdr"
        },
        "jelly-fill": {
          regular: "fajfr"
        },
        notdog: {
          solid: "fans"
        },
        "notdog-duo": {
          solid: "fands"
        },
        sharp: {
          light: "fasl",
          regular: "fasr",
          solid: "fass",
          thin: "fast"
        },
        "sharp-duotone": {
          light: "fasdl",
          regular: "fasdr",
          solid: "fasds",
          thin: "fasdt"
        },
        slab: {
          regular: "faslr"
        },
        "slab-press": {
          regular: "faslpr"
        },
        thumbprint: {
          light: "fatl"
        },
        utility: {
          semibold: "fausb"
        },
        "utility-duo": {
          semibold: "faudsb"
        },
        "utility-fill": {
          semibold: "faufsb"
        },
        whiteboard: {
          semibold: "fawsb"
        }
      });
    nE[Xx] = fx(fx(fx(fx({}, {
      duotone: "fad"
    }), nE[Xx]), KE), rE);
    var wE = AE(nE),
      DE = fx({}, cE);
    DE[Xx] = fx(fx({}, DE[Xx]), {
      fak: "fa-kit"
    });
    var FE = AE(DE),
      XE = fx({}, {
        classic: {
          "fa-brands": "fab",
          "fa-duotone": "fad",
          "fa-light": "fal",
          "fa-regular": "far",
          "fa-solid": "fas",
          "fa-thin": "fat"
        },
        duotone: {
          "fa-regular": "fadr",
          "fa-light": "fadl",
          "fa-thin": "fadt"
        },
        sharp: {
          "fa-solid": "fass",
          "fa-regular": "fasr",
          "fa-light": "fasl",
          "fa-thin": "fast"
        },
        "sharp-duotone": {
          "fa-solid": "fasds",
          "fa-regular": "fasdr",
          "fa-light": "fasdl",
          "fa-thin": "fasdt"
        },
        slab: {
          "fa-regular": "faslr"
        },
        "slab-press": {
          "fa-regular": "faslpr"
        },
        whiteboard: {
          "fa-semibold": "fawsb"
        },
        thumbprint: {
          "fa-light": "fatl"
        },
        notdog: {
          "fa-solid": "fans"
        },
        "notdog-duo": {
          "fa-solid": "fands"
        },
        etch: {
          "fa-solid": "faes"
        },
        graphite: {
          "fa-thin": "fagt"
        },
        jelly: {
          "fa-regular": "fajr"
        },
        "jelly-fill": {
          "fa-regular": "fajfr"
        },
        "jelly-duo": {
          "fa-regular": "fajdr"
        },
        chisel: {
          "fa-regular": "facr"
        },
        utility: {
          "fa-semibold": "fausb"
        },
        "utility-duo": {
          "fa-semibold": "faudsb"
        },
        "utility-fill": {
          "fa-semibold": "faufsb"
        }
      });
    XE[Xx] = fx(fx({}, XE[Xx]), {
      "fa-kit": "fak"
    });
    AE(XE);
    var qE = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      gE = "fa-layers-text",
      VE = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      IE = (AE(fx({}, {
        classic: {
          900: "fas",
          400: "far",
          normal: "far",
          300: "fal",
          100: "fat"
        },
        duotone: {
          900: "fad",
          400: "fadr",
          300: "fadl",
          100: "fadt"
        },
        sharp: {
          900: "fass",
          400: "fasr",
          300: "fasl",
          100: "fast"
        },
        "sharp-duotone": {
          900: "fasds",
          400: "fasdr",
          300: "fasdl",
          100: "fasdt"
        },
        slab: {
          400: "faslr"
        },
        "slab-press": {
          400: "faslpr"
        },
        whiteboard: {
          600: "fawsb"
        },
        thumbprint: {
          300: "fatl"
        },
        notdog: {
          900: "fans"
        },
        "notdog-duo": {
          900: "fands"
        },
        etch: {
          900: "faes"
        },
        graphite: {
          100: "fagt"
        },
        chisel: {
          400: "facr"
        },
        jelly: {
          400: "fajr"
        },
        "jelly-fill": {
          400: "fajfr"
        },
        "jelly-duo": {
          400: "fajdr"
        },
        utility: {
          600: "fausb"
        },
        "utility-duo": {
          600: "faudsb"
        },
        "utility-fill": {
          600: "faufsb"
        }
      })), ["class", "data-prefix", "data-icon", "data-fa-transform", "data-fa-mask"]),
      lE = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      yE = [].concat(Tx(["kit"]), Tx(PE)),
      UE = tx.FontAwesomeConfig || {};
    if (Ax && "function" === typeof Ax.querySelector) {
      [
        ["data-family-prefix", "familyPrefix"],
        ["data-css-prefix", "cssPrefix"],
        ["data-family-default", "familyDefault"],
        ["data-style-default", "styleDefault"],
        ["data-replacement-class", "replacementClass"],
        ["data-auto-replace-svg", "autoReplaceSvg"],
        ["data-auto-add-css", "autoAddCss"],
        ["data-search-pseudo-elements", "searchPseudoElements"],
        ["data-search-pseudo-elements-warnings", "searchPseudoElementsWarnings"],
        ["data-search-pseudo-elements-full-scan", "searchPseudoElementsFullScan"],
        ["data-observe-mutations", "observeMutations"],
        ["data-mutate-approach", "mutateApproach"],
        ["data-keep-original-source", "keepOriginalSource"],
        ["data-measure-performance", "measurePerformance"],
        ["data-show-missing-icons", "showMissingIcons"]
      ].forEach((function(xx) {
        var Ex = cx(xx, 2),
          Hx = Ex[0],
          Kx = Ex[1],
          rx = function(xx) {
            return "" === xx || "false" !== xx && ("true" === xx || xx)
          }(function(xx) {
            var Ex = Ax.querySelector("script[" + xx + "]");
            if (Ex) return Ex.getAttribute(xx)
          }(Hx));
        void 0 !== rx && null !== rx && (UE[Kx] = rx)
      }))
    }
    var kE = {
      styleDefault: "solid",
      familyDefault: Xx,
      cssPrefix: "fa",
      replacementClass: jE,
      autoReplaceSvg: !0,
      autoAddCss: !0,
      searchPseudoElements: !1,
      searchPseudoElementsWarnings: !0,
      searchPseudoElementsFullScan: !1,
      observeMutations: !0,
      mutateApproach: "async",
      keepOriginalSource: !0,
      measurePerformance: !1,
      showMissingIcons: !0
    };
    UE.familyPrefix && (UE.cssPrefix = UE.familyPrefix);
    var ME = fx(fx({}, kE), UE);
    ME.autoReplaceSvg || (ME.observeMutations = !1);
    var JE = {};
    Object.keys(kE).forEach((function(xx) {
      Object.defineProperty(JE, xx, {
        enumerable: !0,
        set: function(Ex) {
          ME[xx] = Ex, eE.forEach((function(xx) {
            return xx(JE)
          }))
        },
        get: function() {
          return ME[xx]
        }
      })
    })), Object.defineProperty(JE, "familyPrefix", {
      enumerable: !0,
      set: function(xx) {
        ME.cssPrefix = xx, eE.forEach((function(xx) {
          return xx(JE)
        }))
      },
      get: function() {
        return ME.cssPrefix
      }
    }), tx.FontAwesomeConfig = JE;
    var eE = [];
    var mE = 16,
      LE = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function OE() {
      for (var xx = 12, Ex = ""; xx-- > 0;) Ex += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return Ex
    }

    function WE(xx) {
      for (var Ex = [], Hx = (xx || []).length >>> 0; Hx--;) Ex[Hx] = xx[Hx];
      return Ex
    }

    function iE(xx) {
      return xx.classList ? WE(xx.classList) : (xx.getAttribute("class") || "").split(" ").filter((function(xx) {
        return xx
      }))
    }

    function zE(xx) {
      return "".concat(xx).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function NE(xx) {
      return Object.keys(xx || {}).reduce((function(Ex, Hx) {
        return Ex + "".concat(Hx, ": ").concat(xx[Hx].trim(), ";")
      }), "")
    }

    function CE(xx) {
      return xx.size !== LE.size || xx.x !== LE.x || xx.y !== LE.y || xx.rotate !== LE.rotate || xx.flipX || xx.flipY
    }

    function sE() {
      var xx = "fa",
        Ex = jE,
        Hx = JE.cssPrefix,
        Kx = JE.replacementClass,
        rx = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (Hx !== xx || Kx !== Ex) {
        var vx = new RegExp("\\.".concat(xx, "\\-"), "g"),
          Bx = new RegExp("\\--".concat(xx, "\\-"), "g"),
          ox = new RegExp("\\.".concat(Ex), "g");
        rx = rx.replace(vx, ".".concat(Hx, "-")).replace(Bx, "--".concat(Hx, "-")).replace(ox, ".".concat(Kx))
      }
      return rx
    }
    var xH = !1;

    function EH() {
      JE.autoAddCss && !xH && (! function(xx) {
        if (xx && nx) {
          var Ex = Ax.createElement("style");
          Ex.setAttribute("type", "text/css"), Ex.innerHTML = xx;
          for (var Hx = Ax.head.childNodes, Kx = null, rx = Hx.length - 1; rx > -1; rx--) {
            var vx = Hx[rx],
              Bx = (vx.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(Bx) > -1 && (Kx = vx)
          }
          Ax.head.insertBefore(Ex, Kx)
        }
      }(sE()), xH = !0)
    }
    var HH = {
        mixout: function() {
          return {
            dom: {
              css: sE,
              insertCss: EH
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              EH()
            },
            beforeI2svg: function() {
              EH()
            }
          }
        }
      },
      KH = tx || {};
    KH[ZE] || (KH[ZE] = {}), KH[ZE].styles || (KH[ZE].styles = {}), KH[ZE].hooks || (KH[ZE].hooks = {}), KH[ZE].shims || (KH[ZE].shims = []);
    var rH = KH[ZE],
      vH = [],
      BH = function() {
        Ax.removeEventListener("DOMContentLoaded", BH), oH = 1, vH.map((function(xx) {
          return xx()
        }))
      },
      oH = !1;

    function fH(xx) {
      var Ex = xx.tag,
        Hx = xx.attributes,
        Kx = void 0 === Hx ? {} : Hx,
        rx = xx.children,
        vx = void 0 === rx ? [] : rx;
      return "string" === typeof xx ? zE(xx) : "<".concat(Ex, " ").concat(function(xx) {
        return Object.keys(xx || {}).reduce((function(Ex, Hx) {
          return Ex + "".concat(Hx, '="').concat(zE(xx[Hx]), '" ')
        }), "").trim()
      }(Kx), ">").concat(vx.map(fH).join(""), "</").concat(Ex, ">")
    }

    function cH(xx, Ex, Hx) {
      if (xx && xx[Ex] && xx[Ex][Hx]) return {
        prefix: Ex,
        iconName: Hx,
        icon: xx[Ex][Hx]
      }
    }
    nx && ((oH = (Ax.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(Ax.readyState)) || Ax.addEventListener("DOMContentLoaded", BH));
    var TH = function(xx, Ex, Hx, Kx) {
      var rx, vx, Bx, ox = Object.keys(xx),
        fx = ox.length,
        cx = void 0 !== Kx ? function(xx, Ex) {
          return function(Hx, Kx, rx, vx) {
            return xx.call(Ex, Hx, Kx, rx, vx)
          }
        }(Ex, Kx) : Ex;
      for (void 0 === Hx ? (rx = 1, Bx = xx[ox[0]]) : (rx = 0, Bx = Hx); rx < fx; rx++) Bx = cx(Bx, xx[vx = ox[rx]], vx, xx);
      return Bx
    };

    function pH(xx) {
      return 1 !== Tx(xx).length ? null : xx.codePointAt(0).toString(16)
    }

    function hH(xx) {
      return Object.keys(xx).reduce((function(Ex, Hx) {
        var Kx = xx[Hx];
        return !!Kx.icon ? Ex[Kx.iconName] = Kx.icon : Ex[Hx] = Kx, Ex
      }), {})
    }

    function PH(xx, Ex) {
      var Hx = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        Kx = void 0 !== Hx && Hx,
        rx = hH(Ex);
      "function" !== typeof rH.hooks.addPack || Kx ? rH.styles[xx] = fx(fx({}, rH.styles[xx] || {}), rx) : rH.hooks.addPack(xx, hH(Ex)), "fas" === xx && PH("fa", Ex)
    }
    var ZH = rH.styles,
      jH = rH.shims,
      YH = Object.keys(FE),
      SH = YH.reduce((function(xx, Ex) {
        return xx[Ex] = Object.keys(FE[Ex]), xx
      }), {}),
      dH = null,
      GH = {},
      uH = {},
      aH = {},
      RH = {},
      tH = {};

    function AH(xx, Ex) {
      var Hx, Kx = Ex.split("-"),
        rx = Kx[0],
        vx = Kx.slice(1).join("-");
      return rx !== xx || "" === vx || (Hx = vx, ~yE.indexOf(Hx)) ? null : vx
    }
    var bH, QH = function() {
      var xx = function(xx) {
        return TH(ZH, (function(Ex, Hx, Kx) {
          return Ex[Kx] = TH(Hx, xx, {}), Ex
        }), {})
      };
      GH = xx((function(xx, Ex, Hx) {
        (Ex[3] && (xx[Ex[3]] = Hx), Ex[2]) && Ex[2].filter((function(xx) {
          return "number" === typeof xx
        })).forEach((function(Ex) {
          xx[Ex.toString(16)] = Hx
        }));
        return xx
      })), uH = xx((function(xx, Ex, Hx) {
        (xx[Hx] = Hx, Ex[2]) && Ex[2].filter((function(xx) {
          return "string" === typeof xx
        })).forEach((function(Ex) {
          xx[Ex] = Hx
        }));
        return xx
      })), tH = xx((function(xx, Ex, Hx) {
        var Kx = Ex[2];
        return xx[Hx] = Hx, Kx.forEach((function(Ex) {
          xx[Ex] = Hx
        })), xx
      }));
      var Ex = "far" in ZH || JE.autoFetchSvg,
        Hx = TH(jH, (function(xx, Hx) {
          var Kx = Hx[0],
            rx = Hx[1],
            vx = Hx[2];
          return "far" !== rx || Ex || (rx = "fas"), "string" === typeof Kx && (xx.names[Kx] = {
            prefix: rx,
            iconName: vx
          }), "number" === typeof Kx && (xx.unicodes[Kx.toString(16)] = {
            prefix: rx,
            iconName: vx
          }), xx
        }), {
          names: {},
          unicodes: {}
        });
      aH = Hx.names, RH = Hx.unicodes, dH = XH(JE.styleDefault, {
        family: JE.familyDefault
      })
    };

    function nH(xx, Ex) {
      return (GH[xx] || {})[Ex]
    }

    function wH(xx, Ex) {
      return (tH[xx] || {})[Ex]
    }

    function DH(xx) {
      return aH[xx] || {
        prefix: null,
        iconName: null
      }
    }

    function FH() {
      return dH
    }
    bH = function(xx) {
      dH = XH(xx.styleDefault, {
        family: JE.familyDefault
      })
    }, eE.push(bH), QH();

    function XH(xx) {
      var Ex = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        Hx = void 0 === Ex ? Xx : Ex,
        Kx = QE[Hx][xx];
      if (Hx === qx && !xx) return "fad";
      var rx = wE[Hx][xx] || wE[Hx][Kx],
        vx = xx in rH.styles ? xx : null;
      return rx || vx || null
    }

    function qH(xx) {
      return xx.sort().filter((function(xx, Ex, Hx) {
        return Hx.indexOf(xx) === Ex
      }))
    }
    var gH = TE.concat(xE);

    function VH(xx) {
      var Ex = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        Hx = void 0 !== Ex && Ex,
        Kx = null,
        rx = qH(xx.filter((function(xx) {
          return gH.includes(xx)
        }))),
        vx = qH(xx.filter((function(xx) {
          return !gH.includes(xx)
        }))),
        Bx = cx(rx.filter((function(xx) {
          return Kx = xx, !Fx.includes(xx)
        })), 1)[0],
        ox = void 0 === Bx ? null : Bx,
        Tx = function(xx) {
          var Ex = Xx,
            Hx = YH.reduce((function(xx, Ex) {
              return xx[Ex] = "".concat(JE.cssPrefix, "-").concat(Ex), xx
            }), {});
          return Cx.forEach((function(Kx) {
            (xx.includes(Hx[Kx]) || xx.some((function(xx) {
              return SH[Kx].includes(xx)
            }))) && (Ex = Kx)
          })), Ex
        }(rx),
        px = fx(fx({}, function(xx) {
          var Ex = [],
            Hx = null;
          return xx.forEach((function(xx) {
            var Kx = AH(JE.cssPrefix, xx);
            Kx ? Hx = Kx : xx && Ex.push(xx)
          })), {
            iconName: Hx,
            rest: Ex
          }
        }(vx)), {}, {
          prefix: XH(ox, {
            family: Tx
          })
        });
      return fx(fx(fx({}, px), function(xx) {
        var Ex = xx.values,
          Hx = xx.family,
          Kx = xx.canonical,
          rx = xx.givenPrefix,
          vx = void 0 === rx ? "" : rx,
          Bx = xx.styles,
          ox = void 0 === Bx ? {} : Bx,
          fx = xx.config,
          cx = void 0 === fx ? {} : fx,
          Tx = Hx === qx,
          px = Ex.includes("fa-duotone") || Ex.includes("fad"),
          hx = "duotone" === cx.familyDefault,
          Px = "fad" === Kx.prefix || "fa-duotone" === Kx.prefix;
        !Tx && (px || hx || Px) && (Kx.prefix = "fad");
        (Ex.includes("fa-brands") || Ex.includes("fab")) && (Kx.prefix = "fab");
        if (!Kx.prefix && IH.includes(Hx)) {
          if (Object.keys(ox).find((function(xx) {
              return lH.includes(xx)
            })) || cx.autoFetchSvg) {
            var Zx = sx.get(Hx).defaultShortPrefixId;
            Kx.prefix = Zx, Kx.iconName = wH(Kx.prefix, Kx.iconName) || Kx.iconName
          }
        }
        "fa" !== Kx.prefix && "fa" !== vx || (Kx.prefix = FH() || "fas");
        return Kx
      }({
        values: xx,
        family: Tx,
        styles: ZH,
        config: JE,
        canonical: px,
        givenPrefix: Kx
      })), function(xx, Ex, Hx) {
        var Kx = Hx.prefix,
          rx = Hx.iconName;
        if (xx || !Kx || !rx) return {
          prefix: Kx,
          iconName: rx
        };
        var vx = "fa" === Ex ? DH(rx) : {},
          Bx = wH(Kx, rx);
        rx = vx.iconName || Bx || rx, "far" !== (Kx = vx.prefix || Kx) || ZH.far || !ZH.fas || JE.autoFetchSvg || (Kx = "fas");
        return {
          prefix: Kx,
          iconName: rx
        }
      }(Hx, Kx, px))
    }
    var IH = Cx.filter((function(xx) {
        return xx !== Xx || xx !== qx
      })),
      lH = Object.keys(cE).filter((function(xx) {
        return xx !== Xx
      })).map((function(xx) {
        return Object.keys(cE[xx])
      })).flat();
    var yH = function() {
        return function(xx, Ex, Hx) {
          return Ex && rx(xx.prototype, Ex), Hx && rx(xx, Hx), Object.defineProperty(xx, "prototype", {
            writable: !1
          }), xx
        }((function xx() {
          ! function(xx, Ex) {
            if (!(xx instanceof Ex)) throw new TypeError("Cannot call a class as a function")
          }(this, xx), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var xx = this, Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
            var rx = Hx.reduce(this._pullDefinitions, {});
            Object.keys(rx).forEach((function(Ex) {
              xx.definitions[Ex] = fx(fx({}, xx.definitions[Ex] || {}), rx[Ex]), PH(Ex, rx[Ex]);
              var Hx = FE[Xx][Ex];
              Hx && PH(Hx, rx[Ex]), QH()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(xx, Ex) {
            var Hx = Ex.prefix && Ex.iconName && Ex.icon ? {
              0: Ex
            } : Ex;
            return Object.keys(Hx).map((function(Ex) {
              var Kx = Hx[Ex],
                rx = Kx.prefix,
                vx = Kx.iconName,
                Bx = Kx.icon,
                ox = Bx[2];
              xx[rx] || (xx[rx] = {}), ox.length > 0 && ox.forEach((function(Ex) {
                "string" === typeof Ex && (xx[rx][Ex] = Bx)
              })), xx[rx][vx] = Bx
            })), xx
          }
        }])
      }(),
      UH = [],
      kH = {},
      MH = {},
      JH = Object.keys(MH);

    function eH(xx, Ex) {
      for (var Hx = arguments.length, Kx = new Array(Hx > 2 ? Hx - 2 : 0), rx = 2; rx < Hx; rx++) Kx[rx - 2] = arguments[rx];
      return (kH[xx] || []).forEach((function(xx) {
        Ex = xx.apply(null, [Ex].concat(Kx))
      })), Ex
    }

    function mH(xx) {
      for (var Ex = arguments.length, Hx = new Array(Ex > 1 ? Ex - 1 : 0), Kx = 1; Kx < Ex; Kx++) Hx[Kx - 1] = arguments[Kx];
      (kH[xx] || []).forEach((function(xx) {
        xx.apply(null, Hx)
      }))
    }

    function LH() {
      var xx = arguments[0],
        Ex = Array.prototype.slice.call(arguments, 1);
      return MH[xx] ? MH[xx].apply(null, Ex) : void 0
    }

    function OH(xx) {
      "fa" === xx.prefix && (xx.prefix = "fas");
      var Ex = xx.iconName,
        Hx = xx.prefix || FH();
      if (Ex) return Ex = wH(Hx, Ex) || Ex, cH(WH.definitions, Hx, Ex) || cH(rH.styles, Hx, Ex)
    }
    var WH = new yH,
      iH = {
        i2svg: function() {
          var xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return nx ? (mH("beforeI2svg", xx), LH("pseudoElements2svg", xx), LH("i2svg", xx)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var xx, Ex = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Hx = Ex.autoReplaceSvgRoot;
          !1 === JE.autoReplaceSvg && (JE.autoReplaceSvg = !0), JE.observeMutations = !0, xx = function() {
            NH({
              autoReplaceSvgRoot: Hx
            }), mH("watch", Ex)
          }, nx && (oH ? setTimeout(xx, 0) : vH.push(xx))
        }
      },
      zH = {
        noAuto: function() {
          JE.autoReplaceSvg = !1, JE.observeMutations = !1, mH("noAuto")
        },
        config: JE,
        dom: iH,
        parse: {
          icon: function(xx) {
            if (null === xx) return null;
            if ("object" === hx(xx) && xx.prefix && xx.iconName) return {
              prefix: xx.prefix,
              iconName: wH(xx.prefix, xx.iconName) || xx.iconName
            };
            if (Array.isArray(xx) && 2 === xx.length) {
              var Ex = 0 === xx[1].indexOf("fa-") ? xx[1].slice(3) : xx[1],
                Hx = XH(xx[0]);
              return {
                prefix: Hx,
                iconName: wH(Hx, Ex) || Ex
              }
            }
            if ("string" === typeof xx && (xx.indexOf("".concat(JE.cssPrefix, "-")) > -1 || xx.match(qE))) {
              var Kx = VH(xx.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: Kx.prefix || FH(),
                iconName: wH(Kx.prefix, Kx.iconName) || Kx.iconName
              }
            }
            if ("string" === typeof xx) {
              var rx = FH();
              return {
                prefix: rx,
                iconName: wH(rx, xx) || xx
              }
            }
          }
        },
        library: WH,
        findIconDefinition: OH,
        toHtml: fH
      },
      NH = function() {
        var xx = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          Ex = void 0 === xx ? Ax : xx;
        (Object.keys(rH.styles).length > 0 || JE.autoFetchSvg) && nx && JE.autoReplaceSvg && zH.dom.i2svg({
          node: Ex
        })
      };

    function CH(xx, Ex) {
      return Object.defineProperty(xx, "abstract", {
        get: Ex
      }), Object.defineProperty(xx, "html", {
        get: function() {
          return xx.abstract.map((function(xx) {
            return fH(xx)
          }))
        }
      }), Object.defineProperty(xx, "node", {
        get: function() {
          if (nx) {
            var Ex = Ax.createElement("div");
            return Ex.innerHTML = xx.html, Ex.children
          }
        }
      }), xx
    }

    function sH(xx) {
      var Ex = xx.icons,
        Hx = Ex.main,
        Kx = Ex.mask,
        rx = xx.prefix,
        vx = xx.iconName,
        Bx = xx.transform,
        ox = xx.symbol,
        cx = xx.maskId,
        Tx = xx.extra,
        px = xx.watchable,
        hx = void 0 !== px && px,
        Px = Kx.found ? Kx : Hx,
        Zx = Px.width,
        jx = Px.height,
        Yx = [JE.replacementClass, vx ? "".concat(JE.cssPrefix, "-").concat(vx) : ""].filter((function(xx) {
          return -1 === Tx.classes.indexOf(xx)
        })).filter((function(xx) {
          return "" !== xx || !!xx
        })).concat(Tx.classes).join(" "),
        Sx = {
          children: [],
          attributes: fx(fx({}, Tx.attributes), {}, {
            "data-prefix": rx,
            "data-icon": vx,
            class: Yx,
            role: Tx.attributes.role || "img",
            viewBox: "0 0 ".concat(Zx, " ").concat(jx)
          })
        };
      (function(xx) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(Ex) {
          return Ex in xx
        }))
      })(Tx.attributes) || Tx.attributes["aria-hidden"] || (Sx.attributes["aria-hidden"] = "true"), hx && (Sx.attributes[YE] = "");
      var dx = fx(fx({}, Sx), {}, {
          prefix: rx,
          iconName: vx,
          main: Hx,
          mask: Kx,
          maskId: cx,
          transform: Bx,
          symbol: ox,
          styles: fx({}, Tx.styles)
        }),
        Gx = Kx.found && Hx.found ? LH("generateAbstractMask", dx) || {
          children: [],
          attributes: {}
        } : LH("generateAbstractIcon", dx) || {
          children: [],
          attributes: {}
        },
        ux = Gx.children,
        ax = Gx.attributes;
      return dx.children = ux, dx.attributes = ax, ox ? function(xx) {
        var Ex = xx.prefix,
          Hx = xx.iconName,
          Kx = xx.children,
          rx = xx.attributes,
          vx = xx.symbol,
          Bx = !0 === vx ? "".concat(Ex, "-").concat(JE.cssPrefix, "-").concat(Hx) : vx;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: fx(fx({}, rx), {}, {
              id: Bx
            }),
            children: Kx
          }]
        }]
      }(dx) : function(xx) {
        var Ex = xx.children,
          Hx = xx.main,
          Kx = xx.mask,
          rx = xx.attributes,
          vx = xx.styles,
          Bx = xx.transform;
        if (CE(Bx) && Hx.found && !Kx.found) {
          var ox = {
            x: Hx.width / Hx.height / 2,
            y: .5
          };
          rx.style = NE(fx(fx({}, vx), {}, {
            "transform-origin": "".concat(ox.x + Bx.x / 16, "em ").concat(ox.y + Bx.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: rx,
          children: Ex
        }]
      }(dx)
    }

    function xK(xx) {
      var Ex = xx.content,
        Hx = xx.width,
        Kx = xx.height,
        rx = xx.transform,
        vx = xx.extra,
        Bx = xx.watchable,
        ox = void 0 !== Bx && Bx,
        cx = fx(fx({}, vx.attributes), {}, {
          class: vx.classes.join(" ")
        });
      ox && (cx[YE] = "");
      var Tx = fx({}, vx.styles);
      CE(rx) && (Tx.transform = function(xx) {
        var Ex = xx.transform,
          Hx = xx.width,
          Kx = void 0 === Hx ? 16 : Hx,
          rx = xx.height,
          vx = void 0 === rx ? 16 : rx,
          Bx = xx.startCentered,
          ox = void 0 !== Bx && Bx,
          fx = "";
        return fx += ox && wx ? "translate(".concat(Ex.x / mE - Kx / 2, "em, ").concat(Ex.y / mE - vx / 2, "em) ") : ox ? "translate(calc(-50% + ".concat(Ex.x / mE, "em), calc(-50% + ").concat(Ex.y / mE, "em)) ") : "translate(".concat(Ex.x / mE, "em, ").concat(Ex.y / mE, "em) "), fx += "scale(".concat(Ex.size / mE * (Ex.flipX ? -1 : 1), ", ").concat(Ex.size / mE * (Ex.flipY ? -1 : 1), ") "), fx + "rotate(".concat(Ex.rotate, "deg) ")
      }({
        transform: rx,
        startCentered: !0,
        width: Hx,
        height: Kx
      }), Tx["-webkit-transform"] = Tx.transform);
      var px = NE(Tx);
      px.length > 0 && (cx.style = px);
      var hx = [];
      return hx.push({
        tag: "span",
        attributes: cx,
        children: [Ex]
      }), hx
    }
    var EK = rH.styles;

    function HK(xx) {
      var Ex = xx[0],
        Hx = xx[1],
        Kx = cx(xx.slice(4), 1)[0];
      return {
        found: !0,
        width: Ex,
        height: Hx,
        icon: Array.isArray(Kx) ? {
          tag: "g",
          attributes: {
            class: "".concat(JE.cssPrefix, "-").concat(lE.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(JE.cssPrefix, "-").concat(lE.SECONDARY),
              fill: "currentColor",
              d: Kx[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(JE.cssPrefix, "-").concat(lE.PRIMARY),
              fill: "currentColor",
              d: Kx[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: Kx
          }
        }
      }
    }
    var KK = {
      found: !1,
      width: 512,
      height: 512
    };

    function rK(xx, Ex) {
      var Hx = Ex;
      return "fa" === Ex && null !== JE.styleDefault && (Ex = FH()), new Promise((function(Kx, rx) {
        if ("fa" === Hx) {
          var vx = DH(xx) || {};
          xx = vx.iconName || xx, Ex = vx.prefix || Ex
        }
        if (xx && Ex && EK[Ex] && EK[Ex][xx]) return Kx(HK(EK[Ex][xx]));
        ! function(xx, Ex) {
          tE || JE.showMissingIcons || !xx || console.error('Icon with name "'.concat(xx, '" and prefix "').concat(Ex, '" is missing.'))
        }(xx, Ex), Kx(fx(fx({}, KK), {}, {
          icon: JE.showMissingIcons && xx && LH("missingIconAbstract") || {}
        }))
      }))
    }
    var vK = function() {},
      BK = JE.measurePerformance && Qx && Qx.mark && Qx.measure ? Qx : {
        mark: vK,
        measure: vK
      },
      oK = 'FA "7.2.0"',
      fK = function(xx) {
        BK.mark("".concat(oK, " ").concat(xx, " ends")), BK.measure("".concat(oK, " ").concat(xx), "".concat(oK, " ").concat(xx, " begins"), "".concat(oK, " ").concat(xx, " ends"))
      },
      cK = function(xx) {
        return BK.mark("".concat(oK, " ").concat(xx, " begins")),
          function() {
            return fK(xx)
          }
      },
      TK = function() {};

    function pK(xx) {
      return "string" === typeof(xx.getAttribute ? xx.getAttribute(YE) : null)
    }

    function hK(xx) {
      return Ax.createElementNS("http://www.w3.org/2000/svg", xx)
    }

    function PK(xx) {
      return Ax.createElement(xx)
    }

    function ZK(xx) {
      var Ex = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        Hx = void 0 === Ex ? "svg" === xx.tag ? hK : PK : Ex;
      if ("string" === typeof xx) return Ax.createTextNode(xx);
      var Kx = Hx(xx.tag);
      return Object.keys(xx.attributes || []).forEach((function(Ex) {
        Kx.setAttribute(Ex, xx.attributes[Ex])
      })), (xx.children || []).forEach((function(xx) {
        Kx.appendChild(ZK(xx, {
          ceFn: Hx
        }))
      })), Kx
    }
    var jK = {
      replace: function(xx) {
        var Ex = xx[0];
        if (Ex.parentNode)
          if (xx[1].forEach((function(xx) {
              Ex.parentNode.insertBefore(ZK(xx), Ex)
            })), null === Ex.getAttribute(YE) && JE.keepOriginalSource) {
            var Hx = Ax.createComment(function(xx) {
              var Ex = " ".concat(xx.outerHTML, " ");
              return "".concat(Ex, "Font Awesome fontawesome.com ")
            }(Ex));
            Ex.parentNode.replaceChild(Hx, Ex)
          } else Ex.remove()
      },
      nest: function(xx) {
        var Ex = xx[0],
          Hx = xx[1];
        if (~iE(Ex).indexOf(JE.replacementClass)) return jK.replace(xx);
        var Kx = new RegExp("".concat(JE.cssPrefix, "-.*"));
        if (delete Hx[0].attributes.id, Hx[0].attributes.class) {
          var rx = Hx[0].attributes.class.split(" ").reduce((function(xx, Ex) {
            return Ex === JE.replacementClass || Ex.match(Kx) ? xx.toSvg.push(Ex) : xx.toNode.push(Ex), xx
          }), {
            toNode: [],
            toSvg: []
          });
          Hx[0].attributes.class = rx.toSvg.join(" "), 0 === rx.toNode.length ? Ex.removeAttribute("class") : Ex.setAttribute("class", rx.toNode.join(" "))
        }
        var vx = Hx.map((function(xx) {
          return fH(xx)
        })).join("\n");
        Ex.setAttribute(YE, ""), Ex.innerHTML = vx
      }
    };

    function YK(xx) {
      xx()
    }

    function SK(xx, Ex) {
      var Hx = "function" === typeof Ex ? Ex : TK;
      if (0 === xx.length) Hx();
      else {
        var Kx = YK;
        "async" === JE.mutateApproach && (Kx = tx.requestAnimationFrame || YK), Kx((function() {
          var Ex = !0 === JE.autoReplaceSvg ? jK.replace : jK[JE.autoReplaceSvg] || jK.replace,
            Kx = cK("mutate");
          xx.map(Ex), Kx(), Hx()
        }))
      }
    }
    var dK = !1;

    function GK() {
      dK = !0
    }

    function uK() {
      dK = !1
    }
    var aK = null;

    function RK(xx) {
      if (bx && JE.observeMutations) {
        var Ex = xx.treeCallback,
          Hx = void 0 === Ex ? TK : Ex,
          Kx = xx.nodeCallback,
          rx = void 0 === Kx ? TK : Kx,
          vx = xx.pseudoElementsCallback,
          Bx = void 0 === vx ? TK : vx,
          ox = xx.observeMutationsRoot,
          fx = void 0 === ox ? Ax : ox;
        aK = new bx((function(xx) {
          if (!dK) {
            var Ex = FH();
            WE(xx).forEach((function(xx) {
              if ("childList" === xx.type && xx.addedNodes.length > 0 && !pK(xx.addedNodes[0]) && (JE.searchPseudoElements && Bx(xx.target), Hx(xx.target)), "attributes" === xx.type && xx.target.parentNode && JE.searchPseudoElements && Bx([xx.target], !0), "attributes" === xx.type && pK(xx.target) && ~IE.indexOf(xx.attributeName))
                if ("class" === xx.attributeName && function(xx) {
                    var Ex = xx.getAttribute ? xx.getAttribute(dE) : null,
                      Hx = xx.getAttribute ? xx.getAttribute(GE) : null;
                    return Ex && Hx
                  }(xx.target)) {
                  var Kx = VH(iE(xx.target)),
                    vx = Kx.prefix,
                    ox = Kx.iconName;
                  xx.target.setAttribute(dE, vx || Ex), ox && xx.target.setAttribute(GE, ox)
                } else(fx = xx.target) && fx.classList && fx.classList.contains && fx.classList.contains(JE.replacementClass) && rx(xx.target);
              var fx
            }))
          }
        })), nx && aK.observe(fx, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function tK(xx) {
      var Ex, Hx, Kx = xx.getAttribute("data-prefix"),
        rx = xx.getAttribute("data-icon"),
        vx = void 0 !== xx.innerText ? xx.innerText.trim() : "",
        Bx = VH(iE(xx));
      return Bx.prefix || (Bx.prefix = FH()), Kx && rx && (Bx.prefix = Kx, Bx.iconName = rx), Bx.iconName && Bx.prefix || (Bx.prefix && vx.length > 0 && (Bx.iconName = (Ex = Bx.prefix, Hx = xx.innerText, (uH[Ex] || {})[Hx] || nH(Bx.prefix, pH(xx.innerText)))), !Bx.iconName && JE.autoFetchSvg && xx.firstChild && xx.firstChild.nodeType === Node.TEXT_NODE && (Bx.iconName = xx.firstChild.data)), Bx
    }

    function AK(xx) {
      var Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        Hx = tK(xx),
        Kx = Hx.iconName,
        rx = Hx.prefix,
        vx = Hx.rest,
        Bx = function(xx) {
          return WE(xx.attributes).reduce((function(xx, Ex) {
            return "class" !== xx.name && "style" !== xx.name && (xx[Ex.name] = Ex.value), xx
          }), {})
        }(xx),
        ox = eH("parseNodeAttributes", {}, xx),
        cx = Ex.styleParser ? function(xx) {
          var Ex = xx.getAttribute("style"),
            Hx = [];
          return Ex && (Hx = Ex.split(";").reduce((function(xx, Ex) {
            var Hx = Ex.split(":"),
              Kx = Hx[0],
              rx = Hx.slice(1);
            return Kx && rx.length > 0 && (xx[Kx] = rx.join(":").trim()), xx
          }), {})), Hx
        }(xx) : [];
      return fx({
        iconName: Kx,
        prefix: rx,
        transform: LE,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: vx,
          styles: cx,
          attributes: Bx
        }
      }, ox)
    }
    var bK = rH.styles;

    function QK(xx) {
      var Ex = "nest" === JE.autoReplaceSvg ? AK(xx, {
        styleParser: !1
      }) : AK(xx);
      return ~Ex.extra.classes.indexOf(gE) ? LH("generateLayersText", xx, Ex) : LH("generateSvgReplacementMutation", xx, Ex)
    }

    function nK(xx) {
      var Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!nx) return Promise.resolve();
      var Hx = Ax.documentElement.classList,
        Kx = function(xx) {
          return Hx.add("".concat(uE, "-").concat(xx))
        },
        rx = function(xx) {
          return Hx.remove("".concat(uE, "-").concat(xx))
        },
        vx = JE.autoFetchSvg ? [].concat(Tx(xE), Tx(TE)) : Fx.concat(Object.keys(bK));
      vx.includes("fa") || vx.push("fa");
      var Bx = [".".concat(gE, ":not([").concat(YE, "])")].concat(vx.map((function(xx) {
        return ".".concat(xx, ":not([").concat(YE, "])")
      }))).join(", ");
      if (0 === Bx.length) return Promise.resolve();
      var ox = [];
      try {
        ox = WE(xx.querySelectorAll(Bx))
      } catch (px) {}
      if (!(ox.length > 0)) return Promise.resolve();
      Kx("pending"), rx("complete");
      var fx = cK("onTree"),
        cx = ox.reduce((function(xx, Ex) {
          try {
            var Hx = QK(Ex);
            Hx && xx.push(Hx)
          } catch (px) {
            tE || "MissingIcon" === px.name && console.error(px)
          }
          return xx
        }), []);
      return new Promise((function(xx, Hx) {
        Promise.all(cx).then((function(Hx) {
          SK(Hx, (function() {
            Kx("active"), Kx("complete"), rx("pending"), "function" === typeof Ex && Ex(), fx(), xx()
          }))
        })).catch((function(xx) {
          fx(), Hx(xx)
        }))
      }))
    }

    function wK(xx) {
      var Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      QK(xx).then((function(xx) {
        xx && SK([xx], Ex)
      }))
    }
    var DK = function(xx) {
        var Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Hx = Ex.transform,
          Kx = void 0 === Hx ? LE : Hx,
          rx = Ex.symbol,
          vx = void 0 !== rx && rx,
          Bx = Ex.mask,
          ox = void 0 === Bx ? null : Bx,
          cx = Ex.maskId,
          Tx = void 0 === cx ? null : cx,
          px = Ex.classes,
          hx = void 0 === px ? [] : px,
          Px = Ex.attributes,
          Zx = void 0 === Px ? {} : Px,
          jx = Ex.styles,
          Yx = void 0 === jx ? {} : jx;
        if (xx) {
          var Sx = xx.prefix,
            dx = xx.iconName,
            Gx = xx.icon;
          return CH(fx({
            type: "icon"
          }, xx), (function() {
            return mH("beforeDOMElementCreation", {
              iconDefinition: xx,
              params: Ex
            }), sH({
              icons: {
                main: HK(Gx),
                mask: ox ? HK(ox.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: Sx,
              iconName: dx,
              transform: fx(fx({}, LE), Kx),
              symbol: vx,
              maskId: Tx,
              extra: {
                attributes: Zx,
                styles: Yx,
                classes: hx
              }
            })
          }))
        }
      },
      FK = {
        mixout: function() {
          return {
            icon: (xx = DK, function(Ex) {
              var Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Kx = (Ex || {}).icon ? Ex : OH(Ex || {}),
                rx = Hx.mask;
              return rx && (rx = (rx || {}).icon ? rx : OH(rx || {})), xx(Kx, fx(fx({}, Hx), {}, {
                mask: rx
              }))
            })
          };
          var xx
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(xx) {
              return xx.treeCallback = nK, xx.nodeCallback = wK, xx
            }
          }
        },
        provides: function(xx) {
          xx.i2svg = function(xx) {
            var Ex = xx.node,
              Hx = void 0 === Ex ? Ax : Ex,
              Kx = xx.callback;
            return nK(Hx, void 0 === Kx ? function() {} : Kx)
          }, xx.generateSvgReplacementMutation = function(xx, Ex) {
            var Hx = Ex.iconName,
              Kx = Ex.prefix,
              rx = Ex.transform,
              vx = Ex.symbol,
              Bx = Ex.mask,
              ox = Ex.maskId,
              fx = Ex.extra;
            return new Promise((function(Ex, Tx) {
              Promise.all([rK(Hx, Kx), Bx.iconName ? rK(Bx.iconName, Bx.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(Bx) {
                var Tx = cx(Bx, 2),
                  px = Tx[0],
                  hx = Tx[1];
                Ex([xx, sH({
                  icons: {
                    main: px,
                    mask: hx
                  },
                  prefix: Kx,
                  iconName: Hx,
                  transform: rx,
                  symbol: vx,
                  maskId: ox,
                  extra: fx,
                  watchable: !0
                })])
              })).catch(Tx)
            }))
          }, xx.generateAbstractIcon = function(xx) {
            var Ex, Hx = xx.children,
              Kx = xx.attributes,
              rx = xx.main,
              vx = xx.transform,
              Bx = NE(xx.styles);
            return Bx.length > 0 && (Kx.style = Bx), CE(vx) && (Ex = LH("generateAbstractTransformGrouping", {
              main: rx,
              transform: vx,
              containerWidth: rx.width,
              iconWidth: rx.width
            })), Hx.push(Ex || rx.icon), {
              children: Hx,
              attributes: Kx
            }
          }
        }
      },
      XK = {
        mixout: function() {
          return {
            layer: function(xx) {
              var Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Hx = Ex.classes,
                Kx = void 0 === Hx ? [] : Hx;
              return CH({
                type: "layer"
              }, (function() {
                mH("beforeDOMElementCreation", {
                  assembler: xx,
                  params: Ex
                });
                var Hx = [];
                return xx((function(xx) {
                  Array.isArray(xx) ? xx.map((function(xx) {
                    Hx = Hx.concat(xx.abstract)
                  })) : Hx = Hx.concat(xx.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(JE.cssPrefix, "-layers")].concat(Tx(Kx)).join(" ")
                  },
                  children: Hx
                }]
              }))
            }
          }
        }
      },
      qK = {
        mixout: function() {
          return {
            counter: function(xx) {
              var Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Hx = Ex.title,
                Kx = void 0 === Hx ? null : Hx,
                rx = Ex.classes,
                vx = void 0 === rx ? [] : rx,
                Bx = Ex.attributes,
                ox = void 0 === Bx ? {} : Bx,
                cx = Ex.styles,
                px = void 0 === cx ? {} : cx;
              return CH({
                type: "counter",
                content: xx
              }, (function() {
                return mH("beforeDOMElementCreation", {
                    content: xx,
                    params: Ex
                  }),
                  function(xx) {
                    var Ex = xx.content,
                      Hx = xx.extra,
                      Kx = fx(fx({}, Hx.attributes), {}, {
                        class: Hx.classes.join(" ")
                      }),
                      rx = NE(Hx.styles);
                    rx.length > 0 && (Kx.style = rx);
                    var vx = [];
                    return vx.push({
                      tag: "span",
                      attributes: Kx,
                      children: [Ex]
                    }), vx
                  }({
                    content: xx.toString(),
                    title: Kx,
                    extra: {
                      attributes: ox,
                      styles: px,
                      classes: ["".concat(JE.cssPrefix, "-layers-counter")].concat(Tx(vx))
                    }
                  })
              }))
            }
          }
        }
      },
      gK = {
        mixout: function() {
          return {
            text: function(xx) {
              var Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Hx = Ex.transform,
                Kx = void 0 === Hx ? LE : Hx,
                rx = Ex.classes,
                vx = void 0 === rx ? [] : rx,
                Bx = Ex.attributes,
                ox = void 0 === Bx ? {} : Bx,
                cx = Ex.styles,
                px = void 0 === cx ? {} : cx;
              return CH({
                type: "text",
                content: xx
              }, (function() {
                return mH("beforeDOMElementCreation", {
                  content: xx,
                  params: Ex
                }), xK({
                  content: xx,
                  transform: fx(fx({}, LE), Kx),
                  extra: {
                    attributes: ox,
                    styles: px,
                    classes: ["".concat(JE.cssPrefix, "-layers-text")].concat(Tx(vx))
                  }
                })
              }))
            }
          }
        },
        provides: function(xx) {
          xx.generateLayersText = function(xx, Ex) {
            var Hx = Ex.transform,
              Kx = Ex.extra,
              rx = null,
              vx = null;
            if (wx) {
              var Bx = parseInt(getComputedStyle(xx).fontSize, 10),
                ox = xx.getBoundingClientRect();
              rx = ox.width / Bx, vx = ox.height / Bx
            }
            return Promise.resolve([xx, xK({
              content: xx.innerHTML,
              width: rx,
              height: vx,
              transform: Hx,
              extra: Kx,
              watchable: !0
            })])
          }
        }
      },
      VK = new RegExp('"', "ug"),
      IK = [1105920, 1112319],
      lK = fx(fx(fx(fx({}, {
        FontAwesome: {
          normal: "fas",
          400: "fas"
        }
      }), {
        "Font Awesome 7 Free": {
          900: "fas",
          400: "far"
        },
        "Font Awesome 7 Pro": {
          900: "fas",
          400: "far",
          normal: "far",
          300: "fal",
          100: "fat"
        },
        "Font Awesome 7 Brands": {
          400: "fab",
          normal: "fab"
        },
        "Font Awesome 7 Duotone": {
          900: "fad",
          400: "fadr",
          normal: "fadr",
          300: "fadl",
          100: "fadt"
        },
        "Font Awesome 7 Sharp": {
          900: "fass",
          400: "fasr",
          normal: "fasr",
          300: "fasl",
          100: "fast"
        },
        "Font Awesome 7 Sharp Duotone": {
          900: "fasds",
          400: "fasdr",
          normal: "fasdr",
          300: "fasdl",
          100: "fasdt"
        },
        "Font Awesome 7 Jelly": {
          400: "fajr",
          normal: "fajr"
        },
        "Font Awesome 7 Jelly Fill": {
          400: "fajfr",
          normal: "fajfr"
        },
        "Font Awesome 7 Jelly Duo": {
          400: "fajdr",
          normal: "fajdr"
        },
        "Font Awesome 7 Slab": {
          400: "faslr",
          normal: "faslr"
        },
        "Font Awesome 7 Slab Press": {
          400: "faslpr",
          normal: "faslpr"
        },
        "Font Awesome 7 Thumbprint": {
          300: "fatl",
          normal: "fatl"
        },
        "Font Awesome 7 Notdog": {
          900: "fans",
          normal: "fans"
        },
        "Font Awesome 7 Notdog Duo": {
          900: "fands",
          normal: "fands"
        },
        "Font Awesome 7 Etch": {
          900: "faes",
          normal: "faes"
        },
        "Font Awesome 7 Graphite": {
          100: "fagt",
          normal: "fagt"
        },
        "Font Awesome 7 Chisel": {
          400: "facr",
          normal: "facr"
        },
        "Font Awesome 7 Whiteboard": {
          600: "fawsb",
          normal: "fawsb"
        },
        "Font Awesome 7 Utility": {
          600: "fausb",
          normal: "fausb"
        },
        "Font Awesome 7 Utility Duo": {
          600: "faudsb",
          normal: "faudsb"
        },
        "Font Awesome 7 Utility Fill": {
          600: "faufsb",
          normal: "faufsb"
        }
      }), {
        "Font Awesome 5 Free": {
          900: "fas",
          400: "far"
        },
        "Font Awesome 5 Pro": {
          900: "fas",
          400: "far",
          normal: "far",
          300: "fal"
        },
        "Font Awesome 5 Brands": {
          400: "fab",
          normal: "fab"
        },
        "Font Awesome 5 Duotone": {
          900: "fad"
        }
      }), {
        "Font Awesome Kit": {
          400: "fak",
          normal: "fak"
        },
        "Font Awesome Kit Duotone": {
          400: "fakd",
          normal: "fakd"
        }
      }),
      yK = Object.keys(lK).reduce((function(xx, Ex) {
        return xx[Ex.toLowerCase()] = lK[Ex], xx
      }), {}),
      UK = Object.keys(yK).reduce((function(xx, Ex) {
        var Hx = yK[Ex];
        return xx[Ex] = Hx[900] || Tx(Object.entries(Hx))[0][1], xx
      }), {});

    function kK(xx, Ex) {
      var Hx = "".concat("data-fa-pseudo-element-pending").concat(Ex.replace(":", "-"));
      return new Promise((function(Kx, rx) {
        if (null !== xx.getAttribute(Hx)) return Kx();
        var vx = WE(xx.children).filter((function(xx) {
            return xx.getAttribute(SE) === Ex
          }))[0],
          Bx = tx.getComputedStyle(xx, Ex),
          ox = Bx.getPropertyValue("font-family"),
          cx = ox.match(VE),
          px = Bx.getPropertyValue("font-weight"),
          hx = Bx.getPropertyValue("content");
        if (vx && !cx) return xx.removeChild(vx), Kx();
        if (cx && "none" !== hx && "" !== hx) {
          var Px = Bx.getPropertyValue("content"),
            Zx = function(xx, Ex) {
              var Hx = xx.replace(/^['"]|['"]$/g, "").toLowerCase(),
                Kx = parseInt(Ex),
                rx = isNaN(Kx) ? "normal" : Kx;
              return (yK[Hx] || {})[rx] || UK[Hx]
            }(ox, px),
            jx = function(xx) {
              return pH(Tx(xx.replace(VK, ""))[0] || "")
            }(Px),
            Yx = cx[0].startsWith("FontAwesome"),
            Sx = function(xx) {
              var Ex = xx.getPropertyValue("font-feature-settings").includes("ss01"),
                Hx = xx.getPropertyValue("content").replace(VK, ""),
                Kx = Hx.codePointAt(0),
                rx = Kx >= IK[0] && Kx <= IK[1],
                vx = 2 === Hx.length && Hx[0] === Hx[1];
              return rx || vx || Ex
            }(Bx),
            dx = nH(Zx, jx),
            Gx = dx;
          if (Yx) {
            var ux = function(xx) {
              var Ex = RH[xx],
                Hx = nH("fas", xx);
              return Ex || (Hx ? {
                prefix: "fas",
                iconName: Hx
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(jx);
            ux.iconName && ux.prefix && (dx = ux.iconName, Zx = ux.prefix)
          }
          if (!dx || Sx || vx && vx.getAttribute(dE) === Zx && vx.getAttribute(GE) === Gx) Kx();
          else {
            xx.setAttribute(Hx, Gx), vx && xx.removeChild(vx);
            var ax = {
                iconName: null,
                prefix: null,
                transform: LE,
                symbol: !1,
                mask: {
                  iconName: null,
                  prefix: null,
                  rest: []
                },
                maskId: null,
                extra: {
                  classes: [],
                  styles: {},
                  attributes: {}
                }
              },
              Rx = ax.extra;
            Rx.attributes[SE] = Ex, rK(dx, Zx).then((function(rx) {
              var vx = sH(fx(fx({}, ax), {}, {
                  icons: {
                    main: rx,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: Zx,
                  iconName: Gx,
                  extra: Rx,
                  watchable: !0
                })),
                Bx = Ax.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === Ex ? xx.insertBefore(Bx, xx.firstChild) : xx.appendChild(Bx), Bx.outerHTML = vx.map((function(xx) {
                return fH(xx)
              })).join("\n"), xx.removeAttribute(Hx), Kx()
            })).catch(rx)
          }
        } else Kx()
      }))
    }

    function MK(xx) {
      return Promise.all([kK(xx, "::before"), kK(xx, "::after")])
    }

    function JK(xx) {
      return xx.parentNode !== document.head && !~aE.indexOf(xx.tagName.toUpperCase()) && !xx.getAttribute(SE) && (!xx.parentNode || "svg" !== xx.parentNode.tagName)
    }
    var eK = function(xx) {
        return !!xx && RE.some((function(Ex) {
          return xx.includes(Ex)
        }))
      },
      mK = function(xx) {
        if (!xx) return [];
        var Ex = new Set,
          Hx = xx.split(/,(?![^()]*\))/).map((function(xx) {
            return xx.trim()
          }));
        Hx = Hx.flatMap((function(xx) {
          return xx.includes("(") ? xx : xx.split(",").map((function(xx) {
            return xx.trim()
          }))
        }));
        var Kx, rx = vx(Hx);
        try {
          for (rx.s(); !(Kx = rx.n()).done;) {
            var Bx = Kx.value;
            if (eK(Bx)) {
              var ox = RE.reduce((function(xx, Ex) {
                return xx.replace(Ex, "")
              }), Bx);
              "" !== ox && "*" !== ox && Ex.add(ox)
            }
          }
        } catch (fx) {
          rx.e(fx)
        } finally {
          rx.f()
        }
        return Ex
      };

    function LK(xx) {
      if (nx) {
        var Ex;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) Ex = xx;
        else if (JE.searchPseudoElementsFullScan) Ex = xx.querySelectorAll("*");
        else {
          var Hx, Kx = new Set,
            rx = vx(document.styleSheets);
          try {
            for (rx.s(); !(Hx = rx.n()).done;) {
              var Bx = Hx.value;
              try {
                var ox, fx = vx(Bx.cssRules);
                try {
                  for (fx.s(); !(ox = fx.n()).done;) {
                    var cx, Tx = ox.value,
                      px = vx(mK(Tx.selectorText));
                    try {
                      for (px.s(); !(cx = px.n()).done;) {
                        var hx = cx.value;
                        Kx.add(hx)
                      }
                    } catch (Zx) {
                      px.e(Zx)
                    } finally {
                      px.f()
                    }
                  }
                } catch (Zx) {
                  fx.e(Zx)
                } finally {
                  fx.f()
                }
              } catch (jx) {
                JE.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(Bx.href, " (").concat(jx.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (Zx) {
            rx.e(Zx)
          } finally {
            rx.f()
          }
          if (!Kx.size) return;
          var Px = Array.from(Kx).join(", ");
          try {
            Ex = xx.querySelectorAll(Px)
          } catch (Yx) {}
        }
        return new Promise((function(xx, Hx) {
          var Kx = WE(Ex).filter(JK).map(MK),
            rx = cK("searchPseudoElements");
          GK(), Promise.all(Kx).then((function() {
            rx(), uK(), xx()
          })).catch((function() {
            rx(), uK(), Hx()
          }))
        }))
      }
    }
    var OK = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(xx) {
              return xx.pseudoElementsCallback = LK, xx
            }
          }
        },
        provides: function(xx) {
          xx.pseudoElements2svg = function(xx) {
            var Ex = xx.node,
              Hx = void 0 === Ex ? Ax : Ex;
            JE.searchPseudoElements && LK(Hx)
          }
        }
      },
      WK = !1,
      iK = function(xx) {
        return xx.toLowerCase().split(" ").reduce((function(xx, Ex) {
          var Hx = Ex.toLowerCase().split("-"),
            Kx = Hx[0],
            rx = Hx.slice(1).join("-");
          if (Kx && "h" === rx) return xx.flipX = !0, xx;
          if (Kx && "v" === rx) return xx.flipY = !0, xx;
          if (rx = parseFloat(rx), isNaN(rx)) return xx;
          switch (Kx) {
            case "grow":
              xx.size = xx.size + rx;
              break;
            case "shrink":
              xx.size = xx.size - rx;
              break;
            case "left":
              xx.x = xx.x - rx;
              break;
            case "right":
              xx.x = xx.x + rx;
              break;
            case "up":
              xx.y = xx.y - rx;
              break;
            case "down":
              xx.y = xx.y + rx;
              break;
            case "rotate":
              xx.rotate = xx.rotate + rx
          }
          return xx
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      zK = {
        mixout: function() {
          return {
            parse: {
              transform: function(xx) {
                return iK(xx)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(xx, Ex) {
              var Hx = Ex.getAttribute("data-fa-transform");
              return Hx && (xx.transform = iK(Hx)), xx
            }
          }
        },
        provides: function(xx) {
          xx.generateAbstractTransformGrouping = function(xx) {
            var Ex = xx.main,
              Hx = xx.transform,
              Kx = xx.containerWidth,
              rx = xx.iconWidth,
              vx = {
                transform: "translate(".concat(Kx / 2, " 256)")
              },
              Bx = "translate(".concat(32 * Hx.x, ", ").concat(32 * Hx.y, ") "),
              ox = "scale(".concat(Hx.size / 16 * (Hx.flipX ? -1 : 1), ", ").concat(Hx.size / 16 * (Hx.flipY ? -1 : 1), ") "),
              cx = "rotate(".concat(Hx.rotate, " 0 0)"),
              Tx = {
                outer: vx,
                inner: {
                  transform: "".concat(Bx, " ").concat(ox, " ").concat(cx)
                },
                path: {
                  transform: "translate(".concat(rx / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: fx({}, Tx.outer),
              children: [{
                tag: "g",
                attributes: fx({}, Tx.inner),
                children: [{
                  tag: Ex.icon.tag,
                  children: Ex.icon.children,
                  attributes: fx(fx({}, Ex.icon.attributes), Tx.path)
                }]
              }]
            }
          }
        }
      },
      NK = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function CK(xx) {
      var Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return xx.attributes && (xx.attributes.fill || Ex) && (xx.attributes.fill = "black"), xx
    }
    var sK = {
        hooks: function() {
          return {
            parseNodeAttributes: function(xx, Ex) {
              var Hx = Ex.getAttribute("data-fa-mask"),
                Kx = Hx ? VH(Hx.split(" ").map((function(xx) {
                  return xx.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return Kx.prefix || (Kx.prefix = FH()), xx.mask = Kx, xx.maskId = Ex.getAttribute("data-fa-mask-id"), xx
            }
          }
        },
        provides: function(xx) {
          xx.generateAbstractMask = function(xx) {
            var Ex, Hx = xx.children,
              Kx = xx.attributes,
              rx = xx.main,
              vx = xx.mask,
              Bx = xx.maskId,
              ox = xx.transform,
              cx = rx.width,
              Tx = rx.icon,
              px = vx.width,
              hx = vx.icon,
              Px = function(xx) {
                var Ex = xx.transform,
                  Hx = xx.containerWidth,
                  Kx = xx.iconWidth,
                  rx = {
                    transform: "translate(".concat(Hx / 2, " 256)")
                  },
                  vx = "translate(".concat(32 * Ex.x, ", ").concat(32 * Ex.y, ") "),
                  Bx = "scale(".concat(Ex.size / 16 * (Ex.flipX ? -1 : 1), ", ").concat(Ex.size / 16 * (Ex.flipY ? -1 : 1), ") "),
                  ox = "rotate(".concat(Ex.rotate, " 0 0)");
                return {
                  outer: rx,
                  inner: {
                    transform: "".concat(vx, " ").concat(Bx, " ").concat(ox)
                  },
                  path: {
                    transform: "translate(".concat(Kx / 2 * -1, " -256)")
                  }
                }
              }({
                transform: ox,
                containerWidth: px,
                iconWidth: cx
              }),
              Zx = {
                tag: "rect",
                attributes: fx(fx({}, NK), {}, {
                  fill: "white"
                })
              },
              jx = Tx.children ? {
                children: Tx.children.map(CK)
              } : {},
              Yx = {
                tag: "g",
                attributes: fx({}, Px.inner),
                children: [CK(fx({
                  tag: Tx.tag,
                  attributes: fx(fx({}, Tx.attributes), Px.path)
                }, jx))]
              },
              Sx = {
                tag: "g",
                attributes: fx({}, Px.outer),
                children: [Yx]
              },
              dx = "mask-".concat(Bx || OE()),
              Gx = "clip-".concat(Bx || OE()),
              ux = {
                tag: "mask",
                attributes: fx(fx({}, NK), {}, {
                  id: dx,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [Zx, Sx]
              },
              ax = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: Gx
                  },
                  children: (Ex = hx, "g" === Ex.tag ? Ex.children : [Ex])
                }, ux]
              };
            return Hx.push(ax, {
              tag: "rect",
              attributes: fx({
                fill: "currentColor",
                "clip-path": "url(#".concat(Gx, ")"),
                mask: "url(#".concat(dx, ")")
              }, NK)
            }), {
              children: Hx,
              attributes: Kx
            }
          }
        }
      },
      xr = {
        provides: function(xx) {
          var Ex = !1;
          tx.matchMedia && (Ex = tx.matchMedia("(prefers-reduced-motion: reduce)").matches), xx.missingIconAbstract = function() {
            var xx = [],
              Hx = {
                fill: "currentColor"
              },
              Kx = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            xx.push({
              tag: "path",
              attributes: fx(fx({}, Hx), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var rx = fx(fx({}, Kx), {}, {
                attributeName: "opacity"
              }),
              vx = {
                tag: "circle",
                attributes: fx(fx({}, Hx), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return Ex || vx.children.push({
              tag: "animate",
              attributes: fx(fx({}, Kx), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: fx(fx({}, rx), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), xx.push(vx), xx.push({
              tag: "path",
              attributes: fx(fx({}, Hx), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: Ex ? [] : [{
                tag: "animate",
                attributes: fx(fx({}, rx), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), Ex || xx.push({
              tag: "path",
              attributes: fx(fx({}, Hx), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: fx(fx({}, rx), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: xx
            }
          }
        }
      };
    ! function(xx, Ex) {
      var Hx = Ex.mixoutsTo;
      UH = xx, kH = {}, Object.keys(MH).forEach((function(xx) {
        -1 === JH.indexOf(xx) && delete MH[xx]
      })), UH.forEach((function(xx) {
        var Ex = xx.mixout ? xx.mixout() : {};
        if (Object.keys(Ex).forEach((function(xx) {
            "function" === typeof Ex[xx] && (Hx[xx] = Ex[xx]), "object" === hx(Ex[xx]) && Object.keys(Ex[xx]).forEach((function(Kx) {
              Hx[xx] || (Hx[xx] = {}), Hx[xx][Kx] = Ex[xx][Kx]
            }))
          })), xx.hooks) {
          var Kx = xx.hooks();
          Object.keys(Kx).forEach((function(xx) {
            kH[xx] || (kH[xx] = []), kH[xx].push(Kx[xx])
          }))
        }
        xx.provides && xx.provides(MH)
      }))
    }([HH, FK, XK, qK, gK, OK, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              GK(), WK = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            RK(eH("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            aK && aK.disconnect()
          },
          watch: function(xx) {
            var Ex = xx.observeMutationsRoot;
            WK ? uK() : RK(eH("mutationObserverCallbacks", {
              observeMutationsRoot: Ex
            }))
          }
        }
      }
    }, zK, sK, xr, {
      hooks: function() {
        return {
          parseNodeAttributes: function(xx, Ex) {
            var Hx = Ex.getAttribute("data-fa-symbol"),
              Kx = null !== Hx && ("" === Hx || Hx);
            return xx.symbol = Kx, xx
          }
        }
      }
    }], {
      mixoutsTo: zH
    });
    var Er = zH.noAuto,
      Hr = zH.config,
      Kr = zH.library,
      rr = zH.dom,
      vr = zH.parse,
      Br = zH.findIconDefinition,
      or = zH.toHtml,
      fr = zH.icon,
      cr = zH.layer,
      Tr = zH.text,
      pr = zH.counter
  },
  9220: xx => {
    xx.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);