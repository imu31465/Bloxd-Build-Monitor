/*! For license information please see a7xjci.fa-renderer.4dab6d06.chunk.js.LICENSE.txt */
export const id = 43;
export const ids = [43];
export const modules = {
  10590: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      FontAwesomeIcon: () => SU
    });
    var nU = eU(10585),
      FU = eU(8179),
      OU = eU.n(FU),
      pU = eU(70);

    function KU(UU, jU) {
      (null == jU || jU > UU.length) && (jU = UU.length);
      for (var eU = 0, nU = Array(jU); eU < jU; eU++) nU[eU] = UU[eU];
      return nU
    }

    function TU(UU, jU, eU) {
      return (jU = function(UU) {
        var jU = function(UU, jU) {
          if ("object" != typeof UU || !UU) return UU;
          var eU = UU[Symbol.toPrimitive];
          if (void 0 !== eU) {
            var nU = eU.call(UU, jU || "default");
            if ("object" != typeof nU) return nU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == typeof jU ? jU : jU + ""
      }(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function wU(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function qU(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? wU(Object(eU), !0).forEach((function(jU) {
          TU(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : wU(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function uU(UU, jU) {
      return function(UU) {
        if (Array.isArray(UU)) return UU
      }(UU) || function(UU, jU) {
        var eU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
        if (null != eU) {
          var nU, FU, OU, pU, KU = [],
            TU = !0,
            wU = !1;
          try {
            if (OU = (eU = eU.call(UU)).next, 0 === jU) {
              if (Object(eU) !== eU) return;
              TU = !1
            } else
              for (; !(TU = (nU = OU.call(eU)).done) && (KU.push(nU.value), KU.length !== jU); TU = !0);
          } catch (UU) {
            wU = !0, FU = UU
          } finally {
            try {
              if (!TU && null != eU.return && (pU = eU.return(), Object(pU) !== pU)) return
            } finally {
              if (wU) throw FU
            }
          }
          return KU
        }
      }(UU, jU) || JU(UU, jU) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function AU(UU) {
      return function(UU) {
        if (Array.isArray(UU)) return KU(UU)
      }(UU) || function(UU) {
        if ("undefined" != typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
      }(UU) || JU(UU) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function lU(UU) {
      return lU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, lU(UU)
    }

    function JU(UU, jU) {
      if (UU) {
        if ("string" == typeof UU) return KU(UU, jU);
        var eU = {}.toString.call(UU).slice(8, -1);
        return "Object" === eU && UU.constructor && (eU = UU.constructor.name), "Map" === eU || "Set" === eU ? Array.from(UU) : "Arguments" === eU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eU) ? KU(UU, jU) : void 0
      }
    }
    var WU;
    try {
      var aU = eU(10593);
      WU = aU.version
    } catch (NU) {
      WU = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function zU(UU) {
      var jU = UU.beat,
        eU = UU.fade,
        nU = UU.beatFade,
        FU = UU.bounce,
        OU = UU.shake,
        pU = UU.flash,
        KU = UU.spin,
        wU = UU.spinPulse,
        qU = UU.spinReverse,
        AU = UU.pulse,
        lU = UU.fixedWidth,
        JU = UU.inverse,
        aU = UU.border,
        zU = UU.listItem,
        fU = UU.flip,
        tU = UU.size,
        HU = UU.rotation,
        DU = UU.pull,
        RU = UU.swapOpacity,
        LU = UU.rotateBy,
        SU = UU.widthAuto,
        cU = function(UU, jU) {
          for (var eU = uU(UU.split("-"), 2), nU = eU[0], FU = eU[1], OU = uU(jU.split("-"), 2), pU = OU[0], KU = OU[1], TU = nU.split("."), wU = pU.split("."), qU = 0; qU < Math.max(TU.length, wU.length); qU++) {
            var AU = TU[qU] || "0",
              lU = wU[qU] || "0",
              JU = parseInt(AU, 10),
              WU = parseInt(lU, 10);
            if (JU !== WU) return JU > WU
          }
          for (var aU = 0; aU < Math.max(TU.length, wU.length); aU++) {
            var zU = TU[aU] || "0",
              fU = wU[aU] || "0";
            if (zU !== fU && zU.length !== fU.length) return zU.length < fU.length
          }
          return !(FU && !KU)
        }(WU, "7.0.0"),
        NU = TU(TU(TU(TU(TU(TU({
          "fa-beat": jU,
          "fa-fade": eU,
          "fa-beat-fade": nU,
          "fa-bounce": FU,
          "fa-shake": OU,
          "fa-flash": pU,
          "fa-spin": KU,
          "fa-spin-reverse": qU,
          "fa-spin-pulse": wU,
          "fa-pulse": AU,
          "fa-fw": lU,
          "fa-inverse": JU,
          "fa-border": aU,
          "fa-li": zU,
          "fa-flip": !0 === fU,
          "fa-flip-horizontal": "horizontal" === fU || "both" === fU,
          "fa-flip-vertical": "vertical" === fU || "both" === fU
        }, "fa-".concat(tU), "undefined" !== typeof tU && null !== tU), "fa-rotate-".concat(HU), "undefined" !== typeof HU && null !== HU && 0 !== HU), "fa-pull-".concat(DU), "undefined" !== typeof DU && null !== DU), "fa-swap-opacity", RU), "fa-rotate-by", cU && LU), "fa-width-auto", cU && SU);
      return Object.keys(NU).map((function(UU) {
        return NU[UU] ? UU : null
      })).filter((function(UU) {
        return UU
      }))
    }

    function fU(UU) {
      return jU = UU, (jU -= 0) === jU ? UU : (UU = UU.replace(/[\-_\s]+(.)?/g, (function(UU, jU) {
        return jU ? jU.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + UU.substr(1);
      var jU
    }
    var tU = ["style"];
    var HU = !1;
    try {
      HU = !0
    } catch (NU) {}

    function DU(UU) {
      return UU && "object" === lU(UU) && UU.prefix && UU.iconName && UU.icon ? UU : nU.parse.icon ? nU.parse.icon(UU) : null === UU ? null : UU && "object" === lU(UU) && UU.prefix && UU.iconName ? UU : Array.isArray(UU) && 2 === UU.length ? {
        prefix: UU[0],
        iconName: UU[1]
      } : "string" === typeof UU ? {
        prefix: "fas",
        iconName: UU
      } : void 0
    }

    function RU(UU, jU) {
      return Array.isArray(jU) && jU.length > 0 || !Array.isArray(jU) && jU ? TU({}, UU, jU) : {}
    }
    var LU = {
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
      SU = pU.forwardRef((function(UU, jU) {
        var eU = qU(qU({}, LU), UU),
          FU = eU.icon,
          OU = eU.mask,
          pU = eU.symbol,
          KU = eU.className,
          TU = eU.title,
          wU = eU.titleId,
          uU = eU.maskId,
          lU = DU(FU),
          JU = RU("classes", [].concat(AU(zU(eU)), AU((KU || "").split(" ")))),
          WU = RU("transform", "string" === typeof eU.transform ? nU.parse.transform(eU.transform) : eU.transform),
          aU = RU("mask", DU(OU)),
          fU = (0, nU.icon)(lU, qU(qU(qU(qU({}, JU), WU), aU), {}, {
            symbol: pU,
            title: TU,
            titleId: wU,
            maskId: uU
          }));
        if (!fU) return function() {
          var UU;
          !HU && console && "function" === typeof console.error && (UU = console).error.apply(UU, arguments)
        }("Could not find icon", lU), null;
        var tU = fU.abstract,
          SU = {
            ref: jU
          };
        return Object.keys(eU).forEach((function(UU) {
          LU.hasOwnProperty(UU) || (SU[UU] = eU[UU])
        })), cU(tU[0], SU)
      }));
    SU.displayName = "FontAwesomeIcon", SU.propTypes = {
      beat: OU().bool,
      border: OU().bool,
      beatFade: OU().bool,
      bounce: OU().bool,
      className: OU().string,
      fade: OU().bool,
      flash: OU().bool,
      mask: OU().oneOfType([OU().object, OU().array, OU().string]),
      maskId: OU().string,
      fixedWidth: OU().bool,
      inverse: OU().bool,
      flip: OU().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: OU().oneOfType([OU().object, OU().array, OU().string]),
      listItem: OU().bool,
      pull: OU().oneOf(["right", "left"]),
      pulse: OU().bool,
      rotation: OU().oneOf([0, 90, 180, 270]),
      rotateBy: OU().bool,
      shake: OU().bool,
      size: OU().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: OU().bool,
      spinPulse: OU().bool,
      spinReverse: OU().bool,
      symbol: OU().oneOfType([OU().bool, OU().string]),
      title: OU().string,
      titleId: OU().string,
      transform: OU().oneOfType([OU().string, OU().object]),
      swapOpacity: OU().bool,
      widthAuto: OU().bool
    };
    var cU = function UU(jU, eU) {
      var nU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof eU) return eU;
      var FU = (eU.children || []).map((function(eU) {
          return UU(jU, eU)
        })),
        OU = Object.keys(eU.attributes || {}).reduce((function(UU, jU) {
          var nU = eU.attributes[jU];
          switch (jU) {
            case "class":
              UU.attrs.className = nU, delete eU.attributes.class;
              break;
            case "style":
              UU.attrs.style = nU.split(";").map((function(UU) {
                return UU.trim()
              })).filter((function(UU) {
                return UU
              })).reduce((function(UU, jU) {
                var eU, nU = jU.indexOf(":"),
                  FU = fU(jU.slice(0, nU)),
                  OU = jU.slice(nU + 1).trim();
                return FU.startsWith("webkit") ? UU[(eU = FU, eU.charAt(0).toUpperCase() + eU.slice(1))] = OU : UU[FU] = OU, UU
              }), {});
              break;
            default:
              0 === jU.indexOf("aria-") || 0 === jU.indexOf("data-") ? UU.attrs[jU.toLowerCase()] = nU : UU.attrs[fU(jU)] = nU
          }
          return UU
        }), {
          attrs: {}
        }),
        pU = nU.style,
        KU = void 0 === pU ? {} : pU,
        TU = function(UU, jU) {
          if (null == UU) return {};
          var eU, nU, FU = function(UU, jU) {
            if (null == UU) return {};
            var eU = {};
            for (var nU in UU)
              if ({}.hasOwnProperty.call(UU, nU)) {
                if (-1 !== jU.indexOf(nU)) continue;
                eU[nU] = UU[nU]
              } return eU
          }(UU, jU);
          if (Object.getOwnPropertySymbols) {
            var OU = Object.getOwnPropertySymbols(UU);
            for (nU = 0; nU < OU.length; nU++) eU = OU[nU], -1 === jU.indexOf(eU) && {}.propertyIsEnumerable.call(UU, eU) && (FU[eU] = UU[eU])
          }
          return FU
        }(nU, tU);
      return OU.attrs.style = qU(qU({}, OU.attrs.style), KU), jU.apply(void 0, [eU.tag, qU(qU({}, OU.attrs), TU)].concat(AU(FU)))
    }.bind(null, pU.createElement)
  },
  8181: (UU, jU, eU) => {
    var nU = eU(8187);

    function FU() {}

    function OU() {}
    OU.resetWarningCache = FU, UU.exports = function() {
      function UU(UU, jU, eU, FU, OU, pU) {
        if (pU !== nU) {
          var KU = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw KU.name = "Invariant Violation", KU
        }
      }

      function jU() {
        return UU
      }
      UU.isRequired = UU;
      var eU = {
        array: UU,
        bigint: UU,
        bool: UU,
        func: UU,
        number: UU,
        object: UU,
        string: UU,
        symbol: UU,
        any: UU,
        arrayOf: jU,
        element: UU,
        elementType: UU,
        instanceOf: jU,
        node: UU,
        objectOf: jU,
        oneOf: jU,
        oneOfType: jU,
        shape: jU,
        exact: jU,
        checkPropTypes: OU,
        resetWarningCache: FU
      };
      return eU.PropTypes = eU, eU
    }
  },
  8179: (UU, jU, eU) => {
    UU.exports = eU(8181)()
  },
  8187: UU => {
    UU.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  10585: (UU, jU, eU) => {
    function nU(UU, jU) {
      (null == jU || jU > UU.length) && (jU = UU.length);
      for (var eU = 0, nU = Array(jU); eU < jU; eU++) nU[eU] = UU[eU];
      return nU
    }

    function FU(UU, jU) {
      for (var eU = 0; eU < jU.length; eU++) {
        var nU = jU[eU];
        nU.enumerable = nU.enumerable || !1, nU.configurable = !0, "value" in nU && (nU.writable = !0), Object.defineProperty(UU, uU(nU.key), nU)
      }
    }

    function OU(UU, jU) {
      var eU = "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
      if (!eU) {
        if (Array.isArray(UU) || (eU = lU(UU)) || jU && UU && "number" == typeof UU.length) {
          eU && (UU = eU);
          var nU = 0,
            FU = function() {};
          return {
            s: FU,
            n: function() {
              return nU >= UU.length ? {
                done: !0
              } : {
                done: !1,
                value: UU[nU++]
              }
            },
            e: function(UU) {
              throw UU
            },
            f: FU
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var OU, pU = !0,
        KU = !1;
      return {
        s: function() {
          eU = eU.call(UU)
        },
        n: function() {
          var UU = eU.next();
          return pU = UU.done, UU
        },
        e: function(UU) {
          KU = !0, OU = UU
        },
        f: function() {
          try {
            pU || null == eU.return || eU.return()
          } finally {
            if (KU) throw OU
          }
        }
      }
    }

    function pU(UU, jU, eU) {
      return (jU = uU(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function KU(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function TU(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? KU(Object(eU), !0).forEach((function(jU) {
          pU(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : KU(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function wU(UU, jU) {
      return function(UU) {
        if (Array.isArray(UU)) return UU
      }(UU) || function(UU, jU) {
        var eU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
        if (null != eU) {
          var nU, FU, OU, pU, KU = [],
            TU = !0,
            wU = !1;
          try {
            if (OU = (eU = eU.call(UU)).next, 0 === jU) {
              if (Object(eU) !== eU) return;
              TU = !1
            } else
              for (; !(TU = (nU = OU.call(eU)).done) && (KU.push(nU.value), KU.length !== jU); TU = !0);
          } catch (UU) {
            wU = !0, FU = UU
          } finally {
            try {
              if (!TU && null != eU.return && (pU = eU.return(), Object(pU) !== pU)) return
            } finally {
              if (wU) throw FU
            }
          }
          return KU
        }
      }(UU, jU) || lU(UU, jU) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function qU(UU) {
      return function(UU) {
        if (Array.isArray(UU)) return nU(UU)
      }(UU) || function(UU) {
        if ("undefined" != typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
      }(UU) || lU(UU) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function uU(UU) {
      var jU = function(UU, jU) {
        if ("object" != typeof UU || !UU) return UU;
        var eU = UU[Symbol.toPrimitive];
        if (void 0 !== eU) {
          var nU = eU.call(UU, jU || "default");
          if ("object" != typeof nU) return nU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == typeof jU ? jU : jU + ""
    }

    function AU(UU) {
      return AU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, AU(UU)
    }

    function lU(UU, jU) {
      if (UU) {
        if ("string" == typeof UU) return nU(UU, jU);
        var eU = {}.toString.call(UU).slice(8, -1);
        return "Object" === eU && UU.constructor && (eU = UU.constructor.name), "Map" === eU || "Set" === eU ? Array.from(UU) : "Arguments" === eU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eU) ? nU(UU, jU) : void 0
      }
    }
    eU.r(jU), eU.d(jU, {
      api: () => xe,
      config: () => OF,
      counter: () => JF,
      dom: () => KF,
      findIconDefinition: () => wF,
      icon: () => uF,
      layer: () => AF,
      library: () => pF,
      noAuto: () => FF,
      parse: () => TF,
      text: () => lF,
      toHtml: () => qF
    });
    var JU = function() {},
      WU = {},
      aU = {},
      zU = null,
      fU = {
        mark: JU,
        measure: JU
      };
    try {
      "undefined" !== typeof window && (WU = window), "undefined" !== typeof document && (aU = document), "undefined" !== typeof MutationObserver && (zU = MutationObserver), "undefined" !== typeof performance && (fU = performance)
    } catch (CU) {}
    var tU, HU, DU = (WU.navigator || {}).userAgent,
      RU = void 0 === DU ? "" : DU,
      LU = WU,
      SU = aU,
      cU = zU,
      NU = fU,
      XU = (LU.document, !!SU.documentElement && !!SU.head && "function" === typeof SU.addEventListener && "function" === typeof SU.createElement),
      oU = ~RU.indexOf("MSIE") || ~RU.indexOf("Trident/"),
      EU = {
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
      BU = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      ZU = "classic",
      rU = "duotone",
      YU = "sharp",
      IU = "sharp-duotone",
      GU = "chisel",
      hU = "etch",
      VU = "graphite",
      yU = "jelly",
      iU = "jelly-duo",
      gU = "jelly-fill",
      QU = "notdog",
      CU = "notdog-duo",
      mU = "slab",
      kU = "slab-press",
      sU = "thumbprint",
      bU = "utility",
      MU = "utility-duo",
      xU = "utility-fill",
      vU = "whiteboard",
      PU = [ZU, rU, YU, IU, GU, hU, VU, yU, iU, gU, QU, CU, mU, kU, sU, bU, MU, xU, vU],
      dU = (pU(pU(pU(pU(pU(pU(pU(pU(pU(pU(tU = {}, ZU, "Classic"), rU, "Duotone"), YU, "Sharp"), IU, "Sharp Duotone"), GU, "Chisel"), hU, "Etch"), VU, "Graphite"), yU, "Jelly"), iU, "Jelly Duo"), gU, "Jelly Fill"), pU(pU(pU(pU(pU(pU(pU(pU(pU(tU, QU, "Notdog"), CU, "Notdog Duo"), mU, "Slab"), kU, "Slab Press"), sU, "Thumbprint"), bU, "Utility"), MU, "Utility Duo"), xU, "Utility Fill"), vU, "Whiteboard"), new Map([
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
      Uj = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      jj = {
        fak: "kit",
        "fa-kit": "kit"
      },
      ej = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      nj = (pU(pU({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      Fj = {
        "kit-duotone": "fakd"
      },
      Oj = "duotone-group",
      pj = "swap-opacity",
      Kj = "primary",
      Tj = "secondary",
      wj = (pU(pU(pU(pU(pU(pU(pU(pU(pU(pU(HU = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), pU(pU(pU(pU(pU(pU(pU(pU(pU(HU, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), pU(pU({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      qj = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      uj = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      Aj = uj.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      lj = [].concat(qU(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", Oj, pj, Kj, Tj]).concat(uj.map((function(UU) {
        return "".concat(UU, "x")
      }))).concat(Aj.map((function(UU) {
        return "w-".concat(UU)
      }))),
      Jj = "___FONT_AWESOME___",
      Wj = "svg-inline--fa",
      aj = "data-fa-i2svg",
      zj = "data-fa-pseudo-element",
      fj = "data-prefix",
      tj = "data-icon",
      Hj = "fontawesome-i2svg",
      Dj = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      Rj = ["::before", "::after", ":before", ":after"],
      Lj = function() {
        try {
          return !0
        } catch (UU) {
          return !1
        }
      }();

    function Sj(UU) {
      return new Proxy(UU, {
        get: function(UU, jU) {
          return jU in UU ? UU[jU] : UU[ZU]
        }
      })
    }
    var cj = TU({}, EU);
    cj[ZU] = TU(TU(TU(TU({}, {
      "fa-duotone": "duotone"
    }), EU[ZU]), jj), ej);
    var Nj = Sj(cj),
      Xj = TU({}, {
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
    Xj[ZU] = TU(TU(TU(TU({}, {
      duotone: "fad"
    }), Xj[ZU]), nj), Fj);
    var oj = Sj(Xj),
      Ej = TU({}, wj);
    Ej[ZU] = TU(TU({}, Ej[ZU]), {
      fak: "fa-kit"
    });
    var Bj = Sj(Ej),
      Zj = TU({}, {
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
    Zj[ZU] = TU(TU({}, Zj[ZU]), {
      "fa-kit": "fak"
    });
    Sj(Zj);
    var rj = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      Yj = "fa-layers-text",
      Ij = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      Gj = (Sj(TU({}, {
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
      hj = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      Vj = [].concat(qU(["kit"]), qU(lj)),
      yj = LU.FontAwesomeConfig || {};
    if (SU && "function" === typeof SU.querySelector) {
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
        var jU = wU(UU, 2),
          eU = jU[0],
          nU = jU[1],
          FU = function(UU) {
            return "" === UU || "false" !== UU && ("true" === UU || UU)
          }(function(UU) {
            var jU = SU.querySelector("script[" + UU + "]");
            if (jU) return jU.getAttribute(UU)
          }(eU));
        void 0 !== FU && null !== FU && (yj[nU] = FU)
      }))
    }
    var ij = {
      styleDefault: "solid",
      familyDefault: ZU,
      cssPrefix: "fa",
      replacementClass: Wj,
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
    yj.familyPrefix && (yj.cssPrefix = yj.familyPrefix);
    var gj = TU(TU({}, ij), yj);
    gj.autoReplaceSvg || (gj.observeMutations = !1);
    var Qj = {};
    Object.keys(ij).forEach((function(UU) {
      Object.defineProperty(Qj, UU, {
        enumerable: !0,
        set: function(jU) {
          gj[UU] = jU, Cj.forEach((function(UU) {
            return UU(Qj)
          }))
        },
        get: function() {
          return gj[UU]
        }
      })
    })), Object.defineProperty(Qj, "familyPrefix", {
      enumerable: !0,
      set: function(UU) {
        gj.cssPrefix = UU, Cj.forEach((function(UU) {
          return UU(Qj)
        }))
      },
      get: function() {
        return gj.cssPrefix
      }
    }), LU.FontAwesomeConfig = Qj;
    var Cj = [];
    var mj = 16,
      kj = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function sj() {
      for (var UU = 12, jU = ""; UU-- > 0;) jU += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return jU
    }

    function bj(UU) {
      for (var jU = [], eU = (UU || []).length >>> 0; eU--;) jU[eU] = UU[eU];
      return jU
    }

    function Mj(UU) {
      return UU.classList ? bj(UU.classList) : (UU.getAttribute("class") || "").split(" ").filter((function(UU) {
        return UU
      }))
    }

    function xj(UU) {
      return "".concat(UU).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function vj(UU) {
      return Object.keys(UU || {}).reduce((function(jU, eU) {
        return jU + "".concat(eU, ": ").concat(UU[eU].trim(), ";")
      }), "")
    }

    function Pj(UU) {
      return UU.size !== kj.size || UU.x !== kj.x || UU.y !== kj.y || UU.rotate !== kj.rotate || UU.flipX || UU.flipY
    }

    function dj() {
      var UU = "fa",
        jU = Wj,
        eU = Qj.cssPrefix,
        nU = Qj.replacementClass,
        FU = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (eU !== UU || nU !== jU) {
        var OU = new RegExp("\\.".concat(UU, "\\-"), "g"),
          pU = new RegExp("\\--".concat(UU, "\\-"), "g"),
          KU = new RegExp("\\.".concat(jU), "g");
        FU = FU.replace(OU, ".".concat(eU, "-")).replace(pU, "--".concat(eU, "-")).replace(KU, ".".concat(nU))
      }
      return FU
    }
    var Ue = !1;

    function je() {
      Qj.autoAddCss && !Ue && (! function(UU) {
        if (UU && XU) {
          var jU = SU.createElement("style");
          jU.setAttribute("type", "text/css"), jU.innerHTML = UU;
          for (var eU = SU.head.childNodes, nU = null, FU = eU.length - 1; FU > -1; FU--) {
            var OU = eU[FU],
              pU = (OU.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(pU) > -1 && (nU = OU)
          }
          SU.head.insertBefore(jU, nU)
        }
      }(dj()), Ue = !0)
    }
    var ee = {
        mixout: function() {
          return {
            dom: {
              css: dj,
              insertCss: je
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              je()
            },
            beforeI2svg: function() {
              je()
            }
          }
        }
      },
      ne = LU || {};
    ne[Jj] || (ne[Jj] = {}), ne[Jj].styles || (ne[Jj].styles = {}), ne[Jj].hooks || (ne[Jj].hooks = {}), ne[Jj].shims || (ne[Jj].shims = []);
    var Fe = ne[Jj],
      Oe = [],
      pe = function() {
        SU.removeEventListener("DOMContentLoaded", pe), Ke = 1, Oe.map((function(UU) {
          return UU()
        }))
      },
      Ke = !1;

    function Te(UU) {
      var jU = UU.tag,
        eU = UU.attributes,
        nU = void 0 === eU ? {} : eU,
        FU = UU.children,
        OU = void 0 === FU ? [] : FU;
      return "string" === typeof UU ? xj(UU) : "<".concat(jU, " ").concat(function(UU) {
        return Object.keys(UU || {}).reduce((function(jU, eU) {
          return jU + "".concat(eU, '="').concat(xj(UU[eU]), '" ')
        }), "").trim()
      }(nU), ">").concat(OU.map(Te).join(""), "</").concat(jU, ">")
    }

    function we(UU, jU, eU) {
      if (UU && UU[jU] && UU[jU][eU]) return {
        prefix: jU,
        iconName: eU,
        icon: UU[jU][eU]
      }
    }
    XU && ((Ke = (SU.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(SU.readyState)) || SU.addEventListener("DOMContentLoaded", pe));
    var qe = function(UU, jU, eU, nU) {
      var FU, OU, pU, KU = Object.keys(UU),
        TU = KU.length,
        wU = void 0 !== nU ? function(UU, jU) {
          return function(eU, nU, FU, OU) {
            return UU.call(jU, eU, nU, FU, OU)
          }
        }(jU, nU) : jU;
      for (void 0 === eU ? (FU = 1, pU = UU[KU[0]]) : (FU = 0, pU = eU); FU < TU; FU++) pU = wU(pU, UU[OU = KU[FU]], OU, UU);
      return pU
    };

    function ue(UU) {
      return 1 !== qU(UU).length ? null : UU.codePointAt(0).toString(16)
    }

    function Ae(UU) {
      return Object.keys(UU).reduce((function(jU, eU) {
        var nU = UU[eU];
        return !!nU.icon ? jU[nU.iconName] = nU.icon : jU[eU] = nU, jU
      }), {})
    }

    function le(UU, jU) {
      var eU = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        nU = void 0 !== eU && eU,
        FU = Ae(jU);
      "function" !== typeof Fe.hooks.addPack || nU ? Fe.styles[UU] = TU(TU({}, Fe.styles[UU] || {}), FU) : Fe.hooks.addPack(UU, Ae(jU)), "fas" === UU && le("fa", jU)
    }
    var Je = Fe.styles,
      We = Fe.shims,
      ae = Object.keys(Bj),
      ze = ae.reduce((function(UU, jU) {
        return UU[jU] = Object.keys(Bj[jU]), UU
      }), {}),
      fe = null,
      te = {},
      He = {},
      De = {},
      Re = {},
      Le = {};

    function Se(UU, jU) {
      var eU, nU = jU.split("-"),
        FU = nU[0],
        OU = nU.slice(1).join("-");
      return FU !== UU || "" === OU || (eU = OU, ~Vj.indexOf(eU)) ? null : OU
    }
    var ce, Ne = function() {
      var UU = function(UU) {
        return qe(Je, (function(jU, eU, nU) {
          return jU[nU] = qe(eU, UU, {}), jU
        }), {})
      };
      te = UU((function(UU, jU, eU) {
        (jU[3] && (UU[jU[3]] = eU), jU[2]) && jU[2].filter((function(UU) {
          return "number" === typeof UU
        })).forEach((function(jU) {
          UU[jU.toString(16)] = eU
        }));
        return UU
      })), He = UU((function(UU, jU, eU) {
        (UU[eU] = eU, jU[2]) && jU[2].filter((function(UU) {
          return "string" === typeof UU
        })).forEach((function(jU) {
          UU[jU] = eU
        }));
        return UU
      })), Le = UU((function(UU, jU, eU) {
        var nU = jU[2];
        return UU[eU] = eU, nU.forEach((function(jU) {
          UU[jU] = eU
        })), UU
      }));
      var jU = "far" in Je || Qj.autoFetchSvg,
        eU = qe(We, (function(UU, eU) {
          var nU = eU[0],
            FU = eU[1],
            OU = eU[2];
          return "far" !== FU || jU || (FU = "fas"), "string" === typeof nU && (UU.names[nU] = {
            prefix: FU,
            iconName: OU
          }), "number" === typeof nU && (UU.unicodes[nU.toString(16)] = {
            prefix: FU,
            iconName: OU
          }), UU
        }), {
          names: {},
          unicodes: {}
        });
      De = eU.names, Re = eU.unicodes, fe = Ze(Qj.styleDefault, {
        family: Qj.familyDefault
      })
    };

    function Xe(UU, jU) {
      return (te[UU] || {})[jU]
    }

    function oe(UU, jU) {
      return (Le[UU] || {})[jU]
    }

    function Ee(UU) {
      return De[UU] || {
        prefix: null,
        iconName: null
      }
    }

    function Be() {
      return fe
    }
    ce = function(UU) {
      fe = Ze(UU.styleDefault, {
        family: Qj.familyDefault
      })
    }, Cj.push(ce), Ne();

    function Ze(UU) {
      var jU = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        eU = void 0 === jU ? ZU : jU,
        nU = Nj[eU][UU];
      if (eU === rU && !UU) return "fad";
      var FU = oj[eU][UU] || oj[eU][nU],
        OU = UU in Fe.styles ? UU : null;
      return FU || OU || null
    }

    function re(UU) {
      return UU.sort().filter((function(UU, jU, eU) {
        return eU.indexOf(UU) === jU
      }))
    }
    var Ye = qj.concat(Uj);

    function Ie(UU) {
      var jU = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        eU = void 0 !== jU && jU,
        nU = null,
        FU = re(UU.filter((function(UU) {
          return Ye.includes(UU)
        }))),
        OU = re(UU.filter((function(UU) {
          return !Ye.includes(UU)
        }))),
        pU = wU(FU.filter((function(UU) {
          return nU = UU, !BU.includes(UU)
        })), 1)[0],
        KU = void 0 === pU ? null : pU,
        qU = function(UU) {
          var jU = ZU,
            eU = ae.reduce((function(UU, jU) {
              return UU[jU] = "".concat(Qj.cssPrefix, "-").concat(jU), UU
            }), {});
          return PU.forEach((function(nU) {
            (UU.includes(eU[nU]) || UU.some((function(UU) {
              return ze[nU].includes(UU)
            }))) && (jU = nU)
          })), jU
        }(FU),
        uU = TU(TU({}, function(UU) {
          var jU = [],
            eU = null;
          return UU.forEach((function(UU) {
            var nU = Se(Qj.cssPrefix, UU);
            nU ? eU = nU : UU && jU.push(UU)
          })), {
            iconName: eU,
            rest: jU
          }
        }(OU)), {}, {
          prefix: Ze(KU, {
            family: qU
          })
        });
      return TU(TU(TU({}, uU), function(UU) {
        var jU = UU.values,
          eU = UU.family,
          nU = UU.canonical,
          FU = UU.givenPrefix,
          OU = void 0 === FU ? "" : FU,
          pU = UU.styles,
          KU = void 0 === pU ? {} : pU,
          TU = UU.config,
          wU = void 0 === TU ? {} : TU,
          qU = eU === rU,
          uU = jU.includes("fa-duotone") || jU.includes("fad"),
          AU = "duotone" === wU.familyDefault,
          lU = "fad" === nU.prefix || "fa-duotone" === nU.prefix;
        !qU && (uU || AU || lU) && (nU.prefix = "fad");
        (jU.includes("fa-brands") || jU.includes("fab")) && (nU.prefix = "fab");
        if (!nU.prefix && Ge.includes(eU)) {
          if (Object.keys(KU).find((function(UU) {
              return he.includes(UU)
            })) || wU.autoFetchSvg) {
            var JU = dU.get(eU).defaultShortPrefixId;
            nU.prefix = JU, nU.iconName = oe(nU.prefix, nU.iconName) || nU.iconName
          }
        }
        "fa" !== nU.prefix && "fa" !== OU || (nU.prefix = Be() || "fas");
        return nU
      }({
        values: UU,
        family: qU,
        styles: Je,
        config: Qj,
        canonical: uU,
        givenPrefix: nU
      })), function(UU, jU, eU) {
        var nU = eU.prefix,
          FU = eU.iconName;
        if (UU || !nU || !FU) return {
          prefix: nU,
          iconName: FU
        };
        var OU = "fa" === jU ? Ee(FU) : {},
          pU = oe(nU, FU);
        FU = OU.iconName || pU || FU, "far" !== (nU = OU.prefix || nU) || Je.far || !Je.fas || Qj.autoFetchSvg || (nU = "fas");
        return {
          prefix: nU,
          iconName: FU
        }
      }(eU, nU, uU))
    }
    var Ge = PU.filter((function(UU) {
        return UU !== ZU || UU !== rU
      })),
      he = Object.keys(wj).filter((function(UU) {
        return UU !== ZU
      })).map((function(UU) {
        return Object.keys(wj[UU])
      })).flat();
    var Ve = function() {
        return function(UU, jU, eU) {
          return jU && FU(UU.prototype, jU), eU && FU(UU, eU), Object.defineProperty(UU, "prototype", {
            writable: !1
          }), UU
        }((function UU() {
          ! function(UU, jU) {
            if (!(UU instanceof jU)) throw new TypeError("Cannot call a class as a function")
          }(this, UU), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var UU = this, jU = arguments.length, eU = new Array(jU), nU = 0; nU < jU; nU++) eU[nU] = arguments[nU];
            var FU = eU.reduce(this._pullDefinitions, {});
            Object.keys(FU).forEach((function(jU) {
              UU.definitions[jU] = TU(TU({}, UU.definitions[jU] || {}), FU[jU]), le(jU, FU[jU]);
              var eU = Bj[ZU][jU];
              eU && le(eU, FU[jU]), Ne()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(UU, jU) {
            var eU = jU.prefix && jU.iconName && jU.icon ? {
              0: jU
            } : jU;
            return Object.keys(eU).map((function(jU) {
              var nU = eU[jU],
                FU = nU.prefix,
                OU = nU.iconName,
                pU = nU.icon,
                KU = pU[2];
              UU[FU] || (UU[FU] = {}), KU.length > 0 && KU.forEach((function(jU) {
                "string" === typeof jU && (UU[FU][jU] = pU)
              })), UU[FU][OU] = pU
            })), UU
          }
        }])
      }(),
      ye = [],
      ie = {},
      ge = {},
      Qe = Object.keys(ge);

    function Ce(UU, jU) {
      for (var eU = arguments.length, nU = new Array(eU > 2 ? eU - 2 : 0), FU = 2; FU < eU; FU++) nU[FU - 2] = arguments[FU];
      return (ie[UU] || []).forEach((function(UU) {
        jU = UU.apply(null, [jU].concat(nU))
      })), jU
    }

    function me(UU) {
      for (var jU = arguments.length, eU = new Array(jU > 1 ? jU - 1 : 0), nU = 1; nU < jU; nU++) eU[nU - 1] = arguments[nU];
      (ie[UU] || []).forEach((function(UU) {
        UU.apply(null, eU)
      }))
    }

    function ke() {
      var UU = arguments[0],
        jU = Array.prototype.slice.call(arguments, 1);
      return ge[UU] ? ge[UU].apply(null, jU) : void 0
    }

    function se(UU) {
      "fa" === UU.prefix && (UU.prefix = "fas");
      var jU = UU.iconName,
        eU = UU.prefix || Be();
      if (jU) return jU = oe(eU, jU) || jU, we(be.definitions, eU, jU) || we(Fe.styles, eU, jU)
    }
    var be = new Ve,
      Me = {
        i2svg: function() {
          var UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return XU ? (me("beforeI2svg", UU), ke("pseudoElements2svg", UU), ke("i2svg", UU)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var UU, jU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            eU = jU.autoReplaceSvgRoot;
          !1 === Qj.autoReplaceSvg && (Qj.autoReplaceSvg = !0), Qj.observeMutations = !0, UU = function() {
            ve({
              autoReplaceSvgRoot: eU
            }), me("watch", jU)
          }, XU && (Ke ? setTimeout(UU, 0) : Oe.push(UU))
        }
      },
      xe = {
        noAuto: function() {
          Qj.autoReplaceSvg = !1, Qj.observeMutations = !1, me("noAuto")
        },
        config: Qj,
        dom: Me,
        parse: {
          icon: function(UU) {
            if (null === UU) return null;
            if ("object" === AU(UU) && UU.prefix && UU.iconName) return {
              prefix: UU.prefix,
              iconName: oe(UU.prefix, UU.iconName) || UU.iconName
            };
            if (Array.isArray(UU) && 2 === UU.length) {
              var jU = 0 === UU[1].indexOf("fa-") ? UU[1].slice(3) : UU[1],
                eU = Ze(UU[0]);
              return {
                prefix: eU,
                iconName: oe(eU, jU) || jU
              }
            }
            if ("string" === typeof UU && (UU.indexOf("".concat(Qj.cssPrefix, "-")) > -1 || UU.match(rj))) {
              var nU = Ie(UU.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: nU.prefix || Be(),
                iconName: oe(nU.prefix, nU.iconName) || nU.iconName
              }
            }
            if ("string" === typeof UU) {
              var FU = Be();
              return {
                prefix: FU,
                iconName: oe(FU, UU) || UU
              }
            }
          }
        },
        library: be,
        findIconDefinition: se,
        toHtml: Te
      },
      ve = function() {
        var UU = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          jU = void 0 === UU ? SU : UU;
        (Object.keys(Fe.styles).length > 0 || Qj.autoFetchSvg) && XU && Qj.autoReplaceSvg && xe.dom.i2svg({
          node: jU
        })
      };

    function Pe(UU, jU) {
      return Object.defineProperty(UU, "abstract", {
        get: jU
      }), Object.defineProperty(UU, "html", {
        get: function() {
          return UU.abstract.map((function(UU) {
            return Te(UU)
          }))
        }
      }), Object.defineProperty(UU, "node", {
        get: function() {
          if (XU) {
            var jU = SU.createElement("div");
            return jU.innerHTML = UU.html, jU.children
          }
        }
      }), UU
    }

    function de(UU) {
      var jU = UU.icons,
        eU = jU.main,
        nU = jU.mask,
        FU = UU.prefix,
        OU = UU.iconName,
        pU = UU.transform,
        KU = UU.symbol,
        wU = UU.maskId,
        qU = UU.extra,
        uU = UU.watchable,
        AU = void 0 !== uU && uU,
        lU = nU.found ? nU : eU,
        JU = lU.width,
        WU = lU.height,
        aU = [Qj.replacementClass, OU ? "".concat(Qj.cssPrefix, "-").concat(OU) : ""].filter((function(UU) {
          return -1 === qU.classes.indexOf(UU)
        })).filter((function(UU) {
          return "" !== UU || !!UU
        })).concat(qU.classes).join(" "),
        zU = {
          children: [],
          attributes: TU(TU({}, qU.attributes), {}, {
            "data-prefix": FU,
            "data-icon": OU,
            class: aU,
            role: qU.attributes.role || "img",
            viewBox: "0 0 ".concat(JU, " ").concat(WU)
          })
        };
      (function(UU) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(jU) {
          return jU in UU
        }))
      })(qU.attributes) || qU.attributes["aria-hidden"] || (zU.attributes["aria-hidden"] = "true"), AU && (zU.attributes[aj] = "");
      var fU = TU(TU({}, zU), {}, {
          prefix: FU,
          iconName: OU,
          main: eU,
          mask: nU,
          maskId: wU,
          transform: pU,
          symbol: KU,
          styles: TU({}, qU.styles)
        }),
        tU = nU.found && eU.found ? ke("generateAbstractMask", fU) || {
          children: [],
          attributes: {}
        } : ke("generateAbstractIcon", fU) || {
          children: [],
          attributes: {}
        },
        HU = tU.children,
        DU = tU.attributes;
      return fU.children = HU, fU.attributes = DU, KU ? function(UU) {
        var jU = UU.prefix,
          eU = UU.iconName,
          nU = UU.children,
          FU = UU.attributes,
          OU = UU.symbol,
          pU = !0 === OU ? "".concat(jU, "-").concat(Qj.cssPrefix, "-").concat(eU) : OU;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: TU(TU({}, FU), {}, {
              id: pU
            }),
            children: nU
          }]
        }]
      }(fU) : function(UU) {
        var jU = UU.children,
          eU = UU.main,
          nU = UU.mask,
          FU = UU.attributes,
          OU = UU.styles,
          pU = UU.transform;
        if (Pj(pU) && eU.found && !nU.found) {
          var KU = {
            x: eU.width / eU.height / 2,
            y: .5
          };
          FU.style = vj(TU(TU({}, OU), {}, {
            "transform-origin": "".concat(KU.x + pU.x / 16, "em ").concat(KU.y + pU.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: FU,
          children: jU
        }]
      }(fU)
    }

    function Un(UU) {
      var jU = UU.content,
        eU = UU.width,
        nU = UU.height,
        FU = UU.transform,
        OU = UU.extra,
        pU = UU.watchable,
        KU = void 0 !== pU && pU,
        wU = TU(TU({}, OU.attributes), {}, {
          class: OU.classes.join(" ")
        });
      KU && (wU[aj] = "");
      var qU = TU({}, OU.styles);
      Pj(FU) && (qU.transform = function(UU) {
        var jU = UU.transform,
          eU = UU.width,
          nU = void 0 === eU ? 16 : eU,
          FU = UU.height,
          OU = void 0 === FU ? 16 : FU,
          pU = UU.startCentered,
          KU = void 0 !== pU && pU,
          TU = "";
        return TU += KU && oU ? "translate(".concat(jU.x / mj - nU / 2, "em, ").concat(jU.y / mj - OU / 2, "em) ") : KU ? "translate(calc(-50% + ".concat(jU.x / mj, "em), calc(-50% + ").concat(jU.y / mj, "em)) ") : "translate(".concat(jU.x / mj, "em, ").concat(jU.y / mj, "em) "), TU += "scale(".concat(jU.size / mj * (jU.flipX ? -1 : 1), ", ").concat(jU.size / mj * (jU.flipY ? -1 : 1), ") "), TU + "rotate(".concat(jU.rotate, "deg) ")
      }({
        transform: FU,
        startCentered: !0,
        width: eU,
        height: nU
      }), qU["-webkit-transform"] = qU.transform);
      var uU = vj(qU);
      uU.length > 0 && (wU.style = uU);
      var AU = [];
      return AU.push({
        tag: "span",
        attributes: wU,
        children: [jU]
      }), AU
    }
    var jn = Fe.styles;

    function en(UU) {
      var jU = UU[0],
        eU = UU[1],
        nU = wU(UU.slice(4), 1)[0];
      return {
        found: !0,
        width: jU,
        height: eU,
        icon: Array.isArray(nU) ? {
          tag: "g",
          attributes: {
            class: "".concat(Qj.cssPrefix, "-").concat(hj.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(Qj.cssPrefix, "-").concat(hj.SECONDARY),
              fill: "currentColor",
              d: nU[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(Qj.cssPrefix, "-").concat(hj.PRIMARY),
              fill: "currentColor",
              d: nU[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: nU
          }
        }
      }
    }
    var nn = {
      found: !1,
      width: 512,
      height: 512
    };

    function Fn(UU, jU) {
      var eU = jU;
      return "fa" === jU && null !== Qj.styleDefault && (jU = Be()), new Promise((function(nU, FU) {
        if ("fa" === eU) {
          var OU = Ee(UU) || {};
          UU = OU.iconName || UU, jU = OU.prefix || jU
        }
        if (UU && jU && jn[jU] && jn[jU][UU]) return nU(en(jn[jU][UU]));
        ! function(UU, jU) {
          Lj || Qj.showMissingIcons || !UU || console.error('Icon with name "'.concat(UU, '" and prefix "').concat(jU, '" is missing.'))
        }(UU, jU), nU(TU(TU({}, nn), {}, {
          icon: Qj.showMissingIcons && UU && ke("missingIconAbstract") || {}
        }))
      }))
    }
    var On = function() {},
      pn = Qj.measurePerformance && NU && NU.mark && NU.measure ? NU : {
        mark: On,
        measure: On
      },
      Kn = 'FA "7.2.0"',
      Tn = function(UU) {
        pn.mark("".concat(Kn, " ").concat(UU, " ends")), pn.measure("".concat(Kn, " ").concat(UU), "".concat(Kn, " ").concat(UU, " begins"), "".concat(Kn, " ").concat(UU, " ends"))
      },
      wn = function(UU) {
        return pn.mark("".concat(Kn, " ").concat(UU, " begins")),
          function() {
            return Tn(UU)
          }
      },
      qn = function() {};

    function un(UU) {
      return "string" === typeof(UU.getAttribute ? UU.getAttribute(aj) : null)
    }

    function An(UU) {
      return SU.createElementNS("http://www.w3.org/2000/svg", UU)
    }

    function Jn(UU) {
      return SU.createElement(UU)
    }

    function Wn(UU) {
      var jU = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        eU = void 0 === jU ? "svg" === UU.tag ? An : Jn : jU;
      if ("string" === typeof UU) return SU.createTextNode(UU);
      var nU = eU(UU.tag);
      return Object.keys(UU.attributes || []).forEach((function(jU) {
        nU.setAttribute(jU, UU.attributes[jU])
      })), (UU.children || []).forEach((function(UU) {
        nU.appendChild(Wn(UU, {
          ceFn: eU
        }))
      })), nU
    }
    var an = {
      replace: function(UU) {
        var jU = UU[0];
        if (jU.parentNode)
          if (UU[1].forEach((function(UU) {
              jU.parentNode.insertBefore(Wn(UU), jU)
            })), null === jU.getAttribute(aj) && Qj.keepOriginalSource) {
            var eU = SU.createComment(function(UU) {
              var jU = " ".concat(UU.outerHTML, " ");
              return "".concat(jU, "Font Awesome fontawesome.com ")
            }(jU));
            jU.parentNode.replaceChild(eU, jU)
          } else jU.remove()
      },
      nest: function(UU) {
        var jU = UU[0],
          eU = UU[1];
        if (~Mj(jU).indexOf(Qj.replacementClass)) return an.replace(UU);
        var nU = new RegExp("".concat(Qj.cssPrefix, "-.*"));
        if (delete eU[0].attributes.id, eU[0].attributes.class) {
          var FU = eU[0].attributes.class.split(" ").reduce((function(UU, jU) {
            return jU === Qj.replacementClass || jU.match(nU) ? UU.toSvg.push(jU) : UU.toNode.push(jU), UU
          }), {
            toNode: [],
            toSvg: []
          });
          eU[0].attributes.class = FU.toSvg.join(" "), 0 === FU.toNode.length ? jU.removeAttribute("class") : jU.setAttribute("class", FU.toNode.join(" "))
        }
        var OU = eU.map((function(UU) {
          return Te(UU)
        })).join("\n");
        jU.setAttribute(aj, ""), jU.innerHTML = OU
      }
    };

    function zn(UU) {
      UU()
    }

    function fn(UU, jU) {
      var eU = "function" === typeof jU ? jU : qn;
      if (0 === UU.length) eU();
      else {
        var nU = zn;
        "async" === Qj.mutateApproach && (nU = LU.requestAnimationFrame || zn), nU((function() {
          var jU = !0 === Qj.autoReplaceSvg ? an.replace : an[Qj.autoReplaceSvg] || an.replace,
            nU = wn("mutate");
          UU.map(jU), nU(), eU()
        }))
      }
    }
    var tn = !1;

    function Hn() {
      tn = !0
    }

    function Dn() {
      tn = !1
    }
    var Rn = null;

    function Ln(UU) {
      if (cU && Qj.observeMutations) {
        var jU = UU.treeCallback,
          eU = void 0 === jU ? qn : jU,
          nU = UU.nodeCallback,
          FU = void 0 === nU ? qn : nU,
          OU = UU.pseudoElementsCallback,
          pU = void 0 === OU ? qn : OU,
          KU = UU.observeMutationsRoot,
          TU = void 0 === KU ? SU : KU;
        Rn = new cU((function(UU) {
          if (!tn) {
            var jU = Be();
            bj(UU).forEach((function(UU) {
              if ("childList" === UU.type && UU.addedNodes.length > 0 && !un(UU.addedNodes[0]) && (Qj.searchPseudoElements && pU(UU.target), eU(UU.target)), "attributes" === UU.type && UU.target.parentNode && Qj.searchPseudoElements && pU([UU.target], !0), "attributes" === UU.type && un(UU.target) && ~Gj.indexOf(UU.attributeName))
                if ("class" === UU.attributeName && function(UU) {
                    var jU = UU.getAttribute ? UU.getAttribute(fj) : null,
                      eU = UU.getAttribute ? UU.getAttribute(tj) : null;
                    return jU && eU
                  }(UU.target)) {
                  var nU = Ie(Mj(UU.target)),
                    OU = nU.prefix,
                    KU = nU.iconName;
                  UU.target.setAttribute(fj, OU || jU), KU && UU.target.setAttribute(tj, KU)
                } else(TU = UU.target) && TU.classList && TU.classList.contains && TU.classList.contains(Qj.replacementClass) && FU(UU.target);
              var TU
            }))
          }
        })), XU && Rn.observe(TU, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function Sn(UU) {
      var jU, eU, nU = UU.getAttribute("data-prefix"),
        FU = UU.getAttribute("data-icon"),
        OU = void 0 !== UU.innerText ? UU.innerText.trim() : "",
        pU = Ie(Mj(UU));
      return pU.prefix || (pU.prefix = Be()), nU && FU && (pU.prefix = nU, pU.iconName = FU), pU.iconName && pU.prefix || (pU.prefix && OU.length > 0 && (pU.iconName = (jU = pU.prefix, eU = UU.innerText, (He[jU] || {})[eU] || Xe(pU.prefix, ue(UU.innerText)))), !pU.iconName && Qj.autoFetchSvg && UU.firstChild && UU.firstChild.nodeType === Node.TEXT_NODE && (pU.iconName = UU.firstChild.data)), pU
    }

    function cn(UU) {
      var jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        eU = Sn(UU),
        nU = eU.iconName,
        FU = eU.prefix,
        OU = eU.rest,
        pU = function(UU) {
          return bj(UU.attributes).reduce((function(UU, jU) {
            return "class" !== UU.name && "style" !== UU.name && (UU[jU.name] = jU.value), UU
          }), {})
        }(UU),
        KU = Ce("parseNodeAttributes", {}, UU),
        wU = jU.styleParser ? function(UU) {
          var jU = UU.getAttribute("style"),
            eU = [];
          return jU && (eU = jU.split(";").reduce((function(UU, jU) {
            var eU = jU.split(":"),
              nU = eU[0],
              FU = eU.slice(1);
            return nU && FU.length > 0 && (UU[nU] = FU.join(":").trim()), UU
          }), {})), eU
        }(UU) : [];
      return TU({
        iconName: nU,
        prefix: FU,
        transform: kj,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: OU,
          styles: wU,
          attributes: pU
        }
      }, KU)
    }
    var Nn = Fe.styles;

    function Xn(UU) {
      var jU = "nest" === Qj.autoReplaceSvg ? cn(UU, {
        styleParser: !1
      }) : cn(UU);
      return ~jU.extra.classes.indexOf(Yj) ? ke("generateLayersText", UU, jU) : ke("generateSvgReplacementMutation", UU, jU)
    }

    function En(UU) {
      var jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!XU) return Promise.resolve();
      var eU = SU.documentElement.classList,
        nU = function(UU) {
          return eU.add("".concat(Hj, "-").concat(UU))
        },
        FU = function(UU) {
          return eU.remove("".concat(Hj, "-").concat(UU))
        },
        OU = Qj.autoFetchSvg ? [].concat(qU(Uj), qU(qj)) : BU.concat(Object.keys(Nn));
      OU.includes("fa") || OU.push("fa");
      var pU = [".".concat(Yj, ":not([").concat(aj, "])")].concat(OU.map((function(UU) {
        return ".".concat(UU, ":not([").concat(aj, "])")
      }))).join(", ");
      if (0 === pU.length) return Promise.resolve();
      var KU = [];
      try {
        KU = bj(UU.querySelectorAll(pU))
      } catch (uU) {}
      if (!(KU.length > 0)) return Promise.resolve();
      nU("pending"), FU("complete");
      var TU = wn("onTree"),
        wU = KU.reduce((function(UU, jU) {
          try {
            var eU = Xn(jU);
            eU && UU.push(eU)
          } catch (uU) {
            Lj || "MissingIcon" === uU.name && console.error(uU)
          }
          return UU
        }), []);
      return new Promise((function(UU, eU) {
        Promise.all(wU).then((function(eU) {
          fn(eU, (function() {
            nU("active"), nU("complete"), FU("pending"), "function" === typeof jU && jU(), TU(), UU()
          }))
        })).catch((function(UU) {
          TU(), eU(UU)
        }))
      }))
    }

    function Bn(UU) {
      var jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      Xn(UU).then((function(UU) {
        UU && fn([UU], jU)
      }))
    }
    var Zn = function(UU) {
        var jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          eU = jU.transform,
          nU = void 0 === eU ? kj : eU,
          FU = jU.symbol,
          OU = void 0 !== FU && FU,
          pU = jU.mask,
          KU = void 0 === pU ? null : pU,
          wU = jU.maskId,
          qU = void 0 === wU ? null : wU,
          uU = jU.classes,
          AU = void 0 === uU ? [] : uU,
          lU = jU.attributes,
          JU = void 0 === lU ? {} : lU,
          WU = jU.styles,
          aU = void 0 === WU ? {} : WU;
        if (UU) {
          var zU = UU.prefix,
            fU = UU.iconName,
            tU = UU.icon;
          return Pe(TU({
            type: "icon"
          }, UU), (function() {
            return me("beforeDOMElementCreation", {
              iconDefinition: UU,
              params: jU
            }), de({
              icons: {
                main: en(tU),
                mask: KU ? en(KU.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: zU,
              iconName: fU,
              transform: TU(TU({}, kj), nU),
              symbol: OU,
              maskId: qU,
              extra: {
                attributes: JU,
                styles: aU,
                classes: AU
              }
            })
          }))
        }
      },
      rn = {
        mixout: function() {
          return {
            icon: (UU = Zn, function(jU) {
              var eU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                nU = (jU || {}).icon ? jU : se(jU || {}),
                FU = eU.mask;
              return FU && (FU = (FU || {}).icon ? FU : se(FU || {})), UU(nU, TU(TU({}, eU), {}, {
                mask: FU
              }))
            })
          };
          var UU
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(UU) {
              return UU.treeCallback = En, UU.nodeCallback = Bn, UU
            }
          }
        },
        provides: function(UU) {
          UU.i2svg = function(UU) {
            var jU = UU.node,
              eU = void 0 === jU ? SU : jU,
              nU = UU.callback;
            return En(eU, void 0 === nU ? function() {} : nU)
          }, UU.generateSvgReplacementMutation = function(UU, jU) {
            var eU = jU.iconName,
              nU = jU.prefix,
              FU = jU.transform,
              OU = jU.symbol,
              pU = jU.mask,
              KU = jU.maskId,
              TU = jU.extra;
            return new Promise((function(jU, qU) {
              Promise.all([Fn(eU, nU), pU.iconName ? Fn(pU.iconName, pU.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(pU) {
                var qU = wU(pU, 2),
                  uU = qU[0],
                  AU = qU[1];
                jU([UU, de({
                  icons: {
                    main: uU,
                    mask: AU
                  },
                  prefix: nU,
                  iconName: eU,
                  transform: FU,
                  symbol: OU,
                  maskId: KU,
                  extra: TU,
                  watchable: !0
                })])
              })).catch(qU)
            }))
          }, UU.generateAbstractIcon = function(UU) {
            var jU, eU = UU.children,
              nU = UU.attributes,
              FU = UU.main,
              OU = UU.transform,
              pU = vj(UU.styles);
            return pU.length > 0 && (nU.style = pU), Pj(OU) && (jU = ke("generateAbstractTransformGrouping", {
              main: FU,
              transform: OU,
              containerWidth: FU.width,
              iconWidth: FU.width
            })), eU.push(jU || FU.icon), {
              children: eU,
              attributes: nU
            }
          }
        }
      },
      Yn = {
        mixout: function() {
          return {
            layer: function(UU) {
              var jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                eU = jU.classes,
                nU = void 0 === eU ? [] : eU;
              return Pe({
                type: "layer"
              }, (function() {
                me("beforeDOMElementCreation", {
                  assembler: UU,
                  params: jU
                });
                var eU = [];
                return UU((function(UU) {
                  Array.isArray(UU) ? UU.map((function(UU) {
                    eU = eU.concat(UU.abstract)
                  })) : eU = eU.concat(UU.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(Qj.cssPrefix, "-layers")].concat(qU(nU)).join(" ")
                  },
                  children: eU
                }]
              }))
            }
          }
        }
      },
      In = {
        mixout: function() {
          return {
            counter: function(UU) {
              var jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                eU = jU.title,
                nU = void 0 === eU ? null : eU,
                FU = jU.classes,
                OU = void 0 === FU ? [] : FU,
                pU = jU.attributes,
                KU = void 0 === pU ? {} : pU,
                wU = jU.styles,
                uU = void 0 === wU ? {} : wU;
              return Pe({
                type: "counter",
                content: UU
              }, (function() {
                return me("beforeDOMElementCreation", {
                    content: UU,
                    params: jU
                  }),
                  function(UU) {
                    var jU = UU.content,
                      eU = UU.extra,
                      nU = TU(TU({}, eU.attributes), {}, {
                        class: eU.classes.join(" ")
                      }),
                      FU = vj(eU.styles);
                    FU.length > 0 && (nU.style = FU);
                    var OU = [];
                    return OU.push({
                      tag: "span",
                      attributes: nU,
                      children: [jU]
                    }), OU
                  }({
                    content: UU.toString(),
                    title: nU,
                    extra: {
                      attributes: KU,
                      styles: uU,
                      classes: ["".concat(Qj.cssPrefix, "-layers-counter")].concat(qU(OU))
                    }
                  })
              }))
            }
          }
        }
      },
      Gn = {
        mixout: function() {
          return {
            text: function(UU) {
              var jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                eU = jU.transform,
                nU = void 0 === eU ? kj : eU,
                FU = jU.classes,
                OU = void 0 === FU ? [] : FU,
                pU = jU.attributes,
                KU = void 0 === pU ? {} : pU,
                wU = jU.styles,
                uU = void 0 === wU ? {} : wU;
              return Pe({
                type: "text",
                content: UU
              }, (function() {
                return me("beforeDOMElementCreation", {
                  content: UU,
                  params: jU
                }), Un({
                  content: UU,
                  transform: TU(TU({}, kj), nU),
                  extra: {
                    attributes: KU,
                    styles: uU,
                    classes: ["".concat(Qj.cssPrefix, "-layers-text")].concat(qU(OU))
                  }
                })
              }))
            }
          }
        },
        provides: function(UU) {
          UU.generateLayersText = function(UU, jU) {
            var eU = jU.transform,
              nU = jU.extra,
              FU = null,
              OU = null;
            if (oU) {
              var pU = parseInt(getComputedStyle(UU).fontSize, 10),
                KU = UU.getBoundingClientRect();
              FU = KU.width / pU, OU = KU.height / pU
            }
            return Promise.resolve([UU, Un({
              content: UU.innerHTML,
              width: FU,
              height: OU,
              transform: eU,
              extra: nU,
              watchable: !0
            })])
          }
        }
      },
      hn = new RegExp('"', "ug"),
      Vn = [1105920, 1112319],
      yn = TU(TU(TU(TU({}, {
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
      gn = Object.keys(yn).reduce((function(UU, jU) {
        return UU[jU.toLowerCase()] = yn[jU], UU
      }), {}),
      Qn = Object.keys(gn).reduce((function(UU, jU) {
        var eU = gn[jU];
        return UU[jU] = eU[900] || qU(Object.entries(eU))[0][1], UU
      }), {});

    function Cn(UU, jU) {
      var eU = "".concat("data-fa-pseudo-element-pending").concat(jU.replace(":", "-"));
      return new Promise((function(nU, FU) {
        if (null !== UU.getAttribute(eU)) return nU();
        var OU = bj(UU.children).filter((function(UU) {
            return UU.getAttribute(zj) === jU
          }))[0],
          pU = LU.getComputedStyle(UU, jU),
          KU = pU.getPropertyValue("font-family"),
          wU = KU.match(Ij),
          uU = pU.getPropertyValue("font-weight"),
          AU = pU.getPropertyValue("content");
        if (OU && !wU) return UU.removeChild(OU), nU();
        if (wU && "none" !== AU && "" !== AU) {
          var lU = pU.getPropertyValue("content"),
            JU = function(UU, jU) {
              var eU = UU.replace(/^['"]|['"]$/g, "").toLowerCase(),
                nU = parseInt(jU),
                FU = isNaN(nU) ? "normal" : nU;
              return (gn[eU] || {})[FU] || Qn[eU]
            }(KU, uU),
            WU = function(UU) {
              return ue(qU(UU.replace(hn, ""))[0] || "")
            }(lU),
            aU = wU[0].startsWith("FontAwesome"),
            zU = function(UU) {
              var jU = UU.getPropertyValue("font-feature-settings").includes("ss01"),
                eU = UU.getPropertyValue("content").replace(hn, ""),
                nU = eU.codePointAt(0),
                FU = nU >= Vn[0] && nU <= Vn[1],
                OU = 2 === eU.length && eU[0] === eU[1];
              return FU || OU || jU
            }(pU),
            fU = Xe(JU, WU),
            tU = fU;
          if (aU) {
            var HU = function(UU) {
              var jU = Re[UU],
                eU = Xe("fas", UU);
              return jU || (eU ? {
                prefix: "fas",
                iconName: eU
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(WU);
            HU.iconName && HU.prefix && (fU = HU.iconName, JU = HU.prefix)
          }
          if (!fU || zU || OU && OU.getAttribute(fj) === JU && OU.getAttribute(tj) === tU) nU();
          else {
            UU.setAttribute(eU, tU), OU && UU.removeChild(OU);
            var DU = {
                iconName: null,
                prefix: null,
                transform: kj,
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
              RU = DU.extra;
            RU.attributes[zj] = jU, Fn(fU, JU).then((function(FU) {
              var OU = de(TU(TU({}, DU), {}, {
                  icons: {
                    main: FU,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: JU,
                  iconName: tU,
                  extra: RU,
                  watchable: !0
                })),
                pU = SU.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === jU ? UU.insertBefore(pU, UU.firstChild) : UU.appendChild(pU), pU.outerHTML = OU.map((function(UU) {
                return Te(UU)
              })).join("\n"), UU.removeAttribute(eU), nU()
            })).catch(FU)
          }
        } else nU()
      }))
    }

    function mn(UU) {
      return Promise.all([Cn(UU, "::before"), Cn(UU, "::after")])
    }

    function kn(UU) {
      return UU.parentNode !== document.head && !~Dj.indexOf(UU.tagName.toUpperCase()) && !UU.getAttribute(zj) && (!UU.parentNode || "svg" !== UU.parentNode.tagName)
    }
    var sn = function(UU) {
        return !!UU && Rj.some((function(jU) {
          return UU.includes(jU)
        }))
      },
      bn = function(UU) {
        if (!UU) return [];
        var jU = new Set,
          eU = UU.split(/,(?![^()]*\))/).map((function(UU) {
            return UU.trim()
          }));
        eU = eU.flatMap((function(UU) {
          return UU.includes("(") ? UU : UU.split(",").map((function(UU) {
            return UU.trim()
          }))
        }));
        var nU, FU = OU(eU);
        try {
          for (FU.s(); !(nU = FU.n()).done;) {
            var pU = nU.value;
            if (sn(pU)) {
              var KU = Rj.reduce((function(UU, jU) {
                return UU.replace(jU, "")
              }), pU);
              "" !== KU && "*" !== KU && jU.add(KU)
            }
          }
        } catch (TU) {
          FU.e(TU)
        } finally {
          FU.f()
        }
        return jU
      };

    function Mn(UU) {
      if (XU) {
        var jU;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) jU = UU;
        else if (Qj.searchPseudoElementsFullScan) jU = UU.querySelectorAll("*");
        else {
          var eU, nU = new Set,
            FU = OU(document.styleSheets);
          try {
            for (FU.s(); !(eU = FU.n()).done;) {
              var pU = eU.value;
              try {
                var KU, TU = OU(pU.cssRules);
                try {
                  for (TU.s(); !(KU = TU.n()).done;) {
                    var wU, qU = KU.value,
                      uU = OU(bn(qU.selectorText));
                    try {
                      for (uU.s(); !(wU = uU.n()).done;) {
                        var AU = wU.value;
                        nU.add(AU)
                      }
                    } catch (JU) {
                      uU.e(JU)
                    } finally {
                      uU.f()
                    }
                  }
                } catch (JU) {
                  TU.e(JU)
                } finally {
                  TU.f()
                }
              } catch (WU) {
                Qj.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(pU.href, " (").concat(WU.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (JU) {
            FU.e(JU)
          } finally {
            FU.f()
          }
          if (!nU.size) return;
          var lU = Array.from(nU).join(", ");
          try {
            jU = UU.querySelectorAll(lU)
          } catch (aU) {}
        }
        return new Promise((function(UU, eU) {
          var nU = bj(jU).filter(kn).map(mn),
            FU = wn("searchPseudoElements");
          Hn(), Promise.all(nU).then((function() {
            FU(), Dn(), UU()
          })).catch((function() {
            FU(), Dn(), eU()
          }))
        }))
      }
    }
    var xn = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(UU) {
              return UU.pseudoElementsCallback = Mn, UU
            }
          }
        },
        provides: function(UU) {
          UU.pseudoElements2svg = function(UU) {
            var jU = UU.node,
              eU = void 0 === jU ? SU : jU;
            Qj.searchPseudoElements && Mn(eU)
          }
        }
      },
      vn = !1,
      Pn = function(UU) {
        return UU.toLowerCase().split(" ").reduce((function(UU, jU) {
          var eU = jU.toLowerCase().split("-"),
            nU = eU[0],
            FU = eU.slice(1).join("-");
          if (nU && "h" === FU) return UU.flipX = !0, UU;
          if (nU && "v" === FU) return UU.flipY = !0, UU;
          if (FU = parseFloat(FU), isNaN(FU)) return UU;
          switch (nU) {
            case "grow":
              UU.size = UU.size + FU;
              break;
            case "shrink":
              UU.size = UU.size - FU;
              break;
            case "left":
              UU.x = UU.x - FU;
              break;
            case "right":
              UU.x = UU.x + FU;
              break;
            case "up":
              UU.y = UU.y - FU;
              break;
            case "down":
              UU.y = UU.y + FU;
              break;
            case "rotate":
              UU.rotate = UU.rotate + FU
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
      dn = {
        mixout: function() {
          return {
            parse: {
              transform: function(UU) {
                return Pn(UU)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(UU, jU) {
              var eU = jU.getAttribute("data-fa-transform");
              return eU && (UU.transform = Pn(eU)), UU
            }
          }
        },
        provides: function(UU) {
          UU.generateAbstractTransformGrouping = function(UU) {
            var jU = UU.main,
              eU = UU.transform,
              nU = UU.containerWidth,
              FU = UU.iconWidth,
              OU = {
                transform: "translate(".concat(nU / 2, " 256)")
              },
              pU = "translate(".concat(32 * eU.x, ", ").concat(32 * eU.y, ") "),
              KU = "scale(".concat(eU.size / 16 * (eU.flipX ? -1 : 1), ", ").concat(eU.size / 16 * (eU.flipY ? -1 : 1), ") "),
              wU = "rotate(".concat(eU.rotate, " 0 0)"),
              qU = {
                outer: OU,
                inner: {
                  transform: "".concat(pU, " ").concat(KU, " ").concat(wU)
                },
                path: {
                  transform: "translate(".concat(FU / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: TU({}, qU.outer),
              children: [{
                tag: "g",
                attributes: TU({}, qU.inner),
                children: [{
                  tag: jU.icon.tag,
                  children: jU.icon.children,
                  attributes: TU(TU({}, jU.icon.attributes), qU.path)
                }]
              }]
            }
          }
        }
      },
      UF = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function jF(UU) {
      var jU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return UU.attributes && (UU.attributes.fill || jU) && (UU.attributes.fill = "black"), UU
    }
    var eF = {
        hooks: function() {
          return {
            parseNodeAttributes: function(UU, jU) {
              var eU = jU.getAttribute("data-fa-mask"),
                nU = eU ? Ie(eU.split(" ").map((function(UU) {
                  return UU.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return nU.prefix || (nU.prefix = Be()), UU.mask = nU, UU.maskId = jU.getAttribute("data-fa-mask-id"), UU
            }
          }
        },
        provides: function(UU) {
          UU.generateAbstractMask = function(UU) {
            var jU, eU = UU.children,
              nU = UU.attributes,
              FU = UU.main,
              OU = UU.mask,
              pU = UU.maskId,
              KU = UU.transform,
              wU = FU.width,
              qU = FU.icon,
              uU = OU.width,
              AU = OU.icon,
              lU = function(UU) {
                var jU = UU.transform,
                  eU = UU.containerWidth,
                  nU = UU.iconWidth,
                  FU = {
                    transform: "translate(".concat(eU / 2, " 256)")
                  },
                  OU = "translate(".concat(32 * jU.x, ", ").concat(32 * jU.y, ") "),
                  pU = "scale(".concat(jU.size / 16 * (jU.flipX ? -1 : 1), ", ").concat(jU.size / 16 * (jU.flipY ? -1 : 1), ") "),
                  KU = "rotate(".concat(jU.rotate, " 0 0)");
                return {
                  outer: FU,
                  inner: {
                    transform: "".concat(OU, " ").concat(pU, " ").concat(KU)
                  },
                  path: {
                    transform: "translate(".concat(nU / 2 * -1, " -256)")
                  }
                }
              }({
                transform: KU,
                containerWidth: uU,
                iconWidth: wU
              }),
              JU = {
                tag: "rect",
                attributes: TU(TU({}, UF), {}, {
                  fill: "white"
                })
              },
              WU = qU.children ? {
                children: qU.children.map(jF)
              } : {},
              aU = {
                tag: "g",
                attributes: TU({}, lU.inner),
                children: [jF(TU({
                  tag: qU.tag,
                  attributes: TU(TU({}, qU.attributes), lU.path)
                }, WU))]
              },
              zU = {
                tag: "g",
                attributes: TU({}, lU.outer),
                children: [aU]
              },
              fU = "mask-".concat(pU || sj()),
              tU = "clip-".concat(pU || sj()),
              HU = {
                tag: "mask",
                attributes: TU(TU({}, UF), {}, {
                  id: fU,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [JU, zU]
              },
              DU = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: tU
                  },
                  children: (jU = AU, "g" === jU.tag ? jU.children : [jU])
                }, HU]
              };
            return eU.push(DU, {
              tag: "rect",
              attributes: TU({
                fill: "currentColor",
                "clip-path": "url(#".concat(tU, ")"),
                mask: "url(#".concat(fU, ")")
              }, UF)
            }), {
              children: eU,
              attributes: nU
            }
          }
        }
      },
      nF = {
        provides: function(UU) {
          var jU = !1;
          LU.matchMedia && (jU = LU.matchMedia("(prefers-reduced-motion: reduce)").matches), UU.missingIconAbstract = function() {
            var UU = [],
              eU = {
                fill: "currentColor"
              },
              nU = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            UU.push({
              tag: "path",
              attributes: TU(TU({}, eU), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var FU = TU(TU({}, nU), {}, {
                attributeName: "opacity"
              }),
              OU = {
                tag: "circle",
                attributes: TU(TU({}, eU), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return jU || OU.children.push({
              tag: "animate",
              attributes: TU(TU({}, nU), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: TU(TU({}, FU), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), UU.push(OU), UU.push({
              tag: "path",
              attributes: TU(TU({}, eU), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: jU ? [] : [{
                tag: "animate",
                attributes: TU(TU({}, FU), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), jU || UU.push({
              tag: "path",
              attributes: TU(TU({}, eU), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: TU(TU({}, FU), {}, {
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
    ! function(UU, jU) {
      var eU = jU.mixoutsTo;
      ye = UU, ie = {}, Object.keys(ge).forEach((function(UU) {
        -1 === Qe.indexOf(UU) && delete ge[UU]
      })), ye.forEach((function(UU) {
        var jU = UU.mixout ? UU.mixout() : {};
        if (Object.keys(jU).forEach((function(UU) {
            "function" === typeof jU[UU] && (eU[UU] = jU[UU]), "object" === AU(jU[UU]) && Object.keys(jU[UU]).forEach((function(nU) {
              eU[UU] || (eU[UU] = {}), eU[UU][nU] = jU[UU][nU]
            }))
          })), UU.hooks) {
          var nU = UU.hooks();
          Object.keys(nU).forEach((function(UU) {
            ie[UU] || (ie[UU] = []), ie[UU].push(nU[UU])
          }))
        }
        UU.provides && UU.provides(ge)
      }))
    }([ee, rn, Yn, In, Gn, xn, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              Hn(), vn = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            Ln(Ce("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            Rn && Rn.disconnect()
          },
          watch: function(UU) {
            var jU = UU.observeMutationsRoot;
            vn ? Dn() : Ln(Ce("mutationObserverCallbacks", {
              observeMutationsRoot: jU
            }))
          }
        }
      }
    }, dn, eF, nF, {
      hooks: function() {
        return {
          parseNodeAttributes: function(UU, jU) {
            var eU = jU.getAttribute("data-fa-symbol"),
              nU = null !== eU && ("" === eU || eU);
            return UU.symbol = nU, UU
          }
        }
      }
    }], {
      mixoutsTo: xe
    });
    var FF = xe.noAuto,
      OF = xe.config,
      pF = xe.library,
      KF = xe.dom,
      TF = xe.parse,
      wF = xe.findIconDefinition,
      qF = xe.toHtml,
      uF = xe.icon,
      AF = xe.layer,
      lF = xe.text,
      JF = xe.counter
  },
  10593: UU => {
    UU.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);