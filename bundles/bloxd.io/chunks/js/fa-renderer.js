/*! For license information please see u5xdw.fa-renderer.8d2864ab.chunk.js.LICENSE.txt */
export const id = 43;
export const ids = [43];
export const modules = {
  9006: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      FontAwesomeIcon: () => Fr
    });
    var mr = or(9003),
      xr = or(7174),
      Vr = or.n(xr),
      Zr = or(68);

    function dr(rr, Wr) {
      (null == Wr || Wr > rr.length) && (Wr = rr.length);
      for (var or = 0, mr = Array(Wr); or < Wr; or++) mr[or] = rr[or];
      return mr
    }

    function Rr(rr, Wr, or) {
      return (Wr = function(rr) {
        var Wr = function(rr, Wr) {
          if ("object" != typeof rr || !rr) return rr;
          var or = rr[Symbol.toPrimitive];
          if (void 0 !== or) {
            var mr = or.call(rr, Wr || "default");
            if ("object" != typeof mr) return mr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Wr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == typeof Wr ? Wr : Wr + ""
      }(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function gr(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function Xr(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? gr(Object(or), !0).forEach((function(Wr) {
          Rr(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : gr(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function nr(rr, Wr) {
      return function(rr) {
        if (Array.isArray(rr)) return rr
      }(rr) || function(rr, Wr) {
        var or = null == rr ? null : "undefined" != typeof Symbol && rr[Symbol.iterator] || rr["@@iterator"];
        if (null != or) {
          var mr, xr, Vr, Zr, dr = [],
            Rr = !0,
            gr = !1;
          try {
            if (Vr = (or = or.call(rr)).next, 0 === Wr) {
              if (Object(or) !== or) return;
              Rr = !1
            } else
              for (; !(Rr = (mr = Vr.call(or)).done) && (dr.push(mr.value), dr.length !== Wr); Rr = !0);
          } catch (rr) {
            gr = !0, xr = rr
          } finally {
            try {
              if (!Rr && null != or.return && (Zr = or.return(), Object(Zr) !== Zr)) return
            } finally {
              if (gr) throw xr
            }
          }
          return dr
        }
      }(rr, Wr) || Br(rr, Wr) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Sr(rr) {
      return function(rr) {
        if (Array.isArray(rr)) return dr(rr)
      }(rr) || function(rr) {
        if ("undefined" != typeof Symbol && null != rr[Symbol.iterator] || null != rr["@@iterator"]) return Array.from(rr)
      }(rr) || Br(rr) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Er(rr) {
      return Er = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Er(rr)
    }

    function Br(rr, Wr) {
      if (rr) {
        if ("string" == typeof rr) return dr(rr, Wr);
        var or = {}.toString.call(rr).slice(8, -1);
        return "Object" === or && rr.constructor && (or = rr.constructor.name), "Map" === or || "Set" === or ? Array.from(rr) : "Arguments" === or || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(or) ? dr(rr, Wr) : void 0
      }
    }
    var Nr;
    try {
      var Ur = or(9012);
      Nr = Ur.version
    } catch (Cr) {
      Nr = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function zr(rr) {
      var Wr = rr.beat,
        or = rr.fade,
        mr = rr.beatFade,
        xr = rr.bounce,
        Vr = rr.shake,
        Zr = rr.flash,
        dr = rr.spin,
        gr = rr.spinPulse,
        Xr = rr.spinReverse,
        Sr = rr.pulse,
        Er = rr.fixedWidth,
        Br = rr.inverse,
        Ur = rr.border,
        zr = rr.listItem,
        Dr = rr.flip,
        pr = rr.size,
        Kr = rr.rotation,
        Lr = rr.pull,
        lr = rr.swapOpacity,
        Qr = rr.rotateBy,
        Fr = rr.widthAuto,
        ar = function(rr, Wr) {
          for (var or = nr(rr.split("-"), 2), mr = or[0], xr = or[1], Vr = nr(Wr.split("-"), 2), Zr = Vr[0], dr = Vr[1], Rr = mr.split("."), gr = Zr.split("."), Xr = 0; Xr < Math.max(Rr.length, gr.length); Xr++) {
            var Sr = Rr[Xr] || "0",
              Er = gr[Xr] || "0",
              Br = parseInt(Sr, 10),
              Nr = parseInt(Er, 10);
            if (Br !== Nr) return Br > Nr
          }
          for (var Ur = 0; Ur < Math.max(Rr.length, gr.length); Ur++) {
            var zr = Rr[Ur] || "0",
              Dr = gr[Ur] || "0";
            if (zr !== Dr && zr.length !== Dr.length) return zr.length < Dr.length
          }
          return !(xr && !dr)
        }(Nr, "7.0.0"),
        Cr = Rr(Rr(Rr(Rr(Rr(Rr({
          "fa-beat": Wr,
          "fa-fade": or,
          "fa-beat-fade": mr,
          "fa-bounce": xr,
          "fa-shake": Vr,
          "fa-flash": Zr,
          "fa-spin": dr,
          "fa-spin-reverse": Xr,
          "fa-spin-pulse": gr,
          "fa-pulse": Sr,
          "fa-fw": Er,
          "fa-inverse": Br,
          "fa-border": Ur,
          "fa-li": zr,
          "fa-flip": !0 === Dr,
          "fa-flip-horizontal": "horizontal" === Dr || "both" === Dr,
          "fa-flip-vertical": "vertical" === Dr || "both" === Dr
        }, "fa-".concat(pr), "undefined" !== typeof pr && null !== pr), "fa-rotate-".concat(Kr), "undefined" !== typeof Kr && null !== Kr && 0 !== Kr), "fa-pull-".concat(Lr), "undefined" !== typeof Lr && null !== Lr), "fa-swap-opacity", lr), "fa-rotate-by", ar && Qr), "fa-width-auto", ar && Fr);
      return Object.keys(Cr).map((function(rr) {
        return Cr[rr] ? rr : null
      })).filter((function(rr) {
        return rr
      }))
    }

    function Dr(rr) {
      return Wr = rr, (Wr -= 0) === Wr ? rr : (rr = rr.replace(/[\-_\s]+(.)?/g, (function(rr, Wr) {
        return Wr ? Wr.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + rr.substr(1);
      var Wr
    }
    var pr = ["style"];
    var Kr = !1;
    try {
      Kr = !0
    } catch (Cr) {}

    function Lr(rr) {
      return rr && "object" === Er(rr) && rr.prefix && rr.iconName && rr.icon ? rr : mr.parse.icon ? mr.parse.icon(rr) : null === rr ? null : rr && "object" === Er(rr) && rr.prefix && rr.iconName ? rr : Array.isArray(rr) && 2 === rr.length ? {
        prefix: rr[0],
        iconName: rr[1]
      } : "string" === typeof rr ? {
        prefix: "fas",
        iconName: rr
      } : void 0
    }

    function lr(rr, Wr) {
      return Array.isArray(Wr) && Wr.length > 0 || !Array.isArray(Wr) && Wr ? Rr({}, rr, Wr) : {}
    }
    var Qr = {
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
      Fr = Zr.forwardRef((function(rr, Wr) {
        var or = Xr(Xr({}, Qr), rr),
          xr = or.icon,
          Vr = or.mask,
          Zr = or.symbol,
          dr = or.className,
          Rr = or.title,
          gr = or.titleId,
          nr = or.maskId,
          Er = Lr(xr),
          Br = lr("classes", [].concat(Sr(zr(or)), Sr((dr || "").split(" ")))),
          Nr = lr("transform", "string" === typeof or.transform ? mr.parse.transform(or.transform) : or.transform),
          Ur = lr("mask", Lr(Vr)),
          Dr = (0, mr.icon)(Er, Xr(Xr(Xr(Xr({}, Br), Nr), Ur), {}, {
            symbol: Zr,
            title: Rr,
            titleId: gr,
            maskId: nr
          }));
        if (!Dr) return function() {
          var rr;
          !Kr && console && "function" === typeof console.error && (rr = console).error.apply(rr, arguments)
        }("Could not find icon", Er), null;
        var pr = Dr.abstract,
          Fr = {
            ref: Wr
          };
        return Object.keys(or).forEach((function(rr) {
          Qr.hasOwnProperty(rr) || (Fr[rr] = or[rr])
        })), ar(pr[0], Fr)
      }));
    Fr.displayName = "FontAwesomeIcon", Fr.propTypes = {
      beat: Vr().bool,
      border: Vr().bool,
      beatFade: Vr().bool,
      bounce: Vr().bool,
      className: Vr().string,
      fade: Vr().bool,
      flash: Vr().bool,
      mask: Vr().oneOfType([Vr().object, Vr().array, Vr().string]),
      maskId: Vr().string,
      fixedWidth: Vr().bool,
      inverse: Vr().bool,
      flip: Vr().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: Vr().oneOfType([Vr().object, Vr().array, Vr().string]),
      listItem: Vr().bool,
      pull: Vr().oneOf(["right", "left"]),
      pulse: Vr().bool,
      rotation: Vr().oneOf([0, 90, 180, 270]),
      rotateBy: Vr().bool,
      shake: Vr().bool,
      size: Vr().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: Vr().bool,
      spinPulse: Vr().bool,
      spinReverse: Vr().bool,
      symbol: Vr().oneOfType([Vr().bool, Vr().string]),
      title: Vr().string,
      titleId: Vr().string,
      transform: Vr().oneOfType([Vr().string, Vr().object]),
      swapOpacity: Vr().bool,
      widthAuto: Vr().bool
    };
    var ar = function rr(Wr, or) {
      var mr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof or) return or;
      var xr = (or.children || []).map((function(or) {
          return rr(Wr, or)
        })),
        Vr = Object.keys(or.attributes || {}).reduce((function(rr, Wr) {
          var mr = or.attributes[Wr];
          switch (Wr) {
            case "class":
              rr.attrs.className = mr, delete or.attributes.class;
              break;
            case "style":
              rr.attrs.style = mr.split(";").map((function(rr) {
                return rr.trim()
              })).filter((function(rr) {
                return rr
              })).reduce((function(rr, Wr) {
                var or, mr = Wr.indexOf(":"),
                  xr = Dr(Wr.slice(0, mr)),
                  Vr = Wr.slice(mr + 1).trim();
                return xr.startsWith("webkit") ? rr[(or = xr, or.charAt(0).toUpperCase() + or.slice(1))] = Vr : rr[xr] = Vr, rr
              }), {});
              break;
            default:
              0 === Wr.indexOf("aria-") || 0 === Wr.indexOf("data-") ? rr.attrs[Wr.toLowerCase()] = mr : rr.attrs[Dr(Wr)] = mr
          }
          return rr
        }), {
          attrs: {}
        }),
        Zr = mr.style,
        dr = void 0 === Zr ? {} : Zr,
        Rr = function(rr, Wr) {
          if (null == rr) return {};
          var or, mr, xr = function(rr, Wr) {
            if (null == rr) return {};
            var or = {};
            for (var mr in rr)
              if ({}.hasOwnProperty.call(rr, mr)) {
                if (-1 !== Wr.indexOf(mr)) continue;
                or[mr] = rr[mr]
              } return or
          }(rr, Wr);
          if (Object.getOwnPropertySymbols) {
            var Vr = Object.getOwnPropertySymbols(rr);
            for (mr = 0; mr < Vr.length; mr++) or = Vr[mr], -1 === Wr.indexOf(or) && {}.propertyIsEnumerable.call(rr, or) && (xr[or] = rr[or])
          }
          return xr
        }(mr, pr);
      return Vr.attrs.style = Xr(Xr({}, Vr.attrs.style), dr), Wr.apply(void 0, [or.tag, Xr(Xr({}, Vr.attrs), Rr)].concat(Sr(xr)))
    }.bind(null, Zr.createElement)
  },
  7176: (rr, Wr, or) => {
    var mr = or(7179);

    function xr() {}

    function Vr() {}
    Vr.resetWarningCache = xr, rr.exports = function() {
      function rr(rr, Wr, or, xr, Vr, Zr) {
        if (Zr !== mr) {
          var dr = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw dr.name = "Invariant Violation", dr
        }
      }

      function Wr() {
        return rr
      }
      rr.isRequired = rr;
      var or = {
        array: rr,
        bigint: rr,
        bool: rr,
        func: rr,
        number: rr,
        object: rr,
        string: rr,
        symbol: rr,
        any: rr,
        arrayOf: Wr,
        element: rr,
        elementType: rr,
        instanceOf: Wr,
        node: rr,
        objectOf: Wr,
        oneOf: Wr,
        oneOfType: Wr,
        shape: Wr,
        exact: Wr,
        checkPropTypes: Vr,
        resetWarningCache: xr
      };
      return or.PropTypes = or, or
    }
  },
  7174: (rr, Wr, or) => {
    rr.exports = or(7176)()
  },
  7179: rr => {
    rr.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  9003: (rr, Wr, or) => {
    function mr(rr, Wr) {
      (null == Wr || Wr > rr.length) && (Wr = rr.length);
      for (var or = 0, mr = Array(Wr); or < Wr; or++) mr[or] = rr[or];
      return mr
    }

    function xr(rr, Wr) {
      for (var or = 0; or < Wr.length; or++) {
        var mr = Wr[or];
        mr.enumerable = mr.enumerable || !1, mr.configurable = !0, "value" in mr && (mr.writable = !0), Object.defineProperty(rr, nr(mr.key), mr)
      }
    }

    function Vr(rr, Wr) {
      var or = "undefined" != typeof Symbol && rr[Symbol.iterator] || rr["@@iterator"];
      if (!or) {
        if (Array.isArray(rr) || (or = Er(rr)) || Wr && rr && "number" == typeof rr.length) {
          or && (rr = or);
          var mr = 0,
            xr = function() {};
          return {
            s: xr,
            n: function() {
              return mr >= rr.length ? {
                done: !0
              } : {
                done: !1,
                value: rr[mr++]
              }
            },
            e: function(rr) {
              throw rr
            },
            f: xr
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var Vr, Zr = !0,
        dr = !1;
      return {
        s: function() {
          or = or.call(rr)
        },
        n: function() {
          var rr = or.next();
          return Zr = rr.done, rr
        },
        e: function(rr) {
          dr = !0, Vr = rr
        },
        f: function() {
          try {
            Zr || null == or.return || or.return()
          } finally {
            if (dr) throw Vr
          }
        }
      }
    }

    function Zr(rr, Wr, or) {
      return (Wr = nr(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function dr(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function Rr(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? dr(Object(or), !0).forEach((function(Wr) {
          Zr(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : dr(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function gr(rr, Wr) {
      return function(rr) {
        if (Array.isArray(rr)) return rr
      }(rr) || function(rr, Wr) {
        var or = null == rr ? null : "undefined" != typeof Symbol && rr[Symbol.iterator] || rr["@@iterator"];
        if (null != or) {
          var mr, xr, Vr, Zr, dr = [],
            Rr = !0,
            gr = !1;
          try {
            if (Vr = (or = or.call(rr)).next, 0 === Wr) {
              if (Object(or) !== or) return;
              Rr = !1
            } else
              for (; !(Rr = (mr = Vr.call(or)).done) && (dr.push(mr.value), dr.length !== Wr); Rr = !0);
          } catch (rr) {
            gr = !0, xr = rr
          } finally {
            try {
              if (!Rr && null != or.return && (Zr = or.return(), Object(Zr) !== Zr)) return
            } finally {
              if (gr) throw xr
            }
          }
          return dr
        }
      }(rr, Wr) || Er(rr, Wr) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Xr(rr) {
      return function(rr) {
        if (Array.isArray(rr)) return mr(rr)
      }(rr) || function(rr) {
        if ("undefined" != typeof Symbol && null != rr[Symbol.iterator] || null != rr["@@iterator"]) return Array.from(rr)
      }(rr) || Er(rr) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function nr(rr) {
      var Wr = function(rr, Wr) {
        if ("object" != typeof rr || !rr) return rr;
        var or = rr[Symbol.toPrimitive];
        if (void 0 !== or) {
          var mr = or.call(rr, Wr || "default");
          if ("object" != typeof mr) return mr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Wr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == typeof Wr ? Wr : Wr + ""
    }

    function Sr(rr) {
      return Sr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Sr(rr)
    }

    function Er(rr, Wr) {
      if (rr) {
        if ("string" == typeof rr) return mr(rr, Wr);
        var or = {}.toString.call(rr).slice(8, -1);
        return "Object" === or && rr.constructor && (or = rr.constructor.name), "Map" === or || "Set" === or ? Array.from(rr) : "Arguments" === or || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(or) ? mr(rr, Wr) : void 0
      }
    }
    or.r(Wr), or.d(Wr, {
      api: () => Po,
      config: () => Vx,
      counter: () => Bx,
      dom: () => dx,
      findIconDefinition: () => gx,
      icon: () => nx,
      layer: () => Sx,
      library: () => Zx,
      noAuto: () => xx,
      parse: () => Rx,
      text: () => Ex,
      toHtml: () => Xx
    });
    var Br = function() {},
      Nr = {},
      Ur = {},
      zr = null,
      Dr = {
        mark: Br,
        measure: Br
      };
    try {
      "undefined" !== typeof window && (Nr = window), "undefined" !== typeof document && (Ur = document), "undefined" !== typeof MutationObserver && (zr = MutationObserver), "undefined" !== typeof performance && (Dr = performance)
    } catch (qr) {}
    var pr, Kr, Lr = (Nr.navigator || {}).userAgent,
      lr = void 0 === Lr ? "" : Lr,
      Qr = Nr,
      Fr = Ur,
      ar = zr,
      Cr = Dr,
      Ar = (Qr.document, !!Fr.documentElement && !!Fr.head && "function" === typeof Fr.addEventListener && "function" === typeof Fr.createElement),
      fr = ~lr.indexOf("MSIE") || ~lr.indexOf("Trident/"),
      wr = {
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
      Or = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      kr = "classic",
      hr = "duotone",
      cr = "sharp",
      br = "sharp-duotone",
      Gr = "chisel",
      tr = "etch",
      er = "graphite",
      Ir = "jelly",
      vr = "jelly-duo",
      Mr = "jelly-fill",
      Jr = "notdog",
      qr = "notdog-duo",
      Hr = "slab",
      ur = "slab-press",
      Tr = "thumbprint",
      Yr = "utility",
      sr = "utility-duo",
      yr = "utility-fill",
      ir = "whiteboard",
      Pr = [kr, hr, cr, br, Gr, tr, er, Ir, vr, Mr, Jr, qr, Hr, ur, Tr, Yr, sr, yr, ir],
      jr = (Zr(Zr(Zr(Zr(Zr(Zr(Zr(Zr(Zr(Zr(pr = {}, kr, "Classic"), hr, "Duotone"), cr, "Sharp"), br, "Sharp Duotone"), Gr, "Chisel"), tr, "Etch"), er, "Graphite"), Ir, "Jelly"), vr, "Jelly Duo"), Mr, "Jelly Fill"), Zr(Zr(Zr(Zr(Zr(Zr(Zr(Zr(Zr(pr, Jr, "Notdog"), qr, "Notdog Duo"), Hr, "Slab"), ur, "Slab Press"), Tr, "Thumbprint"), Yr, "Utility"), sr, "Utility Duo"), yr, "Utility Fill"), ir, "Whiteboard"), new Map([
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
      rW = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      WW = {
        fak: "kit",
        "fa-kit": "kit"
      },
      oW = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      mW = (Zr(Zr({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      xW = {
        "kit-duotone": "fakd"
      },
      VW = "duotone-group",
      ZW = "swap-opacity",
      dW = "primary",
      RW = "secondary",
      gW = (Zr(Zr(Zr(Zr(Zr(Zr(Zr(Zr(Zr(Zr(Kr = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), Zr(Zr(Zr(Zr(Zr(Zr(Zr(Zr(Zr(Kr, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), Zr(Zr({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      XW = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      nW = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      SW = nW.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      EW = [].concat(Xr(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", VW, ZW, dW, RW]).concat(nW.map((function(rr) {
        return "".concat(rr, "x")
      }))).concat(SW.map((function(rr) {
        return "w-".concat(rr)
      }))),
      BW = "___FONT_AWESOME___",
      NW = "svg-inline--fa",
      UW = "data-fa-i2svg",
      zW = "data-fa-pseudo-element",
      DW = "data-prefix",
      pW = "data-icon",
      KW = "fontawesome-i2svg",
      LW = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      lW = ["::before", "::after", ":before", ":after"],
      QW = function() {
        try {
          return !0
        } catch (rr) {
          return !1
        }
      }();

    function FW(rr) {
      return new Proxy(rr, {
        get: function(rr, Wr) {
          return Wr in rr ? rr[Wr] : rr[kr]
        }
      })
    }
    var aW = Rr({}, wr);
    aW[kr] = Rr(Rr(Rr(Rr({}, {
      "fa-duotone": "duotone"
    }), wr[kr]), WW), oW);
    var CW = FW(aW),
      AW = Rr({}, {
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
    AW[kr] = Rr(Rr(Rr(Rr({}, {
      duotone: "fad"
    }), AW[kr]), mW), xW);
    var fW = FW(AW),
      wW = Rr({}, gW);
    wW[kr] = Rr(Rr({}, wW[kr]), {
      fak: "fa-kit"
    });
    var OW = FW(wW),
      kW = Rr({}, {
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
    kW[kr] = Rr(Rr({}, kW[kr]), {
      "fa-kit": "fak"
    });
    FW(kW);
    var hW = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      cW = "fa-layers-text",
      bW = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      GW = (FW(Rr({}, {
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
      tW = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      eW = [].concat(Xr(["kit"]), Xr(EW)),
      IW = Qr.FontAwesomeConfig || {};
    if (Fr && "function" === typeof Fr.querySelector) {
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
      ].forEach((function(rr) {
        var Wr = gr(rr, 2),
          or = Wr[0],
          mr = Wr[1],
          xr = function(rr) {
            return "" === rr || "false" !== rr && ("true" === rr || rr)
          }(function(rr) {
            var Wr = Fr.querySelector("script[" + rr + "]");
            if (Wr) return Wr.getAttribute(rr)
          }(or));
        void 0 !== xr && null !== xr && (IW[mr] = xr)
      }))
    }
    var vW = {
      styleDefault: "solid",
      familyDefault: kr,
      cssPrefix: "fa",
      replacementClass: NW,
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
    IW.familyPrefix && (IW.cssPrefix = IW.familyPrefix);
    var MW = Rr(Rr({}, vW), IW);
    MW.autoReplaceSvg || (MW.observeMutations = !1);
    var JW = {};
    Object.keys(vW).forEach((function(rr) {
      Object.defineProperty(JW, rr, {
        enumerable: !0,
        set: function(Wr) {
          MW[rr] = Wr, qW.forEach((function(rr) {
            return rr(JW)
          }))
        },
        get: function() {
          return MW[rr]
        }
      })
    })), Object.defineProperty(JW, "familyPrefix", {
      enumerable: !0,
      set: function(rr) {
        MW.cssPrefix = rr, qW.forEach((function(rr) {
          return rr(JW)
        }))
      },
      get: function() {
        return MW.cssPrefix
      }
    }), Qr.FontAwesomeConfig = JW;
    var qW = [];
    var HW = 16,
      uW = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function TW() {
      for (var rr = 12, Wr = ""; rr-- > 0;) Wr += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return Wr
    }

    function YW(rr) {
      for (var Wr = [], or = (rr || []).length >>> 0; or--;) Wr[or] = rr[or];
      return Wr
    }

    function sW(rr) {
      return rr.classList ? YW(rr.classList) : (rr.getAttribute("class") || "").split(" ").filter((function(rr) {
        return rr
      }))
    }

    function yW(rr) {
      return "".concat(rr).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function iW(rr) {
      return Object.keys(rr || {}).reduce((function(Wr, or) {
        return Wr + "".concat(or, ": ").concat(rr[or].trim(), ";")
      }), "")
    }

    function PW(rr) {
      return rr.size !== uW.size || rr.x !== uW.x || rr.y !== uW.y || rr.rotate !== uW.rotate || rr.flipX || rr.flipY
    }

    function jW() {
      var rr = "fa",
        Wr = NW,
        or = JW.cssPrefix,
        mr = JW.replacementClass,
        xr = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (or !== rr || mr !== Wr) {
        var Vr = new RegExp("\\.".concat(rr, "\\-"), "g"),
          Zr = new RegExp("\\--".concat(rr, "\\-"), "g"),
          dr = new RegExp("\\.".concat(Wr), "g");
        xr = xr.replace(Vr, ".".concat(or, "-")).replace(Zr, "--".concat(or, "-")).replace(dr, ".".concat(mr))
      }
      return xr
    }
    var ro = !1;

    function Wo() {
      JW.autoAddCss && !ro && (! function(rr) {
        if (rr && Ar) {
          var Wr = Fr.createElement("style");
          Wr.setAttribute("type", "text/css"), Wr.innerHTML = rr;
          for (var or = Fr.head.childNodes, mr = null, xr = or.length - 1; xr > -1; xr--) {
            var Vr = or[xr],
              Zr = (Vr.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(Zr) > -1 && (mr = Vr)
          }
          Fr.head.insertBefore(Wr, mr)
        }
      }(jW()), ro = !0)
    }
    var oo = {
        mixout: function() {
          return {
            dom: {
              css: jW,
              insertCss: Wo
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              Wo()
            },
            beforeI2svg: function() {
              Wo()
            }
          }
        }
      },
      mo = Qr || {};
    mo[BW] || (mo[BW] = {}), mo[BW].styles || (mo[BW].styles = {}), mo[BW].hooks || (mo[BW].hooks = {}), mo[BW].shims || (mo[BW].shims = []);
    var xo = mo[BW],
      Vo = [],
      Zo = function() {
        Fr.removeEventListener("DOMContentLoaded", Zo), Ro = 1, Vo.map((function(rr) {
          return rr()
        }))
      },
      Ro = !1;

    function go(rr) {
      var Wr = rr.tag,
        or = rr.attributes,
        mr = void 0 === or ? {} : or,
        xr = rr.children,
        Vr = void 0 === xr ? [] : xr;
      return "string" === typeof rr ? yW(rr) : "<".concat(Wr, " ").concat(function(rr) {
        return Object.keys(rr || {}).reduce((function(Wr, or) {
          return Wr + "".concat(or, '="').concat(yW(rr[or]), '" ')
        }), "").trim()
      }(mr), ">").concat(Vr.map(go).join(""), "</").concat(Wr, ">")
    }

    function Xo(rr, Wr, or) {
      if (rr && rr[Wr] && rr[Wr][or]) return {
        prefix: Wr,
        iconName: or,
        icon: rr[Wr][or]
      }
    }
    Ar && ((Ro = (Fr.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(Fr.readyState)) || Fr.addEventListener("DOMContentLoaded", Zo));
    var no = function(rr, Wr, or, mr) {
      var xr, Vr, Zr, dr = Object.keys(rr),
        Rr = dr.length,
        gr = void 0 !== mr ? function(rr, Wr) {
          return function(or, mr, xr, Vr) {
            return rr.call(Wr, or, mr, xr, Vr)
          }
        }(Wr, mr) : Wr;
      for (void 0 === or ? (xr = 1, Zr = rr[dr[0]]) : (xr = 0, Zr = or); xr < Rr; xr++) Zr = gr(Zr, rr[Vr = dr[xr]], Vr, rr);
      return Zr
    };

    function So(rr) {
      return 1 !== Xr(rr).length ? null : rr.codePointAt(0).toString(16)
    }

    function Eo(rr) {
      return Object.keys(rr).reduce((function(Wr, or) {
        var mr = rr[or];
        return !!mr.icon ? Wr[mr.iconName] = mr.icon : Wr[or] = mr, Wr
      }), {})
    }

    function Bo(rr, Wr) {
      var or = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        mr = void 0 !== or && or,
        xr = Eo(Wr);
      "function" !== typeof xo.hooks.addPack || mr ? xo.styles[rr] = Rr(Rr({}, xo.styles[rr] || {}), xr) : xo.hooks.addPack(rr, Eo(Wr)), "fas" === rr && Bo("fa", Wr)
    }
    var No = xo.styles,
      Uo = xo.shims,
      zo = Object.keys(OW),
      Do = zo.reduce((function(rr, Wr) {
        return rr[Wr] = Object.keys(OW[Wr]), rr
      }), {}),
      po = null,
      Ko = {},
      Lo = {},
      Qo = {},
      Fo = {},
      ao = {};

    function Co(rr, Wr) {
      var or, mr = Wr.split("-"),
        xr = mr[0],
        Vr = mr.slice(1).join("-");
      return xr !== rr || "" === Vr || (or = Vr, ~eW.indexOf(or)) ? null : Vr
    }
    var Ao, fo = function() {
      var rr = function(rr) {
        return no(No, (function(Wr, or, mr) {
          return Wr[mr] = no(or, rr, {}), Wr
        }), {})
      };
      Ko = rr((function(rr, Wr, or) {
        (Wr[3] && (rr[Wr[3]] = or), Wr[2]) && Wr[2].filter((function(rr) {
          return "number" === typeof rr
        })).forEach((function(Wr) {
          rr[Wr.toString(16)] = or
        }));
        return rr
      })), Lo = rr((function(rr, Wr, or) {
        (rr[or] = or, Wr[2]) && Wr[2].filter((function(rr) {
          return "string" === typeof rr
        })).forEach((function(Wr) {
          rr[Wr] = or
        }));
        return rr
      })), ao = rr((function(rr, Wr, or) {
        var mr = Wr[2];
        return rr[or] = or, mr.forEach((function(Wr) {
          rr[Wr] = or
        })), rr
      }));
      var Wr = "far" in No || JW.autoFetchSvg,
        or = no(Uo, (function(rr, or) {
          var mr = or[0],
            xr = or[1],
            Vr = or[2];
          return "far" !== xr || Wr || (xr = "fas"), "string" === typeof mr && (rr.names[mr] = {
            prefix: xr,
            iconName: Vr
          }), "number" === typeof mr && (rr.unicodes[mr.toString(16)] = {
            prefix: xr,
            iconName: Vr
          }), rr
        }), {
          names: {},
          unicodes: {}
        });
      Qo = or.names, Fo = or.unicodes, po = co(JW.styleDefault, {
        family: JW.familyDefault
      })
    };

    function wo(rr, Wr) {
      return (Ko[rr] || {})[Wr]
    }

    function Oo(rr, Wr) {
      return (ao[rr] || {})[Wr]
    }

    function ko(rr) {
      return Qo[rr] || {
        prefix: null,
        iconName: null
      }
    }

    function ho() {
      return po
    }
    Ao = function(rr) {
      po = co(rr.styleDefault, {
        family: JW.familyDefault
      })
    }, qW.push(Ao), fo();

    function co(rr) {
      var Wr = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        or = void 0 === Wr ? kr : Wr,
        mr = CW[or][rr];
      if (or === hr && !rr) return "fad";
      var xr = fW[or][rr] || fW[or][mr],
        Vr = rr in xo.styles ? rr : null;
      return xr || Vr || null
    }

    function bo(rr) {
      return rr.sort().filter((function(rr, Wr, or) {
        return or.indexOf(rr) === Wr
      }))
    }
    var Go = XW.concat(rW);

    function to(rr) {
      var Wr = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        or = void 0 !== Wr && Wr,
        mr = null,
        xr = bo(rr.filter((function(rr) {
          return Go.includes(rr)
        }))),
        Vr = bo(rr.filter((function(rr) {
          return !Go.includes(rr)
        }))),
        Zr = gr(xr.filter((function(rr) {
          return mr = rr, !Or.includes(rr)
        })), 1)[0],
        dr = void 0 === Zr ? null : Zr,
        Xr = function(rr) {
          var Wr = kr,
            or = zo.reduce((function(rr, Wr) {
              return rr[Wr] = "".concat(JW.cssPrefix, "-").concat(Wr), rr
            }), {});
          return Pr.forEach((function(mr) {
            (rr.includes(or[mr]) || rr.some((function(rr) {
              return Do[mr].includes(rr)
            }))) && (Wr = mr)
          })), Wr
        }(xr),
        nr = Rr(Rr({}, function(rr) {
          var Wr = [],
            or = null;
          return rr.forEach((function(rr) {
            var mr = Co(JW.cssPrefix, rr);
            mr ? or = mr : rr && Wr.push(rr)
          })), {
            iconName: or,
            rest: Wr
          }
        }(Vr)), {}, {
          prefix: co(dr, {
            family: Xr
          })
        });
      return Rr(Rr(Rr({}, nr), function(rr) {
        var Wr = rr.values,
          or = rr.family,
          mr = rr.canonical,
          xr = rr.givenPrefix,
          Vr = void 0 === xr ? "" : xr,
          Zr = rr.styles,
          dr = void 0 === Zr ? {} : Zr,
          Rr = rr.config,
          gr = void 0 === Rr ? {} : Rr,
          Xr = or === hr,
          nr = Wr.includes("fa-duotone") || Wr.includes("fad"),
          Sr = "duotone" === gr.familyDefault,
          Er = "fad" === mr.prefix || "fa-duotone" === mr.prefix;
        !Xr && (nr || Sr || Er) && (mr.prefix = "fad");
        (Wr.includes("fa-brands") || Wr.includes("fab")) && (mr.prefix = "fab");
        if (!mr.prefix && eo.includes(or)) {
          if (Object.keys(dr).find((function(rr) {
              return Io.includes(rr)
            })) || gr.autoFetchSvg) {
            var Br = jr.get(or).defaultShortPrefixId;
            mr.prefix = Br, mr.iconName = Oo(mr.prefix, mr.iconName) || mr.iconName
          }
        }
        "fa" !== mr.prefix && "fa" !== Vr || (mr.prefix = ho() || "fas");
        return mr
      }({
        values: rr,
        family: Xr,
        styles: No,
        config: JW,
        canonical: nr,
        givenPrefix: mr
      })), function(rr, Wr, or) {
        var mr = or.prefix,
          xr = or.iconName;
        if (rr || !mr || !xr) return {
          prefix: mr,
          iconName: xr
        };
        var Vr = "fa" === Wr ? ko(xr) : {},
          Zr = Oo(mr, xr);
        xr = Vr.iconName || Zr || xr, "far" !== (mr = Vr.prefix || mr) || No.far || !No.fas || JW.autoFetchSvg || (mr = "fas");
        return {
          prefix: mr,
          iconName: xr
        }
      }(or, mr, nr))
    }
    var eo = Pr.filter((function(rr) {
        return rr !== kr || rr !== hr
      })),
      Io = Object.keys(gW).filter((function(rr) {
        return rr !== kr
      })).map((function(rr) {
        return Object.keys(gW[rr])
      })).flat();
    var vo = function() {
        return function(rr, Wr, or) {
          return Wr && xr(rr.prototype, Wr), or && xr(rr, or), Object.defineProperty(rr, "prototype", {
            writable: !1
          }), rr
        }((function rr() {
          ! function(rr, Wr) {
            if (!(rr instanceof Wr)) throw new TypeError("Cannot call a class as a function")
          }(this, rr), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var rr = this, Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
            var xr = or.reduce(this._pullDefinitions, {});
            Object.keys(xr).forEach((function(Wr) {
              rr.definitions[Wr] = Rr(Rr({}, rr.definitions[Wr] || {}), xr[Wr]), Bo(Wr, xr[Wr]);
              var or = OW[kr][Wr];
              or && Bo(or, xr[Wr]), fo()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(rr, Wr) {
            var or = Wr.prefix && Wr.iconName && Wr.icon ? {
              0: Wr
            } : Wr;
            return Object.keys(or).map((function(Wr) {
              var mr = or[Wr],
                xr = mr.prefix,
                Vr = mr.iconName,
                Zr = mr.icon,
                dr = Zr[2];
              rr[xr] || (rr[xr] = {}), dr.length > 0 && dr.forEach((function(Wr) {
                "string" === typeof Wr && (rr[xr][Wr] = Zr)
              })), rr[xr][Vr] = Zr
            })), rr
          }
        }])
      }(),
      Mo = [],
      Jo = {},
      qo = {},
      Ho = Object.keys(qo);

    function uo(rr, Wr) {
      for (var or = arguments.length, mr = new Array(or > 2 ? or - 2 : 0), xr = 2; xr < or; xr++) mr[xr - 2] = arguments[xr];
      return (Jo[rr] || []).forEach((function(rr) {
        Wr = rr.apply(null, [Wr].concat(mr))
      })), Wr
    }

    function To(rr) {
      for (var Wr = arguments.length, or = new Array(Wr > 1 ? Wr - 1 : 0), mr = 1; mr < Wr; mr++) or[mr - 1] = arguments[mr];
      (Jo[rr] || []).forEach((function(rr) {
        rr.apply(null, or)
      }))
    }

    function Yo() {
      var rr = arguments[0],
        Wr = Array.prototype.slice.call(arguments, 1);
      return qo[rr] ? qo[rr].apply(null, Wr) : void 0
    }

    function so(rr) {
      "fa" === rr.prefix && (rr.prefix = "fas");
      var Wr = rr.iconName,
        or = rr.prefix || ho();
      if (Wr) return Wr = Oo(or, Wr) || Wr, Xo(yo.definitions, or, Wr) || Xo(xo.styles, or, Wr)
    }
    var yo = new vo,
      io = {
        i2svg: function() {
          var rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return Ar ? (To("beforeI2svg", rr), Yo("pseudoElements2svg", rr), Yo("i2svg", rr)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var rr, Wr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            or = Wr.autoReplaceSvgRoot;
          !1 === JW.autoReplaceSvg && (JW.autoReplaceSvg = !0), JW.observeMutations = !0, rr = function() {
            jo({
              autoReplaceSvgRoot: or
            }), To("watch", Wr)
          }, Ar && (Ro ? setTimeout(rr, 0) : Vo.push(rr))
        }
      },
      Po = {
        noAuto: function() {
          JW.autoReplaceSvg = !1, JW.observeMutations = !1, To("noAuto")
        },
        config: JW,
        dom: io,
        parse: {
          icon: function(rr) {
            if (null === rr) return null;
            if ("object" === Sr(rr) && rr.prefix && rr.iconName) return {
              prefix: rr.prefix,
              iconName: Oo(rr.prefix, rr.iconName) || rr.iconName
            };
            if (Array.isArray(rr) && 2 === rr.length) {
              var Wr = 0 === rr[1].indexOf("fa-") ? rr[1].slice(3) : rr[1],
                or = co(rr[0]);
              return {
                prefix: or,
                iconName: Oo(or, Wr) || Wr
              }
            }
            if ("string" === typeof rr && (rr.indexOf("".concat(JW.cssPrefix, "-")) > -1 || rr.match(hW))) {
              var mr = to(rr.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: mr.prefix || ho(),
                iconName: Oo(mr.prefix, mr.iconName) || mr.iconName
              }
            }
            if ("string" === typeof rr) {
              var xr = ho();
              return {
                prefix: xr,
                iconName: Oo(xr, rr) || rr
              }
            }
          }
        },
        library: yo,
        findIconDefinition: so,
        toHtml: go
      },
      jo = function() {
        var rr = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          Wr = void 0 === rr ? Fr : rr;
        (Object.keys(xo.styles).length > 0 || JW.autoFetchSvg) && Ar && JW.autoReplaceSvg && Po.dom.i2svg({
          node: Wr
        })
      };

    function rm(rr, Wr) {
      return Object.defineProperty(rr, "abstract", {
        get: Wr
      }), Object.defineProperty(rr, "html", {
        get: function() {
          return rr.abstract.map((function(rr) {
            return go(rr)
          }))
        }
      }), Object.defineProperty(rr, "node", {
        get: function() {
          if (Ar) {
            var Wr = Fr.createElement("div");
            return Wr.innerHTML = rr.html, Wr.children
          }
        }
      }), rr
    }

    function Wm(rr) {
      var Wr = rr.icons,
        or = Wr.main,
        mr = Wr.mask,
        xr = rr.prefix,
        Vr = rr.iconName,
        Zr = rr.transform,
        dr = rr.symbol,
        gr = rr.maskId,
        Xr = rr.extra,
        nr = rr.watchable,
        Sr = void 0 !== nr && nr,
        Er = mr.found ? mr : or,
        Br = Er.width,
        Nr = Er.height,
        Ur = [JW.replacementClass, Vr ? "".concat(JW.cssPrefix, "-").concat(Vr) : ""].filter((function(rr) {
          return -1 === Xr.classes.indexOf(rr)
        })).filter((function(rr) {
          return "" !== rr || !!rr
        })).concat(Xr.classes).join(" "),
        zr = {
          children: [],
          attributes: Rr(Rr({}, Xr.attributes), {}, {
            "data-prefix": xr,
            "data-icon": Vr,
            class: Ur,
            role: Xr.attributes.role || "img",
            viewBox: "0 0 ".concat(Br, " ").concat(Nr)
          })
        };
      (function(rr) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(Wr) {
          return Wr in rr
        }))
      })(Xr.attributes) || Xr.attributes["aria-hidden"] || (zr.attributes["aria-hidden"] = "true"), Sr && (zr.attributes[UW] = "");
      var Dr = Rr(Rr({}, zr), {}, {
          prefix: xr,
          iconName: Vr,
          main: or,
          mask: mr,
          maskId: gr,
          transform: Zr,
          symbol: dr,
          styles: Rr({}, Xr.styles)
        }),
        pr = mr.found && or.found ? Yo("generateAbstractMask", Dr) || {
          children: [],
          attributes: {}
        } : Yo("generateAbstractIcon", Dr) || {
          children: [],
          attributes: {}
        },
        Kr = pr.children,
        Lr = pr.attributes;
      return Dr.children = Kr, Dr.attributes = Lr, dr ? function(rr) {
        var Wr = rr.prefix,
          or = rr.iconName,
          mr = rr.children,
          xr = rr.attributes,
          Vr = rr.symbol,
          Zr = !0 === Vr ? "".concat(Wr, "-").concat(JW.cssPrefix, "-").concat(or) : Vr;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: Rr(Rr({}, xr), {}, {
              id: Zr
            }),
            children: mr
          }]
        }]
      }(Dr) : function(rr) {
        var Wr = rr.children,
          or = rr.main,
          mr = rr.mask,
          xr = rr.attributes,
          Vr = rr.styles,
          Zr = rr.transform;
        if (PW(Zr) && or.found && !mr.found) {
          var dr = {
            x: or.width / or.height / 2,
            y: .5
          };
          xr.style = iW(Rr(Rr({}, Vr), {}, {
            "transform-origin": "".concat(dr.x + Zr.x / 16, "em ").concat(dr.y + Zr.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: xr,
          children: Wr
        }]
      }(Dr)
    }

    function om(rr) {
      var Wr = rr.content,
        or = rr.width,
        mr = rr.height,
        xr = rr.transform,
        Vr = rr.extra,
        Zr = rr.watchable,
        dr = void 0 !== Zr && Zr,
        gr = Rr(Rr({}, Vr.attributes), {}, {
          class: Vr.classes.join(" ")
        });
      dr && (gr[UW] = "");
      var Xr = Rr({}, Vr.styles);
      PW(xr) && (Xr.transform = function(rr) {
        var Wr = rr.transform,
          or = rr.width,
          mr = void 0 === or ? 16 : or,
          xr = rr.height,
          Vr = void 0 === xr ? 16 : xr,
          Zr = rr.startCentered,
          dr = void 0 !== Zr && Zr,
          Rr = "";
        return Rr += dr && fr ? "translate(".concat(Wr.x / HW - mr / 2, "em, ").concat(Wr.y / HW - Vr / 2, "em) ") : dr ? "translate(calc(-50% + ".concat(Wr.x / HW, "em), calc(-50% + ").concat(Wr.y / HW, "em)) ") : "translate(".concat(Wr.x / HW, "em, ").concat(Wr.y / HW, "em) "), Rr += "scale(".concat(Wr.size / HW * (Wr.flipX ? -1 : 1), ", ").concat(Wr.size / HW * (Wr.flipY ? -1 : 1), ") "), Rr + "rotate(".concat(Wr.rotate, "deg) ")
      }({
        transform: xr,
        startCentered: !0,
        width: or,
        height: mr
      }), Xr["-webkit-transform"] = Xr.transform);
      var nr = iW(Xr);
      nr.length > 0 && (gr.style = nr);
      var Sr = [];
      return Sr.push({
        tag: "span",
        attributes: gr,
        children: [Wr]
      }), Sr
    }
    var mm = xo.styles;

    function xm(rr) {
      var Wr = rr[0],
        or = rr[1],
        mr = gr(rr.slice(4), 1)[0];
      return {
        found: !0,
        width: Wr,
        height: or,
        icon: Array.isArray(mr) ? {
          tag: "g",
          attributes: {
            class: "".concat(JW.cssPrefix, "-").concat(tW.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(JW.cssPrefix, "-").concat(tW.SECONDARY),
              fill: "currentColor",
              d: mr[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(JW.cssPrefix, "-").concat(tW.PRIMARY),
              fill: "currentColor",
              d: mr[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: mr
          }
        }
      }
    }
    var Vm = {
      found: !1,
      width: 512,
      height: 512
    };

    function Zm(rr, Wr) {
      var or = Wr;
      return "fa" === Wr && null !== JW.styleDefault && (Wr = ho()), new Promise((function(mr, xr) {
        if ("fa" === or) {
          var Vr = ko(rr) || {};
          rr = Vr.iconName || rr, Wr = Vr.prefix || Wr
        }
        if (rr && Wr && mm[Wr] && mm[Wr][rr]) return mr(xm(mm[Wr][rr]));
        ! function(rr, Wr) {
          QW || JW.showMissingIcons || !rr || console.error('Icon with name "'.concat(rr, '" and prefix "').concat(Wr, '" is missing.'))
        }(rr, Wr), mr(Rr(Rr({}, Vm), {}, {
          icon: JW.showMissingIcons && rr && Yo("missingIconAbstract") || {}
        }))
      }))
    }
    var dm = function() {},
      Rm = JW.measurePerformance && Cr && Cr.mark && Cr.measure ? Cr : {
        mark: dm,
        measure: dm
      },
      gm = 'FA "7.2.0"',
      Xm = function(rr) {
        Rm.mark("".concat(gm, " ").concat(rr, " ends")), Rm.measure("".concat(gm, " ").concat(rr), "".concat(gm, " ").concat(rr, " begins"), "".concat(gm, " ").concat(rr, " ends"))
      },
      nm = function(rr) {
        return Rm.mark("".concat(gm, " ").concat(rr, " begins")),
          function() {
            return Xm(rr)
          }
      },
      Sm = function() {};

    function Em(rr) {
      return "string" === typeof(rr.getAttribute ? rr.getAttribute(UW) : null)
    }

    function Bm(rr) {
      return Fr.createElementNS("http://www.w3.org/2000/svg", rr)
    }

    function Nm(rr) {
      return Fr.createElement(rr)
    }

    function Um(rr) {
      var Wr = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        or = void 0 === Wr ? "svg" === rr.tag ? Bm : Nm : Wr;
      if ("string" === typeof rr) return Fr.createTextNode(rr);
      var mr = or(rr.tag);
      return Object.keys(rr.attributes || []).forEach((function(Wr) {
        mr.setAttribute(Wr, rr.attributes[Wr])
      })), (rr.children || []).forEach((function(rr) {
        mr.appendChild(Um(rr, {
          ceFn: or
        }))
      })), mr
    }
    var zm = {
      replace: function(rr) {
        var Wr = rr[0];
        if (Wr.parentNode)
          if (rr[1].forEach((function(rr) {
              Wr.parentNode.insertBefore(Um(rr), Wr)
            })), null === Wr.getAttribute(UW) && JW.keepOriginalSource) {
            var or = Fr.createComment(function(rr) {
              var Wr = " ".concat(rr.outerHTML, " ");
              return "".concat(Wr, "Font Awesome fontawesome.com ")
            }(Wr));
            Wr.parentNode.replaceChild(or, Wr)
          } else Wr.remove()
      },
      nest: function(rr) {
        var Wr = rr[0],
          or = rr[1];
        if (~sW(Wr).indexOf(JW.replacementClass)) return zm.replace(rr);
        var mr = new RegExp("".concat(JW.cssPrefix, "-.*"));
        if (delete or[0].attributes.id, or[0].attributes.class) {
          var xr = or[0].attributes.class.split(" ").reduce((function(rr, Wr) {
            return Wr === JW.replacementClass || Wr.match(mr) ? rr.toSvg.push(Wr) : rr.toNode.push(Wr), rr
          }), {
            toNode: [],
            toSvg: []
          });
          or[0].attributes.class = xr.toSvg.join(" "), 0 === xr.toNode.length ? Wr.removeAttribute("class") : Wr.setAttribute("class", xr.toNode.join(" "))
        }
        var Vr = or.map((function(rr) {
          return go(rr)
        })).join("\n");
        Wr.setAttribute(UW, ""), Wr.innerHTML = Vr
      }
    };

    function Dm(rr) {
      rr()
    }

    function pm(rr, Wr) {
      var or = "function" === typeof Wr ? Wr : Sm;
      if (0 === rr.length) or();
      else {
        var mr = Dm;
        "async" === JW.mutateApproach && (mr = Qr.requestAnimationFrame || Dm), mr((function() {
          var Wr = !0 === JW.autoReplaceSvg ? zm.replace : zm[JW.autoReplaceSvg] || zm.replace,
            mr = nm("mutate");
          rr.map(Wr), mr(), or()
        }))
      }
    }
    var Km = !1;

    function Lm() {
      Km = !0
    }

    function lm() {
      Km = !1
    }
    var Qm = null;

    function Fm(rr) {
      if (ar && JW.observeMutations) {
        var Wr = rr.treeCallback,
          or = void 0 === Wr ? Sm : Wr,
          mr = rr.nodeCallback,
          xr = void 0 === mr ? Sm : mr,
          Vr = rr.pseudoElementsCallback,
          Zr = void 0 === Vr ? Sm : Vr,
          dr = rr.observeMutationsRoot,
          Rr = void 0 === dr ? Fr : dr;
        Qm = new ar((function(rr) {
          if (!Km) {
            var Wr = ho();
            YW(rr).forEach((function(rr) {
              if ("childList" === rr.type && rr.addedNodes.length > 0 && !Em(rr.addedNodes[0]) && (JW.searchPseudoElements && Zr(rr.target), or(rr.target)), "attributes" === rr.type && rr.target.parentNode && JW.searchPseudoElements && Zr([rr.target], !0), "attributes" === rr.type && Em(rr.target) && ~GW.indexOf(rr.attributeName))
                if ("class" === rr.attributeName && function(rr) {
                    var Wr = rr.getAttribute ? rr.getAttribute(DW) : null,
                      or = rr.getAttribute ? rr.getAttribute(pW) : null;
                    return Wr && or
                  }(rr.target)) {
                  var mr = to(sW(rr.target)),
                    Vr = mr.prefix,
                    dr = mr.iconName;
                  rr.target.setAttribute(DW, Vr || Wr), dr && rr.target.setAttribute(pW, dr)
                } else(Rr = rr.target) && Rr.classList && Rr.classList.contains && Rr.classList.contains(JW.replacementClass) && xr(rr.target);
              var Rr
            }))
          }
        })), Ar && Qm.observe(Rr, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function am(rr) {
      var Wr, or, mr = rr.getAttribute("data-prefix"),
        xr = rr.getAttribute("data-icon"),
        Vr = void 0 !== rr.innerText ? rr.innerText.trim() : "",
        Zr = to(sW(rr));
      return Zr.prefix || (Zr.prefix = ho()), mr && xr && (Zr.prefix = mr, Zr.iconName = xr), Zr.iconName && Zr.prefix || (Zr.prefix && Vr.length > 0 && (Zr.iconName = (Wr = Zr.prefix, or = rr.innerText, (Lo[Wr] || {})[or] || wo(Zr.prefix, So(rr.innerText)))), !Zr.iconName && JW.autoFetchSvg && rr.firstChild && rr.firstChild.nodeType === Node.TEXT_NODE && (Zr.iconName = rr.firstChild.data)), Zr
    }

    function Cm(rr) {
      var Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        or = am(rr),
        mr = or.iconName,
        xr = or.prefix,
        Vr = or.rest,
        Zr = function(rr) {
          return YW(rr.attributes).reduce((function(rr, Wr) {
            return "class" !== rr.name && "style" !== rr.name && (rr[Wr.name] = Wr.value), rr
          }), {})
        }(rr),
        dr = uo("parseNodeAttributes", {}, rr),
        gr = Wr.styleParser ? function(rr) {
          var Wr = rr.getAttribute("style"),
            or = [];
          return Wr && (or = Wr.split(";").reduce((function(rr, Wr) {
            var or = Wr.split(":"),
              mr = or[0],
              xr = or.slice(1);
            return mr && xr.length > 0 && (rr[mr] = xr.join(":").trim()), rr
          }), {})), or
        }(rr) : [];
      return Rr({
        iconName: mr,
        prefix: xr,
        transform: uW,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: Vr,
          styles: gr,
          attributes: Zr
        }
      }, dr)
    }
    var Am = xo.styles;

    function fm(rr) {
      var Wr = "nest" === JW.autoReplaceSvg ? Cm(rr, {
        styleParser: !1
      }) : Cm(rr);
      return ~Wr.extra.classes.indexOf(cW) ? Yo("generateLayersText", rr, Wr) : Yo("generateSvgReplacementMutation", rr, Wr)
    }

    function wm(rr) {
      var Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!Ar) return Promise.resolve();
      var or = Fr.documentElement.classList,
        mr = function(rr) {
          return or.add("".concat(KW, "-").concat(rr))
        },
        xr = function(rr) {
          return or.remove("".concat(KW, "-").concat(rr))
        },
        Vr = JW.autoFetchSvg ? [].concat(Xr(rW), Xr(XW)) : Or.concat(Object.keys(Am));
      Vr.includes("fa") || Vr.push("fa");
      var Zr = [".".concat(cW, ":not([").concat(UW, "])")].concat(Vr.map((function(rr) {
        return ".".concat(rr, ":not([").concat(UW, "])")
      }))).join(", ");
      if (0 === Zr.length) return Promise.resolve();
      var dr = [];
      try {
        dr = YW(rr.querySelectorAll(Zr))
      } catch (nr) {}
      if (!(dr.length > 0)) return Promise.resolve();
      mr("pending"), xr("complete");
      var Rr = nm("onTree"),
        gr = dr.reduce((function(rr, Wr) {
          try {
            var or = fm(Wr);
            or && rr.push(or)
          } catch (nr) {
            QW || "MissingIcon" === nr.name && console.error(nr)
          }
          return rr
        }), []);
      return new Promise((function(rr, or) {
        Promise.all(gr).then((function(or) {
          pm(or, (function() {
            mr("active"), mr("complete"), xr("pending"), "function" === typeof Wr && Wr(), Rr(), rr()
          }))
        })).catch((function(rr) {
          Rr(), or(rr)
        }))
      }))
    }

    function Om(rr) {
      var Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      fm(rr).then((function(rr) {
        rr && pm([rr], Wr)
      }))
    }
    var km = function(rr) {
        var Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          or = Wr.transform,
          mr = void 0 === or ? uW : or,
          xr = Wr.symbol,
          Vr = void 0 !== xr && xr,
          Zr = Wr.mask,
          dr = void 0 === Zr ? null : Zr,
          gr = Wr.maskId,
          Xr = void 0 === gr ? null : gr,
          nr = Wr.classes,
          Sr = void 0 === nr ? [] : nr,
          Er = Wr.attributes,
          Br = void 0 === Er ? {} : Er,
          Nr = Wr.styles,
          Ur = void 0 === Nr ? {} : Nr;
        if (rr) {
          var zr = rr.prefix,
            Dr = rr.iconName,
            pr = rr.icon;
          return rm(Rr({
            type: "icon"
          }, rr), (function() {
            return To("beforeDOMElementCreation", {
              iconDefinition: rr,
              params: Wr
            }), Wm({
              icons: {
                main: xm(pr),
                mask: dr ? xm(dr.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: zr,
              iconName: Dr,
              transform: Rr(Rr({}, uW), mr),
              symbol: Vr,
              maskId: Xr,
              extra: {
                attributes: Br,
                styles: Ur,
                classes: Sr
              }
            })
          }))
        }
      },
      hm = {
        mixout: function() {
          return {
            icon: (rr = km, function(Wr) {
              var or = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                mr = (Wr || {}).icon ? Wr : so(Wr || {}),
                xr = or.mask;
              return xr && (xr = (xr || {}).icon ? xr : so(xr || {})), rr(mr, Rr(Rr({}, or), {}, {
                mask: xr
              }))
            })
          };
          var rr
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(rr) {
              return rr.treeCallback = wm, rr.nodeCallback = Om, rr
            }
          }
        },
        provides: function(rr) {
          rr.i2svg = function(rr) {
            var Wr = rr.node,
              or = void 0 === Wr ? Fr : Wr,
              mr = rr.callback;
            return wm(or, void 0 === mr ? function() {} : mr)
          }, rr.generateSvgReplacementMutation = function(rr, Wr) {
            var or = Wr.iconName,
              mr = Wr.prefix,
              xr = Wr.transform,
              Vr = Wr.symbol,
              Zr = Wr.mask,
              dr = Wr.maskId,
              Rr = Wr.extra;
            return new Promise((function(Wr, Xr) {
              Promise.all([Zm(or, mr), Zr.iconName ? Zm(Zr.iconName, Zr.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(Zr) {
                var Xr = gr(Zr, 2),
                  nr = Xr[0],
                  Sr = Xr[1];
                Wr([rr, Wm({
                  icons: {
                    main: nr,
                    mask: Sr
                  },
                  prefix: mr,
                  iconName: or,
                  transform: xr,
                  symbol: Vr,
                  maskId: dr,
                  extra: Rr,
                  watchable: !0
                })])
              })).catch(Xr)
            }))
          }, rr.generateAbstractIcon = function(rr) {
            var Wr, or = rr.children,
              mr = rr.attributes,
              xr = rr.main,
              Vr = rr.transform,
              Zr = iW(rr.styles);
            return Zr.length > 0 && (mr.style = Zr), PW(Vr) && (Wr = Yo("generateAbstractTransformGrouping", {
              main: xr,
              transform: Vr,
              containerWidth: xr.width,
              iconWidth: xr.width
            })), or.push(Wr || xr.icon), {
              children: or,
              attributes: mr
            }
          }
        }
      },
      cm = {
        mixout: function() {
          return {
            layer: function(rr) {
              var Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                or = Wr.classes,
                mr = void 0 === or ? [] : or;
              return rm({
                type: "layer"
              }, (function() {
                To("beforeDOMElementCreation", {
                  assembler: rr,
                  params: Wr
                });
                var or = [];
                return rr((function(rr) {
                  Array.isArray(rr) ? rr.map((function(rr) {
                    or = or.concat(rr.abstract)
                  })) : or = or.concat(rr.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(JW.cssPrefix, "-layers")].concat(Xr(mr)).join(" ")
                  },
                  children: or
                }]
              }))
            }
          }
        }
      },
      bm = {
        mixout: function() {
          return {
            counter: function(rr) {
              var Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                or = Wr.title,
                mr = void 0 === or ? null : or,
                xr = Wr.classes,
                Vr = void 0 === xr ? [] : xr,
                Zr = Wr.attributes,
                dr = void 0 === Zr ? {} : Zr,
                gr = Wr.styles,
                nr = void 0 === gr ? {} : gr;
              return rm({
                type: "counter",
                content: rr
              }, (function() {
                return To("beforeDOMElementCreation", {
                    content: rr,
                    params: Wr
                  }),
                  function(rr) {
                    var Wr = rr.content,
                      or = rr.extra,
                      mr = Rr(Rr({}, or.attributes), {}, {
                        class: or.classes.join(" ")
                      }),
                      xr = iW(or.styles);
                    xr.length > 0 && (mr.style = xr);
                    var Vr = [];
                    return Vr.push({
                      tag: "span",
                      attributes: mr,
                      children: [Wr]
                    }), Vr
                  }({
                    content: rr.toString(),
                    title: mr,
                    extra: {
                      attributes: dr,
                      styles: nr,
                      classes: ["".concat(JW.cssPrefix, "-layers-counter")].concat(Xr(Vr))
                    }
                  })
              }))
            }
          }
        }
      },
      Gm = {
        mixout: function() {
          return {
            text: function(rr) {
              var Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                or = Wr.transform,
                mr = void 0 === or ? uW : or,
                xr = Wr.classes,
                Vr = void 0 === xr ? [] : xr,
                Zr = Wr.attributes,
                dr = void 0 === Zr ? {} : Zr,
                gr = Wr.styles,
                nr = void 0 === gr ? {} : gr;
              return rm({
                type: "text",
                content: rr
              }, (function() {
                return To("beforeDOMElementCreation", {
                  content: rr,
                  params: Wr
                }), om({
                  content: rr,
                  transform: Rr(Rr({}, uW), mr),
                  extra: {
                    attributes: dr,
                    styles: nr,
                    classes: ["".concat(JW.cssPrefix, "-layers-text")].concat(Xr(Vr))
                  }
                })
              }))
            }
          }
        },
        provides: function(rr) {
          rr.generateLayersText = function(rr, Wr) {
            var or = Wr.transform,
              mr = Wr.extra,
              xr = null,
              Vr = null;
            if (fr) {
              var Zr = parseInt(getComputedStyle(rr).fontSize, 10),
                dr = rr.getBoundingClientRect();
              xr = dr.width / Zr, Vr = dr.height / Zr
            }
            return Promise.resolve([rr, om({
              content: rr.innerHTML,
              width: xr,
              height: Vr,
              transform: or,
              extra: mr,
              watchable: !0
            })])
          }
        }
      },
      tm = new RegExp('"', "ug"),
      em = [1105920, 1112319],
      Im = Rr(Rr(Rr(Rr({}, {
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
      Mm = Object.keys(Im).reduce((function(rr, Wr) {
        return rr[Wr.toLowerCase()] = Im[Wr], rr
      }), {}),
      Jm = Object.keys(Mm).reduce((function(rr, Wr) {
        var or = Mm[Wr];
        return rr[Wr] = or[900] || Xr(Object.entries(or))[0][1], rr
      }), {});

    function qm(rr, Wr) {
      var or = "".concat("data-fa-pseudo-element-pending").concat(Wr.replace(":", "-"));
      return new Promise((function(mr, xr) {
        if (null !== rr.getAttribute(or)) return mr();
        var Vr = YW(rr.children).filter((function(rr) {
            return rr.getAttribute(zW) === Wr
          }))[0],
          Zr = Qr.getComputedStyle(rr, Wr),
          dr = Zr.getPropertyValue("font-family"),
          gr = dr.match(bW),
          nr = Zr.getPropertyValue("font-weight"),
          Sr = Zr.getPropertyValue("content");
        if (Vr && !gr) return rr.removeChild(Vr), mr();
        if (gr && "none" !== Sr && "" !== Sr) {
          var Er = Zr.getPropertyValue("content"),
            Br = function(rr, Wr) {
              var or = rr.replace(/^['"]|['"]$/g, "").toLowerCase(),
                mr = parseInt(Wr),
                xr = isNaN(mr) ? "normal" : mr;
              return (Mm[or] || {})[xr] || Jm[or]
            }(dr, nr),
            Nr = function(rr) {
              return So(Xr(rr.replace(tm, ""))[0] || "")
            }(Er),
            Ur = gr[0].startsWith("FontAwesome"),
            zr = function(rr) {
              var Wr = rr.getPropertyValue("font-feature-settings").includes("ss01"),
                or = rr.getPropertyValue("content").replace(tm, ""),
                mr = or.codePointAt(0),
                xr = mr >= em[0] && mr <= em[1],
                Vr = 2 === or.length && or[0] === or[1];
              return xr || Vr || Wr
            }(Zr),
            Dr = wo(Br, Nr),
            pr = Dr;
          if (Ur) {
            var Kr = function(rr) {
              var Wr = Fo[rr],
                or = wo("fas", rr);
              return Wr || (or ? {
                prefix: "fas",
                iconName: or
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(Nr);
            Kr.iconName && Kr.prefix && (Dr = Kr.iconName, Br = Kr.prefix)
          }
          if (!Dr || zr || Vr && Vr.getAttribute(DW) === Br && Vr.getAttribute(pW) === pr) mr();
          else {
            rr.setAttribute(or, pr), Vr && rr.removeChild(Vr);
            var Lr = {
                iconName: null,
                prefix: null,
                transform: uW,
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
              lr = Lr.extra;
            lr.attributes[zW] = Wr, Zm(Dr, Br).then((function(xr) {
              var Vr = Wm(Rr(Rr({}, Lr), {}, {
                  icons: {
                    main: xr,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: Br,
                  iconName: pr,
                  extra: lr,
                  watchable: !0
                })),
                Zr = Fr.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === Wr ? rr.insertBefore(Zr, rr.firstChild) : rr.appendChild(Zr), Zr.outerHTML = Vr.map((function(rr) {
                return go(rr)
              })).join("\n"), rr.removeAttribute(or), mr()
            })).catch(xr)
          }
        } else mr()
      }))
    }

    function Hm(rr) {
      return Promise.all([qm(rr, "::before"), qm(rr, "::after")])
    }

    function um(rr) {
      return rr.parentNode !== document.head && !~LW.indexOf(rr.tagName.toUpperCase()) && !rr.getAttribute(zW) && (!rr.parentNode || "svg" !== rr.parentNode.tagName)
    }
    var Tm = function(rr) {
        return !!rr && lW.some((function(Wr) {
          return rr.includes(Wr)
        }))
      },
      Ym = function(rr) {
        if (!rr) return [];
        var Wr = new Set,
          or = rr.split(/,(?![^()]*\))/).map((function(rr) {
            return rr.trim()
          }));
        or = or.flatMap((function(rr) {
          return rr.includes("(") ? rr : rr.split(",").map((function(rr) {
            return rr.trim()
          }))
        }));
        var mr, xr = Vr(or);
        try {
          for (xr.s(); !(mr = xr.n()).done;) {
            var Zr = mr.value;
            if (Tm(Zr)) {
              var dr = lW.reduce((function(rr, Wr) {
                return rr.replace(Wr, "")
              }), Zr);
              "" !== dr && "*" !== dr && Wr.add(dr)
            }
          }
        } catch (Rr) {
          xr.e(Rr)
        } finally {
          xr.f()
        }
        return Wr
      };

    function sm(rr) {
      if (Ar) {
        var Wr;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) Wr = rr;
        else if (JW.searchPseudoElementsFullScan) Wr = rr.querySelectorAll("*");
        else {
          var or, mr = new Set,
            xr = Vr(document.styleSheets);
          try {
            for (xr.s(); !(or = xr.n()).done;) {
              var Zr = or.value;
              try {
                var dr, Rr = Vr(Zr.cssRules);
                try {
                  for (Rr.s(); !(dr = Rr.n()).done;) {
                    var gr, Xr = dr.value,
                      nr = Vr(Ym(Xr.selectorText));
                    try {
                      for (nr.s(); !(gr = nr.n()).done;) {
                        var Sr = gr.value;
                        mr.add(Sr)
                      }
                    } catch (Br) {
                      nr.e(Br)
                    } finally {
                      nr.f()
                    }
                  }
                } catch (Br) {
                  Rr.e(Br)
                } finally {
                  Rr.f()
                }
              } catch (Nr) {
                JW.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(Zr.href, " (").concat(Nr.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (Br) {
            xr.e(Br)
          } finally {
            xr.f()
          }
          if (!mr.size) return;
          var Er = Array.from(mr).join(", ");
          try {
            Wr = rr.querySelectorAll(Er)
          } catch (Ur) {}
        }
        return new Promise((function(rr, or) {
          var mr = YW(Wr).filter(um).map(Hm),
            xr = nm("searchPseudoElements");
          Lm(), Promise.all(mr).then((function() {
            xr(), lm(), rr()
          })).catch((function() {
            xr(), lm(), or()
          }))
        }))
      }
    }
    var ym = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(rr) {
              return rr.pseudoElementsCallback = sm, rr
            }
          }
        },
        provides: function(rr) {
          rr.pseudoElements2svg = function(rr) {
            var Wr = rr.node,
              or = void 0 === Wr ? Fr : Wr;
            JW.searchPseudoElements && sm(or)
          }
        }
      },
      im = !1,
      Pm = function(rr) {
        return rr.toLowerCase().split(" ").reduce((function(rr, Wr) {
          var or = Wr.toLowerCase().split("-"),
            mr = or[0],
            xr = or.slice(1).join("-");
          if (mr && "h" === xr) return rr.flipX = !0, rr;
          if (mr && "v" === xr) return rr.flipY = !0, rr;
          if (xr = parseFloat(xr), isNaN(xr)) return rr;
          switch (mr) {
            case "grow":
              rr.size = rr.size + xr;
              break;
            case "shrink":
              rr.size = rr.size - xr;
              break;
            case "left":
              rr.x = rr.x - xr;
              break;
            case "right":
              rr.x = rr.x + xr;
              break;
            case "up":
              rr.y = rr.y - xr;
              break;
            case "down":
              rr.y = rr.y + xr;
              break;
            case "rotate":
              rr.rotate = rr.rotate + xr
          }
          return rr
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      jm = {
        mixout: function() {
          return {
            parse: {
              transform: function(rr) {
                return Pm(rr)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(rr, Wr) {
              var or = Wr.getAttribute("data-fa-transform");
              return or && (rr.transform = Pm(or)), rr
            }
          }
        },
        provides: function(rr) {
          rr.generateAbstractTransformGrouping = function(rr) {
            var Wr = rr.main,
              or = rr.transform,
              mr = rr.containerWidth,
              xr = rr.iconWidth,
              Vr = {
                transform: "translate(".concat(mr / 2, " 256)")
              },
              Zr = "translate(".concat(32 * or.x, ", ").concat(32 * or.y, ") "),
              dr = "scale(".concat(or.size / 16 * (or.flipX ? -1 : 1), ", ").concat(or.size / 16 * (or.flipY ? -1 : 1), ") "),
              gr = "rotate(".concat(or.rotate, " 0 0)"),
              Xr = {
                outer: Vr,
                inner: {
                  transform: "".concat(Zr, " ").concat(dr, " ").concat(gr)
                },
                path: {
                  transform: "translate(".concat(xr / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: Rr({}, Xr.outer),
              children: [{
                tag: "g",
                attributes: Rr({}, Xr.inner),
                children: [{
                  tag: Wr.icon.tag,
                  children: Wr.icon.children,
                  attributes: Rr(Rr({}, Wr.icon.attributes), Xr.path)
                }]
              }]
            }
          }
        }
      },
      rx = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function Wx(rr) {
      var Wr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return rr.attributes && (rr.attributes.fill || Wr) && (rr.attributes.fill = "black"), rr
    }
    var ox = {
        hooks: function() {
          return {
            parseNodeAttributes: function(rr, Wr) {
              var or = Wr.getAttribute("data-fa-mask"),
                mr = or ? to(or.split(" ").map((function(rr) {
                  return rr.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return mr.prefix || (mr.prefix = ho()), rr.mask = mr, rr.maskId = Wr.getAttribute("data-fa-mask-id"), rr
            }
          }
        },
        provides: function(rr) {
          rr.generateAbstractMask = function(rr) {
            var Wr, or = rr.children,
              mr = rr.attributes,
              xr = rr.main,
              Vr = rr.mask,
              Zr = rr.maskId,
              dr = rr.transform,
              gr = xr.width,
              Xr = xr.icon,
              nr = Vr.width,
              Sr = Vr.icon,
              Er = function(rr) {
                var Wr = rr.transform,
                  or = rr.containerWidth,
                  mr = rr.iconWidth,
                  xr = {
                    transform: "translate(".concat(or / 2, " 256)")
                  },
                  Vr = "translate(".concat(32 * Wr.x, ", ").concat(32 * Wr.y, ") "),
                  Zr = "scale(".concat(Wr.size / 16 * (Wr.flipX ? -1 : 1), ", ").concat(Wr.size / 16 * (Wr.flipY ? -1 : 1), ") "),
                  dr = "rotate(".concat(Wr.rotate, " 0 0)");
                return {
                  outer: xr,
                  inner: {
                    transform: "".concat(Vr, " ").concat(Zr, " ").concat(dr)
                  },
                  path: {
                    transform: "translate(".concat(mr / 2 * -1, " -256)")
                  }
                }
              }({
                transform: dr,
                containerWidth: nr,
                iconWidth: gr
              }),
              Br = {
                tag: "rect",
                attributes: Rr(Rr({}, rx), {}, {
                  fill: "white"
                })
              },
              Nr = Xr.children ? {
                children: Xr.children.map(Wx)
              } : {},
              Ur = {
                tag: "g",
                attributes: Rr({}, Er.inner),
                children: [Wx(Rr({
                  tag: Xr.tag,
                  attributes: Rr(Rr({}, Xr.attributes), Er.path)
                }, Nr))]
              },
              zr = {
                tag: "g",
                attributes: Rr({}, Er.outer),
                children: [Ur]
              },
              Dr = "mask-".concat(Zr || TW()),
              pr = "clip-".concat(Zr || TW()),
              Kr = {
                tag: "mask",
                attributes: Rr(Rr({}, rx), {}, {
                  id: Dr,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [Br, zr]
              },
              Lr = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: pr
                  },
                  children: (Wr = Sr, "g" === Wr.tag ? Wr.children : [Wr])
                }, Kr]
              };
            return or.push(Lr, {
              tag: "rect",
              attributes: Rr({
                fill: "currentColor",
                "clip-path": "url(#".concat(pr, ")"),
                mask: "url(#".concat(Dr, ")")
              }, rx)
            }), {
              children: or,
              attributes: mr
            }
          }
        }
      },
      mx = {
        provides: function(rr) {
          var Wr = !1;
          Qr.matchMedia && (Wr = Qr.matchMedia("(prefers-reduced-motion: reduce)").matches), rr.missingIconAbstract = function() {
            var rr = [],
              or = {
                fill: "currentColor"
              },
              mr = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            rr.push({
              tag: "path",
              attributes: Rr(Rr({}, or), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var xr = Rr(Rr({}, mr), {}, {
                attributeName: "opacity"
              }),
              Vr = {
                tag: "circle",
                attributes: Rr(Rr({}, or), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return Wr || Vr.children.push({
              tag: "animate",
              attributes: Rr(Rr({}, mr), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: Rr(Rr({}, xr), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), rr.push(Vr), rr.push({
              tag: "path",
              attributes: Rr(Rr({}, or), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: Wr ? [] : [{
                tag: "animate",
                attributes: Rr(Rr({}, xr), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), Wr || rr.push({
              tag: "path",
              attributes: Rr(Rr({}, or), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: Rr(Rr({}, xr), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: rr
            }
          }
        }
      };
    ! function(rr, Wr) {
      var or = Wr.mixoutsTo;
      Mo = rr, Jo = {}, Object.keys(qo).forEach((function(rr) {
        -1 === Ho.indexOf(rr) && delete qo[rr]
      })), Mo.forEach((function(rr) {
        var Wr = rr.mixout ? rr.mixout() : {};
        if (Object.keys(Wr).forEach((function(rr) {
            "function" === typeof Wr[rr] && (or[rr] = Wr[rr]), "object" === Sr(Wr[rr]) && Object.keys(Wr[rr]).forEach((function(mr) {
              or[rr] || (or[rr] = {}), or[rr][mr] = Wr[rr][mr]
            }))
          })), rr.hooks) {
          var mr = rr.hooks();
          Object.keys(mr).forEach((function(rr) {
            Jo[rr] || (Jo[rr] = []), Jo[rr].push(mr[rr])
          }))
        }
        rr.provides && rr.provides(qo)
      }))
    }([oo, hm, cm, bm, Gm, ym, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              Lm(), im = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            Fm(uo("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            Qm && Qm.disconnect()
          },
          watch: function(rr) {
            var Wr = rr.observeMutationsRoot;
            im ? lm() : Fm(uo("mutationObserverCallbacks", {
              observeMutationsRoot: Wr
            }))
          }
        }
      }
    }, jm, ox, mx, {
      hooks: function() {
        return {
          parseNodeAttributes: function(rr, Wr) {
            var or = Wr.getAttribute("data-fa-symbol"),
              mr = null !== or && ("" === or || or);
            return rr.symbol = mr, rr
          }
        }
      }
    }], {
      mixoutsTo: Po
    });
    var xx = Po.noAuto,
      Vx = Po.config,
      Zx = Po.library,
      dx = Po.dom,
      Rx = Po.parse,
      gx = Po.findIconDefinition,
      Xx = Po.toHtml,
      nx = Po.icon,
      Sx = Po.layer,
      Ex = Po.text,
      Bx = Po.counter
  },
  9012: rr => {
    rr.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);