/*! For license information please see 0b7cto.fa-renderer.23fd9ed8.chunk.js.LICENSE.txt */
export const id = 42;
export const ids = [42];
export const modules = {
  8838: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      FontAwesomeIcon: () => ox
    });
    var Zx = gx(8830),
      Px = gx(7019),
      Ux = gx.n(Px),
      bx = gx(74);

    function Fx(xx, px) {
      (null == px || px > xx.length) && (px = xx.length);
      for (var gx = 0, Zx = Array(px); gx < px; gx++) Zx[gx] = xx[gx];
      return Zx
    }

    function fx(xx, px, gx) {
      return (px = function(xx) {
        var px = function(xx, px) {
          if ("object" != typeof xx || !xx) return xx;
          var gx = xx[Symbol.toPrimitive];
          if (void 0 !== gx) {
            var Zx = gx.call(xx, px || "default");
            if ("object" != typeof Zx) return Zx;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === px ? String : Number)(xx)
        }(xx, "string");
        return "symbol" == typeof px ? px : px + ""
      }(px)) in xx ? Object.defineProperty(xx, px, {
        value: gx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[px] = gx, xx
    }

    function zx(xx, px) {
      var gx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Zx = Object.getOwnPropertySymbols(xx);
        px && (Zx = Zx.filter((function(px) {
          return Object.getOwnPropertyDescriptor(xx, px).enumerable
        }))), gx.push.apply(gx, Zx)
      }
      return gx
    }

    function kx(xx) {
      for (var px = 1; px < arguments.length; px++) {
        var gx = null != arguments[px] ? arguments[px] : {};
        px % 2 ? zx(Object(gx), !0).forEach((function(px) {
          fx(xx, px, gx[px])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(gx)) : zx(Object(gx)).forEach((function(px) {
          Object.defineProperty(xx, px, Object.getOwnPropertyDescriptor(gx, px))
        }))
      }
      return xx
    }

    function sx(xx, px) {
      return function(xx) {
        if (Array.isArray(xx)) return xx
      }(xx) || function(xx, px) {
        var gx = null == xx ? null : "undefined" != typeof Symbol && xx[Symbol.iterator] || xx["@@iterator"];
        if (null != gx) {
          var Zx, Px, Ux, bx, Fx = [],
            fx = !0,
            zx = !1;
          try {
            if (Ux = (gx = gx.call(xx)).next, 0 === px) {
              if (Object(gx) !== gx) return;
              fx = !1
            } else
              for (; !(fx = (Zx = Ux.call(gx)).done) && (Fx.push(Zx.value), Fx.length !== px); fx = !0);
          } catch (xx) {
            zx = !0, Px = xx
          } finally {
            try {
              if (!fx && null != gx.return && (bx = gx.return(), Object(bx) !== bx)) return
            } finally {
              if (zx) throw Px
            }
          }
          return Fx
        }
      }(xx, px) || Nx(xx, px) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ax(xx) {
      return function(xx) {
        if (Array.isArray(xx)) return Fx(xx)
      }(xx) || function(xx) {
        if ("undefined" != typeof Symbol && null != xx[Symbol.iterator] || null != xx["@@iterator"]) return Array.from(xx)
      }(xx) || Nx(xx) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function wx(xx) {
      return wx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, wx(xx)
    }

    function Nx(xx, px) {
      if (xx) {
        if ("string" == typeof xx) return Fx(xx, px);
        var gx = {}.toString.call(xx).slice(8, -1);
        return "Object" === gx && xx.constructor && (gx = xx.constructor.name), "Map" === gx || "Set" === gx ? Array.from(xx) : "Arguments" === gx || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(gx) ? Fx(xx, px) : void 0
      }
    }
    var lx;
    try {
      var Ix = gx(8841);
      lx = Ix.version
    } catch (Tx) {
      lx = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function cx(xx) {
      var px = xx.beat,
        gx = xx.fade,
        Zx = xx.beatFade,
        Px = xx.bounce,
        Ux = xx.shake,
        bx = xx.flash,
        Fx = xx.spin,
        zx = xx.spinPulse,
        kx = xx.spinReverse,
        ax = xx.pulse,
        wx = xx.fixedWidth,
        Nx = xx.inverse,
        Ix = xx.border,
        cx = xx.listItem,
        vx = xx.flip,
        dx = xx.size,
        Yx = xx.rotation,
        qx = xx.pull,
        hx = xx.swapOpacity,
        nx = xx.rotateBy,
        ox = xx.widthAuto,
        Lx = function(xx, px) {
          for (var gx = sx(xx.split("-"), 2), Zx = gx[0], Px = gx[1], Ux = sx(px.split("-"), 2), bx = Ux[0], Fx = Ux[1], fx = Zx.split("."), zx = bx.split("."), kx = 0; kx < Math.max(fx.length, zx.length); kx++) {
            var ax = fx[kx] || "0",
              wx = zx[kx] || "0",
              Nx = parseInt(ax, 10),
              lx = parseInt(wx, 10);
            if (Nx !== lx) return Nx > lx
          }
          for (var Ix = 0; Ix < Math.max(fx.length, zx.length); Ix++) {
            var cx = fx[Ix] || "0",
              vx = zx[Ix] || "0";
            if (cx !== vx && cx.length !== vx.length) return cx.length < vx.length
          }
          return !(Px && !Fx)
        }(lx, "7.0.0"),
        Tx = fx(fx(fx(fx(fx(fx({
          "fa-beat": px,
          "fa-fade": gx,
          "fa-beat-fade": Zx,
          "fa-bounce": Px,
          "fa-shake": Ux,
          "fa-flash": bx,
          "fa-spin": Fx,
          "fa-spin-reverse": kx,
          "fa-spin-pulse": zx,
          "fa-pulse": ax,
          "fa-fw": wx,
          "fa-inverse": Nx,
          "fa-border": Ix,
          "fa-li": cx,
          "fa-flip": !0 === vx,
          "fa-flip-horizontal": "horizontal" === vx || "both" === vx,
          "fa-flip-vertical": "vertical" === vx || "both" === vx
        }, "fa-".concat(dx), "undefined" !== typeof dx && null !== dx), "fa-rotate-".concat(Yx), "undefined" !== typeof Yx && null !== Yx && 0 !== Yx), "fa-pull-".concat(qx), "undefined" !== typeof qx && null !== qx), "fa-swap-opacity", hx), "fa-rotate-by", Lx && nx), "fa-width-auto", Lx && ox);
      return Object.keys(Tx).map((function(xx) {
        return Tx[xx] ? xx : null
      })).filter((function(xx) {
        return xx
      }))
    }

    function vx(xx) {
      return px = xx, (px -= 0) === px ? xx : (xx = xx.replace(/[\-_\s]+(.)?/g, (function(xx, px) {
        return px ? px.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + xx.substr(1);
      var px
    }
    var dx = ["style"];
    var Yx = !1;
    try {
      Yx = !0
    } catch (Tx) {}

    function qx(xx) {
      return xx && "object" === wx(xx) && xx.prefix && xx.iconName && xx.icon ? xx : Zx.parse.icon ? Zx.parse.icon(xx) : null === xx ? null : xx && "object" === wx(xx) && xx.prefix && xx.iconName ? xx : Array.isArray(xx) && 2 === xx.length ? {
        prefix: xx[0],
        iconName: xx[1]
      } : "string" === typeof xx ? {
        prefix: "fas",
        iconName: xx
      } : void 0
    }

    function hx(xx, px) {
      return Array.isArray(px) && px.length > 0 || !Array.isArray(px) && px ? fx({}, xx, px) : {}
    }
    var nx = {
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
      ox = bx.forwardRef((function(xx, px) {
        var gx = kx(kx({}, nx), xx),
          Px = gx.icon,
          Ux = gx.mask,
          bx = gx.symbol,
          Fx = gx.className,
          fx = gx.title,
          zx = gx.titleId,
          sx = gx.maskId,
          wx = qx(Px),
          Nx = hx("classes", [].concat(ax(cx(gx)), ax((Fx || "").split(" ")))),
          lx = hx("transform", "string" === typeof gx.transform ? Zx.parse.transform(gx.transform) : gx.transform),
          Ix = hx("mask", qx(Ux)),
          vx = (0, Zx.icon)(wx, kx(kx(kx(kx({}, Nx), lx), Ix), {}, {
            symbol: bx,
            title: fx,
            titleId: zx,
            maskId: sx
          }));
        if (!vx) return function() {
          var xx;
          !Yx && console && "function" === typeof console.error && (xx = console).error.apply(xx, arguments)
        }("Could not find icon", wx), null;
        var dx = vx.abstract,
          ox = {
            ref: px
          };
        return Object.keys(gx).forEach((function(xx) {
          nx.hasOwnProperty(xx) || (ox[xx] = gx[xx])
        })), Lx(dx[0], ox)
      }));
    ox.displayName = "FontAwesomeIcon", ox.propTypes = {
      beat: Ux().bool,
      border: Ux().bool,
      beatFade: Ux().bool,
      bounce: Ux().bool,
      className: Ux().string,
      fade: Ux().bool,
      flash: Ux().bool,
      mask: Ux().oneOfType([Ux().object, Ux().array, Ux().string]),
      maskId: Ux().string,
      fixedWidth: Ux().bool,
      inverse: Ux().bool,
      flip: Ux().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: Ux().oneOfType([Ux().object, Ux().array, Ux().string]),
      listItem: Ux().bool,
      pull: Ux().oneOf(["right", "left"]),
      pulse: Ux().bool,
      rotation: Ux().oneOf([0, 90, 180, 270]),
      rotateBy: Ux().bool,
      shake: Ux().bool,
      size: Ux().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: Ux().bool,
      spinPulse: Ux().bool,
      spinReverse: Ux().bool,
      symbol: Ux().oneOfType([Ux().bool, Ux().string]),
      title: Ux().string,
      titleId: Ux().string,
      transform: Ux().oneOfType([Ux().string, Ux().object]),
      swapOpacity: Ux().bool,
      widthAuto: Ux().bool
    };
    var Lx = function xx(px, gx) {
      var Zx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof gx) return gx;
      var Px = (gx.children || []).map((function(gx) {
          return xx(px, gx)
        })),
        Ux = Object.keys(gx.attributes || {}).reduce((function(xx, px) {
          var Zx = gx.attributes[px];
          switch (px) {
            case "class":
              xx.attrs.className = Zx, delete gx.attributes.class;
              break;
            case "style":
              xx.attrs.style = Zx.split(";").map((function(xx) {
                return xx.trim()
              })).filter((function(xx) {
                return xx
              })).reduce((function(xx, px) {
                var gx, Zx = px.indexOf(":"),
                  Px = vx(px.slice(0, Zx)),
                  Ux = px.slice(Zx + 1).trim();
                return Px.startsWith("webkit") ? xx[(gx = Px, gx.charAt(0).toUpperCase() + gx.slice(1))] = Ux : xx[Px] = Ux, xx
              }), {});
              break;
            default:
              0 === px.indexOf("aria-") || 0 === px.indexOf("data-") ? xx.attrs[px.toLowerCase()] = Zx : xx.attrs[vx(px)] = Zx
          }
          return xx
        }), {
          attrs: {}
        }),
        bx = Zx.style,
        Fx = void 0 === bx ? {} : bx,
        fx = function(xx, px) {
          if (null == xx) return {};
          var gx, Zx, Px = function(xx, px) {
            if (null == xx) return {};
            var gx = {};
            for (var Zx in xx)
              if ({}.hasOwnProperty.call(xx, Zx)) {
                if (-1 !== px.indexOf(Zx)) continue;
                gx[Zx] = xx[Zx]
              } return gx
          }(xx, px);
          if (Object.getOwnPropertySymbols) {
            var Ux = Object.getOwnPropertySymbols(xx);
            for (Zx = 0; Zx < Ux.length; Zx++) gx = Ux[Zx], -1 === px.indexOf(gx) && {}.propertyIsEnumerable.call(xx, gx) && (Px[gx] = xx[gx])
          }
          return Px
        }(Zx, dx);
      return Ux.attrs.style = kx(kx({}, Ux.attrs.style), Fx), px.apply(void 0, [gx.tag, kx(kx({}, Ux.attrs), fx)].concat(ax(Px)))
    }.bind(null, bx.createElement)
  },
  7025: (xx, px, gx) => {
    var Zx = gx(7027);

    function Px() {}

    function Ux() {}
    Ux.resetWarningCache = Px, xx.exports = function() {
      function xx(xx, px, gx, Px, Ux, bx) {
        if (bx !== Zx) {
          var Fx = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Fx.name = "Invariant Violation", Fx
        }
      }

      function px() {
        return xx
      }
      xx.isRequired = xx;
      var gx = {
        array: xx,
        bigint: xx,
        bool: xx,
        func: xx,
        number: xx,
        object: xx,
        string: xx,
        symbol: xx,
        any: xx,
        arrayOf: px,
        element: xx,
        elementType: xx,
        instanceOf: px,
        node: xx,
        objectOf: px,
        oneOf: px,
        oneOfType: px,
        shape: px,
        exact: px,
        checkPropTypes: Ux,
        resetWarningCache: Px
      };
      return gx.PropTypes = gx, gx
    }
  },
  7019: (xx, px, gx) => {
    xx.exports = gx(7025)()
  },
  7027: xx => {
    xx.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  8830: (xx, px, gx) => {
    function Zx(xx, px) {
      (null == px || px > xx.length) && (px = xx.length);
      for (var gx = 0, Zx = Array(px); gx < px; gx++) Zx[gx] = xx[gx];
      return Zx
    }

    function Px(xx, px) {
      for (var gx = 0; gx < px.length; gx++) {
        var Zx = px[gx];
        Zx.enumerable = Zx.enumerable || !1, Zx.configurable = !0, "value" in Zx && (Zx.writable = !0), Object.defineProperty(xx, sx(Zx.key), Zx)
      }
    }

    function Ux(xx, px) {
      var gx = "undefined" != typeof Symbol && xx[Symbol.iterator] || xx["@@iterator"];
      if (!gx) {
        if (Array.isArray(xx) || (gx = wx(xx)) || px && xx && "number" == typeof xx.length) {
          gx && (xx = gx);
          var Zx = 0,
            Px = function() {};
          return {
            s: Px,
            n: function() {
              return Zx >= xx.length ? {
                done: !0
              } : {
                done: !1,
                value: xx[Zx++]
              }
            },
            e: function(xx) {
              throw xx
            },
            f: Px
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var Ux, bx = !0,
        Fx = !1;
      return {
        s: function() {
          gx = gx.call(xx)
        },
        n: function() {
          var xx = gx.next();
          return bx = xx.done, xx
        },
        e: function(xx) {
          Fx = !0, Ux = xx
        },
        f: function() {
          try {
            bx || null == gx.return || gx.return()
          } finally {
            if (Fx) throw Ux
          }
        }
      }
    }

    function bx(xx, px, gx) {
      return (px = sx(px)) in xx ? Object.defineProperty(xx, px, {
        value: gx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[px] = gx, xx
    }

    function Fx(xx, px) {
      var gx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Zx = Object.getOwnPropertySymbols(xx);
        px && (Zx = Zx.filter((function(px) {
          return Object.getOwnPropertyDescriptor(xx, px).enumerable
        }))), gx.push.apply(gx, Zx)
      }
      return gx
    }

    function fx(xx) {
      for (var px = 1; px < arguments.length; px++) {
        var gx = null != arguments[px] ? arguments[px] : {};
        px % 2 ? Fx(Object(gx), !0).forEach((function(px) {
          bx(xx, px, gx[px])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(gx)) : Fx(Object(gx)).forEach((function(px) {
          Object.defineProperty(xx, px, Object.getOwnPropertyDescriptor(gx, px))
        }))
      }
      return xx
    }

    function zx(xx, px) {
      return function(xx) {
        if (Array.isArray(xx)) return xx
      }(xx) || function(xx, px) {
        var gx = null == xx ? null : "undefined" != typeof Symbol && xx[Symbol.iterator] || xx["@@iterator"];
        if (null != gx) {
          var Zx, Px, Ux, bx, Fx = [],
            fx = !0,
            zx = !1;
          try {
            if (Ux = (gx = gx.call(xx)).next, 0 === px) {
              if (Object(gx) !== gx) return;
              fx = !1
            } else
              for (; !(fx = (Zx = Ux.call(gx)).done) && (Fx.push(Zx.value), Fx.length !== px); fx = !0);
          } catch (xx) {
            zx = !0, Px = xx
          } finally {
            try {
              if (!fx && null != gx.return && (bx = gx.return(), Object(bx) !== bx)) return
            } finally {
              if (zx) throw Px
            }
          }
          return Fx
        }
      }(xx, px) || wx(xx, px) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function kx(xx) {
      return function(xx) {
        if (Array.isArray(xx)) return Zx(xx)
      }(xx) || function(xx) {
        if ("undefined" != typeof Symbol && null != xx[Symbol.iterator] || null != xx["@@iterator"]) return Array.from(xx)
      }(xx) || wx(xx) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function sx(xx) {
      var px = function(xx, px) {
        if ("object" != typeof xx || !xx) return xx;
        var gx = xx[Symbol.toPrimitive];
        if (void 0 !== gx) {
          var Zx = gx.call(xx, px || "default");
          if ("object" != typeof Zx) return Zx;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === px ? String : Number)(xx)
      }(xx, "string");
      return "symbol" == typeof px ? px : px + ""
    }

    function ax(xx) {
      return ax = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, ax(xx)
    }

    function wx(xx, px) {
      if (xx) {
        if ("string" == typeof xx) return Zx(xx, px);
        var gx = {}.toString.call(xx).slice(8, -1);
        return "Object" === gx && xx.constructor && (gx = xx.constructor.name), "Map" === gx || "Set" === gx ? Array.from(xx) : "Arguments" === gx || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(gx) ? Zx(xx, px) : void 0
      }
    }
    gx.r(px), gx.d(px, {
      api: () => jg,
      config: () => ZP,
      counter: () => aP,
      dom: () => UP,
      findIconDefinition: () => FP,
      icon: () => zP,
      layer: () => kP,
      library: () => PP,
      noAuto: () => gP,
      parse: () => bP,
      text: () => sP,
      toHtml: () => fP
    });
    var Nx = function() {},
      lx = {},
      Ix = {},
      cx = null,
      vx = {
        mark: Nx,
        measure: Nx
      };
    try {
      "undefined" !== typeof window && (lx = window), "undefined" !== typeof document && (Ix = document), "undefined" !== typeof MutationObserver && (cx = MutationObserver), "undefined" !== typeof performance && (vx = performance)
    } catch (Gx) {}
    var dx, Yx, qx = (lx.navigator || {}).userAgent,
      hx = void 0 === qx ? "" : qx,
      nx = lx,
      ox = Ix,
      Lx = cx,
      Tx = vx,
      Cx = (nx.document, !!ox.documentElement && !!ox.head && "function" === typeof ox.addEventListener && "function" === typeof ox.createElement),
      Hx = ~hx.indexOf("MSIE") || ~hx.indexOf("Trident/"),
      Bx = {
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
      ex = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      Xx = "classic",
      yx = "duotone",
      Dx = "sharp",
      Jx = "sharp-duotone",
      Qx = "chisel",
      Kx = "etch",
      Wx = "graphite",
      tx = "jelly",
      Ox = "jelly-duo",
      Vx = "jelly-fill",
      Mx = "notdog",
      Gx = "notdog-duo",
      Sx = "slab",
      ux = "slab-press",
      ix = "thumbprint",
      rx = "utility",
      mx = "utility-duo",
      Ex = "utility-fill",
      jx = "whiteboard",
      Rx = [Xx, yx, Dx, Jx, Qx, Kx, Wx, tx, Ox, Vx, Mx, Gx, Sx, ux, ix, rx, mx, Ex, jx],
      Ax = (bx(bx(bx(bx(bx(bx(bx(bx(bx(bx(dx = {}, Xx, "Classic"), yx, "Duotone"), Dx, "Sharp"), Jx, "Sharp Duotone"), Qx, "Chisel"), Kx, "Etch"), Wx, "Graphite"), tx, "Jelly"), Ox, "Jelly Duo"), Vx, "Jelly Fill"), bx(bx(bx(bx(bx(bx(bx(bx(bx(dx, Mx, "Notdog"), Gx, "Notdog Duo"), Sx, "Slab"), ux, "Slab Press"), ix, "Thumbprint"), rx, "Utility"), mx, "Utility Duo"), Ex, "Utility Fill"), jx, "Whiteboard"), new Map([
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
      xp = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      pp = {
        fak: "kit",
        "fa-kit": "kit"
      },
      gp = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      Zp = (bx(bx({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      Pp = {
        "kit-duotone": "fakd"
      },
      Up = "duotone-group",
      bp = "swap-opacity",
      Fp = "primary",
      fp = "secondary",
      zp = (bx(bx(bx(bx(bx(bx(bx(bx(bx(bx(Yx = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), bx(bx(bx(bx(bx(bx(bx(bx(bx(Yx, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), bx(bx({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      kp = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      sp = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      ap = sp.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      wp = [].concat(kx(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", Up, bp, Fp, fp]).concat(sp.map((function(xx) {
        return "".concat(xx, "x")
      }))).concat(ap.map((function(xx) {
        return "w-".concat(xx)
      }))),
      Np = "___FONT_AWESOME___",
      lp = "svg-inline--fa",
      Ip = "data-fa-i2svg",
      cp = "data-fa-pseudo-element",
      vp = "data-prefix",
      dp = "data-icon",
      Yp = "fontawesome-i2svg",
      qp = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      hp = ["::before", "::after", ":before", ":after"],
      np = function() {
        try {
          return !0
        } catch (xx) {
          return !1
        }
      }();

    function op(xx) {
      return new Proxy(xx, {
        get: function(xx, px) {
          return px in xx ? xx[px] : xx[Xx]
        }
      })
    }
    var Lp = fx({}, Bx);
    Lp[Xx] = fx(fx(fx(fx({}, {
      "fa-duotone": "duotone"
    }), Bx[Xx]), pp), gp);
    var Tp = op(Lp),
      Cp = fx({}, {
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
    Cp[Xx] = fx(fx(fx(fx({}, {
      duotone: "fad"
    }), Cp[Xx]), Zp), Pp);
    var Hp = op(Cp),
      Bp = fx({}, zp);
    Bp[Xx] = fx(fx({}, Bp[Xx]), {
      fak: "fa-kit"
    });
    var ep = op(Bp),
      Xp = fx({}, {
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
    Xp[Xx] = fx(fx({}, Xp[Xx]), {
      "fa-kit": "fak"
    });
    op(Xp);
    var yp = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      Dp = "fa-layers-text",
      Jp = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      Qp = (op(fx({}, {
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
      Kp = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      Wp = [].concat(kx(["kit"]), kx(wp)),
      tp = nx.FontAwesomeConfig || {};
    if (ox && "function" === typeof ox.querySelector) {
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
        var px = zx(xx, 2),
          gx = px[0],
          Zx = px[1],
          Px = function(xx) {
            return "" === xx || "false" !== xx && ("true" === xx || xx)
          }(function(xx) {
            var px = ox.querySelector("script[" + xx + "]");
            if (px) return px.getAttribute(xx)
          }(gx));
        void 0 !== Px && null !== Px && (tp[Zx] = Px)
      }))
    }
    var Op = {
      styleDefault: "solid",
      familyDefault: Xx,
      cssPrefix: "fa",
      replacementClass: lp,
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
    tp.familyPrefix && (tp.cssPrefix = tp.familyPrefix);
    var Vp = fx(fx({}, Op), tp);
    Vp.autoReplaceSvg || (Vp.observeMutations = !1);
    var Mp = {};
    Object.keys(Op).forEach((function(xx) {
      Object.defineProperty(Mp, xx, {
        enumerable: !0,
        set: function(px) {
          Vp[xx] = px, Gp.forEach((function(xx) {
            return xx(Mp)
          }))
        },
        get: function() {
          return Vp[xx]
        }
      })
    })), Object.defineProperty(Mp, "familyPrefix", {
      enumerable: !0,
      set: function(xx) {
        Vp.cssPrefix = xx, Gp.forEach((function(xx) {
          return xx(Mp)
        }))
      },
      get: function() {
        return Vp.cssPrefix
      }
    }), nx.FontAwesomeConfig = Mp;
    var Gp = [];
    var Sp = 16,
      ip = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function rp() {
      for (var xx = 12, px = ""; xx-- > 0;) px += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return px
    }

    function mp(xx) {
      for (var px = [], gx = (xx || []).length >>> 0; gx--;) px[gx] = xx[gx];
      return px
    }

    function Ep(xx) {
      return xx.classList ? mp(xx.classList) : (xx.getAttribute("class") || "").split(" ").filter((function(xx) {
        return xx
      }))
    }

    function jp(xx) {
      return "".concat(xx).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function Rp(xx) {
      return Object.keys(xx || {}).reduce((function(px, gx) {
        return px + "".concat(gx, ": ").concat(xx[gx].trim(), ";")
      }), "")
    }

    function Ap(xx) {
      return xx.size !== ip.size || xx.x !== ip.x || xx.y !== ip.y || xx.rotate !== ip.rotate || xx.flipX || xx.flipY
    }

    function xg() {
      var xx = "fa",
        px = lp,
        gx = Mp.cssPrefix,
        Zx = Mp.replacementClass,
        Px = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (gx !== xx || Zx !== px) {
        var Ux = new RegExp("\\.".concat(xx, "\\-"), "g"),
          bx = new RegExp("\\--".concat(xx, "\\-"), "g"),
          Fx = new RegExp("\\.".concat(px), "g");
        Px = Px.replace(Ux, ".".concat(gx, "-")).replace(bx, "--".concat(gx, "-")).replace(Fx, ".".concat(Zx))
      }
      return Px
    }
    var pg = !1;

    function gg() {
      Mp.autoAddCss && !pg && (! function(xx) {
        if (xx && Cx) {
          var px = ox.createElement("style");
          px.setAttribute("type", "text/css"), px.innerHTML = xx;
          for (var gx = ox.head.childNodes, Zx = null, Px = gx.length - 1; Px > -1; Px--) {
            var Ux = gx[Px],
              bx = (Ux.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(bx) > -1 && (Zx = Ux)
          }
          ox.head.insertBefore(px, Zx)
        }
      }(xg()), pg = !0)
    }
    var Zg = {
        mixout: function() {
          return {
            dom: {
              css: xg,
              insertCss: gg
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              gg()
            },
            beforeI2svg: function() {
              gg()
            }
          }
        }
      },
      Pg = nx || {};
    Pg[Np] || (Pg[Np] = {}), Pg[Np].styles || (Pg[Np].styles = {}), Pg[Np].hooks || (Pg[Np].hooks = {}), Pg[Np].shims || (Pg[Np].shims = []);
    var Ug = Pg[Np],
      bg = [],
      Fg = function() {
        ox.removeEventListener("DOMContentLoaded", Fg), fg = 1, bg.map((function(xx) {
          return xx()
        }))
      },
      fg = !1;

    function zg(xx) {
      var px = xx.tag,
        gx = xx.attributes,
        Zx = void 0 === gx ? {} : gx,
        Px = xx.children,
        Ux = void 0 === Px ? [] : Px;
      return "string" === typeof xx ? jp(xx) : "<".concat(px, " ").concat(function(xx) {
        return Object.keys(xx || {}).reduce((function(px, gx) {
          return px + "".concat(gx, '="').concat(jp(xx[gx]), '" ')
        }), "").trim()
      }(Zx), ">").concat(Ux.map(zg).join(""), "</").concat(px, ">")
    }

    function kg(xx, px, gx) {
      if (xx && xx[px] && xx[px][gx]) return {
        prefix: px,
        iconName: gx,
        icon: xx[px][gx]
      }
    }
    Cx && ((fg = (ox.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(ox.readyState)) || ox.addEventListener("DOMContentLoaded", Fg));
    var sg = function(xx, px, gx, Zx) {
      var Px, Ux, bx, Fx = Object.keys(xx),
        fx = Fx.length,
        zx = void 0 !== Zx ? function(xx, px) {
          return function(gx, Zx, Px, Ux) {
            return xx.call(px, gx, Zx, Px, Ux)
          }
        }(px, Zx) : px;
      for (void 0 === gx ? (Px = 1, bx = xx[Fx[0]]) : (Px = 0, bx = gx); Px < fx; Px++) bx = zx(bx, xx[Ux = Fx[Px]], Ux, xx);
      return bx
    };

    function ag(xx) {
      return 1 !== kx(xx).length ? null : xx.codePointAt(0).toString(16)
    }

    function wg(xx) {
      return Object.keys(xx).reduce((function(px, gx) {
        var Zx = xx[gx];
        return !!Zx.icon ? px[Zx.iconName] = Zx.icon : px[gx] = Zx, px
      }), {})
    }

    function Ng(xx, px) {
      var gx = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        Zx = void 0 !== gx && gx,
        Px = wg(px);
      "function" !== typeof Ug.hooks.addPack || Zx ? Ug.styles[xx] = fx(fx({}, Ug.styles[xx] || {}), Px) : Ug.hooks.addPack(xx, wg(px)), "fas" === xx && Ng("fa", px)
    }
    var lg = Ug.styles,
      Ig = Ug.shims,
      cg = Object.keys(ep),
      vg = cg.reduce((function(xx, px) {
        return xx[px] = Object.keys(ep[px]), xx
      }), {}),
      dg = null,
      Yg = {},
      qg = {},
      hg = {},
      ng = {},
      og = {};

    function Lg(xx, px) {
      var gx, Zx = px.split("-"),
        Px = Zx[0],
        Ux = Zx.slice(1).join("-");
      return Px !== xx || "" === Ux || (gx = Ux, ~Wp.indexOf(gx)) ? null : Ux
    }
    var Tg, Cg = function() {
      var xx = function(xx) {
        return sg(lg, (function(px, gx, Zx) {
          return px[Zx] = sg(gx, xx, {}), px
        }), {})
      };
      Yg = xx((function(xx, px, gx) {
        (px[3] && (xx[px[3]] = gx), px[2]) && px[2].filter((function(xx) {
          return "number" === typeof xx
        })).forEach((function(px) {
          xx[px.toString(16)] = gx
        }));
        return xx
      })), qg = xx((function(xx, px, gx) {
        (xx[gx] = gx, px[2]) && px[2].filter((function(xx) {
          return "string" === typeof xx
        })).forEach((function(px) {
          xx[px] = gx
        }));
        return xx
      })), og = xx((function(xx, px, gx) {
        var Zx = px[2];
        return xx[gx] = gx, Zx.forEach((function(px) {
          xx[px] = gx
        })), xx
      }));
      var px = "far" in lg || Mp.autoFetchSvg,
        gx = sg(Ig, (function(xx, gx) {
          var Zx = gx[0],
            Px = gx[1],
            Ux = gx[2];
          return "far" !== Px || px || (Px = "fas"), "string" === typeof Zx && (xx.names[Zx] = {
            prefix: Px,
            iconName: Ux
          }), "number" === typeof Zx && (xx.unicodes[Zx.toString(16)] = {
            prefix: Px,
            iconName: Ux
          }), xx
        }), {
          names: {},
          unicodes: {}
        });
      hg = gx.names, ng = gx.unicodes, dg = yg(Mp.styleDefault, {
        family: Mp.familyDefault
      })
    };

    function Hg(xx, px) {
      return (Yg[xx] || {})[px]
    }

    function Bg(xx, px) {
      return (og[xx] || {})[px]
    }

    function eg(xx) {
      return hg[xx] || {
        prefix: null,
        iconName: null
      }
    }

    function Xg() {
      return dg
    }
    Tg = function(xx) {
      dg = yg(xx.styleDefault, {
        family: Mp.familyDefault
      })
    }, Gp.push(Tg), Cg();

    function yg(xx) {
      var px = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        gx = void 0 === px ? Xx : px,
        Zx = Tp[gx][xx];
      if (gx === yx && !xx) return "fad";
      var Px = Hp[gx][xx] || Hp[gx][Zx],
        Ux = xx in Ug.styles ? xx : null;
      return Px || Ux || null
    }

    function Dg(xx) {
      return xx.sort().filter((function(xx, px, gx) {
        return gx.indexOf(xx) === px
      }))
    }
    var Jg = kp.concat(xp);

    function Qg(xx) {
      var px = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        gx = void 0 !== px && px,
        Zx = null,
        Px = Dg(xx.filter((function(xx) {
          return Jg.includes(xx)
        }))),
        Ux = Dg(xx.filter((function(xx) {
          return !Jg.includes(xx)
        }))),
        bx = zx(Px.filter((function(xx) {
          return Zx = xx, !ex.includes(xx)
        })), 1)[0],
        Fx = void 0 === bx ? null : bx,
        kx = function(xx) {
          var px = Xx,
            gx = cg.reduce((function(xx, px) {
              return xx[px] = "".concat(Mp.cssPrefix, "-").concat(px), xx
            }), {});
          return Rx.forEach((function(Zx) {
            (xx.includes(gx[Zx]) || xx.some((function(xx) {
              return vg[Zx].includes(xx)
            }))) && (px = Zx)
          })), px
        }(Px),
        sx = fx(fx({}, function(xx) {
          var px = [],
            gx = null;
          return xx.forEach((function(xx) {
            var Zx = Lg(Mp.cssPrefix, xx);
            Zx ? gx = Zx : xx && px.push(xx)
          })), {
            iconName: gx,
            rest: px
          }
        }(Ux)), {}, {
          prefix: yg(Fx, {
            family: kx
          })
        });
      return fx(fx(fx({}, sx), function(xx) {
        var px = xx.values,
          gx = xx.family,
          Zx = xx.canonical,
          Px = xx.givenPrefix,
          Ux = void 0 === Px ? "" : Px,
          bx = xx.styles,
          Fx = void 0 === bx ? {} : bx,
          fx = xx.config,
          zx = void 0 === fx ? {} : fx,
          kx = gx === yx,
          sx = px.includes("fa-duotone") || px.includes("fad"),
          ax = "duotone" === zx.familyDefault,
          wx = "fad" === Zx.prefix || "fa-duotone" === Zx.prefix;
        !kx && (sx || ax || wx) && (Zx.prefix = "fad");
        (px.includes("fa-brands") || px.includes("fab")) && (Zx.prefix = "fab");
        if (!Zx.prefix && Kg.includes(gx)) {
          if (Object.keys(Fx).find((function(xx) {
              return Wg.includes(xx)
            })) || zx.autoFetchSvg) {
            var Nx = Ax.get(gx).defaultShortPrefixId;
            Zx.prefix = Nx, Zx.iconName = Bg(Zx.prefix, Zx.iconName) || Zx.iconName
          }
        }
        "fa" !== Zx.prefix && "fa" !== Ux || (Zx.prefix = Xg() || "fas");
        return Zx
      }({
        values: xx,
        family: kx,
        styles: lg,
        config: Mp,
        canonical: sx,
        givenPrefix: Zx
      })), function(xx, px, gx) {
        var Zx = gx.prefix,
          Px = gx.iconName;
        if (xx || !Zx || !Px) return {
          prefix: Zx,
          iconName: Px
        };
        var Ux = "fa" === px ? eg(Px) : {},
          bx = Bg(Zx, Px);
        Px = Ux.iconName || bx || Px, "far" !== (Zx = Ux.prefix || Zx) || lg.far || !lg.fas || Mp.autoFetchSvg || (Zx = "fas");
        return {
          prefix: Zx,
          iconName: Px
        }
      }(gx, Zx, sx))
    }
    var Kg = Rx.filter((function(xx) {
        return xx !== Xx || xx !== yx
      })),
      Wg = Object.keys(zp).filter((function(xx) {
        return xx !== Xx
      })).map((function(xx) {
        return Object.keys(zp[xx])
      })).flat();
    var tg = function() {
        return function(xx, px, gx) {
          return px && Px(xx.prototype, px), gx && Px(xx, gx), Object.defineProperty(xx, "prototype", {
            writable: !1
          }), xx
        }((function xx() {
          ! function(xx, px) {
            if (!(xx instanceof px)) throw new TypeError("Cannot call a class as a function")
          }(this, xx), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var xx = this, px = arguments.length, gx = new Array(px), Zx = 0; Zx < px; Zx++) gx[Zx] = arguments[Zx];
            var Px = gx.reduce(this._pullDefinitions, {});
            Object.keys(Px).forEach((function(px) {
              xx.definitions[px] = fx(fx({}, xx.definitions[px] || {}), Px[px]), Ng(px, Px[px]);
              var gx = ep[Xx][px];
              gx && Ng(gx, Px[px]), Cg()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(xx, px) {
            var gx = px.prefix && px.iconName && px.icon ? {
              0: px
            } : px;
            return Object.keys(gx).map((function(px) {
              var Zx = gx[px],
                Px = Zx.prefix,
                Ux = Zx.iconName,
                bx = Zx.icon,
                Fx = bx[2];
              xx[Px] || (xx[Px] = {}), Fx.length > 0 && Fx.forEach((function(px) {
                "string" === typeof px && (xx[Px][px] = bx)
              })), xx[Px][Ux] = bx
            })), xx
          }
        }])
      }(),
      Og = [],
      Vg = {},
      Mg = {},
      Gg = Object.keys(Mg);

    function Sg(xx, px) {
      for (var gx = arguments.length, Zx = new Array(gx > 2 ? gx - 2 : 0), Px = 2; Px < gx; Px++) Zx[Px - 2] = arguments[Px];
      return (Vg[xx] || []).forEach((function(xx) {
        px = xx.apply(null, [px].concat(Zx))
      })), px
    }

    function ug(xx) {
      for (var px = arguments.length, gx = new Array(px > 1 ? px - 1 : 0), Zx = 1; Zx < px; Zx++) gx[Zx - 1] = arguments[Zx];
      (Vg[xx] || []).forEach((function(xx) {
        xx.apply(null, gx)
      }))
    }

    function ig() {
      var xx = arguments[0],
        px = Array.prototype.slice.call(arguments, 1);
      return Mg[xx] ? Mg[xx].apply(null, px) : void 0
    }

    function rg(xx) {
      "fa" === xx.prefix && (xx.prefix = "fas");
      var px = xx.iconName,
        gx = xx.prefix || Xg();
      if (px) return px = Bg(gx, px) || px, kg(mg.definitions, gx, px) || kg(Ug.styles, gx, px)
    }
    var mg = new tg,
      Eg = {
        i2svg: function() {
          var xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return Cx ? (ug("beforeI2svg", xx), ig("pseudoElements2svg", xx), ig("i2svg", xx)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var xx, px = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            gx = px.autoReplaceSvgRoot;
          !1 === Mp.autoReplaceSvg && (Mp.autoReplaceSvg = !0), Mp.observeMutations = !0, xx = function() {
            Rg({
              autoReplaceSvgRoot: gx
            }), ug("watch", px)
          }, Cx && (fg ? setTimeout(xx, 0) : bg.push(xx))
        }
      },
      jg = {
        noAuto: function() {
          Mp.autoReplaceSvg = !1, Mp.observeMutations = !1, ug("noAuto")
        },
        config: Mp,
        dom: Eg,
        parse: {
          icon: function(xx) {
            if (null === xx) return null;
            if ("object" === ax(xx) && xx.prefix && xx.iconName) return {
              prefix: xx.prefix,
              iconName: Bg(xx.prefix, xx.iconName) || xx.iconName
            };
            if (Array.isArray(xx) && 2 === xx.length) {
              var px = 0 === xx[1].indexOf("fa-") ? xx[1].slice(3) : xx[1],
                gx = yg(xx[0]);
              return {
                prefix: gx,
                iconName: Bg(gx, px) || px
              }
            }
            if ("string" === typeof xx && (xx.indexOf("".concat(Mp.cssPrefix, "-")) > -1 || xx.match(yp))) {
              var Zx = Qg(xx.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: Zx.prefix || Xg(),
                iconName: Bg(Zx.prefix, Zx.iconName) || Zx.iconName
              }
            }
            if ("string" === typeof xx) {
              var Px = Xg();
              return {
                prefix: Px,
                iconName: Bg(Px, xx) || xx
              }
            }
          }
        },
        library: mg,
        findIconDefinition: rg,
        toHtml: zg
      },
      Rg = function() {
        var xx = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          px = void 0 === xx ? ox : xx;
        (Object.keys(Ug.styles).length > 0 || Mp.autoFetchSvg) && Cx && Mp.autoReplaceSvg && jg.dom.i2svg({
          node: px
        })
      };

    function Ag(xx, px) {
      return Object.defineProperty(xx, "abstract", {
        get: px
      }), Object.defineProperty(xx, "html", {
        get: function() {
          return xx.abstract.map((function(xx) {
            return zg(xx)
          }))
        }
      }), Object.defineProperty(xx, "node", {
        get: function() {
          if (Cx) {
            var px = ox.createElement("div");
            return px.innerHTML = xx.html, px.children
          }
        }
      }), xx
    }

    function xZ(xx) {
      var px = xx.icons,
        gx = px.main,
        Zx = px.mask,
        Px = xx.prefix,
        Ux = xx.iconName,
        bx = xx.transform,
        Fx = xx.symbol,
        zx = xx.maskId,
        kx = xx.extra,
        sx = xx.watchable,
        ax = void 0 !== sx && sx,
        wx = Zx.found ? Zx : gx,
        Nx = wx.width,
        lx = wx.height,
        Ix = [Mp.replacementClass, Ux ? "".concat(Mp.cssPrefix, "-").concat(Ux) : ""].filter((function(xx) {
          return -1 === kx.classes.indexOf(xx)
        })).filter((function(xx) {
          return "" !== xx || !!xx
        })).concat(kx.classes).join(" "),
        cx = {
          children: [],
          attributes: fx(fx({}, kx.attributes), {}, {
            "data-prefix": Px,
            "data-icon": Ux,
            class: Ix,
            role: kx.attributes.role || "img",
            viewBox: "0 0 ".concat(Nx, " ").concat(lx)
          })
        };
      (function(xx) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(px) {
          return px in xx
        }))
      })(kx.attributes) || kx.attributes["aria-hidden"] || (cx.attributes["aria-hidden"] = "true"), ax && (cx.attributes[Ip] = "");
      var vx = fx(fx({}, cx), {}, {
          prefix: Px,
          iconName: Ux,
          main: gx,
          mask: Zx,
          maskId: zx,
          transform: bx,
          symbol: Fx,
          styles: fx({}, kx.styles)
        }),
        dx = Zx.found && gx.found ? ig("generateAbstractMask", vx) || {
          children: [],
          attributes: {}
        } : ig("generateAbstractIcon", vx) || {
          children: [],
          attributes: {}
        },
        Yx = dx.children,
        qx = dx.attributes;
      return vx.children = Yx, vx.attributes = qx, Fx ? function(xx) {
        var px = xx.prefix,
          gx = xx.iconName,
          Zx = xx.children,
          Px = xx.attributes,
          Ux = xx.symbol,
          bx = !0 === Ux ? "".concat(px, "-").concat(Mp.cssPrefix, "-").concat(gx) : Ux;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: fx(fx({}, Px), {}, {
              id: bx
            }),
            children: Zx
          }]
        }]
      }(vx) : function(xx) {
        var px = xx.children,
          gx = xx.main,
          Zx = xx.mask,
          Px = xx.attributes,
          Ux = xx.styles,
          bx = xx.transform;
        if (Ap(bx) && gx.found && !Zx.found) {
          var Fx = {
            x: gx.width / gx.height / 2,
            y: .5
          };
          Px.style = Rp(fx(fx({}, Ux), {}, {
            "transform-origin": "".concat(Fx.x + bx.x / 16, "em ").concat(Fx.y + bx.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: Px,
          children: px
        }]
      }(vx)
    }

    function pZ(xx) {
      var px = xx.content,
        gx = xx.width,
        Zx = xx.height,
        Px = xx.transform,
        Ux = xx.extra,
        bx = xx.watchable,
        Fx = void 0 !== bx && bx,
        zx = fx(fx({}, Ux.attributes), {}, {
          class: Ux.classes.join(" ")
        });
      Fx && (zx[Ip] = "");
      var kx = fx({}, Ux.styles);
      Ap(Px) && (kx.transform = function(xx) {
        var px = xx.transform,
          gx = xx.width,
          Zx = void 0 === gx ? 16 : gx,
          Px = xx.height,
          Ux = void 0 === Px ? 16 : Px,
          bx = xx.startCentered,
          Fx = void 0 !== bx && bx,
          fx = "";
        return fx += Fx && Hx ? "translate(".concat(px.x / Sp - Zx / 2, "em, ").concat(px.y / Sp - Ux / 2, "em) ") : Fx ? "translate(calc(-50% + ".concat(px.x / Sp, "em), calc(-50% + ").concat(px.y / Sp, "em)) ") : "translate(".concat(px.x / Sp, "em, ").concat(px.y / Sp, "em) "), fx += "scale(".concat(px.size / Sp * (px.flipX ? -1 : 1), ", ").concat(px.size / Sp * (px.flipY ? -1 : 1), ") "), fx + "rotate(".concat(px.rotate, "deg) ")
      }({
        transform: Px,
        startCentered: !0,
        width: gx,
        height: Zx
      }), kx["-webkit-transform"] = kx.transform);
      var sx = Rp(kx);
      sx.length > 0 && (zx.style = sx);
      var ax = [];
      return ax.push({
        tag: "span",
        attributes: zx,
        children: [px]
      }), ax
    }
    var gZ = Ug.styles;

    function ZZ(xx) {
      var px = xx[0],
        gx = xx[1],
        Zx = zx(xx.slice(4), 1)[0];
      return {
        found: !0,
        width: px,
        height: gx,
        icon: Array.isArray(Zx) ? {
          tag: "g",
          attributes: {
            class: "".concat(Mp.cssPrefix, "-").concat(Kp.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(Mp.cssPrefix, "-").concat(Kp.SECONDARY),
              fill: "currentColor",
              d: Zx[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(Mp.cssPrefix, "-").concat(Kp.PRIMARY),
              fill: "currentColor",
              d: Zx[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: Zx
          }
        }
      }
    }
    var PZ = {
      found: !1,
      width: 512,
      height: 512
    };

    function UZ(xx, px) {
      var gx = px;
      return "fa" === px && null !== Mp.styleDefault && (px = Xg()), new Promise((function(Zx, Px) {
        if ("fa" === gx) {
          var Ux = eg(xx) || {};
          xx = Ux.iconName || xx, px = Ux.prefix || px
        }
        if (xx && px && gZ[px] && gZ[px][xx]) return Zx(ZZ(gZ[px][xx]));
        ! function(xx, px) {
          np || Mp.showMissingIcons || !xx || console.error('Icon with name "'.concat(xx, '" and prefix "').concat(px, '" is missing.'))
        }(xx, px), Zx(fx(fx({}, PZ), {}, {
          icon: Mp.showMissingIcons && xx && ig("missingIconAbstract") || {}
        }))
      }))
    }
    var bZ = function() {},
      FZ = Mp.measurePerformance && Tx && Tx.mark && Tx.measure ? Tx : {
        mark: bZ,
        measure: bZ
      },
      fZ = 'FA "7.2.0"',
      zZ = function(xx) {
        FZ.mark("".concat(fZ, " ").concat(xx, " ends")), FZ.measure("".concat(fZ, " ").concat(xx), "".concat(fZ, " ").concat(xx, " begins"), "".concat(fZ, " ").concat(xx, " ends"))
      },
      kZ = function(xx) {
        return FZ.mark("".concat(fZ, " ").concat(xx, " begins")),
          function() {
            return zZ(xx)
          }
      },
      sZ = function() {};

    function aZ(xx) {
      return "string" === typeof(xx.getAttribute ? xx.getAttribute(Ip) : null)
    }

    function wZ(xx) {
      return ox.createElementNS("http://www.w3.org/2000/svg", xx)
    }

    function NZ(xx) {
      return ox.createElement(xx)
    }

    function lZ(xx) {
      var px = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        gx = void 0 === px ? "svg" === xx.tag ? wZ : NZ : px;
      if ("string" === typeof xx) return ox.createTextNode(xx);
      var Zx = gx(xx.tag);
      return Object.keys(xx.attributes || []).forEach((function(px) {
        Zx.setAttribute(px, xx.attributes[px])
      })), (xx.children || []).forEach((function(xx) {
        Zx.appendChild(lZ(xx, {
          ceFn: gx
        }))
      })), Zx
    }
    var IZ = {
      replace: function(xx) {
        var px = xx[0];
        if (px.parentNode)
          if (xx[1].forEach((function(xx) {
              px.parentNode.insertBefore(lZ(xx), px)
            })), null === px.getAttribute(Ip) && Mp.keepOriginalSource) {
            var gx = ox.createComment(function(xx) {
              var px = " ".concat(xx.outerHTML, " ");
              return "".concat(px, "Font Awesome fontawesome.com ")
            }(px));
            px.parentNode.replaceChild(gx, px)
          } else px.remove()
      },
      nest: function(xx) {
        var px = xx[0],
          gx = xx[1];
        if (~Ep(px).indexOf(Mp.replacementClass)) return IZ.replace(xx);
        var Zx = new RegExp("".concat(Mp.cssPrefix, "-.*"));
        if (delete gx[0].attributes.id, gx[0].attributes.class) {
          var Px = gx[0].attributes.class.split(" ").reduce((function(xx, px) {
            return px === Mp.replacementClass || px.match(Zx) ? xx.toSvg.push(px) : xx.toNode.push(px), xx
          }), {
            toNode: [],
            toSvg: []
          });
          gx[0].attributes.class = Px.toSvg.join(" "), 0 === Px.toNode.length ? px.removeAttribute("class") : px.setAttribute("class", Px.toNode.join(" "))
        }
        var Ux = gx.map((function(xx) {
          return zg(xx)
        })).join("\n");
        px.setAttribute(Ip, ""), px.innerHTML = Ux
      }
    };

    function cZ(xx) {
      xx()
    }

    function vZ(xx, px) {
      var gx = "function" === typeof px ? px : sZ;
      if (0 === xx.length) gx();
      else {
        var Zx = cZ;
        "async" === Mp.mutateApproach && (Zx = nx.requestAnimationFrame || cZ), Zx((function() {
          var px = !0 === Mp.autoReplaceSvg ? IZ.replace : IZ[Mp.autoReplaceSvg] || IZ.replace,
            Zx = kZ("mutate");
          xx.map(px), Zx(), gx()
        }))
      }
    }
    var dZ = !1;

    function YZ() {
      dZ = !0
    }

    function qZ() {
      dZ = !1
    }
    var hZ = null;

    function nZ(xx) {
      if (Lx && Mp.observeMutations) {
        var px = xx.treeCallback,
          gx = void 0 === px ? sZ : px,
          Zx = xx.nodeCallback,
          Px = void 0 === Zx ? sZ : Zx,
          Ux = xx.pseudoElementsCallback,
          bx = void 0 === Ux ? sZ : Ux,
          Fx = xx.observeMutationsRoot,
          fx = void 0 === Fx ? ox : Fx;
        hZ = new Lx((function(xx) {
          if (!dZ) {
            var px = Xg();
            mp(xx).forEach((function(xx) {
              if ("childList" === xx.type && xx.addedNodes.length > 0 && !aZ(xx.addedNodes[0]) && (Mp.searchPseudoElements && bx(xx.target), gx(xx.target)), "attributes" === xx.type && xx.target.parentNode && Mp.searchPseudoElements && bx([xx.target], !0), "attributes" === xx.type && aZ(xx.target) && ~Qp.indexOf(xx.attributeName))
                if ("class" === xx.attributeName && function(xx) {
                    var px = xx.getAttribute ? xx.getAttribute(vp) : null,
                      gx = xx.getAttribute ? xx.getAttribute(dp) : null;
                    return px && gx
                  }(xx.target)) {
                  var Zx = Qg(Ep(xx.target)),
                    Ux = Zx.prefix,
                    Fx = Zx.iconName;
                  xx.target.setAttribute(vp, Ux || px), Fx && xx.target.setAttribute(dp, Fx)
                } else(fx = xx.target) && fx.classList && fx.classList.contains && fx.classList.contains(Mp.replacementClass) && Px(xx.target);
              var fx
            }))
          }
        })), Cx && hZ.observe(fx, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function oZ(xx) {
      var px, gx, Zx = xx.getAttribute("data-prefix"),
        Px = xx.getAttribute("data-icon"),
        Ux = void 0 !== xx.innerText ? xx.innerText.trim() : "",
        bx = Qg(Ep(xx));
      return bx.prefix || (bx.prefix = Xg()), Zx && Px && (bx.prefix = Zx, bx.iconName = Px), bx.iconName && bx.prefix || (bx.prefix && Ux.length > 0 && (bx.iconName = (px = bx.prefix, gx = xx.innerText, (qg[px] || {})[gx] || Hg(bx.prefix, ag(xx.innerText)))), !bx.iconName && Mp.autoFetchSvg && xx.firstChild && xx.firstChild.nodeType === Node.TEXT_NODE && (bx.iconName = xx.firstChild.data)), bx
    }

    function LZ(xx) {
      var px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        gx = oZ(xx),
        Zx = gx.iconName,
        Px = gx.prefix,
        Ux = gx.rest,
        bx = function(xx) {
          return mp(xx.attributes).reduce((function(xx, px) {
            return "class" !== xx.name && "style" !== xx.name && (xx[px.name] = px.value), xx
          }), {})
        }(xx),
        Fx = Sg("parseNodeAttributes", {}, xx),
        zx = px.styleParser ? function(xx) {
          var px = xx.getAttribute("style"),
            gx = [];
          return px && (gx = px.split(";").reduce((function(xx, px) {
            var gx = px.split(":"),
              Zx = gx[0],
              Px = gx.slice(1);
            return Zx && Px.length > 0 && (xx[Zx] = Px.join(":").trim()), xx
          }), {})), gx
        }(xx) : [];
      return fx({
        iconName: Zx,
        prefix: Px,
        transform: ip,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: Ux,
          styles: zx,
          attributes: bx
        }
      }, Fx)
    }
    var TZ = Ug.styles;

    function CZ(xx) {
      var px = "nest" === Mp.autoReplaceSvg ? LZ(xx, {
        styleParser: !1
      }) : LZ(xx);
      return ~px.extra.classes.indexOf(Dp) ? ig("generateLayersText", xx, px) : ig("generateSvgReplacementMutation", xx, px)
    }

    function HZ(xx) {
      var px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!Cx) return Promise.resolve();
      var gx = ox.documentElement.classList,
        Zx = function(xx) {
          return gx.add("".concat(Yp, "-").concat(xx))
        },
        Px = function(xx) {
          return gx.remove("".concat(Yp, "-").concat(xx))
        },
        Ux = Mp.autoFetchSvg ? [].concat(kx(xp), kx(kp)) : ex.concat(Object.keys(TZ));
      Ux.includes("fa") || Ux.push("fa");
      var bx = [".".concat(Dp, ":not([").concat(Ip, "])")].concat(Ux.map((function(xx) {
        return ".".concat(xx, ":not([").concat(Ip, "])")
      }))).join(", ");
      if (0 === bx.length) return Promise.resolve();
      var Fx = [];
      try {
        Fx = mp(xx.querySelectorAll(bx))
      } catch (sx) {}
      if (!(Fx.length > 0)) return Promise.resolve();
      Zx("pending"), Px("complete");
      var fx = kZ("onTree"),
        zx = Fx.reduce((function(xx, px) {
          try {
            var gx = CZ(px);
            gx && xx.push(gx)
          } catch (sx) {
            np || "MissingIcon" === sx.name && console.error(sx)
          }
          return xx
        }), []);
      return new Promise((function(xx, gx) {
        Promise.all(zx).then((function(gx) {
          vZ(gx, (function() {
            Zx("active"), Zx("complete"), Px("pending"), "function" === typeof px && px(), fx(), xx()
          }))
        })).catch((function(xx) {
          fx(), gx(xx)
        }))
      }))
    }

    function BZ(xx) {
      var px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      CZ(xx).then((function(xx) {
        xx && vZ([xx], px)
      }))
    }
    var eZ = function(xx) {
        var px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          gx = px.transform,
          Zx = void 0 === gx ? ip : gx,
          Px = px.symbol,
          Ux = void 0 !== Px && Px,
          bx = px.mask,
          Fx = void 0 === bx ? null : bx,
          zx = px.maskId,
          kx = void 0 === zx ? null : zx,
          sx = px.classes,
          ax = void 0 === sx ? [] : sx,
          wx = px.attributes,
          Nx = void 0 === wx ? {} : wx,
          lx = px.styles,
          Ix = void 0 === lx ? {} : lx;
        if (xx) {
          var cx = xx.prefix,
            vx = xx.iconName,
            dx = xx.icon;
          return Ag(fx({
            type: "icon"
          }, xx), (function() {
            return ug("beforeDOMElementCreation", {
              iconDefinition: xx,
              params: px
            }), xZ({
              icons: {
                main: ZZ(dx),
                mask: Fx ? ZZ(Fx.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: cx,
              iconName: vx,
              transform: fx(fx({}, ip), Zx),
              symbol: Ux,
              maskId: kx,
              extra: {
                attributes: Nx,
                styles: Ix,
                classes: ax
              }
            })
          }))
        }
      },
      XZ = {
        mixout: function() {
          return {
            icon: (xx = eZ, function(px) {
              var gx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Zx = (px || {}).icon ? px : rg(px || {}),
                Px = gx.mask;
              return Px && (Px = (Px || {}).icon ? Px : rg(Px || {})), xx(Zx, fx(fx({}, gx), {}, {
                mask: Px
              }))
            })
          };
          var xx
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(xx) {
              return xx.treeCallback = HZ, xx.nodeCallback = BZ, xx
            }
          }
        },
        provides: function(xx) {
          xx.i2svg = function(xx) {
            var px = xx.node,
              gx = void 0 === px ? ox : px,
              Zx = xx.callback;
            return HZ(gx, void 0 === Zx ? function() {} : Zx)
          }, xx.generateSvgReplacementMutation = function(xx, px) {
            var gx = px.iconName,
              Zx = px.prefix,
              Px = px.transform,
              Ux = px.symbol,
              bx = px.mask,
              Fx = px.maskId,
              fx = px.extra;
            return new Promise((function(px, kx) {
              Promise.all([UZ(gx, Zx), bx.iconName ? UZ(bx.iconName, bx.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(bx) {
                var kx = zx(bx, 2),
                  sx = kx[0],
                  ax = kx[1];
                px([xx, xZ({
                  icons: {
                    main: sx,
                    mask: ax
                  },
                  prefix: Zx,
                  iconName: gx,
                  transform: Px,
                  symbol: Ux,
                  maskId: Fx,
                  extra: fx,
                  watchable: !0
                })])
              })).catch(kx)
            }))
          }, xx.generateAbstractIcon = function(xx) {
            var px, gx = xx.children,
              Zx = xx.attributes,
              Px = xx.main,
              Ux = xx.transform,
              bx = Rp(xx.styles);
            return bx.length > 0 && (Zx.style = bx), Ap(Ux) && (px = ig("generateAbstractTransformGrouping", {
              main: Px,
              transform: Ux,
              containerWidth: Px.width,
              iconWidth: Px.width
            })), gx.push(px || Px.icon), {
              children: gx,
              attributes: Zx
            }
          }
        }
      },
      yZ = {
        mixout: function() {
          return {
            layer: function(xx) {
              var px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                gx = px.classes,
                Zx = void 0 === gx ? [] : gx;
              return Ag({
                type: "layer"
              }, (function() {
                ug("beforeDOMElementCreation", {
                  assembler: xx,
                  params: px
                });
                var gx = [];
                return xx((function(xx) {
                  Array.isArray(xx) ? xx.map((function(xx) {
                    gx = gx.concat(xx.abstract)
                  })) : gx = gx.concat(xx.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(Mp.cssPrefix, "-layers")].concat(kx(Zx)).join(" ")
                  },
                  children: gx
                }]
              }))
            }
          }
        }
      },
      DZ = {
        mixout: function() {
          return {
            counter: function(xx) {
              var px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                gx = px.title,
                Zx = void 0 === gx ? null : gx,
                Px = px.classes,
                Ux = void 0 === Px ? [] : Px,
                bx = px.attributes,
                Fx = void 0 === bx ? {} : bx,
                zx = px.styles,
                sx = void 0 === zx ? {} : zx;
              return Ag({
                type: "counter",
                content: xx
              }, (function() {
                return ug("beforeDOMElementCreation", {
                    content: xx,
                    params: px
                  }),
                  function(xx) {
                    var px = xx.content,
                      gx = xx.extra,
                      Zx = fx(fx({}, gx.attributes), {}, {
                        class: gx.classes.join(" ")
                      }),
                      Px = Rp(gx.styles);
                    Px.length > 0 && (Zx.style = Px);
                    var Ux = [];
                    return Ux.push({
                      tag: "span",
                      attributes: Zx,
                      children: [px]
                    }), Ux
                  }({
                    content: xx.toString(),
                    title: Zx,
                    extra: {
                      attributes: Fx,
                      styles: sx,
                      classes: ["".concat(Mp.cssPrefix, "-layers-counter")].concat(kx(Ux))
                    }
                  })
              }))
            }
          }
        }
      },
      JZ = {
        mixout: function() {
          return {
            text: function(xx) {
              var px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                gx = px.transform,
                Zx = void 0 === gx ? ip : gx,
                Px = px.classes,
                Ux = void 0 === Px ? [] : Px,
                bx = px.attributes,
                Fx = void 0 === bx ? {} : bx,
                zx = px.styles,
                sx = void 0 === zx ? {} : zx;
              return Ag({
                type: "text",
                content: xx
              }, (function() {
                return ug("beforeDOMElementCreation", {
                  content: xx,
                  params: px
                }), pZ({
                  content: xx,
                  transform: fx(fx({}, ip), Zx),
                  extra: {
                    attributes: Fx,
                    styles: sx,
                    classes: ["".concat(Mp.cssPrefix, "-layers-text")].concat(kx(Ux))
                  }
                })
              }))
            }
          }
        },
        provides: function(xx) {
          xx.generateLayersText = function(xx, px) {
            var gx = px.transform,
              Zx = px.extra,
              Px = null,
              Ux = null;
            if (Hx) {
              var bx = parseInt(getComputedStyle(xx).fontSize, 10),
                Fx = xx.getBoundingClientRect();
              Px = Fx.width / bx, Ux = Fx.height / bx
            }
            return Promise.resolve([xx, pZ({
              content: xx.innerHTML,
              width: Px,
              height: Ux,
              transform: gx,
              extra: Zx,
              watchable: !0
            })])
          }
        }
      },
      QZ = new RegExp('"', "ug"),
      KZ = [1105920, 1112319],
      WZ = fx(fx(fx(fx({}, {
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
      tZ = Object.keys(WZ).reduce((function(xx, px) {
        return xx[px.toLowerCase()] = WZ[px], xx
      }), {}),
      OZ = Object.keys(tZ).reduce((function(xx, px) {
        var gx = tZ[px];
        return xx[px] = gx[900] || kx(Object.entries(gx))[0][1], xx
      }), {});

    function VZ(xx, px) {
      var gx = "".concat("data-fa-pseudo-element-pending").concat(px.replace(":", "-"));
      return new Promise((function(Zx, Px) {
        if (null !== xx.getAttribute(gx)) return Zx();
        var Ux = mp(xx.children).filter((function(xx) {
            return xx.getAttribute(cp) === px
          }))[0],
          bx = nx.getComputedStyle(xx, px),
          Fx = bx.getPropertyValue("font-family"),
          zx = Fx.match(Jp),
          sx = bx.getPropertyValue("font-weight"),
          ax = bx.getPropertyValue("content");
        if (Ux && !zx) return xx.removeChild(Ux), Zx();
        if (zx && "none" !== ax && "" !== ax) {
          var wx = bx.getPropertyValue("content"),
            Nx = function(xx, px) {
              var gx = xx.replace(/^['"]|['"]$/g, "").toLowerCase(),
                Zx = parseInt(px),
                Px = isNaN(Zx) ? "normal" : Zx;
              return (tZ[gx] || {})[Px] || OZ[gx]
            }(Fx, sx),
            lx = function(xx) {
              return ag(kx(xx.replace(QZ, ""))[0] || "")
            }(wx),
            Ix = zx[0].startsWith("FontAwesome"),
            cx = function(xx) {
              var px = xx.getPropertyValue("font-feature-settings").includes("ss01"),
                gx = xx.getPropertyValue("content").replace(QZ, ""),
                Zx = gx.codePointAt(0),
                Px = Zx >= KZ[0] && Zx <= KZ[1],
                Ux = 2 === gx.length && gx[0] === gx[1];
              return Px || Ux || px
            }(bx),
            vx = Hg(Nx, lx),
            dx = vx;
          if (Ix) {
            var Yx = function(xx) {
              var px = ng[xx],
                gx = Hg("fas", xx);
              return px || (gx ? {
                prefix: "fas",
                iconName: gx
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(lx);
            Yx.iconName && Yx.prefix && (vx = Yx.iconName, Nx = Yx.prefix)
          }
          if (!vx || cx || Ux && Ux.getAttribute(vp) === Nx && Ux.getAttribute(dp) === dx) Zx();
          else {
            xx.setAttribute(gx, dx), Ux && xx.removeChild(Ux);
            var qx = {
                iconName: null,
                prefix: null,
                transform: ip,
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
              hx = qx.extra;
            hx.attributes[cp] = px, UZ(vx, Nx).then((function(Px) {
              var Ux = xZ(fx(fx({}, qx), {}, {
                  icons: {
                    main: Px,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: Nx,
                  iconName: dx,
                  extra: hx,
                  watchable: !0
                })),
                bx = ox.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === px ? xx.insertBefore(bx, xx.firstChild) : xx.appendChild(bx), bx.outerHTML = Ux.map((function(xx) {
                return zg(xx)
              })).join("\n"), xx.removeAttribute(gx), Zx()
            })).catch(Px)
          }
        } else Zx()
      }))
    }

    function MZ(xx) {
      return Promise.all([VZ(xx, "::before"), VZ(xx, "::after")])
    }

    function GZ(xx) {
      return xx.parentNode !== document.head && !~qp.indexOf(xx.tagName.toUpperCase()) && !xx.getAttribute(cp) && (!xx.parentNode || "svg" !== xx.parentNode.tagName)
    }
    var SZ = function(xx) {
        return !!xx && hp.some((function(px) {
          return xx.includes(px)
        }))
      },
      uZ = function(xx) {
        if (!xx) return [];
        var px = new Set,
          gx = xx.split(/,(?![^()]*\))/).map((function(xx) {
            return xx.trim()
          }));
        gx = gx.flatMap((function(xx) {
          return xx.includes("(") ? xx : xx.split(",").map((function(xx) {
            return xx.trim()
          }))
        }));
        var Zx, Px = Ux(gx);
        try {
          for (Px.s(); !(Zx = Px.n()).done;) {
            var bx = Zx.value;
            if (SZ(bx)) {
              var Fx = hp.reduce((function(xx, px) {
                return xx.replace(px, "")
              }), bx);
              "" !== Fx && "*" !== Fx && px.add(Fx)
            }
          }
        } catch (fx) {
          Px.e(fx)
        } finally {
          Px.f()
        }
        return px
      };

    function iZ(xx) {
      if (Cx) {
        var px;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) px = xx;
        else if (Mp.searchPseudoElementsFullScan) px = xx.querySelectorAll("*");
        else {
          var gx, Zx = new Set,
            Px = Ux(document.styleSheets);
          try {
            for (Px.s(); !(gx = Px.n()).done;) {
              var bx = gx.value;
              try {
                var Fx, fx = Ux(bx.cssRules);
                try {
                  for (fx.s(); !(Fx = fx.n()).done;) {
                    var zx, kx = Fx.value,
                      sx = Ux(uZ(kx.selectorText));
                    try {
                      for (sx.s(); !(zx = sx.n()).done;) {
                        var ax = zx.value;
                        Zx.add(ax)
                      }
                    } catch (Nx) {
                      sx.e(Nx)
                    } finally {
                      sx.f()
                    }
                  }
                } catch (Nx) {
                  fx.e(Nx)
                } finally {
                  fx.f()
                }
              } catch (lx) {
                Mp.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(bx.href, " (").concat(lx.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (Nx) {
            Px.e(Nx)
          } finally {
            Px.f()
          }
          if (!Zx.size) return;
          var wx = Array.from(Zx).join(", ");
          try {
            px = xx.querySelectorAll(wx)
          } catch (Ix) {}
        }
        return new Promise((function(xx, gx) {
          var Zx = mp(px).filter(GZ).map(MZ),
            Px = kZ("searchPseudoElements");
          YZ(), Promise.all(Zx).then((function() {
            Px(), qZ(), xx()
          })).catch((function() {
            Px(), qZ(), gx()
          }))
        }))
      }
    }
    var rZ = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(xx) {
              return xx.pseudoElementsCallback = iZ, xx
            }
          }
        },
        provides: function(xx) {
          xx.pseudoElements2svg = function(xx) {
            var px = xx.node,
              gx = void 0 === px ? ox : px;
            Mp.searchPseudoElements && iZ(gx)
          }
        }
      },
      mZ = !1,
      EZ = function(xx) {
        return xx.toLowerCase().split(" ").reduce((function(xx, px) {
          var gx = px.toLowerCase().split("-"),
            Zx = gx[0],
            Px = gx.slice(1).join("-");
          if (Zx && "h" === Px) return xx.flipX = !0, xx;
          if (Zx && "v" === Px) return xx.flipY = !0, xx;
          if (Px = parseFloat(Px), isNaN(Px)) return xx;
          switch (Zx) {
            case "grow":
              xx.size = xx.size + Px;
              break;
            case "shrink":
              xx.size = xx.size - Px;
              break;
            case "left":
              xx.x = xx.x - Px;
              break;
            case "right":
              xx.x = xx.x + Px;
              break;
            case "up":
              xx.y = xx.y - Px;
              break;
            case "down":
              xx.y = xx.y + Px;
              break;
            case "rotate":
              xx.rotate = xx.rotate + Px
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
      jZ = {
        mixout: function() {
          return {
            parse: {
              transform: function(xx) {
                return EZ(xx)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(xx, px) {
              var gx = px.getAttribute("data-fa-transform");
              return gx && (xx.transform = EZ(gx)), xx
            }
          }
        },
        provides: function(xx) {
          xx.generateAbstractTransformGrouping = function(xx) {
            var px = xx.main,
              gx = xx.transform,
              Zx = xx.containerWidth,
              Px = xx.iconWidth,
              Ux = {
                transform: "translate(".concat(Zx / 2, " 256)")
              },
              bx = "translate(".concat(32 * gx.x, ", ").concat(32 * gx.y, ") "),
              Fx = "scale(".concat(gx.size / 16 * (gx.flipX ? -1 : 1), ", ").concat(gx.size / 16 * (gx.flipY ? -1 : 1), ") "),
              zx = "rotate(".concat(gx.rotate, " 0 0)"),
              kx = {
                outer: Ux,
                inner: {
                  transform: "".concat(bx, " ").concat(Fx, " ").concat(zx)
                },
                path: {
                  transform: "translate(".concat(Px / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: fx({}, kx.outer),
              children: [{
                tag: "g",
                attributes: fx({}, kx.inner),
                children: [{
                  tag: px.icon.tag,
                  children: px.icon.children,
                  attributes: fx(fx({}, px.icon.attributes), kx.path)
                }]
              }]
            }
          }
        }
      },
      RZ = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function AZ(xx) {
      var px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return xx.attributes && (xx.attributes.fill || px) && (xx.attributes.fill = "black"), xx
    }
    var xP = {
        hooks: function() {
          return {
            parseNodeAttributes: function(xx, px) {
              var gx = px.getAttribute("data-fa-mask"),
                Zx = gx ? Qg(gx.split(" ").map((function(xx) {
                  return xx.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return Zx.prefix || (Zx.prefix = Xg()), xx.mask = Zx, xx.maskId = px.getAttribute("data-fa-mask-id"), xx
            }
          }
        },
        provides: function(xx) {
          xx.generateAbstractMask = function(xx) {
            var px, gx = xx.children,
              Zx = xx.attributes,
              Px = xx.main,
              Ux = xx.mask,
              bx = xx.maskId,
              Fx = xx.transform,
              zx = Px.width,
              kx = Px.icon,
              sx = Ux.width,
              ax = Ux.icon,
              wx = function(xx) {
                var px = xx.transform,
                  gx = xx.containerWidth,
                  Zx = xx.iconWidth,
                  Px = {
                    transform: "translate(".concat(gx / 2, " 256)")
                  },
                  Ux = "translate(".concat(32 * px.x, ", ").concat(32 * px.y, ") "),
                  bx = "scale(".concat(px.size / 16 * (px.flipX ? -1 : 1), ", ").concat(px.size / 16 * (px.flipY ? -1 : 1), ") "),
                  Fx = "rotate(".concat(px.rotate, " 0 0)");
                return {
                  outer: Px,
                  inner: {
                    transform: "".concat(Ux, " ").concat(bx, " ").concat(Fx)
                  },
                  path: {
                    transform: "translate(".concat(Zx / 2 * -1, " -256)")
                  }
                }
              }({
                transform: Fx,
                containerWidth: sx,
                iconWidth: zx
              }),
              Nx = {
                tag: "rect",
                attributes: fx(fx({}, RZ), {}, {
                  fill: "white"
                })
              },
              lx = kx.children ? {
                children: kx.children.map(AZ)
              } : {},
              Ix = {
                tag: "g",
                attributes: fx({}, wx.inner),
                children: [AZ(fx({
                  tag: kx.tag,
                  attributes: fx(fx({}, kx.attributes), wx.path)
                }, lx))]
              },
              cx = {
                tag: "g",
                attributes: fx({}, wx.outer),
                children: [Ix]
              },
              vx = "mask-".concat(bx || rp()),
              dx = "clip-".concat(bx || rp()),
              Yx = {
                tag: "mask",
                attributes: fx(fx({}, RZ), {}, {
                  id: vx,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [Nx, cx]
              },
              qx = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: dx
                  },
                  children: (px = ax, "g" === px.tag ? px.children : [px])
                }, Yx]
              };
            return gx.push(qx, {
              tag: "rect",
              attributes: fx({
                fill: "currentColor",
                "clip-path": "url(#".concat(dx, ")"),
                mask: "url(#".concat(vx, ")")
              }, RZ)
            }), {
              children: gx,
              attributes: Zx
            }
          }
        }
      },
      pP = {
        provides: function(xx) {
          var px = !1;
          nx.matchMedia && (px = nx.matchMedia("(prefers-reduced-motion: reduce)").matches), xx.missingIconAbstract = function() {
            var xx = [],
              gx = {
                fill: "currentColor"
              },
              Zx = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            xx.push({
              tag: "path",
              attributes: fx(fx({}, gx), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var Px = fx(fx({}, Zx), {}, {
                attributeName: "opacity"
              }),
              Ux = {
                tag: "circle",
                attributes: fx(fx({}, gx), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return px || Ux.children.push({
              tag: "animate",
              attributes: fx(fx({}, Zx), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: fx(fx({}, Px), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), xx.push(Ux), xx.push({
              tag: "path",
              attributes: fx(fx({}, gx), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: px ? [] : [{
                tag: "animate",
                attributes: fx(fx({}, Px), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), px || xx.push({
              tag: "path",
              attributes: fx(fx({}, gx), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: fx(fx({}, Px), {}, {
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
    ! function(xx, px) {
      var gx = px.mixoutsTo;
      Og = xx, Vg = {}, Object.keys(Mg).forEach((function(xx) {
        -1 === Gg.indexOf(xx) && delete Mg[xx]
      })), Og.forEach((function(xx) {
        var px = xx.mixout ? xx.mixout() : {};
        if (Object.keys(px).forEach((function(xx) {
            "function" === typeof px[xx] && (gx[xx] = px[xx]), "object" === ax(px[xx]) && Object.keys(px[xx]).forEach((function(Zx) {
              gx[xx] || (gx[xx] = {}), gx[xx][Zx] = px[xx][Zx]
            }))
          })), xx.hooks) {
          var Zx = xx.hooks();
          Object.keys(Zx).forEach((function(xx) {
            Vg[xx] || (Vg[xx] = []), Vg[xx].push(Zx[xx])
          }))
        }
        xx.provides && xx.provides(Mg)
      }))
    }([Zg, XZ, yZ, DZ, JZ, rZ, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              YZ(), mZ = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            nZ(Sg("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            hZ && hZ.disconnect()
          },
          watch: function(xx) {
            var px = xx.observeMutationsRoot;
            mZ ? qZ() : nZ(Sg("mutationObserverCallbacks", {
              observeMutationsRoot: px
            }))
          }
        }
      }
    }, jZ, xP, pP, {
      hooks: function() {
        return {
          parseNodeAttributes: function(xx, px) {
            var gx = px.getAttribute("data-fa-symbol"),
              Zx = null !== gx && ("" === gx || gx);
            return xx.symbol = Zx, xx
          }
        }
      }
    }], {
      mixoutsTo: jg
    });
    var gP = jg.noAuto,
      ZP = jg.config,
      PP = jg.library,
      UP = jg.dom,
      bP = jg.parse,
      FP = jg.findIconDefinition,
      fP = jg.toHtml,
      zP = jg.icon,
      kP = jg.layer,
      sP = jg.text,
      aP = jg.counter
  },
  8841: xx => {
    xx.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);