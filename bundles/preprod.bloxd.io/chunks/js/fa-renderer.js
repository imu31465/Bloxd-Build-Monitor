/*! For license information please see gn1nl.fa-renderer.464a2510.chunk.js.LICENSE.txt */
export const id = 42;
export const ids = [42];
export const modules = {
  8424: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      FontAwesomeIcon: () => PU
    });
    var tU = FU(8417),
      aU = FU(6586),
      gU = FU.n(aU),
      pU = FU(55);

    function nU(UU, uU) {
      (null == uU || uU > UU.length) && (uU = UU.length);
      for (var FU = 0, tU = Array(uU); FU < uU; FU++) tU[FU] = UU[FU];
      return tU
    }

    function NU(UU, uU, FU) {
      return (uU = function(UU) {
        var uU = function(UU, uU) {
          if ("object" != typeof UU || !UU) return UU;
          var FU = UU[Symbol.toPrimitive];
          if (void 0 !== FU) {
            var tU = FU.call(UU, uU || "default");
            if ("object" != typeof tU) return tU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === uU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == typeof uU ? uU : uU + ""
      }(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function dU(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function AU(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? dU(Object(FU), !0).forEach((function(uU) {
          NU(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : dU(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function oU(UU, uU) {
      return function(UU) {
        if (Array.isArray(UU)) return UU
      }(UU) || function(UU, uU) {
        var FU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
        if (null != FU) {
          var tU, aU, gU, pU, nU = [],
            NU = !0,
            dU = !1;
          try {
            if (gU = (FU = FU.call(UU)).next, 0 === uU) {
              if (Object(FU) !== FU) return;
              NU = !1
            } else
              for (; !(NU = (tU = gU.call(FU)).done) && (nU.push(tU.value), nU.length !== uU); NU = !0);
          } catch (UU) {
            dU = !0, aU = UU
          } finally {
            try {
              if (!NU && null != FU.return && (pU = FU.return(), Object(pU) !== pU)) return
            } finally {
              if (dU) throw aU
            }
          }
          return nU
        }
      }(UU, uU) || xU(UU, uU) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function WU(UU) {
      return function(UU) {
        if (Array.isArray(UU)) return nU(UU)
      }(UU) || function(UU) {
        if ("undefined" != typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
      }(UU) || xU(UU) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function KU(UU) {
      return KU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, KU(UU)
    }

    function xU(UU, uU) {
      if (UU) {
        if ("string" == typeof UU) return nU(UU, uU);
        var FU = {}.toString.call(UU).slice(8, -1);
        return "Object" === FU && UU.constructor && (FU = UU.constructor.name), "Map" === FU || "Set" === FU ? Array.from(UU) : "Arguments" === FU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FU) ? nU(UU, uU) : void 0
      }
    }
    var LU;
    try {
      var eU = FU(8430);
      LU = eU.version
    } catch (EU) {
      LU = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function bU(UU) {
      var uU = UU.beat,
        FU = UU.fade,
        tU = UU.beatFade,
        aU = UU.bounce,
        gU = UU.shake,
        pU = UU.flash,
        nU = UU.spin,
        dU = UU.spinPulse,
        AU = UU.spinReverse,
        WU = UU.pulse,
        KU = UU.fixedWidth,
        xU = UU.inverse,
        eU = UU.border,
        bU = UU.listItem,
        qU = UU.flip,
        CU = UU.size,
        vU = UU.rotation,
        iU = UU.pull,
        sU = UU.swapOpacity,
        GU = UU.rotateBy,
        PU = UU.widthAuto,
        hU = function(UU, uU) {
          for (var FU = oU(UU.split("-"), 2), tU = FU[0], aU = FU[1], gU = oU(uU.split("-"), 2), pU = gU[0], nU = gU[1], NU = tU.split("."), dU = pU.split("."), AU = 0; AU < Math.max(NU.length, dU.length); AU++) {
            var WU = NU[AU] || "0",
              KU = dU[AU] || "0",
              xU = parseInt(WU, 10),
              LU = parseInt(KU, 10);
            if (xU !== LU) return xU > LU
          }
          for (var eU = 0; eU < Math.max(NU.length, dU.length); eU++) {
            var bU = NU[eU] || "0",
              qU = dU[eU] || "0";
            if (bU !== qU && bU.length !== qU.length) return bU.length < qU.length
          }
          return !(aU && !nU)
        }(LU, "7.0.0"),
        EU = NU(NU(NU(NU(NU(NU({
          "fa-beat": uU,
          "fa-fade": FU,
          "fa-beat-fade": tU,
          "fa-bounce": aU,
          "fa-shake": gU,
          "fa-flash": pU,
          "fa-spin": nU,
          "fa-spin-reverse": AU,
          "fa-spin-pulse": dU,
          "fa-pulse": WU,
          "fa-fw": KU,
          "fa-inverse": xU,
          "fa-border": eU,
          "fa-li": bU,
          "fa-flip": !0 === qU,
          "fa-flip-horizontal": "horizontal" === qU || "both" === qU,
          "fa-flip-vertical": "vertical" === qU || "both" === qU
        }, "fa-".concat(CU), "undefined" !== typeof CU && null !== CU), "fa-rotate-".concat(vU), "undefined" !== typeof vU && null !== vU && 0 !== vU), "fa-pull-".concat(iU), "undefined" !== typeof iU && null !== iU), "fa-swap-opacity", sU), "fa-rotate-by", hU && GU), "fa-width-auto", hU && PU);
      return Object.keys(EU).map((function(UU) {
        return EU[UU] ? UU : null
      })).filter((function(UU) {
        return UU
      }))
    }

    function qU(UU) {
      return uU = UU, (uU -= 0) === uU ? UU : (UU = UU.replace(/[\-_\s]+(.)?/g, (function(UU, uU) {
        return uU ? uU.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + UU.substr(1);
      var uU
    }
    var CU = ["style"];
    var vU = !1;
    try {
      vU = !0
    } catch (EU) {}

    function iU(UU) {
      return UU && "object" === KU(UU) && UU.prefix && UU.iconName && UU.icon ? UU : tU.parse.icon ? tU.parse.icon(UU) : null === UU ? null : UU && "object" === KU(UU) && UU.prefix && UU.iconName ? UU : Array.isArray(UU) && 2 === UU.length ? {
        prefix: UU[0],
        iconName: UU[1]
      } : "string" === typeof UU ? {
        prefix: "fas",
        iconName: UU
      } : void 0
    }

    function sU(UU, uU) {
      return Array.isArray(uU) && uU.length > 0 || !Array.isArray(uU) && uU ? NU({}, UU, uU) : {}
    }
    var GU = {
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
      PU = pU.forwardRef((function(UU, uU) {
        var FU = AU(AU({}, GU), UU),
          aU = FU.icon,
          gU = FU.mask,
          pU = FU.symbol,
          nU = FU.className,
          NU = FU.title,
          dU = FU.titleId,
          oU = FU.maskId,
          KU = iU(aU),
          xU = sU("classes", [].concat(WU(bU(FU)), WU((nU || "").split(" ")))),
          LU = sU("transform", "string" === typeof FU.transform ? tU.parse.transform(FU.transform) : FU.transform),
          eU = sU("mask", iU(gU)),
          qU = (0, tU.icon)(KU, AU(AU(AU(AU({}, xU), LU), eU), {}, {
            symbol: pU,
            title: NU,
            titleId: dU,
            maskId: oU
          }));
        if (!qU) return function() {
          var UU;
          !vU && console && "function" === typeof console.error && (UU = console).error.apply(UU, arguments)
        }("Could not find icon", KU), null;
        var CU = qU.abstract,
          PU = {
            ref: uU
          };
        return Object.keys(FU).forEach((function(UU) {
          GU.hasOwnProperty(UU) || (PU[UU] = FU[UU])
        })), hU(CU[0], PU)
      }));
    PU.displayName = "FontAwesomeIcon", PU.propTypes = {
      beat: gU().bool,
      border: gU().bool,
      beatFade: gU().bool,
      bounce: gU().bool,
      className: gU().string,
      fade: gU().bool,
      flash: gU().bool,
      mask: gU().oneOfType([gU().object, gU().array, gU().string]),
      maskId: gU().string,
      fixedWidth: gU().bool,
      inverse: gU().bool,
      flip: gU().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: gU().oneOfType([gU().object, gU().array, gU().string]),
      listItem: gU().bool,
      pull: gU().oneOf(["right", "left"]),
      pulse: gU().bool,
      rotation: gU().oneOf([0, 90, 180, 270]),
      rotateBy: gU().bool,
      shake: gU().bool,
      size: gU().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: gU().bool,
      spinPulse: gU().bool,
      spinReverse: gU().bool,
      symbol: gU().oneOfType([gU().bool, gU().string]),
      title: gU().string,
      titleId: gU().string,
      transform: gU().oneOfType([gU().string, gU().object]),
      swapOpacity: gU().bool,
      widthAuto: gU().bool
    };
    var hU = function UU(uU, FU) {
      var tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof FU) return FU;
      var aU = (FU.children || []).map((function(FU) {
          return UU(uU, FU)
        })),
        gU = Object.keys(FU.attributes || {}).reduce((function(UU, uU) {
          var tU = FU.attributes[uU];
          switch (uU) {
            case "class":
              UU.attrs.className = tU, delete FU.attributes.class;
              break;
            case "style":
              UU.attrs.style = tU.split(";").map((function(UU) {
                return UU.trim()
              })).filter((function(UU) {
                return UU
              })).reduce((function(UU, uU) {
                var FU, tU = uU.indexOf(":"),
                  aU = qU(uU.slice(0, tU)),
                  gU = uU.slice(tU + 1).trim();
                return aU.startsWith("webkit") ? UU[(FU = aU, FU.charAt(0).toUpperCase() + FU.slice(1))] = gU : UU[aU] = gU, UU
              }), {});
              break;
            default:
              0 === uU.indexOf("aria-") || 0 === uU.indexOf("data-") ? UU.attrs[uU.toLowerCase()] = tU : UU.attrs[qU(uU)] = tU
          }
          return UU
        }), {
          attrs: {}
        }),
        pU = tU.style,
        nU = void 0 === pU ? {} : pU,
        NU = function(UU, uU) {
          if (null == UU) return {};
          var FU, tU, aU = function(UU, uU) {
            if (null == UU) return {};
            var FU = {};
            for (var tU in UU)
              if ({}.hasOwnProperty.call(UU, tU)) {
                if (-1 !== uU.indexOf(tU)) continue;
                FU[tU] = UU[tU]
              } return FU
          }(UU, uU);
          if (Object.getOwnPropertySymbols) {
            var gU = Object.getOwnPropertySymbols(UU);
            for (tU = 0; tU < gU.length; tU++) FU = gU[tU], -1 === uU.indexOf(FU) && {}.propertyIsEnumerable.call(UU, FU) && (aU[FU] = UU[FU])
          }
          return aU
        }(tU, CU);
      return gU.attrs.style = AU(AU({}, gU.attrs.style), nU), uU.apply(void 0, [FU.tag, AU(AU({}, gU.attrs), NU)].concat(WU(aU)))
    }.bind(null, pU.createElement)
  },
  6590: (UU, uU, FU) => {
    var tU = FU(6593);

    function aU() {}

    function gU() {}
    gU.resetWarningCache = aU, UU.exports = function() {
      function UU(UU, uU, FU, aU, gU, pU) {
        if (pU !== tU) {
          var nU = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw nU.name = "Invariant Violation", nU
        }
      }

      function uU() {
        return UU
      }
      UU.isRequired = UU;
      var FU = {
        array: UU,
        bigint: UU,
        bool: UU,
        func: UU,
        number: UU,
        object: UU,
        string: UU,
        symbol: UU,
        any: UU,
        arrayOf: uU,
        element: UU,
        elementType: UU,
        instanceOf: uU,
        node: UU,
        objectOf: uU,
        oneOf: uU,
        oneOfType: uU,
        shape: uU,
        exact: uU,
        checkPropTypes: gU,
        resetWarningCache: aU
      };
      return FU.PropTypes = FU, FU
    }
  },
  6586: (UU, uU, FU) => {
    UU.exports = FU(6590)()
  },
  6593: UU => {
    UU.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  8417: (UU, uU, FU) => {
    function tU(UU, uU) {
      (null == uU || uU > UU.length) && (uU = UU.length);
      for (var FU = 0, tU = Array(uU); FU < uU; FU++) tU[FU] = UU[FU];
      return tU
    }

    function aU(UU, uU) {
      for (var FU = 0; FU < uU.length; FU++) {
        var tU = uU[FU];
        tU.enumerable = tU.enumerable || !1, tU.configurable = !0, "value" in tU && (tU.writable = !0), Object.defineProperty(UU, oU(tU.key), tU)
      }
    }

    function gU(UU, uU) {
      var FU = "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
      if (!FU) {
        if (Array.isArray(UU) || (FU = KU(UU)) || uU && UU && "number" == typeof UU.length) {
          FU && (UU = FU);
          var tU = 0,
            aU = function() {};
          return {
            s: aU,
            n: function() {
              return tU >= UU.length ? {
                done: !0
              } : {
                done: !1,
                value: UU[tU++]
              }
            },
            e: function(UU) {
              throw UU
            },
            f: aU
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var gU, pU = !0,
        nU = !1;
      return {
        s: function() {
          FU = FU.call(UU)
        },
        n: function() {
          var UU = FU.next();
          return pU = UU.done, UU
        },
        e: function(UU) {
          nU = !0, gU = UU
        },
        f: function() {
          try {
            pU || null == FU.return || FU.return()
          } finally {
            if (nU) throw gU
          }
        }
      }
    }

    function pU(UU, uU, FU) {
      return (uU = oU(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function nU(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function NU(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? nU(Object(FU), !0).forEach((function(uU) {
          pU(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : nU(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function dU(UU, uU) {
      return function(UU) {
        if (Array.isArray(UU)) return UU
      }(UU) || function(UU, uU) {
        var FU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
        if (null != FU) {
          var tU, aU, gU, pU, nU = [],
            NU = !0,
            dU = !1;
          try {
            if (gU = (FU = FU.call(UU)).next, 0 === uU) {
              if (Object(FU) !== FU) return;
              NU = !1
            } else
              for (; !(NU = (tU = gU.call(FU)).done) && (nU.push(tU.value), nU.length !== uU); NU = !0);
          } catch (UU) {
            dU = !0, aU = UU
          } finally {
            try {
              if (!NU && null != FU.return && (pU = FU.return(), Object(pU) !== pU)) return
            } finally {
              if (dU) throw aU
            }
          }
          return nU
        }
      }(UU, uU) || KU(UU, uU) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function AU(UU) {
      return function(UU) {
        if (Array.isArray(UU)) return tU(UU)
      }(UU) || function(UU) {
        if ("undefined" != typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
      }(UU) || KU(UU) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function oU(UU) {
      var uU = function(UU, uU) {
        if ("object" != typeof UU || !UU) return UU;
        var FU = UU[Symbol.toPrimitive];
        if (void 0 !== FU) {
          var tU = FU.call(UU, uU || "default");
          if ("object" != typeof tU) return tU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === uU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == typeof uU ? uU : uU + ""
    }

    function WU(UU) {
      return WU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, WU(UU)
    }

    function KU(UU, uU) {
      if (UU) {
        if ("string" == typeof UU) return tU(UU, uU);
        var FU = {}.toString.call(UU).slice(8, -1);
        return "Object" === FU && UU.constructor && (FU = UU.constructor.name), "Map" === FU || "Set" === FU ? Array.from(UU) : "Arguments" === FU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FU) ? tU(UU, uU) : void 0
      }
    }
    FU.r(uU), FU.d(uU, {
      api: () => wF,
      config: () => ta,
      counter: () => Wa,
      dom: () => ga,
      findIconDefinition: () => na,
      icon: () => da,
      layer: () => Aa,
      library: () => aa,
      noAuto: () => Fa,
      parse: () => pa,
      text: () => oa,
      toHtml: () => Na
    });
    var xU = function() {},
      LU = {},
      eU = {},
      bU = null,
      qU = {
        mark: xU,
        measure: xU
      };
    try {
      "undefined" !== typeof window && (LU = window), "undefined" !== typeof document && (eU = document), "undefined" !== typeof MutationObserver && (bU = MutationObserver), "undefined" !== typeof performance && (qU = performance)
    } catch (fU) {}
    var CU, vU, iU = (LU.navigator || {}).userAgent,
      sU = void 0 === iU ? "" : iU,
      GU = LU,
      PU = eU,
      hU = bU,
      EU = qU,
      yU = (GU.document, !!PU.documentElement && !!PU.head && "function" === typeof PU.addEventListener && "function" === typeof PU.createElement),
      cU = ~sU.indexOf("MSIE") || ~sU.indexOf("Trident/"),
      zU = {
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
      JU = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      SU = "classic",
      ZU = "duotone",
      jU = "sharp",
      QU = "sharp-duotone",
      rU = "chisel",
      IU = "etch",
      kU = "graphite",
      BU = "jelly",
      MU = "jelly-duo",
      XU = "jelly-fill",
      RU = "notdog",
      fU = "notdog-duo",
      lU = "slab",
      OU = "slab-press",
      TU = "thumbprint",
      HU = "utility",
      mU = "utility-duo",
      wU = "utility-fill",
      YU = "whiteboard",
      VU = [SU, ZU, jU, QU, rU, IU, kU, BU, MU, XU, RU, fU, lU, OU, TU, HU, mU, wU, YU],
      DU = (pU(pU(pU(pU(pU(pU(pU(pU(pU(pU(CU = {}, SU, "Classic"), ZU, "Duotone"), jU, "Sharp"), QU, "Sharp Duotone"), rU, "Chisel"), IU, "Etch"), kU, "Graphite"), BU, "Jelly"), MU, "Jelly Duo"), XU, "Jelly Fill"), pU(pU(pU(pU(pU(pU(pU(pU(pU(CU, RU, "Notdog"), fU, "Notdog Duo"), lU, "Slab"), OU, "Slab Press"), TU, "Thumbprint"), HU, "Utility"), mU, "Utility Duo"), wU, "Utility Fill"), YU, "Whiteboard"), new Map([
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
      Uu = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      uu = {
        fak: "kit",
        "fa-kit": "kit"
      },
      Fu = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      tu = (pU(pU({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      au = {
        "kit-duotone": "fakd"
      },
      gu = "duotone-group",
      pu = "swap-opacity",
      nu = "primary",
      Nu = "secondary",
      du = (pU(pU(pU(pU(pU(pU(pU(pU(pU(pU(vU = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), pU(pU(pU(pU(pU(pU(pU(pU(pU(vU, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), pU(pU({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      Au = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      ou = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      Wu = ou.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      Ku = [].concat(AU(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", gu, pu, nu, Nu]).concat(ou.map((function(UU) {
        return "".concat(UU, "x")
      }))).concat(Wu.map((function(UU) {
        return "w-".concat(UU)
      }))),
      xu = "___FONT_AWESOME___",
      Lu = "svg-inline--fa",
      eu = "data-fa-i2svg",
      bu = "data-fa-pseudo-element",
      qu = "data-prefix",
      Cu = "data-icon",
      vu = "fontawesome-i2svg",
      iu = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      su = ["::before", "::after", ":before", ":after"],
      Gu = function() {
        try {
          return !0
        } catch (UU) {
          return !1
        }
      }();

    function Pu(UU) {
      return new Proxy(UU, {
        get: function(UU, uU) {
          return uU in UU ? UU[uU] : UU[SU]
        }
      })
    }
    var hu = NU({}, zU);
    hu[SU] = NU(NU(NU(NU({}, {
      "fa-duotone": "duotone"
    }), zU[SU]), uu), Fu);
    var Eu = Pu(hu),
      yu = NU({}, {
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
    yu[SU] = NU(NU(NU(NU({}, {
      duotone: "fad"
    }), yu[SU]), tu), au);
    var cu = Pu(yu),
      zu = NU({}, du);
    zu[SU] = NU(NU({}, zu[SU]), {
      fak: "fa-kit"
    });
    var Ju = Pu(zu),
      Su = NU({}, {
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
    Su[SU] = NU(NU({}, Su[SU]), {
      "fa-kit": "fak"
    });
    Pu(Su);
    var Zu = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      ju = "fa-layers-text",
      Qu = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      ru = (Pu(NU({}, {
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
      Iu = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      ku = [].concat(AU(["kit"]), AU(Ku)),
      Bu = GU.FontAwesomeConfig || {};
    if (PU && "function" === typeof PU.querySelector) {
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
      ].forEach((function(UU) {
        var uU = dU(UU, 2),
          FU = uU[0],
          tU = uU[1],
          aU = function(UU) {
            return "" === UU || "false" !== UU && ("true" === UU || UU)
          }(function(UU) {
            var uU = PU.querySelector("script[" + UU + "]");
            if (uU) return uU.getAttribute(UU)
          }(FU));
        void 0 !== aU && null !== aU && (Bu[tU] = aU)
      }))
    }
    var Mu = {
      styleDefault: "solid",
      familyDefault: SU,
      cssPrefix: "fa",
      replacementClass: Lu,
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
    Bu.familyPrefix && (Bu.cssPrefix = Bu.familyPrefix);
    var Xu = NU(NU({}, Mu), Bu);
    Xu.autoReplaceSvg || (Xu.observeMutations = !1);
    var Ru = {};
    Object.keys(Mu).forEach((function(UU) {
      Object.defineProperty(Ru, UU, {
        enumerable: !0,
        set: function(uU) {
          Xu[UU] = uU, fu.forEach((function(UU) {
            return UU(Ru)
          }))
        },
        get: function() {
          return Xu[UU]
        }
      })
    })), Object.defineProperty(Ru, "familyPrefix", {
      enumerable: !0,
      set: function(UU) {
        Xu.cssPrefix = UU, fu.forEach((function(UU) {
          return UU(Ru)
        }))
      },
      get: function() {
        return Xu.cssPrefix
      }
    }), GU.FontAwesomeConfig = Ru;
    var fu = [];
    var lu = 16,
      Ou = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function Tu() {
      for (var UU = 12, uU = ""; UU-- > 0;) uU += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return uU
    }

    function Hu(UU) {
      for (var uU = [], FU = (UU || []).length >>> 0; FU--;) uU[FU] = UU[FU];
      return uU
    }

    function mu(UU) {
      return UU.classList ? Hu(UU.classList) : (UU.getAttribute("class") || "").split(" ").filter((function(UU) {
        return UU
      }))
    }

    function wu(UU) {
      return "".concat(UU).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function Yu(UU) {
      return Object.keys(UU || {}).reduce((function(uU, FU) {
        return uU + "".concat(FU, ": ").concat(UU[FU].trim(), ";")
      }), "")
    }

    function Vu(UU) {
      return UU.size !== Ou.size || UU.x !== Ou.x || UU.y !== Ou.y || UU.rotate !== Ou.rotate || UU.flipX || UU.flipY
    }

    function Du() {
      var UU = "fa",
        uU = Lu,
        FU = Ru.cssPrefix,
        tU = Ru.replacementClass,
        aU = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (FU !== UU || tU !== uU) {
        var gU = new RegExp("\\.".concat(UU, "\\-"), "g"),
          pU = new RegExp("\\--".concat(UU, "\\-"), "g"),
          nU = new RegExp("\\.".concat(uU), "g");
        aU = aU.replace(gU, ".".concat(FU, "-")).replace(pU, "--".concat(FU, "-")).replace(nU, ".".concat(tU))
      }
      return aU
    }
    var UF = !1;

    function uF() {
      Ru.autoAddCss && !UF && (! function(UU) {
        if (UU && yU) {
          var uU = PU.createElement("style");
          uU.setAttribute("type", "text/css"), uU.innerHTML = UU;
          for (var FU = PU.head.childNodes, tU = null, aU = FU.length - 1; aU > -1; aU--) {
            var gU = FU[aU],
              pU = (gU.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(pU) > -1 && (tU = gU)
          }
          PU.head.insertBefore(uU, tU)
        }
      }(Du()), UF = !0)
    }
    var FF = {
        mixout: function() {
          return {
            dom: {
              css: Du,
              insertCss: uF
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              uF()
            },
            beforeI2svg: function() {
              uF()
            }
          }
        }
      },
      tF = GU || {};
    tF[xu] || (tF[xu] = {}), tF[xu].styles || (tF[xu].styles = {}), tF[xu].hooks || (tF[xu].hooks = {}), tF[xu].shims || (tF[xu].shims = []);
    var aF = tF[xu],
      gF = [],
      pF = function() {
        PU.removeEventListener("DOMContentLoaded", pF), nF = 1, gF.map((function(UU) {
          return UU()
        }))
      },
      nF = !1;

    function NF(UU) {
      var uU = UU.tag,
        FU = UU.attributes,
        tU = void 0 === FU ? {} : FU,
        aU = UU.children,
        gU = void 0 === aU ? [] : aU;
      return "string" === typeof UU ? wu(UU) : "<".concat(uU, " ").concat(function(UU) {
        return Object.keys(UU || {}).reduce((function(uU, FU) {
          return uU + "".concat(FU, '="').concat(wu(UU[FU]), '" ')
        }), "").trim()
      }(tU), ">").concat(gU.map(NF).join(""), "</").concat(uU, ">")
    }

    function dF(UU, uU, FU) {
      if (UU && UU[uU] && UU[uU][FU]) return {
        prefix: uU,
        iconName: FU,
        icon: UU[uU][FU]
      }
    }
    yU && ((nF = (PU.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(PU.readyState)) || PU.addEventListener("DOMContentLoaded", pF));
    var AF = function(UU, uU, FU, tU) {
      var aU, gU, pU, nU = Object.keys(UU),
        NU = nU.length,
        dU = void 0 !== tU ? function(UU, uU) {
          return function(FU, tU, aU, gU) {
            return UU.call(uU, FU, tU, aU, gU)
          }
        }(uU, tU) : uU;
      for (void 0 === FU ? (aU = 1, pU = UU[nU[0]]) : (aU = 0, pU = FU); aU < NU; aU++) pU = dU(pU, UU[gU = nU[aU]], gU, UU);
      return pU
    };

    function oF(UU) {
      return 1 !== AU(UU).length ? null : UU.codePointAt(0).toString(16)
    }

    function WF(UU) {
      return Object.keys(UU).reduce((function(uU, FU) {
        var tU = UU[FU];
        return !!tU.icon ? uU[tU.iconName] = tU.icon : uU[FU] = tU, uU
      }), {})
    }

    function KF(UU, uU) {
      var FU = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        tU = void 0 !== FU && FU,
        aU = WF(uU);
      "function" !== typeof aF.hooks.addPack || tU ? aF.styles[UU] = NU(NU({}, aF.styles[UU] || {}), aU) : aF.hooks.addPack(UU, WF(uU)), "fas" === UU && KF("fa", uU)
    }
    var xF = aF.styles,
      LF = aF.shims,
      eF = Object.keys(Ju),
      bF = eF.reduce((function(UU, uU) {
        return UU[uU] = Object.keys(Ju[uU]), UU
      }), {}),
      qF = null,
      CF = {},
      vF = {},
      iF = {},
      sF = {},
      GF = {};

    function PF(UU, uU) {
      var FU, tU = uU.split("-"),
        aU = tU[0],
        gU = tU.slice(1).join("-");
      return aU !== UU || "" === gU || (FU = gU, ~ku.indexOf(FU)) ? null : gU
    }
    var hF, EF = function() {
      var UU = function(UU) {
        return AF(xF, (function(uU, FU, tU) {
          return uU[tU] = AF(FU, UU, {}), uU
        }), {})
      };
      CF = UU((function(UU, uU, FU) {
        (uU[3] && (UU[uU[3]] = FU), uU[2]) && uU[2].filter((function(UU) {
          return "number" === typeof UU
        })).forEach((function(uU) {
          UU[uU.toString(16)] = FU
        }));
        return UU
      })), vF = UU((function(UU, uU, FU) {
        (UU[FU] = FU, uU[2]) && uU[2].filter((function(UU) {
          return "string" === typeof UU
        })).forEach((function(uU) {
          UU[uU] = FU
        }));
        return UU
      })), GF = UU((function(UU, uU, FU) {
        var tU = uU[2];
        return UU[FU] = FU, tU.forEach((function(uU) {
          UU[uU] = FU
        })), UU
      }));
      var uU = "far" in xF || Ru.autoFetchSvg,
        FU = AF(LF, (function(UU, FU) {
          var tU = FU[0],
            aU = FU[1],
            gU = FU[2];
          return "far" !== aU || uU || (aU = "fas"), "string" === typeof tU && (UU.names[tU] = {
            prefix: aU,
            iconName: gU
          }), "number" === typeof tU && (UU.unicodes[tU.toString(16)] = {
            prefix: aU,
            iconName: gU
          }), UU
        }), {
          names: {},
          unicodes: {}
        });
      iF = FU.names, sF = FU.unicodes, qF = SF(Ru.styleDefault, {
        family: Ru.familyDefault
      })
    };

    function yF(UU, uU) {
      return (CF[UU] || {})[uU]
    }

    function cF(UU, uU) {
      return (GF[UU] || {})[uU]
    }

    function zF(UU) {
      return iF[UU] || {
        prefix: null,
        iconName: null
      }
    }

    function JF() {
      return qF
    }
    hF = function(UU) {
      qF = SF(UU.styleDefault, {
        family: Ru.familyDefault
      })
    }, fu.push(hF), EF();

    function SF(UU) {
      var uU = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        FU = void 0 === uU ? SU : uU,
        tU = Eu[FU][UU];
      if (FU === ZU && !UU) return "fad";
      var aU = cu[FU][UU] || cu[FU][tU],
        gU = UU in aF.styles ? UU : null;
      return aU || gU || null
    }

    function ZF(UU) {
      return UU.sort().filter((function(UU, uU, FU) {
        return FU.indexOf(UU) === uU
      }))
    }
    var jF = Au.concat(Uu);

    function QF(UU) {
      var uU = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        FU = void 0 !== uU && uU,
        tU = null,
        aU = ZF(UU.filter((function(UU) {
          return jF.includes(UU)
        }))),
        gU = ZF(UU.filter((function(UU) {
          return !jF.includes(UU)
        }))),
        pU = dU(aU.filter((function(UU) {
          return tU = UU, !JU.includes(UU)
        })), 1)[0],
        nU = void 0 === pU ? null : pU,
        AU = function(UU) {
          var uU = SU,
            FU = eF.reduce((function(UU, uU) {
              return UU[uU] = "".concat(Ru.cssPrefix, "-").concat(uU), UU
            }), {});
          return VU.forEach((function(tU) {
            (UU.includes(FU[tU]) || UU.some((function(UU) {
              return bF[tU].includes(UU)
            }))) && (uU = tU)
          })), uU
        }(aU),
        oU = NU(NU({}, function(UU) {
          var uU = [],
            FU = null;
          return UU.forEach((function(UU) {
            var tU = PF(Ru.cssPrefix, UU);
            tU ? FU = tU : UU && uU.push(UU)
          })), {
            iconName: FU,
            rest: uU
          }
        }(gU)), {}, {
          prefix: SF(nU, {
            family: AU
          })
        });
      return NU(NU(NU({}, oU), function(UU) {
        var uU = UU.values,
          FU = UU.family,
          tU = UU.canonical,
          aU = UU.givenPrefix,
          gU = void 0 === aU ? "" : aU,
          pU = UU.styles,
          nU = void 0 === pU ? {} : pU,
          NU = UU.config,
          dU = void 0 === NU ? {} : NU,
          AU = FU === ZU,
          oU = uU.includes("fa-duotone") || uU.includes("fad"),
          WU = "duotone" === dU.familyDefault,
          KU = "fad" === tU.prefix || "fa-duotone" === tU.prefix;
        !AU && (oU || WU || KU) && (tU.prefix = "fad");
        (uU.includes("fa-brands") || uU.includes("fab")) && (tU.prefix = "fab");
        if (!tU.prefix && rF.includes(FU)) {
          if (Object.keys(nU).find((function(UU) {
              return IF.includes(UU)
            })) || dU.autoFetchSvg) {
            var xU = DU.get(FU).defaultShortPrefixId;
            tU.prefix = xU, tU.iconName = cF(tU.prefix, tU.iconName) || tU.iconName
          }
        }
        "fa" !== tU.prefix && "fa" !== gU || (tU.prefix = JF() || "fas");
        return tU
      }({
        values: UU,
        family: AU,
        styles: xF,
        config: Ru,
        canonical: oU,
        givenPrefix: tU
      })), function(UU, uU, FU) {
        var tU = FU.prefix,
          aU = FU.iconName;
        if (UU || !tU || !aU) return {
          prefix: tU,
          iconName: aU
        };
        var gU = "fa" === uU ? zF(aU) : {},
          pU = cF(tU, aU);
        aU = gU.iconName || pU || aU, "far" !== (tU = gU.prefix || tU) || xF.far || !xF.fas || Ru.autoFetchSvg || (tU = "fas");
        return {
          prefix: tU,
          iconName: aU
        }
      }(FU, tU, oU))
    }
    var rF = VU.filter((function(UU) {
        return UU !== SU || UU !== ZU
      })),
      IF = Object.keys(du).filter((function(UU) {
        return UU !== SU
      })).map((function(UU) {
        return Object.keys(du[UU])
      })).flat();
    var kF = function() {
        return function(UU, uU, FU) {
          return uU && aU(UU.prototype, uU), FU && aU(UU, FU), Object.defineProperty(UU, "prototype", {
            writable: !1
          }), UU
        }((function UU() {
          ! function(UU, uU) {
            if (!(UU instanceof uU)) throw new TypeError("Cannot call a class as a function")
          }(this, UU), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var UU = this, uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
            var aU = FU.reduce(this._pullDefinitions, {});
            Object.keys(aU).forEach((function(uU) {
              UU.definitions[uU] = NU(NU({}, UU.definitions[uU] || {}), aU[uU]), KF(uU, aU[uU]);
              var FU = Ju[SU][uU];
              FU && KF(FU, aU[uU]), EF()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(UU, uU) {
            var FU = uU.prefix && uU.iconName && uU.icon ? {
              0: uU
            } : uU;
            return Object.keys(FU).map((function(uU) {
              var tU = FU[uU],
                aU = tU.prefix,
                gU = tU.iconName,
                pU = tU.icon,
                nU = pU[2];
              UU[aU] || (UU[aU] = {}), nU.length > 0 && nU.forEach((function(uU) {
                "string" === typeof uU && (UU[aU][uU] = pU)
              })), UU[aU][gU] = pU
            })), UU
          }
        }])
      }(),
      BF = [],
      MF = {},
      XF = {},
      RF = Object.keys(XF);

    function fF(UU, uU) {
      for (var FU = arguments.length, tU = new Array(FU > 2 ? FU - 2 : 0), aU = 2; aU < FU; aU++) tU[aU - 2] = arguments[aU];
      return (MF[UU] || []).forEach((function(UU) {
        uU = UU.apply(null, [uU].concat(tU))
      })), uU
    }

    function lF(UU) {
      for (var uU = arguments.length, FU = new Array(uU > 1 ? uU - 1 : 0), tU = 1; tU < uU; tU++) FU[tU - 1] = arguments[tU];
      (MF[UU] || []).forEach((function(UU) {
        UU.apply(null, FU)
      }))
    }

    function OF() {
      var UU = arguments[0],
        uU = Array.prototype.slice.call(arguments, 1);
      return XF[UU] ? XF[UU].apply(null, uU) : void 0
    }

    function TF(UU) {
      "fa" === UU.prefix && (UU.prefix = "fas");
      var uU = UU.iconName,
        FU = UU.prefix || JF();
      if (uU) return uU = cF(FU, uU) || uU, dF(HF.definitions, FU, uU) || dF(aF.styles, FU, uU)
    }
    var HF = new kF,
      mF = {
        i2svg: function() {
          var UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return yU ? (lF("beforeI2svg", UU), OF("pseudoElements2svg", UU), OF("i2svg", UU)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var UU, uU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            FU = uU.autoReplaceSvgRoot;
          !1 === Ru.autoReplaceSvg && (Ru.autoReplaceSvg = !0), Ru.observeMutations = !0, UU = function() {
            YF({
              autoReplaceSvgRoot: FU
            }), lF("watch", uU)
          }, yU && (nF ? setTimeout(UU, 0) : gF.push(UU))
        }
      },
      wF = {
        noAuto: function() {
          Ru.autoReplaceSvg = !1, Ru.observeMutations = !1, lF("noAuto")
        },
        config: Ru,
        dom: mF,
        parse: {
          icon: function(UU) {
            if (null === UU) return null;
            if ("object" === WU(UU) && UU.prefix && UU.iconName) return {
              prefix: UU.prefix,
              iconName: cF(UU.prefix, UU.iconName) || UU.iconName
            };
            if (Array.isArray(UU) && 2 === UU.length) {
              var uU = 0 === UU[1].indexOf("fa-") ? UU[1].slice(3) : UU[1],
                FU = SF(UU[0]);
              return {
                prefix: FU,
                iconName: cF(FU, uU) || uU
              }
            }
            if ("string" === typeof UU && (UU.indexOf("".concat(Ru.cssPrefix, "-")) > -1 || UU.match(Zu))) {
              var tU = QF(UU.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: tU.prefix || JF(),
                iconName: cF(tU.prefix, tU.iconName) || tU.iconName
              }
            }
            if ("string" === typeof UU) {
              var aU = JF();
              return {
                prefix: aU,
                iconName: cF(aU, UU) || UU
              }
            }
          }
        },
        library: HF,
        findIconDefinition: TF,
        toHtml: NF
      },
      YF = function() {
        var UU = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          uU = void 0 === UU ? PU : UU;
        (Object.keys(aF.styles).length > 0 || Ru.autoFetchSvg) && yU && Ru.autoReplaceSvg && wF.dom.i2svg({
          node: uU
        })
      };

    function VF(UU, uU) {
      return Object.defineProperty(UU, "abstract", {
        get: uU
      }), Object.defineProperty(UU, "html", {
        get: function() {
          return UU.abstract.map((function(UU) {
            return NF(UU)
          }))
        }
      }), Object.defineProperty(UU, "node", {
        get: function() {
          if (yU) {
            var uU = PU.createElement("div");
            return uU.innerHTML = UU.html, uU.children
          }
        }
      }), UU
    }

    function DF(UU) {
      var uU = UU.icons,
        FU = uU.main,
        tU = uU.mask,
        aU = UU.prefix,
        gU = UU.iconName,
        pU = UU.transform,
        nU = UU.symbol,
        dU = UU.maskId,
        AU = UU.extra,
        oU = UU.watchable,
        WU = void 0 !== oU && oU,
        KU = tU.found ? tU : FU,
        xU = KU.width,
        LU = KU.height,
        eU = [Ru.replacementClass, gU ? "".concat(Ru.cssPrefix, "-").concat(gU) : ""].filter((function(UU) {
          return -1 === AU.classes.indexOf(UU)
        })).filter((function(UU) {
          return "" !== UU || !!UU
        })).concat(AU.classes).join(" "),
        bU = {
          children: [],
          attributes: NU(NU({}, AU.attributes), {}, {
            "data-prefix": aU,
            "data-icon": gU,
            class: eU,
            role: AU.attributes.role || "img",
            viewBox: "0 0 ".concat(xU, " ").concat(LU)
          })
        };
      (function(UU) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(uU) {
          return uU in UU
        }))
      })(AU.attributes) || AU.attributes["aria-hidden"] || (bU.attributes["aria-hidden"] = "true"), WU && (bU.attributes[eu] = "");
      var qU = NU(NU({}, bU), {}, {
          prefix: aU,
          iconName: gU,
          main: FU,
          mask: tU,
          maskId: dU,
          transform: pU,
          symbol: nU,
          styles: NU({}, AU.styles)
        }),
        CU = tU.found && FU.found ? OF("generateAbstractMask", qU) || {
          children: [],
          attributes: {}
        } : OF("generateAbstractIcon", qU) || {
          children: [],
          attributes: {}
        },
        vU = CU.children,
        iU = CU.attributes;
      return qU.children = vU, qU.attributes = iU, nU ? function(UU) {
        var uU = UU.prefix,
          FU = UU.iconName,
          tU = UU.children,
          aU = UU.attributes,
          gU = UU.symbol,
          pU = !0 === gU ? "".concat(uU, "-").concat(Ru.cssPrefix, "-").concat(FU) : gU;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: NU(NU({}, aU), {}, {
              id: pU
            }),
            children: tU
          }]
        }]
      }(qU) : function(UU) {
        var uU = UU.children,
          FU = UU.main,
          tU = UU.mask,
          aU = UU.attributes,
          gU = UU.styles,
          pU = UU.transform;
        if (Vu(pU) && FU.found && !tU.found) {
          var nU = {
            x: FU.width / FU.height / 2,
            y: .5
          };
          aU.style = Yu(NU(NU({}, gU), {}, {
            "transform-origin": "".concat(nU.x + pU.x / 16, "em ").concat(nU.y + pU.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: aU,
          children: uU
        }]
      }(qU)
    }

    function Ut(UU) {
      var uU = UU.content,
        FU = UU.width,
        tU = UU.height,
        aU = UU.transform,
        gU = UU.extra,
        pU = UU.watchable,
        nU = void 0 !== pU && pU,
        dU = NU(NU({}, gU.attributes), {}, {
          class: gU.classes.join(" ")
        });
      nU && (dU[eu] = "");
      var AU = NU({}, gU.styles);
      Vu(aU) && (AU.transform = function(UU) {
        var uU = UU.transform,
          FU = UU.width,
          tU = void 0 === FU ? 16 : FU,
          aU = UU.height,
          gU = void 0 === aU ? 16 : aU,
          pU = UU.startCentered,
          nU = void 0 !== pU && pU,
          NU = "";
        return NU += nU && cU ? "translate(".concat(uU.x / lu - tU / 2, "em, ").concat(uU.y / lu - gU / 2, "em) ") : nU ? "translate(calc(-50% + ".concat(uU.x / lu, "em), calc(-50% + ").concat(uU.y / lu, "em)) ") : "translate(".concat(uU.x / lu, "em, ").concat(uU.y / lu, "em) "), NU += "scale(".concat(uU.size / lu * (uU.flipX ? -1 : 1), ", ").concat(uU.size / lu * (uU.flipY ? -1 : 1), ") "), NU + "rotate(".concat(uU.rotate, "deg) ")
      }({
        transform: aU,
        startCentered: !0,
        width: FU,
        height: tU
      }), AU["-webkit-transform"] = AU.transform);
      var oU = Yu(AU);
      oU.length > 0 && (dU.style = oU);
      var WU = [];
      return WU.push({
        tag: "span",
        attributes: dU,
        children: [uU]
      }), WU
    }
    var ut = aF.styles;

    function Ft(UU) {
      var uU = UU[0],
        FU = UU[1],
        tU = dU(UU.slice(4), 1)[0];
      return {
        found: !0,
        width: uU,
        height: FU,
        icon: Array.isArray(tU) ? {
          tag: "g",
          attributes: {
            class: "".concat(Ru.cssPrefix, "-").concat(Iu.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(Ru.cssPrefix, "-").concat(Iu.SECONDARY),
              fill: "currentColor",
              d: tU[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(Ru.cssPrefix, "-").concat(Iu.PRIMARY),
              fill: "currentColor",
              d: tU[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: tU
          }
        }
      }
    }
    var tt = {
      found: !1,
      width: 512,
      height: 512
    };

    function gt(UU, uU) {
      var FU = uU;
      return "fa" === uU && null !== Ru.styleDefault && (uU = JF()), new Promise((function(tU, aU) {
        if ("fa" === FU) {
          var gU = zF(UU) || {};
          UU = gU.iconName || UU, uU = gU.prefix || uU
        }
        if (UU && uU && ut[uU] && ut[uU][UU]) return tU(Ft(ut[uU][UU]));
        ! function(UU, uU) {
          Gu || Ru.showMissingIcons || !UU || console.error('Icon with name "'.concat(UU, '" and prefix "').concat(uU, '" is missing.'))
        }(UU, uU), tU(NU(NU({}, tt), {}, {
          icon: Ru.showMissingIcons && UU && OF("missingIconAbstract") || {}
        }))
      }))
    }
    var pt = function() {},
      nt = Ru.measurePerformance && EU && EU.mark && EU.measure ? EU : {
        mark: pt,
        measure: pt
      },
      Nt = 'FA "7.2.0"',
      dt = function(UU) {
        nt.mark("".concat(Nt, " ").concat(UU, " ends")), nt.measure("".concat(Nt, " ").concat(UU), "".concat(Nt, " ").concat(UU, " begins"), "".concat(Nt, " ").concat(UU, " ends"))
      },
      At = function(UU) {
        return nt.mark("".concat(Nt, " ").concat(UU, " begins")),
          function() {
            return dt(UU)
          }
      },
      ot = function() {};

    function Wt(UU) {
      return "string" === typeof(UU.getAttribute ? UU.getAttribute(eu) : null)
    }

    function Kt(UU) {
      return PU.createElementNS("http://www.w3.org/2000/svg", UU)
    }

    function xt(UU) {
      return PU.createElement(UU)
    }

    function Lt(UU) {
      var uU = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        FU = void 0 === uU ? "svg" === UU.tag ? Kt : xt : uU;
      if ("string" === typeof UU) return PU.createTextNode(UU);
      var tU = FU(UU.tag);
      return Object.keys(UU.attributes || []).forEach((function(uU) {
        tU.setAttribute(uU, UU.attributes[uU])
      })), (UU.children || []).forEach((function(UU) {
        tU.appendChild(Lt(UU, {
          ceFn: FU
        }))
      })), tU
    }
    var et = {
      replace: function(UU) {
        var uU = UU[0];
        if (uU.parentNode)
          if (UU[1].forEach((function(UU) {
              uU.parentNode.insertBefore(Lt(UU), uU)
            })), null === uU.getAttribute(eu) && Ru.keepOriginalSource) {
            var FU = PU.createComment(function(UU) {
              var uU = " ".concat(UU.outerHTML, " ");
              return "".concat(uU, "Font Awesome fontawesome.com ")
            }(uU));
            uU.parentNode.replaceChild(FU, uU)
          } else uU.remove()
      },
      nest: function(UU) {
        var uU = UU[0],
          FU = UU[1];
        if (~mu(uU).indexOf(Ru.replacementClass)) return et.replace(UU);
        var tU = new RegExp("".concat(Ru.cssPrefix, "-.*"));
        if (delete FU[0].attributes.id, FU[0].attributes.class) {
          var aU = FU[0].attributes.class.split(" ").reduce((function(UU, uU) {
            return uU === Ru.replacementClass || uU.match(tU) ? UU.toSvg.push(uU) : UU.toNode.push(uU), UU
          }), {
            toNode: [],
            toSvg: []
          });
          FU[0].attributes.class = aU.toSvg.join(" "), 0 === aU.toNode.length ? uU.removeAttribute("class") : uU.setAttribute("class", aU.toNode.join(" "))
        }
        var gU = FU.map((function(UU) {
          return NF(UU)
        })).join("\n");
        uU.setAttribute(eu, ""), uU.innerHTML = gU
      }
    };

    function bt(UU) {
      UU()
    }

    function qt(UU, uU) {
      var FU = "function" === typeof uU ? uU : ot;
      if (0 === UU.length) FU();
      else {
        var tU = bt;
        "async" === Ru.mutateApproach && (tU = GU.requestAnimationFrame || bt), tU((function() {
          var uU = !0 === Ru.autoReplaceSvg ? et.replace : et[Ru.autoReplaceSvg] || et.replace,
            tU = At("mutate");
          UU.map(uU), tU(), FU()
        }))
      }
    }
    var Ct = !1;

    function vt() {
      Ct = !0
    }

    function it() {
      Ct = !1
    }
    var st = null;

    function Gt(UU) {
      if (hU && Ru.observeMutations) {
        var uU = UU.treeCallback,
          FU = void 0 === uU ? ot : uU,
          tU = UU.nodeCallback,
          aU = void 0 === tU ? ot : tU,
          gU = UU.pseudoElementsCallback,
          pU = void 0 === gU ? ot : gU,
          nU = UU.observeMutationsRoot,
          NU = void 0 === nU ? PU : nU;
        st = new hU((function(UU) {
          if (!Ct) {
            var uU = JF();
            Hu(UU).forEach((function(UU) {
              if ("childList" === UU.type && UU.addedNodes.length > 0 && !Wt(UU.addedNodes[0]) && (Ru.searchPseudoElements && pU(UU.target), FU(UU.target)), "attributes" === UU.type && UU.target.parentNode && Ru.searchPseudoElements && pU([UU.target], !0), "attributes" === UU.type && Wt(UU.target) && ~ru.indexOf(UU.attributeName))
                if ("class" === UU.attributeName && function(UU) {
                    var uU = UU.getAttribute ? UU.getAttribute(qu) : null,
                      FU = UU.getAttribute ? UU.getAttribute(Cu) : null;
                    return uU && FU
                  }(UU.target)) {
                  var tU = QF(mu(UU.target)),
                    gU = tU.prefix,
                    nU = tU.iconName;
                  UU.target.setAttribute(qu, gU || uU), nU && UU.target.setAttribute(Cu, nU)
                } else(NU = UU.target) && NU.classList && NU.classList.contains && NU.classList.contains(Ru.replacementClass) && aU(UU.target);
              var NU
            }))
          }
        })), yU && st.observe(NU, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function Pt(UU) {
      var uU, FU, tU = UU.getAttribute("data-prefix"),
        aU = UU.getAttribute("data-icon"),
        gU = void 0 !== UU.innerText ? UU.innerText.trim() : "",
        pU = QF(mu(UU));
      return pU.prefix || (pU.prefix = JF()), tU && aU && (pU.prefix = tU, pU.iconName = aU), pU.iconName && pU.prefix || (pU.prefix && gU.length > 0 && (pU.iconName = (uU = pU.prefix, FU = UU.innerText, (vF[uU] || {})[FU] || yF(pU.prefix, oF(UU.innerText)))), !pU.iconName && Ru.autoFetchSvg && UU.firstChild && UU.firstChild.nodeType === Node.TEXT_NODE && (pU.iconName = UU.firstChild.data)), pU
    }

    function ht(UU) {
      var uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        FU = Pt(UU),
        tU = FU.iconName,
        aU = FU.prefix,
        gU = FU.rest,
        pU = function(UU) {
          return Hu(UU.attributes).reduce((function(UU, uU) {
            return "class" !== UU.name && "style" !== UU.name && (UU[uU.name] = uU.value), UU
          }), {})
        }(UU),
        nU = fF("parseNodeAttributes", {}, UU),
        dU = uU.styleParser ? function(UU) {
          var uU = UU.getAttribute("style"),
            FU = [];
          return uU && (FU = uU.split(";").reduce((function(UU, uU) {
            var FU = uU.split(":"),
              tU = FU[0],
              aU = FU.slice(1);
            return tU && aU.length > 0 && (UU[tU] = aU.join(":").trim()), UU
          }), {})), FU
        }(UU) : [];
      return NU({
        iconName: tU,
        prefix: aU,
        transform: Ou,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: gU,
          styles: dU,
          attributes: pU
        }
      }, nU)
    }
    var Et = aF.styles;

    function yt(UU) {
      var uU = "nest" === Ru.autoReplaceSvg ? ht(UU, {
        styleParser: !1
      }) : ht(UU);
      return ~uU.extra.classes.indexOf(ju) ? OF("generateLayersText", UU, uU) : OF("generateSvgReplacementMutation", UU, uU)
    }

    function ct(UU) {
      var uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!yU) return Promise.resolve();
      var FU = PU.documentElement.classList,
        tU = function(UU) {
          return FU.add("".concat(vu, "-").concat(UU))
        },
        aU = function(UU) {
          return FU.remove("".concat(vu, "-").concat(UU))
        },
        gU = Ru.autoFetchSvg ? [].concat(AU(Uu), AU(Au)) : JU.concat(Object.keys(Et));
      gU.includes("fa") || gU.push("fa");
      var pU = [".".concat(ju, ":not([").concat(eu, "])")].concat(gU.map((function(UU) {
        return ".".concat(UU, ":not([").concat(eu, "])")
      }))).join(", ");
      if (0 === pU.length) return Promise.resolve();
      var nU = [];
      try {
        nU = Hu(UU.querySelectorAll(pU))
      } catch (oU) {}
      if (!(nU.length > 0)) return Promise.resolve();
      tU("pending"), aU("complete");
      var NU = At("onTree"),
        dU = nU.reduce((function(UU, uU) {
          try {
            var FU = yt(uU);
            FU && UU.push(FU)
          } catch (oU) {
            Gu || "MissingIcon" === oU.name && console.error(oU)
          }
          return UU
        }), []);
      return new Promise((function(UU, FU) {
        Promise.all(dU).then((function(FU) {
          qt(FU, (function() {
            tU("active"), tU("complete"), aU("pending"), "function" === typeof uU && uU(), NU(), UU()
          }))
        })).catch((function(UU) {
          NU(), FU(UU)
        }))
      }))
    }

    function zt(UU) {
      var uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      yt(UU).then((function(UU) {
        UU && qt([UU], uU)
      }))
    }
    var Jt = function(UU) {
        var uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          FU = uU.transform,
          tU = void 0 === FU ? Ou : FU,
          aU = uU.symbol,
          gU = void 0 !== aU && aU,
          pU = uU.mask,
          nU = void 0 === pU ? null : pU,
          dU = uU.maskId,
          AU = void 0 === dU ? null : dU,
          oU = uU.classes,
          WU = void 0 === oU ? [] : oU,
          KU = uU.attributes,
          xU = void 0 === KU ? {} : KU,
          LU = uU.styles,
          eU = void 0 === LU ? {} : LU;
        if (UU) {
          var bU = UU.prefix,
            qU = UU.iconName,
            CU = UU.icon;
          return VF(NU({
            type: "icon"
          }, UU), (function() {
            return lF("beforeDOMElementCreation", {
              iconDefinition: UU,
              params: uU
            }), DF({
              icons: {
                main: Ft(CU),
                mask: nU ? Ft(nU.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: bU,
              iconName: qU,
              transform: NU(NU({}, Ou), tU),
              symbol: gU,
              maskId: AU,
              extra: {
                attributes: xU,
                styles: eU,
                classes: WU
              }
            })
          }))
        }
      },
      St = {
        mixout: function() {
          return {
            icon: (UU = Jt, function(uU) {
              var FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                tU = (uU || {}).icon ? uU : TF(uU || {}),
                aU = FU.mask;
              return aU && (aU = (aU || {}).icon ? aU : TF(aU || {})), UU(tU, NU(NU({}, FU), {}, {
                mask: aU
              }))
            })
          };
          var UU
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(UU) {
              return UU.treeCallback = ct, UU.nodeCallback = zt, UU
            }
          }
        },
        provides: function(UU) {
          UU.i2svg = function(UU) {
            var uU = UU.node,
              FU = void 0 === uU ? PU : uU,
              tU = UU.callback;
            return ct(FU, void 0 === tU ? function() {} : tU)
          }, UU.generateSvgReplacementMutation = function(UU, uU) {
            var FU = uU.iconName,
              tU = uU.prefix,
              aU = uU.transform,
              gU = uU.symbol,
              pU = uU.mask,
              nU = uU.maskId,
              NU = uU.extra;
            return new Promise((function(uU, AU) {
              Promise.all([gt(FU, tU), pU.iconName ? gt(pU.iconName, pU.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(pU) {
                var AU = dU(pU, 2),
                  oU = AU[0],
                  WU = AU[1];
                uU([UU, DF({
                  icons: {
                    main: oU,
                    mask: WU
                  },
                  prefix: tU,
                  iconName: FU,
                  transform: aU,
                  symbol: gU,
                  maskId: nU,
                  extra: NU,
                  watchable: !0
                })])
              })).catch(AU)
            }))
          }, UU.generateAbstractIcon = function(UU) {
            var uU, FU = UU.children,
              tU = UU.attributes,
              aU = UU.main,
              gU = UU.transform,
              pU = Yu(UU.styles);
            return pU.length > 0 && (tU.style = pU), Vu(gU) && (uU = OF("generateAbstractTransformGrouping", {
              main: aU,
              transform: gU,
              containerWidth: aU.width,
              iconWidth: aU.width
            })), FU.push(uU || aU.icon), {
              children: FU,
              attributes: tU
            }
          }
        }
      },
      Zt = {
        mixout: function() {
          return {
            layer: function(UU) {
              var uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                FU = uU.classes,
                tU = void 0 === FU ? [] : FU;
              return VF({
                type: "layer"
              }, (function() {
                lF("beforeDOMElementCreation", {
                  assembler: UU,
                  params: uU
                });
                var FU = [];
                return UU((function(UU) {
                  Array.isArray(UU) ? UU.map((function(UU) {
                    FU = FU.concat(UU.abstract)
                  })) : FU = FU.concat(UU.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(Ru.cssPrefix, "-layers")].concat(AU(tU)).join(" ")
                  },
                  children: FU
                }]
              }))
            }
          }
        }
      },
      jt = {
        mixout: function() {
          return {
            counter: function(UU) {
              var uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                FU = uU.title,
                tU = void 0 === FU ? null : FU,
                aU = uU.classes,
                gU = void 0 === aU ? [] : aU,
                pU = uU.attributes,
                nU = void 0 === pU ? {} : pU,
                dU = uU.styles,
                oU = void 0 === dU ? {} : dU;
              return VF({
                type: "counter",
                content: UU
              }, (function() {
                return lF("beforeDOMElementCreation", {
                    content: UU,
                    params: uU
                  }),
                  function(UU) {
                    var uU = UU.content,
                      FU = UU.extra,
                      tU = NU(NU({}, FU.attributes), {}, {
                        class: FU.classes.join(" ")
                      }),
                      aU = Yu(FU.styles);
                    aU.length > 0 && (tU.style = aU);
                    var gU = [];
                    return gU.push({
                      tag: "span",
                      attributes: tU,
                      children: [uU]
                    }), gU
                  }({
                    content: UU.toString(),
                    title: tU,
                    extra: {
                      attributes: nU,
                      styles: oU,
                      classes: ["".concat(Ru.cssPrefix, "-layers-counter")].concat(AU(gU))
                    }
                  })
              }))
            }
          }
        }
      },
      Qt = {
        mixout: function() {
          return {
            text: function(UU) {
              var uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                FU = uU.transform,
                tU = void 0 === FU ? Ou : FU,
                aU = uU.classes,
                gU = void 0 === aU ? [] : aU,
                pU = uU.attributes,
                nU = void 0 === pU ? {} : pU,
                dU = uU.styles,
                oU = void 0 === dU ? {} : dU;
              return VF({
                type: "text",
                content: UU
              }, (function() {
                return lF("beforeDOMElementCreation", {
                  content: UU,
                  params: uU
                }), Ut({
                  content: UU,
                  transform: NU(NU({}, Ou), tU),
                  extra: {
                    attributes: nU,
                    styles: oU,
                    classes: ["".concat(Ru.cssPrefix, "-layers-text")].concat(AU(gU))
                  }
                })
              }))
            }
          }
        },
        provides: function(UU) {
          UU.generateLayersText = function(UU, uU) {
            var FU = uU.transform,
              tU = uU.extra,
              aU = null,
              gU = null;
            if (cU) {
              var pU = parseInt(getComputedStyle(UU).fontSize, 10),
                nU = UU.getBoundingClientRect();
              aU = nU.width / pU, gU = nU.height / pU
            }
            return Promise.resolve([UU, Ut({
              content: UU.innerHTML,
              width: aU,
              height: gU,
              transform: FU,
              extra: tU,
              watchable: !0
            })])
          }
        }
      },
      rt = new RegExp('"', "ug"),
      It = [1105920, 1112319],
      kt = NU(NU(NU(NU({}, {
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
      Bt = Object.keys(kt).reduce((function(UU, uU) {
        return UU[uU.toLowerCase()] = kt[uU], UU
      }), {}),
      Mt = Object.keys(Bt).reduce((function(UU, uU) {
        var FU = Bt[uU];
        return UU[uU] = FU[900] || AU(Object.entries(FU))[0][1], UU
      }), {});

    function Xt(UU, uU) {
      var FU = "".concat("data-fa-pseudo-element-pending").concat(uU.replace(":", "-"));
      return new Promise((function(tU, aU) {
        if (null !== UU.getAttribute(FU)) return tU();
        var gU = Hu(UU.children).filter((function(UU) {
            return UU.getAttribute(bu) === uU
          }))[0],
          pU = GU.getComputedStyle(UU, uU),
          nU = pU.getPropertyValue("font-family"),
          dU = nU.match(Qu),
          oU = pU.getPropertyValue("font-weight"),
          WU = pU.getPropertyValue("content");
        if (gU && !dU) return UU.removeChild(gU), tU();
        if (dU && "none" !== WU && "" !== WU) {
          var KU = pU.getPropertyValue("content"),
            xU = function(UU, uU) {
              var FU = UU.replace(/^['"]|['"]$/g, "").toLowerCase(),
                tU = parseInt(uU),
                aU = isNaN(tU) ? "normal" : tU;
              return (Bt[FU] || {})[aU] || Mt[FU]
            }(nU, oU),
            LU = function(UU) {
              return oF(AU(UU.replace(rt, ""))[0] || "")
            }(KU),
            eU = dU[0].startsWith("FontAwesome"),
            bU = function(UU) {
              var uU = UU.getPropertyValue("font-feature-settings").includes("ss01"),
                FU = UU.getPropertyValue("content").replace(rt, ""),
                tU = FU.codePointAt(0),
                aU = tU >= It[0] && tU <= It[1],
                gU = 2 === FU.length && FU[0] === FU[1];
              return aU || gU || uU
            }(pU),
            qU = yF(xU, LU),
            CU = qU;
          if (eU) {
            var vU = function(UU) {
              var uU = sF[UU],
                FU = yF("fas", UU);
              return uU || (FU ? {
                prefix: "fas",
                iconName: FU
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(LU);
            vU.iconName && vU.prefix && (qU = vU.iconName, xU = vU.prefix)
          }
          if (!qU || bU || gU && gU.getAttribute(qu) === xU && gU.getAttribute(Cu) === CU) tU();
          else {
            UU.setAttribute(FU, CU), gU && UU.removeChild(gU);
            var iU = {
                iconName: null,
                prefix: null,
                transform: Ou,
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
              sU = iU.extra;
            sU.attributes[bu] = uU, gt(qU, xU).then((function(aU) {
              var gU = DF(NU(NU({}, iU), {}, {
                  icons: {
                    main: aU,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: xU,
                  iconName: CU,
                  extra: sU,
                  watchable: !0
                })),
                pU = PU.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === uU ? UU.insertBefore(pU, UU.firstChild) : UU.appendChild(pU), pU.outerHTML = gU.map((function(UU) {
                return NF(UU)
              })).join("\n"), UU.removeAttribute(FU), tU()
            })).catch(aU)
          }
        } else tU()
      }))
    }

    function Rt(UU) {
      return Promise.all([Xt(UU, "::before"), Xt(UU, "::after")])
    }

    function ft(UU) {
      return UU.parentNode !== document.head && !~iu.indexOf(UU.tagName.toUpperCase()) && !UU.getAttribute(bu) && (!UU.parentNode || "svg" !== UU.parentNode.tagName)
    }
    var lt = function(UU) {
        return !!UU && su.some((function(uU) {
          return UU.includes(uU)
        }))
      },
      Ot = function(UU) {
        if (!UU) return [];
        var uU = new Set,
          FU = UU.split(/,(?![^()]*\))/).map((function(UU) {
            return UU.trim()
          }));
        FU = FU.flatMap((function(UU) {
          return UU.includes("(") ? UU : UU.split(",").map((function(UU) {
            return UU.trim()
          }))
        }));
        var tU, aU = gU(FU);
        try {
          for (aU.s(); !(tU = aU.n()).done;) {
            var pU = tU.value;
            if (lt(pU)) {
              var nU = su.reduce((function(UU, uU) {
                return UU.replace(uU, "")
              }), pU);
              "" !== nU && "*" !== nU && uU.add(nU)
            }
          }
        } catch (NU) {
          aU.e(NU)
        } finally {
          aU.f()
        }
        return uU
      };

    function Tt(UU) {
      if (yU) {
        var uU;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) uU = UU;
        else if (Ru.searchPseudoElementsFullScan) uU = UU.querySelectorAll("*");
        else {
          var FU, tU = new Set,
            aU = gU(document.styleSheets);
          try {
            for (aU.s(); !(FU = aU.n()).done;) {
              var pU = FU.value;
              try {
                var nU, NU = gU(pU.cssRules);
                try {
                  for (NU.s(); !(nU = NU.n()).done;) {
                    var dU, AU = nU.value,
                      oU = gU(Ot(AU.selectorText));
                    try {
                      for (oU.s(); !(dU = oU.n()).done;) {
                        var WU = dU.value;
                        tU.add(WU)
                      }
                    } catch (xU) {
                      oU.e(xU)
                    } finally {
                      oU.f()
                    }
                  }
                } catch (xU) {
                  NU.e(xU)
                } finally {
                  NU.f()
                }
              } catch (LU) {
                Ru.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(pU.href, " (").concat(LU.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (xU) {
            aU.e(xU)
          } finally {
            aU.f()
          }
          if (!tU.size) return;
          var KU = Array.from(tU).join(", ");
          try {
            uU = UU.querySelectorAll(KU)
          } catch (eU) {}
        }
        return new Promise((function(UU, FU) {
          var tU = Hu(uU).filter(ft).map(Rt),
            aU = At("searchPseudoElements");
          vt(), Promise.all(tU).then((function() {
            aU(), it(), UU()
          })).catch((function() {
            aU(), it(), FU()
          }))
        }))
      }
    }
    var Ht = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(UU) {
              return UU.pseudoElementsCallback = Tt, UU
            }
          }
        },
        provides: function(UU) {
          UU.pseudoElements2svg = function(UU) {
            var uU = UU.node,
              FU = void 0 === uU ? PU : uU;
            Ru.searchPseudoElements && Tt(FU)
          }
        }
      },
      mt = !1,
      wt = function(UU) {
        return UU.toLowerCase().split(" ").reduce((function(UU, uU) {
          var FU = uU.toLowerCase().split("-"),
            tU = FU[0],
            aU = FU.slice(1).join("-");
          if (tU && "h" === aU) return UU.flipX = !0, UU;
          if (tU && "v" === aU) return UU.flipY = !0, UU;
          if (aU = parseFloat(aU), isNaN(aU)) return UU;
          switch (tU) {
            case "grow":
              UU.size = UU.size + aU;
              break;
            case "shrink":
              UU.size = UU.size - aU;
              break;
            case "left":
              UU.x = UU.x - aU;
              break;
            case "right":
              UU.x = UU.x + aU;
              break;
            case "up":
              UU.y = UU.y - aU;
              break;
            case "down":
              UU.y = UU.y + aU;
              break;
            case "rotate":
              UU.rotate = UU.rotate + aU
          }
          return UU
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      Yt = {
        mixout: function() {
          return {
            parse: {
              transform: function(UU) {
                return wt(UU)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(UU, uU) {
              var FU = uU.getAttribute("data-fa-transform");
              return FU && (UU.transform = wt(FU)), UU
            }
          }
        },
        provides: function(UU) {
          UU.generateAbstractTransformGrouping = function(UU) {
            var uU = UU.main,
              FU = UU.transform,
              tU = UU.containerWidth,
              aU = UU.iconWidth,
              gU = {
                transform: "translate(".concat(tU / 2, " 256)")
              },
              pU = "translate(".concat(32 * FU.x, ", ").concat(32 * FU.y, ") "),
              nU = "scale(".concat(FU.size / 16 * (FU.flipX ? -1 : 1), ", ").concat(FU.size / 16 * (FU.flipY ? -1 : 1), ") "),
              dU = "rotate(".concat(FU.rotate, " 0 0)"),
              AU = {
                outer: gU,
                inner: {
                  transform: "".concat(pU, " ").concat(nU, " ").concat(dU)
                },
                path: {
                  transform: "translate(".concat(aU / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: NU({}, AU.outer),
              children: [{
                tag: "g",
                attributes: NU({}, AU.inner),
                children: [{
                  tag: uU.icon.tag,
                  children: uU.icon.children,
                  attributes: NU(NU({}, uU.icon.attributes), AU.path)
                }]
              }]
            }
          }
        }
      },
      Vt = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function Dt(UU) {
      var uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return UU.attributes && (UU.attributes.fill || uU) && (UU.attributes.fill = "black"), UU
    }
    var Ua = {
        hooks: function() {
          return {
            parseNodeAttributes: function(UU, uU) {
              var FU = uU.getAttribute("data-fa-mask"),
                tU = FU ? QF(FU.split(" ").map((function(UU) {
                  return UU.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return tU.prefix || (tU.prefix = JF()), UU.mask = tU, UU.maskId = uU.getAttribute("data-fa-mask-id"), UU
            }
          }
        },
        provides: function(UU) {
          UU.generateAbstractMask = function(UU) {
            var uU, FU = UU.children,
              tU = UU.attributes,
              aU = UU.main,
              gU = UU.mask,
              pU = UU.maskId,
              nU = UU.transform,
              dU = aU.width,
              AU = aU.icon,
              oU = gU.width,
              WU = gU.icon,
              KU = function(UU) {
                var uU = UU.transform,
                  FU = UU.containerWidth,
                  tU = UU.iconWidth,
                  aU = {
                    transform: "translate(".concat(FU / 2, " 256)")
                  },
                  gU = "translate(".concat(32 * uU.x, ", ").concat(32 * uU.y, ") "),
                  pU = "scale(".concat(uU.size / 16 * (uU.flipX ? -1 : 1), ", ").concat(uU.size / 16 * (uU.flipY ? -1 : 1), ") "),
                  nU = "rotate(".concat(uU.rotate, " 0 0)");
                return {
                  outer: aU,
                  inner: {
                    transform: "".concat(gU, " ").concat(pU, " ").concat(nU)
                  },
                  path: {
                    transform: "translate(".concat(tU / 2 * -1, " -256)")
                  }
                }
              }({
                transform: nU,
                containerWidth: oU,
                iconWidth: dU
              }),
              xU = {
                tag: "rect",
                attributes: NU(NU({}, Vt), {}, {
                  fill: "white"
                })
              },
              LU = AU.children ? {
                children: AU.children.map(Dt)
              } : {},
              eU = {
                tag: "g",
                attributes: NU({}, KU.inner),
                children: [Dt(NU({
                  tag: AU.tag,
                  attributes: NU(NU({}, AU.attributes), KU.path)
                }, LU))]
              },
              bU = {
                tag: "g",
                attributes: NU({}, KU.outer),
                children: [eU]
              },
              qU = "mask-".concat(pU || Tu()),
              CU = "clip-".concat(pU || Tu()),
              vU = {
                tag: "mask",
                attributes: NU(NU({}, Vt), {}, {
                  id: qU,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [xU, bU]
              },
              iU = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: CU
                  },
                  children: (uU = WU, "g" === uU.tag ? uU.children : [uU])
                }, vU]
              };
            return FU.push(iU, {
              tag: "rect",
              attributes: NU({
                fill: "currentColor",
                "clip-path": "url(#".concat(CU, ")"),
                mask: "url(#".concat(qU, ")")
              }, Vt)
            }), {
              children: FU,
              attributes: tU
            }
          }
        }
      },
      ua = {
        provides: function(UU) {
          var uU = !1;
          GU.matchMedia && (uU = GU.matchMedia("(prefers-reduced-motion: reduce)").matches), UU.missingIconAbstract = function() {
            var UU = [],
              FU = {
                fill: "currentColor"
              },
              tU = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            UU.push({
              tag: "path",
              attributes: NU(NU({}, FU), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var aU = NU(NU({}, tU), {}, {
                attributeName: "opacity"
              }),
              gU = {
                tag: "circle",
                attributes: NU(NU({}, FU), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return uU || gU.children.push({
              tag: "animate",
              attributes: NU(NU({}, tU), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: NU(NU({}, aU), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), UU.push(gU), UU.push({
              tag: "path",
              attributes: NU(NU({}, FU), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: uU ? [] : [{
                tag: "animate",
                attributes: NU(NU({}, aU), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), uU || UU.push({
              tag: "path",
              attributes: NU(NU({}, FU), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: NU(NU({}, aU), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: UU
            }
          }
        }
      };
    ! function(UU, uU) {
      var FU = uU.mixoutsTo;
      BF = UU, MF = {}, Object.keys(XF).forEach((function(UU) {
        -1 === RF.indexOf(UU) && delete XF[UU]
      })), BF.forEach((function(UU) {
        var uU = UU.mixout ? UU.mixout() : {};
        if (Object.keys(uU).forEach((function(UU) {
            "function" === typeof uU[UU] && (FU[UU] = uU[UU]), "object" === WU(uU[UU]) && Object.keys(uU[UU]).forEach((function(tU) {
              FU[UU] || (FU[UU] = {}), FU[UU][tU] = uU[UU][tU]
            }))
          })), UU.hooks) {
          var tU = UU.hooks();
          Object.keys(tU).forEach((function(UU) {
            MF[UU] || (MF[UU] = []), MF[UU].push(tU[UU])
          }))
        }
        UU.provides && UU.provides(XF)
      }))
    }([FF, St, Zt, jt, Qt, Ht, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              vt(), mt = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            Gt(fF("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            st && st.disconnect()
          },
          watch: function(UU) {
            var uU = UU.observeMutationsRoot;
            mt ? it() : Gt(fF("mutationObserverCallbacks", {
              observeMutationsRoot: uU
            }))
          }
        }
      }
    }, Yt, Ua, ua, {
      hooks: function() {
        return {
          parseNodeAttributes: function(UU, uU) {
            var FU = uU.getAttribute("data-fa-symbol"),
              tU = null !== FU && ("" === FU || FU);
            return UU.symbol = tU, UU
          }
        }
      }
    }], {
      mixoutsTo: wF
    });
    var Fa = wF.noAuto,
      ta = wF.config,
      aa = wF.library,
      ga = wF.dom,
      pa = wF.parse,
      na = wF.findIconDefinition,
      Na = wF.toHtml,
      da = wF.icon,
      Aa = wF.layer,
      oa = wF.text,
      Wa = wF.counter
  },
  8430: UU => {
    UU.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);