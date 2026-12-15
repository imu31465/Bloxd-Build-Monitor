/*! For license information please see bgtm8b.fa-renderer.9ed1320e.chunk.js.LICENSE.txt */
export const id = 43;
export const ids = [43];
export const modules = {
  9383: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      FontAwesomeIcon: () => GO
    });
    var kO = EO(9375),
      LO = EO(7444),
      zO = EO.n(LO),
      nO = EO(58);

    function dO(OO, yO) {
      (null == yO || yO > OO.length) && (yO = OO.length);
      for (var EO = 0, kO = Array(yO); EO < yO; EO++) kO[EO] = OO[EO];
      return kO
    }

    function BO(OO, yO, EO) {
      return (yO = function(OO) {
        var yO = function(OO, yO) {
          if ("object" != typeof OO || !OO) return OO;
          var EO = OO[Symbol.toPrimitive];
          if (void 0 !== EO) {
            var kO = EO.call(OO, yO || "default");
            if ("object" != typeof kO) return kO;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === yO ? String : Number)(OO)
        }(OO, "string");
        return "symbol" == typeof yO ? yO : yO + ""
      }(yO)) in OO ? Object.defineProperty(OO, yO, {
        value: EO,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : OO[yO] = EO, OO
    }

    function HO(OO, yO) {
      var EO = Object.keys(OO);
      if (Object.getOwnPropertySymbols) {
        var kO = Object.getOwnPropertySymbols(OO);
        yO && (kO = kO.filter((function(yO) {
          return Object.getOwnPropertyDescriptor(OO, yO).enumerable
        }))), EO.push.apply(EO, kO)
      }
      return EO
    }

    function QO(OO) {
      for (var yO = 1; yO < arguments.length; yO++) {
        var EO = null != arguments[yO] ? arguments[yO] : {};
        yO % 2 ? HO(Object(EO), !0).forEach((function(yO) {
          BO(OO, yO, EO[yO])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(OO, Object.getOwnPropertyDescriptors(EO)) : HO(Object(EO)).forEach((function(yO) {
          Object.defineProperty(OO, yO, Object.getOwnPropertyDescriptor(EO, yO))
        }))
      }
      return OO
    }

    function hO(OO, yO) {
      return function(OO) {
        if (Array.isArray(OO)) return OO
      }(OO) || function(OO, yO) {
        var EO = null == OO ? null : "undefined" != typeof Symbol && OO[Symbol.iterator] || OO["@@iterator"];
        if (null != EO) {
          var kO, LO, zO, nO, dO = [],
            BO = !0,
            HO = !1;
          try {
            if (zO = (EO = EO.call(OO)).next, 0 === yO) {
              if (Object(EO) !== EO) return;
              BO = !1
            } else
              for (; !(BO = (kO = zO.call(EO)).done) && (dO.push(kO.value), dO.length !== yO); BO = !0);
          } catch (OO) {
            HO = !0, LO = OO
          } finally {
            try {
              if (!BO && null != EO.return && (nO = EO.return(), Object(nO) !== nO)) return
            } finally {
              if (HO) throw LO
            }
          }
          return dO
        }
      }(OO, yO) || gO(OO, yO) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function VO(OO) {
      return function(OO) {
        if (Array.isArray(OO)) return dO(OO)
      }(OO) || function(OO) {
        if ("undefined" != typeof Symbol && null != OO[Symbol.iterator] || null != OO["@@iterator"]) return Array.from(OO)
      }(OO) || gO(OO) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function tO(OO) {
      return tO = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(OO) {
        return typeof OO
      } : function(OO) {
        return OO && "function" == typeof Symbol && OO.constructor === Symbol && OO !== Symbol.prototype ? "symbol" : typeof OO
      }, tO(OO)
    }

    function gO(OO, yO) {
      if (OO) {
        if ("string" == typeof OO) return dO(OO, yO);
        var EO = {}.toString.call(OO).slice(8, -1);
        return "Object" === EO && OO.constructor && (EO = OO.constructor.name), "Map" === EO || "Set" === EO ? Array.from(OO) : "Arguments" === EO || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(EO) ? dO(OO, yO) : void 0
      }
    }
    var wO;
    try {
      var bO = EO(9389);
      wO = bO.version
    } catch (vO) {
      wO = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function DO(OO) {
      var yO = OO.beat,
        EO = OO.fade,
        kO = OO.beatFade,
        LO = OO.bounce,
        zO = OO.shake,
        nO = OO.flash,
        dO = OO.spin,
        HO = OO.spinPulse,
        QO = OO.spinReverse,
        VO = OO.pulse,
        tO = OO.fixedWidth,
        gO = OO.inverse,
        bO = OO.border,
        DO = OO.listItem,
        UO = OO.flip,
        RO = OO.size,
        KO = OO.rotation,
        cO = OO.pull,
        FO = OO.swapOpacity,
        fO = OO.rotateBy,
        GO = OO.widthAuto,
        ZO = function(OO, yO) {
          for (var EO = hO(OO.split("-"), 2), kO = EO[0], LO = EO[1], zO = hO(yO.split("-"), 2), nO = zO[0], dO = zO[1], BO = kO.split("."), HO = nO.split("."), QO = 0; QO < Math.max(BO.length, HO.length); QO++) {
            var VO = BO[QO] || "0",
              tO = HO[QO] || "0",
              gO = parseInt(VO, 10),
              wO = parseInt(tO, 10);
            if (gO !== wO) return gO > wO
          }
          for (var bO = 0; bO < Math.max(BO.length, HO.length); bO++) {
            var DO = BO[bO] || "0",
              UO = HO[bO] || "0";
            if (DO !== UO && DO.length !== UO.length) return DO.length < UO.length
          }
          return !(LO && !dO)
        }(wO, "7.0.0"),
        vO = BO(BO(BO(BO(BO(BO({
          "fa-beat": yO,
          "fa-fade": EO,
          "fa-beat-fade": kO,
          "fa-bounce": LO,
          "fa-shake": zO,
          "fa-flash": nO,
          "fa-spin": dO,
          "fa-spin-reverse": QO,
          "fa-spin-pulse": HO,
          "fa-pulse": VO,
          "fa-fw": tO,
          "fa-inverse": gO,
          "fa-border": bO,
          "fa-li": DO,
          "fa-flip": !0 === UO,
          "fa-flip-horizontal": "horizontal" === UO || "both" === UO,
          "fa-flip-vertical": "vertical" === UO || "both" === UO
        }, "fa-".concat(RO), "undefined" !== typeof RO && null !== RO), "fa-rotate-".concat(KO), "undefined" !== typeof KO && null !== KO && 0 !== KO), "fa-pull-".concat(cO), "undefined" !== typeof cO && null !== cO), "fa-swap-opacity", FO), "fa-rotate-by", ZO && fO), "fa-width-auto", ZO && GO);
      return Object.keys(vO).map((function(OO) {
        return vO[OO] ? OO : null
      })).filter((function(OO) {
        return OO
      }))
    }

    function UO(OO) {
      return yO = OO, (yO -= 0) === yO ? OO : (OO = OO.replace(/[\-_\s]+(.)?/g, (function(OO, yO) {
        return yO ? yO.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + OO.substr(1);
      var yO
    }
    var RO = ["style"];
    var KO = !1;
    try {
      KO = !0
    } catch (vO) {}

    function cO(OO) {
      return OO && "object" === tO(OO) && OO.prefix && OO.iconName && OO.icon ? OO : kO.parse.icon ? kO.parse.icon(OO) : null === OO ? null : OO && "object" === tO(OO) && OO.prefix && OO.iconName ? OO : Array.isArray(OO) && 2 === OO.length ? {
        prefix: OO[0],
        iconName: OO[1]
      } : "string" === typeof OO ? {
        prefix: "fas",
        iconName: OO
      } : void 0
    }

    function FO(OO, yO) {
      return Array.isArray(yO) && yO.length > 0 || !Array.isArray(yO) && yO ? BO({}, OO, yO) : {}
    }
    var fO = {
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
      GO = nO.forwardRef((function(OO, yO) {
        var EO = QO(QO({}, fO), OO),
          LO = EO.icon,
          zO = EO.mask,
          nO = EO.symbol,
          dO = EO.className,
          BO = EO.title,
          HO = EO.titleId,
          hO = EO.maskId,
          tO = cO(LO),
          gO = FO("classes", [].concat(VO(DO(EO)), VO((dO || "").split(" ")))),
          wO = FO("transform", "string" === typeof EO.transform ? kO.parse.transform(EO.transform) : EO.transform),
          bO = FO("mask", cO(zO)),
          UO = (0, kO.icon)(tO, QO(QO(QO(QO({}, gO), wO), bO), {}, {
            symbol: nO,
            title: BO,
            titleId: HO,
            maskId: hO
          }));
        if (!UO) return function() {
          var OO;
          !KO && console && "function" === typeof console.error && (OO = console).error.apply(OO, arguments)
        }("Could not find icon", tO), null;
        var RO = UO.abstract,
          GO = {
            ref: yO
          };
        return Object.keys(EO).forEach((function(OO) {
          fO.hasOwnProperty(OO) || (GO[OO] = EO[OO])
        })), ZO(RO[0], GO)
      }));
    GO.displayName = "FontAwesomeIcon", GO.propTypes = {
      beat: zO().bool,
      border: zO().bool,
      beatFade: zO().bool,
      bounce: zO().bool,
      className: zO().string,
      fade: zO().bool,
      flash: zO().bool,
      mask: zO().oneOfType([zO().object, zO().array, zO().string]),
      maskId: zO().string,
      fixedWidth: zO().bool,
      inverse: zO().bool,
      flip: zO().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: zO().oneOfType([zO().object, zO().array, zO().string]),
      listItem: zO().bool,
      pull: zO().oneOf(["right", "left"]),
      pulse: zO().bool,
      rotation: zO().oneOf([0, 90, 180, 270]),
      rotateBy: zO().bool,
      shake: zO().bool,
      size: zO().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: zO().bool,
      spinPulse: zO().bool,
      spinReverse: zO().bool,
      symbol: zO().oneOfType([zO().bool, zO().string]),
      title: zO().string,
      titleId: zO().string,
      transform: zO().oneOfType([zO().string, zO().object]),
      swapOpacity: zO().bool,
      widthAuto: zO().bool
    };
    var ZO = function OO(yO, EO) {
      var kO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof EO) return EO;
      var LO = (EO.children || []).map((function(EO) {
          return OO(yO, EO)
        })),
        zO = Object.keys(EO.attributes || {}).reduce((function(OO, yO) {
          var kO = EO.attributes[yO];
          switch (yO) {
            case "class":
              OO.attrs.className = kO, delete EO.attributes.class;
              break;
            case "style":
              OO.attrs.style = kO.split(";").map((function(OO) {
                return OO.trim()
              })).filter((function(OO) {
                return OO
              })).reduce((function(OO, yO) {
                var EO, kO = yO.indexOf(":"),
                  LO = UO(yO.slice(0, kO)),
                  zO = yO.slice(kO + 1).trim();
                return LO.startsWith("webkit") ? OO[(EO = LO, EO.charAt(0).toUpperCase() + EO.slice(1))] = zO : OO[LO] = zO, OO
              }), {});
              break;
            default:
              0 === yO.indexOf("aria-") || 0 === yO.indexOf("data-") ? OO.attrs[yO.toLowerCase()] = kO : OO.attrs[UO(yO)] = kO
          }
          return OO
        }), {
          attrs: {}
        }),
        nO = kO.style,
        dO = void 0 === nO ? {} : nO,
        BO = function(OO, yO) {
          if (null == OO) return {};
          var EO, kO, LO = function(OO, yO) {
            if (null == OO) return {};
            var EO = {};
            for (var kO in OO)
              if ({}.hasOwnProperty.call(OO, kO)) {
                if (-1 !== yO.indexOf(kO)) continue;
                EO[kO] = OO[kO]
              } return EO
          }(OO, yO);
          if (Object.getOwnPropertySymbols) {
            var zO = Object.getOwnPropertySymbols(OO);
            for (kO = 0; kO < zO.length; kO++) EO = zO[kO], -1 === yO.indexOf(EO) && {}.propertyIsEnumerable.call(OO, EO) && (LO[EO] = OO[EO])
          }
          return LO
        }(kO, RO);
      return zO.attrs.style = QO(QO({}, zO.attrs.style), dO), yO.apply(void 0, [EO.tag, QO(QO({}, zO.attrs), BO)].concat(VO(LO)))
    }.bind(null, nO.createElement)
  },
  7446: (OO, yO, EO) => {
    var kO = EO(7449);

    function LO() {}

    function zO() {}
    zO.resetWarningCache = LO, OO.exports = function() {
      function OO(OO, yO, EO, LO, zO, nO) {
        if (nO !== kO) {
          var dO = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw dO.name = "Invariant Violation", dO
        }
      }

      function yO() {
        return OO
      }
      OO.isRequired = OO;
      var EO = {
        array: OO,
        bigint: OO,
        bool: OO,
        func: OO,
        number: OO,
        object: OO,
        string: OO,
        symbol: OO,
        any: OO,
        arrayOf: yO,
        element: OO,
        elementType: OO,
        instanceOf: yO,
        node: OO,
        objectOf: yO,
        oneOf: yO,
        oneOfType: yO,
        shape: yO,
        exact: yO,
        checkPropTypes: zO,
        resetWarningCache: LO
      };
      return EO.PropTypes = EO, EO
    }
  },
  7444: (OO, yO, EO) => {
    OO.exports = EO(7446)()
  },
  7449: OO => {
    OO.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  9375: (OO, yO, EO) => {
    function kO(OO, yO) {
      (null == yO || yO > OO.length) && (yO = OO.length);
      for (var EO = 0, kO = Array(yO); EO < yO; EO++) kO[EO] = OO[EO];
      return kO
    }

    function LO(OO, yO) {
      for (var EO = 0; EO < yO.length; EO++) {
        var kO = yO[EO];
        kO.enumerable = kO.enumerable || !1, kO.configurable = !0, "value" in kO && (kO.writable = !0), Object.defineProperty(OO, hO(kO.key), kO)
      }
    }

    function zO(OO, yO) {
      var EO = "undefined" != typeof Symbol && OO[Symbol.iterator] || OO["@@iterator"];
      if (!EO) {
        if (Array.isArray(OO) || (EO = tO(OO)) || yO && OO && "number" == typeof OO.length) {
          EO && (OO = EO);
          var kO = 0,
            LO = function() {};
          return {
            s: LO,
            n: function() {
              return kO >= OO.length ? {
                done: !0
              } : {
                done: !1,
                value: OO[kO++]
              }
            },
            e: function(OO) {
              throw OO
            },
            f: LO
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var zO, nO = !0,
        dO = !1;
      return {
        s: function() {
          EO = EO.call(OO)
        },
        n: function() {
          var OO = EO.next();
          return nO = OO.done, OO
        },
        e: function(OO) {
          dO = !0, zO = OO
        },
        f: function() {
          try {
            nO || null == EO.return || EO.return()
          } finally {
            if (dO) throw zO
          }
        }
      }
    }

    function nO(OO, yO, EO) {
      return (yO = hO(yO)) in OO ? Object.defineProperty(OO, yO, {
        value: EO,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : OO[yO] = EO, OO
    }

    function dO(OO, yO) {
      var EO = Object.keys(OO);
      if (Object.getOwnPropertySymbols) {
        var kO = Object.getOwnPropertySymbols(OO);
        yO && (kO = kO.filter((function(yO) {
          return Object.getOwnPropertyDescriptor(OO, yO).enumerable
        }))), EO.push.apply(EO, kO)
      }
      return EO
    }

    function BO(OO) {
      for (var yO = 1; yO < arguments.length; yO++) {
        var EO = null != arguments[yO] ? arguments[yO] : {};
        yO % 2 ? dO(Object(EO), !0).forEach((function(yO) {
          nO(OO, yO, EO[yO])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(OO, Object.getOwnPropertyDescriptors(EO)) : dO(Object(EO)).forEach((function(yO) {
          Object.defineProperty(OO, yO, Object.getOwnPropertyDescriptor(EO, yO))
        }))
      }
      return OO
    }

    function HO(OO, yO) {
      return function(OO) {
        if (Array.isArray(OO)) return OO
      }(OO) || function(OO, yO) {
        var EO = null == OO ? null : "undefined" != typeof Symbol && OO[Symbol.iterator] || OO["@@iterator"];
        if (null != EO) {
          var kO, LO, zO, nO, dO = [],
            BO = !0,
            HO = !1;
          try {
            if (zO = (EO = EO.call(OO)).next, 0 === yO) {
              if (Object(EO) !== EO) return;
              BO = !1
            } else
              for (; !(BO = (kO = zO.call(EO)).done) && (dO.push(kO.value), dO.length !== yO); BO = !0);
          } catch (OO) {
            HO = !0, LO = OO
          } finally {
            try {
              if (!BO && null != EO.return && (nO = EO.return(), Object(nO) !== nO)) return
            } finally {
              if (HO) throw LO
            }
          }
          return dO
        }
      }(OO, yO) || tO(OO, yO) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function QO(OO) {
      return function(OO) {
        if (Array.isArray(OO)) return kO(OO)
      }(OO) || function(OO) {
        if ("undefined" != typeof Symbol && null != OO[Symbol.iterator] || null != OO["@@iterator"]) return Array.from(OO)
      }(OO) || tO(OO) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function hO(OO) {
      var yO = function(OO, yO) {
        if ("object" != typeof OO || !OO) return OO;
        var EO = OO[Symbol.toPrimitive];
        if (void 0 !== EO) {
          var kO = EO.call(OO, yO || "default");
          if ("object" != typeof kO) return kO;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === yO ? String : Number)(OO)
      }(OO, "string");
      return "symbol" == typeof yO ? yO : yO + ""
    }

    function VO(OO) {
      return VO = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(OO) {
        return typeof OO
      } : function(OO) {
        return OO && "function" == typeof Symbol && OO.constructor === Symbol && OO !== Symbol.prototype ? "symbol" : typeof OO
      }, VO(OO)
    }

    function tO(OO, yO) {
      if (OO) {
        if ("string" == typeof OO) return kO(OO, yO);
        var EO = {}.toString.call(OO).slice(8, -1);
        return "Object" === EO && OO.constructor && (EO = OO.constructor.name), "Map" === EO || "Set" === EO ? Array.from(OO) : "Arguments" === EO || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(EO) ? kO(OO, yO) : void 0
      }
    }
    EO.r(yO), EO.d(yO, {
      api: () => AE,
      config: () => kL,
      counter: () => VL,
      dom: () => zL,
      findIconDefinition: () => dL,
      icon: () => HL,
      layer: () => QL,
      library: () => LL,
      noAuto: () => EL,
      parse: () => nL,
      text: () => hL,
      toHtml: () => BL
    });
    var gO = function() {},
      wO = {},
      bO = {},
      DO = null,
      UO = {
        mark: gO,
        measure: gO
      };
    try {
      "undefined" !== typeof window && (wO = window), "undefined" !== typeof document && (bO = document), "undefined" !== typeof MutationObserver && (DO = MutationObserver), "undefined" !== typeof performance && (UO = performance)
    } catch (XO) {}
    var RO, KO, cO = (wO.navigator || {}).userAgent,
      FO = void 0 === cO ? "" : cO,
      fO = wO,
      GO = bO,
      ZO = DO,
      vO = UO,
      JO = (fO.document, !!GO.documentElement && !!GO.head && "function" === typeof GO.addEventListener && "function" === typeof GO.createElement),
      pO = ~FO.indexOf("MSIE") || ~FO.indexOf("Trident/"),
      mO = {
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
      jO = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      sO = "classic",
      oO = "duotone",
      iO = "sharp",
      lO = "sharp-duotone",
      TO = "chisel",
      uO = "etch",
      qO = "graphite",
      xO = "jelly",
      NO = "jelly-duo",
      IO = "jelly-fill",
      YO = "notdog",
      XO = "notdog-duo",
      aO = "slab",
      CO = "slab-press",
      PO = "thumbprint",
      rO = "utility",
      WO = "utility-duo",
      AO = "utility-fill",
      eO = "whiteboard",
      SO = [sO, oO, iO, lO, TO, uO, qO, xO, NO, IO, YO, XO, aO, CO, PO, rO, WO, AO, eO],
      MO = (nO(nO(nO(nO(nO(nO(nO(nO(nO(nO(RO = {}, sO, "Classic"), oO, "Duotone"), iO, "Sharp"), lO, "Sharp Duotone"), TO, "Chisel"), uO, "Etch"), qO, "Graphite"), xO, "Jelly"), NO, "Jelly Duo"), IO, "Jelly Fill"), nO(nO(nO(nO(nO(nO(nO(nO(nO(RO, YO, "Notdog"), XO, "Notdog Duo"), aO, "Slab"), CO, "Slab Press"), PO, "Thumbprint"), rO, "Utility"), WO, "Utility Duo"), AO, "Utility Fill"), eO, "Whiteboard"), new Map([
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
      Oy = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      yy = {
        fak: "kit",
        "fa-kit": "kit"
      },
      Ey = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      ky = (nO(nO({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      Ly = {
        "kit-duotone": "fakd"
      },
      zy = "duotone-group",
      ny = "swap-opacity",
      dy = "primary",
      By = "secondary",
      Hy = (nO(nO(nO(nO(nO(nO(nO(nO(nO(nO(KO = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), nO(nO(nO(nO(nO(nO(nO(nO(nO(KO, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), nO(nO({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      Qy = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      hy = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      Vy = hy.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      ty = [].concat(QO(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", zy, ny, dy, By]).concat(hy.map((function(OO) {
        return "".concat(OO, "x")
      }))).concat(Vy.map((function(OO) {
        return "w-".concat(OO)
      }))),
      gy = "___FONT_AWESOME___",
      wy = "svg-inline--fa",
      by = "data-fa-i2svg",
      Dy = "data-fa-pseudo-element",
      Uy = "data-prefix",
      Ry = "data-icon",
      Ky = "fontawesome-i2svg",
      cy = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      Fy = ["::before", "::after", ":before", ":after"],
      fy = function() {
        try {
          return !0
        } catch (OO) {
          return !1
        }
      }();

    function Gy(OO) {
      return new Proxy(OO, {
        get: function(OO, yO) {
          return yO in OO ? OO[yO] : OO[sO]
        }
      })
    }
    var Zy = BO({}, mO);
    Zy[sO] = BO(BO(BO(BO({}, {
      "fa-duotone": "duotone"
    }), mO[sO]), yy), Ey);
    var vy = Gy(Zy),
      Jy = BO({}, {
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
    Jy[sO] = BO(BO(BO(BO({}, {
      duotone: "fad"
    }), Jy[sO]), ky), Ly);
    var py = Gy(Jy),
      my = BO({}, Hy);
    my[sO] = BO(BO({}, my[sO]), {
      fak: "fa-kit"
    });
    var jy = Gy(my),
      sy = BO({}, {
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
    sy[sO] = BO(BO({}, sy[sO]), {
      "fa-kit": "fak"
    });
    Gy(sy);
    var oy = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      iy = "fa-layers-text",
      ly = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      Ty = (Gy(BO({}, {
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
      uy = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      qy = [].concat(QO(["kit"]), QO(ty)),
      xy = fO.FontAwesomeConfig || {};
    if (GO && "function" === typeof GO.querySelector) {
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
      ].forEach((function(OO) {
        var yO = HO(OO, 2),
          EO = yO[0],
          kO = yO[1],
          LO = function(OO) {
            return "" === OO || "false" !== OO && ("true" === OO || OO)
          }(function(OO) {
            var yO = GO.querySelector("script[" + OO + "]");
            if (yO) return yO.getAttribute(OO)
          }(EO));
        void 0 !== LO && null !== LO && (xy[kO] = LO)
      }))
    }
    var Ny = {
      styleDefault: "solid",
      familyDefault: sO,
      cssPrefix: "fa",
      replacementClass: wy,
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
    xy.familyPrefix && (xy.cssPrefix = xy.familyPrefix);
    var Iy = BO(BO({}, Ny), xy);
    Iy.autoReplaceSvg || (Iy.observeMutations = !1);
    var Yy = {};
    Object.keys(Ny).forEach((function(OO) {
      Object.defineProperty(Yy, OO, {
        enumerable: !0,
        set: function(yO) {
          Iy[OO] = yO, Xy.forEach((function(OO) {
            return OO(Yy)
          }))
        },
        get: function() {
          return Iy[OO]
        }
      })
    })), Object.defineProperty(Yy, "familyPrefix", {
      enumerable: !0,
      set: function(OO) {
        Iy.cssPrefix = OO, Xy.forEach((function(OO) {
          return OO(Yy)
        }))
      },
      get: function() {
        return Iy.cssPrefix
      }
    }), fO.FontAwesomeConfig = Yy;
    var Xy = [];
    var ay = 16,
      Cy = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function Py() {
      for (var OO = 12, yO = ""; OO-- > 0;) yO += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return yO
    }

    function ry(OO) {
      for (var yO = [], EO = (OO || []).length >>> 0; EO--;) yO[EO] = OO[EO];
      return yO
    }

    function Wy(OO) {
      return OO.classList ? ry(OO.classList) : (OO.getAttribute("class") || "").split(" ").filter((function(OO) {
        return OO
      }))
    }

    function Ay(OO) {
      return "".concat(OO).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function ey(OO) {
      return Object.keys(OO || {}).reduce((function(yO, EO) {
        return yO + "".concat(EO, ": ").concat(OO[EO].trim(), ";")
      }), "")
    }

    function Sy(OO) {
      return OO.size !== Cy.size || OO.x !== Cy.x || OO.y !== Cy.y || OO.rotate !== Cy.rotate || OO.flipX || OO.flipY
    }

    function My() {
      var OO = "fa",
        yO = wy,
        EO = Yy.cssPrefix,
        kO = Yy.replacementClass,
        LO = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (EO !== OO || kO !== yO) {
        var zO = new RegExp("\\.".concat(OO, "\\-"), "g"),
          nO = new RegExp("\\--".concat(OO, "\\-"), "g"),
          dO = new RegExp("\\.".concat(yO), "g");
        LO = LO.replace(zO, ".".concat(EO, "-")).replace(nO, "--".concat(EO, "-")).replace(dO, ".".concat(kO))
      }
      return LO
    }
    var OE = !1;

    function yE() {
      Yy.autoAddCss && !OE && (! function(OO) {
        if (OO && JO) {
          var yO = GO.createElement("style");
          yO.setAttribute("type", "text/css"), yO.innerHTML = OO;
          for (var EO = GO.head.childNodes, kO = null, LO = EO.length - 1; LO > -1; LO--) {
            var zO = EO[LO],
              nO = (zO.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(nO) > -1 && (kO = zO)
          }
          GO.head.insertBefore(yO, kO)
        }
      }(My()), OE = !0)
    }
    var EE = {
        mixout: function() {
          return {
            dom: {
              css: My,
              insertCss: yE
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              yE()
            },
            beforeI2svg: function() {
              yE()
            }
          }
        }
      },
      kE = fO || {};
    kE[gy] || (kE[gy] = {}), kE[gy].styles || (kE[gy].styles = {}), kE[gy].hooks || (kE[gy].hooks = {}), kE[gy].shims || (kE[gy].shims = []);
    var LE = kE[gy],
      zE = [],
      nE = function() {
        GO.removeEventListener("DOMContentLoaded", nE), dE = 1, zE.map((function(OO) {
          return OO()
        }))
      },
      dE = !1;

    function BE(OO) {
      var yO = OO.tag,
        EO = OO.attributes,
        kO = void 0 === EO ? {} : EO,
        LO = OO.children,
        zO = void 0 === LO ? [] : LO;
      return "string" === typeof OO ? Ay(OO) : "<".concat(yO, " ").concat(function(OO) {
        return Object.keys(OO || {}).reduce((function(yO, EO) {
          return yO + "".concat(EO, '="').concat(Ay(OO[EO]), '" ')
        }), "").trim()
      }(kO), ">").concat(zO.map(BE).join(""), "</").concat(yO, ">")
    }

    function HE(OO, yO, EO) {
      if (OO && OO[yO] && OO[yO][EO]) return {
        prefix: yO,
        iconName: EO,
        icon: OO[yO][EO]
      }
    }
    JO && ((dE = (GO.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(GO.readyState)) || GO.addEventListener("DOMContentLoaded", nE));
    var QE = function(OO, yO, EO, kO) {
      var LO, zO, nO, dO = Object.keys(OO),
        BO = dO.length,
        HO = void 0 !== kO ? function(OO, yO) {
          return function(EO, kO, LO, zO) {
            return OO.call(yO, EO, kO, LO, zO)
          }
        }(yO, kO) : yO;
      for (void 0 === EO ? (LO = 1, nO = OO[dO[0]]) : (LO = 0, nO = EO); LO < BO; LO++) nO = HO(nO, OO[zO = dO[LO]], zO, OO);
      return nO
    };

    function hE(OO) {
      return 1 !== QO(OO).length ? null : OO.codePointAt(0).toString(16)
    }

    function VE(OO) {
      return Object.keys(OO).reduce((function(yO, EO) {
        var kO = OO[EO];
        return !!kO.icon ? yO[kO.iconName] = kO.icon : yO[EO] = kO, yO
      }), {})
    }

    function tE(OO, yO) {
      var EO = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        kO = void 0 !== EO && EO,
        LO = VE(yO);
      "function" !== typeof LE.hooks.addPack || kO ? LE.styles[OO] = BO(BO({}, LE.styles[OO] || {}), LO) : LE.hooks.addPack(OO, VE(yO)), "fas" === OO && tE("fa", yO)
    }
    var gE = LE.styles,
      wE = LE.shims,
      bE = Object.keys(jy),
      DE = bE.reduce((function(OO, yO) {
        return OO[yO] = Object.keys(jy[yO]), OO
      }), {}),
      UE = null,
      RE = {},
      KE = {},
      cE = {},
      FE = {},
      fE = {};

    function GE(OO, yO) {
      var EO, kO = yO.split("-"),
        LO = kO[0],
        zO = kO.slice(1).join("-");
      return LO !== OO || "" === zO || (EO = zO, ~qy.indexOf(EO)) ? null : zO
    }
    var ZE, vE = function() {
      var OO = function(OO) {
        return QE(gE, (function(yO, EO, kO) {
          return yO[kO] = QE(EO, OO, {}), yO
        }), {})
      };
      RE = OO((function(OO, yO, EO) {
        (yO[3] && (OO[yO[3]] = EO), yO[2]) && yO[2].filter((function(OO) {
          return "number" === typeof OO
        })).forEach((function(yO) {
          OO[yO.toString(16)] = EO
        }));
        return OO
      })), KE = OO((function(OO, yO, EO) {
        (OO[EO] = EO, yO[2]) && yO[2].filter((function(OO) {
          return "string" === typeof OO
        })).forEach((function(yO) {
          OO[yO] = EO
        }));
        return OO
      })), fE = OO((function(OO, yO, EO) {
        var kO = yO[2];
        return OO[EO] = EO, kO.forEach((function(yO) {
          OO[yO] = EO
        })), OO
      }));
      var yO = "far" in gE || Yy.autoFetchSvg,
        EO = QE(wE, (function(OO, EO) {
          var kO = EO[0],
            LO = EO[1],
            zO = EO[2];
          return "far" !== LO || yO || (LO = "fas"), "string" === typeof kO && (OO.names[kO] = {
            prefix: LO,
            iconName: zO
          }), "number" === typeof kO && (OO.unicodes[kO.toString(16)] = {
            prefix: LO,
            iconName: zO
          }), OO
        }), {
          names: {},
          unicodes: {}
        });
      cE = EO.names, FE = EO.unicodes, UE = sE(Yy.styleDefault, {
        family: Yy.familyDefault
      })
    };

    function JE(OO, yO) {
      return (RE[OO] || {})[yO]
    }

    function pE(OO, yO) {
      return (fE[OO] || {})[yO]
    }

    function mE(OO) {
      return cE[OO] || {
        prefix: null,
        iconName: null
      }
    }

    function jE() {
      return UE
    }
    ZE = function(OO) {
      UE = sE(OO.styleDefault, {
        family: Yy.familyDefault
      })
    }, Xy.push(ZE), vE();

    function sE(OO) {
      var yO = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        EO = void 0 === yO ? sO : yO,
        kO = vy[EO][OO];
      if (EO === oO && !OO) return "fad";
      var LO = py[EO][OO] || py[EO][kO],
        zO = OO in LE.styles ? OO : null;
      return LO || zO || null
    }

    function oE(OO) {
      return OO.sort().filter((function(OO, yO, EO) {
        return EO.indexOf(OO) === yO
      }))
    }
    var iE = Qy.concat(Oy);

    function lE(OO) {
      var yO = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        EO = void 0 !== yO && yO,
        kO = null,
        LO = oE(OO.filter((function(OO) {
          return iE.includes(OO)
        }))),
        zO = oE(OO.filter((function(OO) {
          return !iE.includes(OO)
        }))),
        nO = HO(LO.filter((function(OO) {
          return kO = OO, !jO.includes(OO)
        })), 1)[0],
        dO = void 0 === nO ? null : nO,
        QO = function(OO) {
          var yO = sO,
            EO = bE.reduce((function(OO, yO) {
              return OO[yO] = "".concat(Yy.cssPrefix, "-").concat(yO), OO
            }), {});
          return SO.forEach((function(kO) {
            (OO.includes(EO[kO]) || OO.some((function(OO) {
              return DE[kO].includes(OO)
            }))) && (yO = kO)
          })), yO
        }(LO),
        hO = BO(BO({}, function(OO) {
          var yO = [],
            EO = null;
          return OO.forEach((function(OO) {
            var kO = GE(Yy.cssPrefix, OO);
            kO ? EO = kO : OO && yO.push(OO)
          })), {
            iconName: EO,
            rest: yO
          }
        }(zO)), {}, {
          prefix: sE(dO, {
            family: QO
          })
        });
      return BO(BO(BO({}, hO), function(OO) {
        var yO = OO.values,
          EO = OO.family,
          kO = OO.canonical,
          LO = OO.givenPrefix,
          zO = void 0 === LO ? "" : LO,
          nO = OO.styles,
          dO = void 0 === nO ? {} : nO,
          BO = OO.config,
          HO = void 0 === BO ? {} : BO,
          QO = EO === oO,
          hO = yO.includes("fa-duotone") || yO.includes("fad"),
          VO = "duotone" === HO.familyDefault,
          tO = "fad" === kO.prefix || "fa-duotone" === kO.prefix;
        !QO && (hO || VO || tO) && (kO.prefix = "fad");
        (yO.includes("fa-brands") || yO.includes("fab")) && (kO.prefix = "fab");
        if (!kO.prefix && TE.includes(EO)) {
          if (Object.keys(dO).find((function(OO) {
              return uE.includes(OO)
            })) || HO.autoFetchSvg) {
            var gO = MO.get(EO).defaultShortPrefixId;
            kO.prefix = gO, kO.iconName = pE(kO.prefix, kO.iconName) || kO.iconName
          }
        }
        "fa" !== kO.prefix && "fa" !== zO || (kO.prefix = jE() || "fas");
        return kO
      }({
        values: OO,
        family: QO,
        styles: gE,
        config: Yy,
        canonical: hO,
        givenPrefix: kO
      })), function(OO, yO, EO) {
        var kO = EO.prefix,
          LO = EO.iconName;
        if (OO || !kO || !LO) return {
          prefix: kO,
          iconName: LO
        };
        var zO = "fa" === yO ? mE(LO) : {},
          nO = pE(kO, LO);
        LO = zO.iconName || nO || LO, "far" !== (kO = zO.prefix || kO) || gE.far || !gE.fas || Yy.autoFetchSvg || (kO = "fas");
        return {
          prefix: kO,
          iconName: LO
        }
      }(EO, kO, hO))
    }
    var TE = SO.filter((function(OO) {
        return OO !== sO || OO !== oO
      })),
      uE = Object.keys(Hy).filter((function(OO) {
        return OO !== sO
      })).map((function(OO) {
        return Object.keys(Hy[OO])
      })).flat();
    var qE = function() {
        return function(OO, yO, EO) {
          return yO && LO(OO.prototype, yO), EO && LO(OO, EO), Object.defineProperty(OO, "prototype", {
            writable: !1
          }), OO
        }((function OO() {
          ! function(OO, yO) {
            if (!(OO instanceof yO)) throw new TypeError("Cannot call a class as a function")
          }(this, OO), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var OO = this, yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
            var LO = EO.reduce(this._pullDefinitions, {});
            Object.keys(LO).forEach((function(yO) {
              OO.definitions[yO] = BO(BO({}, OO.definitions[yO] || {}), LO[yO]), tE(yO, LO[yO]);
              var EO = jy[sO][yO];
              EO && tE(EO, LO[yO]), vE()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(OO, yO) {
            var EO = yO.prefix && yO.iconName && yO.icon ? {
              0: yO
            } : yO;
            return Object.keys(EO).map((function(yO) {
              var kO = EO[yO],
                LO = kO.prefix,
                zO = kO.iconName,
                nO = kO.icon,
                dO = nO[2];
              OO[LO] || (OO[LO] = {}), dO.length > 0 && dO.forEach((function(yO) {
                "string" === typeof yO && (OO[LO][yO] = nO)
              })), OO[LO][zO] = nO
            })), OO
          }
        }])
      }(),
      xE = [],
      NE = {},
      IE = {},
      YE = Object.keys(IE);

    function XE(OO, yO) {
      for (var EO = arguments.length, kO = new Array(EO > 2 ? EO - 2 : 0), LO = 2; LO < EO; LO++) kO[LO - 2] = arguments[LO];
      return (NE[OO] || []).forEach((function(OO) {
        yO = OO.apply(null, [yO].concat(kO))
      })), yO
    }

    function aE(OO) {
      for (var yO = arguments.length, EO = new Array(yO > 1 ? yO - 1 : 0), kO = 1; kO < yO; kO++) EO[kO - 1] = arguments[kO];
      (NE[OO] || []).forEach((function(OO) {
        OO.apply(null, EO)
      }))
    }

    function CE() {
      var OO = arguments[0],
        yO = Array.prototype.slice.call(arguments, 1);
      return IE[OO] ? IE[OO].apply(null, yO) : void 0
    }

    function PE(OO) {
      "fa" === OO.prefix && (OO.prefix = "fas");
      var yO = OO.iconName,
        EO = OO.prefix || jE();
      if (yO) return yO = pE(EO, yO) || yO, HE(rE.definitions, EO, yO) || HE(LE.styles, EO, yO)
    }
    var rE = new qE,
      WE = {
        i2svg: function() {
          var OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return JO ? (aE("beforeI2svg", OO), CE("pseudoElements2svg", OO), CE("i2svg", OO)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var OO, yO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            EO = yO.autoReplaceSvgRoot;
          !1 === Yy.autoReplaceSvg && (Yy.autoReplaceSvg = !0), Yy.observeMutations = !0, OO = function() {
            eE({
              autoReplaceSvgRoot: EO
            }), aE("watch", yO)
          }, JO && (dE ? setTimeout(OO, 0) : zE.push(OO))
        }
      },
      AE = {
        noAuto: function() {
          Yy.autoReplaceSvg = !1, Yy.observeMutations = !1, aE("noAuto")
        },
        config: Yy,
        dom: WE,
        parse: {
          icon: function(OO) {
            if (null === OO) return null;
            if ("object" === VO(OO) && OO.prefix && OO.iconName) return {
              prefix: OO.prefix,
              iconName: pE(OO.prefix, OO.iconName) || OO.iconName
            };
            if (Array.isArray(OO) && 2 === OO.length) {
              var yO = 0 === OO[1].indexOf("fa-") ? OO[1].slice(3) : OO[1],
                EO = sE(OO[0]);
              return {
                prefix: EO,
                iconName: pE(EO, yO) || yO
              }
            }
            if ("string" === typeof OO && (OO.indexOf("".concat(Yy.cssPrefix, "-")) > -1 || OO.match(oy))) {
              var kO = lE(OO.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: kO.prefix || jE(),
                iconName: pE(kO.prefix, kO.iconName) || kO.iconName
              }
            }
            if ("string" === typeof OO) {
              var LO = jE();
              return {
                prefix: LO,
                iconName: pE(LO, OO) || OO
              }
            }
          }
        },
        library: rE,
        findIconDefinition: PE,
        toHtml: BE
      },
      eE = function() {
        var OO = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          yO = void 0 === OO ? GO : OO;
        (Object.keys(LE.styles).length > 0 || Yy.autoFetchSvg) && JO && Yy.autoReplaceSvg && AE.dom.i2svg({
          node: yO
        })
      };

    function SE(OO, yO) {
      return Object.defineProperty(OO, "abstract", {
        get: yO
      }), Object.defineProperty(OO, "html", {
        get: function() {
          return OO.abstract.map((function(OO) {
            return BE(OO)
          }))
        }
      }), Object.defineProperty(OO, "node", {
        get: function() {
          if (JO) {
            var yO = GO.createElement("div");
            return yO.innerHTML = OO.html, yO.children
          }
        }
      }), OO
    }

    function ME(OO) {
      var yO = OO.icons,
        EO = yO.main,
        kO = yO.mask,
        LO = OO.prefix,
        zO = OO.iconName,
        nO = OO.transform,
        dO = OO.symbol,
        HO = OO.maskId,
        QO = OO.extra,
        hO = OO.watchable,
        VO = void 0 !== hO && hO,
        tO = kO.found ? kO : EO,
        gO = tO.width,
        wO = tO.height,
        bO = [Yy.replacementClass, zO ? "".concat(Yy.cssPrefix, "-").concat(zO) : ""].filter((function(OO) {
          return -1 === QO.classes.indexOf(OO)
        })).filter((function(OO) {
          return "" !== OO || !!OO
        })).concat(QO.classes).join(" "),
        DO = {
          children: [],
          attributes: BO(BO({}, QO.attributes), {}, {
            "data-prefix": LO,
            "data-icon": zO,
            class: bO,
            role: QO.attributes.role || "img",
            viewBox: "0 0 ".concat(gO, " ").concat(wO)
          })
        };
      (function(OO) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(yO) {
          return yO in OO
        }))
      })(QO.attributes) || QO.attributes["aria-hidden"] || (DO.attributes["aria-hidden"] = "true"), VO && (DO.attributes[by] = "");
      var UO = BO(BO({}, DO), {}, {
          prefix: LO,
          iconName: zO,
          main: EO,
          mask: kO,
          maskId: HO,
          transform: nO,
          symbol: dO,
          styles: BO({}, QO.styles)
        }),
        RO = kO.found && EO.found ? CE("generateAbstractMask", UO) || {
          children: [],
          attributes: {}
        } : CE("generateAbstractIcon", UO) || {
          children: [],
          attributes: {}
        },
        KO = RO.children,
        cO = RO.attributes;
      return UO.children = KO, UO.attributes = cO, dO ? function(OO) {
        var yO = OO.prefix,
          EO = OO.iconName,
          kO = OO.children,
          LO = OO.attributes,
          zO = OO.symbol,
          nO = !0 === zO ? "".concat(yO, "-").concat(Yy.cssPrefix, "-").concat(EO) : zO;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: BO(BO({}, LO), {}, {
              id: nO
            }),
            children: kO
          }]
        }]
      }(UO) : function(OO) {
        var yO = OO.children,
          EO = OO.main,
          kO = OO.mask,
          LO = OO.attributes,
          zO = OO.styles,
          nO = OO.transform;
        if (Sy(nO) && EO.found && !kO.found) {
          var dO = {
            x: EO.width / EO.height / 2,
            y: .5
          };
          LO.style = ey(BO(BO({}, zO), {}, {
            "transform-origin": "".concat(dO.x + nO.x / 16, "em ").concat(dO.y + nO.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: LO,
          children: yO
        }]
      }(UO)
    }

    function Ok(OO) {
      var yO = OO.content,
        EO = OO.width,
        kO = OO.height,
        LO = OO.transform,
        zO = OO.extra,
        nO = OO.watchable,
        dO = void 0 !== nO && nO,
        HO = BO(BO({}, zO.attributes), {}, {
          class: zO.classes.join(" ")
        });
      dO && (HO[by] = "");
      var QO = BO({}, zO.styles);
      Sy(LO) && (QO.transform = function(OO) {
        var yO = OO.transform,
          EO = OO.width,
          kO = void 0 === EO ? 16 : EO,
          LO = OO.height,
          zO = void 0 === LO ? 16 : LO,
          nO = OO.startCentered,
          dO = void 0 !== nO && nO,
          BO = "";
        return BO += dO && pO ? "translate(".concat(yO.x / ay - kO / 2, "em, ").concat(yO.y / ay - zO / 2, "em) ") : dO ? "translate(calc(-50% + ".concat(yO.x / ay, "em), calc(-50% + ").concat(yO.y / ay, "em)) ") : "translate(".concat(yO.x / ay, "em, ").concat(yO.y / ay, "em) "), BO += "scale(".concat(yO.size / ay * (yO.flipX ? -1 : 1), ", ").concat(yO.size / ay * (yO.flipY ? -1 : 1), ") "), BO + "rotate(".concat(yO.rotate, "deg) ")
      }({
        transform: LO,
        startCentered: !0,
        width: EO,
        height: kO
      }), QO["-webkit-transform"] = QO.transform);
      var hO = ey(QO);
      hO.length > 0 && (HO.style = hO);
      var VO = [];
      return VO.push({
        tag: "span",
        attributes: HO,
        children: [yO]
      }), VO
    }
    var yk = LE.styles;

    function Ek(OO) {
      var yO = OO[0],
        EO = OO[1],
        kO = HO(OO.slice(4), 1)[0];
      return {
        found: !0,
        width: yO,
        height: EO,
        icon: Array.isArray(kO) ? {
          tag: "g",
          attributes: {
            class: "".concat(Yy.cssPrefix, "-").concat(uy.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(Yy.cssPrefix, "-").concat(uy.SECONDARY),
              fill: "currentColor",
              d: kO[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(Yy.cssPrefix, "-").concat(uy.PRIMARY),
              fill: "currentColor",
              d: kO[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: kO
          }
        }
      }
    }
    var kk = {
      found: !1,
      width: 512,
      height: 512
    };

    function Lk(OO, yO) {
      var EO = yO;
      return "fa" === yO && null !== Yy.styleDefault && (yO = jE()), new Promise((function(kO, LO) {
        if ("fa" === EO) {
          var zO = mE(OO) || {};
          OO = zO.iconName || OO, yO = zO.prefix || yO
        }
        if (OO && yO && yk[yO] && yk[yO][OO]) return kO(Ek(yk[yO][OO]));
        ! function(OO, yO) {
          fy || Yy.showMissingIcons || !OO || console.error('Icon with name "'.concat(OO, '" and prefix "').concat(yO, '" is missing.'))
        }(OO, yO), kO(BO(BO({}, kk), {}, {
          icon: Yy.showMissingIcons && OO && CE("missingIconAbstract") || {}
        }))
      }))
    }
    var zk = function() {},
      nk = Yy.measurePerformance && vO && vO.mark && vO.measure ? vO : {
        mark: zk,
        measure: zk
      },
      dk = 'FA "7.2.0"',
      Bk = function(OO) {
        nk.mark("".concat(dk, " ").concat(OO, " ends")), nk.measure("".concat(dk, " ").concat(OO), "".concat(dk, " ").concat(OO, " begins"), "".concat(dk, " ").concat(OO, " ends"))
      },
      Hk = function(OO) {
        return nk.mark("".concat(dk, " ").concat(OO, " begins")),
          function() {
            return Bk(OO)
          }
      },
      Qk = function() {};

    function hk(OO) {
      return "string" === typeof(OO.getAttribute ? OO.getAttribute(by) : null)
    }

    function Vk(OO) {
      return GO.createElementNS("http://www.w3.org/2000/svg", OO)
    }

    function tk(OO) {
      return GO.createElement(OO)
    }

    function gk(OO) {
      var yO = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        EO = void 0 === yO ? "svg" === OO.tag ? Vk : tk : yO;
      if ("string" === typeof OO) return GO.createTextNode(OO);
      var kO = EO(OO.tag);
      return Object.keys(OO.attributes || []).forEach((function(yO) {
        kO.setAttribute(yO, OO.attributes[yO])
      })), (OO.children || []).forEach((function(OO) {
        kO.appendChild(gk(OO, {
          ceFn: EO
        }))
      })), kO
    }
    var wk = {
      replace: function(OO) {
        var yO = OO[0];
        if (yO.parentNode)
          if (OO[1].forEach((function(OO) {
              yO.parentNode.insertBefore(gk(OO), yO)
            })), null === yO.getAttribute(by) && Yy.keepOriginalSource) {
            var EO = GO.createComment(function(OO) {
              var yO = " ".concat(OO.outerHTML, " ");
              return "".concat(yO, "Font Awesome fontawesome.com ")
            }(yO));
            yO.parentNode.replaceChild(EO, yO)
          } else yO.remove()
      },
      nest: function(OO) {
        var yO = OO[0],
          EO = OO[1];
        if (~Wy(yO).indexOf(Yy.replacementClass)) return wk.replace(OO);
        var kO = new RegExp("".concat(Yy.cssPrefix, "-.*"));
        if (delete EO[0].attributes.id, EO[0].attributes.class) {
          var LO = EO[0].attributes.class.split(" ").reduce((function(OO, yO) {
            return yO === Yy.replacementClass || yO.match(kO) ? OO.toSvg.push(yO) : OO.toNode.push(yO), OO
          }), {
            toNode: [],
            toSvg: []
          });
          EO[0].attributes.class = LO.toSvg.join(" "), 0 === LO.toNode.length ? yO.removeAttribute("class") : yO.setAttribute("class", LO.toNode.join(" "))
        }
        var zO = EO.map((function(OO) {
          return BE(OO)
        })).join("\n");
        yO.setAttribute(by, ""), yO.innerHTML = zO
      }
    };

    function bk(OO) {
      OO()
    }

    function Dk(OO, yO) {
      var EO = "function" === typeof yO ? yO : Qk;
      if (0 === OO.length) EO();
      else {
        var kO = bk;
        "async" === Yy.mutateApproach && (kO = fO.requestAnimationFrame || bk), kO((function() {
          var yO = !0 === Yy.autoReplaceSvg ? wk.replace : wk[Yy.autoReplaceSvg] || wk.replace,
            kO = Hk("mutate");
          OO.map(yO), kO(), EO()
        }))
      }
    }
    var Uk = !1;

    function Rk() {
      Uk = !0
    }

    function Kk() {
      Uk = !1
    }
    var ck = null;

    function Fk(OO) {
      if (ZO && Yy.observeMutations) {
        var yO = OO.treeCallback,
          EO = void 0 === yO ? Qk : yO,
          kO = OO.nodeCallback,
          LO = void 0 === kO ? Qk : kO,
          zO = OO.pseudoElementsCallback,
          nO = void 0 === zO ? Qk : zO,
          dO = OO.observeMutationsRoot,
          BO = void 0 === dO ? GO : dO;
        ck = new ZO((function(OO) {
          if (!Uk) {
            var yO = jE();
            ry(OO).forEach((function(OO) {
              if ("childList" === OO.type && OO.addedNodes.length > 0 && !hk(OO.addedNodes[0]) && (Yy.searchPseudoElements && nO(OO.target), EO(OO.target)), "attributes" === OO.type && OO.target.parentNode && Yy.searchPseudoElements && nO([OO.target], !0), "attributes" === OO.type && hk(OO.target) && ~Ty.indexOf(OO.attributeName))
                if ("class" === OO.attributeName && function(OO) {
                    var yO = OO.getAttribute ? OO.getAttribute(Uy) : null,
                      EO = OO.getAttribute ? OO.getAttribute(Ry) : null;
                    return yO && EO
                  }(OO.target)) {
                  var kO = lE(Wy(OO.target)),
                    zO = kO.prefix,
                    dO = kO.iconName;
                  OO.target.setAttribute(Uy, zO || yO), dO && OO.target.setAttribute(Ry, dO)
                } else(BO = OO.target) && BO.classList && BO.classList.contains && BO.classList.contains(Yy.replacementClass) && LO(OO.target);
              var BO
            }))
          }
        })), JO && ck.observe(BO, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function fk(OO) {
      var yO, EO, kO = OO.getAttribute("data-prefix"),
        LO = OO.getAttribute("data-icon"),
        zO = void 0 !== OO.innerText ? OO.innerText.trim() : "",
        nO = lE(Wy(OO));
      return nO.prefix || (nO.prefix = jE()), kO && LO && (nO.prefix = kO, nO.iconName = LO), nO.iconName && nO.prefix || (nO.prefix && zO.length > 0 && (nO.iconName = (yO = nO.prefix, EO = OO.innerText, (KE[yO] || {})[EO] || JE(nO.prefix, hE(OO.innerText)))), !nO.iconName && Yy.autoFetchSvg && OO.firstChild && OO.firstChild.nodeType === Node.TEXT_NODE && (nO.iconName = OO.firstChild.data)), nO
    }

    function Gk(OO) {
      var yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        EO = fk(OO),
        kO = EO.iconName,
        LO = EO.prefix,
        zO = EO.rest,
        nO = function(OO) {
          return ry(OO.attributes).reduce((function(OO, yO) {
            return "class" !== OO.name && "style" !== OO.name && (OO[yO.name] = yO.value), OO
          }), {})
        }(OO),
        dO = XE("parseNodeAttributes", {}, OO),
        HO = yO.styleParser ? function(OO) {
          var yO = OO.getAttribute("style"),
            EO = [];
          return yO && (EO = yO.split(";").reduce((function(OO, yO) {
            var EO = yO.split(":"),
              kO = EO[0],
              LO = EO.slice(1);
            return kO && LO.length > 0 && (OO[kO] = LO.join(":").trim()), OO
          }), {})), EO
        }(OO) : [];
      return BO({
        iconName: kO,
        prefix: LO,
        transform: Cy,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: zO,
          styles: HO,
          attributes: nO
        }
      }, dO)
    }
    var Zk = LE.styles;

    function vk(OO) {
      var yO = "nest" === Yy.autoReplaceSvg ? Gk(OO, {
        styleParser: !1
      }) : Gk(OO);
      return ~yO.extra.classes.indexOf(iy) ? CE("generateLayersText", OO, yO) : CE("generateSvgReplacementMutation", OO, yO)
    }

    function Jk(OO) {
      var yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!JO) return Promise.resolve();
      var EO = GO.documentElement.classList,
        kO = function(OO) {
          return EO.add("".concat(Ky, "-").concat(OO))
        },
        LO = function(OO) {
          return EO.remove("".concat(Ky, "-").concat(OO))
        },
        zO = Yy.autoFetchSvg ? [].concat(QO(Oy), QO(Qy)) : jO.concat(Object.keys(Zk));
      zO.includes("fa") || zO.push("fa");
      var nO = [".".concat(iy, ":not([").concat(by, "])")].concat(zO.map((function(OO) {
        return ".".concat(OO, ":not([").concat(by, "])")
      }))).join(", ");
      if (0 === nO.length) return Promise.resolve();
      var dO = [];
      try {
        dO = ry(OO.querySelectorAll(nO))
      } catch (hO) {}
      if (!(dO.length > 0)) return Promise.resolve();
      kO("pending"), LO("complete");
      var BO = Hk("onTree"),
        HO = dO.reduce((function(OO, yO) {
          try {
            var EO = vk(yO);
            EO && OO.push(EO)
          } catch (hO) {
            fy || "MissingIcon" === hO.name && console.error(hO)
          }
          return OO
        }), []);
      return new Promise((function(OO, EO) {
        Promise.all(HO).then((function(EO) {
          Dk(EO, (function() {
            kO("active"), kO("complete"), LO("pending"), "function" === typeof yO && yO(), BO(), OO()
          }))
        })).catch((function(OO) {
          BO(), EO(OO)
        }))
      }))
    }

    function pk(OO) {
      var yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      vk(OO).then((function(OO) {
        OO && Dk([OO], yO)
      }))
    }
    var mk = function(OO) {
        var yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          EO = yO.transform,
          kO = void 0 === EO ? Cy : EO,
          LO = yO.symbol,
          zO = void 0 !== LO && LO,
          nO = yO.mask,
          dO = void 0 === nO ? null : nO,
          HO = yO.maskId,
          QO = void 0 === HO ? null : HO,
          hO = yO.classes,
          VO = void 0 === hO ? [] : hO,
          tO = yO.attributes,
          gO = void 0 === tO ? {} : tO,
          wO = yO.styles,
          bO = void 0 === wO ? {} : wO;
        if (OO) {
          var DO = OO.prefix,
            UO = OO.iconName,
            RO = OO.icon;
          return SE(BO({
            type: "icon"
          }, OO), (function() {
            return aE("beforeDOMElementCreation", {
              iconDefinition: OO,
              params: yO
            }), ME({
              icons: {
                main: Ek(RO),
                mask: dO ? Ek(dO.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: DO,
              iconName: UO,
              transform: BO(BO({}, Cy), kO),
              symbol: zO,
              maskId: QO,
              extra: {
                attributes: gO,
                styles: bO,
                classes: VO
              }
            })
          }))
        }
      },
      jk = {
        mixout: function() {
          return {
            icon: (OO = mk, function(yO) {
              var EO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                kO = (yO || {}).icon ? yO : PE(yO || {}),
                LO = EO.mask;
              return LO && (LO = (LO || {}).icon ? LO : PE(LO || {})), OO(kO, BO(BO({}, EO), {}, {
                mask: LO
              }))
            })
          };
          var OO
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(OO) {
              return OO.treeCallback = Jk, OO.nodeCallback = pk, OO
            }
          }
        },
        provides: function(OO) {
          OO.i2svg = function(OO) {
            var yO = OO.node,
              EO = void 0 === yO ? GO : yO,
              kO = OO.callback;
            return Jk(EO, void 0 === kO ? function() {} : kO)
          }, OO.generateSvgReplacementMutation = function(OO, yO) {
            var EO = yO.iconName,
              kO = yO.prefix,
              LO = yO.transform,
              zO = yO.symbol,
              nO = yO.mask,
              dO = yO.maskId,
              BO = yO.extra;
            return new Promise((function(yO, QO) {
              Promise.all([Lk(EO, kO), nO.iconName ? Lk(nO.iconName, nO.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(nO) {
                var QO = HO(nO, 2),
                  hO = QO[0],
                  VO = QO[1];
                yO([OO, ME({
                  icons: {
                    main: hO,
                    mask: VO
                  },
                  prefix: kO,
                  iconName: EO,
                  transform: LO,
                  symbol: zO,
                  maskId: dO,
                  extra: BO,
                  watchable: !0
                })])
              })).catch(QO)
            }))
          }, OO.generateAbstractIcon = function(OO) {
            var yO, EO = OO.children,
              kO = OO.attributes,
              LO = OO.main,
              zO = OO.transform,
              nO = ey(OO.styles);
            return nO.length > 0 && (kO.style = nO), Sy(zO) && (yO = CE("generateAbstractTransformGrouping", {
              main: LO,
              transform: zO,
              containerWidth: LO.width,
              iconWidth: LO.width
            })), EO.push(yO || LO.icon), {
              children: EO,
              attributes: kO
            }
          }
        }
      },
      sk = {
        mixout: function() {
          return {
            layer: function(OO) {
              var yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                EO = yO.classes,
                kO = void 0 === EO ? [] : EO;
              return SE({
                type: "layer"
              }, (function() {
                aE("beforeDOMElementCreation", {
                  assembler: OO,
                  params: yO
                });
                var EO = [];
                return OO((function(OO) {
                  Array.isArray(OO) ? OO.map((function(OO) {
                    EO = EO.concat(OO.abstract)
                  })) : EO = EO.concat(OO.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(Yy.cssPrefix, "-layers")].concat(QO(kO)).join(" ")
                  },
                  children: EO
                }]
              }))
            }
          }
        }
      },
      ik = {
        mixout: function() {
          return {
            counter: function(OO) {
              var yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                EO = yO.title,
                kO = void 0 === EO ? null : EO,
                LO = yO.classes,
                zO = void 0 === LO ? [] : LO,
                nO = yO.attributes,
                dO = void 0 === nO ? {} : nO,
                HO = yO.styles,
                hO = void 0 === HO ? {} : HO;
              return SE({
                type: "counter",
                content: OO
              }, (function() {
                return aE("beforeDOMElementCreation", {
                    content: OO,
                    params: yO
                  }),
                  function(OO) {
                    var yO = OO.content,
                      EO = OO.extra,
                      kO = BO(BO({}, EO.attributes), {}, {
                        class: EO.classes.join(" ")
                      }),
                      LO = ey(EO.styles);
                    LO.length > 0 && (kO.style = LO);
                    var zO = [];
                    return zO.push({
                      tag: "span",
                      attributes: kO,
                      children: [yO]
                    }), zO
                  }({
                    content: OO.toString(),
                    title: kO,
                    extra: {
                      attributes: dO,
                      styles: hO,
                      classes: ["".concat(Yy.cssPrefix, "-layers-counter")].concat(QO(zO))
                    }
                  })
              }))
            }
          }
        }
      },
      lk = {
        mixout: function() {
          return {
            text: function(OO) {
              var yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                EO = yO.transform,
                kO = void 0 === EO ? Cy : EO,
                LO = yO.classes,
                zO = void 0 === LO ? [] : LO,
                nO = yO.attributes,
                dO = void 0 === nO ? {} : nO,
                HO = yO.styles,
                hO = void 0 === HO ? {} : HO;
              return SE({
                type: "text",
                content: OO
              }, (function() {
                return aE("beforeDOMElementCreation", {
                  content: OO,
                  params: yO
                }), Ok({
                  content: OO,
                  transform: BO(BO({}, Cy), kO),
                  extra: {
                    attributes: dO,
                    styles: hO,
                    classes: ["".concat(Yy.cssPrefix, "-layers-text")].concat(QO(zO))
                  }
                })
              }))
            }
          }
        },
        provides: function(OO) {
          OO.generateLayersText = function(OO, yO) {
            var EO = yO.transform,
              kO = yO.extra,
              LO = null,
              zO = null;
            if (pO) {
              var nO = parseInt(getComputedStyle(OO).fontSize, 10),
                dO = OO.getBoundingClientRect();
              LO = dO.width / nO, zO = dO.height / nO
            }
            return Promise.resolve([OO, Ok({
              content: OO.innerHTML,
              width: LO,
              height: zO,
              transform: EO,
              extra: kO,
              watchable: !0
            })])
          }
        }
      },
      Tk = new RegExp('"', "ug"),
      uk = [1105920, 1112319],
      qk = BO(BO(BO(BO({}, {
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
      xk = Object.keys(qk).reduce((function(OO, yO) {
        return OO[yO.toLowerCase()] = qk[yO], OO
      }), {}),
      Nk = Object.keys(xk).reduce((function(OO, yO) {
        var EO = xk[yO];
        return OO[yO] = EO[900] || QO(Object.entries(EO))[0][1], OO
      }), {});

    function Ik(OO, yO) {
      var EO = "".concat("data-fa-pseudo-element-pending").concat(yO.replace(":", "-"));
      return new Promise((function(kO, LO) {
        if (null !== OO.getAttribute(EO)) return kO();
        var zO = ry(OO.children).filter((function(OO) {
            return OO.getAttribute(Dy) === yO
          }))[0],
          nO = fO.getComputedStyle(OO, yO),
          dO = nO.getPropertyValue("font-family"),
          HO = dO.match(ly),
          hO = nO.getPropertyValue("font-weight"),
          VO = nO.getPropertyValue("content");
        if (zO && !HO) return OO.removeChild(zO), kO();
        if (HO && "none" !== VO && "" !== VO) {
          var tO = nO.getPropertyValue("content"),
            gO = function(OO, yO) {
              var EO = OO.replace(/^['"]|['"]$/g, "").toLowerCase(),
                kO = parseInt(yO),
                LO = isNaN(kO) ? "normal" : kO;
              return (xk[EO] || {})[LO] || Nk[EO]
            }(dO, hO),
            wO = function(OO) {
              return hE(QO(OO.replace(Tk, ""))[0] || "")
            }(tO),
            bO = HO[0].startsWith("FontAwesome"),
            DO = function(OO) {
              var yO = OO.getPropertyValue("font-feature-settings").includes("ss01"),
                EO = OO.getPropertyValue("content").replace(Tk, ""),
                kO = EO.codePointAt(0),
                LO = kO >= uk[0] && kO <= uk[1],
                zO = 2 === EO.length && EO[0] === EO[1];
              return LO || zO || yO
            }(nO),
            UO = JE(gO, wO),
            RO = UO;
          if (bO) {
            var KO = function(OO) {
              var yO = FE[OO],
                EO = JE("fas", OO);
              return yO || (EO ? {
                prefix: "fas",
                iconName: EO
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(wO);
            KO.iconName && KO.prefix && (UO = KO.iconName, gO = KO.prefix)
          }
          if (!UO || DO || zO && zO.getAttribute(Uy) === gO && zO.getAttribute(Ry) === RO) kO();
          else {
            OO.setAttribute(EO, RO), zO && OO.removeChild(zO);
            var cO = {
                iconName: null,
                prefix: null,
                transform: Cy,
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
              FO = cO.extra;
            FO.attributes[Dy] = yO, Lk(UO, gO).then((function(LO) {
              var zO = ME(BO(BO({}, cO), {}, {
                  icons: {
                    main: LO,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: gO,
                  iconName: RO,
                  extra: FO,
                  watchable: !0
                })),
                nO = GO.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === yO ? OO.insertBefore(nO, OO.firstChild) : OO.appendChild(nO), nO.outerHTML = zO.map((function(OO) {
                return BE(OO)
              })).join("\n"), OO.removeAttribute(EO), kO()
            })).catch(LO)
          }
        } else kO()
      }))
    }

    function Yk(OO) {
      return Promise.all([Ik(OO, "::before"), Ik(OO, "::after")])
    }

    function Xk(OO) {
      return OO.parentNode !== document.head && !~cy.indexOf(OO.tagName.toUpperCase()) && !OO.getAttribute(Dy) && (!OO.parentNode || "svg" !== OO.parentNode.tagName)
    }
    var ak = function(OO) {
        return !!OO && Fy.some((function(yO) {
          return OO.includes(yO)
        }))
      },
      Ck = function(OO) {
        if (!OO) return [];
        var yO = new Set,
          EO = OO.split(/,(?![^()]*\))/).map((function(OO) {
            return OO.trim()
          }));
        EO = EO.flatMap((function(OO) {
          return OO.includes("(") ? OO : OO.split(",").map((function(OO) {
            return OO.trim()
          }))
        }));
        var kO, LO = zO(EO);
        try {
          for (LO.s(); !(kO = LO.n()).done;) {
            var nO = kO.value;
            if (ak(nO)) {
              var dO = Fy.reduce((function(OO, yO) {
                return OO.replace(yO, "")
              }), nO);
              "" !== dO && "*" !== dO && yO.add(dO)
            }
          }
        } catch (BO) {
          LO.e(BO)
        } finally {
          LO.f()
        }
        return yO
      };

    function Pk(OO) {
      if (JO) {
        var yO;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) yO = OO;
        else if (Yy.searchPseudoElementsFullScan) yO = OO.querySelectorAll("*");
        else {
          var EO, kO = new Set,
            LO = zO(document.styleSheets);
          try {
            for (LO.s(); !(EO = LO.n()).done;) {
              var nO = EO.value;
              try {
                var dO, BO = zO(nO.cssRules);
                try {
                  for (BO.s(); !(dO = BO.n()).done;) {
                    var HO, QO = dO.value,
                      hO = zO(Ck(QO.selectorText));
                    try {
                      for (hO.s(); !(HO = hO.n()).done;) {
                        var VO = HO.value;
                        kO.add(VO)
                      }
                    } catch (gO) {
                      hO.e(gO)
                    } finally {
                      hO.f()
                    }
                  }
                } catch (gO) {
                  BO.e(gO)
                } finally {
                  BO.f()
                }
              } catch (wO) {
                Yy.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(nO.href, " (").concat(wO.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (gO) {
            LO.e(gO)
          } finally {
            LO.f()
          }
          if (!kO.size) return;
          var tO = Array.from(kO).join(", ");
          try {
            yO = OO.querySelectorAll(tO)
          } catch (bO) {}
        }
        return new Promise((function(OO, EO) {
          var kO = ry(yO).filter(Xk).map(Yk),
            LO = Hk("searchPseudoElements");
          Rk(), Promise.all(kO).then((function() {
            LO(), Kk(), OO()
          })).catch((function() {
            LO(), Kk(), EO()
          }))
        }))
      }
    }
    var rk = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(OO) {
              return OO.pseudoElementsCallback = Pk, OO
            }
          }
        },
        provides: function(OO) {
          OO.pseudoElements2svg = function(OO) {
            var yO = OO.node,
              EO = void 0 === yO ? GO : yO;
            Yy.searchPseudoElements && Pk(EO)
          }
        }
      },
      Wk = !1,
      Ak = function(OO) {
        return OO.toLowerCase().split(" ").reduce((function(OO, yO) {
          var EO = yO.toLowerCase().split("-"),
            kO = EO[0],
            LO = EO.slice(1).join("-");
          if (kO && "h" === LO) return OO.flipX = !0, OO;
          if (kO && "v" === LO) return OO.flipY = !0, OO;
          if (LO = parseFloat(LO), isNaN(LO)) return OO;
          switch (kO) {
            case "grow":
              OO.size = OO.size + LO;
              break;
            case "shrink":
              OO.size = OO.size - LO;
              break;
            case "left":
              OO.x = OO.x - LO;
              break;
            case "right":
              OO.x = OO.x + LO;
              break;
            case "up":
              OO.y = OO.y - LO;
              break;
            case "down":
              OO.y = OO.y + LO;
              break;
            case "rotate":
              OO.rotate = OO.rotate + LO
          }
          return OO
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      ek = {
        mixout: function() {
          return {
            parse: {
              transform: function(OO) {
                return Ak(OO)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(OO, yO) {
              var EO = yO.getAttribute("data-fa-transform");
              return EO && (OO.transform = Ak(EO)), OO
            }
          }
        },
        provides: function(OO) {
          OO.generateAbstractTransformGrouping = function(OO) {
            var yO = OO.main,
              EO = OO.transform,
              kO = OO.containerWidth,
              LO = OO.iconWidth,
              zO = {
                transform: "translate(".concat(kO / 2, " 256)")
              },
              nO = "translate(".concat(32 * EO.x, ", ").concat(32 * EO.y, ") "),
              dO = "scale(".concat(EO.size / 16 * (EO.flipX ? -1 : 1), ", ").concat(EO.size / 16 * (EO.flipY ? -1 : 1), ") "),
              HO = "rotate(".concat(EO.rotate, " 0 0)"),
              QO = {
                outer: zO,
                inner: {
                  transform: "".concat(nO, " ").concat(dO, " ").concat(HO)
                },
                path: {
                  transform: "translate(".concat(LO / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: BO({}, QO.outer),
              children: [{
                tag: "g",
                attributes: BO({}, QO.inner),
                children: [{
                  tag: yO.icon.tag,
                  children: yO.icon.children,
                  attributes: BO(BO({}, yO.icon.attributes), QO.path)
                }]
              }]
            }
          }
        }
      },
      Sk = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function Mk(OO) {
      var yO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return OO.attributes && (OO.attributes.fill || yO) && (OO.attributes.fill = "black"), OO
    }
    var OL = {
        hooks: function() {
          return {
            parseNodeAttributes: function(OO, yO) {
              var EO = yO.getAttribute("data-fa-mask"),
                kO = EO ? lE(EO.split(" ").map((function(OO) {
                  return OO.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return kO.prefix || (kO.prefix = jE()), OO.mask = kO, OO.maskId = yO.getAttribute("data-fa-mask-id"), OO
            }
          }
        },
        provides: function(OO) {
          OO.generateAbstractMask = function(OO) {
            var yO, EO = OO.children,
              kO = OO.attributes,
              LO = OO.main,
              zO = OO.mask,
              nO = OO.maskId,
              dO = OO.transform,
              HO = LO.width,
              QO = LO.icon,
              hO = zO.width,
              VO = zO.icon,
              tO = function(OO) {
                var yO = OO.transform,
                  EO = OO.containerWidth,
                  kO = OO.iconWidth,
                  LO = {
                    transform: "translate(".concat(EO / 2, " 256)")
                  },
                  zO = "translate(".concat(32 * yO.x, ", ").concat(32 * yO.y, ") "),
                  nO = "scale(".concat(yO.size / 16 * (yO.flipX ? -1 : 1), ", ").concat(yO.size / 16 * (yO.flipY ? -1 : 1), ") "),
                  dO = "rotate(".concat(yO.rotate, " 0 0)");
                return {
                  outer: LO,
                  inner: {
                    transform: "".concat(zO, " ").concat(nO, " ").concat(dO)
                  },
                  path: {
                    transform: "translate(".concat(kO / 2 * -1, " -256)")
                  }
                }
              }({
                transform: dO,
                containerWidth: hO,
                iconWidth: HO
              }),
              gO = {
                tag: "rect",
                attributes: BO(BO({}, Sk), {}, {
                  fill: "white"
                })
              },
              wO = QO.children ? {
                children: QO.children.map(Mk)
              } : {},
              bO = {
                tag: "g",
                attributes: BO({}, tO.inner),
                children: [Mk(BO({
                  tag: QO.tag,
                  attributes: BO(BO({}, QO.attributes), tO.path)
                }, wO))]
              },
              DO = {
                tag: "g",
                attributes: BO({}, tO.outer),
                children: [bO]
              },
              UO = "mask-".concat(nO || Py()),
              RO = "clip-".concat(nO || Py()),
              KO = {
                tag: "mask",
                attributes: BO(BO({}, Sk), {}, {
                  id: UO,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [gO, DO]
              },
              cO = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: RO
                  },
                  children: (yO = VO, "g" === yO.tag ? yO.children : [yO])
                }, KO]
              };
            return EO.push(cO, {
              tag: "rect",
              attributes: BO({
                fill: "currentColor",
                "clip-path": "url(#".concat(RO, ")"),
                mask: "url(#".concat(UO, ")")
              }, Sk)
            }), {
              children: EO,
              attributes: kO
            }
          }
        }
      },
      yL = {
        provides: function(OO) {
          var yO = !1;
          fO.matchMedia && (yO = fO.matchMedia("(prefers-reduced-motion: reduce)").matches), OO.missingIconAbstract = function() {
            var OO = [],
              EO = {
                fill: "currentColor"
              },
              kO = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            OO.push({
              tag: "path",
              attributes: BO(BO({}, EO), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var LO = BO(BO({}, kO), {}, {
                attributeName: "opacity"
              }),
              zO = {
                tag: "circle",
                attributes: BO(BO({}, EO), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return yO || zO.children.push({
              tag: "animate",
              attributes: BO(BO({}, kO), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: BO(BO({}, LO), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), OO.push(zO), OO.push({
              tag: "path",
              attributes: BO(BO({}, EO), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: yO ? [] : [{
                tag: "animate",
                attributes: BO(BO({}, LO), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), yO || OO.push({
              tag: "path",
              attributes: BO(BO({}, EO), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: BO(BO({}, LO), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: OO
            }
          }
        }
      };
    ! function(OO, yO) {
      var EO = yO.mixoutsTo;
      xE = OO, NE = {}, Object.keys(IE).forEach((function(OO) {
        -1 === YE.indexOf(OO) && delete IE[OO]
      })), xE.forEach((function(OO) {
        var yO = OO.mixout ? OO.mixout() : {};
        if (Object.keys(yO).forEach((function(OO) {
            "function" === typeof yO[OO] && (EO[OO] = yO[OO]), "object" === VO(yO[OO]) && Object.keys(yO[OO]).forEach((function(kO) {
              EO[OO] || (EO[OO] = {}), EO[OO][kO] = yO[OO][kO]
            }))
          })), OO.hooks) {
          var kO = OO.hooks();
          Object.keys(kO).forEach((function(OO) {
            NE[OO] || (NE[OO] = []), NE[OO].push(kO[OO])
          }))
        }
        OO.provides && OO.provides(IE)
      }))
    }([EE, jk, sk, ik, lk, rk, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              Rk(), Wk = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            Fk(XE("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            ck && ck.disconnect()
          },
          watch: function(OO) {
            var yO = OO.observeMutationsRoot;
            Wk ? Kk() : Fk(XE("mutationObserverCallbacks", {
              observeMutationsRoot: yO
            }))
          }
        }
      }
    }, ek, OL, yL, {
      hooks: function() {
        return {
          parseNodeAttributes: function(OO, yO) {
            var EO = yO.getAttribute("data-fa-symbol"),
              kO = null !== EO && ("" === EO || EO);
            return OO.symbol = kO, OO
          }
        }
      }
    }], {
      mixoutsTo: AE
    });
    var EL = AE.noAuto,
      kL = AE.config,
      LL = AE.library,
      zL = AE.dom,
      nL = AE.parse,
      dL = AE.findIconDefinition,
      BL = AE.toHtml,
      HL = AE.icon,
      QL = AE.layer,
      hL = AE.text,
      VL = AE.counter
  },
  9389: OO => {
    OO.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);