/*! For license information please see 2goem.fa-renderer.872664ce.chunk.js.LICENSE.txt */
export const id = 39;
export const ids = [39];
export const modules = {
  8079: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      FontAwesomeIcon: () => Yx
    });
    var rx = Ox(8077),
      Kx = Ox(6157),
      hx = Ox.n(Kx),
      cx = Ox(64);

    function Jx(xx, Hx) {
      (null == Hx || Hx > xx.length) && (Hx = xx.length);
      for (var Ox = 0, rx = Array(Hx); Ox < Hx; Ox++) rx[Ox] = xx[Ox];
      return rx
    }

    function tx(xx, Hx, Ox) {
      return (Hx = function(xx) {
        var Hx = function(xx, Hx) {
          if ("object" != typeof xx || !xx) return xx;
          var Ox = xx[Symbol.toPrimitive];
          if (void 0 !== Ox) {
            var rx = Ox.call(xx, Hx || "default");
            if ("object" != typeof rx) return rx;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Hx ? String : Number)(xx)
        }(xx, "string");
        return "symbol" == typeof Hx ? Hx : Hx + ""
      }(Hx)) in xx ? Object.defineProperty(xx, Hx, {
        value: Ox,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Hx] = Ox, xx
    }

    function Sx(xx, Hx) {
      var Ox = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var rx = Object.getOwnPropertySymbols(xx);
        Hx && (rx = rx.filter((function(Hx) {
          return Object.getOwnPropertyDescriptor(xx, Hx).enumerable
        }))), Ox.push.apply(Ox, rx)
      }
      return Ox
    }

    function Dx(xx) {
      for (var Hx = 1; Hx < arguments.length; Hx++) {
        var Ox = null != arguments[Hx] ? arguments[Hx] : {};
        Hx % 2 ? Sx(Object(Ox), !0).forEach((function(Hx) {
          tx(xx, Hx, Ox[Hx])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Ox)) : Sx(Object(Ox)).forEach((function(Hx) {
          Object.defineProperty(xx, Hx, Object.getOwnPropertyDescriptor(Ox, Hx))
        }))
      }
      return xx
    }

    function ox(xx, Hx) {
      return function(xx) {
        if (Array.isArray(xx)) return xx
      }(xx) || function(xx, Hx) {
        var Ox = null == xx ? null : "undefined" != typeof Symbol && xx[Symbol.iterator] || xx["@@iterator"];
        if (null != Ox) {
          var rx, Kx, hx, cx, Jx = [],
            tx = !0,
            Sx = !1;
          try {
            if (hx = (Ox = Ox.call(xx)).next, 0 === Hx) {
              if (Object(Ox) !== Ox) return;
              tx = !1
            } else
              for (; !(tx = (rx = hx.call(Ox)).done) && (Jx.push(rx.value), Jx.length !== Hx); tx = !0);
          } catch (xx) {
            Sx = !0, Kx = xx
          } finally {
            try {
              if (!tx && null != Ox.return && (cx = Ox.return(), Object(cx) !== cx)) return
            } finally {
              if (Sx) throw Kx
            }
          }
          return Jx
        }
      }(xx, Hx) || Ix(xx, Hx) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ix(xx) {
      return function(xx) {
        if (Array.isArray(xx)) return Jx(xx)
      }(xx) || function(xx) {
        if ("undefined" != typeof Symbol && null != xx[Symbol.iterator] || null != xx["@@iterator"]) return Array.from(xx)
      }(xx) || Ix(xx) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Xx(xx) {
      return Xx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, Xx(xx)
    }

    function Ix(xx, Hx) {
      if (xx) {
        if ("string" == typeof xx) return Jx(xx, Hx);
        var Ox = {}.toString.call(xx).slice(8, -1);
        return "Object" === Ox && xx.constructor && (Ox = xx.constructor.name), "Map" === Ox || "Set" === Ox ? Array.from(xx) : "Arguments" === Ox || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ox) ? Jx(xx, Hx) : void 0
      }
    }
    var jx;
    try {
      var Nx = Ox(8088);
      jx = Nx.version
    } catch (ux) {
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

    function Ax(xx) {
      var Hx = xx.beat,
        Ox = xx.fade,
        rx = xx.beatFade,
        Kx = xx.bounce,
        hx = xx.shake,
        cx = xx.flash,
        Jx = xx.spin,
        Sx = xx.spinPulse,
        Dx = xx.spinReverse,
        ix = xx.pulse,
        Xx = xx.fixedWidth,
        Ix = xx.inverse,
        Nx = xx.border,
        Ax = xx.listItem,
        fx = xx.flip,
        Tx = xx.size,
        ax = xx.rotation,
        Px = xx.pull,
        zx = xx.swapOpacity,
        Wx = xx.rotateBy,
        Yx = xx.widthAuto,
        Fx = function(xx, Hx) {
          for (var Ox = ox(xx.split("-"), 2), rx = Ox[0], Kx = Ox[1], hx = ox(Hx.split("-"), 2), cx = hx[0], Jx = hx[1], tx = rx.split("."), Sx = cx.split("."), Dx = 0; Dx < Math.max(tx.length, Sx.length); Dx++) {
            var ix = tx[Dx] || "0",
              Xx = Sx[Dx] || "0",
              Ix = parseInt(ix, 10),
              jx = parseInt(Xx, 10);
            if (Ix !== jx) return Ix > jx
          }
          for (var Nx = 0; Nx < Math.max(tx.length, Sx.length); Nx++) {
            var Ax = tx[Nx] || "0",
              fx = Sx[Nx] || "0";
            if (Ax !== fx && Ax.length !== fx.length) return Ax.length < fx.length
          }
          return !(Kx && !Jx)
        }(jx, "7.0.0"),
        ux = tx(tx(tx(tx(tx(tx({
          "fa-beat": Hx,
          "fa-fade": Ox,
          "fa-beat-fade": rx,
          "fa-bounce": Kx,
          "fa-shake": hx,
          "fa-flash": cx,
          "fa-spin": Jx,
          "fa-spin-reverse": Dx,
          "fa-spin-pulse": Sx,
          "fa-pulse": ix,
          "fa-fw": Xx,
          "fa-inverse": Ix,
          "fa-border": Nx,
          "fa-li": Ax,
          "fa-flip": !0 === fx,
          "fa-flip-horizontal": "horizontal" === fx || "both" === fx,
          "fa-flip-vertical": "vertical" === fx || "both" === fx
        }, "fa-".concat(Tx), "undefined" !== typeof Tx && null !== Tx), "fa-rotate-".concat(ax), "undefined" !== typeof ax && null !== ax && 0 !== ax), "fa-pull-".concat(Px), "undefined" !== typeof Px && null !== Px), "fa-swap-opacity", zx), "fa-rotate-by", Fx && Wx), "fa-width-auto", Fx && Yx);
      return Object.keys(ux).map((function(xx) {
        return ux[xx] ? xx : null
      })).filter((function(xx) {
        return xx
      }))
    }

    function fx(xx) {
      return Hx = xx, (Hx -= 0) === Hx ? xx : (xx = xx.replace(/[\-_\s]+(.)?/g, (function(xx, Hx) {
        return Hx ? Hx.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + xx.substr(1);
      var Hx
    }
    var Tx = ["style"];
    var ax = !1;
    try {
      ax = !0
    } catch (ux) {}

    function Px(xx) {
      return xx && "object" === Xx(xx) && xx.prefix && xx.iconName && xx.icon ? xx : rx.parse.icon ? rx.parse.icon(xx) : null === xx ? null : xx && "object" === Xx(xx) && xx.prefix && xx.iconName ? xx : Array.isArray(xx) && 2 === xx.length ? {
        prefix: xx[0],
        iconName: xx[1]
      } : "string" === typeof xx ? {
        prefix: "fas",
        iconName: xx
      } : void 0
    }

    function zx(xx, Hx) {
      return Array.isArray(Hx) && Hx.length > 0 || !Array.isArray(Hx) && Hx ? tx({}, xx, Hx) : {}
    }
    var Wx = {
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
      Yx = cx.forwardRef((function(xx, Hx) {
        var Ox = Dx(Dx({}, Wx), xx),
          Kx = Ox.icon,
          hx = Ox.mask,
          cx = Ox.symbol,
          Jx = Ox.className,
          tx = Ox.title,
          Sx = Ox.titleId,
          ox = Ox.maskId,
          Xx = Px(Kx),
          Ix = zx("classes", [].concat(ix(Ax(Ox)), ix((Jx || "").split(" ")))),
          jx = zx("transform", "string" === typeof Ox.transform ? rx.parse.transform(Ox.transform) : Ox.transform),
          Nx = zx("mask", Px(hx)),
          fx = (0, rx.icon)(Xx, Dx(Dx(Dx(Dx({}, Ix), jx), Nx), {}, {
            symbol: cx,
            title: tx,
            titleId: Sx,
            maskId: ox
          }));
        if (!fx) return function() {
          var xx;
          !ax && console && "function" === typeof console.error && (xx = console).error.apply(xx, arguments)
        }("Could not find icon", Xx), null;
        var Tx = fx.abstract,
          Yx = {
            ref: Hx
          };
        return Object.keys(Ox).forEach((function(xx) {
          Wx.hasOwnProperty(xx) || (Yx[xx] = Ox[xx])
        })), Fx(Tx[0], Yx)
      }));
    Yx.displayName = "FontAwesomeIcon", Yx.propTypes = {
      beat: hx().bool,
      border: hx().bool,
      beatFade: hx().bool,
      bounce: hx().bool,
      className: hx().string,
      fade: hx().bool,
      flash: hx().bool,
      mask: hx().oneOfType([hx().object, hx().array, hx().string]),
      maskId: hx().string,
      fixedWidth: hx().bool,
      inverse: hx().bool,
      flip: hx().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: hx().oneOfType([hx().object, hx().array, hx().string]),
      listItem: hx().bool,
      pull: hx().oneOf(["right", "left"]),
      pulse: hx().bool,
      rotation: hx().oneOf([0, 90, 180, 270]),
      rotateBy: hx().bool,
      shake: hx().bool,
      size: hx().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: hx().bool,
      spinPulse: hx().bool,
      spinReverse: hx().bool,
      symbol: hx().oneOfType([hx().bool, hx().string]),
      title: hx().string,
      titleId: hx().string,
      transform: hx().oneOfType([hx().string, hx().object]),
      swapOpacity: hx().bool,
      widthAuto: hx().bool
    };
    var Fx = function xx(Hx, Ox) {
      var rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof Ox) return Ox;
      var Kx = (Ox.children || []).map((function(Ox) {
          return xx(Hx, Ox)
        })),
        hx = Object.keys(Ox.attributes || {}).reduce((function(xx, Hx) {
          var rx = Ox.attributes[Hx];
          switch (Hx) {
            case "class":
              xx.attrs.className = rx, delete Ox.attributes.class;
              break;
            case "style":
              xx.attrs.style = rx.split(";").map((function(xx) {
                return xx.trim()
              })).filter((function(xx) {
                return xx
              })).reduce((function(xx, Hx) {
                var Ox, rx = Hx.indexOf(":"),
                  Kx = fx(Hx.slice(0, rx)),
                  hx = Hx.slice(rx + 1).trim();
                return Kx.startsWith("webkit") ? xx[(Ox = Kx, Ox.charAt(0).toUpperCase() + Ox.slice(1))] = hx : xx[Kx] = hx, xx
              }), {});
              break;
            default:
              0 === Hx.indexOf("aria-") || 0 === Hx.indexOf("data-") ? xx.attrs[Hx.toLowerCase()] = rx : xx.attrs[fx(Hx)] = rx
          }
          return xx
        }), {
          attrs: {}
        }),
        cx = rx.style,
        Jx = void 0 === cx ? {} : cx,
        tx = function(xx, Hx) {
          if (null == xx) return {};
          var Ox, rx, Kx = function(xx, Hx) {
            if (null == xx) return {};
            var Ox = {};
            for (var rx in xx)
              if ({}.hasOwnProperty.call(xx, rx)) {
                if (-1 !== Hx.indexOf(rx)) continue;
                Ox[rx] = xx[rx]
              } return Ox
          }(xx, Hx);
          if (Object.getOwnPropertySymbols) {
            var hx = Object.getOwnPropertySymbols(xx);
            for (rx = 0; rx < hx.length; rx++) Ox = hx[rx], -1 === Hx.indexOf(Ox) && {}.propertyIsEnumerable.call(xx, Ox) && (Kx[Ox] = xx[Ox])
          }
          return Kx
        }(rx, Tx);
      return hx.attrs.style = Dx(Dx({}, hx.attrs.style), Jx), Hx.apply(void 0, [Ox.tag, Dx(Dx({}, hx.attrs), tx)].concat(ix(Kx)))
    }.bind(null, cx.createElement)
  },
  6162: (xx, Hx, Ox) => {
    var rx = Ox(6171);

    function Kx() {}

    function hx() {}
    hx.resetWarningCache = Kx, xx.exports = function() {
      function xx(xx, Hx, Ox, Kx, hx, cx) {
        if (cx !== rx) {
          var Jx = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Jx.name = "Invariant Violation", Jx
        }
      }

      function Hx() {
        return xx
      }
      xx.isRequired = xx;
      var Ox = {
        array: xx,
        bigint: xx,
        bool: xx,
        func: xx,
        number: xx,
        object: xx,
        string: xx,
        symbol: xx,
        any: xx,
        arrayOf: Hx,
        element: xx,
        elementType: xx,
        instanceOf: Hx,
        node: xx,
        objectOf: Hx,
        oneOf: Hx,
        oneOfType: Hx,
        shape: Hx,
        exact: Hx,
        checkPropTypes: hx,
        resetWarningCache: Kx
      };
      return Ox.PropTypes = Ox, Ox
    }
  },
  6157: (xx, Hx, Ox) => {
    xx.exports = Ox(6162)()
  },
  6171: xx => {
    xx.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  8077: (xx, Hx, Ox) => {
    function rx(xx, Hx) {
      (null == Hx || Hx > xx.length) && (Hx = xx.length);
      for (var Ox = 0, rx = Array(Hx); Ox < Hx; Ox++) rx[Ox] = xx[Ox];
      return rx
    }

    function Kx(xx, Hx) {
      for (var Ox = 0; Ox < Hx.length; Ox++) {
        var rx = Hx[Ox];
        rx.enumerable = rx.enumerable || !1, rx.configurable = !0, "value" in rx && (rx.writable = !0), Object.defineProperty(xx, ox(rx.key), rx)
      }
    }

    function hx(xx, Hx) {
      var Ox = "undefined" != typeof Symbol && xx[Symbol.iterator] || xx["@@iterator"];
      if (!Ox) {
        if (Array.isArray(xx) || (Ox = Xx(xx)) || Hx && xx && "number" == typeof xx.length) {
          Ox && (xx = Ox);
          var rx = 0,
            Kx = function() {};
          return {
            s: Kx,
            n: function() {
              return rx >= xx.length ? {
                done: !0
              } : {
                done: !1,
                value: xx[rx++]
              }
            },
            e: function(xx) {
              throw xx
            },
            f: Kx
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var hx, cx = !0,
        Jx = !1;
      return {
        s: function() {
          Ox = Ox.call(xx)
        },
        n: function() {
          var xx = Ox.next();
          return cx = xx.done, xx
        },
        e: function(xx) {
          Jx = !0, hx = xx
        },
        f: function() {
          try {
            cx || null == Ox.return || Ox.return()
          } finally {
            if (Jx) throw hx
          }
        }
      }
    }

    function cx(xx, Hx, Ox) {
      return (Hx = ox(Hx)) in xx ? Object.defineProperty(xx, Hx, {
        value: Ox,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Hx] = Ox, xx
    }

    function Jx(xx, Hx) {
      var Ox = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var rx = Object.getOwnPropertySymbols(xx);
        Hx && (rx = rx.filter((function(Hx) {
          return Object.getOwnPropertyDescriptor(xx, Hx).enumerable
        }))), Ox.push.apply(Ox, rx)
      }
      return Ox
    }

    function tx(xx) {
      for (var Hx = 1; Hx < arguments.length; Hx++) {
        var Ox = null != arguments[Hx] ? arguments[Hx] : {};
        Hx % 2 ? Jx(Object(Ox), !0).forEach((function(Hx) {
          cx(xx, Hx, Ox[Hx])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Ox)) : Jx(Object(Ox)).forEach((function(Hx) {
          Object.defineProperty(xx, Hx, Object.getOwnPropertyDescriptor(Ox, Hx))
        }))
      }
      return xx
    }

    function Sx(xx, Hx) {
      return function(xx) {
        if (Array.isArray(xx)) return xx
      }(xx) || function(xx, Hx) {
        var Ox = null == xx ? null : "undefined" != typeof Symbol && xx[Symbol.iterator] || xx["@@iterator"];
        if (null != Ox) {
          var rx, Kx, hx, cx, Jx = [],
            tx = !0,
            Sx = !1;
          try {
            if (hx = (Ox = Ox.call(xx)).next, 0 === Hx) {
              if (Object(Ox) !== Ox) return;
              tx = !1
            } else
              for (; !(tx = (rx = hx.call(Ox)).done) && (Jx.push(rx.value), Jx.length !== Hx); tx = !0);
          } catch (xx) {
            Sx = !0, Kx = xx
          } finally {
            try {
              if (!tx && null != Ox.return && (cx = Ox.return(), Object(cx) !== cx)) return
            } finally {
              if (Sx) throw Kx
            }
          }
          return Jx
        }
      }(xx, Hx) || Xx(xx, Hx) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Dx(xx) {
      return function(xx) {
        if (Array.isArray(xx)) return rx(xx)
      }(xx) || function(xx) {
        if ("undefined" != typeof Symbol && null != xx[Symbol.iterator] || null != xx["@@iterator"]) return Array.from(xx)
      }(xx) || Xx(xx) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ox(xx) {
      var Hx = function(xx, Hx) {
        if ("object" != typeof xx || !xx) return xx;
        var Ox = xx[Symbol.toPrimitive];
        if (void 0 !== Ox) {
          var rx = Ox.call(xx, Hx || "default");
          if ("object" != typeof rx) return rx;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Hx ? String : Number)(xx)
      }(xx, "string");
      return "symbol" == typeof Hx ? Hx : Hx + ""
    }

    function ix(xx) {
      return ix = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, ix(xx)
    }

    function Xx(xx, Hx) {
      if (xx) {
        if ("string" == typeof xx) return rx(xx, Hx);
        var Ox = {}.toString.call(xx).slice(8, -1);
        return "Object" === Ox && xx.constructor && (Ox = xx.constructor.name), "Map" === Ox || "Set" === Ox ? Array.from(xx) : "Arguments" === Ox || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ox) ? rx(xx, Hx) : void 0
      }
    }
    Ox.r(Hx), Ox.d(Hx, {
      api: () => CO,
      config: () => OK,
      counter: () => oK,
      dom: () => KK,
      findIconDefinition: () => cK,
      icon: () => tK,
      layer: () => SK,
      library: () => rK,
      noAuto: () => HK,
      parse: () => hK,
      text: () => DK,
      toHtml: () => JK
    });
    var Ix = function() {},
      jx = {},
      Nx = {},
      Ax = null,
      fx = {
        mark: Ix,
        measure: Ix
      };
    try {
      "undefined" !== typeof window && (jx = window), "undefined" !== typeof document && (Nx = document), "undefined" !== typeof MutationObserver && (Ax = MutationObserver), "undefined" !== typeof performance && (fx = performance)
    } catch (Lx) {}
    var Tx, ax, Px = (jx.navigator || {}).userAgent,
      zx = void 0 === Px ? "" : Px,
      Wx = jx,
      Yx = Nx,
      Fx = Ax,
      ux = fx,
      dx = (Wx.document, !!Yx.documentElement && !!Yx.head && "function" === typeof Yx.addEventListener && "function" === typeof Yx.createElement),
      Gx = ~zx.indexOf("MSIE") || ~zx.indexOf("Trident/"),
      bx = {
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
      Mx = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      Qx = "classic",
      mx = "duotone",
      sx = "sharp",
      nx = "sharp-duotone",
      lx = "chisel",
      ex = "etch",
      px = "graphite",
      Ex = "jelly",
      Rx = "jelly-duo",
      Ux = "jelly-fill",
      qx = "notdog",
      Lx = "notdog-duo",
      Vx = "slab",
      wx = "slab-press",
      Bx = "thumbprint",
      Zx = "utility",
      gx = "utility-duo",
      Cx = "utility-fill",
      kx = "whiteboard",
      yx = [Qx, mx, sx, nx, lx, ex, px, Ex, Rx, Ux, qx, Lx, Vx, wx, Bx, Zx, gx, Cx, kx],
      vx = (cx(cx(cx(cx(cx(cx(cx(cx(cx(cx(Tx = {}, Qx, "Classic"), mx, "Duotone"), sx, "Sharp"), nx, "Sharp Duotone"), lx, "Chisel"), ex, "Etch"), px, "Graphite"), Ex, "Jelly"), Rx, "Jelly Duo"), Ux, "Jelly Fill"), cx(cx(cx(cx(cx(cx(cx(cx(cx(Tx, qx, "Notdog"), Lx, "Notdog Duo"), Vx, "Slab"), wx, "Slab Press"), Bx, "Thumbprint"), Zx, "Utility"), gx, "Utility Duo"), Cx, "Utility Fill"), kx, "Whiteboard"), new Map([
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
      xH = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      HH = {
        fak: "kit",
        "fa-kit": "kit"
      },
      OH = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      rH = (cx(cx({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      KH = {
        "kit-duotone": "fakd"
      },
      hH = "duotone-group",
      cH = "swap-opacity",
      JH = "primary",
      tH = "secondary",
      SH = (cx(cx(cx(cx(cx(cx(cx(cx(cx(cx(ax = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), cx(cx(cx(cx(cx(cx(cx(cx(cx(ax, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), cx(cx({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      DH = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      oH = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      iH = oH.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      XH = [].concat(Dx(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", hH, cH, JH, tH]).concat(oH.map((function(xx) {
        return "".concat(xx, "x")
      }))).concat(iH.map((function(xx) {
        return "w-".concat(xx)
      }))),
      IH = "___FONT_AWESOME___",
      jH = "svg-inline--fa",
      NH = "data-fa-i2svg",
      AH = "data-fa-pseudo-element",
      fH = "data-prefix",
      TH = "data-icon",
      aH = "fontawesome-i2svg",
      PH = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      zH = ["::before", "::after", ":before", ":after"],
      WH = function() {
        try {
          return !0
        } catch (xx) {
          return !1
        }
      }();

    function YH(xx) {
      return new Proxy(xx, {
        get: function(xx, Hx) {
          return Hx in xx ? xx[Hx] : xx[Qx]
        }
      })
    }
    var FH = tx({}, bx);
    FH[Qx] = tx(tx(tx(tx({}, {
      "fa-duotone": "duotone"
    }), bx[Qx]), HH), OH);
    var uH = YH(FH),
      dH = tx({}, {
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
    dH[Qx] = tx(tx(tx(tx({}, {
      duotone: "fad"
    }), dH[Qx]), rH), KH);
    var GH = YH(dH),
      bH = tx({}, SH);
    bH[Qx] = tx(tx({}, bH[Qx]), {
      fak: "fa-kit"
    });
    var MH = YH(bH),
      QH = tx({}, {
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
    QH[Qx] = tx(tx({}, QH[Qx]), {
      "fa-kit": "fak"
    });
    YH(QH);
    var mH = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      sH = "fa-layers-text",
      nH = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      lH = (YH(tx({}, {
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
      eH = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      pH = [].concat(Dx(["kit"]), Dx(XH)),
      EH = Wx.FontAwesomeConfig || {};
    if (Yx && "function" === typeof Yx.querySelector) {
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
        var Hx = Sx(xx, 2),
          Ox = Hx[0],
          rx = Hx[1],
          Kx = function(xx) {
            return "" === xx || "false" !== xx && ("true" === xx || xx)
          }(function(xx) {
            var Hx = Yx.querySelector("script[" + xx + "]");
            if (Hx) return Hx.getAttribute(xx)
          }(Ox));
        void 0 !== Kx && null !== Kx && (EH[rx] = Kx)
      }))
    }
    var RH = {
      styleDefault: "solid",
      familyDefault: Qx,
      cssPrefix: "fa",
      replacementClass: jH,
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
    EH.familyPrefix && (EH.cssPrefix = EH.familyPrefix);
    var UH = tx(tx({}, RH), EH);
    UH.autoReplaceSvg || (UH.observeMutations = !1);
    var qH = {};
    Object.keys(RH).forEach((function(xx) {
      Object.defineProperty(qH, xx, {
        enumerable: !0,
        set: function(Hx) {
          UH[xx] = Hx, LH.forEach((function(xx) {
            return xx(qH)
          }))
        },
        get: function() {
          return UH[xx]
        }
      })
    })), Object.defineProperty(qH, "familyPrefix", {
      enumerable: !0,
      set: function(xx) {
        UH.cssPrefix = xx, LH.forEach((function(xx) {
          return xx(qH)
        }))
      },
      get: function() {
        return UH.cssPrefix
      }
    }), Wx.FontAwesomeConfig = qH;
    var LH = [];
    var VH = 16,
      wH = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function BH() {
      for (var xx = 12, Hx = ""; xx-- > 0;) Hx += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return Hx
    }

    function ZH(xx) {
      for (var Hx = [], Ox = (xx || []).length >>> 0; Ox--;) Hx[Ox] = xx[Ox];
      return Hx
    }

    function gH(xx) {
      return xx.classList ? ZH(xx.classList) : (xx.getAttribute("class") || "").split(" ").filter((function(xx) {
        return xx
      }))
    }

    function CH(xx) {
      return "".concat(xx).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function kH(xx) {
      return Object.keys(xx || {}).reduce((function(Hx, Ox) {
        return Hx + "".concat(Ox, ": ").concat(xx[Ox].trim(), ";")
      }), "")
    }

    function yH(xx) {
      return xx.size !== wH.size || xx.x !== wH.x || xx.y !== wH.y || xx.rotate !== wH.rotate || xx.flipX || xx.flipY
    }

    function vH() {
      var xx = "fa",
        Hx = jH,
        Ox = qH.cssPrefix,
        rx = qH.replacementClass,
        Kx = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (Ox !== xx || rx !== Hx) {
        var hx = new RegExp("\\.".concat(xx, "\\-"), "g"),
          cx = new RegExp("\\--".concat(xx, "\\-"), "g"),
          Jx = new RegExp("\\.".concat(Hx), "g");
        Kx = Kx.replace(hx, ".".concat(Ox, "-")).replace(cx, "--".concat(Ox, "-")).replace(Jx, ".".concat(rx))
      }
      return Kx
    }
    var xO = !1;

    function HO() {
      qH.autoAddCss && !xO && (! function(xx) {
        if (xx && dx) {
          var Hx = Yx.createElement("style");
          Hx.setAttribute("type", "text/css"), Hx.innerHTML = xx;
          for (var Ox = Yx.head.childNodes, rx = null, Kx = Ox.length - 1; Kx > -1; Kx--) {
            var hx = Ox[Kx],
              cx = (hx.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(cx) > -1 && (rx = hx)
          }
          Yx.head.insertBefore(Hx, rx)
        }
      }(vH()), xO = !0)
    }
    var OO = {
        mixout: function() {
          return {
            dom: {
              css: vH,
              insertCss: HO
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              HO()
            },
            beforeI2svg: function() {
              HO()
            }
          }
        }
      },
      rO = Wx || {};
    rO[IH] || (rO[IH] = {}), rO[IH].styles || (rO[IH].styles = {}), rO[IH].hooks || (rO[IH].hooks = {}), rO[IH].shims || (rO[IH].shims = []);
    var KO = rO[IH],
      hO = [],
      cO = function() {
        Yx.removeEventListener("DOMContentLoaded", cO), JO = 1, hO.map((function(xx) {
          return xx()
        }))
      },
      JO = !1;

    function tO(xx) {
      var Hx = xx.tag,
        Ox = xx.attributes,
        rx = void 0 === Ox ? {} : Ox,
        Kx = xx.children,
        hx = void 0 === Kx ? [] : Kx;
      return "string" === typeof xx ? CH(xx) : "<".concat(Hx, " ").concat(function(xx) {
        return Object.keys(xx || {}).reduce((function(Hx, Ox) {
          return Hx + "".concat(Ox, '="').concat(CH(xx[Ox]), '" ')
        }), "").trim()
      }(rx), ">").concat(hx.map(tO).join(""), "</").concat(Hx, ">")
    }

    function SO(xx, Hx, Ox) {
      if (xx && xx[Hx] && xx[Hx][Ox]) return {
        prefix: Hx,
        iconName: Ox,
        icon: xx[Hx][Ox]
      }
    }
    dx && ((JO = (Yx.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(Yx.readyState)) || Yx.addEventListener("DOMContentLoaded", cO));
    var DO = function(xx, Hx, Ox, rx) {
      var Kx, hx, cx, Jx = Object.keys(xx),
        tx = Jx.length,
        Sx = void 0 !== rx ? function(xx, Hx) {
          return function(Ox, rx, Kx, hx) {
            return xx.call(Hx, Ox, rx, Kx, hx)
          }
        }(Hx, rx) : Hx;
      for (void 0 === Ox ? (Kx = 1, cx = xx[Jx[0]]) : (Kx = 0, cx = Ox); Kx < tx; Kx++) cx = Sx(cx, xx[hx = Jx[Kx]], hx, xx);
      return cx
    };

    function oO(xx) {
      return 1 !== Dx(xx).length ? null : xx.codePointAt(0).toString(16)
    }

    function iO(xx) {
      return Object.keys(xx).reduce((function(Hx, Ox) {
        var rx = xx[Ox];
        return !!rx.icon ? Hx[rx.iconName] = rx.icon : Hx[Ox] = rx, Hx
      }), {})
    }

    function XO(xx, Hx) {
      var Ox = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        rx = void 0 !== Ox && Ox,
        Kx = iO(Hx);
      "function" !== typeof KO.hooks.addPack || rx ? KO.styles[xx] = tx(tx({}, KO.styles[xx] || {}), Kx) : KO.hooks.addPack(xx, iO(Hx)), "fas" === xx && XO("fa", Hx)
    }
    var IO = KO.styles,
      jO = KO.shims,
      NO = Object.keys(MH),
      AO = NO.reduce((function(xx, Hx) {
        return xx[Hx] = Object.keys(MH[Hx]), xx
      }), {}),
      fO = null,
      TO = {},
      aO = {},
      PO = {},
      zO = {},
      WO = {};

    function YO(xx, Hx) {
      var Ox, rx = Hx.split("-"),
        Kx = rx[0],
        hx = rx.slice(1).join("-");
      return Kx !== xx || "" === hx || (Ox = hx, ~pH.indexOf(Ox)) ? null : hx
    }
    var FO, uO = function() {
      var xx = function(xx) {
        return DO(IO, (function(Hx, Ox, rx) {
          return Hx[rx] = DO(Ox, xx, {}), Hx
        }), {})
      };
      TO = xx((function(xx, Hx, Ox) {
        (Hx[3] && (xx[Hx[3]] = Ox), Hx[2]) && Hx[2].filter((function(xx) {
          return "number" === typeof xx
        })).forEach((function(Hx) {
          xx[Hx.toString(16)] = Ox
        }));
        return xx
      })), aO = xx((function(xx, Hx, Ox) {
        (xx[Ox] = Ox, Hx[2]) && Hx[2].filter((function(xx) {
          return "string" === typeof xx
        })).forEach((function(Hx) {
          xx[Hx] = Ox
        }));
        return xx
      })), WO = xx((function(xx, Hx, Ox) {
        var rx = Hx[2];
        return xx[Ox] = Ox, rx.forEach((function(Hx) {
          xx[Hx] = Ox
        })), xx
      }));
      var Hx = "far" in IO || qH.autoFetchSvg,
        Ox = DO(jO, (function(xx, Ox) {
          var rx = Ox[0],
            Kx = Ox[1],
            hx = Ox[2];
          return "far" !== Kx || Hx || (Kx = "fas"), "string" === typeof rx && (xx.names[rx] = {
            prefix: Kx,
            iconName: hx
          }), "number" === typeof rx && (xx.unicodes[rx.toString(16)] = {
            prefix: Kx,
            iconName: hx
          }), xx
        }), {
          names: {},
          unicodes: {}
        });
      PO = Ox.names, zO = Ox.unicodes, fO = QO(qH.styleDefault, {
        family: qH.familyDefault
      })
    };

    function dO(xx, Hx) {
      return (TO[xx] || {})[Hx]
    }

    function GO(xx, Hx) {
      return (WO[xx] || {})[Hx]
    }

    function bO(xx) {
      return PO[xx] || {
        prefix: null,
        iconName: null
      }
    }

    function MO() {
      return fO
    }
    FO = function(xx) {
      fO = QO(xx.styleDefault, {
        family: qH.familyDefault
      })
    }, LH.push(FO), uO();

    function QO(xx) {
      var Hx = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        Ox = void 0 === Hx ? Qx : Hx,
        rx = uH[Ox][xx];
      if (Ox === mx && !xx) return "fad";
      var Kx = GH[Ox][xx] || GH[Ox][rx],
        hx = xx in KO.styles ? xx : null;
      return Kx || hx || null
    }

    function mO(xx) {
      return xx.sort().filter((function(xx, Hx, Ox) {
        return Ox.indexOf(xx) === Hx
      }))
    }
    var sO = DH.concat(xH);

    function nO(xx) {
      var Hx = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        Ox = void 0 !== Hx && Hx,
        rx = null,
        Kx = mO(xx.filter((function(xx) {
          return sO.includes(xx)
        }))),
        hx = mO(xx.filter((function(xx) {
          return !sO.includes(xx)
        }))),
        cx = Sx(Kx.filter((function(xx) {
          return rx = xx, !Mx.includes(xx)
        })), 1)[0],
        Jx = void 0 === cx ? null : cx,
        Dx = function(xx) {
          var Hx = Qx,
            Ox = NO.reduce((function(xx, Hx) {
              return xx[Hx] = "".concat(qH.cssPrefix, "-").concat(Hx), xx
            }), {});
          return yx.forEach((function(rx) {
            (xx.includes(Ox[rx]) || xx.some((function(xx) {
              return AO[rx].includes(xx)
            }))) && (Hx = rx)
          })), Hx
        }(Kx),
        ox = tx(tx({}, function(xx) {
          var Hx = [],
            Ox = null;
          return xx.forEach((function(xx) {
            var rx = YO(qH.cssPrefix, xx);
            rx ? Ox = rx : xx && Hx.push(xx)
          })), {
            iconName: Ox,
            rest: Hx
          }
        }(hx)), {}, {
          prefix: QO(Jx, {
            family: Dx
          })
        });
      return tx(tx(tx({}, ox), function(xx) {
        var Hx = xx.values,
          Ox = xx.family,
          rx = xx.canonical,
          Kx = xx.givenPrefix,
          hx = void 0 === Kx ? "" : Kx,
          cx = xx.styles,
          Jx = void 0 === cx ? {} : cx,
          tx = xx.config,
          Sx = void 0 === tx ? {} : tx,
          Dx = Ox === mx,
          ox = Hx.includes("fa-duotone") || Hx.includes("fad"),
          ix = "duotone" === Sx.familyDefault,
          Xx = "fad" === rx.prefix || "fa-duotone" === rx.prefix;
        !Dx && (ox || ix || Xx) && (rx.prefix = "fad");
        (Hx.includes("fa-brands") || Hx.includes("fab")) && (rx.prefix = "fab");
        if (!rx.prefix && lO.includes(Ox)) {
          if (Object.keys(Jx).find((function(xx) {
              return eO.includes(xx)
            })) || Sx.autoFetchSvg) {
            var Ix = vx.get(Ox).defaultShortPrefixId;
            rx.prefix = Ix, rx.iconName = GO(rx.prefix, rx.iconName) || rx.iconName
          }
        }
        "fa" !== rx.prefix && "fa" !== hx || (rx.prefix = MO() || "fas");
        return rx
      }({
        values: xx,
        family: Dx,
        styles: IO,
        config: qH,
        canonical: ox,
        givenPrefix: rx
      })), function(xx, Hx, Ox) {
        var rx = Ox.prefix,
          Kx = Ox.iconName;
        if (xx || !rx || !Kx) return {
          prefix: rx,
          iconName: Kx
        };
        var hx = "fa" === Hx ? bO(Kx) : {},
          cx = GO(rx, Kx);
        Kx = hx.iconName || cx || Kx, "far" !== (rx = hx.prefix || rx) || IO.far || !IO.fas || qH.autoFetchSvg || (rx = "fas");
        return {
          prefix: rx,
          iconName: Kx
        }
      }(Ox, rx, ox))
    }
    var lO = yx.filter((function(xx) {
        return xx !== Qx || xx !== mx
      })),
      eO = Object.keys(SH).filter((function(xx) {
        return xx !== Qx
      })).map((function(xx) {
        return Object.keys(SH[xx])
      })).flat();
    var pO = function() {
        return function(xx, Hx, Ox) {
          return Hx && Kx(xx.prototype, Hx), Ox && Kx(xx, Ox), Object.defineProperty(xx, "prototype", {
            writable: !1
          }), xx
        }((function xx() {
          ! function(xx, Hx) {
            if (!(xx instanceof Hx)) throw new TypeError("Cannot call a class as a function")
          }(this, xx), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var xx = this, Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
            var Kx = Ox.reduce(this._pullDefinitions, {});
            Object.keys(Kx).forEach((function(Hx) {
              xx.definitions[Hx] = tx(tx({}, xx.definitions[Hx] || {}), Kx[Hx]), XO(Hx, Kx[Hx]);
              var Ox = MH[Qx][Hx];
              Ox && XO(Ox, Kx[Hx]), uO()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(xx, Hx) {
            var Ox = Hx.prefix && Hx.iconName && Hx.icon ? {
              0: Hx
            } : Hx;
            return Object.keys(Ox).map((function(Hx) {
              var rx = Ox[Hx],
                Kx = rx.prefix,
                hx = rx.iconName,
                cx = rx.icon,
                Jx = cx[2];
              xx[Kx] || (xx[Kx] = {}), Jx.length > 0 && Jx.forEach((function(Hx) {
                "string" === typeof Hx && (xx[Kx][Hx] = cx)
              })), xx[Kx][hx] = cx
            })), xx
          }
        }])
      }(),
      EO = [],
      RO = {},
      UO = {},
      qO = Object.keys(UO);

    function LO(xx, Hx) {
      for (var Ox = arguments.length, rx = new Array(Ox > 2 ? Ox - 2 : 0), Kx = 2; Kx < Ox; Kx++) rx[Kx - 2] = arguments[Kx];
      return (RO[xx] || []).forEach((function(xx) {
        Hx = xx.apply(null, [Hx].concat(rx))
      })), Hx
    }

    function VO(xx) {
      for (var Hx = arguments.length, Ox = new Array(Hx > 1 ? Hx - 1 : 0), rx = 1; rx < Hx; rx++) Ox[rx - 1] = arguments[rx];
      (RO[xx] || []).forEach((function(xx) {
        xx.apply(null, Ox)
      }))
    }

    function wO() {
      var xx = arguments[0],
        Hx = Array.prototype.slice.call(arguments, 1);
      return UO[xx] ? UO[xx].apply(null, Hx) : void 0
    }

    function BO(xx) {
      "fa" === xx.prefix && (xx.prefix = "fas");
      var Hx = xx.iconName,
        Ox = xx.prefix || MO();
      if (Hx) return Hx = GO(Ox, Hx) || Hx, SO(ZO.definitions, Ox, Hx) || SO(KO.styles, Ox, Hx)
    }
    var ZO = new pO,
      gO = {
        i2svg: function() {
          var xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return dx ? (VO("beforeI2svg", xx), wO("pseudoElements2svg", xx), wO("i2svg", xx)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var xx, Hx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Ox = Hx.autoReplaceSvgRoot;
          !1 === qH.autoReplaceSvg && (qH.autoReplaceSvg = !0), qH.observeMutations = !0, xx = function() {
            kO({
              autoReplaceSvgRoot: Ox
            }), VO("watch", Hx)
          }, dx && (JO ? setTimeout(xx, 0) : hO.push(xx))
        }
      },
      CO = {
        noAuto: function() {
          qH.autoReplaceSvg = !1, qH.observeMutations = !1, VO("noAuto")
        },
        config: qH,
        dom: gO,
        parse: {
          icon: function(xx) {
            if (null === xx) return null;
            if ("object" === ix(xx) && xx.prefix && xx.iconName) return {
              prefix: xx.prefix,
              iconName: GO(xx.prefix, xx.iconName) || xx.iconName
            };
            if (Array.isArray(xx) && 2 === xx.length) {
              var Hx = 0 === xx[1].indexOf("fa-") ? xx[1].slice(3) : xx[1],
                Ox = QO(xx[0]);
              return {
                prefix: Ox,
                iconName: GO(Ox, Hx) || Hx
              }
            }
            if ("string" === typeof xx && (xx.indexOf("".concat(qH.cssPrefix, "-")) > -1 || xx.match(mH))) {
              var rx = nO(xx.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: rx.prefix || MO(),
                iconName: GO(rx.prefix, rx.iconName) || rx.iconName
              }
            }
            if ("string" === typeof xx) {
              var Kx = MO();
              return {
                prefix: Kx,
                iconName: GO(Kx, xx) || xx
              }
            }
          }
        },
        library: ZO,
        findIconDefinition: BO,
        toHtml: tO
      },
      kO = function() {
        var xx = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          Hx = void 0 === xx ? Yx : xx;
        (Object.keys(KO.styles).length > 0 || qH.autoFetchSvg) && dx && qH.autoReplaceSvg && CO.dom.i2svg({
          node: Hx
        })
      };

    function yO(xx, Hx) {
      return Object.defineProperty(xx, "abstract", {
        get: Hx
      }), Object.defineProperty(xx, "html", {
        get: function() {
          return xx.abstract.map((function(xx) {
            return tO(xx)
          }))
        }
      }), Object.defineProperty(xx, "node", {
        get: function() {
          if (dx) {
            var Hx = Yx.createElement("div");
            return Hx.innerHTML = xx.html, Hx.children
          }
        }
      }), xx
    }

    function vO(xx) {
      var Hx = xx.icons,
        Ox = Hx.main,
        rx = Hx.mask,
        Kx = xx.prefix,
        hx = xx.iconName,
        cx = xx.transform,
        Jx = xx.symbol,
        Sx = xx.maskId,
        Dx = xx.extra,
        ox = xx.watchable,
        ix = void 0 !== ox && ox,
        Xx = rx.found ? rx : Ox,
        Ix = Xx.width,
        jx = Xx.height,
        Nx = [qH.replacementClass, hx ? "".concat(qH.cssPrefix, "-").concat(hx) : ""].filter((function(xx) {
          return -1 === Dx.classes.indexOf(xx)
        })).filter((function(xx) {
          return "" !== xx || !!xx
        })).concat(Dx.classes).join(" "),
        Ax = {
          children: [],
          attributes: tx(tx({}, Dx.attributes), {}, {
            "data-prefix": Kx,
            "data-icon": hx,
            class: Nx,
            role: Dx.attributes.role || "img",
            viewBox: "0 0 ".concat(Ix, " ").concat(jx)
          })
        };
      (function(xx) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(Hx) {
          return Hx in xx
        }))
      })(Dx.attributes) || Dx.attributes["aria-hidden"] || (Ax.attributes["aria-hidden"] = "true"), ix && (Ax.attributes[NH] = "");
      var fx = tx(tx({}, Ax), {}, {
          prefix: Kx,
          iconName: hx,
          main: Ox,
          mask: rx,
          maskId: Sx,
          transform: cx,
          symbol: Jx,
          styles: tx({}, Dx.styles)
        }),
        Tx = rx.found && Ox.found ? wO("generateAbstractMask", fx) || {
          children: [],
          attributes: {}
        } : wO("generateAbstractIcon", fx) || {
          children: [],
          attributes: {}
        },
        ax = Tx.children,
        Px = Tx.attributes;
      return fx.children = ax, fx.attributes = Px, Jx ? function(xx) {
        var Hx = xx.prefix,
          Ox = xx.iconName,
          rx = xx.children,
          Kx = xx.attributes,
          hx = xx.symbol,
          cx = !0 === hx ? "".concat(Hx, "-").concat(qH.cssPrefix, "-").concat(Ox) : hx;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: tx(tx({}, Kx), {}, {
              id: cx
            }),
            children: rx
          }]
        }]
      }(fx) : function(xx) {
        var Hx = xx.children,
          Ox = xx.main,
          rx = xx.mask,
          Kx = xx.attributes,
          hx = xx.styles,
          cx = xx.transform;
        if (yH(cx) && Ox.found && !rx.found) {
          var Jx = {
            x: Ox.width / Ox.height / 2,
            y: .5
          };
          Kx.style = kH(tx(tx({}, hx), {}, {
            "transform-origin": "".concat(Jx.x + cx.x / 16, "em ").concat(Jx.y + cx.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: Kx,
          children: Hx
        }]
      }(fx)
    }

    function xr(xx) {
      var Hx = xx.content,
        Ox = xx.width,
        rx = xx.height,
        Kx = xx.transform,
        hx = xx.extra,
        cx = xx.watchable,
        Jx = void 0 !== cx && cx,
        Sx = tx(tx({}, hx.attributes), {}, {
          class: hx.classes.join(" ")
        });
      Jx && (Sx[NH] = "");
      var Dx = tx({}, hx.styles);
      yH(Kx) && (Dx.transform = function(xx) {
        var Hx = xx.transform,
          Ox = xx.width,
          rx = void 0 === Ox ? 16 : Ox,
          Kx = xx.height,
          hx = void 0 === Kx ? 16 : Kx,
          cx = xx.startCentered,
          Jx = void 0 !== cx && cx,
          tx = "";
        return tx += Jx && Gx ? "translate(".concat(Hx.x / VH - rx / 2, "em, ").concat(Hx.y / VH - hx / 2, "em) ") : Jx ? "translate(calc(-50% + ".concat(Hx.x / VH, "em), calc(-50% + ").concat(Hx.y / VH, "em)) ") : "translate(".concat(Hx.x / VH, "em, ").concat(Hx.y / VH, "em) "), tx += "scale(".concat(Hx.size / VH * (Hx.flipX ? -1 : 1), ", ").concat(Hx.size / VH * (Hx.flipY ? -1 : 1), ") "), tx + "rotate(".concat(Hx.rotate, "deg) ")
      }({
        transform: Kx,
        startCentered: !0,
        width: Ox,
        height: rx
      }), Dx["-webkit-transform"] = Dx.transform);
      var ox = kH(Dx);
      ox.length > 0 && (Sx.style = ox);
      var ix = [];
      return ix.push({
        tag: "span",
        attributes: Sx,
        children: [Hx]
      }), ix
    }
    var Hr = KO.styles;

    function Or(xx) {
      var Hx = xx[0],
        Ox = xx[1],
        rx = Sx(xx.slice(4), 1)[0];
      return {
        found: !0,
        width: Hx,
        height: Ox,
        icon: Array.isArray(rx) ? {
          tag: "g",
          attributes: {
            class: "".concat(qH.cssPrefix, "-").concat(eH.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(qH.cssPrefix, "-").concat(eH.SECONDARY),
              fill: "currentColor",
              d: rx[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(qH.cssPrefix, "-").concat(eH.PRIMARY),
              fill: "currentColor",
              d: rx[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: rx
          }
        }
      }
    }
    var rr = {
      found: !1,
      width: 512,
      height: 512
    };

    function Kr(xx, Hx) {
      var Ox = Hx;
      return "fa" === Hx && null !== qH.styleDefault && (Hx = MO()), new Promise((function(rx, Kx) {
        if ("fa" === Ox) {
          var hx = bO(xx) || {};
          xx = hx.iconName || xx, Hx = hx.prefix || Hx
        }
        if (xx && Hx && Hr[Hx] && Hr[Hx][xx]) return rx(Or(Hr[Hx][xx]));
        ! function(xx, Hx) {
          WH || qH.showMissingIcons || !xx || console.error('Icon with name "'.concat(xx, '" and prefix "').concat(Hx, '" is missing.'))
        }(xx, Hx), rx(tx(tx({}, rr), {}, {
          icon: qH.showMissingIcons && xx && wO("missingIconAbstract") || {}
        }))
      }))
    }
    var hr = function() {},
      cr = qH.measurePerformance && ux && ux.mark && ux.measure ? ux : {
        mark: hr,
        measure: hr
      },
      Jr = 'FA "7.2.0"',
      tr = function(xx) {
        cr.mark("".concat(Jr, " ").concat(xx, " ends")), cr.measure("".concat(Jr, " ").concat(xx), "".concat(Jr, " ").concat(xx, " begins"), "".concat(Jr, " ").concat(xx, " ends"))
      },
      Sr = function(xx) {
        return cr.mark("".concat(Jr, " ").concat(xx, " begins")),
          function() {
            return tr(xx)
          }
      },
      Dr = function() {};

    function or(xx) {
      return "string" === typeof(xx.getAttribute ? xx.getAttribute(NH) : null)
    }

    function ir(xx) {
      return Yx.createElementNS("http://www.w3.org/2000/svg", xx)
    }

    function Xr(xx) {
      return Yx.createElement(xx)
    }

    function Ir(xx) {
      var Hx = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        Ox = void 0 === Hx ? "svg" === xx.tag ? ir : Xr : Hx;
      if ("string" === typeof xx) return Yx.createTextNode(xx);
      var rx = Ox(xx.tag);
      return Object.keys(xx.attributes || []).forEach((function(Hx) {
        rx.setAttribute(Hx, xx.attributes[Hx])
      })), (xx.children || []).forEach((function(xx) {
        rx.appendChild(Ir(xx, {
          ceFn: Ox
        }))
      })), rx
    }
    var jr = {
      replace: function(xx) {
        var Hx = xx[0];
        if (Hx.parentNode)
          if (xx[1].forEach((function(xx) {
              Hx.parentNode.insertBefore(Ir(xx), Hx)
            })), null === Hx.getAttribute(NH) && qH.keepOriginalSource) {
            var Ox = Yx.createComment(function(xx) {
              var Hx = " ".concat(xx.outerHTML, " ");
              return "".concat(Hx, "Font Awesome fontawesome.com ")
            }(Hx));
            Hx.parentNode.replaceChild(Ox, Hx)
          } else Hx.remove()
      },
      nest: function(xx) {
        var Hx = xx[0],
          Ox = xx[1];
        if (~gH(Hx).indexOf(qH.replacementClass)) return jr.replace(xx);
        var rx = new RegExp("".concat(qH.cssPrefix, "-.*"));
        if (delete Ox[0].attributes.id, Ox[0].attributes.class) {
          var Kx = Ox[0].attributes.class.split(" ").reduce((function(xx, Hx) {
            return Hx === qH.replacementClass || Hx.match(rx) ? xx.toSvg.push(Hx) : xx.toNode.push(Hx), xx
          }), {
            toNode: [],
            toSvg: []
          });
          Ox[0].attributes.class = Kx.toSvg.join(" "), 0 === Kx.toNode.length ? Hx.removeAttribute("class") : Hx.setAttribute("class", Kx.toNode.join(" "))
        }
        var hx = Ox.map((function(xx) {
          return tO(xx)
        })).join("\n");
        Hx.setAttribute(NH, ""), Hx.innerHTML = hx
      }
    };

    function Nr(xx) {
      xx()
    }

    function Ar(xx, Hx) {
      var Ox = "function" === typeof Hx ? Hx : Dr;
      if (0 === xx.length) Ox();
      else {
        var rx = Nr;
        "async" === qH.mutateApproach && (rx = Wx.requestAnimationFrame || Nr), rx((function() {
          var Hx = !0 === qH.autoReplaceSvg ? jr.replace : jr[qH.autoReplaceSvg] || jr.replace,
            rx = Sr("mutate");
          xx.map(Hx), rx(), Ox()
        }))
      }
    }
    var fr = !1;

    function Tr() {
      fr = !0
    }

    function ar() {
      fr = !1
    }
    var Pr = null;

    function zr(xx) {
      if (Fx && qH.observeMutations) {
        var Hx = xx.treeCallback,
          Ox = void 0 === Hx ? Dr : Hx,
          rx = xx.nodeCallback,
          Kx = void 0 === rx ? Dr : rx,
          hx = xx.pseudoElementsCallback,
          cx = void 0 === hx ? Dr : hx,
          Jx = xx.observeMutationsRoot,
          tx = void 0 === Jx ? Yx : Jx;
        Pr = new Fx((function(xx) {
          if (!fr) {
            var Hx = MO();
            ZH(xx).forEach((function(xx) {
              if ("childList" === xx.type && xx.addedNodes.length > 0 && !or(xx.addedNodes[0]) && (qH.searchPseudoElements && cx(xx.target), Ox(xx.target)), "attributes" === xx.type && xx.target.parentNode && qH.searchPseudoElements && cx([xx.target], !0), "attributes" === xx.type && or(xx.target) && ~lH.indexOf(xx.attributeName))
                if ("class" === xx.attributeName && function(xx) {
                    var Hx = xx.getAttribute ? xx.getAttribute(fH) : null,
                      Ox = xx.getAttribute ? xx.getAttribute(TH) : null;
                    return Hx && Ox
                  }(xx.target)) {
                  var rx = nO(gH(xx.target)),
                    hx = rx.prefix,
                    Jx = rx.iconName;
                  xx.target.setAttribute(fH, hx || Hx), Jx && xx.target.setAttribute(TH, Jx)
                } else(tx = xx.target) && tx.classList && tx.classList.contains && tx.classList.contains(qH.replacementClass) && Kx(xx.target);
              var tx
            }))
          }
        })), dx && Pr.observe(tx, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function Wr(xx) {
      var Hx, Ox, rx = xx.getAttribute("data-prefix"),
        Kx = xx.getAttribute("data-icon"),
        hx = void 0 !== xx.innerText ? xx.innerText.trim() : "",
        cx = nO(gH(xx));
      return cx.prefix || (cx.prefix = MO()), rx && Kx && (cx.prefix = rx, cx.iconName = Kx), cx.iconName && cx.prefix || (cx.prefix && hx.length > 0 && (cx.iconName = (Hx = cx.prefix, Ox = xx.innerText, (aO[Hx] || {})[Ox] || dO(cx.prefix, oO(xx.innerText)))), !cx.iconName && qH.autoFetchSvg && xx.firstChild && xx.firstChild.nodeType === Node.TEXT_NODE && (cx.iconName = xx.firstChild.data)), cx
    }

    function Yr(xx) {
      var Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        Ox = Wr(xx),
        rx = Ox.iconName,
        Kx = Ox.prefix,
        hx = Ox.rest,
        cx = function(xx) {
          return ZH(xx.attributes).reduce((function(xx, Hx) {
            return "class" !== xx.name && "style" !== xx.name && (xx[Hx.name] = Hx.value), xx
          }), {})
        }(xx),
        Jx = LO("parseNodeAttributes", {}, xx),
        Sx = Hx.styleParser ? function(xx) {
          var Hx = xx.getAttribute("style"),
            Ox = [];
          return Hx && (Ox = Hx.split(";").reduce((function(xx, Hx) {
            var Ox = Hx.split(":"),
              rx = Ox[0],
              Kx = Ox.slice(1);
            return rx && Kx.length > 0 && (xx[rx] = Kx.join(":").trim()), xx
          }), {})), Ox
        }(xx) : [];
      return tx({
        iconName: rx,
        prefix: Kx,
        transform: wH,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: hx,
          styles: Sx,
          attributes: cx
        }
      }, Jx)
    }
    var Fr = KO.styles;

    function ur(xx) {
      var Hx = "nest" === qH.autoReplaceSvg ? Yr(xx, {
        styleParser: !1
      }) : Yr(xx);
      return ~Hx.extra.classes.indexOf(sH) ? wO("generateLayersText", xx, Hx) : wO("generateSvgReplacementMutation", xx, Hx)
    }

    function dr(xx) {
      var Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!dx) return Promise.resolve();
      var Ox = Yx.documentElement.classList,
        rx = function(xx) {
          return Ox.add("".concat(aH, "-").concat(xx))
        },
        Kx = function(xx) {
          return Ox.remove("".concat(aH, "-").concat(xx))
        },
        hx = qH.autoFetchSvg ? [].concat(Dx(xH), Dx(DH)) : Mx.concat(Object.keys(Fr));
      hx.includes("fa") || hx.push("fa");
      var cx = [".".concat(sH, ":not([").concat(NH, "])")].concat(hx.map((function(xx) {
        return ".".concat(xx, ":not([").concat(NH, "])")
      }))).join(", ");
      if (0 === cx.length) return Promise.resolve();
      var Jx = [];
      try {
        Jx = ZH(xx.querySelectorAll(cx))
      } catch (ox) {}
      if (!(Jx.length > 0)) return Promise.resolve();
      rx("pending"), Kx("complete");
      var tx = Sr("onTree"),
        Sx = Jx.reduce((function(xx, Hx) {
          try {
            var Ox = ur(Hx);
            Ox && xx.push(Ox)
          } catch (ox) {
            WH || "MissingIcon" === ox.name && console.error(ox)
          }
          return xx
        }), []);
      return new Promise((function(xx, Ox) {
        Promise.all(Sx).then((function(Ox) {
          Ar(Ox, (function() {
            rx("active"), rx("complete"), Kx("pending"), "function" === typeof Hx && Hx(), tx(), xx()
          }))
        })).catch((function(xx) {
          tx(), Ox(xx)
        }))
      }))
    }

    function Gr(xx) {
      var Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      ur(xx).then((function(xx) {
        xx && Ar([xx], Hx)
      }))
    }
    var br = function(xx) {
        var Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Ox = Hx.transform,
          rx = void 0 === Ox ? wH : Ox,
          Kx = Hx.symbol,
          hx = void 0 !== Kx && Kx,
          cx = Hx.mask,
          Jx = void 0 === cx ? null : cx,
          Sx = Hx.maskId,
          Dx = void 0 === Sx ? null : Sx,
          ox = Hx.classes,
          ix = void 0 === ox ? [] : ox,
          Xx = Hx.attributes,
          Ix = void 0 === Xx ? {} : Xx,
          jx = Hx.styles,
          Nx = void 0 === jx ? {} : jx;
        if (xx) {
          var Ax = xx.prefix,
            fx = xx.iconName,
            Tx = xx.icon;
          return yO(tx({
            type: "icon"
          }, xx), (function() {
            return VO("beforeDOMElementCreation", {
              iconDefinition: xx,
              params: Hx
            }), vO({
              icons: {
                main: Or(Tx),
                mask: Jx ? Or(Jx.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: Ax,
              iconName: fx,
              transform: tx(tx({}, wH), rx),
              symbol: hx,
              maskId: Dx,
              extra: {
                attributes: Ix,
                styles: Nx,
                classes: ix
              }
            })
          }))
        }
      },
      Mr = {
        mixout: function() {
          return {
            icon: (xx = br, function(Hx) {
              var Ox = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                rx = (Hx || {}).icon ? Hx : BO(Hx || {}),
                Kx = Ox.mask;
              return Kx && (Kx = (Kx || {}).icon ? Kx : BO(Kx || {})), xx(rx, tx(tx({}, Ox), {}, {
                mask: Kx
              }))
            })
          };
          var xx
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(xx) {
              return xx.treeCallback = dr, xx.nodeCallback = Gr, xx
            }
          }
        },
        provides: function(xx) {
          xx.i2svg = function(xx) {
            var Hx = xx.node,
              Ox = void 0 === Hx ? Yx : Hx,
              rx = xx.callback;
            return dr(Ox, void 0 === rx ? function() {} : rx)
          }, xx.generateSvgReplacementMutation = function(xx, Hx) {
            var Ox = Hx.iconName,
              rx = Hx.prefix,
              Kx = Hx.transform,
              hx = Hx.symbol,
              cx = Hx.mask,
              Jx = Hx.maskId,
              tx = Hx.extra;
            return new Promise((function(Hx, Dx) {
              Promise.all([Kr(Ox, rx), cx.iconName ? Kr(cx.iconName, cx.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(cx) {
                var Dx = Sx(cx, 2),
                  ox = Dx[0],
                  ix = Dx[1];
                Hx([xx, vO({
                  icons: {
                    main: ox,
                    mask: ix
                  },
                  prefix: rx,
                  iconName: Ox,
                  transform: Kx,
                  symbol: hx,
                  maskId: Jx,
                  extra: tx,
                  watchable: !0
                })])
              })).catch(Dx)
            }))
          }, xx.generateAbstractIcon = function(xx) {
            var Hx, Ox = xx.children,
              rx = xx.attributes,
              Kx = xx.main,
              hx = xx.transform,
              cx = kH(xx.styles);
            return cx.length > 0 && (rx.style = cx), yH(hx) && (Hx = wO("generateAbstractTransformGrouping", {
              main: Kx,
              transform: hx,
              containerWidth: Kx.width,
              iconWidth: Kx.width
            })), Ox.push(Hx || Kx.icon), {
              children: Ox,
              attributes: rx
            }
          }
        }
      },
      Qr = {
        mixout: function() {
          return {
            layer: function(xx) {
              var Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Ox = Hx.classes,
                rx = void 0 === Ox ? [] : Ox;
              return yO({
                type: "layer"
              }, (function() {
                VO("beforeDOMElementCreation", {
                  assembler: xx,
                  params: Hx
                });
                var Ox = [];
                return xx((function(xx) {
                  Array.isArray(xx) ? xx.map((function(xx) {
                    Ox = Ox.concat(xx.abstract)
                  })) : Ox = Ox.concat(xx.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(qH.cssPrefix, "-layers")].concat(Dx(rx)).join(" ")
                  },
                  children: Ox
                }]
              }))
            }
          }
        }
      },
      mr = {
        mixout: function() {
          return {
            counter: function(xx) {
              var Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Ox = Hx.title,
                rx = void 0 === Ox ? null : Ox,
                Kx = Hx.classes,
                hx = void 0 === Kx ? [] : Kx,
                cx = Hx.attributes,
                Jx = void 0 === cx ? {} : cx,
                Sx = Hx.styles,
                ox = void 0 === Sx ? {} : Sx;
              return yO({
                type: "counter",
                content: xx
              }, (function() {
                return VO("beforeDOMElementCreation", {
                    content: xx,
                    params: Hx
                  }),
                  function(xx) {
                    var Hx = xx.content,
                      Ox = xx.extra,
                      rx = tx(tx({}, Ox.attributes), {}, {
                        class: Ox.classes.join(" ")
                      }),
                      Kx = kH(Ox.styles);
                    Kx.length > 0 && (rx.style = Kx);
                    var hx = [];
                    return hx.push({
                      tag: "span",
                      attributes: rx,
                      children: [Hx]
                    }), hx
                  }({
                    content: xx.toString(),
                    title: rx,
                    extra: {
                      attributes: Jx,
                      styles: ox,
                      classes: ["".concat(qH.cssPrefix, "-layers-counter")].concat(Dx(hx))
                    }
                  })
              }))
            }
          }
        }
      },
      sr = {
        mixout: function() {
          return {
            text: function(xx) {
              var Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Ox = Hx.transform,
                rx = void 0 === Ox ? wH : Ox,
                Kx = Hx.classes,
                hx = void 0 === Kx ? [] : Kx,
                cx = Hx.attributes,
                Jx = void 0 === cx ? {} : cx,
                Sx = Hx.styles,
                ox = void 0 === Sx ? {} : Sx;
              return yO({
                type: "text",
                content: xx
              }, (function() {
                return VO("beforeDOMElementCreation", {
                  content: xx,
                  params: Hx
                }), xr({
                  content: xx,
                  transform: tx(tx({}, wH), rx),
                  extra: {
                    attributes: Jx,
                    styles: ox,
                    classes: ["".concat(qH.cssPrefix, "-layers-text")].concat(Dx(hx))
                  }
                })
              }))
            }
          }
        },
        provides: function(xx) {
          xx.generateLayersText = function(xx, Hx) {
            var Ox = Hx.transform,
              rx = Hx.extra,
              Kx = null,
              hx = null;
            if (Gx) {
              var cx = parseInt(getComputedStyle(xx).fontSize, 10),
                Jx = xx.getBoundingClientRect();
              Kx = Jx.width / cx, hx = Jx.height / cx
            }
            return Promise.resolve([xx, xr({
              content: xx.innerHTML,
              width: Kx,
              height: hx,
              transform: Ox,
              extra: rx,
              watchable: !0
            })])
          }
        }
      },
      nr = new RegExp('"', "ug"),
      lr = [1105920, 1112319],
      er = tx(tx(tx(tx({}, {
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
      pr = Object.keys(er).reduce((function(xx, Hx) {
        return xx[Hx.toLowerCase()] = er[Hx], xx
      }), {}),
      Er = Object.keys(pr).reduce((function(xx, Hx) {
        var Ox = pr[Hx];
        return xx[Hx] = Ox[900] || Dx(Object.entries(Ox))[0][1], xx
      }), {});

    function Rr(xx, Hx) {
      var Ox = "".concat("data-fa-pseudo-element-pending").concat(Hx.replace(":", "-"));
      return new Promise((function(rx, Kx) {
        if (null !== xx.getAttribute(Ox)) return rx();
        var hx = ZH(xx.children).filter((function(xx) {
            return xx.getAttribute(AH) === Hx
          }))[0],
          cx = Wx.getComputedStyle(xx, Hx),
          Jx = cx.getPropertyValue("font-family"),
          Sx = Jx.match(nH),
          ox = cx.getPropertyValue("font-weight"),
          ix = cx.getPropertyValue("content");
        if (hx && !Sx) return xx.removeChild(hx), rx();
        if (Sx && "none" !== ix && "" !== ix) {
          var Xx = cx.getPropertyValue("content"),
            Ix = function(xx, Hx) {
              var Ox = xx.replace(/^['"]|['"]$/g, "").toLowerCase(),
                rx = parseInt(Hx),
                Kx = isNaN(rx) ? "normal" : rx;
              return (pr[Ox] || {})[Kx] || Er[Ox]
            }(Jx, ox),
            jx = function(xx) {
              return oO(Dx(xx.replace(nr, ""))[0] || "")
            }(Xx),
            Nx = Sx[0].startsWith("FontAwesome"),
            Ax = function(xx) {
              var Hx = xx.getPropertyValue("font-feature-settings").includes("ss01"),
                Ox = xx.getPropertyValue("content").replace(nr, ""),
                rx = Ox.codePointAt(0),
                Kx = rx >= lr[0] && rx <= lr[1],
                hx = 2 === Ox.length && Ox[0] === Ox[1];
              return Kx || hx || Hx
            }(cx),
            fx = dO(Ix, jx),
            Tx = fx;
          if (Nx) {
            var ax = function(xx) {
              var Hx = zO[xx],
                Ox = dO("fas", xx);
              return Hx || (Ox ? {
                prefix: "fas",
                iconName: Ox
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(jx);
            ax.iconName && ax.prefix && (fx = ax.iconName, Ix = ax.prefix)
          }
          if (!fx || Ax || hx && hx.getAttribute(fH) === Ix && hx.getAttribute(TH) === Tx) rx();
          else {
            xx.setAttribute(Ox, Tx), hx && xx.removeChild(hx);
            var Px = {
                iconName: null,
                prefix: null,
                transform: wH,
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
              zx = Px.extra;
            zx.attributes[AH] = Hx, Kr(fx, Ix).then((function(Kx) {
              var hx = vO(tx(tx({}, Px), {}, {
                  icons: {
                    main: Kx,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: Ix,
                  iconName: Tx,
                  extra: zx,
                  watchable: !0
                })),
                cx = Yx.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === Hx ? xx.insertBefore(cx, xx.firstChild) : xx.appendChild(cx), cx.outerHTML = hx.map((function(xx) {
                return tO(xx)
              })).join("\n"), xx.removeAttribute(Ox), rx()
            })).catch(Kx)
          }
        } else rx()
      }))
    }

    function Ur(xx) {
      return Promise.all([Rr(xx, "::before"), Rr(xx, "::after")])
    }

    function qr(xx) {
      return xx.parentNode !== document.head && !~PH.indexOf(xx.tagName.toUpperCase()) && !xx.getAttribute(AH) && (!xx.parentNode || "svg" !== xx.parentNode.tagName)
    }
    var Lr = function(xx) {
        return !!xx && zH.some((function(Hx) {
          return xx.includes(Hx)
        }))
      },
      Vr = function(xx) {
        if (!xx) return [];
        var Hx = new Set,
          Ox = xx.split(/,(?![^()]*\))/).map((function(xx) {
            return xx.trim()
          }));
        Ox = Ox.flatMap((function(xx) {
          return xx.includes("(") ? xx : xx.split(",").map((function(xx) {
            return xx.trim()
          }))
        }));
        var rx, Kx = hx(Ox);
        try {
          for (Kx.s(); !(rx = Kx.n()).done;) {
            var cx = rx.value;
            if (Lr(cx)) {
              var Jx = zH.reduce((function(xx, Hx) {
                return xx.replace(Hx, "")
              }), cx);
              "" !== Jx && "*" !== Jx && Hx.add(Jx)
            }
          }
        } catch (tx) {
          Kx.e(tx)
        } finally {
          Kx.f()
        }
        return Hx
      };

    function wr(xx) {
      if (dx) {
        var Hx;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) Hx = xx;
        else if (qH.searchPseudoElementsFullScan) Hx = xx.querySelectorAll("*");
        else {
          var Ox, rx = new Set,
            Kx = hx(document.styleSheets);
          try {
            for (Kx.s(); !(Ox = Kx.n()).done;) {
              var cx = Ox.value;
              try {
                var Jx, tx = hx(cx.cssRules);
                try {
                  for (tx.s(); !(Jx = tx.n()).done;) {
                    var Sx, Dx = Jx.value,
                      ox = hx(Vr(Dx.selectorText));
                    try {
                      for (ox.s(); !(Sx = ox.n()).done;) {
                        var ix = Sx.value;
                        rx.add(ix)
                      }
                    } catch (Ix) {
                      ox.e(Ix)
                    } finally {
                      ox.f()
                    }
                  }
                } catch (Ix) {
                  tx.e(Ix)
                } finally {
                  tx.f()
                }
              } catch (jx) {
                qH.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(cx.href, " (").concat(jx.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (Ix) {
            Kx.e(Ix)
          } finally {
            Kx.f()
          }
          if (!rx.size) return;
          var Xx = Array.from(rx).join(", ");
          try {
            Hx = xx.querySelectorAll(Xx)
          } catch (Nx) {}
        }
        return new Promise((function(xx, Ox) {
          var rx = ZH(Hx).filter(qr).map(Ur),
            Kx = Sr("searchPseudoElements");
          Tr(), Promise.all(rx).then((function() {
            Kx(), ar(), xx()
          })).catch((function() {
            Kx(), ar(), Ox()
          }))
        }))
      }
    }
    var Br = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(xx) {
              return xx.pseudoElementsCallback = wr, xx
            }
          }
        },
        provides: function(xx) {
          xx.pseudoElements2svg = function(xx) {
            var Hx = xx.node,
              Ox = void 0 === Hx ? Yx : Hx;
            qH.searchPseudoElements && wr(Ox)
          }
        }
      },
      Zr = !1,
      gr = function(xx) {
        return xx.toLowerCase().split(" ").reduce((function(xx, Hx) {
          var Ox = Hx.toLowerCase().split("-"),
            rx = Ox[0],
            Kx = Ox.slice(1).join("-");
          if (rx && "h" === Kx) return xx.flipX = !0, xx;
          if (rx && "v" === Kx) return xx.flipY = !0, xx;
          if (Kx = parseFloat(Kx), isNaN(Kx)) return xx;
          switch (rx) {
            case "grow":
              xx.size = xx.size + Kx;
              break;
            case "shrink":
              xx.size = xx.size - Kx;
              break;
            case "left":
              xx.x = xx.x - Kx;
              break;
            case "right":
              xx.x = xx.x + Kx;
              break;
            case "up":
              xx.y = xx.y - Kx;
              break;
            case "down":
              xx.y = xx.y + Kx;
              break;
            case "rotate":
              xx.rotate = xx.rotate + Kx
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
      Cr = {
        mixout: function() {
          return {
            parse: {
              transform: function(xx) {
                return gr(xx)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(xx, Hx) {
              var Ox = Hx.getAttribute("data-fa-transform");
              return Ox && (xx.transform = gr(Ox)), xx
            }
          }
        },
        provides: function(xx) {
          xx.generateAbstractTransformGrouping = function(xx) {
            var Hx = xx.main,
              Ox = xx.transform,
              rx = xx.containerWidth,
              Kx = xx.iconWidth,
              hx = {
                transform: "translate(".concat(rx / 2, " 256)")
              },
              cx = "translate(".concat(32 * Ox.x, ", ").concat(32 * Ox.y, ") "),
              Jx = "scale(".concat(Ox.size / 16 * (Ox.flipX ? -1 : 1), ", ").concat(Ox.size / 16 * (Ox.flipY ? -1 : 1), ") "),
              Sx = "rotate(".concat(Ox.rotate, " 0 0)"),
              Dx = {
                outer: hx,
                inner: {
                  transform: "".concat(cx, " ").concat(Jx, " ").concat(Sx)
                },
                path: {
                  transform: "translate(".concat(Kx / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: tx({}, Dx.outer),
              children: [{
                tag: "g",
                attributes: tx({}, Dx.inner),
                children: [{
                  tag: Hx.icon.tag,
                  children: Hx.icon.children,
                  attributes: tx(tx({}, Hx.icon.attributes), Dx.path)
                }]
              }]
            }
          }
        }
      },
      kr = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function yr(xx) {
      var Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return xx.attributes && (xx.attributes.fill || Hx) && (xx.attributes.fill = "black"), xx
    }
    var vr = {
        hooks: function() {
          return {
            parseNodeAttributes: function(xx, Hx) {
              var Ox = Hx.getAttribute("data-fa-mask"),
                rx = Ox ? nO(Ox.split(" ").map((function(xx) {
                  return xx.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return rx.prefix || (rx.prefix = MO()), xx.mask = rx, xx.maskId = Hx.getAttribute("data-fa-mask-id"), xx
            }
          }
        },
        provides: function(xx) {
          xx.generateAbstractMask = function(xx) {
            var Hx, Ox = xx.children,
              rx = xx.attributes,
              Kx = xx.main,
              hx = xx.mask,
              cx = xx.maskId,
              Jx = xx.transform,
              Sx = Kx.width,
              Dx = Kx.icon,
              ox = hx.width,
              ix = hx.icon,
              Xx = function(xx) {
                var Hx = xx.transform,
                  Ox = xx.containerWidth,
                  rx = xx.iconWidth,
                  Kx = {
                    transform: "translate(".concat(Ox / 2, " 256)")
                  },
                  hx = "translate(".concat(32 * Hx.x, ", ").concat(32 * Hx.y, ") "),
                  cx = "scale(".concat(Hx.size / 16 * (Hx.flipX ? -1 : 1), ", ").concat(Hx.size / 16 * (Hx.flipY ? -1 : 1), ") "),
                  Jx = "rotate(".concat(Hx.rotate, " 0 0)");
                return {
                  outer: Kx,
                  inner: {
                    transform: "".concat(hx, " ").concat(cx, " ").concat(Jx)
                  },
                  path: {
                    transform: "translate(".concat(rx / 2 * -1, " -256)")
                  }
                }
              }({
                transform: Jx,
                containerWidth: ox,
                iconWidth: Sx
              }),
              Ix = {
                tag: "rect",
                attributes: tx(tx({}, kr), {}, {
                  fill: "white"
                })
              },
              jx = Dx.children ? {
                children: Dx.children.map(yr)
              } : {},
              Nx = {
                tag: "g",
                attributes: tx({}, Xx.inner),
                children: [yr(tx({
                  tag: Dx.tag,
                  attributes: tx(tx({}, Dx.attributes), Xx.path)
                }, jx))]
              },
              Ax = {
                tag: "g",
                attributes: tx({}, Xx.outer),
                children: [Nx]
              },
              fx = "mask-".concat(cx || BH()),
              Tx = "clip-".concat(cx || BH()),
              ax = {
                tag: "mask",
                attributes: tx(tx({}, kr), {}, {
                  id: fx,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [Ix, Ax]
              },
              Px = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: Tx
                  },
                  children: (Hx = ix, "g" === Hx.tag ? Hx.children : [Hx])
                }, ax]
              };
            return Ox.push(Px, {
              tag: "rect",
              attributes: tx({
                fill: "currentColor",
                "clip-path": "url(#".concat(Tx, ")"),
                mask: "url(#".concat(fx, ")")
              }, kr)
            }), {
              children: Ox,
              attributes: rx
            }
          }
        }
      },
      xK = {
        provides: function(xx) {
          var Hx = !1;
          Wx.matchMedia && (Hx = Wx.matchMedia("(prefers-reduced-motion: reduce)").matches), xx.missingIconAbstract = function() {
            var xx = [],
              Ox = {
                fill: "currentColor"
              },
              rx = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            xx.push({
              tag: "path",
              attributes: tx(tx({}, Ox), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var Kx = tx(tx({}, rx), {}, {
                attributeName: "opacity"
              }),
              hx = {
                tag: "circle",
                attributes: tx(tx({}, Ox), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return Hx || hx.children.push({
              tag: "animate",
              attributes: tx(tx({}, rx), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: tx(tx({}, Kx), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), xx.push(hx), xx.push({
              tag: "path",
              attributes: tx(tx({}, Ox), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: Hx ? [] : [{
                tag: "animate",
                attributes: tx(tx({}, Kx), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), Hx || xx.push({
              tag: "path",
              attributes: tx(tx({}, Ox), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: tx(tx({}, Kx), {}, {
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
    ! function(xx, Hx) {
      var Ox = Hx.mixoutsTo;
      EO = xx, RO = {}, Object.keys(UO).forEach((function(xx) {
        -1 === qO.indexOf(xx) && delete UO[xx]
      })), EO.forEach((function(xx) {
        var Hx = xx.mixout ? xx.mixout() : {};
        if (Object.keys(Hx).forEach((function(xx) {
            "function" === typeof Hx[xx] && (Ox[xx] = Hx[xx]), "object" === ix(Hx[xx]) && Object.keys(Hx[xx]).forEach((function(rx) {
              Ox[xx] || (Ox[xx] = {}), Ox[xx][rx] = Hx[xx][rx]
            }))
          })), xx.hooks) {
          var rx = xx.hooks();
          Object.keys(rx).forEach((function(xx) {
            RO[xx] || (RO[xx] = []), RO[xx].push(rx[xx])
          }))
        }
        xx.provides && xx.provides(UO)
      }))
    }([OO, Mr, Qr, mr, sr, Br, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              Tr(), Zr = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            zr(LO("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            Pr && Pr.disconnect()
          },
          watch: function(xx) {
            var Hx = xx.observeMutationsRoot;
            Zr ? ar() : zr(LO("mutationObserverCallbacks", {
              observeMutationsRoot: Hx
            }))
          }
        }
      }
    }, Cr, vr, xK, {
      hooks: function() {
        return {
          parseNodeAttributes: function(xx, Hx) {
            var Ox = Hx.getAttribute("data-fa-symbol"),
              rx = null !== Ox && ("" === Ox || Ox);
            return xx.symbol = rx, xx
          }
        }
      }
    }], {
      mixoutsTo: CO
    });
    var HK = CO.noAuto,
      OK = CO.config,
      rK = CO.library,
      KK = CO.dom,
      hK = CO.parse,
      cK = CO.findIconDefinition,
      JK = CO.toHtml,
      tK = CO.icon,
      SK = CO.layer,
      DK = CO.text,
      oK = CO.counter
  },
  8088: xx => {
    xx.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);