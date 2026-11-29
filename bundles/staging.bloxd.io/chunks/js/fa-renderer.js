/*! For license information please see rsoc6a.fa-renderer.1a4e5710.chunk.js.LICENSE.txt */
export const id = 39;
export const ids = [39];
export const modules = {
  7746: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      FontAwesomeIcon: () => WX
    });
    var fX = CX(7742),
      aX = CX(5827),
      nX = CX.n(aX),
      AX = CX(58);

    function oX(XX, RX) {
      (null == RX || RX > XX.length) && (RX = XX.length);
      for (var CX = 0, fX = Array(RX); CX < RX; CX++) fX[CX] = XX[CX];
      return fX
    }

    function iX(XX, RX, CX) {
      return (RX = function(XX) {
        var RX = function(XX, RX) {
          if ("object" != typeof XX || !XX) return XX;
          var CX = XX[Symbol.toPrimitive];
          if (void 0 !== CX) {
            var fX = CX.call(XX, RX || "default");
            if ("object" != typeof fX) return fX;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === RX ? String : Number)(XX)
        }(XX, "string");
        return "symbol" == typeof RX ? RX : RX + ""
      }(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function LX(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function cX(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? LX(Object(CX), !0).forEach((function(RX) {
          iX(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : LX(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function dX(XX, RX) {
      return function(XX) {
        if (Array.isArray(XX)) return XX
      }(XX) || function(XX, RX) {
        var CX = null == XX ? null : "undefined" != typeof Symbol && XX[Symbol.iterator] || XX["@@iterator"];
        if (null != CX) {
          var fX, aX, nX, AX, oX = [],
            iX = !0,
            LX = !1;
          try {
            if (nX = (CX = CX.call(XX)).next, 0 === RX) {
              if (Object(CX) !== CX) return;
              iX = !1
            } else
              for (; !(iX = (fX = nX.call(CX)).done) && (oX.push(fX.value), oX.length !== RX); iX = !0);
          } catch (XX) {
            LX = !0, aX = XX
          } finally {
            try {
              if (!iX && null != CX.return && (AX = CX.return(), Object(AX) !== AX)) return
            } finally {
              if (LX) throw aX
            }
          }
          return oX
        }
      }(XX, RX) || GX(XX, RX) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function hX(XX) {
      return function(XX) {
        if (Array.isArray(XX)) return oX(XX)
      }(XX) || function(XX) {
        if ("undefined" != typeof Symbol && null != XX[Symbol.iterator] || null != XX["@@iterator"]) return Array.from(XX)
      }(XX) || GX(XX) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function PX(XX) {
      return PX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, PX(XX)
    }

    function GX(XX, RX) {
      if (XX) {
        if ("string" == typeof XX) return oX(XX, RX);
        var CX = {}.toString.call(XX).slice(8, -1);
        return "Object" === CX && XX.constructor && (CX = XX.constructor.name), "Map" === CX || "Set" === CX ? Array.from(XX) : "Arguments" === CX || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(CX) ? oX(XX, RX) : void 0
      }
    }
    var NX;
    try {
      var eX = CX(7754);
      NX = eX.version
    } catch (JX) {
      NX = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function bX(XX) {
      var RX = XX.beat,
        CX = XX.fade,
        fX = XX.beatFade,
        aX = XX.bounce,
        nX = XX.shake,
        AX = XX.flash,
        oX = XX.spin,
        LX = XX.spinPulse,
        cX = XX.spinReverse,
        hX = XX.pulse,
        PX = XX.fixedWidth,
        GX = XX.inverse,
        eX = XX.border,
        bX = XX.listItem,
        QX = XX.flip,
        TX = XX.size,
        uX = XX.rotation,
        jX = XX.pull,
        SX = XX.swapOpacity,
        zX = XX.rotateBy,
        WX = XX.widthAuto,
        ZX = function(XX, RX) {
          for (var CX = dX(XX.split("-"), 2), fX = CX[0], aX = CX[1], nX = dX(RX.split("-"), 2), AX = nX[0], oX = nX[1], iX = fX.split("."), LX = AX.split("."), cX = 0; cX < Math.max(iX.length, LX.length); cX++) {
            var hX = iX[cX] || "0",
              PX = LX[cX] || "0",
              GX = parseInt(hX, 10),
              NX = parseInt(PX, 10);
            if (GX !== NX) return GX > NX
          }
          for (var eX = 0; eX < Math.max(iX.length, LX.length); eX++) {
            var bX = iX[eX] || "0",
              QX = LX[eX] || "0";
            if (bX !== QX && bX.length !== QX.length) return bX.length < QX.length
          }
          return !(aX && !oX)
        }(NX, "7.0.0"),
        JX = iX(iX(iX(iX(iX(iX({
          "fa-beat": RX,
          "fa-fade": CX,
          "fa-beat-fade": fX,
          "fa-bounce": aX,
          "fa-shake": nX,
          "fa-flash": AX,
          "fa-spin": oX,
          "fa-spin-reverse": cX,
          "fa-spin-pulse": LX,
          "fa-pulse": hX,
          "fa-fw": PX,
          "fa-inverse": GX,
          "fa-border": eX,
          "fa-li": bX,
          "fa-flip": !0 === QX,
          "fa-flip-horizontal": "horizontal" === QX || "both" === QX,
          "fa-flip-vertical": "vertical" === QX || "both" === QX
        }, "fa-".concat(TX), "undefined" !== typeof TX && null !== TX), "fa-rotate-".concat(uX), "undefined" !== typeof uX && null !== uX && 0 !== uX), "fa-pull-".concat(jX), "undefined" !== typeof jX && null !== jX), "fa-swap-opacity", SX), "fa-rotate-by", ZX && zX), "fa-width-auto", ZX && WX);
      return Object.keys(JX).map((function(XX) {
        return JX[XX] ? XX : null
      })).filter((function(XX) {
        return XX
      }))
    }

    function QX(XX) {
      return RX = XX, (RX -= 0) === RX ? XX : (XX = XX.replace(/[\-_\s]+(.)?/g, (function(XX, RX) {
        return RX ? RX.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + XX.substr(1);
      var RX
    }
    var TX = ["style"];
    var uX = !1;
    try {
      uX = !0
    } catch (JX) {}

    function jX(XX) {
      return XX && "object" === PX(XX) && XX.prefix && XX.iconName && XX.icon ? XX : fX.parse.icon ? fX.parse.icon(XX) : null === XX ? null : XX && "object" === PX(XX) && XX.prefix && XX.iconName ? XX : Array.isArray(XX) && 2 === XX.length ? {
        prefix: XX[0],
        iconName: XX[1]
      } : "string" === typeof XX ? {
        prefix: "fas",
        iconName: XX
      } : void 0
    }

    function SX(XX, RX) {
      return Array.isArray(RX) && RX.length > 0 || !Array.isArray(RX) && RX ? iX({}, XX, RX) : {}
    }
    var zX = {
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
      WX = AX.forwardRef((function(XX, RX) {
        var CX = cX(cX({}, zX), XX),
          aX = CX.icon,
          nX = CX.mask,
          AX = CX.symbol,
          oX = CX.className,
          iX = CX.title,
          LX = CX.titleId,
          dX = CX.maskId,
          PX = jX(aX),
          GX = SX("classes", [].concat(hX(bX(CX)), hX((oX || "").split(" ")))),
          NX = SX("transform", "string" === typeof CX.transform ? fX.parse.transform(CX.transform) : CX.transform),
          eX = SX("mask", jX(nX)),
          QX = (0, fX.icon)(PX, cX(cX(cX(cX({}, GX), NX), eX), {}, {
            symbol: AX,
            title: iX,
            titleId: LX,
            maskId: dX
          }));
        if (!QX) return function() {
          var XX;
          !uX && console && "function" === typeof console.error && (XX = console).error.apply(XX, arguments)
        }("Could not find icon", PX), null;
        var TX = QX.abstract,
          WX = {
            ref: RX
          };
        return Object.keys(CX).forEach((function(XX) {
          zX.hasOwnProperty(XX) || (WX[XX] = CX[XX])
        })), ZX(TX[0], WX)
      }));
    WX.displayName = "FontAwesomeIcon", WX.propTypes = {
      beat: nX().bool,
      border: nX().bool,
      beatFade: nX().bool,
      bounce: nX().bool,
      className: nX().string,
      fade: nX().bool,
      flash: nX().bool,
      mask: nX().oneOfType([nX().object, nX().array, nX().string]),
      maskId: nX().string,
      fixedWidth: nX().bool,
      inverse: nX().bool,
      flip: nX().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: nX().oneOfType([nX().object, nX().array, nX().string]),
      listItem: nX().bool,
      pull: nX().oneOf(["right", "left"]),
      pulse: nX().bool,
      rotation: nX().oneOf([0, 90, 180, 270]),
      rotateBy: nX().bool,
      shake: nX().bool,
      size: nX().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: nX().bool,
      spinPulse: nX().bool,
      spinReverse: nX().bool,
      symbol: nX().oneOfType([nX().bool, nX().string]),
      title: nX().string,
      titleId: nX().string,
      transform: nX().oneOfType([nX().string, nX().object]),
      swapOpacity: nX().bool,
      widthAuto: nX().bool
    };
    var ZX = function XX(RX, CX) {
      var fX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof CX) return CX;
      var aX = (CX.children || []).map((function(CX) {
          return XX(RX, CX)
        })),
        nX = Object.keys(CX.attributes || {}).reduce((function(XX, RX) {
          var fX = CX.attributes[RX];
          switch (RX) {
            case "class":
              XX.attrs.className = fX, delete CX.attributes.class;
              break;
            case "style":
              XX.attrs.style = fX.split(";").map((function(XX) {
                return XX.trim()
              })).filter((function(XX) {
                return XX
              })).reduce((function(XX, RX) {
                var CX, fX = RX.indexOf(":"),
                  aX = QX(RX.slice(0, fX)),
                  nX = RX.slice(fX + 1).trim();
                return aX.startsWith("webkit") ? XX[(CX = aX, CX.charAt(0).toUpperCase() + CX.slice(1))] = nX : XX[aX] = nX, XX
              }), {});
              break;
            default:
              0 === RX.indexOf("aria-") || 0 === RX.indexOf("data-") ? XX.attrs[RX.toLowerCase()] = fX : XX.attrs[QX(RX)] = fX
          }
          return XX
        }), {
          attrs: {}
        }),
        AX = fX.style,
        oX = void 0 === AX ? {} : AX,
        iX = function(XX, RX) {
          if (null == XX) return {};
          var CX, fX, aX = function(XX, RX) {
            if (null == XX) return {};
            var CX = {};
            for (var fX in XX)
              if ({}.hasOwnProperty.call(XX, fX)) {
                if (-1 !== RX.indexOf(fX)) continue;
                CX[fX] = XX[fX]
              } return CX
          }(XX, RX);
          if (Object.getOwnPropertySymbols) {
            var nX = Object.getOwnPropertySymbols(XX);
            for (fX = 0; fX < nX.length; fX++) CX = nX[fX], -1 === RX.indexOf(CX) && {}.propertyIsEnumerable.call(XX, CX) && (aX[CX] = XX[CX])
          }
          return aX
        }(fX, TX);
      return nX.attrs.style = cX(cX({}, nX.attrs.style), oX), RX.apply(void 0, [CX.tag, cX(cX({}, nX.attrs), iX)].concat(hX(aX)))
    }.bind(null, AX.createElement)
  },
  5836: (XX, RX, CX) => {
    var fX = CX(5843);

    function aX() {}

    function nX() {}
    nX.resetWarningCache = aX, XX.exports = function() {
      function XX(XX, RX, CX, aX, nX, AX) {
        if (AX !== fX) {
          var oX = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw oX.name = "Invariant Violation", oX
        }
      }

      function RX() {
        return XX
      }
      XX.isRequired = XX;
      var CX = {
        array: XX,
        bigint: XX,
        bool: XX,
        func: XX,
        number: XX,
        object: XX,
        string: XX,
        symbol: XX,
        any: XX,
        arrayOf: RX,
        element: XX,
        elementType: XX,
        instanceOf: RX,
        node: XX,
        objectOf: RX,
        oneOf: RX,
        oneOfType: RX,
        shape: RX,
        exact: RX,
        checkPropTypes: nX,
        resetWarningCache: aX
      };
      return CX.PropTypes = CX, CX
    }
  },
  5827: (XX, RX, CX) => {
    XX.exports = CX(5836)()
  },
  5843: XX => {
    XX.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  7742: (XX, RX, CX) => {
    function fX(XX, RX) {
      (null == RX || RX > XX.length) && (RX = XX.length);
      for (var CX = 0, fX = Array(RX); CX < RX; CX++) fX[CX] = XX[CX];
      return fX
    }

    function aX(XX, RX) {
      for (var CX = 0; CX < RX.length; CX++) {
        var fX = RX[CX];
        fX.enumerable = fX.enumerable || !1, fX.configurable = !0, "value" in fX && (fX.writable = !0), Object.defineProperty(XX, dX(fX.key), fX)
      }
    }

    function nX(XX, RX) {
      var CX = "undefined" != typeof Symbol && XX[Symbol.iterator] || XX["@@iterator"];
      if (!CX) {
        if (Array.isArray(XX) || (CX = PX(XX)) || RX && XX && "number" == typeof XX.length) {
          CX && (XX = CX);
          var fX = 0,
            aX = function() {};
          return {
            s: aX,
            n: function() {
              return fX >= XX.length ? {
                done: !0
              } : {
                done: !1,
                value: XX[fX++]
              }
            },
            e: function(XX) {
              throw XX
            },
            f: aX
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var nX, AX = !0,
        oX = !1;
      return {
        s: function() {
          CX = CX.call(XX)
        },
        n: function() {
          var XX = CX.next();
          return AX = XX.done, XX
        },
        e: function(XX) {
          oX = !0, nX = XX
        },
        f: function() {
          try {
            AX || null == CX.return || CX.return()
          } finally {
            if (oX) throw nX
          }
        }
      }
    }

    function AX(XX, RX, CX) {
      return (RX = dX(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function oX(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function iX(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? oX(Object(CX), !0).forEach((function(RX) {
          AX(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : oX(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function LX(XX, RX) {
      return function(XX) {
        if (Array.isArray(XX)) return XX
      }(XX) || function(XX, RX) {
        var CX = null == XX ? null : "undefined" != typeof Symbol && XX[Symbol.iterator] || XX["@@iterator"];
        if (null != CX) {
          var fX, aX, nX, AX, oX = [],
            iX = !0,
            LX = !1;
          try {
            if (nX = (CX = CX.call(XX)).next, 0 === RX) {
              if (Object(CX) !== CX) return;
              iX = !1
            } else
              for (; !(iX = (fX = nX.call(CX)).done) && (oX.push(fX.value), oX.length !== RX); iX = !0);
          } catch (XX) {
            LX = !0, aX = XX
          } finally {
            try {
              if (!iX && null != CX.return && (AX = CX.return(), Object(AX) !== AX)) return
            } finally {
              if (LX) throw aX
            }
          }
          return oX
        }
      }(XX, RX) || PX(XX, RX) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function cX(XX) {
      return function(XX) {
        if (Array.isArray(XX)) return fX(XX)
      }(XX) || function(XX) {
        if ("undefined" != typeof Symbol && null != XX[Symbol.iterator] || null != XX["@@iterator"]) return Array.from(XX)
      }(XX) || PX(XX) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function dX(XX) {
      var RX = function(XX, RX) {
        if ("object" != typeof XX || !XX) return XX;
        var CX = XX[Symbol.toPrimitive];
        if (void 0 !== CX) {
          var fX = CX.call(XX, RX || "default");
          if ("object" != typeof fX) return fX;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === RX ? String : Number)(XX)
      }(XX, "string");
      return "symbol" == typeof RX ? RX : RX + ""
    }

    function hX(XX) {
      return hX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, hX(XX)
    }

    function PX(XX, RX) {
      if (XX) {
        if ("string" == typeof XX) return fX(XX, RX);
        var CX = {}.toString.call(XX).slice(8, -1);
        return "Object" === CX && XX.constructor && (CX = XX.constructor.name), "Map" === CX || "Set" === CX ? Array.from(XX) : "Arguments" === CX || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(CX) ? fX(XX, RX) : void 0
      }
    }
    CX.r(RX), CX.d(RX, {
      api: () => gC,
      config: () => aa,
      counter: () => Pa,
      dom: () => Aa,
      findIconDefinition: () => ia,
      icon: () => ca,
      layer: () => da,
      library: () => na,
      noAuto: () => fa,
      parse: () => oa,
      text: () => ha,
      toHtml: () => La
    });
    var GX = function() {},
      NX = {},
      eX = {},
      bX = null,
      QX = {
        mark: GX,
        measure: GX
      };
    try {
      "undefined" !== typeof window && (NX = window), "undefined" !== typeof document && (eX = document), "undefined" !== typeof MutationObserver && (bX = MutationObserver), "undefined" !== typeof performance && (QX = performance)
    } catch (DX) {}
    var TX, uX, jX = (NX.navigator || {}).userAgent,
      SX = void 0 === jX ? "" : jX,
      zX = NX,
      WX = eX,
      ZX = bX,
      JX = QX,
      pX = (zX.document, !!WX.documentElement && !!WX.head && "function" === typeof WX.addEventListener && "function" === typeof WX.createElement),
      BX = ~SX.indexOf("MSIE") || ~SX.indexOf("Trident/"),
      VX = {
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
      MX = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      UX = "classic",
      FX = "duotone",
      xX = "sharp",
      yX = "sharp-duotone",
      kX = "chisel",
      mX = "etch",
      vX = "graphite",
      KX = "jelly",
      qX = "jelly-duo",
      lX = "jelly-fill",
      YX = "notdog",
      DX = "notdog-duo",
      IX = "slab",
      wX = "slab-press",
      HX = "thumbprint",
      sX = "utility",
      OX = "utility-duo",
      gX = "utility-fill",
      EX = "whiteboard",
      tX = [UX, FX, xX, yX, kX, mX, vX, KX, qX, lX, YX, DX, IX, wX, HX, sX, OX, gX, EX],
      rX = (AX(AX(AX(AX(AX(AX(AX(AX(AX(AX(TX = {}, UX, "Classic"), FX, "Duotone"), xX, "Sharp"), yX, "Sharp Duotone"), kX, "Chisel"), mX, "Etch"), vX, "Graphite"), KX, "Jelly"), qX, "Jelly Duo"), lX, "Jelly Fill"), AX(AX(AX(AX(AX(AX(AX(AX(AX(TX, YX, "Notdog"), DX, "Notdog Duo"), IX, "Slab"), wX, "Slab Press"), HX, "Thumbprint"), sX, "Utility"), OX, "Utility Duo"), gX, "Utility Fill"), EX, "Whiteboard"), new Map([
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
      XR = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      RR = {
        fak: "kit",
        "fa-kit": "kit"
      },
      CR = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      fR = (AX(AX({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      aR = {
        "kit-duotone": "fakd"
      },
      nR = "duotone-group",
      AR = "swap-opacity",
      oR = "primary",
      iR = "secondary",
      LR = (AX(AX(AX(AX(AX(AX(AX(AX(AX(AX(uX = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), AX(AX(AX(AX(AX(AX(AX(AX(AX(uX, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), AX(AX({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      cR = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      dR = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      hR = dR.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      PR = [].concat(cX(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", nR, AR, oR, iR]).concat(dR.map((function(XX) {
        return "".concat(XX, "x")
      }))).concat(hR.map((function(XX) {
        return "w-".concat(XX)
      }))),
      GR = "___FONT_AWESOME___",
      NR = "svg-inline--fa",
      eR = "data-fa-i2svg",
      bR = "data-fa-pseudo-element",
      QR = "data-prefix",
      TR = "data-icon",
      uR = "fontawesome-i2svg",
      jR = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      SR = ["::before", "::after", ":before", ":after"],
      zR = function() {
        try {
          return !0
        } catch (XX) {
          return !1
        }
      }();

    function WR(XX) {
      return new Proxy(XX, {
        get: function(XX, RX) {
          return RX in XX ? XX[RX] : XX[UX]
        }
      })
    }
    var ZR = iX({}, VX);
    ZR[UX] = iX(iX(iX(iX({}, {
      "fa-duotone": "duotone"
    }), VX[UX]), RR), CR);
    var JR = WR(ZR),
      pR = iX({}, {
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
    pR[UX] = iX(iX(iX(iX({}, {
      duotone: "fad"
    }), pR[UX]), fR), aR);
    var BR = WR(pR),
      VR = iX({}, LR);
    VR[UX] = iX(iX({}, VR[UX]), {
      fak: "fa-kit"
    });
    var MR = WR(VR),
      UR = iX({}, {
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
    UR[UX] = iX(iX({}, UR[UX]), {
      "fa-kit": "fak"
    });
    WR(UR);
    var FR = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      xR = "fa-layers-text",
      yR = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      kR = (WR(iX({}, {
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
      mR = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      vR = [].concat(cX(["kit"]), cX(PR)),
      KR = zX.FontAwesomeConfig || {};
    if (WX && "function" === typeof WX.querySelector) {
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
      ].forEach((function(XX) {
        var RX = LX(XX, 2),
          CX = RX[0],
          fX = RX[1],
          aX = function(XX) {
            return "" === XX || "false" !== XX && ("true" === XX || XX)
          }(function(XX) {
            var RX = WX.querySelector("script[" + XX + "]");
            if (RX) return RX.getAttribute(XX)
          }(CX));
        void 0 !== aX && null !== aX && (KR[fX] = aX)
      }))
    }
    var qR = {
      styleDefault: "solid",
      familyDefault: UX,
      cssPrefix: "fa",
      replacementClass: NR,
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
    KR.familyPrefix && (KR.cssPrefix = KR.familyPrefix);
    var lR = iX(iX({}, qR), KR);
    lR.autoReplaceSvg || (lR.observeMutations = !1);
    var YR = {};
    Object.keys(qR).forEach((function(XX) {
      Object.defineProperty(YR, XX, {
        enumerable: !0,
        set: function(RX) {
          lR[XX] = RX, DR.forEach((function(XX) {
            return XX(YR)
          }))
        },
        get: function() {
          return lR[XX]
        }
      })
    })), Object.defineProperty(YR, "familyPrefix", {
      enumerable: !0,
      set: function(XX) {
        lR.cssPrefix = XX, DR.forEach((function(XX) {
          return XX(YR)
        }))
      },
      get: function() {
        return lR.cssPrefix
      }
    }), zX.FontAwesomeConfig = YR;
    var DR = [];
    var IR = 16,
      wR = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function HR() {
      for (var XX = 12, RX = ""; XX-- > 0;) RX += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return RX
    }

    function sR(XX) {
      for (var RX = [], CX = (XX || []).length >>> 0; CX--;) RX[CX] = XX[CX];
      return RX
    }

    function OR(XX) {
      return XX.classList ? sR(XX.classList) : (XX.getAttribute("class") || "").split(" ").filter((function(XX) {
        return XX
      }))
    }

    function gR(XX) {
      return "".concat(XX).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function ER(XX) {
      return Object.keys(XX || {}).reduce((function(RX, CX) {
        return RX + "".concat(CX, ": ").concat(XX[CX].trim(), ";")
      }), "")
    }

    function tR(XX) {
      return XX.size !== wR.size || XX.x !== wR.x || XX.y !== wR.y || XX.rotate !== wR.rotate || XX.flipX || XX.flipY
    }

    function rR() {
      var XX = "fa",
        RX = NR,
        CX = YR.cssPrefix,
        fX = YR.replacementClass,
        aX = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (CX !== XX || fX !== RX) {
        var nX = new RegExp("\\.".concat(XX, "\\-"), "g"),
          AX = new RegExp("\\--".concat(XX, "\\-"), "g"),
          oX = new RegExp("\\.".concat(RX), "g");
        aX = aX.replace(nX, ".".concat(CX, "-")).replace(AX, "--".concat(CX, "-")).replace(oX, ".".concat(fX))
      }
      return aX
    }
    var XC = !1;

    function RC() {
      YR.autoAddCss && !XC && (! function(XX) {
        if (XX && pX) {
          var RX = WX.createElement("style");
          RX.setAttribute("type", "text/css"), RX.innerHTML = XX;
          for (var CX = WX.head.childNodes, fX = null, aX = CX.length - 1; aX > -1; aX--) {
            var nX = CX[aX],
              AX = (nX.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(AX) > -1 && (fX = nX)
          }
          WX.head.insertBefore(RX, fX)
        }
      }(rR()), XC = !0)
    }
    var CC = {
        mixout: function() {
          return {
            dom: {
              css: rR,
              insertCss: RC
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              RC()
            },
            beforeI2svg: function() {
              RC()
            }
          }
        }
      },
      fC = zX || {};
    fC[GR] || (fC[GR] = {}), fC[GR].styles || (fC[GR].styles = {}), fC[GR].hooks || (fC[GR].hooks = {}), fC[GR].shims || (fC[GR].shims = []);
    var aC = fC[GR],
      nC = [],
      AC = function() {
        WX.removeEventListener("DOMContentLoaded", AC), oC = 1, nC.map((function(XX) {
          return XX()
        }))
      },
      oC = !1;

    function iC(XX) {
      var RX = XX.tag,
        CX = XX.attributes,
        fX = void 0 === CX ? {} : CX,
        aX = XX.children,
        nX = void 0 === aX ? [] : aX;
      return "string" === typeof XX ? gR(XX) : "<".concat(RX, " ").concat(function(XX) {
        return Object.keys(XX || {}).reduce((function(RX, CX) {
          return RX + "".concat(CX, '="').concat(gR(XX[CX]), '" ')
        }), "").trim()
      }(fX), ">").concat(nX.map(iC).join(""), "</").concat(RX, ">")
    }

    function LC(XX, RX, CX) {
      if (XX && XX[RX] && XX[RX][CX]) return {
        prefix: RX,
        iconName: CX,
        icon: XX[RX][CX]
      }
    }
    pX && ((oC = (WX.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(WX.readyState)) || WX.addEventListener("DOMContentLoaded", AC));
    var cC = function(XX, RX, CX, fX) {
      var aX, nX, AX, oX = Object.keys(XX),
        iX = oX.length,
        LX = void 0 !== fX ? function(XX, RX) {
          return function(CX, fX, aX, nX) {
            return XX.call(RX, CX, fX, aX, nX)
          }
        }(RX, fX) : RX;
      for (void 0 === CX ? (aX = 1, AX = XX[oX[0]]) : (aX = 0, AX = CX); aX < iX; aX++) AX = LX(AX, XX[nX = oX[aX]], nX, XX);
      return AX
    };

    function dC(XX) {
      return 1 !== cX(XX).length ? null : XX.codePointAt(0).toString(16)
    }

    function hC(XX) {
      return Object.keys(XX).reduce((function(RX, CX) {
        var fX = XX[CX];
        return !!fX.icon ? RX[fX.iconName] = fX.icon : RX[CX] = fX, RX
      }), {})
    }

    function PC(XX, RX) {
      var CX = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        fX = void 0 !== CX && CX,
        aX = hC(RX);
      "function" !== typeof aC.hooks.addPack || fX ? aC.styles[XX] = iX(iX({}, aC.styles[XX] || {}), aX) : aC.hooks.addPack(XX, hC(RX)), "fas" === XX && PC("fa", RX)
    }
    var GC = aC.styles,
      NC = aC.shims,
      eC = Object.keys(MR),
      bC = eC.reduce((function(XX, RX) {
        return XX[RX] = Object.keys(MR[RX]), XX
      }), {}),
      QC = null,
      TC = {},
      uC = {},
      jC = {},
      SC = {},
      zC = {};

    function WC(XX, RX) {
      var CX, fX = RX.split("-"),
        aX = fX[0],
        nX = fX.slice(1).join("-");
      return aX !== XX || "" === nX || (CX = nX, ~vR.indexOf(CX)) ? null : nX
    }
    var ZC, JC = function() {
      var XX = function(XX) {
        return cC(GC, (function(RX, CX, fX) {
          return RX[fX] = cC(CX, XX, {}), RX
        }), {})
      };
      TC = XX((function(XX, RX, CX) {
        (RX[3] && (XX[RX[3]] = CX), RX[2]) && RX[2].filter((function(XX) {
          return "number" === typeof XX
        })).forEach((function(RX) {
          XX[RX.toString(16)] = CX
        }));
        return XX
      })), uC = XX((function(XX, RX, CX) {
        (XX[CX] = CX, RX[2]) && RX[2].filter((function(XX) {
          return "string" === typeof XX
        })).forEach((function(RX) {
          XX[RX] = CX
        }));
        return XX
      })), zC = XX((function(XX, RX, CX) {
        var fX = RX[2];
        return XX[CX] = CX, fX.forEach((function(RX) {
          XX[RX] = CX
        })), XX
      }));
      var RX = "far" in GC || YR.autoFetchSvg,
        CX = cC(NC, (function(XX, CX) {
          var fX = CX[0],
            aX = CX[1],
            nX = CX[2];
          return "far" !== aX || RX || (aX = "fas"), "string" === typeof fX && (XX.names[fX] = {
            prefix: aX,
            iconName: nX
          }), "number" === typeof fX && (XX.unicodes[fX.toString(16)] = {
            prefix: aX,
            iconName: nX
          }), XX
        }), {
          names: {},
          unicodes: {}
        });
      jC = CX.names, SC = CX.unicodes, QC = UC(YR.styleDefault, {
        family: YR.familyDefault
      })
    };

    function pC(XX, RX) {
      return (TC[XX] || {})[RX]
    }

    function BC(XX, RX) {
      return (zC[XX] || {})[RX]
    }

    function VC(XX) {
      return jC[XX] || {
        prefix: null,
        iconName: null
      }
    }

    function MC() {
      return QC
    }
    ZC = function(XX) {
      QC = UC(XX.styleDefault, {
        family: YR.familyDefault
      })
    }, DR.push(ZC), JC();

    function UC(XX) {
      var RX = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        CX = void 0 === RX ? UX : RX,
        fX = JR[CX][XX];
      if (CX === FX && !XX) return "fad";
      var aX = BR[CX][XX] || BR[CX][fX],
        nX = XX in aC.styles ? XX : null;
      return aX || nX || null
    }

    function FC(XX) {
      return XX.sort().filter((function(XX, RX, CX) {
        return CX.indexOf(XX) === RX
      }))
    }
    var xC = cR.concat(XR);

    function yC(XX) {
      var RX = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        CX = void 0 !== RX && RX,
        fX = null,
        aX = FC(XX.filter((function(XX) {
          return xC.includes(XX)
        }))),
        nX = FC(XX.filter((function(XX) {
          return !xC.includes(XX)
        }))),
        AX = LX(aX.filter((function(XX) {
          return fX = XX, !MX.includes(XX)
        })), 1)[0],
        oX = void 0 === AX ? null : AX,
        cX = function(XX) {
          var RX = UX,
            CX = eC.reduce((function(XX, RX) {
              return XX[RX] = "".concat(YR.cssPrefix, "-").concat(RX), XX
            }), {});
          return tX.forEach((function(fX) {
            (XX.includes(CX[fX]) || XX.some((function(XX) {
              return bC[fX].includes(XX)
            }))) && (RX = fX)
          })), RX
        }(aX),
        dX = iX(iX({}, function(XX) {
          var RX = [],
            CX = null;
          return XX.forEach((function(XX) {
            var fX = WC(YR.cssPrefix, XX);
            fX ? CX = fX : XX && RX.push(XX)
          })), {
            iconName: CX,
            rest: RX
          }
        }(nX)), {}, {
          prefix: UC(oX, {
            family: cX
          })
        });
      return iX(iX(iX({}, dX), function(XX) {
        var RX = XX.values,
          CX = XX.family,
          fX = XX.canonical,
          aX = XX.givenPrefix,
          nX = void 0 === aX ? "" : aX,
          AX = XX.styles,
          oX = void 0 === AX ? {} : AX,
          iX = XX.config,
          LX = void 0 === iX ? {} : iX,
          cX = CX === FX,
          dX = RX.includes("fa-duotone") || RX.includes("fad"),
          hX = "duotone" === LX.familyDefault,
          PX = "fad" === fX.prefix || "fa-duotone" === fX.prefix;
        !cX && (dX || hX || PX) && (fX.prefix = "fad");
        (RX.includes("fa-brands") || RX.includes("fab")) && (fX.prefix = "fab");
        if (!fX.prefix && kC.includes(CX)) {
          if (Object.keys(oX).find((function(XX) {
              return mC.includes(XX)
            })) || LX.autoFetchSvg) {
            var GX = rX.get(CX).defaultShortPrefixId;
            fX.prefix = GX, fX.iconName = BC(fX.prefix, fX.iconName) || fX.iconName
          }
        }
        "fa" !== fX.prefix && "fa" !== nX || (fX.prefix = MC() || "fas");
        return fX
      }({
        values: XX,
        family: cX,
        styles: GC,
        config: YR,
        canonical: dX,
        givenPrefix: fX
      })), function(XX, RX, CX) {
        var fX = CX.prefix,
          aX = CX.iconName;
        if (XX || !fX || !aX) return {
          prefix: fX,
          iconName: aX
        };
        var nX = "fa" === RX ? VC(aX) : {},
          AX = BC(fX, aX);
        aX = nX.iconName || AX || aX, "far" !== (fX = nX.prefix || fX) || GC.far || !GC.fas || YR.autoFetchSvg || (fX = "fas");
        return {
          prefix: fX,
          iconName: aX
        }
      }(CX, fX, dX))
    }
    var kC = tX.filter((function(XX) {
        return XX !== UX || XX !== FX
      })),
      mC = Object.keys(LR).filter((function(XX) {
        return XX !== UX
      })).map((function(XX) {
        return Object.keys(LR[XX])
      })).flat();
    var vC = function() {
        return function(XX, RX, CX) {
          return RX && aX(XX.prototype, RX), CX && aX(XX, CX), Object.defineProperty(XX, "prototype", {
            writable: !1
          }), XX
        }((function XX() {
          ! function(XX, RX) {
            if (!(XX instanceof RX)) throw new TypeError("Cannot call a class as a function")
          }(this, XX), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var XX = this, RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
            var aX = CX.reduce(this._pullDefinitions, {});
            Object.keys(aX).forEach((function(RX) {
              XX.definitions[RX] = iX(iX({}, XX.definitions[RX] || {}), aX[RX]), PC(RX, aX[RX]);
              var CX = MR[UX][RX];
              CX && PC(CX, aX[RX]), JC()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(XX, RX) {
            var CX = RX.prefix && RX.iconName && RX.icon ? {
              0: RX
            } : RX;
            return Object.keys(CX).map((function(RX) {
              var fX = CX[RX],
                aX = fX.prefix,
                nX = fX.iconName,
                AX = fX.icon,
                oX = AX[2];
              XX[aX] || (XX[aX] = {}), oX.length > 0 && oX.forEach((function(RX) {
                "string" === typeof RX && (XX[aX][RX] = AX)
              })), XX[aX][nX] = AX
            })), XX
          }
        }])
      }(),
      KC = [],
      qC = {},
      lC = {},
      YC = Object.keys(lC);

    function DC(XX, RX) {
      for (var CX = arguments.length, fX = new Array(CX > 2 ? CX - 2 : 0), aX = 2; aX < CX; aX++) fX[aX - 2] = arguments[aX];
      return (qC[XX] || []).forEach((function(XX) {
        RX = XX.apply(null, [RX].concat(fX))
      })), RX
    }

    function IC(XX) {
      for (var RX = arguments.length, CX = new Array(RX > 1 ? RX - 1 : 0), fX = 1; fX < RX; fX++) CX[fX - 1] = arguments[fX];
      (qC[XX] || []).forEach((function(XX) {
        XX.apply(null, CX)
      }))
    }

    function wC() {
      var XX = arguments[0],
        RX = Array.prototype.slice.call(arguments, 1);
      return lC[XX] ? lC[XX].apply(null, RX) : void 0
    }

    function HC(XX) {
      "fa" === XX.prefix && (XX.prefix = "fas");
      var RX = XX.iconName,
        CX = XX.prefix || MC();
      if (RX) return RX = BC(CX, RX) || RX, LC(sC.definitions, CX, RX) || LC(aC.styles, CX, RX)
    }
    var sC = new vC,
      OC = {
        i2svg: function() {
          var XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return pX ? (IC("beforeI2svg", XX), wC("pseudoElements2svg", XX), wC("i2svg", XX)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var XX, RX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            CX = RX.autoReplaceSvgRoot;
          !1 === YR.autoReplaceSvg && (YR.autoReplaceSvg = !0), YR.observeMutations = !0, XX = function() {
            EC({
              autoReplaceSvgRoot: CX
            }), IC("watch", RX)
          }, pX && (oC ? setTimeout(XX, 0) : nC.push(XX))
        }
      },
      gC = {
        noAuto: function() {
          YR.autoReplaceSvg = !1, YR.observeMutations = !1, IC("noAuto")
        },
        config: YR,
        dom: OC,
        parse: {
          icon: function(XX) {
            if (null === XX) return null;
            if ("object" === hX(XX) && XX.prefix && XX.iconName) return {
              prefix: XX.prefix,
              iconName: BC(XX.prefix, XX.iconName) || XX.iconName
            };
            if (Array.isArray(XX) && 2 === XX.length) {
              var RX = 0 === XX[1].indexOf("fa-") ? XX[1].slice(3) : XX[1],
                CX = UC(XX[0]);
              return {
                prefix: CX,
                iconName: BC(CX, RX) || RX
              }
            }
            if ("string" === typeof XX && (XX.indexOf("".concat(YR.cssPrefix, "-")) > -1 || XX.match(FR))) {
              var fX = yC(XX.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: fX.prefix || MC(),
                iconName: BC(fX.prefix, fX.iconName) || fX.iconName
              }
            }
            if ("string" === typeof XX) {
              var aX = MC();
              return {
                prefix: aX,
                iconName: BC(aX, XX) || XX
              }
            }
          }
        },
        library: sC,
        findIconDefinition: HC,
        toHtml: iC
      },
      EC = function() {
        var XX = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          RX = void 0 === XX ? WX : XX;
        (Object.keys(aC.styles).length > 0 || YR.autoFetchSvg) && pX && YR.autoReplaceSvg && gC.dom.i2svg({
          node: RX
        })
      };

    function tC(XX, RX) {
      return Object.defineProperty(XX, "abstract", {
        get: RX
      }), Object.defineProperty(XX, "html", {
        get: function() {
          return XX.abstract.map((function(XX) {
            return iC(XX)
          }))
        }
      }), Object.defineProperty(XX, "node", {
        get: function() {
          if (pX) {
            var RX = WX.createElement("div");
            return RX.innerHTML = XX.html, RX.children
          }
        }
      }), XX
    }

    function rC(XX) {
      var RX = XX.icons,
        CX = RX.main,
        fX = RX.mask,
        aX = XX.prefix,
        nX = XX.iconName,
        AX = XX.transform,
        oX = XX.symbol,
        LX = XX.maskId,
        cX = XX.extra,
        dX = XX.watchable,
        hX = void 0 !== dX && dX,
        PX = fX.found ? fX : CX,
        GX = PX.width,
        NX = PX.height,
        eX = [YR.replacementClass, nX ? "".concat(YR.cssPrefix, "-").concat(nX) : ""].filter((function(XX) {
          return -1 === cX.classes.indexOf(XX)
        })).filter((function(XX) {
          return "" !== XX || !!XX
        })).concat(cX.classes).join(" "),
        bX = {
          children: [],
          attributes: iX(iX({}, cX.attributes), {}, {
            "data-prefix": aX,
            "data-icon": nX,
            class: eX,
            role: cX.attributes.role || "img",
            viewBox: "0 0 ".concat(GX, " ").concat(NX)
          })
        };
      (function(XX) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(RX) {
          return RX in XX
        }))
      })(cX.attributes) || cX.attributes["aria-hidden"] || (bX.attributes["aria-hidden"] = "true"), hX && (bX.attributes[eR] = "");
      var QX = iX(iX({}, bX), {}, {
          prefix: aX,
          iconName: nX,
          main: CX,
          mask: fX,
          maskId: LX,
          transform: AX,
          symbol: oX,
          styles: iX({}, cX.styles)
        }),
        TX = fX.found && CX.found ? wC("generateAbstractMask", QX) || {
          children: [],
          attributes: {}
        } : wC("generateAbstractIcon", QX) || {
          children: [],
          attributes: {}
        },
        uX = TX.children,
        jX = TX.attributes;
      return QX.children = uX, QX.attributes = jX, oX ? function(XX) {
        var RX = XX.prefix,
          CX = XX.iconName,
          fX = XX.children,
          aX = XX.attributes,
          nX = XX.symbol,
          AX = !0 === nX ? "".concat(RX, "-").concat(YR.cssPrefix, "-").concat(CX) : nX;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: iX(iX({}, aX), {}, {
              id: AX
            }),
            children: fX
          }]
        }]
      }(QX) : function(XX) {
        var RX = XX.children,
          CX = XX.main,
          fX = XX.mask,
          aX = XX.attributes,
          nX = XX.styles,
          AX = XX.transform;
        if (tR(AX) && CX.found && !fX.found) {
          var oX = {
            x: CX.width / CX.height / 2,
            y: .5
          };
          aX.style = ER(iX(iX({}, nX), {}, {
            "transform-origin": "".concat(oX.x + AX.x / 16, "em ").concat(oX.y + AX.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: aX,
          children: RX
        }]
      }(QX)
    }

    function Xf(XX) {
      var RX = XX.content,
        CX = XX.width,
        fX = XX.height,
        aX = XX.transform,
        nX = XX.extra,
        AX = XX.watchable,
        oX = void 0 !== AX && AX,
        LX = iX(iX({}, nX.attributes), {}, {
          class: nX.classes.join(" ")
        });
      oX && (LX[eR] = "");
      var cX = iX({}, nX.styles);
      tR(aX) && (cX.transform = function(XX) {
        var RX = XX.transform,
          CX = XX.width,
          fX = void 0 === CX ? 16 : CX,
          aX = XX.height,
          nX = void 0 === aX ? 16 : aX,
          AX = XX.startCentered,
          oX = void 0 !== AX && AX,
          iX = "";
        return iX += oX && BX ? "translate(".concat(RX.x / IR - fX / 2, "em, ").concat(RX.y / IR - nX / 2, "em) ") : oX ? "translate(calc(-50% + ".concat(RX.x / IR, "em), calc(-50% + ").concat(RX.y / IR, "em)) ") : "translate(".concat(RX.x / IR, "em, ").concat(RX.y / IR, "em) "), iX += "scale(".concat(RX.size / IR * (RX.flipX ? -1 : 1), ", ").concat(RX.size / IR * (RX.flipY ? -1 : 1), ") "), iX + "rotate(".concat(RX.rotate, "deg) ")
      }({
        transform: aX,
        startCentered: !0,
        width: CX,
        height: fX
      }), cX["-webkit-transform"] = cX.transform);
      var dX = ER(cX);
      dX.length > 0 && (LX.style = dX);
      var hX = [];
      return hX.push({
        tag: "span",
        attributes: LX,
        children: [RX]
      }), hX
    }
    var Rf = aC.styles;

    function Cf(XX) {
      var RX = XX[0],
        CX = XX[1],
        fX = LX(XX.slice(4), 1)[0];
      return {
        found: !0,
        width: RX,
        height: CX,
        icon: Array.isArray(fX) ? {
          tag: "g",
          attributes: {
            class: "".concat(YR.cssPrefix, "-").concat(mR.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(YR.cssPrefix, "-").concat(mR.SECONDARY),
              fill: "currentColor",
              d: fX[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(YR.cssPrefix, "-").concat(mR.PRIMARY),
              fill: "currentColor",
              d: fX[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: fX
          }
        }
      }
    }
    var ff = {
      found: !1,
      width: 512,
      height: 512
    };

    function af(XX, RX) {
      var CX = RX;
      return "fa" === RX && null !== YR.styleDefault && (RX = MC()), new Promise((function(fX, aX) {
        if ("fa" === CX) {
          var nX = VC(XX) || {};
          XX = nX.iconName || XX, RX = nX.prefix || RX
        }
        if (XX && RX && Rf[RX] && Rf[RX][XX]) return fX(Cf(Rf[RX][XX]));
        ! function(XX, RX) {
          zR || YR.showMissingIcons || !XX || console.error('Icon with name "'.concat(XX, '" and prefix "').concat(RX, '" is missing.'))
        }(XX, RX), fX(iX(iX({}, ff), {}, {
          icon: YR.showMissingIcons && XX && wC("missingIconAbstract") || {}
        }))
      }))
    }
    var nf = function() {},
      Af = YR.measurePerformance && JX && JX.mark && JX.measure ? JX : {
        mark: nf,
        measure: nf
      },
      of = 'FA "7.2.0"',
      Lf = function(XX) {
        Af.mark("".concat(of, " ").concat(XX, " ends")), Af.measure("".concat(of, " ").concat(XX), "".concat(of, " ").concat(XX, " begins"), "".concat(of, " ").concat(XX, " ends"))
      },
      df = function(XX) {
        return Af.mark("".concat(of, " ").concat(XX, " begins")),
          function() {
            return Lf(XX)
          }
      },
      hf = function() {};

    function Pf(XX) {
      return "string" === typeof(XX.getAttribute ? XX.getAttribute(eR) : null)
    }

    function Gf(XX) {
      return WX.createElementNS("http://www.w3.org/2000/svg", XX)
    }

    function Nf(XX) {
      return WX.createElement(XX)
    }

    function ef(XX) {
      var RX = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        CX = void 0 === RX ? "svg" === XX.tag ? Gf : Nf : RX;
      if ("string" === typeof XX) return WX.createTextNode(XX);
      var fX = CX(XX.tag);
      return Object.keys(XX.attributes || []).forEach((function(RX) {
        fX.setAttribute(RX, XX.attributes[RX])
      })), (XX.children || []).forEach((function(XX) {
        fX.appendChild(ef(XX, {
          ceFn: CX
        }))
      })), fX
    }
    var bf = {
      replace: function(XX) {
        var RX = XX[0];
        if (RX.parentNode)
          if (XX[1].forEach((function(XX) {
              RX.parentNode.insertBefore(ef(XX), RX)
            })), null === RX.getAttribute(eR) && YR.keepOriginalSource) {
            var CX = WX.createComment(function(XX) {
              var RX = " ".concat(XX.outerHTML, " ");
              return "".concat(RX, "Font Awesome fontawesome.com ")
            }(RX));
            RX.parentNode.replaceChild(CX, RX)
          } else RX.remove()
      },
      nest: function(XX) {
        var RX = XX[0],
          CX = XX[1];
        if (~OR(RX).indexOf(YR.replacementClass)) return bf.replace(XX);
        var fX = new RegExp("".concat(YR.cssPrefix, "-.*"));
        if (delete CX[0].attributes.id, CX[0].attributes.class) {
          var aX = CX[0].attributes.class.split(" ").reduce((function(XX, RX) {
            return RX === YR.replacementClass || RX.match(fX) ? XX.toSvg.push(RX) : XX.toNode.push(RX), XX
          }), {
            toNode: [],
            toSvg: []
          });
          CX[0].attributes.class = aX.toSvg.join(" "), 0 === aX.toNode.length ? RX.removeAttribute("class") : RX.setAttribute("class", aX.toNode.join(" "))
        }
        var nX = CX.map((function(XX) {
          return iC(XX)
        })).join("\n");
        RX.setAttribute(eR, ""), RX.innerHTML = nX
      }
    };

    function Qf(XX) {
      XX()
    }

    function Tf(XX, RX) {
      var CX = "function" === typeof RX ? RX : hf;
      if (0 === XX.length) CX();
      else {
        var fX = Qf;
        "async" === YR.mutateApproach && (fX = zX.requestAnimationFrame || Qf), fX((function() {
          var RX = !0 === YR.autoReplaceSvg ? bf.replace : bf[YR.autoReplaceSvg] || bf.replace,
            fX = df("mutate");
          XX.map(RX), fX(), CX()
        }))
      }
    }
    var uf = !1;

    function jf() {
      uf = !0
    }

    function Sf() {
      uf = !1
    }
    var zf = null;

    function Wf(XX) {
      if (ZX && YR.observeMutations) {
        var RX = XX.treeCallback,
          CX = void 0 === RX ? hf : RX,
          fX = XX.nodeCallback,
          aX = void 0 === fX ? hf : fX,
          nX = XX.pseudoElementsCallback,
          AX = void 0 === nX ? hf : nX,
          oX = XX.observeMutationsRoot,
          iX = void 0 === oX ? WX : oX;
        zf = new ZX((function(XX) {
          if (!uf) {
            var RX = MC();
            sR(XX).forEach((function(XX) {
              if ("childList" === XX.type && XX.addedNodes.length > 0 && !Pf(XX.addedNodes[0]) && (YR.searchPseudoElements && AX(XX.target), CX(XX.target)), "attributes" === XX.type && XX.target.parentNode && YR.searchPseudoElements && AX([XX.target], !0), "attributes" === XX.type && Pf(XX.target) && ~kR.indexOf(XX.attributeName))
                if ("class" === XX.attributeName && function(XX) {
                    var RX = XX.getAttribute ? XX.getAttribute(QR) : null,
                      CX = XX.getAttribute ? XX.getAttribute(TR) : null;
                    return RX && CX
                  }(XX.target)) {
                  var fX = yC(OR(XX.target)),
                    nX = fX.prefix,
                    oX = fX.iconName;
                  XX.target.setAttribute(QR, nX || RX), oX && XX.target.setAttribute(TR, oX)
                } else(iX = XX.target) && iX.classList && iX.classList.contains && iX.classList.contains(YR.replacementClass) && aX(XX.target);
              var iX
            }))
          }
        })), pX && zf.observe(iX, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function Zf(XX) {
      var RX, CX, fX = XX.getAttribute("data-prefix"),
        aX = XX.getAttribute("data-icon"),
        nX = void 0 !== XX.innerText ? XX.innerText.trim() : "",
        AX = yC(OR(XX));
      return AX.prefix || (AX.prefix = MC()), fX && aX && (AX.prefix = fX, AX.iconName = aX), AX.iconName && AX.prefix || (AX.prefix && nX.length > 0 && (AX.iconName = (RX = AX.prefix, CX = XX.innerText, (uC[RX] || {})[CX] || pC(AX.prefix, dC(XX.innerText)))), !AX.iconName && YR.autoFetchSvg && XX.firstChild && XX.firstChild.nodeType === Node.TEXT_NODE && (AX.iconName = XX.firstChild.data)), AX
    }

    function Jf(XX) {
      var RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        CX = Zf(XX),
        fX = CX.iconName,
        aX = CX.prefix,
        nX = CX.rest,
        AX = function(XX) {
          return sR(XX.attributes).reduce((function(XX, RX) {
            return "class" !== XX.name && "style" !== XX.name && (XX[RX.name] = RX.value), XX
          }), {})
        }(XX),
        oX = DC("parseNodeAttributes", {}, XX),
        LX = RX.styleParser ? function(XX) {
          var RX = XX.getAttribute("style"),
            CX = [];
          return RX && (CX = RX.split(";").reduce((function(XX, RX) {
            var CX = RX.split(":"),
              fX = CX[0],
              aX = CX.slice(1);
            return fX && aX.length > 0 && (XX[fX] = aX.join(":").trim()), XX
          }), {})), CX
        }(XX) : [];
      return iX({
        iconName: fX,
        prefix: aX,
        transform: wR,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: nX,
          styles: LX,
          attributes: AX
        }
      }, oX)
    }
    var pf = aC.styles;

    function Bf(XX) {
      var RX = "nest" === YR.autoReplaceSvg ? Jf(XX, {
        styleParser: !1
      }) : Jf(XX);
      return ~RX.extra.classes.indexOf(xR) ? wC("generateLayersText", XX, RX) : wC("generateSvgReplacementMutation", XX, RX)
    }

    function Vf(XX) {
      var RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!pX) return Promise.resolve();
      var CX = WX.documentElement.classList,
        fX = function(XX) {
          return CX.add("".concat(uR, "-").concat(XX))
        },
        aX = function(XX) {
          return CX.remove("".concat(uR, "-").concat(XX))
        },
        nX = YR.autoFetchSvg ? [].concat(cX(XR), cX(cR)) : MX.concat(Object.keys(pf));
      nX.includes("fa") || nX.push("fa");
      var AX = [".".concat(xR, ":not([").concat(eR, "])")].concat(nX.map((function(XX) {
        return ".".concat(XX, ":not([").concat(eR, "])")
      }))).join(", ");
      if (0 === AX.length) return Promise.resolve();
      var oX = [];
      try {
        oX = sR(XX.querySelectorAll(AX))
      } catch (dX) {}
      if (!(oX.length > 0)) return Promise.resolve();
      fX("pending"), aX("complete");
      var iX = df("onTree"),
        LX = oX.reduce((function(XX, RX) {
          try {
            var CX = Bf(RX);
            CX && XX.push(CX)
          } catch (dX) {
            zR || "MissingIcon" === dX.name && console.error(dX)
          }
          return XX
        }), []);
      return new Promise((function(XX, CX) {
        Promise.all(LX).then((function(CX) {
          Tf(CX, (function() {
            fX("active"), fX("complete"), aX("pending"), "function" === typeof RX && RX(), iX(), XX()
          }))
        })).catch((function(XX) {
          iX(), CX(XX)
        }))
      }))
    }

    function Mf(XX) {
      var RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      Bf(XX).then((function(XX) {
        XX && Tf([XX], RX)
      }))
    }
    var Uf = function(XX) {
        var RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          CX = RX.transform,
          fX = void 0 === CX ? wR : CX,
          aX = RX.symbol,
          nX = void 0 !== aX && aX,
          AX = RX.mask,
          oX = void 0 === AX ? null : AX,
          LX = RX.maskId,
          cX = void 0 === LX ? null : LX,
          dX = RX.classes,
          hX = void 0 === dX ? [] : dX,
          PX = RX.attributes,
          GX = void 0 === PX ? {} : PX,
          NX = RX.styles,
          eX = void 0 === NX ? {} : NX;
        if (XX) {
          var bX = XX.prefix,
            QX = XX.iconName,
            TX = XX.icon;
          return tC(iX({
            type: "icon"
          }, XX), (function() {
            return IC("beforeDOMElementCreation", {
              iconDefinition: XX,
              params: RX
            }), rC({
              icons: {
                main: Cf(TX),
                mask: oX ? Cf(oX.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: bX,
              iconName: QX,
              transform: iX(iX({}, wR), fX),
              symbol: nX,
              maskId: cX,
              extra: {
                attributes: GX,
                styles: eX,
                classes: hX
              }
            })
          }))
        }
      },
      Ff = {
        mixout: function() {
          return {
            icon: (XX = Uf, function(RX) {
              var CX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                fX = (RX || {}).icon ? RX : HC(RX || {}),
                aX = CX.mask;
              return aX && (aX = (aX || {}).icon ? aX : HC(aX || {})), XX(fX, iX(iX({}, CX), {}, {
                mask: aX
              }))
            })
          };
          var XX
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(XX) {
              return XX.treeCallback = Vf, XX.nodeCallback = Mf, XX
            }
          }
        },
        provides: function(XX) {
          XX.i2svg = function(XX) {
            var RX = XX.node,
              CX = void 0 === RX ? WX : RX,
              fX = XX.callback;
            return Vf(CX, void 0 === fX ? function() {} : fX)
          }, XX.generateSvgReplacementMutation = function(XX, RX) {
            var CX = RX.iconName,
              fX = RX.prefix,
              aX = RX.transform,
              nX = RX.symbol,
              AX = RX.mask,
              oX = RX.maskId,
              iX = RX.extra;
            return new Promise((function(RX, cX) {
              Promise.all([af(CX, fX), AX.iconName ? af(AX.iconName, AX.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(AX) {
                var cX = LX(AX, 2),
                  dX = cX[0],
                  hX = cX[1];
                RX([XX, rC({
                  icons: {
                    main: dX,
                    mask: hX
                  },
                  prefix: fX,
                  iconName: CX,
                  transform: aX,
                  symbol: nX,
                  maskId: oX,
                  extra: iX,
                  watchable: !0
                })])
              })).catch(cX)
            }))
          }, XX.generateAbstractIcon = function(XX) {
            var RX, CX = XX.children,
              fX = XX.attributes,
              aX = XX.main,
              nX = XX.transform,
              AX = ER(XX.styles);
            return AX.length > 0 && (fX.style = AX), tR(nX) && (RX = wC("generateAbstractTransformGrouping", {
              main: aX,
              transform: nX,
              containerWidth: aX.width,
              iconWidth: aX.width
            })), CX.push(RX || aX.icon), {
              children: CX,
              attributes: fX
            }
          }
        }
      },
      xf = {
        mixout: function() {
          return {
            layer: function(XX) {
              var RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                CX = RX.classes,
                fX = void 0 === CX ? [] : CX;
              return tC({
                type: "layer"
              }, (function() {
                IC("beforeDOMElementCreation", {
                  assembler: XX,
                  params: RX
                });
                var CX = [];
                return XX((function(XX) {
                  Array.isArray(XX) ? XX.map((function(XX) {
                    CX = CX.concat(XX.abstract)
                  })) : CX = CX.concat(XX.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(YR.cssPrefix, "-layers")].concat(cX(fX)).join(" ")
                  },
                  children: CX
                }]
              }))
            }
          }
        }
      },
      yf = {
        mixout: function() {
          return {
            counter: function(XX) {
              var RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                CX = RX.title,
                fX = void 0 === CX ? null : CX,
                aX = RX.classes,
                nX = void 0 === aX ? [] : aX,
                AX = RX.attributes,
                oX = void 0 === AX ? {} : AX,
                LX = RX.styles,
                dX = void 0 === LX ? {} : LX;
              return tC({
                type: "counter",
                content: XX
              }, (function() {
                return IC("beforeDOMElementCreation", {
                    content: XX,
                    params: RX
                  }),
                  function(XX) {
                    var RX = XX.content,
                      CX = XX.extra,
                      fX = iX(iX({}, CX.attributes), {}, {
                        class: CX.classes.join(" ")
                      }),
                      aX = ER(CX.styles);
                    aX.length > 0 && (fX.style = aX);
                    var nX = [];
                    return nX.push({
                      tag: "span",
                      attributes: fX,
                      children: [RX]
                    }), nX
                  }({
                    content: XX.toString(),
                    title: fX,
                    extra: {
                      attributes: oX,
                      styles: dX,
                      classes: ["".concat(YR.cssPrefix, "-layers-counter")].concat(cX(nX))
                    }
                  })
              }))
            }
          }
        }
      },
      kf = {
        mixout: function() {
          return {
            text: function(XX) {
              var RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                CX = RX.transform,
                fX = void 0 === CX ? wR : CX,
                aX = RX.classes,
                nX = void 0 === aX ? [] : aX,
                AX = RX.attributes,
                oX = void 0 === AX ? {} : AX,
                LX = RX.styles,
                dX = void 0 === LX ? {} : LX;
              return tC({
                type: "text",
                content: XX
              }, (function() {
                return IC("beforeDOMElementCreation", {
                  content: XX,
                  params: RX
                }), Xf({
                  content: XX,
                  transform: iX(iX({}, wR), fX),
                  extra: {
                    attributes: oX,
                    styles: dX,
                    classes: ["".concat(YR.cssPrefix, "-layers-text")].concat(cX(nX))
                  }
                })
              }))
            }
          }
        },
        provides: function(XX) {
          XX.generateLayersText = function(XX, RX) {
            var CX = RX.transform,
              fX = RX.extra,
              aX = null,
              nX = null;
            if (BX) {
              var AX = parseInt(getComputedStyle(XX).fontSize, 10),
                oX = XX.getBoundingClientRect();
              aX = oX.width / AX, nX = oX.height / AX
            }
            return Promise.resolve([XX, Xf({
              content: XX.innerHTML,
              width: aX,
              height: nX,
              transform: CX,
              extra: fX,
              watchable: !0
            })])
          }
        }
      },
      mf = new RegExp('"', "ug"),
      vf = [1105920, 1112319],
      Kf = iX(iX(iX(iX({}, {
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
      qf = Object.keys(Kf).reduce((function(XX, RX) {
        return XX[RX.toLowerCase()] = Kf[RX], XX
      }), {}),
      lf = Object.keys(qf).reduce((function(XX, RX) {
        var CX = qf[RX];
        return XX[RX] = CX[900] || cX(Object.entries(CX))[0][1], XX
      }), {});

    function Yf(XX, RX) {
      var CX = "".concat("data-fa-pseudo-element-pending").concat(RX.replace(":", "-"));
      return new Promise((function(fX, aX) {
        if (null !== XX.getAttribute(CX)) return fX();
        var nX = sR(XX.children).filter((function(XX) {
            return XX.getAttribute(bR) === RX
          }))[0],
          AX = zX.getComputedStyle(XX, RX),
          oX = AX.getPropertyValue("font-family"),
          LX = oX.match(yR),
          dX = AX.getPropertyValue("font-weight"),
          hX = AX.getPropertyValue("content");
        if (nX && !LX) return XX.removeChild(nX), fX();
        if (LX && "none" !== hX && "" !== hX) {
          var PX = AX.getPropertyValue("content"),
            GX = function(XX, RX) {
              var CX = XX.replace(/^['"]|['"]$/g, "").toLowerCase(),
                fX = parseInt(RX),
                aX = isNaN(fX) ? "normal" : fX;
              return (qf[CX] || {})[aX] || lf[CX]
            }(oX, dX),
            NX = function(XX) {
              return dC(cX(XX.replace(mf, ""))[0] || "")
            }(PX),
            eX = LX[0].startsWith("FontAwesome"),
            bX = function(XX) {
              var RX = XX.getPropertyValue("font-feature-settings").includes("ss01"),
                CX = XX.getPropertyValue("content").replace(mf, ""),
                fX = CX.codePointAt(0),
                aX = fX >= vf[0] && fX <= vf[1],
                nX = 2 === CX.length && CX[0] === CX[1];
              return aX || nX || RX
            }(AX),
            QX = pC(GX, NX),
            TX = QX;
          if (eX) {
            var uX = function(XX) {
              var RX = SC[XX],
                CX = pC("fas", XX);
              return RX || (CX ? {
                prefix: "fas",
                iconName: CX
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(NX);
            uX.iconName && uX.prefix && (QX = uX.iconName, GX = uX.prefix)
          }
          if (!QX || bX || nX && nX.getAttribute(QR) === GX && nX.getAttribute(TR) === TX) fX();
          else {
            XX.setAttribute(CX, TX), nX && XX.removeChild(nX);
            var jX = {
                iconName: null,
                prefix: null,
                transform: wR,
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
              SX = jX.extra;
            SX.attributes[bR] = RX, af(QX, GX).then((function(aX) {
              var nX = rC(iX(iX({}, jX), {}, {
                  icons: {
                    main: aX,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: GX,
                  iconName: TX,
                  extra: SX,
                  watchable: !0
                })),
                AX = WX.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === RX ? XX.insertBefore(AX, XX.firstChild) : XX.appendChild(AX), AX.outerHTML = nX.map((function(XX) {
                return iC(XX)
              })).join("\n"), XX.removeAttribute(CX), fX()
            })).catch(aX)
          }
        } else fX()
      }))
    }

    function Df(XX) {
      return Promise.all([Yf(XX, "::before"), Yf(XX, "::after")])
    }

    function If(XX) {
      return XX.parentNode !== document.head && !~jR.indexOf(XX.tagName.toUpperCase()) && !XX.getAttribute(bR) && (!XX.parentNode || "svg" !== XX.parentNode.tagName)
    }
    var wf = function(XX) {
        return !!XX && SR.some((function(RX) {
          return XX.includes(RX)
        }))
      },
      Hf = function(XX) {
        if (!XX) return [];
        var RX = new Set,
          CX = XX.split(/,(?![^()]*\))/).map((function(XX) {
            return XX.trim()
          }));
        CX = CX.flatMap((function(XX) {
          return XX.includes("(") ? XX : XX.split(",").map((function(XX) {
            return XX.trim()
          }))
        }));
        var fX, aX = nX(CX);
        try {
          for (aX.s(); !(fX = aX.n()).done;) {
            var AX = fX.value;
            if (wf(AX)) {
              var oX = SR.reduce((function(XX, RX) {
                return XX.replace(RX, "")
              }), AX);
              "" !== oX && "*" !== oX && RX.add(oX)
            }
          }
        } catch (iX) {
          aX.e(iX)
        } finally {
          aX.f()
        }
        return RX
      };

    function sf(XX) {
      if (pX) {
        var RX;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) RX = XX;
        else if (YR.searchPseudoElementsFullScan) RX = XX.querySelectorAll("*");
        else {
          var CX, fX = new Set,
            aX = nX(document.styleSheets);
          try {
            for (aX.s(); !(CX = aX.n()).done;) {
              var AX = CX.value;
              try {
                var oX, iX = nX(AX.cssRules);
                try {
                  for (iX.s(); !(oX = iX.n()).done;) {
                    var LX, cX = oX.value,
                      dX = nX(Hf(cX.selectorText));
                    try {
                      for (dX.s(); !(LX = dX.n()).done;) {
                        var hX = LX.value;
                        fX.add(hX)
                      }
                    } catch (GX) {
                      dX.e(GX)
                    } finally {
                      dX.f()
                    }
                  }
                } catch (GX) {
                  iX.e(GX)
                } finally {
                  iX.f()
                }
              } catch (NX) {
                YR.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(AX.href, " (").concat(NX.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (GX) {
            aX.e(GX)
          } finally {
            aX.f()
          }
          if (!fX.size) return;
          var PX = Array.from(fX).join(", ");
          try {
            RX = XX.querySelectorAll(PX)
          } catch (eX) {}
        }
        return new Promise((function(XX, CX) {
          var fX = sR(RX).filter(If).map(Df),
            aX = df("searchPseudoElements");
          jf(), Promise.all(fX).then((function() {
            aX(), Sf(), XX()
          })).catch((function() {
            aX(), Sf(), CX()
          }))
        }))
      }
    }
    var Of = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(XX) {
              return XX.pseudoElementsCallback = sf, XX
            }
          }
        },
        provides: function(XX) {
          XX.pseudoElements2svg = function(XX) {
            var RX = XX.node,
              CX = void 0 === RX ? WX : RX;
            YR.searchPseudoElements && sf(CX)
          }
        }
      },
      gf = !1,
      Ef = function(XX) {
        return XX.toLowerCase().split(" ").reduce((function(XX, RX) {
          var CX = RX.toLowerCase().split("-"),
            fX = CX[0],
            aX = CX.slice(1).join("-");
          if (fX && "h" === aX) return XX.flipX = !0, XX;
          if (fX && "v" === aX) return XX.flipY = !0, XX;
          if (aX = parseFloat(aX), isNaN(aX)) return XX;
          switch (fX) {
            case "grow":
              XX.size = XX.size + aX;
              break;
            case "shrink":
              XX.size = XX.size - aX;
              break;
            case "left":
              XX.x = XX.x - aX;
              break;
            case "right":
              XX.x = XX.x + aX;
              break;
            case "up":
              XX.y = XX.y - aX;
              break;
            case "down":
              XX.y = XX.y + aX;
              break;
            case "rotate":
              XX.rotate = XX.rotate + aX
          }
          return XX
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      tf = {
        mixout: function() {
          return {
            parse: {
              transform: function(XX) {
                return Ef(XX)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(XX, RX) {
              var CX = RX.getAttribute("data-fa-transform");
              return CX && (XX.transform = Ef(CX)), XX
            }
          }
        },
        provides: function(XX) {
          XX.generateAbstractTransformGrouping = function(XX) {
            var RX = XX.main,
              CX = XX.transform,
              fX = XX.containerWidth,
              aX = XX.iconWidth,
              nX = {
                transform: "translate(".concat(fX / 2, " 256)")
              },
              AX = "translate(".concat(32 * CX.x, ", ").concat(32 * CX.y, ") "),
              oX = "scale(".concat(CX.size / 16 * (CX.flipX ? -1 : 1), ", ").concat(CX.size / 16 * (CX.flipY ? -1 : 1), ") "),
              LX = "rotate(".concat(CX.rotate, " 0 0)"),
              cX = {
                outer: nX,
                inner: {
                  transform: "".concat(AX, " ").concat(oX, " ").concat(LX)
                },
                path: {
                  transform: "translate(".concat(aX / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: iX({}, cX.outer),
              children: [{
                tag: "g",
                attributes: iX({}, cX.inner),
                children: [{
                  tag: RX.icon.tag,
                  children: RX.icon.children,
                  attributes: iX(iX({}, RX.icon.attributes), cX.path)
                }]
              }]
            }
          }
        }
      },
      rf = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function Xa(XX) {
      var RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return XX.attributes && (XX.attributes.fill || RX) && (XX.attributes.fill = "black"), XX
    }
    var Ra = {
        hooks: function() {
          return {
            parseNodeAttributes: function(XX, RX) {
              var CX = RX.getAttribute("data-fa-mask"),
                fX = CX ? yC(CX.split(" ").map((function(XX) {
                  return XX.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return fX.prefix || (fX.prefix = MC()), XX.mask = fX, XX.maskId = RX.getAttribute("data-fa-mask-id"), XX
            }
          }
        },
        provides: function(XX) {
          XX.generateAbstractMask = function(XX) {
            var RX, CX = XX.children,
              fX = XX.attributes,
              aX = XX.main,
              nX = XX.mask,
              AX = XX.maskId,
              oX = XX.transform,
              LX = aX.width,
              cX = aX.icon,
              dX = nX.width,
              hX = nX.icon,
              PX = function(XX) {
                var RX = XX.transform,
                  CX = XX.containerWidth,
                  fX = XX.iconWidth,
                  aX = {
                    transform: "translate(".concat(CX / 2, " 256)")
                  },
                  nX = "translate(".concat(32 * RX.x, ", ").concat(32 * RX.y, ") "),
                  AX = "scale(".concat(RX.size / 16 * (RX.flipX ? -1 : 1), ", ").concat(RX.size / 16 * (RX.flipY ? -1 : 1), ") "),
                  oX = "rotate(".concat(RX.rotate, " 0 0)");
                return {
                  outer: aX,
                  inner: {
                    transform: "".concat(nX, " ").concat(AX, " ").concat(oX)
                  },
                  path: {
                    transform: "translate(".concat(fX / 2 * -1, " -256)")
                  }
                }
              }({
                transform: oX,
                containerWidth: dX,
                iconWidth: LX
              }),
              GX = {
                tag: "rect",
                attributes: iX(iX({}, rf), {}, {
                  fill: "white"
                })
              },
              NX = cX.children ? {
                children: cX.children.map(Xa)
              } : {},
              eX = {
                tag: "g",
                attributes: iX({}, PX.inner),
                children: [Xa(iX({
                  tag: cX.tag,
                  attributes: iX(iX({}, cX.attributes), PX.path)
                }, NX))]
              },
              bX = {
                tag: "g",
                attributes: iX({}, PX.outer),
                children: [eX]
              },
              QX = "mask-".concat(AX || HR()),
              TX = "clip-".concat(AX || HR()),
              uX = {
                tag: "mask",
                attributes: iX(iX({}, rf), {}, {
                  id: QX,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [GX, bX]
              },
              jX = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: TX
                  },
                  children: (RX = hX, "g" === RX.tag ? RX.children : [RX])
                }, uX]
              };
            return CX.push(jX, {
              tag: "rect",
              attributes: iX({
                fill: "currentColor",
                "clip-path": "url(#".concat(TX, ")"),
                mask: "url(#".concat(QX, ")")
              }, rf)
            }), {
              children: CX,
              attributes: fX
            }
          }
        }
      },
      Ca = {
        provides: function(XX) {
          var RX = !1;
          zX.matchMedia && (RX = zX.matchMedia("(prefers-reduced-motion: reduce)").matches), XX.missingIconAbstract = function() {
            var XX = [],
              CX = {
                fill: "currentColor"
              },
              fX = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            XX.push({
              tag: "path",
              attributes: iX(iX({}, CX), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var aX = iX(iX({}, fX), {}, {
                attributeName: "opacity"
              }),
              nX = {
                tag: "circle",
                attributes: iX(iX({}, CX), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return RX || nX.children.push({
              tag: "animate",
              attributes: iX(iX({}, fX), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: iX(iX({}, aX), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), XX.push(nX), XX.push({
              tag: "path",
              attributes: iX(iX({}, CX), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: RX ? [] : [{
                tag: "animate",
                attributes: iX(iX({}, aX), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), RX || XX.push({
              tag: "path",
              attributes: iX(iX({}, CX), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: iX(iX({}, aX), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: XX
            }
          }
        }
      };
    ! function(XX, RX) {
      var CX = RX.mixoutsTo;
      KC = XX, qC = {}, Object.keys(lC).forEach((function(XX) {
        -1 === YC.indexOf(XX) && delete lC[XX]
      })), KC.forEach((function(XX) {
        var RX = XX.mixout ? XX.mixout() : {};
        if (Object.keys(RX).forEach((function(XX) {
            "function" === typeof RX[XX] && (CX[XX] = RX[XX]), "object" === hX(RX[XX]) && Object.keys(RX[XX]).forEach((function(fX) {
              CX[XX] || (CX[XX] = {}), CX[XX][fX] = RX[XX][fX]
            }))
          })), XX.hooks) {
          var fX = XX.hooks();
          Object.keys(fX).forEach((function(XX) {
            qC[XX] || (qC[XX] = []), qC[XX].push(fX[XX])
          }))
        }
        XX.provides && XX.provides(lC)
      }))
    }([CC, Ff, xf, yf, kf, Of, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              jf(), gf = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            Wf(DC("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            zf && zf.disconnect()
          },
          watch: function(XX) {
            var RX = XX.observeMutationsRoot;
            gf ? Sf() : Wf(DC("mutationObserverCallbacks", {
              observeMutationsRoot: RX
            }))
          }
        }
      }
    }, tf, Ra, Ca, {
      hooks: function() {
        return {
          parseNodeAttributes: function(XX, RX) {
            var CX = RX.getAttribute("data-fa-symbol"),
              fX = null !== CX && ("" === CX || CX);
            return XX.symbol = fX, XX
          }
        }
      }
    }], {
      mixoutsTo: gC
    });
    var fa = gC.noAuto,
      aa = gC.config,
      na = gC.library,
      Aa = gC.dom,
      oa = gC.parse,
      ia = gC.findIconDefinition,
      La = gC.toHtml,
      ca = gC.icon,
      da = gC.layer,
      ha = gC.text,
      Pa = gC.counter
  },
  7754: XX => {
    XX.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);