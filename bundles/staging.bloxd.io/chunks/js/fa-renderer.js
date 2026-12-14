/*! For license information please see v5qzeo.fa-renderer.9e64b317.chunk.js.LICENSE.txt */
export const id = 43;
export const ids = [43];
export const modules = {
  9623: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      FontAwesomeIcon: () => PY
    });
    var lY = bY(9614),
      HY = bY(7636),
      vY = bY.n(HY),
      qY = bY(64);

    function BY(YY, QY) {
      (null == QY || QY > YY.length) && (QY = YY.length);
      for (var bY = 0, lY = Array(QY); bY < QY; bY++) lY[bY] = YY[bY];
      return lY
    }

    function VY(YY, QY, bY) {
      return (QY = function(YY) {
        var QY = function(YY, QY) {
          if ("object" != typeof YY || !YY) return YY;
          var bY = YY[Symbol.toPrimitive];
          if (void 0 !== bY) {
            var lY = bY.call(YY, QY || "default");
            if ("object" != typeof lY) return lY;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === QY ? String : Number)(YY)
        }(YY, "string");
        return "symbol" == typeof QY ? QY : QY + ""
      }(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function yY(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function pY(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? yY(Object(bY), !0).forEach((function(QY) {
          VY(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : yY(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function ZY(YY, QY) {
      return function(YY) {
        if (Array.isArray(YY)) return YY
      }(YY) || function(YY, QY) {
        var bY = null == YY ? null : "undefined" != typeof Symbol && YY[Symbol.iterator] || YY["@@iterator"];
        if (null != bY) {
          var lY, HY, vY, qY, BY = [],
            VY = !0,
            yY = !1;
          try {
            if (vY = (bY = bY.call(YY)).next, 0 === QY) {
              if (Object(bY) !== bY) return;
              VY = !1
            } else
              for (; !(VY = (lY = vY.call(bY)).done) && (BY.push(lY.value), BY.length !== QY); VY = !0);
          } catch (YY) {
            yY = !0, HY = YY
          } finally {
            try {
              if (!VY && null != bY.return && (qY = bY.return(), Object(qY) !== qY)) return
            } finally {
              if (yY) throw HY
            }
          }
          return BY
        }
      }(YY, QY) || oY(YY, QY) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function fY(YY) {
      return function(YY) {
        if (Array.isArray(YY)) return BY(YY)
      }(YY) || function(YY) {
        if ("undefined" != typeof Symbol && null != YY[Symbol.iterator] || null != YY["@@iterator"]) return Array.from(YY)
      }(YY) || oY(YY) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function CY(YY) {
      return CY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, CY(YY)
    }

    function oY(YY, QY) {
      if (YY) {
        if ("string" == typeof YY) return BY(YY, QY);
        var bY = {}.toString.call(YY).slice(8, -1);
        return "Object" === bY && YY.constructor && (bY = YY.constructor.name), "Map" === bY || "Set" === bY ? Array.from(YY) : "Arguments" === bY || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(bY) ? BY(YY, QY) : void 0
      }
    }
    var FY;
    try {
      var xY = bY(9630);
      FY = xY.version
    } catch (jY) {
      FY = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function KY(YY) {
      var QY = YY.beat,
        bY = YY.fade,
        lY = YY.beatFade,
        HY = YY.bounce,
        vY = YY.shake,
        qY = YY.flash,
        BY = YY.spin,
        yY = YY.spinPulse,
        pY = YY.spinReverse,
        fY = YY.pulse,
        CY = YY.fixedWidth,
        oY = YY.inverse,
        xY = YY.border,
        KY = YY.listItem,
        eY = YY.flip,
        DY = YY.size,
        GY = YY.rotation,
        AY = YY.pull,
        LY = YY.swapOpacity,
        mY = YY.rotateBy,
        PY = YY.widthAuto,
        rY = function(YY, QY) {
          for (var bY = ZY(YY.split("-"), 2), lY = bY[0], HY = bY[1], vY = ZY(QY.split("-"), 2), qY = vY[0], BY = vY[1], VY = lY.split("."), yY = qY.split("."), pY = 0; pY < Math.max(VY.length, yY.length); pY++) {
            var fY = VY[pY] || "0",
              CY = yY[pY] || "0",
              oY = parseInt(fY, 10),
              FY = parseInt(CY, 10);
            if (oY !== FY) return oY > FY
          }
          for (var xY = 0; xY < Math.max(VY.length, yY.length); xY++) {
            var KY = VY[xY] || "0",
              eY = yY[xY] || "0";
            if (KY !== eY && KY.length !== eY.length) return KY.length < eY.length
          }
          return !(HY && !BY)
        }(FY, "7.0.0"),
        jY = VY(VY(VY(VY(VY(VY({
          "fa-beat": QY,
          "fa-fade": bY,
          "fa-beat-fade": lY,
          "fa-bounce": HY,
          "fa-shake": vY,
          "fa-flash": qY,
          "fa-spin": BY,
          "fa-spin-reverse": pY,
          "fa-spin-pulse": yY,
          "fa-pulse": fY,
          "fa-fw": CY,
          "fa-inverse": oY,
          "fa-border": xY,
          "fa-li": KY,
          "fa-flip": !0 === eY,
          "fa-flip-horizontal": "horizontal" === eY || "both" === eY,
          "fa-flip-vertical": "vertical" === eY || "both" === eY
        }, "fa-".concat(DY), "undefined" !== typeof DY && null !== DY), "fa-rotate-".concat(GY), "undefined" !== typeof GY && null !== GY && 0 !== GY), "fa-pull-".concat(AY), "undefined" !== typeof AY && null !== AY), "fa-swap-opacity", LY), "fa-rotate-by", rY && mY), "fa-width-auto", rY && PY);
      return Object.keys(jY).map((function(YY) {
        return jY[YY] ? YY : null
      })).filter((function(YY) {
        return YY
      }))
    }

    function eY(YY) {
      return QY = YY, (QY -= 0) === QY ? YY : (YY = YY.replace(/[\-_\s]+(.)?/g, (function(YY, QY) {
        return QY ? QY.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + YY.substr(1);
      var QY
    }
    var DY = ["style"];
    var GY = !1;
    try {
      GY = !0
    } catch (jY) {}

    function AY(YY) {
      return YY && "object" === CY(YY) && YY.prefix && YY.iconName && YY.icon ? YY : lY.parse.icon ? lY.parse.icon(YY) : null === YY ? null : YY && "object" === CY(YY) && YY.prefix && YY.iconName ? YY : Array.isArray(YY) && 2 === YY.length ? {
        prefix: YY[0],
        iconName: YY[1]
      } : "string" === typeof YY ? {
        prefix: "fas",
        iconName: YY
      } : void 0
    }

    function LY(YY, QY) {
      return Array.isArray(QY) && QY.length > 0 || !Array.isArray(QY) && QY ? VY({}, YY, QY) : {}
    }
    var mY = {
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
      PY = qY.forwardRef((function(YY, QY) {
        var bY = pY(pY({}, mY), YY),
          HY = bY.icon,
          vY = bY.mask,
          qY = bY.symbol,
          BY = bY.className,
          VY = bY.title,
          yY = bY.titleId,
          ZY = bY.maskId,
          CY = AY(HY),
          oY = LY("classes", [].concat(fY(KY(bY)), fY((BY || "").split(" ")))),
          FY = LY("transform", "string" === typeof bY.transform ? lY.parse.transform(bY.transform) : bY.transform),
          xY = LY("mask", AY(vY)),
          eY = (0, lY.icon)(CY, pY(pY(pY(pY({}, oY), FY), xY), {}, {
            symbol: qY,
            title: VY,
            titleId: yY,
            maskId: ZY
          }));
        if (!eY) return function() {
          var YY;
          !GY && console && "function" === typeof console.error && (YY = console).error.apply(YY, arguments)
        }("Could not find icon", CY), null;
        var DY = eY.abstract,
          PY = {
            ref: QY
          };
        return Object.keys(bY).forEach((function(YY) {
          mY.hasOwnProperty(YY) || (PY[YY] = bY[YY])
        })), rY(DY[0], PY)
      }));
    PY.displayName = "FontAwesomeIcon", PY.propTypes = {
      beat: vY().bool,
      border: vY().bool,
      beatFade: vY().bool,
      bounce: vY().bool,
      className: vY().string,
      fade: vY().bool,
      flash: vY().bool,
      mask: vY().oneOfType([vY().object, vY().array, vY().string]),
      maskId: vY().string,
      fixedWidth: vY().bool,
      inverse: vY().bool,
      flip: vY().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: vY().oneOfType([vY().object, vY().array, vY().string]),
      listItem: vY().bool,
      pull: vY().oneOf(["right", "left"]),
      pulse: vY().bool,
      rotation: vY().oneOf([0, 90, 180, 270]),
      rotateBy: vY().bool,
      shake: vY().bool,
      size: vY().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: vY().bool,
      spinPulse: vY().bool,
      spinReverse: vY().bool,
      symbol: vY().oneOfType([vY().bool, vY().string]),
      title: vY().string,
      titleId: vY().string,
      transform: vY().oneOfType([vY().string, vY().object]),
      swapOpacity: vY().bool,
      widthAuto: vY().bool
    };
    var rY = function YY(QY, bY) {
      var lY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof bY) return bY;
      var HY = (bY.children || []).map((function(bY) {
          return YY(QY, bY)
        })),
        vY = Object.keys(bY.attributes || {}).reduce((function(YY, QY) {
          var lY = bY.attributes[QY];
          switch (QY) {
            case "class":
              YY.attrs.className = lY, delete bY.attributes.class;
              break;
            case "style":
              YY.attrs.style = lY.split(";").map((function(YY) {
                return YY.trim()
              })).filter((function(YY) {
                return YY
              })).reduce((function(YY, QY) {
                var bY, lY = QY.indexOf(":"),
                  HY = eY(QY.slice(0, lY)),
                  vY = QY.slice(lY + 1).trim();
                return HY.startsWith("webkit") ? YY[(bY = HY, bY.charAt(0).toUpperCase() + bY.slice(1))] = vY : YY[HY] = vY, YY
              }), {});
              break;
            default:
              0 === QY.indexOf("aria-") || 0 === QY.indexOf("data-") ? YY.attrs[QY.toLowerCase()] = lY : YY.attrs[eY(QY)] = lY
          }
          return YY
        }), {
          attrs: {}
        }),
        qY = lY.style,
        BY = void 0 === qY ? {} : qY,
        VY = function(YY, QY) {
          if (null == YY) return {};
          var bY, lY, HY = function(YY, QY) {
            if (null == YY) return {};
            var bY = {};
            for (var lY in YY)
              if ({}.hasOwnProperty.call(YY, lY)) {
                if (-1 !== QY.indexOf(lY)) continue;
                bY[lY] = YY[lY]
              } return bY
          }(YY, QY);
          if (Object.getOwnPropertySymbols) {
            var vY = Object.getOwnPropertySymbols(YY);
            for (lY = 0; lY < vY.length; lY++) bY = vY[lY], -1 === QY.indexOf(bY) && {}.propertyIsEnumerable.call(YY, bY) && (HY[bY] = YY[bY])
          }
          return HY
        }(lY, DY);
      return vY.attrs.style = pY(pY({}, vY.attrs.style), BY), QY.apply(void 0, [bY.tag, pY(pY({}, vY.attrs), VY)].concat(fY(HY)))
    }.bind(null, qY.createElement)
  },
  7643: (YY, QY, bY) => {
    var lY = bY(7646);

    function HY() {}

    function vY() {}
    vY.resetWarningCache = HY, YY.exports = function() {
      function YY(YY, QY, bY, HY, vY, qY) {
        if (qY !== lY) {
          var BY = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw BY.name = "Invariant Violation", BY
        }
      }

      function QY() {
        return YY
      }
      YY.isRequired = YY;
      var bY = {
        array: YY,
        bigint: YY,
        bool: YY,
        func: YY,
        number: YY,
        object: YY,
        string: YY,
        symbol: YY,
        any: YY,
        arrayOf: QY,
        element: YY,
        elementType: YY,
        instanceOf: QY,
        node: YY,
        objectOf: QY,
        oneOf: QY,
        oneOfType: QY,
        shape: QY,
        exact: QY,
        checkPropTypes: vY,
        resetWarningCache: HY
      };
      return bY.PropTypes = bY, bY
    }
  },
  7636: (YY, QY, bY) => {
    YY.exports = bY(7643)()
  },
  7646: YY => {
    YY.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  9614: (YY, QY, bY) => {
    function lY(YY, QY) {
      (null == QY || QY > YY.length) && (QY = YY.length);
      for (var bY = 0, lY = Array(QY); bY < QY; bY++) lY[bY] = YY[bY];
      return lY
    }

    function HY(YY, QY) {
      for (var bY = 0; bY < QY.length; bY++) {
        var lY = QY[bY];
        lY.enumerable = lY.enumerable || !1, lY.configurable = !0, "value" in lY && (lY.writable = !0), Object.defineProperty(YY, ZY(lY.key), lY)
      }
    }

    function vY(YY, QY) {
      var bY = "undefined" != typeof Symbol && YY[Symbol.iterator] || YY["@@iterator"];
      if (!bY) {
        if (Array.isArray(YY) || (bY = CY(YY)) || QY && YY && "number" == typeof YY.length) {
          bY && (YY = bY);
          var lY = 0,
            HY = function() {};
          return {
            s: HY,
            n: function() {
              return lY >= YY.length ? {
                done: !0
              } : {
                done: !1,
                value: YY[lY++]
              }
            },
            e: function(YY) {
              throw YY
            },
            f: HY
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var vY, qY = !0,
        BY = !1;
      return {
        s: function() {
          bY = bY.call(YY)
        },
        n: function() {
          var YY = bY.next();
          return qY = YY.done, YY
        },
        e: function(YY) {
          BY = !0, vY = YY
        },
        f: function() {
          try {
            qY || null == bY.return || bY.return()
          } finally {
            if (BY) throw vY
          }
        }
      }
    }

    function qY(YY, QY, bY) {
      return (QY = ZY(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function BY(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function VY(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? BY(Object(bY), !0).forEach((function(QY) {
          qY(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : BY(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function yY(YY, QY) {
      return function(YY) {
        if (Array.isArray(YY)) return YY
      }(YY) || function(YY, QY) {
        var bY = null == YY ? null : "undefined" != typeof Symbol && YY[Symbol.iterator] || YY["@@iterator"];
        if (null != bY) {
          var lY, HY, vY, qY, BY = [],
            VY = !0,
            yY = !1;
          try {
            if (vY = (bY = bY.call(YY)).next, 0 === QY) {
              if (Object(bY) !== bY) return;
              VY = !1
            } else
              for (; !(VY = (lY = vY.call(bY)).done) && (BY.push(lY.value), BY.length !== QY); VY = !0);
          } catch (YY) {
            yY = !0, HY = YY
          } finally {
            try {
              if (!VY && null != bY.return && (qY = bY.return(), Object(qY) !== qY)) return
            } finally {
              if (yY) throw HY
            }
          }
          return BY
        }
      }(YY, QY) || CY(YY, QY) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function pY(YY) {
      return function(YY) {
        if (Array.isArray(YY)) return lY(YY)
      }(YY) || function(YY) {
        if ("undefined" != typeof Symbol && null != YY[Symbol.iterator] || null != YY["@@iterator"]) return Array.from(YY)
      }(YY) || CY(YY) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ZY(YY) {
      var QY = function(YY, QY) {
        if ("object" != typeof YY || !YY) return YY;
        var bY = YY[Symbol.toPrimitive];
        if (void 0 !== bY) {
          var lY = bY.call(YY, QY || "default");
          if ("object" != typeof lY) return lY;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === QY ? String : Number)(YY)
      }(YY, "string");
      return "symbol" == typeof QY ? QY : QY + ""
    }

    function fY(YY) {
      return fY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, fY(YY)
    }

    function CY(YY, QY) {
      if (YY) {
        if ("string" == typeof YY) return lY(YY, QY);
        var bY = {}.toString.call(YY).slice(8, -1);
        return "Object" === bY && YY.constructor && (bY = YY.constructor.name), "Map" === bY || "Set" === bY ? Array.from(YY) : "Arguments" === bY || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(bY) ? lY(YY, QY) : void 0
      }
    }
    bY.r(QY), bY.d(QY, {
      api: () => Rb,
      config: () => bH,
      counter: () => ZH,
      dom: () => HH,
      findIconDefinition: () => qH,
      icon: () => VH,
      layer: () => yH,
      library: () => lH,
      noAuto: () => QH,
      parse: () => vH,
      text: () => pH,
      toHtml: () => BH
    });
    var oY = function() {},
      FY = {},
      xY = {},
      KY = null,
      eY = {
        mark: oY,
        measure: oY
      };
    try {
      "undefined" !== typeof window && (FY = window), "undefined" !== typeof document && (xY = document), "undefined" !== typeof MutationObserver && (KY = MutationObserver), "undefined" !== typeof performance && (eY = performance)
    } catch (sY) {}
    var DY, GY, AY = (FY.navigator || {}).userAgent,
      LY = void 0 === AY ? "" : AY,
      mY = FY,
      PY = xY,
      rY = KY,
      jY = eY,
      cY = (mY.document, !!PY.documentElement && !!PY.head && "function" === typeof PY.addEventListener && "function" === typeof PY.createElement),
      hY = ~LY.indexOf("MSIE") || ~LY.indexOf("Trident/"),
      wY = {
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
      dY = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      gY = "classic",
      zY = "duotone",
      iY = "sharp",
      uY = "sharp-duotone",
      OY = "chisel",
      WY = "etch",
      tY = "graphite",
      EY = "jelly",
      UY = "jelly-duo",
      NY = "jelly-fill",
      IY = "notdog",
      sY = "notdog-duo",
      nY = "slab",
      MY = "slab-press",
      aY = "thumbprint",
      XY = "utility",
      TY = "utility-duo",
      RY = "utility-fill",
      SY = "whiteboard",
      JY = [gY, zY, iY, uY, OY, WY, tY, EY, UY, NY, IY, sY, nY, MY, aY, XY, TY, RY, SY],
      kY = (qY(qY(qY(qY(qY(qY(qY(qY(qY(qY(DY = {}, gY, "Classic"), zY, "Duotone"), iY, "Sharp"), uY, "Sharp Duotone"), OY, "Chisel"), WY, "Etch"), tY, "Graphite"), EY, "Jelly"), UY, "Jelly Duo"), NY, "Jelly Fill"), qY(qY(qY(qY(qY(qY(qY(qY(qY(DY, IY, "Notdog"), sY, "Notdog Duo"), nY, "Slab"), MY, "Slab Press"), aY, "Thumbprint"), XY, "Utility"), TY, "Utility Duo"), RY, "Utility Fill"), SY, "Whiteboard"), new Map([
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
      YQ = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      QQ = {
        fak: "kit",
        "fa-kit": "kit"
      },
      bQ = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      lQ = (qY(qY({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      HQ = {
        "kit-duotone": "fakd"
      },
      vQ = "duotone-group",
      qQ = "swap-opacity",
      BQ = "primary",
      VQ = "secondary",
      yQ = (qY(qY(qY(qY(qY(qY(qY(qY(qY(qY(GY = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), qY(qY(qY(qY(qY(qY(qY(qY(qY(GY, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), qY(qY({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      pQ = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      ZQ = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      fQ = ZQ.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      CQ = [].concat(pY(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", vQ, qQ, BQ, VQ]).concat(ZQ.map((function(YY) {
        return "".concat(YY, "x")
      }))).concat(fQ.map((function(YY) {
        return "w-".concat(YY)
      }))),
      oQ = "___FONT_AWESOME___",
      FQ = "svg-inline--fa",
      xQ = "data-fa-i2svg",
      KQ = "data-fa-pseudo-element",
      eQ = "data-prefix",
      DQ = "data-icon",
      GQ = "fontawesome-i2svg",
      AQ = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      LQ = ["::before", "::after", ":before", ":after"],
      mQ = function() {
        try {
          return !0
        } catch (YY) {
          return !1
        }
      }();

    function PQ(YY) {
      return new Proxy(YY, {
        get: function(YY, QY) {
          return QY in YY ? YY[QY] : YY[gY]
        }
      })
    }
    var rQ = VY({}, wY);
    rQ[gY] = VY(VY(VY(VY({}, {
      "fa-duotone": "duotone"
    }), wY[gY]), QQ), bQ);
    var jQ = PQ(rQ),
      cQ = VY({}, {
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
    cQ[gY] = VY(VY(VY(VY({}, {
      duotone: "fad"
    }), cQ[gY]), lQ), HQ);
    var hQ = PQ(cQ),
      wQ = VY({}, yQ);
    wQ[gY] = VY(VY({}, wQ[gY]), {
      fak: "fa-kit"
    });
    var dQ = PQ(wQ),
      gQ = VY({}, {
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
    gQ[gY] = VY(VY({}, gQ[gY]), {
      "fa-kit": "fak"
    });
    PQ(gQ);
    var zQ = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      iQ = "fa-layers-text",
      uQ = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      OQ = (PQ(VY({}, {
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
      WQ = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      tQ = [].concat(pY(["kit"]), pY(CQ)),
      EQ = mY.FontAwesomeConfig || {};
    if (PY && "function" === typeof PY.querySelector) {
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
      ].forEach((function(YY) {
        var QY = yY(YY, 2),
          bY = QY[0],
          lY = QY[1],
          HY = function(YY) {
            return "" === YY || "false" !== YY && ("true" === YY || YY)
          }(function(YY) {
            var QY = PY.querySelector("script[" + YY + "]");
            if (QY) return QY.getAttribute(YY)
          }(bY));
        void 0 !== HY && null !== HY && (EQ[lY] = HY)
      }))
    }
    var UQ = {
      styleDefault: "solid",
      familyDefault: gY,
      cssPrefix: "fa",
      replacementClass: FQ,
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
    EQ.familyPrefix && (EQ.cssPrefix = EQ.familyPrefix);
    var NQ = VY(VY({}, UQ), EQ);
    NQ.autoReplaceSvg || (NQ.observeMutations = !1);
    var IQ = {};
    Object.keys(UQ).forEach((function(YY) {
      Object.defineProperty(IQ, YY, {
        enumerable: !0,
        set: function(QY) {
          NQ[YY] = QY, sQ.forEach((function(YY) {
            return YY(IQ)
          }))
        },
        get: function() {
          return NQ[YY]
        }
      })
    })), Object.defineProperty(IQ, "familyPrefix", {
      enumerable: !0,
      set: function(YY) {
        NQ.cssPrefix = YY, sQ.forEach((function(YY) {
          return YY(IQ)
        }))
      },
      get: function() {
        return NQ.cssPrefix
      }
    }), mY.FontAwesomeConfig = IQ;
    var sQ = [];
    var nQ = 16,
      MQ = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function aQ() {
      for (var YY = 12, QY = ""; YY-- > 0;) QY += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return QY
    }

    function XQ(YY) {
      for (var QY = [], bY = (YY || []).length >>> 0; bY--;) QY[bY] = YY[bY];
      return QY
    }

    function TQ(YY) {
      return YY.classList ? XQ(YY.classList) : (YY.getAttribute("class") || "").split(" ").filter((function(YY) {
        return YY
      }))
    }

    function RQ(YY) {
      return "".concat(YY).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function SQ(YY) {
      return Object.keys(YY || {}).reduce((function(QY, bY) {
        return QY + "".concat(bY, ": ").concat(YY[bY].trim(), ";")
      }), "")
    }

    function JQ(YY) {
      return YY.size !== MQ.size || YY.x !== MQ.x || YY.y !== MQ.y || YY.rotate !== MQ.rotate || YY.flipX || YY.flipY
    }

    function kQ() {
      var YY = "fa",
        QY = FQ,
        bY = IQ.cssPrefix,
        lY = IQ.replacementClass,
        HY = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (bY !== YY || lY !== QY) {
        var vY = new RegExp("\\.".concat(YY, "\\-"), "g"),
          qY = new RegExp("\\--".concat(YY, "\\-"), "g"),
          BY = new RegExp("\\.".concat(QY), "g");
        HY = HY.replace(vY, ".".concat(bY, "-")).replace(qY, "--".concat(bY, "-")).replace(BY, ".".concat(lY))
      }
      return HY
    }
    var Yb = !1;

    function Qb() {
      IQ.autoAddCss && !Yb && (! function(YY) {
        if (YY && cY) {
          var QY = PY.createElement("style");
          QY.setAttribute("type", "text/css"), QY.innerHTML = YY;
          for (var bY = PY.head.childNodes, lY = null, HY = bY.length - 1; HY > -1; HY--) {
            var vY = bY[HY],
              qY = (vY.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(qY) > -1 && (lY = vY)
          }
          PY.head.insertBefore(QY, lY)
        }
      }(kQ()), Yb = !0)
    }
    var bb = {
        mixout: function() {
          return {
            dom: {
              css: kQ,
              insertCss: Qb
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              Qb()
            },
            beforeI2svg: function() {
              Qb()
            }
          }
        }
      },
      lb = mY || {};
    lb[oQ] || (lb[oQ] = {}), lb[oQ].styles || (lb[oQ].styles = {}), lb[oQ].hooks || (lb[oQ].hooks = {}), lb[oQ].shims || (lb[oQ].shims = []);
    var Hb = lb[oQ],
      vb = [],
      qb = function() {
        PY.removeEventListener("DOMContentLoaded", qb), Bb = 1, vb.map((function(YY) {
          return YY()
        }))
      },
      Bb = !1;

    function Vb(YY) {
      var QY = YY.tag,
        bY = YY.attributes,
        lY = void 0 === bY ? {} : bY,
        HY = YY.children,
        vY = void 0 === HY ? [] : HY;
      return "string" === typeof YY ? RQ(YY) : "<".concat(QY, " ").concat(function(YY) {
        return Object.keys(YY || {}).reduce((function(QY, bY) {
          return QY + "".concat(bY, '="').concat(RQ(YY[bY]), '" ')
        }), "").trim()
      }(lY), ">").concat(vY.map(Vb).join(""), "</").concat(QY, ">")
    }

    function yb(YY, QY, bY) {
      if (YY && YY[QY] && YY[QY][bY]) return {
        prefix: QY,
        iconName: bY,
        icon: YY[QY][bY]
      }
    }
    cY && ((Bb = (PY.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(PY.readyState)) || PY.addEventListener("DOMContentLoaded", qb));
    var pb = function(YY, QY, bY, lY) {
      var HY, vY, qY, BY = Object.keys(YY),
        VY = BY.length,
        yY = void 0 !== lY ? function(YY, QY) {
          return function(bY, lY, HY, vY) {
            return YY.call(QY, bY, lY, HY, vY)
          }
        }(QY, lY) : QY;
      for (void 0 === bY ? (HY = 1, qY = YY[BY[0]]) : (HY = 0, qY = bY); HY < VY; HY++) qY = yY(qY, YY[vY = BY[HY]], vY, YY);
      return qY
    };

    function Zb(YY) {
      return 1 !== pY(YY).length ? null : YY.codePointAt(0).toString(16)
    }

    function fb(YY) {
      return Object.keys(YY).reduce((function(QY, bY) {
        var lY = YY[bY];
        return !!lY.icon ? QY[lY.iconName] = lY.icon : QY[bY] = lY, QY
      }), {})
    }

    function Cb(YY, QY) {
      var bY = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        lY = void 0 !== bY && bY,
        HY = fb(QY);
      "function" !== typeof Hb.hooks.addPack || lY ? Hb.styles[YY] = VY(VY({}, Hb.styles[YY] || {}), HY) : Hb.hooks.addPack(YY, fb(QY)), "fas" === YY && Cb("fa", QY)
    }
    var ob = Hb.styles,
      Fb = Hb.shims,
      xb = Object.keys(dQ),
      Kb = xb.reduce((function(YY, QY) {
        return YY[QY] = Object.keys(dQ[QY]), YY
      }), {}),
      eb = null,
      Db = {},
      Gb = {},
      Ab = {},
      Lb = {},
      mb = {};

    function Pb(YY, QY) {
      var bY, lY = QY.split("-"),
        HY = lY[0],
        vY = lY.slice(1).join("-");
      return HY !== YY || "" === vY || (bY = vY, ~tQ.indexOf(bY)) ? null : vY
    }
    var rb, jb = function() {
      var YY = function(YY) {
        return pb(ob, (function(QY, bY, lY) {
          return QY[lY] = pb(bY, YY, {}), QY
        }), {})
      };
      Db = YY((function(YY, QY, bY) {
        (QY[3] && (YY[QY[3]] = bY), QY[2]) && QY[2].filter((function(YY) {
          return "number" === typeof YY
        })).forEach((function(QY) {
          YY[QY.toString(16)] = bY
        }));
        return YY
      })), Gb = YY((function(YY, QY, bY) {
        (YY[bY] = bY, QY[2]) && QY[2].filter((function(YY) {
          return "string" === typeof YY
        })).forEach((function(QY) {
          YY[QY] = bY
        }));
        return YY
      })), mb = YY((function(YY, QY, bY) {
        var lY = QY[2];
        return YY[bY] = bY, lY.forEach((function(QY) {
          YY[QY] = bY
        })), YY
      }));
      var QY = "far" in ob || IQ.autoFetchSvg,
        bY = pb(Fb, (function(YY, bY) {
          var lY = bY[0],
            HY = bY[1],
            vY = bY[2];
          return "far" !== HY || QY || (HY = "fas"), "string" === typeof lY && (YY.names[lY] = {
            prefix: HY,
            iconName: vY
          }), "number" === typeof lY && (YY.unicodes[lY.toString(16)] = {
            prefix: HY,
            iconName: vY
          }), YY
        }), {
          names: {},
          unicodes: {}
        });
      Ab = bY.names, Lb = bY.unicodes, eb = gb(IQ.styleDefault, {
        family: IQ.familyDefault
      })
    };

    function cb(YY, QY) {
      return (Db[YY] || {})[QY]
    }

    function hb(YY, QY) {
      return (mb[YY] || {})[QY]
    }

    function wb(YY) {
      return Ab[YY] || {
        prefix: null,
        iconName: null
      }
    }

    function db() {
      return eb
    }
    rb = function(YY) {
      eb = gb(YY.styleDefault, {
        family: IQ.familyDefault
      })
    }, sQ.push(rb), jb();

    function gb(YY) {
      var QY = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        bY = void 0 === QY ? gY : QY,
        lY = jQ[bY][YY];
      if (bY === zY && !YY) return "fad";
      var HY = hQ[bY][YY] || hQ[bY][lY],
        vY = YY in Hb.styles ? YY : null;
      return HY || vY || null
    }

    function zb(YY) {
      return YY.sort().filter((function(YY, QY, bY) {
        return bY.indexOf(YY) === QY
      }))
    }
    var ib = pQ.concat(YQ);

    function ub(YY) {
      var QY = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        bY = void 0 !== QY && QY,
        lY = null,
        HY = zb(YY.filter((function(YY) {
          return ib.includes(YY)
        }))),
        vY = zb(YY.filter((function(YY) {
          return !ib.includes(YY)
        }))),
        qY = yY(HY.filter((function(YY) {
          return lY = YY, !dY.includes(YY)
        })), 1)[0],
        BY = void 0 === qY ? null : qY,
        pY = function(YY) {
          var QY = gY,
            bY = xb.reduce((function(YY, QY) {
              return YY[QY] = "".concat(IQ.cssPrefix, "-").concat(QY), YY
            }), {});
          return JY.forEach((function(lY) {
            (YY.includes(bY[lY]) || YY.some((function(YY) {
              return Kb[lY].includes(YY)
            }))) && (QY = lY)
          })), QY
        }(HY),
        ZY = VY(VY({}, function(YY) {
          var QY = [],
            bY = null;
          return YY.forEach((function(YY) {
            var lY = Pb(IQ.cssPrefix, YY);
            lY ? bY = lY : YY && QY.push(YY)
          })), {
            iconName: bY,
            rest: QY
          }
        }(vY)), {}, {
          prefix: gb(BY, {
            family: pY
          })
        });
      return VY(VY(VY({}, ZY), function(YY) {
        var QY = YY.values,
          bY = YY.family,
          lY = YY.canonical,
          HY = YY.givenPrefix,
          vY = void 0 === HY ? "" : HY,
          qY = YY.styles,
          BY = void 0 === qY ? {} : qY,
          VY = YY.config,
          yY = void 0 === VY ? {} : VY,
          pY = bY === zY,
          ZY = QY.includes("fa-duotone") || QY.includes("fad"),
          fY = "duotone" === yY.familyDefault,
          CY = "fad" === lY.prefix || "fa-duotone" === lY.prefix;
        !pY && (ZY || fY || CY) && (lY.prefix = "fad");
        (QY.includes("fa-brands") || QY.includes("fab")) && (lY.prefix = "fab");
        if (!lY.prefix && Ob.includes(bY)) {
          if (Object.keys(BY).find((function(YY) {
              return Wb.includes(YY)
            })) || yY.autoFetchSvg) {
            var oY = kY.get(bY).defaultShortPrefixId;
            lY.prefix = oY, lY.iconName = hb(lY.prefix, lY.iconName) || lY.iconName
          }
        }
        "fa" !== lY.prefix && "fa" !== vY || (lY.prefix = db() || "fas");
        return lY
      }({
        values: YY,
        family: pY,
        styles: ob,
        config: IQ,
        canonical: ZY,
        givenPrefix: lY
      })), function(YY, QY, bY) {
        var lY = bY.prefix,
          HY = bY.iconName;
        if (YY || !lY || !HY) return {
          prefix: lY,
          iconName: HY
        };
        var vY = "fa" === QY ? wb(HY) : {},
          qY = hb(lY, HY);
        HY = vY.iconName || qY || HY, "far" !== (lY = vY.prefix || lY) || ob.far || !ob.fas || IQ.autoFetchSvg || (lY = "fas");
        return {
          prefix: lY,
          iconName: HY
        }
      }(bY, lY, ZY))
    }
    var Ob = JY.filter((function(YY) {
        return YY !== gY || YY !== zY
      })),
      Wb = Object.keys(yQ).filter((function(YY) {
        return YY !== gY
      })).map((function(YY) {
        return Object.keys(yQ[YY])
      })).flat();
    var tb = function() {
        return function(YY, QY, bY) {
          return QY && HY(YY.prototype, QY), bY && HY(YY, bY), Object.defineProperty(YY, "prototype", {
            writable: !1
          }), YY
        }((function YY() {
          ! function(YY, QY) {
            if (!(YY instanceof QY)) throw new TypeError("Cannot call a class as a function")
          }(this, YY), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var YY = this, QY = arguments.length, bY = new Array(QY), lY = 0; lY < QY; lY++) bY[lY] = arguments[lY];
            var HY = bY.reduce(this._pullDefinitions, {});
            Object.keys(HY).forEach((function(QY) {
              YY.definitions[QY] = VY(VY({}, YY.definitions[QY] || {}), HY[QY]), Cb(QY, HY[QY]);
              var bY = dQ[gY][QY];
              bY && Cb(bY, HY[QY]), jb()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(YY, QY) {
            var bY = QY.prefix && QY.iconName && QY.icon ? {
              0: QY
            } : QY;
            return Object.keys(bY).map((function(QY) {
              var lY = bY[QY],
                HY = lY.prefix,
                vY = lY.iconName,
                qY = lY.icon,
                BY = qY[2];
              YY[HY] || (YY[HY] = {}), BY.length > 0 && BY.forEach((function(QY) {
                "string" === typeof QY && (YY[HY][QY] = qY)
              })), YY[HY][vY] = qY
            })), YY
          }
        }])
      }(),
      Eb = [],
      Ub = {},
      Nb = {},
      Ib = Object.keys(Nb);

    function sb(YY, QY) {
      for (var bY = arguments.length, lY = new Array(bY > 2 ? bY - 2 : 0), HY = 2; HY < bY; HY++) lY[HY - 2] = arguments[HY];
      return (Ub[YY] || []).forEach((function(YY) {
        QY = YY.apply(null, [QY].concat(lY))
      })), QY
    }

    function nb(YY) {
      for (var QY = arguments.length, bY = new Array(QY > 1 ? QY - 1 : 0), lY = 1; lY < QY; lY++) bY[lY - 1] = arguments[lY];
      (Ub[YY] || []).forEach((function(YY) {
        YY.apply(null, bY)
      }))
    }

    function Mb() {
      var YY = arguments[0],
        QY = Array.prototype.slice.call(arguments, 1);
      return Nb[YY] ? Nb[YY].apply(null, QY) : void 0
    }

    function ab(YY) {
      "fa" === YY.prefix && (YY.prefix = "fas");
      var QY = YY.iconName,
        bY = YY.prefix || db();
      if (QY) return QY = hb(bY, QY) || QY, yb(Xb.definitions, bY, QY) || yb(Hb.styles, bY, QY)
    }
    var Xb = new tb,
      Tb = {
        i2svg: function() {
          var YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return cY ? (nb("beforeI2svg", YY), Mb("pseudoElements2svg", YY), Mb("i2svg", YY)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var YY, QY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            bY = QY.autoReplaceSvgRoot;
          !1 === IQ.autoReplaceSvg && (IQ.autoReplaceSvg = !0), IQ.observeMutations = !0, YY = function() {
            Sb({
              autoReplaceSvgRoot: bY
            }), nb("watch", QY)
          }, cY && (Bb ? setTimeout(YY, 0) : vb.push(YY))
        }
      },
      Rb = {
        noAuto: function() {
          IQ.autoReplaceSvg = !1, IQ.observeMutations = !1, nb("noAuto")
        },
        config: IQ,
        dom: Tb,
        parse: {
          icon: function(YY) {
            if (null === YY) return null;
            if ("object" === fY(YY) && YY.prefix && YY.iconName) return {
              prefix: YY.prefix,
              iconName: hb(YY.prefix, YY.iconName) || YY.iconName
            };
            if (Array.isArray(YY) && 2 === YY.length) {
              var QY = 0 === YY[1].indexOf("fa-") ? YY[1].slice(3) : YY[1],
                bY = gb(YY[0]);
              return {
                prefix: bY,
                iconName: hb(bY, QY) || QY
              }
            }
            if ("string" === typeof YY && (YY.indexOf("".concat(IQ.cssPrefix, "-")) > -1 || YY.match(zQ))) {
              var lY = ub(YY.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: lY.prefix || db(),
                iconName: hb(lY.prefix, lY.iconName) || lY.iconName
              }
            }
            if ("string" === typeof YY) {
              var HY = db();
              return {
                prefix: HY,
                iconName: hb(HY, YY) || YY
              }
            }
          }
        },
        library: Xb,
        findIconDefinition: ab,
        toHtml: Vb
      },
      Sb = function() {
        var YY = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          QY = void 0 === YY ? PY : YY;
        (Object.keys(Hb.styles).length > 0 || IQ.autoFetchSvg) && cY && IQ.autoReplaceSvg && Rb.dom.i2svg({
          node: QY
        })
      };

    function Jb(YY, QY) {
      return Object.defineProperty(YY, "abstract", {
        get: QY
      }), Object.defineProperty(YY, "html", {
        get: function() {
          return YY.abstract.map((function(YY) {
            return Vb(YY)
          }))
        }
      }), Object.defineProperty(YY, "node", {
        get: function() {
          if (cY) {
            var QY = PY.createElement("div");
            return QY.innerHTML = YY.html, QY.children
          }
        }
      }), YY
    }

    function kb(YY) {
      var QY = YY.icons,
        bY = QY.main,
        lY = QY.mask,
        HY = YY.prefix,
        vY = YY.iconName,
        qY = YY.transform,
        BY = YY.symbol,
        yY = YY.maskId,
        pY = YY.extra,
        ZY = YY.watchable,
        fY = void 0 !== ZY && ZY,
        CY = lY.found ? lY : bY,
        oY = CY.width,
        FY = CY.height,
        xY = [IQ.replacementClass, vY ? "".concat(IQ.cssPrefix, "-").concat(vY) : ""].filter((function(YY) {
          return -1 === pY.classes.indexOf(YY)
        })).filter((function(YY) {
          return "" !== YY || !!YY
        })).concat(pY.classes).join(" "),
        KY = {
          children: [],
          attributes: VY(VY({}, pY.attributes), {}, {
            "data-prefix": HY,
            "data-icon": vY,
            class: xY,
            role: pY.attributes.role || "img",
            viewBox: "0 0 ".concat(oY, " ").concat(FY)
          })
        };
      (function(YY) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(QY) {
          return QY in YY
        }))
      })(pY.attributes) || pY.attributes["aria-hidden"] || (KY.attributes["aria-hidden"] = "true"), fY && (KY.attributes[xQ] = "");
      var eY = VY(VY({}, KY), {}, {
          prefix: HY,
          iconName: vY,
          main: bY,
          mask: lY,
          maskId: yY,
          transform: qY,
          symbol: BY,
          styles: VY({}, pY.styles)
        }),
        DY = lY.found && bY.found ? Mb("generateAbstractMask", eY) || {
          children: [],
          attributes: {}
        } : Mb("generateAbstractIcon", eY) || {
          children: [],
          attributes: {}
        },
        GY = DY.children,
        AY = DY.attributes;
      return eY.children = GY, eY.attributes = AY, BY ? function(YY) {
        var QY = YY.prefix,
          bY = YY.iconName,
          lY = YY.children,
          HY = YY.attributes,
          vY = YY.symbol,
          qY = !0 === vY ? "".concat(QY, "-").concat(IQ.cssPrefix, "-").concat(bY) : vY;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: VY(VY({}, HY), {}, {
              id: qY
            }),
            children: lY
          }]
        }]
      }(eY) : function(YY) {
        var QY = YY.children,
          bY = YY.main,
          lY = YY.mask,
          HY = YY.attributes,
          vY = YY.styles,
          qY = YY.transform;
        if (JQ(qY) && bY.found && !lY.found) {
          var BY = {
            x: bY.width / bY.height / 2,
            y: .5
          };
          HY.style = SQ(VY(VY({}, vY), {}, {
            "transform-origin": "".concat(BY.x + qY.x / 16, "em ").concat(BY.y + qY.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: HY,
          children: QY
        }]
      }(eY)
    }

    function Yl(YY) {
      var QY = YY.content,
        bY = YY.width,
        lY = YY.height,
        HY = YY.transform,
        vY = YY.extra,
        qY = YY.watchable,
        BY = void 0 !== qY && qY,
        yY = VY(VY({}, vY.attributes), {}, {
          class: vY.classes.join(" ")
        });
      BY && (yY[xQ] = "");
      var pY = VY({}, vY.styles);
      JQ(HY) && (pY.transform = function(YY) {
        var QY = YY.transform,
          bY = YY.width,
          lY = void 0 === bY ? 16 : bY,
          HY = YY.height,
          vY = void 0 === HY ? 16 : HY,
          qY = YY.startCentered,
          BY = void 0 !== qY && qY,
          VY = "";
        return VY += BY && hY ? "translate(".concat(QY.x / nQ - lY / 2, "em, ").concat(QY.y / nQ - vY / 2, "em) ") : BY ? "translate(calc(-50% + ".concat(QY.x / nQ, "em), calc(-50% + ").concat(QY.y / nQ, "em)) ") : "translate(".concat(QY.x / nQ, "em, ").concat(QY.y / nQ, "em) "), VY += "scale(".concat(QY.size / nQ * (QY.flipX ? -1 : 1), ", ").concat(QY.size / nQ * (QY.flipY ? -1 : 1), ") "), VY + "rotate(".concat(QY.rotate, "deg) ")
      }({
        transform: HY,
        startCentered: !0,
        width: bY,
        height: lY
      }), pY["-webkit-transform"] = pY.transform);
      var ZY = SQ(pY);
      ZY.length > 0 && (yY.style = ZY);
      var fY = [];
      return fY.push({
        tag: "span",
        attributes: yY,
        children: [QY]
      }), fY
    }
    var Ql = Hb.styles;

    function bl(YY) {
      var QY = YY[0],
        bY = YY[1],
        lY = yY(YY.slice(4), 1)[0];
      return {
        found: !0,
        width: QY,
        height: bY,
        icon: Array.isArray(lY) ? {
          tag: "g",
          attributes: {
            class: "".concat(IQ.cssPrefix, "-").concat(WQ.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(IQ.cssPrefix, "-").concat(WQ.SECONDARY),
              fill: "currentColor",
              d: lY[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(IQ.cssPrefix, "-").concat(WQ.PRIMARY),
              fill: "currentColor",
              d: lY[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: lY
          }
        }
      }
    }
    var ll = {
      found: !1,
      width: 512,
      height: 512
    };

    function Hl(YY, QY) {
      var bY = QY;
      return "fa" === QY && null !== IQ.styleDefault && (QY = db()), new Promise((function(lY, HY) {
        if ("fa" === bY) {
          var vY = wb(YY) || {};
          YY = vY.iconName || YY, QY = vY.prefix || QY
        }
        if (YY && QY && Ql[QY] && Ql[QY][YY]) return lY(bl(Ql[QY][YY]));
        ! function(YY, QY) {
          mQ || IQ.showMissingIcons || !YY || console.error('Icon with name "'.concat(YY, '" and prefix "').concat(QY, '" is missing.'))
        }(YY, QY), lY(VY(VY({}, ll), {}, {
          icon: IQ.showMissingIcons && YY && Mb("missingIconAbstract") || {}
        }))
      }))
    }
    var vl = function() {},
      ql = IQ.measurePerformance && jY && jY.mark && jY.measure ? jY : {
        mark: vl,
        measure: vl
      },
      Bl = 'FA "7.2.0"',
      Vl = function(YY) {
        ql.mark("".concat(Bl, " ").concat(YY, " ends")), ql.measure("".concat(Bl, " ").concat(YY), "".concat(Bl, " ").concat(YY, " begins"), "".concat(Bl, " ").concat(YY, " ends"))
      },
      yl = function(YY) {
        return ql.mark("".concat(Bl, " ").concat(YY, " begins")),
          function() {
            return Vl(YY)
          }
      },
      pl = function() {};

    function Zl(YY) {
      return "string" === typeof(YY.getAttribute ? YY.getAttribute(xQ) : null)
    }

    function fl(YY) {
      return PY.createElementNS("http://www.w3.org/2000/svg", YY)
    }

    function Cl(YY) {
      return PY.createElement(YY)
    }

    function ol(YY) {
      var QY = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        bY = void 0 === QY ? "svg" === YY.tag ? fl : Cl : QY;
      if ("string" === typeof YY) return PY.createTextNode(YY);
      var lY = bY(YY.tag);
      return Object.keys(YY.attributes || []).forEach((function(QY) {
        lY.setAttribute(QY, YY.attributes[QY])
      })), (YY.children || []).forEach((function(YY) {
        lY.appendChild(ol(YY, {
          ceFn: bY
        }))
      })), lY
    }
    var Fl = {
      replace: function(YY) {
        var QY = YY[0];
        if (QY.parentNode)
          if (YY[1].forEach((function(YY) {
              QY.parentNode.insertBefore(ol(YY), QY)
            })), null === QY.getAttribute(xQ) && IQ.keepOriginalSource) {
            var bY = PY.createComment(function(YY) {
              var QY = " ".concat(YY.outerHTML, " ");
              return "".concat(QY, "Font Awesome fontawesome.com ")
            }(QY));
            QY.parentNode.replaceChild(bY, QY)
          } else QY.remove()
      },
      nest: function(YY) {
        var QY = YY[0],
          bY = YY[1];
        if (~TQ(QY).indexOf(IQ.replacementClass)) return Fl.replace(YY);
        var lY = new RegExp("".concat(IQ.cssPrefix, "-.*"));
        if (delete bY[0].attributes.id, bY[0].attributes.class) {
          var HY = bY[0].attributes.class.split(" ").reduce((function(YY, QY) {
            return QY === IQ.replacementClass || QY.match(lY) ? YY.toSvg.push(QY) : YY.toNode.push(QY), YY
          }), {
            toNode: [],
            toSvg: []
          });
          bY[0].attributes.class = HY.toSvg.join(" "), 0 === HY.toNode.length ? QY.removeAttribute("class") : QY.setAttribute("class", HY.toNode.join(" "))
        }
        var vY = bY.map((function(YY) {
          return Vb(YY)
        })).join("\n");
        QY.setAttribute(xQ, ""), QY.innerHTML = vY
      }
    };

    function xl(YY) {
      YY()
    }

    function Kl(YY, QY) {
      var bY = "function" === typeof QY ? QY : pl;
      if (0 === YY.length) bY();
      else {
        var lY = xl;
        "async" === IQ.mutateApproach && (lY = mY.requestAnimationFrame || xl), lY((function() {
          var QY = !0 === IQ.autoReplaceSvg ? Fl.replace : Fl[IQ.autoReplaceSvg] || Fl.replace,
            lY = yl("mutate");
          YY.map(QY), lY(), bY()
        }))
      }
    }
    var el = !1;

    function Dl() {
      el = !0
    }

    function Gl() {
      el = !1
    }
    var Al = null;

    function Ll(YY) {
      if (rY && IQ.observeMutations) {
        var QY = YY.treeCallback,
          bY = void 0 === QY ? pl : QY,
          lY = YY.nodeCallback,
          HY = void 0 === lY ? pl : lY,
          vY = YY.pseudoElementsCallback,
          qY = void 0 === vY ? pl : vY,
          BY = YY.observeMutationsRoot,
          VY = void 0 === BY ? PY : BY;
        Al = new rY((function(YY) {
          if (!el) {
            var QY = db();
            XQ(YY).forEach((function(YY) {
              if ("childList" === YY.type && YY.addedNodes.length > 0 && !Zl(YY.addedNodes[0]) && (IQ.searchPseudoElements && qY(YY.target), bY(YY.target)), "attributes" === YY.type && YY.target.parentNode && IQ.searchPseudoElements && qY([YY.target], !0), "attributes" === YY.type && Zl(YY.target) && ~OQ.indexOf(YY.attributeName))
                if ("class" === YY.attributeName && function(YY) {
                    var QY = YY.getAttribute ? YY.getAttribute(eQ) : null,
                      bY = YY.getAttribute ? YY.getAttribute(DQ) : null;
                    return QY && bY
                  }(YY.target)) {
                  var lY = ub(TQ(YY.target)),
                    vY = lY.prefix,
                    BY = lY.iconName;
                  YY.target.setAttribute(eQ, vY || QY), BY && YY.target.setAttribute(DQ, BY)
                } else(VY = YY.target) && VY.classList && VY.classList.contains && VY.classList.contains(IQ.replacementClass) && HY(YY.target);
              var VY
            }))
          }
        })), cY && Al.observe(VY, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function ml(YY) {
      var QY, bY, lY = YY.getAttribute("data-prefix"),
        HY = YY.getAttribute("data-icon"),
        vY = void 0 !== YY.innerText ? YY.innerText.trim() : "",
        qY = ub(TQ(YY));
      return qY.prefix || (qY.prefix = db()), lY && HY && (qY.prefix = lY, qY.iconName = HY), qY.iconName && qY.prefix || (qY.prefix && vY.length > 0 && (qY.iconName = (QY = qY.prefix, bY = YY.innerText, (Gb[QY] || {})[bY] || cb(qY.prefix, Zb(YY.innerText)))), !qY.iconName && IQ.autoFetchSvg && YY.firstChild && YY.firstChild.nodeType === Node.TEXT_NODE && (qY.iconName = YY.firstChild.data)), qY
    }

    function Pl(YY) {
      var QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        bY = ml(YY),
        lY = bY.iconName,
        HY = bY.prefix,
        vY = bY.rest,
        qY = function(YY) {
          return XQ(YY.attributes).reduce((function(YY, QY) {
            return "class" !== YY.name && "style" !== YY.name && (YY[QY.name] = QY.value), YY
          }), {})
        }(YY),
        BY = sb("parseNodeAttributes", {}, YY),
        yY = QY.styleParser ? function(YY) {
          var QY = YY.getAttribute("style"),
            bY = [];
          return QY && (bY = QY.split(";").reduce((function(YY, QY) {
            var bY = QY.split(":"),
              lY = bY[0],
              HY = bY.slice(1);
            return lY && HY.length > 0 && (YY[lY] = HY.join(":").trim()), YY
          }), {})), bY
        }(YY) : [];
      return VY({
        iconName: lY,
        prefix: HY,
        transform: MQ,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: vY,
          styles: yY,
          attributes: qY
        }
      }, BY)
    }
    var rl = Hb.styles;

    function jl(YY) {
      var QY = "nest" === IQ.autoReplaceSvg ? Pl(YY, {
        styleParser: !1
      }) : Pl(YY);
      return ~QY.extra.classes.indexOf(iQ) ? Mb("generateLayersText", YY, QY) : Mb("generateSvgReplacementMutation", YY, QY)
    }

    function cl(YY) {
      var QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!cY) return Promise.resolve();
      var bY = PY.documentElement.classList,
        lY = function(YY) {
          return bY.add("".concat(GQ, "-").concat(YY))
        },
        HY = function(YY) {
          return bY.remove("".concat(GQ, "-").concat(YY))
        },
        vY = IQ.autoFetchSvg ? [].concat(pY(YQ), pY(pQ)) : dY.concat(Object.keys(rl));
      vY.includes("fa") || vY.push("fa");
      var qY = [".".concat(iQ, ":not([").concat(xQ, "])")].concat(vY.map((function(YY) {
        return ".".concat(YY, ":not([").concat(xQ, "])")
      }))).join(", ");
      if (0 === qY.length) return Promise.resolve();
      var BY = [];
      try {
        BY = XQ(YY.querySelectorAll(qY))
      } catch (ZY) {}
      if (!(BY.length > 0)) return Promise.resolve();
      lY("pending"), HY("complete");
      var VY = yl("onTree"),
        yY = BY.reduce((function(YY, QY) {
          try {
            var bY = jl(QY);
            bY && YY.push(bY)
          } catch (ZY) {
            mQ || "MissingIcon" === ZY.name && console.error(ZY)
          }
          return YY
        }), []);
      return new Promise((function(YY, bY) {
        Promise.all(yY).then((function(bY) {
          Kl(bY, (function() {
            lY("active"), lY("complete"), HY("pending"), "function" === typeof QY && QY(), VY(), YY()
          }))
        })).catch((function(YY) {
          VY(), bY(YY)
        }))
      }))
    }

    function hl(YY) {
      var QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      jl(YY).then((function(YY) {
        YY && Kl([YY], QY)
      }))
    }
    var wl = function(YY) {
        var QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          bY = QY.transform,
          lY = void 0 === bY ? MQ : bY,
          HY = QY.symbol,
          vY = void 0 !== HY && HY,
          qY = QY.mask,
          BY = void 0 === qY ? null : qY,
          yY = QY.maskId,
          pY = void 0 === yY ? null : yY,
          ZY = QY.classes,
          fY = void 0 === ZY ? [] : ZY,
          CY = QY.attributes,
          oY = void 0 === CY ? {} : CY,
          FY = QY.styles,
          xY = void 0 === FY ? {} : FY;
        if (YY) {
          var KY = YY.prefix,
            eY = YY.iconName,
            DY = YY.icon;
          return Jb(VY({
            type: "icon"
          }, YY), (function() {
            return nb("beforeDOMElementCreation", {
              iconDefinition: YY,
              params: QY
            }), kb({
              icons: {
                main: bl(DY),
                mask: BY ? bl(BY.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: KY,
              iconName: eY,
              transform: VY(VY({}, MQ), lY),
              symbol: vY,
              maskId: pY,
              extra: {
                attributes: oY,
                styles: xY,
                classes: fY
              }
            })
          }))
        }
      },
      dl = {
        mixout: function() {
          return {
            icon: (YY = wl, function(QY) {
              var bY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                lY = (QY || {}).icon ? QY : ab(QY || {}),
                HY = bY.mask;
              return HY && (HY = (HY || {}).icon ? HY : ab(HY || {})), YY(lY, VY(VY({}, bY), {}, {
                mask: HY
              }))
            })
          };
          var YY
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(YY) {
              return YY.treeCallback = cl, YY.nodeCallback = hl, YY
            }
          }
        },
        provides: function(YY) {
          YY.i2svg = function(YY) {
            var QY = YY.node,
              bY = void 0 === QY ? PY : QY,
              lY = YY.callback;
            return cl(bY, void 0 === lY ? function() {} : lY)
          }, YY.generateSvgReplacementMutation = function(YY, QY) {
            var bY = QY.iconName,
              lY = QY.prefix,
              HY = QY.transform,
              vY = QY.symbol,
              qY = QY.mask,
              BY = QY.maskId,
              VY = QY.extra;
            return new Promise((function(QY, pY) {
              Promise.all([Hl(bY, lY), qY.iconName ? Hl(qY.iconName, qY.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(qY) {
                var pY = yY(qY, 2),
                  ZY = pY[0],
                  fY = pY[1];
                QY([YY, kb({
                  icons: {
                    main: ZY,
                    mask: fY
                  },
                  prefix: lY,
                  iconName: bY,
                  transform: HY,
                  symbol: vY,
                  maskId: BY,
                  extra: VY,
                  watchable: !0
                })])
              })).catch(pY)
            }))
          }, YY.generateAbstractIcon = function(YY) {
            var QY, bY = YY.children,
              lY = YY.attributes,
              HY = YY.main,
              vY = YY.transform,
              qY = SQ(YY.styles);
            return qY.length > 0 && (lY.style = qY), JQ(vY) && (QY = Mb("generateAbstractTransformGrouping", {
              main: HY,
              transform: vY,
              containerWidth: HY.width,
              iconWidth: HY.width
            })), bY.push(QY || HY.icon), {
              children: bY,
              attributes: lY
            }
          }
        }
      },
      gl = {
        mixout: function() {
          return {
            layer: function(YY) {
              var QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                bY = QY.classes,
                lY = void 0 === bY ? [] : bY;
              return Jb({
                type: "layer"
              }, (function() {
                nb("beforeDOMElementCreation", {
                  assembler: YY,
                  params: QY
                });
                var bY = [];
                return YY((function(YY) {
                  Array.isArray(YY) ? YY.map((function(YY) {
                    bY = bY.concat(YY.abstract)
                  })) : bY = bY.concat(YY.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(IQ.cssPrefix, "-layers")].concat(pY(lY)).join(" ")
                  },
                  children: bY
                }]
              }))
            }
          }
        }
      },
      zl = {
        mixout: function() {
          return {
            counter: function(YY) {
              var QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                bY = QY.title,
                lY = void 0 === bY ? null : bY,
                HY = QY.classes,
                vY = void 0 === HY ? [] : HY,
                qY = QY.attributes,
                BY = void 0 === qY ? {} : qY,
                yY = QY.styles,
                ZY = void 0 === yY ? {} : yY;
              return Jb({
                type: "counter",
                content: YY
              }, (function() {
                return nb("beforeDOMElementCreation", {
                    content: YY,
                    params: QY
                  }),
                  function(YY) {
                    var QY = YY.content,
                      bY = YY.extra,
                      lY = VY(VY({}, bY.attributes), {}, {
                        class: bY.classes.join(" ")
                      }),
                      HY = SQ(bY.styles);
                    HY.length > 0 && (lY.style = HY);
                    var vY = [];
                    return vY.push({
                      tag: "span",
                      attributes: lY,
                      children: [QY]
                    }), vY
                  }({
                    content: YY.toString(),
                    title: lY,
                    extra: {
                      attributes: BY,
                      styles: ZY,
                      classes: ["".concat(IQ.cssPrefix, "-layers-counter")].concat(pY(vY))
                    }
                  })
              }))
            }
          }
        }
      },
      il = {
        mixout: function() {
          return {
            text: function(YY) {
              var QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                bY = QY.transform,
                lY = void 0 === bY ? MQ : bY,
                HY = QY.classes,
                vY = void 0 === HY ? [] : HY,
                qY = QY.attributes,
                BY = void 0 === qY ? {} : qY,
                yY = QY.styles,
                ZY = void 0 === yY ? {} : yY;
              return Jb({
                type: "text",
                content: YY
              }, (function() {
                return nb("beforeDOMElementCreation", {
                  content: YY,
                  params: QY
                }), Yl({
                  content: YY,
                  transform: VY(VY({}, MQ), lY),
                  extra: {
                    attributes: BY,
                    styles: ZY,
                    classes: ["".concat(IQ.cssPrefix, "-layers-text")].concat(pY(vY))
                  }
                })
              }))
            }
          }
        },
        provides: function(YY) {
          YY.generateLayersText = function(YY, QY) {
            var bY = QY.transform,
              lY = QY.extra,
              HY = null,
              vY = null;
            if (hY) {
              var qY = parseInt(getComputedStyle(YY).fontSize, 10),
                BY = YY.getBoundingClientRect();
              HY = BY.width / qY, vY = BY.height / qY
            }
            return Promise.resolve([YY, Yl({
              content: YY.innerHTML,
              width: HY,
              height: vY,
              transform: bY,
              extra: lY,
              watchable: !0
            })])
          }
        }
      },
      ul = new RegExp('"', "ug"),
      Ol = [1105920, 1112319],
      Wl = VY(VY(VY(VY({}, {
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
      tl = Object.keys(Wl).reduce((function(YY, QY) {
        return YY[QY.toLowerCase()] = Wl[QY], YY
      }), {}),
      El = Object.keys(tl).reduce((function(YY, QY) {
        var bY = tl[QY];
        return YY[QY] = bY[900] || pY(Object.entries(bY))[0][1], YY
      }), {});

    function Ul(YY, QY) {
      var bY = "".concat("data-fa-pseudo-element-pending").concat(QY.replace(":", "-"));
      return new Promise((function(lY, HY) {
        if (null !== YY.getAttribute(bY)) return lY();
        var vY = XQ(YY.children).filter((function(YY) {
            return YY.getAttribute(KQ) === QY
          }))[0],
          qY = mY.getComputedStyle(YY, QY),
          BY = qY.getPropertyValue("font-family"),
          yY = BY.match(uQ),
          ZY = qY.getPropertyValue("font-weight"),
          fY = qY.getPropertyValue("content");
        if (vY && !yY) return YY.removeChild(vY), lY();
        if (yY && "none" !== fY && "" !== fY) {
          var CY = qY.getPropertyValue("content"),
            oY = function(YY, QY) {
              var bY = YY.replace(/^['"]|['"]$/g, "").toLowerCase(),
                lY = parseInt(QY),
                HY = isNaN(lY) ? "normal" : lY;
              return (tl[bY] || {})[HY] || El[bY]
            }(BY, ZY),
            FY = function(YY) {
              return Zb(pY(YY.replace(ul, ""))[0] || "")
            }(CY),
            xY = yY[0].startsWith("FontAwesome"),
            KY = function(YY) {
              var QY = YY.getPropertyValue("font-feature-settings").includes("ss01"),
                bY = YY.getPropertyValue("content").replace(ul, ""),
                lY = bY.codePointAt(0),
                HY = lY >= Ol[0] && lY <= Ol[1],
                vY = 2 === bY.length && bY[0] === bY[1];
              return HY || vY || QY
            }(qY),
            eY = cb(oY, FY),
            DY = eY;
          if (xY) {
            var GY = function(YY) {
              var QY = Lb[YY],
                bY = cb("fas", YY);
              return QY || (bY ? {
                prefix: "fas",
                iconName: bY
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(FY);
            GY.iconName && GY.prefix && (eY = GY.iconName, oY = GY.prefix)
          }
          if (!eY || KY || vY && vY.getAttribute(eQ) === oY && vY.getAttribute(DQ) === DY) lY();
          else {
            YY.setAttribute(bY, DY), vY && YY.removeChild(vY);
            var AY = {
                iconName: null,
                prefix: null,
                transform: MQ,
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
              LY = AY.extra;
            LY.attributes[KQ] = QY, Hl(eY, oY).then((function(HY) {
              var vY = kb(VY(VY({}, AY), {}, {
                  icons: {
                    main: HY,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: oY,
                  iconName: DY,
                  extra: LY,
                  watchable: !0
                })),
                qY = PY.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === QY ? YY.insertBefore(qY, YY.firstChild) : YY.appendChild(qY), qY.outerHTML = vY.map((function(YY) {
                return Vb(YY)
              })).join("\n"), YY.removeAttribute(bY), lY()
            })).catch(HY)
          }
        } else lY()
      }))
    }

    function Nl(YY) {
      return Promise.all([Ul(YY, "::before"), Ul(YY, "::after")])
    }

    function Il(YY) {
      return YY.parentNode !== document.head && !~AQ.indexOf(YY.tagName.toUpperCase()) && !YY.getAttribute(KQ) && (!YY.parentNode || "svg" !== YY.parentNode.tagName)
    }
    var sl = function(YY) {
        return !!YY && LQ.some((function(QY) {
          return YY.includes(QY)
        }))
      },
      nl = function(YY) {
        if (!YY) return [];
        var QY = new Set,
          bY = YY.split(/,(?![^()]*\))/).map((function(YY) {
            return YY.trim()
          }));
        bY = bY.flatMap((function(YY) {
          return YY.includes("(") ? YY : YY.split(",").map((function(YY) {
            return YY.trim()
          }))
        }));
        var lY, HY = vY(bY);
        try {
          for (HY.s(); !(lY = HY.n()).done;) {
            var qY = lY.value;
            if (sl(qY)) {
              var BY = LQ.reduce((function(YY, QY) {
                return YY.replace(QY, "")
              }), qY);
              "" !== BY && "*" !== BY && QY.add(BY)
            }
          }
        } catch (VY) {
          HY.e(VY)
        } finally {
          HY.f()
        }
        return QY
      };

    function Ml(YY) {
      if (cY) {
        var QY;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) QY = YY;
        else if (IQ.searchPseudoElementsFullScan) QY = YY.querySelectorAll("*");
        else {
          var bY, lY = new Set,
            HY = vY(document.styleSheets);
          try {
            for (HY.s(); !(bY = HY.n()).done;) {
              var qY = bY.value;
              try {
                var BY, VY = vY(qY.cssRules);
                try {
                  for (VY.s(); !(BY = VY.n()).done;) {
                    var yY, pY = BY.value,
                      ZY = vY(nl(pY.selectorText));
                    try {
                      for (ZY.s(); !(yY = ZY.n()).done;) {
                        var fY = yY.value;
                        lY.add(fY)
                      }
                    } catch (oY) {
                      ZY.e(oY)
                    } finally {
                      ZY.f()
                    }
                  }
                } catch (oY) {
                  VY.e(oY)
                } finally {
                  VY.f()
                }
              } catch (FY) {
                IQ.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(qY.href, " (").concat(FY.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (oY) {
            HY.e(oY)
          } finally {
            HY.f()
          }
          if (!lY.size) return;
          var CY = Array.from(lY).join(", ");
          try {
            QY = YY.querySelectorAll(CY)
          } catch (xY) {}
        }
        return new Promise((function(YY, bY) {
          var lY = XQ(QY).filter(Il).map(Nl),
            HY = yl("searchPseudoElements");
          Dl(), Promise.all(lY).then((function() {
            HY(), Gl(), YY()
          })).catch((function() {
            HY(), Gl(), bY()
          }))
        }))
      }
    }
    var al = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(YY) {
              return YY.pseudoElementsCallback = Ml, YY
            }
          }
        },
        provides: function(YY) {
          YY.pseudoElements2svg = function(YY) {
            var QY = YY.node,
              bY = void 0 === QY ? PY : QY;
            IQ.searchPseudoElements && Ml(bY)
          }
        }
      },
      Xl = !1,
      Tl = function(YY) {
        return YY.toLowerCase().split(" ").reduce((function(YY, QY) {
          var bY = QY.toLowerCase().split("-"),
            lY = bY[0],
            HY = bY.slice(1).join("-");
          if (lY && "h" === HY) return YY.flipX = !0, YY;
          if (lY && "v" === HY) return YY.flipY = !0, YY;
          if (HY = parseFloat(HY), isNaN(HY)) return YY;
          switch (lY) {
            case "grow":
              YY.size = YY.size + HY;
              break;
            case "shrink":
              YY.size = YY.size - HY;
              break;
            case "left":
              YY.x = YY.x - HY;
              break;
            case "right":
              YY.x = YY.x + HY;
              break;
            case "up":
              YY.y = YY.y - HY;
              break;
            case "down":
              YY.y = YY.y + HY;
              break;
            case "rotate":
              YY.rotate = YY.rotate + HY
          }
          return YY
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      Rl = {
        mixout: function() {
          return {
            parse: {
              transform: function(YY) {
                return Tl(YY)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(YY, QY) {
              var bY = QY.getAttribute("data-fa-transform");
              return bY && (YY.transform = Tl(bY)), YY
            }
          }
        },
        provides: function(YY) {
          YY.generateAbstractTransformGrouping = function(YY) {
            var QY = YY.main,
              bY = YY.transform,
              lY = YY.containerWidth,
              HY = YY.iconWidth,
              vY = {
                transform: "translate(".concat(lY / 2, " 256)")
              },
              qY = "translate(".concat(32 * bY.x, ", ").concat(32 * bY.y, ") "),
              BY = "scale(".concat(bY.size / 16 * (bY.flipX ? -1 : 1), ", ").concat(bY.size / 16 * (bY.flipY ? -1 : 1), ") "),
              yY = "rotate(".concat(bY.rotate, " 0 0)"),
              pY = {
                outer: vY,
                inner: {
                  transform: "".concat(qY, " ").concat(BY, " ").concat(yY)
                },
                path: {
                  transform: "translate(".concat(HY / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: VY({}, pY.outer),
              children: [{
                tag: "g",
                attributes: VY({}, pY.inner),
                children: [{
                  tag: QY.icon.tag,
                  children: QY.icon.children,
                  attributes: VY(VY({}, QY.icon.attributes), pY.path)
                }]
              }]
            }
          }
        }
      },
      Sl = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function Jl(YY) {
      var QY = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return YY.attributes && (YY.attributes.fill || QY) && (YY.attributes.fill = "black"), YY
    }
    var kl = {
        hooks: function() {
          return {
            parseNodeAttributes: function(YY, QY) {
              var bY = QY.getAttribute("data-fa-mask"),
                lY = bY ? ub(bY.split(" ").map((function(YY) {
                  return YY.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return lY.prefix || (lY.prefix = db()), YY.mask = lY, YY.maskId = QY.getAttribute("data-fa-mask-id"), YY
            }
          }
        },
        provides: function(YY) {
          YY.generateAbstractMask = function(YY) {
            var QY, bY = YY.children,
              lY = YY.attributes,
              HY = YY.main,
              vY = YY.mask,
              qY = YY.maskId,
              BY = YY.transform,
              yY = HY.width,
              pY = HY.icon,
              ZY = vY.width,
              fY = vY.icon,
              CY = function(YY) {
                var QY = YY.transform,
                  bY = YY.containerWidth,
                  lY = YY.iconWidth,
                  HY = {
                    transform: "translate(".concat(bY / 2, " 256)")
                  },
                  vY = "translate(".concat(32 * QY.x, ", ").concat(32 * QY.y, ") "),
                  qY = "scale(".concat(QY.size / 16 * (QY.flipX ? -1 : 1), ", ").concat(QY.size / 16 * (QY.flipY ? -1 : 1), ") "),
                  BY = "rotate(".concat(QY.rotate, " 0 0)");
                return {
                  outer: HY,
                  inner: {
                    transform: "".concat(vY, " ").concat(qY, " ").concat(BY)
                  },
                  path: {
                    transform: "translate(".concat(lY / 2 * -1, " -256)")
                  }
                }
              }({
                transform: BY,
                containerWidth: ZY,
                iconWidth: yY
              }),
              oY = {
                tag: "rect",
                attributes: VY(VY({}, Sl), {}, {
                  fill: "white"
                })
              },
              FY = pY.children ? {
                children: pY.children.map(Jl)
              } : {},
              xY = {
                tag: "g",
                attributes: VY({}, CY.inner),
                children: [Jl(VY({
                  tag: pY.tag,
                  attributes: VY(VY({}, pY.attributes), CY.path)
                }, FY))]
              },
              KY = {
                tag: "g",
                attributes: VY({}, CY.outer),
                children: [xY]
              },
              eY = "mask-".concat(qY || aQ()),
              DY = "clip-".concat(qY || aQ()),
              GY = {
                tag: "mask",
                attributes: VY(VY({}, Sl), {}, {
                  id: eY,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [oY, KY]
              },
              AY = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: DY
                  },
                  children: (QY = fY, "g" === QY.tag ? QY.children : [QY])
                }, GY]
              };
            return bY.push(AY, {
              tag: "rect",
              attributes: VY({
                fill: "currentColor",
                "clip-path": "url(#".concat(DY, ")"),
                mask: "url(#".concat(eY, ")")
              }, Sl)
            }), {
              children: bY,
              attributes: lY
            }
          }
        }
      },
      YH = {
        provides: function(YY) {
          var QY = !1;
          mY.matchMedia && (QY = mY.matchMedia("(prefers-reduced-motion: reduce)").matches), YY.missingIconAbstract = function() {
            var YY = [],
              bY = {
                fill: "currentColor"
              },
              lY = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            YY.push({
              tag: "path",
              attributes: VY(VY({}, bY), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var HY = VY(VY({}, lY), {}, {
                attributeName: "opacity"
              }),
              vY = {
                tag: "circle",
                attributes: VY(VY({}, bY), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return QY || vY.children.push({
              tag: "animate",
              attributes: VY(VY({}, lY), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: VY(VY({}, HY), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), YY.push(vY), YY.push({
              tag: "path",
              attributes: VY(VY({}, bY), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: QY ? [] : [{
                tag: "animate",
                attributes: VY(VY({}, HY), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), QY || YY.push({
              tag: "path",
              attributes: VY(VY({}, bY), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: VY(VY({}, HY), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: YY
            }
          }
        }
      };
    ! function(YY, QY) {
      var bY = QY.mixoutsTo;
      Eb = YY, Ub = {}, Object.keys(Nb).forEach((function(YY) {
        -1 === Ib.indexOf(YY) && delete Nb[YY]
      })), Eb.forEach((function(YY) {
        var QY = YY.mixout ? YY.mixout() : {};
        if (Object.keys(QY).forEach((function(YY) {
            "function" === typeof QY[YY] && (bY[YY] = QY[YY]), "object" === fY(QY[YY]) && Object.keys(QY[YY]).forEach((function(lY) {
              bY[YY] || (bY[YY] = {}), bY[YY][lY] = QY[YY][lY]
            }))
          })), YY.hooks) {
          var lY = YY.hooks();
          Object.keys(lY).forEach((function(YY) {
            Ub[YY] || (Ub[YY] = []), Ub[YY].push(lY[YY])
          }))
        }
        YY.provides && YY.provides(Nb)
      }))
    }([bb, dl, gl, zl, il, al, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              Dl(), Xl = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            Ll(sb("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            Al && Al.disconnect()
          },
          watch: function(YY) {
            var QY = YY.observeMutationsRoot;
            Xl ? Gl() : Ll(sb("mutationObserverCallbacks", {
              observeMutationsRoot: QY
            }))
          }
        }
      }
    }, Rl, kl, YH, {
      hooks: function() {
        return {
          parseNodeAttributes: function(YY, QY) {
            var bY = QY.getAttribute("data-fa-symbol"),
              lY = null !== bY && ("" === bY || bY);
            return YY.symbol = lY, YY
          }
        }
      }
    }], {
      mixoutsTo: Rb
    });
    var QH = Rb.noAuto,
      bH = Rb.config,
      lH = Rb.library,
      HH = Rb.dom,
      vH = Rb.parse,
      qH = Rb.findIconDefinition,
      BH = Rb.toHtml,
      VH = Rb.icon,
      yH = Rb.layer,
      pH = Rb.text,
      ZH = Rb.counter
  },
  9630: YY => {
    YY.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);