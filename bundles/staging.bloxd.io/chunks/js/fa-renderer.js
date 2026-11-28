/*! For license information please see 75ii39.fa-renderer.f0c31b45.chunk.js.LICENSE.txt */
export const id = 39;
export const ids = [39];
export const modules = {
  7841: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      FontAwesomeIcon: () => bJ
    });
    var eJ = cJ(7834),
      sJ = cJ(5974),
      nJ = cJ.n(sJ),
      WJ = cJ(45);

    function PJ(JJ, ZJ) {
      (null == ZJ || ZJ > JJ.length) && (ZJ = JJ.length);
      for (var cJ = 0, eJ = Array(ZJ); cJ < ZJ; cJ++) eJ[cJ] = JJ[cJ];
      return eJ
    }

    function xJ(JJ, ZJ, cJ) {
      return (ZJ = function(JJ) {
        var ZJ = function(JJ, ZJ) {
          if ("object" != typeof JJ || !JJ) return JJ;
          var cJ = JJ[Symbol.toPrimitive];
          if (void 0 !== cJ) {
            var eJ = cJ.call(JJ, ZJ || "default");
            if ("object" != typeof eJ) return eJ;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ZJ ? String : Number)(JJ)
        }(JJ, "string");
        return "symbol" == typeof ZJ ? ZJ : ZJ + ""
      }(ZJ)) in JJ ? Object.defineProperty(JJ, ZJ, {
        value: cJ,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : JJ[ZJ] = cJ, JJ
    }

    function FJ(JJ, ZJ) {
      var cJ = Object.keys(JJ);
      if (Object.getOwnPropertySymbols) {
        var eJ = Object.getOwnPropertySymbols(JJ);
        ZJ && (eJ = eJ.filter((function(ZJ) {
          return Object.getOwnPropertyDescriptor(JJ, ZJ).enumerable
        }))), cJ.push.apply(cJ, eJ)
      }
      return cJ
    }

    function iJ(JJ) {
      for (var ZJ = 1; ZJ < arguments.length; ZJ++) {
        var cJ = null != arguments[ZJ] ? arguments[ZJ] : {};
        ZJ % 2 ? FJ(Object(cJ), !0).forEach((function(ZJ) {
          xJ(JJ, ZJ, cJ[ZJ])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(JJ, Object.getOwnPropertyDescriptors(cJ)) : FJ(Object(cJ)).forEach((function(ZJ) {
          Object.defineProperty(JJ, ZJ, Object.getOwnPropertyDescriptor(cJ, ZJ))
        }))
      }
      return JJ
    }

    function hJ(JJ, ZJ) {
      return function(JJ) {
        if (Array.isArray(JJ)) return JJ
      }(JJ) || function(JJ, ZJ) {
        var cJ = null == JJ ? null : "undefined" != typeof Symbol && JJ[Symbol.iterator] || JJ["@@iterator"];
        if (null != cJ) {
          var eJ, sJ, nJ, WJ, PJ = [],
            xJ = !0,
            FJ = !1;
          try {
            if (nJ = (cJ = cJ.call(JJ)).next, 0 === ZJ) {
              if (Object(cJ) !== cJ) return;
              xJ = !1
            } else
              for (; !(xJ = (eJ = nJ.call(cJ)).done) && (PJ.push(eJ.value), PJ.length !== ZJ); xJ = !0);
          } catch (JJ) {
            FJ = !0, sJ = JJ
          } finally {
            try {
              if (!xJ && null != cJ.return && (WJ = cJ.return(), Object(WJ) !== WJ)) return
            } finally {
              if (FJ) throw sJ
            }
          }
          return PJ
        }
      }(JJ, ZJ) || CJ(JJ, ZJ) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function SJ(JJ) {
      return function(JJ) {
        if (Array.isArray(JJ)) return PJ(JJ)
      }(JJ) || function(JJ) {
        if ("undefined" != typeof Symbol && null != JJ[Symbol.iterator] || null != JJ["@@iterator"]) return Array.from(JJ)
      }(JJ) || CJ(JJ) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function RJ(JJ) {
      return RJ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(JJ) {
        return typeof JJ
      } : function(JJ) {
        return JJ && "function" == typeof Symbol && JJ.constructor === Symbol && JJ !== Symbol.prototype ? "symbol" : typeof JJ
      }, RJ(JJ)
    }

    function CJ(JJ, ZJ) {
      if (JJ) {
        if ("string" == typeof JJ) return PJ(JJ, ZJ);
        var cJ = {}.toString.call(JJ).slice(8, -1);
        return "Object" === cJ && JJ.constructor && (cJ = JJ.constructor.name), "Map" === cJ || "Set" === cJ ? Array.from(JJ) : "Arguments" === cJ || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(cJ) ? PJ(JJ, ZJ) : void 0
      }
    }
    var tJ;
    try {
      var gJ = cJ(7848);
      tJ = gJ.version
    } catch (HJ) {
      tJ = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function pJ(JJ) {
      var ZJ = JJ.beat,
        cJ = JJ.fade,
        eJ = JJ.beatFade,
        sJ = JJ.bounce,
        nJ = JJ.shake,
        WJ = JJ.flash,
        PJ = JJ.spin,
        FJ = JJ.spinPulse,
        iJ = JJ.spinReverse,
        SJ = JJ.pulse,
        RJ = JJ.fixedWidth,
        CJ = JJ.inverse,
        gJ = JJ.border,
        pJ = JJ.listItem,
        qJ = JJ.flip,
        jJ = JJ.size,
        IJ = JJ.rotation,
        wJ = JJ.pull,
        LJ = JJ.swapOpacity,
        AJ = JJ.rotateBy,
        bJ = JJ.widthAuto,
        EJ = function(JJ, ZJ) {
          for (var cJ = hJ(JJ.split("-"), 2), eJ = cJ[0], sJ = cJ[1], nJ = hJ(ZJ.split("-"), 2), WJ = nJ[0], PJ = nJ[1], xJ = eJ.split("."), FJ = WJ.split("."), iJ = 0; iJ < Math.max(xJ.length, FJ.length); iJ++) {
            var SJ = xJ[iJ] || "0",
              RJ = FJ[iJ] || "0",
              CJ = parseInt(SJ, 10),
              tJ = parseInt(RJ, 10);
            if (CJ !== tJ) return CJ > tJ
          }
          for (var gJ = 0; gJ < Math.max(xJ.length, FJ.length); gJ++) {
            var pJ = xJ[gJ] || "0",
              qJ = FJ[gJ] || "0";
            if (pJ !== qJ && pJ.length !== qJ.length) return pJ.length < qJ.length
          }
          return !(sJ && !PJ)
        }(tJ, "7.0.0"),
        HJ = xJ(xJ(xJ(xJ(xJ(xJ({
          "fa-beat": ZJ,
          "fa-fade": cJ,
          "fa-beat-fade": eJ,
          "fa-bounce": sJ,
          "fa-shake": nJ,
          "fa-flash": WJ,
          "fa-spin": PJ,
          "fa-spin-reverse": iJ,
          "fa-spin-pulse": FJ,
          "fa-pulse": SJ,
          "fa-fw": RJ,
          "fa-inverse": CJ,
          "fa-border": gJ,
          "fa-li": pJ,
          "fa-flip": !0 === qJ,
          "fa-flip-horizontal": "horizontal" === qJ || "both" === qJ,
          "fa-flip-vertical": "vertical" === qJ || "both" === qJ
        }, "fa-".concat(jJ), "undefined" !== typeof jJ && null !== jJ), "fa-rotate-".concat(IJ), "undefined" !== typeof IJ && null !== IJ && 0 !== IJ), "fa-pull-".concat(wJ), "undefined" !== typeof wJ && null !== wJ), "fa-swap-opacity", LJ), "fa-rotate-by", EJ && AJ), "fa-width-auto", EJ && bJ);
      return Object.keys(HJ).map((function(JJ) {
        return HJ[JJ] ? JJ : null
      })).filter((function(JJ) {
        return JJ
      }))
    }

    function qJ(JJ) {
      return ZJ = JJ, (ZJ -= 0) === ZJ ? JJ : (JJ = JJ.replace(/[\-_\s]+(.)?/g, (function(JJ, ZJ) {
        return ZJ ? ZJ.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + JJ.substr(1);
      var ZJ
    }
    var jJ = ["style"];
    var IJ = !1;
    try {
      IJ = !0
    } catch (HJ) {}

    function wJ(JJ) {
      return JJ && "object" === RJ(JJ) && JJ.prefix && JJ.iconName && JJ.icon ? JJ : eJ.parse.icon ? eJ.parse.icon(JJ) : null === JJ ? null : JJ && "object" === RJ(JJ) && JJ.prefix && JJ.iconName ? JJ : Array.isArray(JJ) && 2 === JJ.length ? {
        prefix: JJ[0],
        iconName: JJ[1]
      } : "string" === typeof JJ ? {
        prefix: "fas",
        iconName: JJ
      } : void 0
    }

    function LJ(JJ, ZJ) {
      return Array.isArray(ZJ) && ZJ.length > 0 || !Array.isArray(ZJ) && ZJ ? xJ({}, JJ, ZJ) : {}
    }
    var AJ = {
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
      bJ = WJ.forwardRef((function(JJ, ZJ) {
        var cJ = iJ(iJ({}, AJ), JJ),
          sJ = cJ.icon,
          nJ = cJ.mask,
          WJ = cJ.symbol,
          PJ = cJ.className,
          xJ = cJ.title,
          FJ = cJ.titleId,
          hJ = cJ.maskId,
          RJ = wJ(sJ),
          CJ = LJ("classes", [].concat(SJ(pJ(cJ)), SJ((PJ || "").split(" ")))),
          tJ = LJ("transform", "string" === typeof cJ.transform ? eJ.parse.transform(cJ.transform) : cJ.transform),
          gJ = LJ("mask", wJ(nJ)),
          qJ = (0, eJ.icon)(RJ, iJ(iJ(iJ(iJ({}, CJ), tJ), gJ), {}, {
            symbol: WJ,
            title: xJ,
            titleId: FJ,
            maskId: hJ
          }));
        if (!qJ) return function() {
          var JJ;
          !IJ && console && "function" === typeof console.error && (JJ = console).error.apply(JJ, arguments)
        }("Could not find icon", RJ), null;
        var jJ = qJ.abstract,
          bJ = {
            ref: ZJ
          };
        return Object.keys(cJ).forEach((function(JJ) {
          AJ.hasOwnProperty(JJ) || (bJ[JJ] = cJ[JJ])
        })), EJ(jJ[0], bJ)
      }));
    bJ.displayName = "FontAwesomeIcon", bJ.propTypes = {
      beat: nJ().bool,
      border: nJ().bool,
      beatFade: nJ().bool,
      bounce: nJ().bool,
      className: nJ().string,
      fade: nJ().bool,
      flash: nJ().bool,
      mask: nJ().oneOfType([nJ().object, nJ().array, nJ().string]),
      maskId: nJ().string,
      fixedWidth: nJ().bool,
      inverse: nJ().bool,
      flip: nJ().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: nJ().oneOfType([nJ().object, nJ().array, nJ().string]),
      listItem: nJ().bool,
      pull: nJ().oneOf(["right", "left"]),
      pulse: nJ().bool,
      rotation: nJ().oneOf([0, 90, 180, 270]),
      rotateBy: nJ().bool,
      shake: nJ().bool,
      size: nJ().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: nJ().bool,
      spinPulse: nJ().bool,
      spinReverse: nJ().bool,
      symbol: nJ().oneOfType([nJ().bool, nJ().string]),
      title: nJ().string,
      titleId: nJ().string,
      transform: nJ().oneOfType([nJ().string, nJ().object]),
      swapOpacity: nJ().bool,
      widthAuto: nJ().bool
    };
    var EJ = function JJ(ZJ, cJ) {
      var eJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof cJ) return cJ;
      var sJ = (cJ.children || []).map((function(cJ) {
          return JJ(ZJ, cJ)
        })),
        nJ = Object.keys(cJ.attributes || {}).reduce((function(JJ, ZJ) {
          var eJ = cJ.attributes[ZJ];
          switch (ZJ) {
            case "class":
              JJ.attrs.className = eJ, delete cJ.attributes.class;
              break;
            case "style":
              JJ.attrs.style = eJ.split(";").map((function(JJ) {
                return JJ.trim()
              })).filter((function(JJ) {
                return JJ
              })).reduce((function(JJ, ZJ) {
                var cJ, eJ = ZJ.indexOf(":"),
                  sJ = qJ(ZJ.slice(0, eJ)),
                  nJ = ZJ.slice(eJ + 1).trim();
                return sJ.startsWith("webkit") ? JJ[(cJ = sJ, cJ.charAt(0).toUpperCase() + cJ.slice(1))] = nJ : JJ[sJ] = nJ, JJ
              }), {});
              break;
            default:
              0 === ZJ.indexOf("aria-") || 0 === ZJ.indexOf("data-") ? JJ.attrs[ZJ.toLowerCase()] = eJ : JJ.attrs[qJ(ZJ)] = eJ
          }
          return JJ
        }), {
          attrs: {}
        }),
        WJ = eJ.style,
        PJ = void 0 === WJ ? {} : WJ,
        xJ = function(JJ, ZJ) {
          if (null == JJ) return {};
          var cJ, eJ, sJ = function(JJ, ZJ) {
            if (null == JJ) return {};
            var cJ = {};
            for (var eJ in JJ)
              if ({}.hasOwnProperty.call(JJ, eJ)) {
                if (-1 !== ZJ.indexOf(eJ)) continue;
                cJ[eJ] = JJ[eJ]
              } return cJ
          }(JJ, ZJ);
          if (Object.getOwnPropertySymbols) {
            var nJ = Object.getOwnPropertySymbols(JJ);
            for (eJ = 0; eJ < nJ.length; eJ++) cJ = nJ[eJ], -1 === ZJ.indexOf(cJ) && {}.propertyIsEnumerable.call(JJ, cJ) && (sJ[cJ] = JJ[cJ])
          }
          return sJ
        }(eJ, jJ);
      return nJ.attrs.style = iJ(iJ({}, nJ.attrs.style), PJ), ZJ.apply(void 0, [cJ.tag, iJ(iJ({}, nJ.attrs), xJ)].concat(SJ(sJ)))
    }.bind(null, WJ.createElement)
  },
  5976: (JJ, ZJ, cJ) => {
    var eJ = cJ(5980);

    function sJ() {}

    function nJ() {}
    nJ.resetWarningCache = sJ, JJ.exports = function() {
      function JJ(JJ, ZJ, cJ, sJ, nJ, WJ) {
        if (WJ !== eJ) {
          var PJ = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw PJ.name = "Invariant Violation", PJ
        }
      }

      function ZJ() {
        return JJ
      }
      JJ.isRequired = JJ;
      var cJ = {
        array: JJ,
        bigint: JJ,
        bool: JJ,
        func: JJ,
        number: JJ,
        object: JJ,
        string: JJ,
        symbol: JJ,
        any: JJ,
        arrayOf: ZJ,
        element: JJ,
        elementType: JJ,
        instanceOf: ZJ,
        node: JJ,
        objectOf: ZJ,
        oneOf: ZJ,
        oneOfType: ZJ,
        shape: ZJ,
        exact: ZJ,
        checkPropTypes: nJ,
        resetWarningCache: sJ
      };
      return cJ.PropTypes = cJ, cJ
    }
  },
  5974: (JJ, ZJ, cJ) => {
    JJ.exports = cJ(5976)()
  },
  5980: JJ => {
    JJ.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  7834: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ) {
      (null == ZJ || ZJ > JJ.length) && (ZJ = JJ.length);
      for (var cJ = 0, eJ = Array(ZJ); cJ < ZJ; cJ++) eJ[cJ] = JJ[cJ];
      return eJ
    }

    function sJ(JJ, ZJ) {
      for (var cJ = 0; cJ < ZJ.length; cJ++) {
        var eJ = ZJ[cJ];
        eJ.enumerable = eJ.enumerable || !1, eJ.configurable = !0, "value" in eJ && (eJ.writable = !0), Object.defineProperty(JJ, hJ(eJ.key), eJ)
      }
    }

    function nJ(JJ, ZJ) {
      var cJ = "undefined" != typeof Symbol && JJ[Symbol.iterator] || JJ["@@iterator"];
      if (!cJ) {
        if (Array.isArray(JJ) || (cJ = RJ(JJ)) || ZJ && JJ && "number" == typeof JJ.length) {
          cJ && (JJ = cJ);
          var eJ = 0,
            sJ = function() {};
          return {
            s: sJ,
            n: function() {
              return eJ >= JJ.length ? {
                done: !0
              } : {
                done: !1,
                value: JJ[eJ++]
              }
            },
            e: function(JJ) {
              throw JJ
            },
            f: sJ
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var nJ, WJ = !0,
        PJ = !1;
      return {
        s: function() {
          cJ = cJ.call(JJ)
        },
        n: function() {
          var JJ = cJ.next();
          return WJ = JJ.done, JJ
        },
        e: function(JJ) {
          PJ = !0, nJ = JJ
        },
        f: function() {
          try {
            WJ || null == cJ.return || cJ.return()
          } finally {
            if (PJ) throw nJ
          }
        }
      }
    }

    function WJ(JJ, ZJ, cJ) {
      return (ZJ = hJ(ZJ)) in JJ ? Object.defineProperty(JJ, ZJ, {
        value: cJ,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : JJ[ZJ] = cJ, JJ
    }

    function PJ(JJ, ZJ) {
      var cJ = Object.keys(JJ);
      if (Object.getOwnPropertySymbols) {
        var eJ = Object.getOwnPropertySymbols(JJ);
        ZJ && (eJ = eJ.filter((function(ZJ) {
          return Object.getOwnPropertyDescriptor(JJ, ZJ).enumerable
        }))), cJ.push.apply(cJ, eJ)
      }
      return cJ
    }

    function xJ(JJ) {
      for (var ZJ = 1; ZJ < arguments.length; ZJ++) {
        var cJ = null != arguments[ZJ] ? arguments[ZJ] : {};
        ZJ % 2 ? PJ(Object(cJ), !0).forEach((function(ZJ) {
          WJ(JJ, ZJ, cJ[ZJ])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(JJ, Object.getOwnPropertyDescriptors(cJ)) : PJ(Object(cJ)).forEach((function(ZJ) {
          Object.defineProperty(JJ, ZJ, Object.getOwnPropertyDescriptor(cJ, ZJ))
        }))
      }
      return JJ
    }

    function FJ(JJ, ZJ) {
      return function(JJ) {
        if (Array.isArray(JJ)) return JJ
      }(JJ) || function(JJ, ZJ) {
        var cJ = null == JJ ? null : "undefined" != typeof Symbol && JJ[Symbol.iterator] || JJ["@@iterator"];
        if (null != cJ) {
          var eJ, sJ, nJ, WJ, PJ = [],
            xJ = !0,
            FJ = !1;
          try {
            if (nJ = (cJ = cJ.call(JJ)).next, 0 === ZJ) {
              if (Object(cJ) !== cJ) return;
              xJ = !1
            } else
              for (; !(xJ = (eJ = nJ.call(cJ)).done) && (PJ.push(eJ.value), PJ.length !== ZJ); xJ = !0);
          } catch (JJ) {
            FJ = !0, sJ = JJ
          } finally {
            try {
              if (!xJ && null != cJ.return && (WJ = cJ.return(), Object(WJ) !== WJ)) return
            } finally {
              if (FJ) throw sJ
            }
          }
          return PJ
        }
      }(JJ, ZJ) || RJ(JJ, ZJ) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function iJ(JJ) {
      return function(JJ) {
        if (Array.isArray(JJ)) return eJ(JJ)
      }(JJ) || function(JJ) {
        if ("undefined" != typeof Symbol && null != JJ[Symbol.iterator] || null != JJ["@@iterator"]) return Array.from(JJ)
      }(JJ) || RJ(JJ) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function hJ(JJ) {
      var ZJ = function(JJ, ZJ) {
        if ("object" != typeof JJ || !JJ) return JJ;
        var cJ = JJ[Symbol.toPrimitive];
        if (void 0 !== cJ) {
          var eJ = cJ.call(JJ, ZJ || "default");
          if ("object" != typeof eJ) return eJ;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ZJ ? String : Number)(JJ)
      }(JJ, "string");
      return "symbol" == typeof ZJ ? ZJ : ZJ + ""
    }

    function SJ(JJ) {
      return SJ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(JJ) {
        return typeof JJ
      } : function(JJ) {
        return JJ && "function" == typeof Symbol && JJ.constructor === Symbol && JJ !== Symbol.prototype ? "symbol" : typeof JJ
      }, SJ(JJ)
    }

    function RJ(JJ, ZJ) {
      if (JJ) {
        if ("string" == typeof JJ) return eJ(JJ, ZJ);
        var cJ = {}.toString.call(JJ).slice(8, -1);
        return "Object" === cJ && JJ.constructor && (cJ = JJ.constructor.name), "Map" === cJ || "Set" === cJ ? Array.from(JJ) : "Arguments" === cJ || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(cJ) ? eJ(JJ, ZJ) : void 0
      }
    }
    cJ.r(ZJ), cJ.d(ZJ, {
      api: () => Xc,
      config: () => es,
      counter: () => Ss,
      dom: () => ns,
      findIconDefinition: () => Ps,
      icon: () => Fs,
      layer: () => is,
      library: () => ss,
      noAuto: () => cs,
      parse: () => Ws,
      text: () => hs,
      toHtml: () => xs
    });
    var CJ = function() {},
      tJ = {},
      gJ = {},
      pJ = null,
      qJ = {
        mark: CJ,
        measure: CJ
      };
    try {
      "undefined" !== typeof window && (tJ = window), "undefined" !== typeof document && (gJ = document), "undefined" !== typeof MutationObserver && (pJ = MutationObserver), "undefined" !== typeof performance && (qJ = performance)
    } catch (yJ) {}
    var jJ, IJ, wJ = (tJ.navigator || {}).userAgent,
      LJ = void 0 === wJ ? "" : wJ,
      AJ = tJ,
      bJ = gJ,
      EJ = pJ,
      HJ = qJ,
      aJ = (AJ.document, !!bJ.documentElement && !!bJ.head && "function" === typeof bJ.addEventListener && "function" === typeof bJ.createElement),
      vJ = ~LJ.indexOf("MSIE") || ~LJ.indexOf("Trident/"),
      zJ = {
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
      QJ = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      VJ = "classic",
      GJ = "duotone",
      kJ = "sharp",
      dJ = "sharp-duotone",
      MJ = "chisel",
      YJ = "etch",
      uJ = "graphite",
      OJ = "jelly",
      KJ = "jelly-duo",
      lJ = "jelly-fill",
      NJ = "notdog",
      yJ = "notdog-duo",
      DJ = "slab",
      BJ = "slab-press",
      rJ = "thumbprint",
      mJ = "utility",
      fJ = "utility-duo",
      XJ = "utility-fill",
      UJ = "whiteboard",
      TJ = [VJ, GJ, kJ, dJ, MJ, YJ, uJ, OJ, KJ, lJ, NJ, yJ, DJ, BJ, rJ, mJ, fJ, XJ, UJ],
      oJ = (WJ(WJ(WJ(WJ(WJ(WJ(WJ(WJ(WJ(WJ(jJ = {}, VJ, "Classic"), GJ, "Duotone"), kJ, "Sharp"), dJ, "Sharp Duotone"), MJ, "Chisel"), YJ, "Etch"), uJ, "Graphite"), OJ, "Jelly"), KJ, "Jelly Duo"), lJ, "Jelly Fill"), WJ(WJ(WJ(WJ(WJ(WJ(WJ(WJ(WJ(jJ, NJ, "Notdog"), yJ, "Notdog Duo"), DJ, "Slab"), BJ, "Slab Press"), rJ, "Thumbprint"), mJ, "Utility"), fJ, "Utility Duo"), XJ, "Utility Fill"), UJ, "Whiteboard"), new Map([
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
      JZ = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      ZZ = {
        fak: "kit",
        "fa-kit": "kit"
      },
      cZ = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      eZ = (WJ(WJ({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      sZ = {
        "kit-duotone": "fakd"
      },
      nZ = "duotone-group",
      WZ = "swap-opacity",
      PZ = "primary",
      xZ = "secondary",
      FZ = (WJ(WJ(WJ(WJ(WJ(WJ(WJ(WJ(WJ(WJ(IJ = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), WJ(WJ(WJ(WJ(WJ(WJ(WJ(WJ(WJ(IJ, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), WJ(WJ({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      iZ = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      hZ = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      SZ = hZ.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      RZ = [].concat(iJ(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", nZ, WZ, PZ, xZ]).concat(hZ.map((function(JJ) {
        return "".concat(JJ, "x")
      }))).concat(SZ.map((function(JJ) {
        return "w-".concat(JJ)
      }))),
      CZ = "___FONT_AWESOME___",
      tZ = "svg-inline--fa",
      gZ = "data-fa-i2svg",
      pZ = "data-fa-pseudo-element",
      qZ = "data-prefix",
      jZ = "data-icon",
      IZ = "fontawesome-i2svg",
      wZ = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      LZ = ["::before", "::after", ":before", ":after"],
      AZ = function() {
        try {
          return !0
        } catch (JJ) {
          return !1
        }
      }();

    function bZ(JJ) {
      return new Proxy(JJ, {
        get: function(JJ, ZJ) {
          return ZJ in JJ ? JJ[ZJ] : JJ[VJ]
        }
      })
    }
    var EZ = xJ({}, zJ);
    EZ[VJ] = xJ(xJ(xJ(xJ({}, {
      "fa-duotone": "duotone"
    }), zJ[VJ]), ZZ), cZ);
    var HZ = bZ(EZ),
      aZ = xJ({}, {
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
    aZ[VJ] = xJ(xJ(xJ(xJ({}, {
      duotone: "fad"
    }), aZ[VJ]), eZ), sZ);
    var vZ = bZ(aZ),
      zZ = xJ({}, FZ);
    zZ[VJ] = xJ(xJ({}, zZ[VJ]), {
      fak: "fa-kit"
    });
    var QZ = bZ(zZ),
      VZ = xJ({}, {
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
    VZ[VJ] = xJ(xJ({}, VZ[VJ]), {
      "fa-kit": "fak"
    });
    bZ(VZ);
    var GZ = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      kZ = "fa-layers-text",
      dZ = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      MZ = (bZ(xJ({}, {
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
      YZ = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      uZ = [].concat(iJ(["kit"]), iJ(RZ)),
      OZ = AJ.FontAwesomeConfig || {};
    if (bJ && "function" === typeof bJ.querySelector) {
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
      ].forEach((function(JJ) {
        var ZJ = FJ(JJ, 2),
          cJ = ZJ[0],
          eJ = ZJ[1],
          sJ = function(JJ) {
            return "" === JJ || "false" !== JJ && ("true" === JJ || JJ)
          }(function(JJ) {
            var ZJ = bJ.querySelector("script[" + JJ + "]");
            if (ZJ) return ZJ.getAttribute(JJ)
          }(cJ));
        void 0 !== sJ && null !== sJ && (OZ[eJ] = sJ)
      }))
    }
    var KZ = {
      styleDefault: "solid",
      familyDefault: VJ,
      cssPrefix: "fa",
      replacementClass: tZ,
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
    OZ.familyPrefix && (OZ.cssPrefix = OZ.familyPrefix);
    var lZ = xJ(xJ({}, KZ), OZ);
    lZ.autoReplaceSvg || (lZ.observeMutations = !1);
    var NZ = {};
    Object.keys(KZ).forEach((function(JJ) {
      Object.defineProperty(NZ, JJ, {
        enumerable: !0,
        set: function(ZJ) {
          lZ[JJ] = ZJ, yZ.forEach((function(JJ) {
            return JJ(NZ)
          }))
        },
        get: function() {
          return lZ[JJ]
        }
      })
    })), Object.defineProperty(NZ, "familyPrefix", {
      enumerable: !0,
      set: function(JJ) {
        lZ.cssPrefix = JJ, yZ.forEach((function(JJ) {
          return JJ(NZ)
        }))
      },
      get: function() {
        return lZ.cssPrefix
      }
    }), AJ.FontAwesomeConfig = NZ;
    var yZ = [];
    var DZ = 16,
      BZ = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function rZ() {
      for (var JJ = 12, ZJ = ""; JJ-- > 0;) ZJ += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return ZJ
    }

    function mZ(JJ) {
      for (var ZJ = [], cJ = (JJ || []).length >>> 0; cJ--;) ZJ[cJ] = JJ[cJ];
      return ZJ
    }

    function fZ(JJ) {
      return JJ.classList ? mZ(JJ.classList) : (JJ.getAttribute("class") || "").split(" ").filter((function(JJ) {
        return JJ
      }))
    }

    function XZ(JJ) {
      return "".concat(JJ).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function UZ(JJ) {
      return Object.keys(JJ || {}).reduce((function(ZJ, cJ) {
        return ZJ + "".concat(cJ, ": ").concat(JJ[cJ].trim(), ";")
      }), "")
    }

    function TZ(JJ) {
      return JJ.size !== BZ.size || JJ.x !== BZ.x || JJ.y !== BZ.y || JJ.rotate !== BZ.rotate || JJ.flipX || JJ.flipY
    }

    function oZ() {
      var JJ = "fa",
        ZJ = tZ,
        cJ = NZ.cssPrefix,
        eJ = NZ.replacementClass,
        sJ = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (cJ !== JJ || eJ !== ZJ) {
        var nJ = new RegExp("\\.".concat(JJ, "\\-"), "g"),
          WJ = new RegExp("\\--".concat(JJ, "\\-"), "g"),
          PJ = new RegExp("\\.".concat(ZJ), "g");
        sJ = sJ.replace(nJ, ".".concat(cJ, "-")).replace(WJ, "--".concat(cJ, "-")).replace(PJ, ".".concat(eJ))
      }
      return sJ
    }
    var Jc = !1;

    function Zc() {
      NZ.autoAddCss && !Jc && (! function(JJ) {
        if (JJ && aJ) {
          var ZJ = bJ.createElement("style");
          ZJ.setAttribute("type", "text/css"), ZJ.innerHTML = JJ;
          for (var cJ = bJ.head.childNodes, eJ = null, sJ = cJ.length - 1; sJ > -1; sJ--) {
            var nJ = cJ[sJ],
              WJ = (nJ.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(WJ) > -1 && (eJ = nJ)
          }
          bJ.head.insertBefore(ZJ, eJ)
        }
      }(oZ()), Jc = !0)
    }
    var cc = {
        mixout: function() {
          return {
            dom: {
              css: oZ,
              insertCss: Zc
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              Zc()
            },
            beforeI2svg: function() {
              Zc()
            }
          }
        }
      },
      ec = AJ || {};
    ec[CZ] || (ec[CZ] = {}), ec[CZ].styles || (ec[CZ].styles = {}), ec[CZ].hooks || (ec[CZ].hooks = {}), ec[CZ].shims || (ec[CZ].shims = []);
    var sc = ec[CZ],
      nc = [],
      Wc = function() {
        bJ.removeEventListener("DOMContentLoaded", Wc), Pc = 1, nc.map((function(JJ) {
          return JJ()
        }))
      },
      Pc = !1;

    function xc(JJ) {
      var ZJ = JJ.tag,
        cJ = JJ.attributes,
        eJ = void 0 === cJ ? {} : cJ,
        sJ = JJ.children,
        nJ = void 0 === sJ ? [] : sJ;
      return "string" === typeof JJ ? XZ(JJ) : "<".concat(ZJ, " ").concat(function(JJ) {
        return Object.keys(JJ || {}).reduce((function(ZJ, cJ) {
          return ZJ + "".concat(cJ, '="').concat(XZ(JJ[cJ]), '" ')
        }), "").trim()
      }(eJ), ">").concat(nJ.map(xc).join(""), "</").concat(ZJ, ">")
    }

    function Fc(JJ, ZJ, cJ) {
      if (JJ && JJ[ZJ] && JJ[ZJ][cJ]) return {
        prefix: ZJ,
        iconName: cJ,
        icon: JJ[ZJ][cJ]
      }
    }
    aJ && ((Pc = (bJ.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(bJ.readyState)) || bJ.addEventListener("DOMContentLoaded", Wc));
    var ic = function(JJ, ZJ, cJ, eJ) {
      var sJ, nJ, WJ, PJ = Object.keys(JJ),
        xJ = PJ.length,
        FJ = void 0 !== eJ ? function(JJ, ZJ) {
          return function(cJ, eJ, sJ, nJ) {
            return JJ.call(ZJ, cJ, eJ, sJ, nJ)
          }
        }(ZJ, eJ) : ZJ;
      for (void 0 === cJ ? (sJ = 1, WJ = JJ[PJ[0]]) : (sJ = 0, WJ = cJ); sJ < xJ; sJ++) WJ = FJ(WJ, JJ[nJ = PJ[sJ]], nJ, JJ);
      return WJ
    };

    function hc(JJ) {
      return 1 !== iJ(JJ).length ? null : JJ.codePointAt(0).toString(16)
    }

    function Sc(JJ) {
      return Object.keys(JJ).reduce((function(ZJ, cJ) {
        var eJ = JJ[cJ];
        return !!eJ.icon ? ZJ[eJ.iconName] = eJ.icon : ZJ[cJ] = eJ, ZJ
      }), {})
    }

    function Rc(JJ, ZJ) {
      var cJ = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        eJ = void 0 !== cJ && cJ,
        sJ = Sc(ZJ);
      "function" !== typeof sc.hooks.addPack || eJ ? sc.styles[JJ] = xJ(xJ({}, sc.styles[JJ] || {}), sJ) : sc.hooks.addPack(JJ, Sc(ZJ)), "fas" === JJ && Rc("fa", ZJ)
    }
    var Cc = sc.styles,
      tc = sc.shims,
      gc = Object.keys(QZ),
      pc = gc.reduce((function(JJ, ZJ) {
        return JJ[ZJ] = Object.keys(QZ[ZJ]), JJ
      }), {}),
      qc = null,
      jc = {},
      Ic = {},
      wc = {},
      Lc = {},
      Ac = {};

    function bc(JJ, ZJ) {
      var cJ, eJ = ZJ.split("-"),
        sJ = eJ[0],
        nJ = eJ.slice(1).join("-");
      return sJ !== JJ || "" === nJ || (cJ = nJ, ~uZ.indexOf(cJ)) ? null : nJ
    }
    var Ec, Hc = function() {
      var JJ = function(JJ) {
        return ic(Cc, (function(ZJ, cJ, eJ) {
          return ZJ[eJ] = ic(cJ, JJ, {}), ZJ
        }), {})
      };
      jc = JJ((function(JJ, ZJ, cJ) {
        (ZJ[3] && (JJ[ZJ[3]] = cJ), ZJ[2]) && ZJ[2].filter((function(JJ) {
          return "number" === typeof JJ
        })).forEach((function(ZJ) {
          JJ[ZJ.toString(16)] = cJ
        }));
        return JJ
      })), Ic = JJ((function(JJ, ZJ, cJ) {
        (JJ[cJ] = cJ, ZJ[2]) && ZJ[2].filter((function(JJ) {
          return "string" === typeof JJ
        })).forEach((function(ZJ) {
          JJ[ZJ] = cJ
        }));
        return JJ
      })), Ac = JJ((function(JJ, ZJ, cJ) {
        var eJ = ZJ[2];
        return JJ[cJ] = cJ, eJ.forEach((function(ZJ) {
          JJ[ZJ] = cJ
        })), JJ
      }));
      var ZJ = "far" in Cc || NZ.autoFetchSvg,
        cJ = ic(tc, (function(JJ, cJ) {
          var eJ = cJ[0],
            sJ = cJ[1],
            nJ = cJ[2];
          return "far" !== sJ || ZJ || (sJ = "fas"), "string" === typeof eJ && (JJ.names[eJ] = {
            prefix: sJ,
            iconName: nJ
          }), "number" === typeof eJ && (JJ.unicodes[eJ.toString(16)] = {
            prefix: sJ,
            iconName: nJ
          }), JJ
        }), {
          names: {},
          unicodes: {}
        });
      wc = cJ.names, Lc = cJ.unicodes, qc = Vc(NZ.styleDefault, {
        family: NZ.familyDefault
      })
    };

    function ac(JJ, ZJ) {
      return (jc[JJ] || {})[ZJ]
    }

    function vc(JJ, ZJ) {
      return (Ac[JJ] || {})[ZJ]
    }

    function zc(JJ) {
      return wc[JJ] || {
        prefix: null,
        iconName: null
      }
    }

    function Qc() {
      return qc
    }
    Ec = function(JJ) {
      qc = Vc(JJ.styleDefault, {
        family: NZ.familyDefault
      })
    }, yZ.push(Ec), Hc();

    function Vc(JJ) {
      var ZJ = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        cJ = void 0 === ZJ ? VJ : ZJ,
        eJ = HZ[cJ][JJ];
      if (cJ === GJ && !JJ) return "fad";
      var sJ = vZ[cJ][JJ] || vZ[cJ][eJ],
        nJ = JJ in sc.styles ? JJ : null;
      return sJ || nJ || null
    }

    function Gc(JJ) {
      return JJ.sort().filter((function(JJ, ZJ, cJ) {
        return cJ.indexOf(JJ) === ZJ
      }))
    }
    var kc = iZ.concat(JZ);

    function dc(JJ) {
      var ZJ = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        cJ = void 0 !== ZJ && ZJ,
        eJ = null,
        sJ = Gc(JJ.filter((function(JJ) {
          return kc.includes(JJ)
        }))),
        nJ = Gc(JJ.filter((function(JJ) {
          return !kc.includes(JJ)
        }))),
        WJ = FJ(sJ.filter((function(JJ) {
          return eJ = JJ, !QJ.includes(JJ)
        })), 1)[0],
        PJ = void 0 === WJ ? null : WJ,
        iJ = function(JJ) {
          var ZJ = VJ,
            cJ = gc.reduce((function(JJ, ZJ) {
              return JJ[ZJ] = "".concat(NZ.cssPrefix, "-").concat(ZJ), JJ
            }), {});
          return TJ.forEach((function(eJ) {
            (JJ.includes(cJ[eJ]) || JJ.some((function(JJ) {
              return pc[eJ].includes(JJ)
            }))) && (ZJ = eJ)
          })), ZJ
        }(sJ),
        hJ = xJ(xJ({}, function(JJ) {
          var ZJ = [],
            cJ = null;
          return JJ.forEach((function(JJ) {
            var eJ = bc(NZ.cssPrefix, JJ);
            eJ ? cJ = eJ : JJ && ZJ.push(JJ)
          })), {
            iconName: cJ,
            rest: ZJ
          }
        }(nJ)), {}, {
          prefix: Vc(PJ, {
            family: iJ
          })
        });
      return xJ(xJ(xJ({}, hJ), function(JJ) {
        var ZJ = JJ.values,
          cJ = JJ.family,
          eJ = JJ.canonical,
          sJ = JJ.givenPrefix,
          nJ = void 0 === sJ ? "" : sJ,
          WJ = JJ.styles,
          PJ = void 0 === WJ ? {} : WJ,
          xJ = JJ.config,
          FJ = void 0 === xJ ? {} : xJ,
          iJ = cJ === GJ,
          hJ = ZJ.includes("fa-duotone") || ZJ.includes("fad"),
          SJ = "duotone" === FJ.familyDefault,
          RJ = "fad" === eJ.prefix || "fa-duotone" === eJ.prefix;
        !iJ && (hJ || SJ || RJ) && (eJ.prefix = "fad");
        (ZJ.includes("fa-brands") || ZJ.includes("fab")) && (eJ.prefix = "fab");
        if (!eJ.prefix && Mc.includes(cJ)) {
          if (Object.keys(PJ).find((function(JJ) {
              return Yc.includes(JJ)
            })) || FJ.autoFetchSvg) {
            var CJ = oJ.get(cJ).defaultShortPrefixId;
            eJ.prefix = CJ, eJ.iconName = vc(eJ.prefix, eJ.iconName) || eJ.iconName
          }
        }
        "fa" !== eJ.prefix && "fa" !== nJ || (eJ.prefix = Qc() || "fas");
        return eJ
      }({
        values: JJ,
        family: iJ,
        styles: Cc,
        config: NZ,
        canonical: hJ,
        givenPrefix: eJ
      })), function(JJ, ZJ, cJ) {
        var eJ = cJ.prefix,
          sJ = cJ.iconName;
        if (JJ || !eJ || !sJ) return {
          prefix: eJ,
          iconName: sJ
        };
        var nJ = "fa" === ZJ ? zc(sJ) : {},
          WJ = vc(eJ, sJ);
        sJ = nJ.iconName || WJ || sJ, "far" !== (eJ = nJ.prefix || eJ) || Cc.far || !Cc.fas || NZ.autoFetchSvg || (eJ = "fas");
        return {
          prefix: eJ,
          iconName: sJ
        }
      }(cJ, eJ, hJ))
    }
    var Mc = TJ.filter((function(JJ) {
        return JJ !== VJ || JJ !== GJ
      })),
      Yc = Object.keys(FZ).filter((function(JJ) {
        return JJ !== VJ
      })).map((function(JJ) {
        return Object.keys(FZ[JJ])
      })).flat();
    var uc = function() {
        return function(JJ, ZJ, cJ) {
          return ZJ && sJ(JJ.prototype, ZJ), cJ && sJ(JJ, cJ), Object.defineProperty(JJ, "prototype", {
            writable: !1
          }), JJ
        }((function JJ() {
          ! function(JJ, ZJ) {
            if (!(JJ instanceof ZJ)) throw new TypeError("Cannot call a class as a function")
          }(this, JJ), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var JJ = this, ZJ = arguments.length, cJ = new Array(ZJ), eJ = 0; eJ < ZJ; eJ++) cJ[eJ] = arguments[eJ];
            var sJ = cJ.reduce(this._pullDefinitions, {});
            Object.keys(sJ).forEach((function(ZJ) {
              JJ.definitions[ZJ] = xJ(xJ({}, JJ.definitions[ZJ] || {}), sJ[ZJ]), Rc(ZJ, sJ[ZJ]);
              var cJ = QZ[VJ][ZJ];
              cJ && Rc(cJ, sJ[ZJ]), Hc()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(JJ, ZJ) {
            var cJ = ZJ.prefix && ZJ.iconName && ZJ.icon ? {
              0: ZJ
            } : ZJ;
            return Object.keys(cJ).map((function(ZJ) {
              var eJ = cJ[ZJ],
                sJ = eJ.prefix,
                nJ = eJ.iconName,
                WJ = eJ.icon,
                PJ = WJ[2];
              JJ[sJ] || (JJ[sJ] = {}), PJ.length > 0 && PJ.forEach((function(ZJ) {
                "string" === typeof ZJ && (JJ[sJ][ZJ] = WJ)
              })), JJ[sJ][nJ] = WJ
            })), JJ
          }
        }])
      }(),
      Oc = [],
      Kc = {},
      lc = {},
      Nc = Object.keys(lc);

    function yc(JJ, ZJ) {
      for (var cJ = arguments.length, eJ = new Array(cJ > 2 ? cJ - 2 : 0), sJ = 2; sJ < cJ; sJ++) eJ[sJ - 2] = arguments[sJ];
      return (Kc[JJ] || []).forEach((function(JJ) {
        ZJ = JJ.apply(null, [ZJ].concat(eJ))
      })), ZJ
    }

    function Dc(JJ) {
      for (var ZJ = arguments.length, cJ = new Array(ZJ > 1 ? ZJ - 1 : 0), eJ = 1; eJ < ZJ; eJ++) cJ[eJ - 1] = arguments[eJ];
      (Kc[JJ] || []).forEach((function(JJ) {
        JJ.apply(null, cJ)
      }))
    }

    function Bc() {
      var JJ = arguments[0],
        ZJ = Array.prototype.slice.call(arguments, 1);
      return lc[JJ] ? lc[JJ].apply(null, ZJ) : void 0
    }

    function rc(JJ) {
      "fa" === JJ.prefix && (JJ.prefix = "fas");
      var ZJ = JJ.iconName,
        cJ = JJ.prefix || Qc();
      if (ZJ) return ZJ = vc(cJ, ZJ) || ZJ, Fc(mc.definitions, cJ, ZJ) || Fc(sc.styles, cJ, ZJ)
    }
    var mc = new uc,
      fc = {
        i2svg: function() {
          var JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return aJ ? (Dc("beforeI2svg", JJ), Bc("pseudoElements2svg", JJ), Bc("i2svg", JJ)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var JJ, ZJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            cJ = ZJ.autoReplaceSvgRoot;
          !1 === NZ.autoReplaceSvg && (NZ.autoReplaceSvg = !0), NZ.observeMutations = !0, JJ = function() {
            Uc({
              autoReplaceSvgRoot: cJ
            }), Dc("watch", ZJ)
          }, aJ && (Pc ? setTimeout(JJ, 0) : nc.push(JJ))
        }
      },
      Xc = {
        noAuto: function() {
          NZ.autoReplaceSvg = !1, NZ.observeMutations = !1, Dc("noAuto")
        },
        config: NZ,
        dom: fc,
        parse: {
          icon: function(JJ) {
            if (null === JJ) return null;
            if ("object" === SJ(JJ) && JJ.prefix && JJ.iconName) return {
              prefix: JJ.prefix,
              iconName: vc(JJ.prefix, JJ.iconName) || JJ.iconName
            };
            if (Array.isArray(JJ) && 2 === JJ.length) {
              var ZJ = 0 === JJ[1].indexOf("fa-") ? JJ[1].slice(3) : JJ[1],
                cJ = Vc(JJ[0]);
              return {
                prefix: cJ,
                iconName: vc(cJ, ZJ) || ZJ
              }
            }
            if ("string" === typeof JJ && (JJ.indexOf("".concat(NZ.cssPrefix, "-")) > -1 || JJ.match(GZ))) {
              var eJ = dc(JJ.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: eJ.prefix || Qc(),
                iconName: vc(eJ.prefix, eJ.iconName) || eJ.iconName
              }
            }
            if ("string" === typeof JJ) {
              var sJ = Qc();
              return {
                prefix: sJ,
                iconName: vc(sJ, JJ) || JJ
              }
            }
          }
        },
        library: mc,
        findIconDefinition: rc,
        toHtml: xc
      },
      Uc = function() {
        var JJ = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          ZJ = void 0 === JJ ? bJ : JJ;
        (Object.keys(sc.styles).length > 0 || NZ.autoFetchSvg) && aJ && NZ.autoReplaceSvg && Xc.dom.i2svg({
          node: ZJ
        })
      };

    function Tc(JJ, ZJ) {
      return Object.defineProperty(JJ, "abstract", {
        get: ZJ
      }), Object.defineProperty(JJ, "html", {
        get: function() {
          return JJ.abstract.map((function(JJ) {
            return xc(JJ)
          }))
        }
      }), Object.defineProperty(JJ, "node", {
        get: function() {
          if (aJ) {
            var ZJ = bJ.createElement("div");
            return ZJ.innerHTML = JJ.html, ZJ.children
          }
        }
      }), JJ
    }

    function oc(JJ) {
      var ZJ = JJ.icons,
        cJ = ZJ.main,
        eJ = ZJ.mask,
        sJ = JJ.prefix,
        nJ = JJ.iconName,
        WJ = JJ.transform,
        PJ = JJ.symbol,
        FJ = JJ.maskId,
        iJ = JJ.extra,
        hJ = JJ.watchable,
        SJ = void 0 !== hJ && hJ,
        RJ = eJ.found ? eJ : cJ,
        CJ = RJ.width,
        tJ = RJ.height,
        gJ = [NZ.replacementClass, nJ ? "".concat(NZ.cssPrefix, "-").concat(nJ) : ""].filter((function(JJ) {
          return -1 === iJ.classes.indexOf(JJ)
        })).filter((function(JJ) {
          return "" !== JJ || !!JJ
        })).concat(iJ.classes).join(" "),
        pJ = {
          children: [],
          attributes: xJ(xJ({}, iJ.attributes), {}, {
            "data-prefix": sJ,
            "data-icon": nJ,
            class: gJ,
            role: iJ.attributes.role || "img",
            viewBox: "0 0 ".concat(CJ, " ").concat(tJ)
          })
        };
      (function(JJ) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(ZJ) {
          return ZJ in JJ
        }))
      })(iJ.attributes) || iJ.attributes["aria-hidden"] || (pJ.attributes["aria-hidden"] = "true"), SJ && (pJ.attributes[gZ] = "");
      var qJ = xJ(xJ({}, pJ), {}, {
          prefix: sJ,
          iconName: nJ,
          main: cJ,
          mask: eJ,
          maskId: FJ,
          transform: WJ,
          symbol: PJ,
          styles: xJ({}, iJ.styles)
        }),
        jJ = eJ.found && cJ.found ? Bc("generateAbstractMask", qJ) || {
          children: [],
          attributes: {}
        } : Bc("generateAbstractIcon", qJ) || {
          children: [],
          attributes: {}
        },
        IJ = jJ.children,
        wJ = jJ.attributes;
      return qJ.children = IJ, qJ.attributes = wJ, PJ ? function(JJ) {
        var ZJ = JJ.prefix,
          cJ = JJ.iconName,
          eJ = JJ.children,
          sJ = JJ.attributes,
          nJ = JJ.symbol,
          WJ = !0 === nJ ? "".concat(ZJ, "-").concat(NZ.cssPrefix, "-").concat(cJ) : nJ;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: xJ(xJ({}, sJ), {}, {
              id: WJ
            }),
            children: eJ
          }]
        }]
      }(qJ) : function(JJ) {
        var ZJ = JJ.children,
          cJ = JJ.main,
          eJ = JJ.mask,
          sJ = JJ.attributes,
          nJ = JJ.styles,
          WJ = JJ.transform;
        if (TZ(WJ) && cJ.found && !eJ.found) {
          var PJ = {
            x: cJ.width / cJ.height / 2,
            y: .5
          };
          sJ.style = UZ(xJ(xJ({}, nJ), {}, {
            "transform-origin": "".concat(PJ.x + WJ.x / 16, "em ").concat(PJ.y + WJ.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: sJ,
          children: ZJ
        }]
      }(qJ)
    }

    function Je(JJ) {
      var ZJ = JJ.content,
        cJ = JJ.width,
        eJ = JJ.height,
        sJ = JJ.transform,
        nJ = JJ.extra,
        WJ = JJ.watchable,
        PJ = void 0 !== WJ && WJ,
        FJ = xJ(xJ({}, nJ.attributes), {}, {
          class: nJ.classes.join(" ")
        });
      PJ && (FJ[gZ] = "");
      var iJ = xJ({}, nJ.styles);
      TZ(sJ) && (iJ.transform = function(JJ) {
        var ZJ = JJ.transform,
          cJ = JJ.width,
          eJ = void 0 === cJ ? 16 : cJ,
          sJ = JJ.height,
          nJ = void 0 === sJ ? 16 : sJ,
          WJ = JJ.startCentered,
          PJ = void 0 !== WJ && WJ,
          xJ = "";
        return xJ += PJ && vJ ? "translate(".concat(ZJ.x / DZ - eJ / 2, "em, ").concat(ZJ.y / DZ - nJ / 2, "em) ") : PJ ? "translate(calc(-50% + ".concat(ZJ.x / DZ, "em), calc(-50% + ").concat(ZJ.y / DZ, "em)) ") : "translate(".concat(ZJ.x / DZ, "em, ").concat(ZJ.y / DZ, "em) "), xJ += "scale(".concat(ZJ.size / DZ * (ZJ.flipX ? -1 : 1), ", ").concat(ZJ.size / DZ * (ZJ.flipY ? -1 : 1), ") "), xJ + "rotate(".concat(ZJ.rotate, "deg) ")
      }({
        transform: sJ,
        startCentered: !0,
        width: cJ,
        height: eJ
      }), iJ["-webkit-transform"] = iJ.transform);
      var hJ = UZ(iJ);
      hJ.length > 0 && (FJ.style = hJ);
      var SJ = [];
      return SJ.push({
        tag: "span",
        attributes: FJ,
        children: [ZJ]
      }), SJ
    }
    var Ze = sc.styles;

    function ce(JJ) {
      var ZJ = JJ[0],
        cJ = JJ[1],
        eJ = FJ(JJ.slice(4), 1)[0];
      return {
        found: !0,
        width: ZJ,
        height: cJ,
        icon: Array.isArray(eJ) ? {
          tag: "g",
          attributes: {
            class: "".concat(NZ.cssPrefix, "-").concat(YZ.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(NZ.cssPrefix, "-").concat(YZ.SECONDARY),
              fill: "currentColor",
              d: eJ[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(NZ.cssPrefix, "-").concat(YZ.PRIMARY),
              fill: "currentColor",
              d: eJ[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: eJ
          }
        }
      }
    }
    var ee = {
      found: !1,
      width: 512,
      height: 512
    };

    function se(JJ, ZJ) {
      var cJ = ZJ;
      return "fa" === ZJ && null !== NZ.styleDefault && (ZJ = Qc()), new Promise((function(eJ, sJ) {
        if ("fa" === cJ) {
          var nJ = zc(JJ) || {};
          JJ = nJ.iconName || JJ, ZJ = nJ.prefix || ZJ
        }
        if (JJ && ZJ && Ze[ZJ] && Ze[ZJ][JJ]) return eJ(ce(Ze[ZJ][JJ]));
        ! function(JJ, ZJ) {
          AZ || NZ.showMissingIcons || !JJ || console.error('Icon with name "'.concat(JJ, '" and prefix "').concat(ZJ, '" is missing.'))
        }(JJ, ZJ), eJ(xJ(xJ({}, ee), {}, {
          icon: NZ.showMissingIcons && JJ && Bc("missingIconAbstract") || {}
        }))
      }))
    }
    var ne = function() {},
      We = NZ.measurePerformance && HJ && HJ.mark && HJ.measure ? HJ : {
        mark: ne,
        measure: ne
      },
      Pe = 'FA "7.2.0"',
      xe = function(JJ) {
        We.mark("".concat(Pe, " ").concat(JJ, " ends")), We.measure("".concat(Pe, " ").concat(JJ), "".concat(Pe, " ").concat(JJ, " begins"), "".concat(Pe, " ").concat(JJ, " ends"))
      },
      Fe = function(JJ) {
        return We.mark("".concat(Pe, " ").concat(JJ, " begins")),
          function() {
            return xe(JJ)
          }
      },
      ie = function() {};

    function he(JJ) {
      return "string" === typeof(JJ.getAttribute ? JJ.getAttribute(gZ) : null)
    }

    function Se(JJ) {
      return bJ.createElementNS("http://www.w3.org/2000/svg", JJ)
    }

    function Re(JJ) {
      return bJ.createElement(JJ)
    }

    function Ce(JJ) {
      var ZJ = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        cJ = void 0 === ZJ ? "svg" === JJ.tag ? Se : Re : ZJ;
      if ("string" === typeof JJ) return bJ.createTextNode(JJ);
      var eJ = cJ(JJ.tag);
      return Object.keys(JJ.attributes || []).forEach((function(ZJ) {
        eJ.setAttribute(ZJ, JJ.attributes[ZJ])
      })), (JJ.children || []).forEach((function(JJ) {
        eJ.appendChild(Ce(JJ, {
          ceFn: cJ
        }))
      })), eJ
    }
    var te = {
      replace: function(JJ) {
        var ZJ = JJ[0];
        if (ZJ.parentNode)
          if (JJ[1].forEach((function(JJ) {
              ZJ.parentNode.insertBefore(Ce(JJ), ZJ)
            })), null === ZJ.getAttribute(gZ) && NZ.keepOriginalSource) {
            var cJ = bJ.createComment(function(JJ) {
              var ZJ = " ".concat(JJ.outerHTML, " ");
              return "".concat(ZJ, "Font Awesome fontawesome.com ")
            }(ZJ));
            ZJ.parentNode.replaceChild(cJ, ZJ)
          } else ZJ.remove()
      },
      nest: function(JJ) {
        var ZJ = JJ[0],
          cJ = JJ[1];
        if (~fZ(ZJ).indexOf(NZ.replacementClass)) return te.replace(JJ);
        var eJ = new RegExp("".concat(NZ.cssPrefix, "-.*"));
        if (delete cJ[0].attributes.id, cJ[0].attributes.class) {
          var sJ = cJ[0].attributes.class.split(" ").reduce((function(JJ, ZJ) {
            return ZJ === NZ.replacementClass || ZJ.match(eJ) ? JJ.toSvg.push(ZJ) : JJ.toNode.push(ZJ), JJ
          }), {
            toNode: [],
            toSvg: []
          });
          cJ[0].attributes.class = sJ.toSvg.join(" "), 0 === sJ.toNode.length ? ZJ.removeAttribute("class") : ZJ.setAttribute("class", sJ.toNode.join(" "))
        }
        var nJ = cJ.map((function(JJ) {
          return xc(JJ)
        })).join("\n");
        ZJ.setAttribute(gZ, ""), ZJ.innerHTML = nJ
      }
    };

    function ge(JJ) {
      JJ()
    }

    function pe(JJ, ZJ) {
      var cJ = "function" === typeof ZJ ? ZJ : ie;
      if (0 === JJ.length) cJ();
      else {
        var eJ = ge;
        "async" === NZ.mutateApproach && (eJ = AJ.requestAnimationFrame || ge), eJ((function() {
          var ZJ = !0 === NZ.autoReplaceSvg ? te.replace : te[NZ.autoReplaceSvg] || te.replace,
            eJ = Fe("mutate");
          JJ.map(ZJ), eJ(), cJ()
        }))
      }
    }
    var qe = !1;

    function je() {
      qe = !0
    }

    function Ie() {
      qe = !1
    }
    var we = null;

    function Le(JJ) {
      if (EJ && NZ.observeMutations) {
        var ZJ = JJ.treeCallback,
          cJ = void 0 === ZJ ? ie : ZJ,
          eJ = JJ.nodeCallback,
          sJ = void 0 === eJ ? ie : eJ,
          nJ = JJ.pseudoElementsCallback,
          WJ = void 0 === nJ ? ie : nJ,
          PJ = JJ.observeMutationsRoot,
          xJ = void 0 === PJ ? bJ : PJ;
        we = new EJ((function(JJ) {
          if (!qe) {
            var ZJ = Qc();
            mZ(JJ).forEach((function(JJ) {
              if ("childList" === JJ.type && JJ.addedNodes.length > 0 && !he(JJ.addedNodes[0]) && (NZ.searchPseudoElements && WJ(JJ.target), cJ(JJ.target)), "attributes" === JJ.type && JJ.target.parentNode && NZ.searchPseudoElements && WJ([JJ.target], !0), "attributes" === JJ.type && he(JJ.target) && ~MZ.indexOf(JJ.attributeName))
                if ("class" === JJ.attributeName && function(JJ) {
                    var ZJ = JJ.getAttribute ? JJ.getAttribute(qZ) : null,
                      cJ = JJ.getAttribute ? JJ.getAttribute(jZ) : null;
                    return ZJ && cJ
                  }(JJ.target)) {
                  var eJ = dc(fZ(JJ.target)),
                    nJ = eJ.prefix,
                    PJ = eJ.iconName;
                  JJ.target.setAttribute(qZ, nJ || ZJ), PJ && JJ.target.setAttribute(jZ, PJ)
                } else(xJ = JJ.target) && xJ.classList && xJ.classList.contains && xJ.classList.contains(NZ.replacementClass) && sJ(JJ.target);
              var xJ
            }))
          }
        })), aJ && we.observe(xJ, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function Ae(JJ) {
      var ZJ, cJ, eJ = JJ.getAttribute("data-prefix"),
        sJ = JJ.getAttribute("data-icon"),
        nJ = void 0 !== JJ.innerText ? JJ.innerText.trim() : "",
        WJ = dc(fZ(JJ));
      return WJ.prefix || (WJ.prefix = Qc()), eJ && sJ && (WJ.prefix = eJ, WJ.iconName = sJ), WJ.iconName && WJ.prefix || (WJ.prefix && nJ.length > 0 && (WJ.iconName = (ZJ = WJ.prefix, cJ = JJ.innerText, (Ic[ZJ] || {})[cJ] || ac(WJ.prefix, hc(JJ.innerText)))), !WJ.iconName && NZ.autoFetchSvg && JJ.firstChild && JJ.firstChild.nodeType === Node.TEXT_NODE && (WJ.iconName = JJ.firstChild.data)), WJ
    }

    function be(JJ) {
      var ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        cJ = Ae(JJ),
        eJ = cJ.iconName,
        sJ = cJ.prefix,
        nJ = cJ.rest,
        WJ = function(JJ) {
          return mZ(JJ.attributes).reduce((function(JJ, ZJ) {
            return "class" !== JJ.name && "style" !== JJ.name && (JJ[ZJ.name] = ZJ.value), JJ
          }), {})
        }(JJ),
        PJ = yc("parseNodeAttributes", {}, JJ),
        FJ = ZJ.styleParser ? function(JJ) {
          var ZJ = JJ.getAttribute("style"),
            cJ = [];
          return ZJ && (cJ = ZJ.split(";").reduce((function(JJ, ZJ) {
            var cJ = ZJ.split(":"),
              eJ = cJ[0],
              sJ = cJ.slice(1);
            return eJ && sJ.length > 0 && (JJ[eJ] = sJ.join(":").trim()), JJ
          }), {})), cJ
        }(JJ) : [];
      return xJ({
        iconName: eJ,
        prefix: sJ,
        transform: BZ,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: nJ,
          styles: FJ,
          attributes: WJ
        }
      }, PJ)
    }
    var Ee = sc.styles;

    function He(JJ) {
      var ZJ = "nest" === NZ.autoReplaceSvg ? be(JJ, {
        styleParser: !1
      }) : be(JJ);
      return ~ZJ.extra.classes.indexOf(kZ) ? Bc("generateLayersText", JJ, ZJ) : Bc("generateSvgReplacementMutation", JJ, ZJ)
    }

    function ae(JJ) {
      var ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!aJ) return Promise.resolve();
      var cJ = bJ.documentElement.classList,
        eJ = function(JJ) {
          return cJ.add("".concat(IZ, "-").concat(JJ))
        },
        sJ = function(JJ) {
          return cJ.remove("".concat(IZ, "-").concat(JJ))
        },
        nJ = NZ.autoFetchSvg ? [].concat(iJ(JZ), iJ(iZ)) : QJ.concat(Object.keys(Ee));
      nJ.includes("fa") || nJ.push("fa");
      var WJ = [".".concat(kZ, ":not([").concat(gZ, "])")].concat(nJ.map((function(JJ) {
        return ".".concat(JJ, ":not([").concat(gZ, "])")
      }))).join(", ");
      if (0 === WJ.length) return Promise.resolve();
      var PJ = [];
      try {
        PJ = mZ(JJ.querySelectorAll(WJ))
      } catch (hJ) {}
      if (!(PJ.length > 0)) return Promise.resolve();
      eJ("pending"), sJ("complete");
      var xJ = Fe("onTree"),
        FJ = PJ.reduce((function(JJ, ZJ) {
          try {
            var cJ = He(ZJ);
            cJ && JJ.push(cJ)
          } catch (hJ) {
            AZ || "MissingIcon" === hJ.name && console.error(hJ)
          }
          return JJ
        }), []);
      return new Promise((function(JJ, cJ) {
        Promise.all(FJ).then((function(cJ) {
          pe(cJ, (function() {
            eJ("active"), eJ("complete"), sJ("pending"), "function" === typeof ZJ && ZJ(), xJ(), JJ()
          }))
        })).catch((function(JJ) {
          xJ(), cJ(JJ)
        }))
      }))
    }

    function ve(JJ) {
      var ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      He(JJ).then((function(JJ) {
        JJ && pe([JJ], ZJ)
      }))
    }
    var ze = function(JJ) {
        var ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          cJ = ZJ.transform,
          eJ = void 0 === cJ ? BZ : cJ,
          sJ = ZJ.symbol,
          nJ = void 0 !== sJ && sJ,
          WJ = ZJ.mask,
          PJ = void 0 === WJ ? null : WJ,
          FJ = ZJ.maskId,
          iJ = void 0 === FJ ? null : FJ,
          hJ = ZJ.classes,
          SJ = void 0 === hJ ? [] : hJ,
          RJ = ZJ.attributes,
          CJ = void 0 === RJ ? {} : RJ,
          tJ = ZJ.styles,
          gJ = void 0 === tJ ? {} : tJ;
        if (JJ) {
          var pJ = JJ.prefix,
            qJ = JJ.iconName,
            jJ = JJ.icon;
          return Tc(xJ({
            type: "icon"
          }, JJ), (function() {
            return Dc("beforeDOMElementCreation", {
              iconDefinition: JJ,
              params: ZJ
            }), oc({
              icons: {
                main: ce(jJ),
                mask: PJ ? ce(PJ.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: pJ,
              iconName: qJ,
              transform: xJ(xJ({}, BZ), eJ),
              symbol: nJ,
              maskId: iJ,
              extra: {
                attributes: CJ,
                styles: gJ,
                classes: SJ
              }
            })
          }))
        }
      },
      Qe = {
        mixout: function() {
          return {
            icon: (JJ = ze, function(ZJ) {
              var cJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                eJ = (ZJ || {}).icon ? ZJ : rc(ZJ || {}),
                sJ = cJ.mask;
              return sJ && (sJ = (sJ || {}).icon ? sJ : rc(sJ || {})), JJ(eJ, xJ(xJ({}, cJ), {}, {
                mask: sJ
              }))
            })
          };
          var JJ
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(JJ) {
              return JJ.treeCallback = ae, JJ.nodeCallback = ve, JJ
            }
          }
        },
        provides: function(JJ) {
          JJ.i2svg = function(JJ) {
            var ZJ = JJ.node,
              cJ = void 0 === ZJ ? bJ : ZJ,
              eJ = JJ.callback;
            return ae(cJ, void 0 === eJ ? function() {} : eJ)
          }, JJ.generateSvgReplacementMutation = function(JJ, ZJ) {
            var cJ = ZJ.iconName,
              eJ = ZJ.prefix,
              sJ = ZJ.transform,
              nJ = ZJ.symbol,
              WJ = ZJ.mask,
              PJ = ZJ.maskId,
              xJ = ZJ.extra;
            return new Promise((function(ZJ, iJ) {
              Promise.all([se(cJ, eJ), WJ.iconName ? se(WJ.iconName, WJ.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(WJ) {
                var iJ = FJ(WJ, 2),
                  hJ = iJ[0],
                  SJ = iJ[1];
                ZJ([JJ, oc({
                  icons: {
                    main: hJ,
                    mask: SJ
                  },
                  prefix: eJ,
                  iconName: cJ,
                  transform: sJ,
                  symbol: nJ,
                  maskId: PJ,
                  extra: xJ,
                  watchable: !0
                })])
              })).catch(iJ)
            }))
          }, JJ.generateAbstractIcon = function(JJ) {
            var ZJ, cJ = JJ.children,
              eJ = JJ.attributes,
              sJ = JJ.main,
              nJ = JJ.transform,
              WJ = UZ(JJ.styles);
            return WJ.length > 0 && (eJ.style = WJ), TZ(nJ) && (ZJ = Bc("generateAbstractTransformGrouping", {
              main: sJ,
              transform: nJ,
              containerWidth: sJ.width,
              iconWidth: sJ.width
            })), cJ.push(ZJ || sJ.icon), {
              children: cJ,
              attributes: eJ
            }
          }
        }
      },
      Ve = {
        mixout: function() {
          return {
            layer: function(JJ) {
              var ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                cJ = ZJ.classes,
                eJ = void 0 === cJ ? [] : cJ;
              return Tc({
                type: "layer"
              }, (function() {
                Dc("beforeDOMElementCreation", {
                  assembler: JJ,
                  params: ZJ
                });
                var cJ = [];
                return JJ((function(JJ) {
                  Array.isArray(JJ) ? JJ.map((function(JJ) {
                    cJ = cJ.concat(JJ.abstract)
                  })) : cJ = cJ.concat(JJ.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(NZ.cssPrefix, "-layers")].concat(iJ(eJ)).join(" ")
                  },
                  children: cJ
                }]
              }))
            }
          }
        }
      },
      Ge = {
        mixout: function() {
          return {
            counter: function(JJ) {
              var ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                cJ = ZJ.title,
                eJ = void 0 === cJ ? null : cJ,
                sJ = ZJ.classes,
                nJ = void 0 === sJ ? [] : sJ,
                WJ = ZJ.attributes,
                PJ = void 0 === WJ ? {} : WJ,
                FJ = ZJ.styles,
                hJ = void 0 === FJ ? {} : FJ;
              return Tc({
                type: "counter",
                content: JJ
              }, (function() {
                return Dc("beforeDOMElementCreation", {
                    content: JJ,
                    params: ZJ
                  }),
                  function(JJ) {
                    var ZJ = JJ.content,
                      cJ = JJ.extra,
                      eJ = xJ(xJ({}, cJ.attributes), {}, {
                        class: cJ.classes.join(" ")
                      }),
                      sJ = UZ(cJ.styles);
                    sJ.length > 0 && (eJ.style = sJ);
                    var nJ = [];
                    return nJ.push({
                      tag: "span",
                      attributes: eJ,
                      children: [ZJ]
                    }), nJ
                  }({
                    content: JJ.toString(),
                    title: eJ,
                    extra: {
                      attributes: PJ,
                      styles: hJ,
                      classes: ["".concat(NZ.cssPrefix, "-layers-counter")].concat(iJ(nJ))
                    }
                  })
              }))
            }
          }
        }
      },
      ke = {
        mixout: function() {
          return {
            text: function(JJ) {
              var ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                cJ = ZJ.transform,
                eJ = void 0 === cJ ? BZ : cJ,
                sJ = ZJ.classes,
                nJ = void 0 === sJ ? [] : sJ,
                WJ = ZJ.attributes,
                PJ = void 0 === WJ ? {} : WJ,
                FJ = ZJ.styles,
                hJ = void 0 === FJ ? {} : FJ;
              return Tc({
                type: "text",
                content: JJ
              }, (function() {
                return Dc("beforeDOMElementCreation", {
                  content: JJ,
                  params: ZJ
                }), Je({
                  content: JJ,
                  transform: xJ(xJ({}, BZ), eJ),
                  extra: {
                    attributes: PJ,
                    styles: hJ,
                    classes: ["".concat(NZ.cssPrefix, "-layers-text")].concat(iJ(nJ))
                  }
                })
              }))
            }
          }
        },
        provides: function(JJ) {
          JJ.generateLayersText = function(JJ, ZJ) {
            var cJ = ZJ.transform,
              eJ = ZJ.extra,
              sJ = null,
              nJ = null;
            if (vJ) {
              var WJ = parseInt(getComputedStyle(JJ).fontSize, 10),
                PJ = JJ.getBoundingClientRect();
              sJ = PJ.width / WJ, nJ = PJ.height / WJ
            }
            return Promise.resolve([JJ, Je({
              content: JJ.innerHTML,
              width: sJ,
              height: nJ,
              transform: cJ,
              extra: eJ,
              watchable: !0
            })])
          }
        }
      },
      de = new RegExp('"', "ug"),
      Me = [1105920, 1112319],
      Ye = xJ(xJ(xJ(xJ({}, {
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
      ue = Object.keys(Ye).reduce((function(JJ, ZJ) {
        return JJ[ZJ.toLowerCase()] = Ye[ZJ], JJ
      }), {}),
      Oe = Object.keys(ue).reduce((function(JJ, ZJ) {
        var cJ = ue[ZJ];
        return JJ[ZJ] = cJ[900] || iJ(Object.entries(cJ))[0][1], JJ
      }), {});

    function Ke(JJ, ZJ) {
      var cJ = "".concat("data-fa-pseudo-element-pending").concat(ZJ.replace(":", "-"));
      return new Promise((function(eJ, sJ) {
        if (null !== JJ.getAttribute(cJ)) return eJ();
        var nJ = mZ(JJ.children).filter((function(JJ) {
            return JJ.getAttribute(pZ) === ZJ
          }))[0],
          WJ = AJ.getComputedStyle(JJ, ZJ),
          PJ = WJ.getPropertyValue("font-family"),
          FJ = PJ.match(dZ),
          hJ = WJ.getPropertyValue("font-weight"),
          SJ = WJ.getPropertyValue("content");
        if (nJ && !FJ) return JJ.removeChild(nJ), eJ();
        if (FJ && "none" !== SJ && "" !== SJ) {
          var RJ = WJ.getPropertyValue("content"),
            CJ = function(JJ, ZJ) {
              var cJ = JJ.replace(/^['"]|['"]$/g, "").toLowerCase(),
                eJ = parseInt(ZJ),
                sJ = isNaN(eJ) ? "normal" : eJ;
              return (ue[cJ] || {})[sJ] || Oe[cJ]
            }(PJ, hJ),
            tJ = function(JJ) {
              return hc(iJ(JJ.replace(de, ""))[0] || "")
            }(RJ),
            gJ = FJ[0].startsWith("FontAwesome"),
            pJ = function(JJ) {
              var ZJ = JJ.getPropertyValue("font-feature-settings").includes("ss01"),
                cJ = JJ.getPropertyValue("content").replace(de, ""),
                eJ = cJ.codePointAt(0),
                sJ = eJ >= Me[0] && eJ <= Me[1],
                nJ = 2 === cJ.length && cJ[0] === cJ[1];
              return sJ || nJ || ZJ
            }(WJ),
            qJ = ac(CJ, tJ),
            jJ = qJ;
          if (gJ) {
            var IJ = function(JJ) {
              var ZJ = Lc[JJ],
                cJ = ac("fas", JJ);
              return ZJ || (cJ ? {
                prefix: "fas",
                iconName: cJ
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(tJ);
            IJ.iconName && IJ.prefix && (qJ = IJ.iconName, CJ = IJ.prefix)
          }
          if (!qJ || pJ || nJ && nJ.getAttribute(qZ) === CJ && nJ.getAttribute(jZ) === jJ) eJ();
          else {
            JJ.setAttribute(cJ, jJ), nJ && JJ.removeChild(nJ);
            var wJ = {
                iconName: null,
                prefix: null,
                transform: BZ,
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
              LJ = wJ.extra;
            LJ.attributes[pZ] = ZJ, se(qJ, CJ).then((function(sJ) {
              var nJ = oc(xJ(xJ({}, wJ), {}, {
                  icons: {
                    main: sJ,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: CJ,
                  iconName: jJ,
                  extra: LJ,
                  watchable: !0
                })),
                WJ = bJ.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === ZJ ? JJ.insertBefore(WJ, JJ.firstChild) : JJ.appendChild(WJ), WJ.outerHTML = nJ.map((function(JJ) {
                return xc(JJ)
              })).join("\n"), JJ.removeAttribute(cJ), eJ()
            })).catch(sJ)
          }
        } else eJ()
      }))
    }

    function le(JJ) {
      return Promise.all([Ke(JJ, "::before"), Ke(JJ, "::after")])
    }

    function Ne(JJ) {
      return JJ.parentNode !== document.head && !~wZ.indexOf(JJ.tagName.toUpperCase()) && !JJ.getAttribute(pZ) && (!JJ.parentNode || "svg" !== JJ.parentNode.tagName)
    }
    var ye = function(JJ) {
        return !!JJ && LZ.some((function(ZJ) {
          return JJ.includes(ZJ)
        }))
      },
      De = function(JJ) {
        if (!JJ) return [];
        var ZJ = new Set,
          cJ = JJ.split(/,(?![^()]*\))/).map((function(JJ) {
            return JJ.trim()
          }));
        cJ = cJ.flatMap((function(JJ) {
          return JJ.includes("(") ? JJ : JJ.split(",").map((function(JJ) {
            return JJ.trim()
          }))
        }));
        var eJ, sJ = nJ(cJ);
        try {
          for (sJ.s(); !(eJ = sJ.n()).done;) {
            var WJ = eJ.value;
            if (ye(WJ)) {
              var PJ = LZ.reduce((function(JJ, ZJ) {
                return JJ.replace(ZJ, "")
              }), WJ);
              "" !== PJ && "*" !== PJ && ZJ.add(PJ)
            }
          }
        } catch (xJ) {
          sJ.e(xJ)
        } finally {
          sJ.f()
        }
        return ZJ
      };

    function Be(JJ) {
      if (aJ) {
        var ZJ;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) ZJ = JJ;
        else if (NZ.searchPseudoElementsFullScan) ZJ = JJ.querySelectorAll("*");
        else {
          var cJ, eJ = new Set,
            sJ = nJ(document.styleSheets);
          try {
            for (sJ.s(); !(cJ = sJ.n()).done;) {
              var WJ = cJ.value;
              try {
                var PJ, xJ = nJ(WJ.cssRules);
                try {
                  for (xJ.s(); !(PJ = xJ.n()).done;) {
                    var FJ, iJ = PJ.value,
                      hJ = nJ(De(iJ.selectorText));
                    try {
                      for (hJ.s(); !(FJ = hJ.n()).done;) {
                        var SJ = FJ.value;
                        eJ.add(SJ)
                      }
                    } catch (CJ) {
                      hJ.e(CJ)
                    } finally {
                      hJ.f()
                    }
                  }
                } catch (CJ) {
                  xJ.e(CJ)
                } finally {
                  xJ.f()
                }
              } catch (tJ) {
                NZ.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(WJ.href, " (").concat(tJ.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (CJ) {
            sJ.e(CJ)
          } finally {
            sJ.f()
          }
          if (!eJ.size) return;
          var RJ = Array.from(eJ).join(", ");
          try {
            ZJ = JJ.querySelectorAll(RJ)
          } catch (gJ) {}
        }
        return new Promise((function(JJ, cJ) {
          var eJ = mZ(ZJ).filter(Ne).map(le),
            sJ = Fe("searchPseudoElements");
          je(), Promise.all(eJ).then((function() {
            sJ(), Ie(), JJ()
          })).catch((function() {
            sJ(), Ie(), cJ()
          }))
        }))
      }
    }
    var re = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(JJ) {
              return JJ.pseudoElementsCallback = Be, JJ
            }
          }
        },
        provides: function(JJ) {
          JJ.pseudoElements2svg = function(JJ) {
            var ZJ = JJ.node,
              cJ = void 0 === ZJ ? bJ : ZJ;
            NZ.searchPseudoElements && Be(cJ)
          }
        }
      },
      me = !1,
      fe = function(JJ) {
        return JJ.toLowerCase().split(" ").reduce((function(JJ, ZJ) {
          var cJ = ZJ.toLowerCase().split("-"),
            eJ = cJ[0],
            sJ = cJ.slice(1).join("-");
          if (eJ && "h" === sJ) return JJ.flipX = !0, JJ;
          if (eJ && "v" === sJ) return JJ.flipY = !0, JJ;
          if (sJ = parseFloat(sJ), isNaN(sJ)) return JJ;
          switch (eJ) {
            case "grow":
              JJ.size = JJ.size + sJ;
              break;
            case "shrink":
              JJ.size = JJ.size - sJ;
              break;
            case "left":
              JJ.x = JJ.x - sJ;
              break;
            case "right":
              JJ.x = JJ.x + sJ;
              break;
            case "up":
              JJ.y = JJ.y - sJ;
              break;
            case "down":
              JJ.y = JJ.y + sJ;
              break;
            case "rotate":
              JJ.rotate = JJ.rotate + sJ
          }
          return JJ
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      Xe = {
        mixout: function() {
          return {
            parse: {
              transform: function(JJ) {
                return fe(JJ)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(JJ, ZJ) {
              var cJ = ZJ.getAttribute("data-fa-transform");
              return cJ && (JJ.transform = fe(cJ)), JJ
            }
          }
        },
        provides: function(JJ) {
          JJ.generateAbstractTransformGrouping = function(JJ) {
            var ZJ = JJ.main,
              cJ = JJ.transform,
              eJ = JJ.containerWidth,
              sJ = JJ.iconWidth,
              nJ = {
                transform: "translate(".concat(eJ / 2, " 256)")
              },
              WJ = "translate(".concat(32 * cJ.x, ", ").concat(32 * cJ.y, ") "),
              PJ = "scale(".concat(cJ.size / 16 * (cJ.flipX ? -1 : 1), ", ").concat(cJ.size / 16 * (cJ.flipY ? -1 : 1), ") "),
              FJ = "rotate(".concat(cJ.rotate, " 0 0)"),
              iJ = {
                outer: nJ,
                inner: {
                  transform: "".concat(WJ, " ").concat(PJ, " ").concat(FJ)
                },
                path: {
                  transform: "translate(".concat(sJ / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: xJ({}, iJ.outer),
              children: [{
                tag: "g",
                attributes: xJ({}, iJ.inner),
                children: [{
                  tag: ZJ.icon.tag,
                  children: ZJ.icon.children,
                  attributes: xJ(xJ({}, ZJ.icon.attributes), iJ.path)
                }]
              }]
            }
          }
        }
      },
      Ue = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function Te(JJ) {
      var ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return JJ.attributes && (JJ.attributes.fill || ZJ) && (JJ.attributes.fill = "black"), JJ
    }
    var oe = {
        hooks: function() {
          return {
            parseNodeAttributes: function(JJ, ZJ) {
              var cJ = ZJ.getAttribute("data-fa-mask"),
                eJ = cJ ? dc(cJ.split(" ").map((function(JJ) {
                  return JJ.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return eJ.prefix || (eJ.prefix = Qc()), JJ.mask = eJ, JJ.maskId = ZJ.getAttribute("data-fa-mask-id"), JJ
            }
          }
        },
        provides: function(JJ) {
          JJ.generateAbstractMask = function(JJ) {
            var ZJ, cJ = JJ.children,
              eJ = JJ.attributes,
              sJ = JJ.main,
              nJ = JJ.mask,
              WJ = JJ.maskId,
              PJ = JJ.transform,
              FJ = sJ.width,
              iJ = sJ.icon,
              hJ = nJ.width,
              SJ = nJ.icon,
              RJ = function(JJ) {
                var ZJ = JJ.transform,
                  cJ = JJ.containerWidth,
                  eJ = JJ.iconWidth,
                  sJ = {
                    transform: "translate(".concat(cJ / 2, " 256)")
                  },
                  nJ = "translate(".concat(32 * ZJ.x, ", ").concat(32 * ZJ.y, ") "),
                  WJ = "scale(".concat(ZJ.size / 16 * (ZJ.flipX ? -1 : 1), ", ").concat(ZJ.size / 16 * (ZJ.flipY ? -1 : 1), ") "),
                  PJ = "rotate(".concat(ZJ.rotate, " 0 0)");
                return {
                  outer: sJ,
                  inner: {
                    transform: "".concat(nJ, " ").concat(WJ, " ").concat(PJ)
                  },
                  path: {
                    transform: "translate(".concat(eJ / 2 * -1, " -256)")
                  }
                }
              }({
                transform: PJ,
                containerWidth: hJ,
                iconWidth: FJ
              }),
              CJ = {
                tag: "rect",
                attributes: xJ(xJ({}, Ue), {}, {
                  fill: "white"
                })
              },
              tJ = iJ.children ? {
                children: iJ.children.map(Te)
              } : {},
              gJ = {
                tag: "g",
                attributes: xJ({}, RJ.inner),
                children: [Te(xJ({
                  tag: iJ.tag,
                  attributes: xJ(xJ({}, iJ.attributes), RJ.path)
                }, tJ))]
              },
              pJ = {
                tag: "g",
                attributes: xJ({}, RJ.outer),
                children: [gJ]
              },
              qJ = "mask-".concat(WJ || rZ()),
              jJ = "clip-".concat(WJ || rZ()),
              IJ = {
                tag: "mask",
                attributes: xJ(xJ({}, Ue), {}, {
                  id: qJ,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [CJ, pJ]
              },
              wJ = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: jJ
                  },
                  children: (ZJ = SJ, "g" === ZJ.tag ? ZJ.children : [ZJ])
                }, IJ]
              };
            return cJ.push(wJ, {
              tag: "rect",
              attributes: xJ({
                fill: "currentColor",
                "clip-path": "url(#".concat(jJ, ")"),
                mask: "url(#".concat(qJ, ")")
              }, Ue)
            }), {
              children: cJ,
              attributes: eJ
            }
          }
        }
      },
      Zs = {
        provides: function(JJ) {
          var ZJ = !1;
          AJ.matchMedia && (ZJ = AJ.matchMedia("(prefers-reduced-motion: reduce)").matches), JJ.missingIconAbstract = function() {
            var JJ = [],
              cJ = {
                fill: "currentColor"
              },
              eJ = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            JJ.push({
              tag: "path",
              attributes: xJ(xJ({}, cJ), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var sJ = xJ(xJ({}, eJ), {}, {
                attributeName: "opacity"
              }),
              nJ = {
                tag: "circle",
                attributes: xJ(xJ({}, cJ), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return ZJ || nJ.children.push({
              tag: "animate",
              attributes: xJ(xJ({}, eJ), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: xJ(xJ({}, sJ), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), JJ.push(nJ), JJ.push({
              tag: "path",
              attributes: xJ(xJ({}, cJ), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: ZJ ? [] : [{
                tag: "animate",
                attributes: xJ(xJ({}, sJ), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), ZJ || JJ.push({
              tag: "path",
              attributes: xJ(xJ({}, cJ), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: xJ(xJ({}, sJ), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: JJ
            }
          }
        }
      };
    ! function(JJ, ZJ) {
      var cJ = ZJ.mixoutsTo;
      Oc = JJ, Kc = {}, Object.keys(lc).forEach((function(JJ) {
        -1 === Nc.indexOf(JJ) && delete lc[JJ]
      })), Oc.forEach((function(JJ) {
        var ZJ = JJ.mixout ? JJ.mixout() : {};
        if (Object.keys(ZJ).forEach((function(JJ) {
            "function" === typeof ZJ[JJ] && (cJ[JJ] = ZJ[JJ]), "object" === SJ(ZJ[JJ]) && Object.keys(ZJ[JJ]).forEach((function(eJ) {
              cJ[JJ] || (cJ[JJ] = {}), cJ[JJ][eJ] = ZJ[JJ][eJ]
            }))
          })), JJ.hooks) {
          var eJ = JJ.hooks();
          Object.keys(eJ).forEach((function(JJ) {
            Kc[JJ] || (Kc[JJ] = []), Kc[JJ].push(eJ[JJ])
          }))
        }
        JJ.provides && JJ.provides(lc)
      }))
    }([cc, Qe, Ve, Ge, ke, re, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              je(), me = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            Le(yc("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            we && we.disconnect()
          },
          watch: function(JJ) {
            var ZJ = JJ.observeMutationsRoot;
            me ? Ie() : Le(yc("mutationObserverCallbacks", {
              observeMutationsRoot: ZJ
            }))
          }
        }
      }
    }, Xe, oe, Zs, {
      hooks: function() {
        return {
          parseNodeAttributes: function(JJ, ZJ) {
            var cJ = ZJ.getAttribute("data-fa-symbol"),
              eJ = null !== cJ && ("" === cJ || cJ);
            return JJ.symbol = eJ, JJ
          }
        }
      }
    }], {
      mixoutsTo: Xc
    });
    var cs = Xc.noAuto,
      es = Xc.config,
      ss = Xc.library,
      ns = Xc.dom,
      Ws = Xc.parse,
      Ps = Xc.findIconDefinition,
      xs = Xc.toHtml,
      Fs = Xc.icon,
      is = Xc.layer,
      hs = Xc.text,
      Ss = Xc.counter
  },
  7848: JJ => {
    JJ.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);