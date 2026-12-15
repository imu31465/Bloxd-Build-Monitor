/*! For license information please see f5x29.fa-renderer.0408e30d.chunk.js.LICENSE.txt */
export const id = 43;
export const ids = [43];
export const modules = {
  9687: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      FontAwesomeIcon: () => ID
    });
    var kD = FD(9685),
      sD = FD(7727),
      UD = FD.n(sD),
      xD = FD(66);

    function dD(DD, JD) {
      (null == JD || JD > DD.length) && (JD = DD.length);
      for (var FD = 0, kD = Array(JD); FD < JD; FD++) kD[FD] = DD[FD];
      return kD
    }

    function uD(DD, JD, FD) {
      return (JD = function(DD) {
        var JD = function(DD, JD) {
          if ("object" != typeof DD || !DD) return DD;
          var FD = DD[Symbol.toPrimitive];
          if (void 0 !== FD) {
            var kD = FD.call(DD, JD || "default");
            if ("object" != typeof kD) return kD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JD ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == typeof JD ? JD : JD + ""
      }(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function pD(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function zD(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? pD(Object(FD), !0).forEach((function(JD) {
          uD(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : pD(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function jD(DD, JD) {
      return function(DD) {
        if (Array.isArray(DD)) return DD
      }(DD) || function(DD, JD) {
        var FD = null == DD ? null : "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
        if (null != FD) {
          var kD, sD, UD, xD, dD = [],
            uD = !0,
            pD = !1;
          try {
            if (UD = (FD = FD.call(DD)).next, 0 === JD) {
              if (Object(FD) !== FD) return;
              uD = !1
            } else
              for (; !(uD = (kD = UD.call(FD)).done) && (dD.push(kD.value), dD.length !== JD); uD = !0);
          } catch (DD) {
            pD = !0, sD = DD
          } finally {
            try {
              if (!uD && null != FD.return && (xD = FD.return(), Object(xD) !== xD)) return
            } finally {
              if (pD) throw sD
            }
          }
          return dD
        }
      }(DD, JD) || yD(DD, JD) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function tD(DD) {
      return function(DD) {
        if (Array.isArray(DD)) return dD(DD)
      }(DD) || function(DD) {
        if ("undefined" != typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
      }(DD) || yD(DD) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function eD(DD) {
      return eD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, eD(DD)
    }

    function yD(DD, JD) {
      if (DD) {
        if ("string" == typeof DD) return dD(DD, JD);
        var FD = {}.toString.call(DD).slice(8, -1);
        return "Object" === FD && DD.constructor && (FD = DD.constructor.name), "Map" === FD || "Set" === FD ? Array.from(DD) : "Arguments" === FD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FD) ? dD(DD, JD) : void 0
      }
    }
    var hD;
    try {
      var rD = FD(9690);
      hD = rD.version
    } catch (CD) {
      hD = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function GD(DD) {
      var JD = DD.beat,
        FD = DD.fade,
        kD = DD.beatFade,
        sD = DD.bounce,
        UD = DD.shake,
        xD = DD.flash,
        dD = DD.spin,
        pD = DD.spinPulse,
        zD = DD.spinReverse,
        tD = DD.pulse,
        eD = DD.fixedWidth,
        yD = DD.inverse,
        rD = DD.border,
        GD = DD.listItem,
        BD = DD.flip,
        LD = DD.size,
        SD = DD.rotation,
        fD = DD.pull,
        nD = DD.swapOpacity,
        qD = DD.rotateBy,
        ID = DD.widthAuto,
        cD = function(DD, JD) {
          for (var FD = jD(DD.split("-"), 2), kD = FD[0], sD = FD[1], UD = jD(JD.split("-"), 2), xD = UD[0], dD = UD[1], uD = kD.split("."), pD = xD.split("."), zD = 0; zD < Math.max(uD.length, pD.length); zD++) {
            var tD = uD[zD] || "0",
              eD = pD[zD] || "0",
              yD = parseInt(tD, 10),
              hD = parseInt(eD, 10);
            if (yD !== hD) return yD > hD
          }
          for (var rD = 0; rD < Math.max(uD.length, pD.length); rD++) {
            var GD = uD[rD] || "0",
              BD = pD[rD] || "0";
            if (GD !== BD && GD.length !== BD.length) return GD.length < BD.length
          }
          return !(sD && !dD)
        }(hD, "7.0.0"),
        CD = uD(uD(uD(uD(uD(uD({
          "fa-beat": JD,
          "fa-fade": FD,
          "fa-beat-fade": kD,
          "fa-bounce": sD,
          "fa-shake": UD,
          "fa-flash": xD,
          "fa-spin": dD,
          "fa-spin-reverse": zD,
          "fa-spin-pulse": pD,
          "fa-pulse": tD,
          "fa-fw": eD,
          "fa-inverse": yD,
          "fa-border": rD,
          "fa-li": GD,
          "fa-flip": !0 === BD,
          "fa-flip-horizontal": "horizontal" === BD || "both" === BD,
          "fa-flip-vertical": "vertical" === BD || "both" === BD
        }, "fa-".concat(LD), "undefined" !== typeof LD && null !== LD), "fa-rotate-".concat(SD), "undefined" !== typeof SD && null !== SD && 0 !== SD), "fa-pull-".concat(fD), "undefined" !== typeof fD && null !== fD), "fa-swap-opacity", nD), "fa-rotate-by", cD && qD), "fa-width-auto", cD && ID);
      return Object.keys(CD).map((function(DD) {
        return CD[DD] ? DD : null
      })).filter((function(DD) {
        return DD
      }))
    }

    function BD(DD) {
      return JD = DD, (JD -= 0) === JD ? DD : (DD = DD.replace(/[\-_\s]+(.)?/g, (function(DD, JD) {
        return JD ? JD.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + DD.substr(1);
      var JD
    }
    var LD = ["style"];
    var SD = !1;
    try {
      SD = !0
    } catch (CD) {}

    function fD(DD) {
      return DD && "object" === eD(DD) && DD.prefix && DD.iconName && DD.icon ? DD : kD.parse.icon ? kD.parse.icon(DD) : null === DD ? null : DD && "object" === eD(DD) && DD.prefix && DD.iconName ? DD : Array.isArray(DD) && 2 === DD.length ? {
        prefix: DD[0],
        iconName: DD[1]
      } : "string" === typeof DD ? {
        prefix: "fas",
        iconName: DD
      } : void 0
    }

    function nD(DD, JD) {
      return Array.isArray(JD) && JD.length > 0 || !Array.isArray(JD) && JD ? uD({}, DD, JD) : {}
    }
    var qD = {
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
      ID = xD.forwardRef((function(DD, JD) {
        var FD = zD(zD({}, qD), DD),
          sD = FD.icon,
          UD = FD.mask,
          xD = FD.symbol,
          dD = FD.className,
          uD = FD.title,
          pD = FD.titleId,
          jD = FD.maskId,
          eD = fD(sD),
          yD = nD("classes", [].concat(tD(GD(FD)), tD((dD || "").split(" ")))),
          hD = nD("transform", "string" === typeof FD.transform ? kD.parse.transform(FD.transform) : FD.transform),
          rD = nD("mask", fD(UD)),
          BD = (0, kD.icon)(eD, zD(zD(zD(zD({}, yD), hD), rD), {}, {
            symbol: xD,
            title: uD,
            titleId: pD,
            maskId: jD
          }));
        if (!BD) return function() {
          var DD;
          !SD && console && "function" === typeof console.error && (DD = console).error.apply(DD, arguments)
        }("Could not find icon", eD), null;
        var LD = BD.abstract,
          ID = {
            ref: JD
          };
        return Object.keys(FD).forEach((function(DD) {
          qD.hasOwnProperty(DD) || (ID[DD] = FD[DD])
        })), cD(LD[0], ID)
      }));
    ID.displayName = "FontAwesomeIcon", ID.propTypes = {
      beat: UD().bool,
      border: UD().bool,
      beatFade: UD().bool,
      bounce: UD().bool,
      className: UD().string,
      fade: UD().bool,
      flash: UD().bool,
      mask: UD().oneOfType([UD().object, UD().array, UD().string]),
      maskId: UD().string,
      fixedWidth: UD().bool,
      inverse: UD().bool,
      flip: UD().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: UD().oneOfType([UD().object, UD().array, UD().string]),
      listItem: UD().bool,
      pull: UD().oneOf(["right", "left"]),
      pulse: UD().bool,
      rotation: UD().oneOf([0, 90, 180, 270]),
      rotateBy: UD().bool,
      shake: UD().bool,
      size: UD().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: UD().bool,
      spinPulse: UD().bool,
      spinReverse: UD().bool,
      symbol: UD().oneOfType([UD().bool, UD().string]),
      title: UD().string,
      titleId: UD().string,
      transform: UD().oneOfType([UD().string, UD().object]),
      swapOpacity: UD().bool,
      widthAuto: UD().bool
    };
    var cD = function DD(JD, FD) {
      var kD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof FD) return FD;
      var sD = (FD.children || []).map((function(FD) {
          return DD(JD, FD)
        })),
        UD = Object.keys(FD.attributes || {}).reduce((function(DD, JD) {
          var kD = FD.attributes[JD];
          switch (JD) {
            case "class":
              DD.attrs.className = kD, delete FD.attributes.class;
              break;
            case "style":
              DD.attrs.style = kD.split(";").map((function(DD) {
                return DD.trim()
              })).filter((function(DD) {
                return DD
              })).reduce((function(DD, JD) {
                var FD, kD = JD.indexOf(":"),
                  sD = BD(JD.slice(0, kD)),
                  UD = JD.slice(kD + 1).trim();
                return sD.startsWith("webkit") ? DD[(FD = sD, FD.charAt(0).toUpperCase() + FD.slice(1))] = UD : DD[sD] = UD, DD
              }), {});
              break;
            default:
              0 === JD.indexOf("aria-") || 0 === JD.indexOf("data-") ? DD.attrs[JD.toLowerCase()] = kD : DD.attrs[BD(JD)] = kD
          }
          return DD
        }), {
          attrs: {}
        }),
        xD = kD.style,
        dD = void 0 === xD ? {} : xD,
        uD = function(DD, JD) {
          if (null == DD) return {};
          var FD, kD, sD = function(DD, JD) {
            if (null == DD) return {};
            var FD = {};
            for (var kD in DD)
              if ({}.hasOwnProperty.call(DD, kD)) {
                if (-1 !== JD.indexOf(kD)) continue;
                FD[kD] = DD[kD]
              } return FD
          }(DD, JD);
          if (Object.getOwnPropertySymbols) {
            var UD = Object.getOwnPropertySymbols(DD);
            for (kD = 0; kD < UD.length; kD++) FD = UD[kD], -1 === JD.indexOf(FD) && {}.propertyIsEnumerable.call(DD, FD) && (sD[FD] = DD[FD])
          }
          return sD
        }(kD, LD);
      return UD.attrs.style = zD(zD({}, UD.attrs.style), dD), JD.apply(void 0, [FD.tag, zD(zD({}, UD.attrs), uD)].concat(tD(sD)))
    }.bind(null, xD.createElement)
  },
  7736: (DD, JD, FD) => {
    var kD = FD(7739);

    function sD() {}

    function UD() {}
    UD.resetWarningCache = sD, DD.exports = function() {
      function DD(DD, JD, FD, sD, UD, xD) {
        if (xD !== kD) {
          var dD = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw dD.name = "Invariant Violation", dD
        }
      }

      function JD() {
        return DD
      }
      DD.isRequired = DD;
      var FD = {
        array: DD,
        bigint: DD,
        bool: DD,
        func: DD,
        number: DD,
        object: DD,
        string: DD,
        symbol: DD,
        any: DD,
        arrayOf: JD,
        element: DD,
        elementType: DD,
        instanceOf: JD,
        node: DD,
        objectOf: JD,
        oneOf: JD,
        oneOfType: JD,
        shape: JD,
        exact: JD,
        checkPropTypes: UD,
        resetWarningCache: sD
      };
      return FD.PropTypes = FD, FD
    }
  },
  7727: (DD, JD, FD) => {
    DD.exports = FD(7736)()
  },
  7739: DD => {
    DD.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  9685: (DD, JD, FD) => {
    function kD(DD, JD) {
      (null == JD || JD > DD.length) && (JD = DD.length);
      for (var FD = 0, kD = Array(JD); FD < JD; FD++) kD[FD] = DD[FD];
      return kD
    }

    function sD(DD, JD) {
      for (var FD = 0; FD < JD.length; FD++) {
        var kD = JD[FD];
        kD.enumerable = kD.enumerable || !1, kD.configurable = !0, "value" in kD && (kD.writable = !0), Object.defineProperty(DD, jD(kD.key), kD)
      }
    }

    function UD(DD, JD) {
      var FD = "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
      if (!FD) {
        if (Array.isArray(DD) || (FD = eD(DD)) || JD && DD && "number" == typeof DD.length) {
          FD && (DD = FD);
          var kD = 0,
            sD = function() {};
          return {
            s: sD,
            n: function() {
              return kD >= DD.length ? {
                done: !0
              } : {
                done: !1,
                value: DD[kD++]
              }
            },
            e: function(DD) {
              throw DD
            },
            f: sD
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var UD, xD = !0,
        dD = !1;
      return {
        s: function() {
          FD = FD.call(DD)
        },
        n: function() {
          var DD = FD.next();
          return xD = DD.done, DD
        },
        e: function(DD) {
          dD = !0, UD = DD
        },
        f: function() {
          try {
            xD || null == FD.return || FD.return()
          } finally {
            if (dD) throw UD
          }
        }
      }
    }

    function xD(DD, JD, FD) {
      return (JD = jD(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function dD(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function uD(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? dD(Object(FD), !0).forEach((function(JD) {
          xD(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : dD(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function pD(DD, JD) {
      return function(DD) {
        if (Array.isArray(DD)) return DD
      }(DD) || function(DD, JD) {
        var FD = null == DD ? null : "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
        if (null != FD) {
          var kD, sD, UD, xD, dD = [],
            uD = !0,
            pD = !1;
          try {
            if (UD = (FD = FD.call(DD)).next, 0 === JD) {
              if (Object(FD) !== FD) return;
              uD = !1
            } else
              for (; !(uD = (kD = UD.call(FD)).done) && (dD.push(kD.value), dD.length !== JD); uD = !0);
          } catch (DD) {
            pD = !0, sD = DD
          } finally {
            try {
              if (!uD && null != FD.return && (xD = FD.return(), Object(xD) !== xD)) return
            } finally {
              if (pD) throw sD
            }
          }
          return dD
        }
      }(DD, JD) || eD(DD, JD) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function zD(DD) {
      return function(DD) {
        if (Array.isArray(DD)) return kD(DD)
      }(DD) || function(DD) {
        if ("undefined" != typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
      }(DD) || eD(DD) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function jD(DD) {
      var JD = function(DD, JD) {
        if ("object" != typeof DD || !DD) return DD;
        var FD = DD[Symbol.toPrimitive];
        if (void 0 !== FD) {
          var kD = FD.call(DD, JD || "default");
          if ("object" != typeof kD) return kD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JD ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == typeof JD ? JD : JD + ""
    }

    function tD(DD) {
      return tD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, tD(DD)
    }

    function eD(DD, JD) {
      if (DD) {
        if ("string" == typeof DD) return kD(DD, JD);
        var FD = {}.toString.call(DD).slice(8, -1);
        return "Object" === FD && DD.constructor && (FD = DD.constructor.name), "Map" === FD || "Set" === FD ? Array.from(DD) : "Arguments" === FD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FD) ? kD(DD, JD) : void 0
      }
    }
    FD.r(JD), FD.d(JD, {
      api: () => XF,
      config: () => ss,
      counter: () => ys,
      dom: () => xs,
      findIconDefinition: () => us,
      icon: () => zs,
      layer: () => ts,
      library: () => Us,
      noAuto: () => ks,
      parse: () => ds,
      text: () => es,
      toHtml: () => ps
    });
    var yD = function() {},
      hD = {},
      rD = {},
      GD = null,
      BD = {
        mark: yD,
        measure: yD
      };
    try {
      "undefined" !== typeof window && (hD = window), "undefined" !== typeof document && (rD = document), "undefined" !== typeof MutationObserver && (GD = MutationObserver), "undefined" !== typeof performance && (BD = performance)
    } catch (gD) {}
    var LD, SD, fD = (hD.navigator || {}).userAgent,
      nD = void 0 === fD ? "" : fD,
      qD = hD,
      ID = rD,
      cD = GD,
      CD = BD,
      ZD = (qD.document, !!ID.documentElement && !!ID.head && "function" === typeof ID.addEventListener && "function" === typeof ID.createElement),
      VD = ~nD.indexOf("MSIE") || ~nD.indexOf("Trident/"),
      bD = {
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
      TD = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      iD = "classic",
      mD = "duotone",
      KD = "sharp",
      ED = "sharp-duotone",
      YD = "chisel",
      MD = "etch",
      ND = "graphite",
      aD = "jelly",
      RD = "jelly-duo",
      HD = "jelly-fill",
      oD = "notdog",
      gD = "notdog-duo",
      vD = "slab",
      PD = "slab-press",
      lD = "thumbprint",
      OD = "utility",
      QD = "utility-duo",
      XD = "utility-fill",
      wD = "whiteboard",
      WD = [iD, mD, KD, ED, YD, MD, ND, aD, RD, HD, oD, gD, vD, PD, lD, OD, QD, XD, wD],
      AD = (xD(xD(xD(xD(xD(xD(xD(xD(xD(xD(LD = {}, iD, "Classic"), mD, "Duotone"), KD, "Sharp"), ED, "Sharp Duotone"), YD, "Chisel"), MD, "Etch"), ND, "Graphite"), aD, "Jelly"), RD, "Jelly Duo"), HD, "Jelly Fill"), xD(xD(xD(xD(xD(xD(xD(xD(xD(LD, oD, "Notdog"), gD, "Notdog Duo"), vD, "Slab"), PD, "Slab Press"), lD, "Thumbprint"), OD, "Utility"), QD, "Utility Duo"), XD, "Utility Fill"), wD, "Whiteboard"), new Map([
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
      DJ = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      JJ = {
        fak: "kit",
        "fa-kit": "kit"
      },
      FJ = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      kJ = (xD(xD({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      sJ = {
        "kit-duotone": "fakd"
      },
      UJ = "duotone-group",
      xJ = "swap-opacity",
      dJ = "primary",
      uJ = "secondary",
      pJ = (xD(xD(xD(xD(xD(xD(xD(xD(xD(xD(SD = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), xD(xD(xD(xD(xD(xD(xD(xD(xD(SD, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), xD(xD({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      zJ = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      jJ = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      tJ = jJ.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      eJ = [].concat(zD(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", UJ, xJ, dJ, uJ]).concat(jJ.map((function(DD) {
        return "".concat(DD, "x")
      }))).concat(tJ.map((function(DD) {
        return "w-".concat(DD)
      }))),
      yJ = "___FONT_AWESOME___",
      hJ = "svg-inline--fa",
      rJ = "data-fa-i2svg",
      GJ = "data-fa-pseudo-element",
      BJ = "data-prefix",
      LJ = "data-icon",
      SJ = "fontawesome-i2svg",
      fJ = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      nJ = ["::before", "::after", ":before", ":after"],
      qJ = function() {
        try {
          return !0
        } catch (DD) {
          return !1
        }
      }();

    function IJ(DD) {
      return new Proxy(DD, {
        get: function(DD, JD) {
          return JD in DD ? DD[JD] : DD[iD]
        }
      })
    }
    var cJ = uD({}, bD);
    cJ[iD] = uD(uD(uD(uD({}, {
      "fa-duotone": "duotone"
    }), bD[iD]), JJ), FJ);
    var CJ = IJ(cJ),
      ZJ = uD({}, {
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
    ZJ[iD] = uD(uD(uD(uD({}, {
      duotone: "fad"
    }), ZJ[iD]), kJ), sJ);
    var VJ = IJ(ZJ),
      bJ = uD({}, pJ);
    bJ[iD] = uD(uD({}, bJ[iD]), {
      fak: "fa-kit"
    });
    var TJ = IJ(bJ),
      iJ = uD({}, {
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
    iJ[iD] = uD(uD({}, iJ[iD]), {
      "fa-kit": "fak"
    });
    IJ(iJ);
    var mJ = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      KJ = "fa-layers-text",
      EJ = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      YJ = (IJ(uD({}, {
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
      MJ = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      NJ = [].concat(zD(["kit"]), zD(eJ)),
      aJ = qD.FontAwesomeConfig || {};
    if (ID && "function" === typeof ID.querySelector) {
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
      ].forEach((function(DD) {
        var JD = pD(DD, 2),
          FD = JD[0],
          kD = JD[1],
          sD = function(DD) {
            return "" === DD || "false" !== DD && ("true" === DD || DD)
          }(function(DD) {
            var JD = ID.querySelector("script[" + DD + "]");
            if (JD) return JD.getAttribute(DD)
          }(FD));
        void 0 !== sD && null !== sD && (aJ[kD] = sD)
      }))
    }
    var RJ = {
      styleDefault: "solid",
      familyDefault: iD,
      cssPrefix: "fa",
      replacementClass: hJ,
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
    aJ.familyPrefix && (aJ.cssPrefix = aJ.familyPrefix);
    var HJ = uD(uD({}, RJ), aJ);
    HJ.autoReplaceSvg || (HJ.observeMutations = !1);
    var oJ = {};
    Object.keys(RJ).forEach((function(DD) {
      Object.defineProperty(oJ, DD, {
        enumerable: !0,
        set: function(JD) {
          HJ[DD] = JD, gJ.forEach((function(DD) {
            return DD(oJ)
          }))
        },
        get: function() {
          return HJ[DD]
        }
      })
    })), Object.defineProperty(oJ, "familyPrefix", {
      enumerable: !0,
      set: function(DD) {
        HJ.cssPrefix = DD, gJ.forEach((function(DD) {
          return DD(oJ)
        }))
      },
      get: function() {
        return HJ.cssPrefix
      }
    }), qD.FontAwesomeConfig = oJ;
    var gJ = [];
    var vJ = 16,
      PJ = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function lJ() {
      for (var DD = 12, JD = ""; DD-- > 0;) JD += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return JD
    }

    function OJ(DD) {
      for (var JD = [], FD = (DD || []).length >>> 0; FD--;) JD[FD] = DD[FD];
      return JD
    }

    function QJ(DD) {
      return DD.classList ? OJ(DD.classList) : (DD.getAttribute("class") || "").split(" ").filter((function(DD) {
        return DD
      }))
    }

    function XJ(DD) {
      return "".concat(DD).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function wJ(DD) {
      return Object.keys(DD || {}).reduce((function(JD, FD) {
        return JD + "".concat(FD, ": ").concat(DD[FD].trim(), ";")
      }), "")
    }

    function WJ(DD) {
      return DD.size !== PJ.size || DD.x !== PJ.x || DD.y !== PJ.y || DD.rotate !== PJ.rotate || DD.flipX || DD.flipY
    }

    function AJ() {
      var DD = "fa",
        JD = hJ,
        FD = oJ.cssPrefix,
        kD = oJ.replacementClass,
        sD = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (FD !== DD || kD !== JD) {
        var UD = new RegExp("\\.".concat(DD, "\\-"), "g"),
          xD = new RegExp("\\--".concat(DD, "\\-"), "g"),
          dD = new RegExp("\\.".concat(JD), "g");
        sD = sD.replace(UD, ".".concat(FD, "-")).replace(xD, "--".concat(FD, "-")).replace(dD, ".".concat(kD))
      }
      return sD
    }
    var DF = !1;

    function JF() {
      oJ.autoAddCss && !DF && (! function(DD) {
        if (DD && ZD) {
          var JD = ID.createElement("style");
          JD.setAttribute("type", "text/css"), JD.innerHTML = DD;
          for (var FD = ID.head.childNodes, kD = null, sD = FD.length - 1; sD > -1; sD--) {
            var UD = FD[sD],
              xD = (UD.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(xD) > -1 && (kD = UD)
          }
          ID.head.insertBefore(JD, kD)
        }
      }(AJ()), DF = !0)
    }
    var FF = {
        mixout: function() {
          return {
            dom: {
              css: AJ,
              insertCss: JF
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              JF()
            },
            beforeI2svg: function() {
              JF()
            }
          }
        }
      },
      kF = qD || {};
    kF[yJ] || (kF[yJ] = {}), kF[yJ].styles || (kF[yJ].styles = {}), kF[yJ].hooks || (kF[yJ].hooks = {}), kF[yJ].shims || (kF[yJ].shims = []);
    var sF = kF[yJ],
      UF = [],
      xF = function() {
        ID.removeEventListener("DOMContentLoaded", xF), dF = 1, UF.map((function(DD) {
          return DD()
        }))
      },
      dF = !1;

    function uF(DD) {
      var JD = DD.tag,
        FD = DD.attributes,
        kD = void 0 === FD ? {} : FD,
        sD = DD.children,
        UD = void 0 === sD ? [] : sD;
      return "string" === typeof DD ? XJ(DD) : "<".concat(JD, " ").concat(function(DD) {
        return Object.keys(DD || {}).reduce((function(JD, FD) {
          return JD + "".concat(FD, '="').concat(XJ(DD[FD]), '" ')
        }), "").trim()
      }(kD), ">").concat(UD.map(uF).join(""), "</").concat(JD, ">")
    }

    function pF(DD, JD, FD) {
      if (DD && DD[JD] && DD[JD][FD]) return {
        prefix: JD,
        iconName: FD,
        icon: DD[JD][FD]
      }
    }
    ZD && ((dF = (ID.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(ID.readyState)) || ID.addEventListener("DOMContentLoaded", xF));
    var zF = function(DD, JD, FD, kD) {
      var sD, UD, xD, dD = Object.keys(DD),
        uD = dD.length,
        pD = void 0 !== kD ? function(DD, JD) {
          return function(FD, kD, sD, UD) {
            return DD.call(JD, FD, kD, sD, UD)
          }
        }(JD, kD) : JD;
      for (void 0 === FD ? (sD = 1, xD = DD[dD[0]]) : (sD = 0, xD = FD); sD < uD; sD++) xD = pD(xD, DD[UD = dD[sD]], UD, DD);
      return xD
    };

    function jF(DD) {
      return 1 !== zD(DD).length ? null : DD.codePointAt(0).toString(16)
    }

    function tF(DD) {
      return Object.keys(DD).reduce((function(JD, FD) {
        var kD = DD[FD];
        return !!kD.icon ? JD[kD.iconName] = kD.icon : JD[FD] = kD, JD
      }), {})
    }

    function eF(DD, JD) {
      var FD = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        kD = void 0 !== FD && FD,
        sD = tF(JD);
      "function" !== typeof sF.hooks.addPack || kD ? sF.styles[DD] = uD(uD({}, sF.styles[DD] || {}), sD) : sF.hooks.addPack(DD, tF(JD)), "fas" === DD && eF("fa", JD)
    }
    var yF = sF.styles,
      hF = sF.shims,
      rF = Object.keys(TJ),
      GF = rF.reduce((function(DD, JD) {
        return DD[JD] = Object.keys(TJ[JD]), DD
      }), {}),
      BF = null,
      LF = {},
      SF = {},
      fF = {},
      nF = {},
      qF = {};

    function IF(DD, JD) {
      var FD, kD = JD.split("-"),
        sD = kD[0],
        UD = kD.slice(1).join("-");
      return sD !== DD || "" === UD || (FD = UD, ~NJ.indexOf(FD)) ? null : UD
    }
    var cF, CF = function() {
      var DD = function(DD) {
        return zF(yF, (function(JD, FD, kD) {
          return JD[kD] = zF(FD, DD, {}), JD
        }), {})
      };
      LF = DD((function(DD, JD, FD) {
        (JD[3] && (DD[JD[3]] = FD), JD[2]) && JD[2].filter((function(DD) {
          return "number" === typeof DD
        })).forEach((function(JD) {
          DD[JD.toString(16)] = FD
        }));
        return DD
      })), SF = DD((function(DD, JD, FD) {
        (DD[FD] = FD, JD[2]) && JD[2].filter((function(DD) {
          return "string" === typeof DD
        })).forEach((function(JD) {
          DD[JD] = FD
        }));
        return DD
      })), qF = DD((function(DD, JD, FD) {
        var kD = JD[2];
        return DD[FD] = FD, kD.forEach((function(JD) {
          DD[JD] = FD
        })), DD
      }));
      var JD = "far" in yF || oJ.autoFetchSvg,
        FD = zF(hF, (function(DD, FD) {
          var kD = FD[0],
            sD = FD[1],
            UD = FD[2];
          return "far" !== sD || JD || (sD = "fas"), "string" === typeof kD && (DD.names[kD] = {
            prefix: sD,
            iconName: UD
          }), "number" === typeof kD && (DD.unicodes[kD.toString(16)] = {
            prefix: sD,
            iconName: UD
          }), DD
        }), {
          names: {},
          unicodes: {}
        });
      fF = FD.names, nF = FD.unicodes, BF = iF(oJ.styleDefault, {
        family: oJ.familyDefault
      })
    };

    function ZF(DD, JD) {
      return (LF[DD] || {})[JD]
    }

    function VF(DD, JD) {
      return (qF[DD] || {})[JD]
    }

    function bF(DD) {
      return fF[DD] || {
        prefix: null,
        iconName: null
      }
    }

    function TF() {
      return BF
    }
    cF = function(DD) {
      BF = iF(DD.styleDefault, {
        family: oJ.familyDefault
      })
    }, gJ.push(cF), CF();

    function iF(DD) {
      var JD = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        FD = void 0 === JD ? iD : JD,
        kD = CJ[FD][DD];
      if (FD === mD && !DD) return "fad";
      var sD = VJ[FD][DD] || VJ[FD][kD],
        UD = DD in sF.styles ? DD : null;
      return sD || UD || null
    }

    function mF(DD) {
      return DD.sort().filter((function(DD, JD, FD) {
        return FD.indexOf(DD) === JD
      }))
    }
    var KF = zJ.concat(DJ);

    function EF(DD) {
      var JD = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        FD = void 0 !== JD && JD,
        kD = null,
        sD = mF(DD.filter((function(DD) {
          return KF.includes(DD)
        }))),
        UD = mF(DD.filter((function(DD) {
          return !KF.includes(DD)
        }))),
        xD = pD(sD.filter((function(DD) {
          return kD = DD, !TD.includes(DD)
        })), 1)[0],
        dD = void 0 === xD ? null : xD,
        zD = function(DD) {
          var JD = iD,
            FD = rF.reduce((function(DD, JD) {
              return DD[JD] = "".concat(oJ.cssPrefix, "-").concat(JD), DD
            }), {});
          return WD.forEach((function(kD) {
            (DD.includes(FD[kD]) || DD.some((function(DD) {
              return GF[kD].includes(DD)
            }))) && (JD = kD)
          })), JD
        }(sD),
        jD = uD(uD({}, function(DD) {
          var JD = [],
            FD = null;
          return DD.forEach((function(DD) {
            var kD = IF(oJ.cssPrefix, DD);
            kD ? FD = kD : DD && JD.push(DD)
          })), {
            iconName: FD,
            rest: JD
          }
        }(UD)), {}, {
          prefix: iF(dD, {
            family: zD
          })
        });
      return uD(uD(uD({}, jD), function(DD) {
        var JD = DD.values,
          FD = DD.family,
          kD = DD.canonical,
          sD = DD.givenPrefix,
          UD = void 0 === sD ? "" : sD,
          xD = DD.styles,
          dD = void 0 === xD ? {} : xD,
          uD = DD.config,
          pD = void 0 === uD ? {} : uD,
          zD = FD === mD,
          jD = JD.includes("fa-duotone") || JD.includes("fad"),
          tD = "duotone" === pD.familyDefault,
          eD = "fad" === kD.prefix || "fa-duotone" === kD.prefix;
        !zD && (jD || tD || eD) && (kD.prefix = "fad");
        (JD.includes("fa-brands") || JD.includes("fab")) && (kD.prefix = "fab");
        if (!kD.prefix && YF.includes(FD)) {
          if (Object.keys(dD).find((function(DD) {
              return MF.includes(DD)
            })) || pD.autoFetchSvg) {
            var yD = AD.get(FD).defaultShortPrefixId;
            kD.prefix = yD, kD.iconName = VF(kD.prefix, kD.iconName) || kD.iconName
          }
        }
        "fa" !== kD.prefix && "fa" !== UD || (kD.prefix = TF() || "fas");
        return kD
      }({
        values: DD,
        family: zD,
        styles: yF,
        config: oJ,
        canonical: jD,
        givenPrefix: kD
      })), function(DD, JD, FD) {
        var kD = FD.prefix,
          sD = FD.iconName;
        if (DD || !kD || !sD) return {
          prefix: kD,
          iconName: sD
        };
        var UD = "fa" === JD ? bF(sD) : {},
          xD = VF(kD, sD);
        sD = UD.iconName || xD || sD, "far" !== (kD = UD.prefix || kD) || yF.far || !yF.fas || oJ.autoFetchSvg || (kD = "fas");
        return {
          prefix: kD,
          iconName: sD
        }
      }(FD, kD, jD))
    }
    var YF = WD.filter((function(DD) {
        return DD !== iD || DD !== mD
      })),
      MF = Object.keys(pJ).filter((function(DD) {
        return DD !== iD
      })).map((function(DD) {
        return Object.keys(pJ[DD])
      })).flat();
    var NF = function() {
        return function(DD, JD, FD) {
          return JD && sD(DD.prototype, JD), FD && sD(DD, FD), Object.defineProperty(DD, "prototype", {
            writable: !1
          }), DD
        }((function DD() {
          ! function(DD, JD) {
            if (!(DD instanceof JD)) throw new TypeError("Cannot call a class as a function")
          }(this, DD), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var DD = this, JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
            var sD = FD.reduce(this._pullDefinitions, {});
            Object.keys(sD).forEach((function(JD) {
              DD.definitions[JD] = uD(uD({}, DD.definitions[JD] || {}), sD[JD]), eF(JD, sD[JD]);
              var FD = TJ[iD][JD];
              FD && eF(FD, sD[JD]), CF()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(DD, JD) {
            var FD = JD.prefix && JD.iconName && JD.icon ? {
              0: JD
            } : JD;
            return Object.keys(FD).map((function(JD) {
              var kD = FD[JD],
                sD = kD.prefix,
                UD = kD.iconName,
                xD = kD.icon,
                dD = xD[2];
              DD[sD] || (DD[sD] = {}), dD.length > 0 && dD.forEach((function(JD) {
                "string" === typeof JD && (DD[sD][JD] = xD)
              })), DD[sD][UD] = xD
            })), DD
          }
        }])
      }(),
      aF = [],
      RF = {},
      HF = {},
      oF = Object.keys(HF);

    function gF(DD, JD) {
      for (var FD = arguments.length, kD = new Array(FD > 2 ? FD - 2 : 0), sD = 2; sD < FD; sD++) kD[sD - 2] = arguments[sD];
      return (RF[DD] || []).forEach((function(DD) {
        JD = DD.apply(null, [JD].concat(kD))
      })), JD
    }

    function vF(DD) {
      for (var JD = arguments.length, FD = new Array(JD > 1 ? JD - 1 : 0), kD = 1; kD < JD; kD++) FD[kD - 1] = arguments[kD];
      (RF[DD] || []).forEach((function(DD) {
        DD.apply(null, FD)
      }))
    }

    function PF() {
      var DD = arguments[0],
        JD = Array.prototype.slice.call(arguments, 1);
      return HF[DD] ? HF[DD].apply(null, JD) : void 0
    }

    function lF(DD) {
      "fa" === DD.prefix && (DD.prefix = "fas");
      var JD = DD.iconName,
        FD = DD.prefix || TF();
      if (JD) return JD = VF(FD, JD) || JD, pF(OF.definitions, FD, JD) || pF(sF.styles, FD, JD)
    }
    var OF = new NF,
      QF = {
        i2svg: function() {
          var DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return ZD ? (vF("beforeI2svg", DD), PF("pseudoElements2svg", DD), PF("i2svg", DD)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var DD, JD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            FD = JD.autoReplaceSvgRoot;
          !1 === oJ.autoReplaceSvg && (oJ.autoReplaceSvg = !0), oJ.observeMutations = !0, DD = function() {
            wF({
              autoReplaceSvgRoot: FD
            }), vF("watch", JD)
          }, ZD && (dF ? setTimeout(DD, 0) : UF.push(DD))
        }
      },
      XF = {
        noAuto: function() {
          oJ.autoReplaceSvg = !1, oJ.observeMutations = !1, vF("noAuto")
        },
        config: oJ,
        dom: QF,
        parse: {
          icon: function(DD) {
            if (null === DD) return null;
            if ("object" === tD(DD) && DD.prefix && DD.iconName) return {
              prefix: DD.prefix,
              iconName: VF(DD.prefix, DD.iconName) || DD.iconName
            };
            if (Array.isArray(DD) && 2 === DD.length) {
              var JD = 0 === DD[1].indexOf("fa-") ? DD[1].slice(3) : DD[1],
                FD = iF(DD[0]);
              return {
                prefix: FD,
                iconName: VF(FD, JD) || JD
              }
            }
            if ("string" === typeof DD && (DD.indexOf("".concat(oJ.cssPrefix, "-")) > -1 || DD.match(mJ))) {
              var kD = EF(DD.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: kD.prefix || TF(),
                iconName: VF(kD.prefix, kD.iconName) || kD.iconName
              }
            }
            if ("string" === typeof DD) {
              var sD = TF();
              return {
                prefix: sD,
                iconName: VF(sD, DD) || DD
              }
            }
          }
        },
        library: OF,
        findIconDefinition: lF,
        toHtml: uF
      },
      wF = function() {
        var DD = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          JD = void 0 === DD ? ID : DD;
        (Object.keys(sF.styles).length > 0 || oJ.autoFetchSvg) && ZD && oJ.autoReplaceSvg && XF.dom.i2svg({
          node: JD
        })
      };

    function WF(DD, JD) {
      return Object.defineProperty(DD, "abstract", {
        get: JD
      }), Object.defineProperty(DD, "html", {
        get: function() {
          return DD.abstract.map((function(DD) {
            return uF(DD)
          }))
        }
      }), Object.defineProperty(DD, "node", {
        get: function() {
          if (ZD) {
            var JD = ID.createElement("div");
            return JD.innerHTML = DD.html, JD.children
          }
        }
      }), DD
    }

    function AF(DD) {
      var JD = DD.icons,
        FD = JD.main,
        kD = JD.mask,
        sD = DD.prefix,
        UD = DD.iconName,
        xD = DD.transform,
        dD = DD.symbol,
        pD = DD.maskId,
        zD = DD.extra,
        jD = DD.watchable,
        tD = void 0 !== jD && jD,
        eD = kD.found ? kD : FD,
        yD = eD.width,
        hD = eD.height,
        rD = [oJ.replacementClass, UD ? "".concat(oJ.cssPrefix, "-").concat(UD) : ""].filter((function(DD) {
          return -1 === zD.classes.indexOf(DD)
        })).filter((function(DD) {
          return "" !== DD || !!DD
        })).concat(zD.classes).join(" "),
        GD = {
          children: [],
          attributes: uD(uD({}, zD.attributes), {}, {
            "data-prefix": sD,
            "data-icon": UD,
            class: rD,
            role: zD.attributes.role || "img",
            viewBox: "0 0 ".concat(yD, " ").concat(hD)
          })
        };
      (function(DD) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(JD) {
          return JD in DD
        }))
      })(zD.attributes) || zD.attributes["aria-hidden"] || (GD.attributes["aria-hidden"] = "true"), tD && (GD.attributes[rJ] = "");
      var BD = uD(uD({}, GD), {}, {
          prefix: sD,
          iconName: UD,
          main: FD,
          mask: kD,
          maskId: pD,
          transform: xD,
          symbol: dD,
          styles: uD({}, zD.styles)
        }),
        LD = kD.found && FD.found ? PF("generateAbstractMask", BD) || {
          children: [],
          attributes: {}
        } : PF("generateAbstractIcon", BD) || {
          children: [],
          attributes: {}
        },
        SD = LD.children,
        fD = LD.attributes;
      return BD.children = SD, BD.attributes = fD, dD ? function(DD) {
        var JD = DD.prefix,
          FD = DD.iconName,
          kD = DD.children,
          sD = DD.attributes,
          UD = DD.symbol,
          xD = !0 === UD ? "".concat(JD, "-").concat(oJ.cssPrefix, "-").concat(FD) : UD;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: uD(uD({}, sD), {}, {
              id: xD
            }),
            children: kD
          }]
        }]
      }(BD) : function(DD) {
        var JD = DD.children,
          FD = DD.main,
          kD = DD.mask,
          sD = DD.attributes,
          UD = DD.styles,
          xD = DD.transform;
        if (WJ(xD) && FD.found && !kD.found) {
          var dD = {
            x: FD.width / FD.height / 2,
            y: .5
          };
          sD.style = wJ(uD(uD({}, UD), {}, {
            "transform-origin": "".concat(dD.x + xD.x / 16, "em ").concat(dD.y + xD.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: sD,
          children: JD
        }]
      }(BD)
    }

    function Dk(DD) {
      var JD = DD.content,
        FD = DD.width,
        kD = DD.height,
        sD = DD.transform,
        UD = DD.extra,
        xD = DD.watchable,
        dD = void 0 !== xD && xD,
        pD = uD(uD({}, UD.attributes), {}, {
          class: UD.classes.join(" ")
        });
      dD && (pD[rJ] = "");
      var zD = uD({}, UD.styles);
      WJ(sD) && (zD.transform = function(DD) {
        var JD = DD.transform,
          FD = DD.width,
          kD = void 0 === FD ? 16 : FD,
          sD = DD.height,
          UD = void 0 === sD ? 16 : sD,
          xD = DD.startCentered,
          dD = void 0 !== xD && xD,
          uD = "";
        return uD += dD && VD ? "translate(".concat(JD.x / vJ - kD / 2, "em, ").concat(JD.y / vJ - UD / 2, "em) ") : dD ? "translate(calc(-50% + ".concat(JD.x / vJ, "em), calc(-50% + ").concat(JD.y / vJ, "em)) ") : "translate(".concat(JD.x / vJ, "em, ").concat(JD.y / vJ, "em) "), uD += "scale(".concat(JD.size / vJ * (JD.flipX ? -1 : 1), ", ").concat(JD.size / vJ * (JD.flipY ? -1 : 1), ") "), uD + "rotate(".concat(JD.rotate, "deg) ")
      }({
        transform: sD,
        startCentered: !0,
        width: FD,
        height: kD
      }), zD["-webkit-transform"] = zD.transform);
      var jD = wJ(zD);
      jD.length > 0 && (pD.style = jD);
      var tD = [];
      return tD.push({
        tag: "span",
        attributes: pD,
        children: [JD]
      }), tD
    }
    var Jk = sF.styles;

    function Fk(DD) {
      var JD = DD[0],
        FD = DD[1],
        kD = pD(DD.slice(4), 1)[0];
      return {
        found: !0,
        width: JD,
        height: FD,
        icon: Array.isArray(kD) ? {
          tag: "g",
          attributes: {
            class: "".concat(oJ.cssPrefix, "-").concat(MJ.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(oJ.cssPrefix, "-").concat(MJ.SECONDARY),
              fill: "currentColor",
              d: kD[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(oJ.cssPrefix, "-").concat(MJ.PRIMARY),
              fill: "currentColor",
              d: kD[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: kD
          }
        }
      }
    }
    var kk = {
      found: !1,
      width: 512,
      height: 512
    };

    function sk(DD, JD) {
      var FD = JD;
      return "fa" === JD && null !== oJ.styleDefault && (JD = TF()), new Promise((function(kD, sD) {
        if ("fa" === FD) {
          var UD = bF(DD) || {};
          DD = UD.iconName || DD, JD = UD.prefix || JD
        }
        if (DD && JD && Jk[JD] && Jk[JD][DD]) return kD(Fk(Jk[JD][DD]));
        ! function(DD, JD) {
          qJ || oJ.showMissingIcons || !DD || console.error('Icon with name "'.concat(DD, '" and prefix "').concat(JD, '" is missing.'))
        }(DD, JD), kD(uD(uD({}, kk), {}, {
          icon: oJ.showMissingIcons && DD && PF("missingIconAbstract") || {}
        }))
      }))
    }
    var Uk = function() {},
      xk = oJ.measurePerformance && CD && CD.mark && CD.measure ? CD : {
        mark: Uk,
        measure: Uk
      },
      dk = 'FA "7.2.0"',
      uk = function(DD) {
        xk.mark("".concat(dk, " ").concat(DD, " ends")), xk.measure("".concat(dk, " ").concat(DD), "".concat(dk, " ").concat(DD, " begins"), "".concat(dk, " ").concat(DD, " ends"))
      },
      pk = function(DD) {
        return xk.mark("".concat(dk, " ").concat(DD, " begins")),
          function() {
            return uk(DD)
          }
      },
      zk = function() {};

    function jk(DD) {
      return "string" === typeof(DD.getAttribute ? DD.getAttribute(rJ) : null)
    }

    function tk(DD) {
      return ID.createElementNS("http://www.w3.org/2000/svg", DD)
    }

    function ek(DD) {
      return ID.createElement(DD)
    }

    function yk(DD) {
      var JD = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        FD = void 0 === JD ? "svg" === DD.tag ? tk : ek : JD;
      if ("string" === typeof DD) return ID.createTextNode(DD);
      var kD = FD(DD.tag);
      return Object.keys(DD.attributes || []).forEach((function(JD) {
        kD.setAttribute(JD, DD.attributes[JD])
      })), (DD.children || []).forEach((function(DD) {
        kD.appendChild(yk(DD, {
          ceFn: FD
        }))
      })), kD
    }
    var hk = {
      replace: function(DD) {
        var JD = DD[0];
        if (JD.parentNode)
          if (DD[1].forEach((function(DD) {
              JD.parentNode.insertBefore(yk(DD), JD)
            })), null === JD.getAttribute(rJ) && oJ.keepOriginalSource) {
            var FD = ID.createComment(function(DD) {
              var JD = " ".concat(DD.outerHTML, " ");
              return "".concat(JD, "Font Awesome fontawesome.com ")
            }(JD));
            JD.parentNode.replaceChild(FD, JD)
          } else JD.remove()
      },
      nest: function(DD) {
        var JD = DD[0],
          FD = DD[1];
        if (~QJ(JD).indexOf(oJ.replacementClass)) return hk.replace(DD);
        var kD = new RegExp("".concat(oJ.cssPrefix, "-.*"));
        if (delete FD[0].attributes.id, FD[0].attributes.class) {
          var sD = FD[0].attributes.class.split(" ").reduce((function(DD, JD) {
            return JD === oJ.replacementClass || JD.match(kD) ? DD.toSvg.push(JD) : DD.toNode.push(JD), DD
          }), {
            toNode: [],
            toSvg: []
          });
          FD[0].attributes.class = sD.toSvg.join(" "), 0 === sD.toNode.length ? JD.removeAttribute("class") : JD.setAttribute("class", sD.toNode.join(" "))
        }
        var UD = FD.map((function(DD) {
          return uF(DD)
        })).join("\n");
        JD.setAttribute(rJ, ""), JD.innerHTML = UD
      }
    };

    function rk(DD) {
      DD()
    }

    function Gk(DD, JD) {
      var FD = "function" === typeof JD ? JD : zk;
      if (0 === DD.length) FD();
      else {
        var kD = rk;
        "async" === oJ.mutateApproach && (kD = qD.requestAnimationFrame || rk), kD((function() {
          var JD = !0 === oJ.autoReplaceSvg ? hk.replace : hk[oJ.autoReplaceSvg] || hk.replace,
            kD = pk("mutate");
          DD.map(JD), kD(), FD()
        }))
      }
    }
    var Bk = !1;

    function Lk() {
      Bk = !0
    }

    function Sk() {
      Bk = !1
    }
    var fk = null;

    function nk(DD) {
      if (cD && oJ.observeMutations) {
        var JD = DD.treeCallback,
          FD = void 0 === JD ? zk : JD,
          kD = DD.nodeCallback,
          sD = void 0 === kD ? zk : kD,
          UD = DD.pseudoElementsCallback,
          xD = void 0 === UD ? zk : UD,
          dD = DD.observeMutationsRoot,
          uD = void 0 === dD ? ID : dD;
        fk = new cD((function(DD) {
          if (!Bk) {
            var JD = TF();
            OJ(DD).forEach((function(DD) {
              if ("childList" === DD.type && DD.addedNodes.length > 0 && !jk(DD.addedNodes[0]) && (oJ.searchPseudoElements && xD(DD.target), FD(DD.target)), "attributes" === DD.type && DD.target.parentNode && oJ.searchPseudoElements && xD([DD.target], !0), "attributes" === DD.type && jk(DD.target) && ~YJ.indexOf(DD.attributeName))
                if ("class" === DD.attributeName && function(DD) {
                    var JD = DD.getAttribute ? DD.getAttribute(BJ) : null,
                      FD = DD.getAttribute ? DD.getAttribute(LJ) : null;
                    return JD && FD
                  }(DD.target)) {
                  var kD = EF(QJ(DD.target)),
                    UD = kD.prefix,
                    dD = kD.iconName;
                  DD.target.setAttribute(BJ, UD || JD), dD && DD.target.setAttribute(LJ, dD)
                } else(uD = DD.target) && uD.classList && uD.classList.contains && uD.classList.contains(oJ.replacementClass) && sD(DD.target);
              var uD
            }))
          }
        })), ZD && fk.observe(uD, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function qk(DD) {
      var JD, FD, kD = DD.getAttribute("data-prefix"),
        sD = DD.getAttribute("data-icon"),
        UD = void 0 !== DD.innerText ? DD.innerText.trim() : "",
        xD = EF(QJ(DD));
      return xD.prefix || (xD.prefix = TF()), kD && sD && (xD.prefix = kD, xD.iconName = sD), xD.iconName && xD.prefix || (xD.prefix && UD.length > 0 && (xD.iconName = (JD = xD.prefix, FD = DD.innerText, (SF[JD] || {})[FD] || ZF(xD.prefix, jF(DD.innerText)))), !xD.iconName && oJ.autoFetchSvg && DD.firstChild && DD.firstChild.nodeType === Node.TEXT_NODE && (xD.iconName = DD.firstChild.data)), xD
    }

    function Ik(DD) {
      var JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        FD = qk(DD),
        kD = FD.iconName,
        sD = FD.prefix,
        UD = FD.rest,
        xD = function(DD) {
          return OJ(DD.attributes).reduce((function(DD, JD) {
            return "class" !== DD.name && "style" !== DD.name && (DD[JD.name] = JD.value), DD
          }), {})
        }(DD),
        dD = gF("parseNodeAttributes", {}, DD),
        pD = JD.styleParser ? function(DD) {
          var JD = DD.getAttribute("style"),
            FD = [];
          return JD && (FD = JD.split(";").reduce((function(DD, JD) {
            var FD = JD.split(":"),
              kD = FD[0],
              sD = FD.slice(1);
            return kD && sD.length > 0 && (DD[kD] = sD.join(":").trim()), DD
          }), {})), FD
        }(DD) : [];
      return uD({
        iconName: kD,
        prefix: sD,
        transform: PJ,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: UD,
          styles: pD,
          attributes: xD
        }
      }, dD)
    }
    var ck = sF.styles;

    function Ck(DD) {
      var JD = "nest" === oJ.autoReplaceSvg ? Ik(DD, {
        styleParser: !1
      }) : Ik(DD);
      return ~JD.extra.classes.indexOf(KJ) ? PF("generateLayersText", DD, JD) : PF("generateSvgReplacementMutation", DD, JD)
    }

    function Zk(DD) {
      var JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!ZD) return Promise.resolve();
      var FD = ID.documentElement.classList,
        kD = function(DD) {
          return FD.add("".concat(SJ, "-").concat(DD))
        },
        sD = function(DD) {
          return FD.remove("".concat(SJ, "-").concat(DD))
        },
        UD = oJ.autoFetchSvg ? [].concat(zD(DJ), zD(zJ)) : TD.concat(Object.keys(ck));
      UD.includes("fa") || UD.push("fa");
      var xD = [".".concat(KJ, ":not([").concat(rJ, "])")].concat(UD.map((function(DD) {
        return ".".concat(DD, ":not([").concat(rJ, "])")
      }))).join(", ");
      if (0 === xD.length) return Promise.resolve();
      var dD = [];
      try {
        dD = OJ(DD.querySelectorAll(xD))
      } catch (jD) {}
      if (!(dD.length > 0)) return Promise.resolve();
      kD("pending"), sD("complete");
      var uD = pk("onTree"),
        pD = dD.reduce((function(DD, JD) {
          try {
            var FD = Ck(JD);
            FD && DD.push(FD)
          } catch (jD) {
            qJ || "MissingIcon" === jD.name && console.error(jD)
          }
          return DD
        }), []);
      return new Promise((function(DD, FD) {
        Promise.all(pD).then((function(FD) {
          Gk(FD, (function() {
            kD("active"), kD("complete"), sD("pending"), "function" === typeof JD && JD(), uD(), DD()
          }))
        })).catch((function(DD) {
          uD(), FD(DD)
        }))
      }))
    }

    function Vk(DD) {
      var JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      Ck(DD).then((function(DD) {
        DD && Gk([DD], JD)
      }))
    }
    var bk = function(DD) {
        var JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          FD = JD.transform,
          kD = void 0 === FD ? PJ : FD,
          sD = JD.symbol,
          UD = void 0 !== sD && sD,
          xD = JD.mask,
          dD = void 0 === xD ? null : xD,
          pD = JD.maskId,
          zD = void 0 === pD ? null : pD,
          jD = JD.classes,
          tD = void 0 === jD ? [] : jD,
          eD = JD.attributes,
          yD = void 0 === eD ? {} : eD,
          hD = JD.styles,
          rD = void 0 === hD ? {} : hD;
        if (DD) {
          var GD = DD.prefix,
            BD = DD.iconName,
            LD = DD.icon;
          return WF(uD({
            type: "icon"
          }, DD), (function() {
            return vF("beforeDOMElementCreation", {
              iconDefinition: DD,
              params: JD
            }), AF({
              icons: {
                main: Fk(LD),
                mask: dD ? Fk(dD.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: GD,
              iconName: BD,
              transform: uD(uD({}, PJ), kD),
              symbol: UD,
              maskId: zD,
              extra: {
                attributes: yD,
                styles: rD,
                classes: tD
              }
            })
          }))
        }
      },
      Tk = {
        mixout: function() {
          return {
            icon: (DD = bk, function(JD) {
              var FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                kD = (JD || {}).icon ? JD : lF(JD || {}),
                sD = FD.mask;
              return sD && (sD = (sD || {}).icon ? sD : lF(sD || {})), DD(kD, uD(uD({}, FD), {}, {
                mask: sD
              }))
            })
          };
          var DD
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(DD) {
              return DD.treeCallback = Zk, DD.nodeCallback = Vk, DD
            }
          }
        },
        provides: function(DD) {
          DD.i2svg = function(DD) {
            var JD = DD.node,
              FD = void 0 === JD ? ID : JD,
              kD = DD.callback;
            return Zk(FD, void 0 === kD ? function() {} : kD)
          }, DD.generateSvgReplacementMutation = function(DD, JD) {
            var FD = JD.iconName,
              kD = JD.prefix,
              sD = JD.transform,
              UD = JD.symbol,
              xD = JD.mask,
              dD = JD.maskId,
              uD = JD.extra;
            return new Promise((function(JD, zD) {
              Promise.all([sk(FD, kD), xD.iconName ? sk(xD.iconName, xD.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(xD) {
                var zD = pD(xD, 2),
                  jD = zD[0],
                  tD = zD[1];
                JD([DD, AF({
                  icons: {
                    main: jD,
                    mask: tD
                  },
                  prefix: kD,
                  iconName: FD,
                  transform: sD,
                  symbol: UD,
                  maskId: dD,
                  extra: uD,
                  watchable: !0
                })])
              })).catch(zD)
            }))
          }, DD.generateAbstractIcon = function(DD) {
            var JD, FD = DD.children,
              kD = DD.attributes,
              sD = DD.main,
              UD = DD.transform,
              xD = wJ(DD.styles);
            return xD.length > 0 && (kD.style = xD), WJ(UD) && (JD = PF("generateAbstractTransformGrouping", {
              main: sD,
              transform: UD,
              containerWidth: sD.width,
              iconWidth: sD.width
            })), FD.push(JD || sD.icon), {
              children: FD,
              attributes: kD
            }
          }
        }
      },
      ik = {
        mixout: function() {
          return {
            layer: function(DD) {
              var JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                FD = JD.classes,
                kD = void 0 === FD ? [] : FD;
              return WF({
                type: "layer"
              }, (function() {
                vF("beforeDOMElementCreation", {
                  assembler: DD,
                  params: JD
                });
                var FD = [];
                return DD((function(DD) {
                  Array.isArray(DD) ? DD.map((function(DD) {
                    FD = FD.concat(DD.abstract)
                  })) : FD = FD.concat(DD.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(oJ.cssPrefix, "-layers")].concat(zD(kD)).join(" ")
                  },
                  children: FD
                }]
              }))
            }
          }
        }
      },
      mk = {
        mixout: function() {
          return {
            counter: function(DD) {
              var JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                FD = JD.title,
                kD = void 0 === FD ? null : FD,
                sD = JD.classes,
                UD = void 0 === sD ? [] : sD,
                xD = JD.attributes,
                dD = void 0 === xD ? {} : xD,
                pD = JD.styles,
                jD = void 0 === pD ? {} : pD;
              return WF({
                type: "counter",
                content: DD
              }, (function() {
                return vF("beforeDOMElementCreation", {
                    content: DD,
                    params: JD
                  }),
                  function(DD) {
                    var JD = DD.content,
                      FD = DD.extra,
                      kD = uD(uD({}, FD.attributes), {}, {
                        class: FD.classes.join(" ")
                      }),
                      sD = wJ(FD.styles);
                    sD.length > 0 && (kD.style = sD);
                    var UD = [];
                    return UD.push({
                      tag: "span",
                      attributes: kD,
                      children: [JD]
                    }), UD
                  }({
                    content: DD.toString(),
                    title: kD,
                    extra: {
                      attributes: dD,
                      styles: jD,
                      classes: ["".concat(oJ.cssPrefix, "-layers-counter")].concat(zD(UD))
                    }
                  })
              }))
            }
          }
        }
      },
      Kk = {
        mixout: function() {
          return {
            text: function(DD) {
              var JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                FD = JD.transform,
                kD = void 0 === FD ? PJ : FD,
                sD = JD.classes,
                UD = void 0 === sD ? [] : sD,
                xD = JD.attributes,
                dD = void 0 === xD ? {} : xD,
                pD = JD.styles,
                jD = void 0 === pD ? {} : pD;
              return WF({
                type: "text",
                content: DD
              }, (function() {
                return vF("beforeDOMElementCreation", {
                  content: DD,
                  params: JD
                }), Dk({
                  content: DD,
                  transform: uD(uD({}, PJ), kD),
                  extra: {
                    attributes: dD,
                    styles: jD,
                    classes: ["".concat(oJ.cssPrefix, "-layers-text")].concat(zD(UD))
                  }
                })
              }))
            }
          }
        },
        provides: function(DD) {
          DD.generateLayersText = function(DD, JD) {
            var FD = JD.transform,
              kD = JD.extra,
              sD = null,
              UD = null;
            if (VD) {
              var xD = parseInt(getComputedStyle(DD).fontSize, 10),
                dD = DD.getBoundingClientRect();
              sD = dD.width / xD, UD = dD.height / xD
            }
            return Promise.resolve([DD, Dk({
              content: DD.innerHTML,
              width: sD,
              height: UD,
              transform: FD,
              extra: kD,
              watchable: !0
            })])
          }
        }
      },
      Ek = new RegExp('"', "ug"),
      Yk = [1105920, 1112319],
      Mk = uD(uD(uD(uD({}, {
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
      Nk = Object.keys(Mk).reduce((function(DD, JD) {
        return DD[JD.toLowerCase()] = Mk[JD], DD
      }), {}),
      ak = Object.keys(Nk).reduce((function(DD, JD) {
        var FD = Nk[JD];
        return DD[JD] = FD[900] || zD(Object.entries(FD))[0][1], DD
      }), {});

    function Rk(DD, JD) {
      var FD = "".concat("data-fa-pseudo-element-pending").concat(JD.replace(":", "-"));
      return new Promise((function(kD, sD) {
        if (null !== DD.getAttribute(FD)) return kD();
        var UD = OJ(DD.children).filter((function(DD) {
            return DD.getAttribute(GJ) === JD
          }))[0],
          xD = qD.getComputedStyle(DD, JD),
          dD = xD.getPropertyValue("font-family"),
          pD = dD.match(EJ),
          jD = xD.getPropertyValue("font-weight"),
          tD = xD.getPropertyValue("content");
        if (UD && !pD) return DD.removeChild(UD), kD();
        if (pD && "none" !== tD && "" !== tD) {
          var eD = xD.getPropertyValue("content"),
            yD = function(DD, JD) {
              var FD = DD.replace(/^['"]|['"]$/g, "").toLowerCase(),
                kD = parseInt(JD),
                sD = isNaN(kD) ? "normal" : kD;
              return (Nk[FD] || {})[sD] || ak[FD]
            }(dD, jD),
            hD = function(DD) {
              return jF(zD(DD.replace(Ek, ""))[0] || "")
            }(eD),
            rD = pD[0].startsWith("FontAwesome"),
            GD = function(DD) {
              var JD = DD.getPropertyValue("font-feature-settings").includes("ss01"),
                FD = DD.getPropertyValue("content").replace(Ek, ""),
                kD = FD.codePointAt(0),
                sD = kD >= Yk[0] && kD <= Yk[1],
                UD = 2 === FD.length && FD[0] === FD[1];
              return sD || UD || JD
            }(xD),
            BD = ZF(yD, hD),
            LD = BD;
          if (rD) {
            var SD = function(DD) {
              var JD = nF[DD],
                FD = ZF("fas", DD);
              return JD || (FD ? {
                prefix: "fas",
                iconName: FD
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(hD);
            SD.iconName && SD.prefix && (BD = SD.iconName, yD = SD.prefix)
          }
          if (!BD || GD || UD && UD.getAttribute(BJ) === yD && UD.getAttribute(LJ) === LD) kD();
          else {
            DD.setAttribute(FD, LD), UD && DD.removeChild(UD);
            var fD = {
                iconName: null,
                prefix: null,
                transform: PJ,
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
              nD = fD.extra;
            nD.attributes[GJ] = JD, sk(BD, yD).then((function(sD) {
              var UD = AF(uD(uD({}, fD), {}, {
                  icons: {
                    main: sD,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: yD,
                  iconName: LD,
                  extra: nD,
                  watchable: !0
                })),
                xD = ID.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === JD ? DD.insertBefore(xD, DD.firstChild) : DD.appendChild(xD), xD.outerHTML = UD.map((function(DD) {
                return uF(DD)
              })).join("\n"), DD.removeAttribute(FD), kD()
            })).catch(sD)
          }
        } else kD()
      }))
    }

    function Hk(DD) {
      return Promise.all([Rk(DD, "::before"), Rk(DD, "::after")])
    }

    function gk(DD) {
      return DD.parentNode !== document.head && !~fJ.indexOf(DD.tagName.toUpperCase()) && !DD.getAttribute(GJ) && (!DD.parentNode || "svg" !== DD.parentNode.tagName)
    }
    var vk = function(DD) {
        return !!DD && nJ.some((function(JD) {
          return DD.includes(JD)
        }))
      },
      Pk = function(DD) {
        if (!DD) return [];
        var JD = new Set,
          FD = DD.split(/,(?![^()]*\))/).map((function(DD) {
            return DD.trim()
          }));
        FD = FD.flatMap((function(DD) {
          return DD.includes("(") ? DD : DD.split(",").map((function(DD) {
            return DD.trim()
          }))
        }));
        var kD, sD = UD(FD);
        try {
          for (sD.s(); !(kD = sD.n()).done;) {
            var xD = kD.value;
            if (vk(xD)) {
              var dD = nJ.reduce((function(DD, JD) {
                return DD.replace(JD, "")
              }), xD);
              "" !== dD && "*" !== dD && JD.add(dD)
            }
          }
        } catch (uD) {
          sD.e(uD)
        } finally {
          sD.f()
        }
        return JD
      };

    function lk(DD) {
      if (ZD) {
        var JD;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) JD = DD;
        else if (oJ.searchPseudoElementsFullScan) JD = DD.querySelectorAll("*");
        else {
          var FD, kD = new Set,
            sD = UD(document.styleSheets);
          try {
            for (sD.s(); !(FD = sD.n()).done;) {
              var xD = FD.value;
              try {
                var dD, uD = UD(xD.cssRules);
                try {
                  for (uD.s(); !(dD = uD.n()).done;) {
                    var pD, zD = dD.value,
                      jD = UD(Pk(zD.selectorText));
                    try {
                      for (jD.s(); !(pD = jD.n()).done;) {
                        var tD = pD.value;
                        kD.add(tD)
                      }
                    } catch (yD) {
                      jD.e(yD)
                    } finally {
                      jD.f()
                    }
                  }
                } catch (yD) {
                  uD.e(yD)
                } finally {
                  uD.f()
                }
              } catch (hD) {
                oJ.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(xD.href, " (").concat(hD.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (yD) {
            sD.e(yD)
          } finally {
            sD.f()
          }
          if (!kD.size) return;
          var eD = Array.from(kD).join(", ");
          try {
            JD = DD.querySelectorAll(eD)
          } catch (rD) {}
        }
        return new Promise((function(DD, FD) {
          var kD = OJ(JD).filter(gk).map(Hk),
            sD = pk("searchPseudoElements");
          Lk(), Promise.all(kD).then((function() {
            sD(), Sk(), DD()
          })).catch((function() {
            sD(), Sk(), FD()
          }))
        }))
      }
    }
    var Ok = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(DD) {
              return DD.pseudoElementsCallback = lk, DD
            }
          }
        },
        provides: function(DD) {
          DD.pseudoElements2svg = function(DD) {
            var JD = DD.node,
              FD = void 0 === JD ? ID : JD;
            oJ.searchPseudoElements && lk(FD)
          }
        }
      },
      Qk = !1,
      Xk = function(DD) {
        return DD.toLowerCase().split(" ").reduce((function(DD, JD) {
          var FD = JD.toLowerCase().split("-"),
            kD = FD[0],
            sD = FD.slice(1).join("-");
          if (kD && "h" === sD) return DD.flipX = !0, DD;
          if (kD && "v" === sD) return DD.flipY = !0, DD;
          if (sD = parseFloat(sD), isNaN(sD)) return DD;
          switch (kD) {
            case "grow":
              DD.size = DD.size + sD;
              break;
            case "shrink":
              DD.size = DD.size - sD;
              break;
            case "left":
              DD.x = DD.x - sD;
              break;
            case "right":
              DD.x = DD.x + sD;
              break;
            case "up":
              DD.y = DD.y - sD;
              break;
            case "down":
              DD.y = DD.y + sD;
              break;
            case "rotate":
              DD.rotate = DD.rotate + sD
          }
          return DD
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      wk = {
        mixout: function() {
          return {
            parse: {
              transform: function(DD) {
                return Xk(DD)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(DD, JD) {
              var FD = JD.getAttribute("data-fa-transform");
              return FD && (DD.transform = Xk(FD)), DD
            }
          }
        },
        provides: function(DD) {
          DD.generateAbstractTransformGrouping = function(DD) {
            var JD = DD.main,
              FD = DD.transform,
              kD = DD.containerWidth,
              sD = DD.iconWidth,
              UD = {
                transform: "translate(".concat(kD / 2, " 256)")
              },
              xD = "translate(".concat(32 * FD.x, ", ").concat(32 * FD.y, ") "),
              dD = "scale(".concat(FD.size / 16 * (FD.flipX ? -1 : 1), ", ").concat(FD.size / 16 * (FD.flipY ? -1 : 1), ") "),
              pD = "rotate(".concat(FD.rotate, " 0 0)"),
              zD = {
                outer: UD,
                inner: {
                  transform: "".concat(xD, " ").concat(dD, " ").concat(pD)
                },
                path: {
                  transform: "translate(".concat(sD / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: uD({}, zD.outer),
              children: [{
                tag: "g",
                attributes: uD({}, zD.inner),
                children: [{
                  tag: JD.icon.tag,
                  children: JD.icon.children,
                  attributes: uD(uD({}, JD.icon.attributes), zD.path)
                }]
              }]
            }
          }
        }
      },
      Wk = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function Ak(DD) {
      var JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return DD.attributes && (DD.attributes.fill || JD) && (DD.attributes.fill = "black"), DD
    }
    var Ds = {
        hooks: function() {
          return {
            parseNodeAttributes: function(DD, JD) {
              var FD = JD.getAttribute("data-fa-mask"),
                kD = FD ? EF(FD.split(" ").map((function(DD) {
                  return DD.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return kD.prefix || (kD.prefix = TF()), DD.mask = kD, DD.maskId = JD.getAttribute("data-fa-mask-id"), DD
            }
          }
        },
        provides: function(DD) {
          DD.generateAbstractMask = function(DD) {
            var JD, FD = DD.children,
              kD = DD.attributes,
              sD = DD.main,
              UD = DD.mask,
              xD = DD.maskId,
              dD = DD.transform,
              pD = sD.width,
              zD = sD.icon,
              jD = UD.width,
              tD = UD.icon,
              eD = function(DD) {
                var JD = DD.transform,
                  FD = DD.containerWidth,
                  kD = DD.iconWidth,
                  sD = {
                    transform: "translate(".concat(FD / 2, " 256)")
                  },
                  UD = "translate(".concat(32 * JD.x, ", ").concat(32 * JD.y, ") "),
                  xD = "scale(".concat(JD.size / 16 * (JD.flipX ? -1 : 1), ", ").concat(JD.size / 16 * (JD.flipY ? -1 : 1), ") "),
                  dD = "rotate(".concat(JD.rotate, " 0 0)");
                return {
                  outer: sD,
                  inner: {
                    transform: "".concat(UD, " ").concat(xD, " ").concat(dD)
                  },
                  path: {
                    transform: "translate(".concat(kD / 2 * -1, " -256)")
                  }
                }
              }({
                transform: dD,
                containerWidth: jD,
                iconWidth: pD
              }),
              yD = {
                tag: "rect",
                attributes: uD(uD({}, Wk), {}, {
                  fill: "white"
                })
              },
              hD = zD.children ? {
                children: zD.children.map(Ak)
              } : {},
              rD = {
                tag: "g",
                attributes: uD({}, eD.inner),
                children: [Ak(uD({
                  tag: zD.tag,
                  attributes: uD(uD({}, zD.attributes), eD.path)
                }, hD))]
              },
              GD = {
                tag: "g",
                attributes: uD({}, eD.outer),
                children: [rD]
              },
              BD = "mask-".concat(xD || lJ()),
              LD = "clip-".concat(xD || lJ()),
              SD = {
                tag: "mask",
                attributes: uD(uD({}, Wk), {}, {
                  id: BD,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [yD, GD]
              },
              fD = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: LD
                  },
                  children: (JD = tD, "g" === JD.tag ? JD.children : [JD])
                }, SD]
              };
            return FD.push(fD, {
              tag: "rect",
              attributes: uD({
                fill: "currentColor",
                "clip-path": "url(#".concat(LD, ")"),
                mask: "url(#".concat(BD, ")")
              }, Wk)
            }), {
              children: FD,
              attributes: kD
            }
          }
        }
      },
      Fs = {
        provides: function(DD) {
          var JD = !1;
          qD.matchMedia && (JD = qD.matchMedia("(prefers-reduced-motion: reduce)").matches), DD.missingIconAbstract = function() {
            var DD = [],
              FD = {
                fill: "currentColor"
              },
              kD = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            DD.push({
              tag: "path",
              attributes: uD(uD({}, FD), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var sD = uD(uD({}, kD), {}, {
                attributeName: "opacity"
              }),
              UD = {
                tag: "circle",
                attributes: uD(uD({}, FD), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return JD || UD.children.push({
              tag: "animate",
              attributes: uD(uD({}, kD), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: uD(uD({}, sD), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), DD.push(UD), DD.push({
              tag: "path",
              attributes: uD(uD({}, FD), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: JD ? [] : [{
                tag: "animate",
                attributes: uD(uD({}, sD), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), JD || DD.push({
              tag: "path",
              attributes: uD(uD({}, FD), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: uD(uD({}, sD), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: DD
            }
          }
        }
      };
    ! function(DD, JD) {
      var FD = JD.mixoutsTo;
      aF = DD, RF = {}, Object.keys(HF).forEach((function(DD) {
        -1 === oF.indexOf(DD) && delete HF[DD]
      })), aF.forEach((function(DD) {
        var JD = DD.mixout ? DD.mixout() : {};
        if (Object.keys(JD).forEach((function(DD) {
            "function" === typeof JD[DD] && (FD[DD] = JD[DD]), "object" === tD(JD[DD]) && Object.keys(JD[DD]).forEach((function(kD) {
              FD[DD] || (FD[DD] = {}), FD[DD][kD] = JD[DD][kD]
            }))
          })), DD.hooks) {
          var kD = DD.hooks();
          Object.keys(kD).forEach((function(DD) {
            RF[DD] || (RF[DD] = []), RF[DD].push(kD[DD])
          }))
        }
        DD.provides && DD.provides(HF)
      }))
    }([FF, Tk, ik, mk, Kk, Ok, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              Lk(), Qk = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            nk(gF("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            fk && fk.disconnect()
          },
          watch: function(DD) {
            var JD = DD.observeMutationsRoot;
            Qk ? Sk() : nk(gF("mutationObserverCallbacks", {
              observeMutationsRoot: JD
            }))
          }
        }
      }
    }, wk, Ds, Fs, {
      hooks: function() {
        return {
          parseNodeAttributes: function(DD, JD) {
            var FD = JD.getAttribute("data-fa-symbol"),
              kD = null !== FD && ("" === FD || FD);
            return DD.symbol = kD, DD
          }
        }
      }
    }], {
      mixoutsTo: XF
    });
    var ks = XF.noAuto,
      ss = XF.config,
      Us = XF.library,
      xs = XF.dom,
      ds = XF.parse,
      us = XF.findIconDefinition,
      ps = XF.toHtml,
      zs = XF.icon,
      ts = XF.layer,
      es = XF.text,
      ys = XF.counter
  },
  9690: DD => {
    DD.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);