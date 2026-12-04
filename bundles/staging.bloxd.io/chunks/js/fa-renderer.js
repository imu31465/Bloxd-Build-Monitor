/*! For license information please see tjvbl.fa-renderer.a6d3153b.chunk.js.LICENSE.txt */
export const id = 42;
export const ids = [42];
export const modules = {
  8563: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      FontAwesomeIcon: () => MF
    });
    var KF = IF(8556),
      sF = IF(6678),
      AF = IF.n(sF),
      uF = IF(83);

    function iF(FF, cF) {
      (null == cF || cF > FF.length) && (cF = FF.length);
      for (var IF = 0, KF = Array(cF); IF < cF; IF++) KF[IF] = FF[IF];
      return KF
    }

    function bF(FF, cF, IF) {
      return (cF = function(FF) {
        var cF = function(FF, cF) {
          if ("object" != typeof FF || !FF) return FF;
          var IF = FF[Symbol.toPrimitive];
          if (void 0 !== IF) {
            var KF = IF.call(FF, cF || "default");
            if ("object" != typeof KF) return KF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === cF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == typeof cF ? cF : cF + ""
      }(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function oF(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function rF(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? oF(Object(IF), !0).forEach((function(cF) {
          bF(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : oF(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function GF(FF, cF) {
      return function(FF) {
        if (Array.isArray(FF)) return FF
      }(FF) || function(FF, cF) {
        var IF = null == FF ? null : "undefined" != typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
        if (null != IF) {
          var KF, sF, AF, uF, iF = [],
            bF = !0,
            oF = !1;
          try {
            if (AF = (IF = IF.call(FF)).next, 0 === cF) {
              if (Object(IF) !== IF) return;
              bF = !1
            } else
              for (; !(bF = (KF = AF.call(IF)).done) && (iF.push(KF.value), iF.length !== cF); bF = !0);
          } catch (FF) {
            oF = !0, sF = FF
          } finally {
            try {
              if (!bF && null != IF.return && (uF = IF.return(), Object(uF) !== uF)) return
            } finally {
              if (oF) throw sF
            }
          }
          return iF
        }
      }(FF, cF) || YF(FF, cF) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function kF(FF) {
      return function(FF) {
        if (Array.isArray(FF)) return iF(FF)
      }(FF) || function(FF) {
        if ("undefined" != typeof Symbol && null != FF[Symbol.iterator] || null != FF["@@iterator"]) return Array.from(FF)
      }(FF) || YF(FF) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function QF(FF) {
      return QF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, QF(FF)
    }

    function YF(FF, cF) {
      if (FF) {
        if ("string" == typeof FF) return iF(FF, cF);
        var IF = {}.toString.call(FF).slice(8, -1);
        return "Object" === IF && FF.constructor && (IF = FF.constructor.name), "Map" === IF || "Set" === IF ? Array.from(FF) : "Arguments" === IF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(IF) ? iF(FF, cF) : void 0
      }
    }
    var zF;
    try {
      var BF = IF(8565);
      zF = BF.version
    } catch (DF) {
      zF = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function JF(FF) {
      var cF = FF.beat,
        IF = FF.fade,
        KF = FF.beatFade,
        sF = FF.bounce,
        AF = FF.shake,
        uF = FF.flash,
        iF = FF.spin,
        oF = FF.spinPulse,
        rF = FF.spinReverse,
        kF = FF.pulse,
        QF = FF.fixedWidth,
        YF = FF.inverse,
        BF = FF.border,
        JF = FF.listItem,
        SF = FF.flip,
        VF = FF.size,
        tF = FF.rotation,
        RF = FF.pull,
        pF = FF.swapOpacity,
        fF = FF.rotateBy,
        MF = FF.widthAuto,
        eF = function(FF, cF) {
          for (var IF = GF(FF.split("-"), 2), KF = IF[0], sF = IF[1], AF = GF(cF.split("-"), 2), uF = AF[0], iF = AF[1], bF = KF.split("."), oF = uF.split("."), rF = 0; rF < Math.max(bF.length, oF.length); rF++) {
            var kF = bF[rF] || "0",
              QF = oF[rF] || "0",
              YF = parseInt(kF, 10),
              zF = parseInt(QF, 10);
            if (YF !== zF) return YF > zF
          }
          for (var BF = 0; BF < Math.max(bF.length, oF.length); BF++) {
            var JF = bF[BF] || "0",
              SF = oF[BF] || "0";
            if (JF !== SF && JF.length !== SF.length) return JF.length < SF.length
          }
          return !(sF && !iF)
        }(zF, "7.0.0"),
        DF = bF(bF(bF(bF(bF(bF({
          "fa-beat": cF,
          "fa-fade": IF,
          "fa-beat-fade": KF,
          "fa-bounce": sF,
          "fa-shake": AF,
          "fa-flash": uF,
          "fa-spin": iF,
          "fa-spin-reverse": rF,
          "fa-spin-pulse": oF,
          "fa-pulse": kF,
          "fa-fw": QF,
          "fa-inverse": YF,
          "fa-border": BF,
          "fa-li": JF,
          "fa-flip": !0 === SF,
          "fa-flip-horizontal": "horizontal" === SF || "both" === SF,
          "fa-flip-vertical": "vertical" === SF || "both" === SF
        }, "fa-".concat(VF), "undefined" !== typeof VF && null !== VF), "fa-rotate-".concat(tF), "undefined" !== typeof tF && null !== tF && 0 !== tF), "fa-pull-".concat(RF), "undefined" !== typeof RF && null !== RF), "fa-swap-opacity", pF), "fa-rotate-by", eF && fF), "fa-width-auto", eF && MF);
      return Object.keys(DF).map((function(FF) {
        return DF[FF] ? FF : null
      })).filter((function(FF) {
        return FF
      }))
    }

    function SF(FF) {
      return cF = FF, (cF -= 0) === cF ? FF : (FF = FF.replace(/[\-_\s]+(.)?/g, (function(FF, cF) {
        return cF ? cF.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + FF.substr(1);
      var cF
    }
    var VF = ["style"];
    var tF = !1;
    try {
      tF = !0
    } catch (DF) {}

    function RF(FF) {
      return FF && "object" === QF(FF) && FF.prefix && FF.iconName && FF.icon ? FF : KF.parse.icon ? KF.parse.icon(FF) : null === FF ? null : FF && "object" === QF(FF) && FF.prefix && FF.iconName ? FF : Array.isArray(FF) && 2 === FF.length ? {
        prefix: FF[0],
        iconName: FF[1]
      } : "string" === typeof FF ? {
        prefix: "fas",
        iconName: FF
      } : void 0
    }

    function pF(FF, cF) {
      return Array.isArray(cF) && cF.length > 0 || !Array.isArray(cF) && cF ? bF({}, FF, cF) : {}
    }
    var fF = {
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
      MF = uF.forwardRef((function(FF, cF) {
        var IF = rF(rF({}, fF), FF),
          sF = IF.icon,
          AF = IF.mask,
          uF = IF.symbol,
          iF = IF.className,
          bF = IF.title,
          oF = IF.titleId,
          GF = IF.maskId,
          QF = RF(sF),
          YF = pF("classes", [].concat(kF(JF(IF)), kF((iF || "").split(" ")))),
          zF = pF("transform", "string" === typeof IF.transform ? KF.parse.transform(IF.transform) : IF.transform),
          BF = pF("mask", RF(AF)),
          SF = (0, KF.icon)(QF, rF(rF(rF(rF({}, YF), zF), BF), {}, {
            symbol: uF,
            title: bF,
            titleId: oF,
            maskId: GF
          }));
        if (!SF) return function() {
          var FF;
          !tF && console && "function" === typeof console.error && (FF = console).error.apply(FF, arguments)
        }("Could not find icon", QF), null;
        var VF = SF.abstract,
          MF = {
            ref: cF
          };
        return Object.keys(IF).forEach((function(FF) {
          fF.hasOwnProperty(FF) || (MF[FF] = IF[FF])
        })), eF(VF[0], MF)
      }));
    MF.displayName = "FontAwesomeIcon", MF.propTypes = {
      beat: AF().bool,
      border: AF().bool,
      beatFade: AF().bool,
      bounce: AF().bool,
      className: AF().string,
      fade: AF().bool,
      flash: AF().bool,
      mask: AF().oneOfType([AF().object, AF().array, AF().string]),
      maskId: AF().string,
      fixedWidth: AF().bool,
      inverse: AF().bool,
      flip: AF().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: AF().oneOfType([AF().object, AF().array, AF().string]),
      listItem: AF().bool,
      pull: AF().oneOf(["right", "left"]),
      pulse: AF().bool,
      rotation: AF().oneOf([0, 90, 180, 270]),
      rotateBy: AF().bool,
      shake: AF().bool,
      size: AF().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: AF().bool,
      spinPulse: AF().bool,
      spinReverse: AF().bool,
      symbol: AF().oneOfType([AF().bool, AF().string]),
      title: AF().string,
      titleId: AF().string,
      transform: AF().oneOfType([AF().string, AF().object]),
      swapOpacity: AF().bool,
      widthAuto: AF().bool
    };
    var eF = function FF(cF, IF) {
      var KF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof IF) return IF;
      var sF = (IF.children || []).map((function(IF) {
          return FF(cF, IF)
        })),
        AF = Object.keys(IF.attributes || {}).reduce((function(FF, cF) {
          var KF = IF.attributes[cF];
          switch (cF) {
            case "class":
              FF.attrs.className = KF, delete IF.attributes.class;
              break;
            case "style":
              FF.attrs.style = KF.split(";").map((function(FF) {
                return FF.trim()
              })).filter((function(FF) {
                return FF
              })).reduce((function(FF, cF) {
                var IF, KF = cF.indexOf(":"),
                  sF = SF(cF.slice(0, KF)),
                  AF = cF.slice(KF + 1).trim();
                return sF.startsWith("webkit") ? FF[(IF = sF, IF.charAt(0).toUpperCase() + IF.slice(1))] = AF : FF[sF] = AF, FF
              }), {});
              break;
            default:
              0 === cF.indexOf("aria-") || 0 === cF.indexOf("data-") ? FF.attrs[cF.toLowerCase()] = KF : FF.attrs[SF(cF)] = KF
          }
          return FF
        }), {
          attrs: {}
        }),
        uF = KF.style,
        iF = void 0 === uF ? {} : uF,
        bF = function(FF, cF) {
          if (null == FF) return {};
          var IF, KF, sF = function(FF, cF) {
            if (null == FF) return {};
            var IF = {};
            for (var KF in FF)
              if ({}.hasOwnProperty.call(FF, KF)) {
                if (-1 !== cF.indexOf(KF)) continue;
                IF[KF] = FF[KF]
              } return IF
          }(FF, cF);
          if (Object.getOwnPropertySymbols) {
            var AF = Object.getOwnPropertySymbols(FF);
            for (KF = 0; KF < AF.length; KF++) IF = AF[KF], -1 === cF.indexOf(IF) && {}.propertyIsEnumerable.call(FF, IF) && (sF[IF] = FF[IF])
          }
          return sF
        }(KF, VF);
      return AF.attrs.style = rF(rF({}, AF.attrs.style), iF), cF.apply(void 0, [IF.tag, rF(rF({}, AF.attrs), bF)].concat(kF(sF)))
    }.bind(null, uF.createElement)
  },
  6683: (FF, cF, IF) => {
    var KF = IF(6690);

    function sF() {}

    function AF() {}
    AF.resetWarningCache = sF, FF.exports = function() {
      function FF(FF, cF, IF, sF, AF, uF) {
        if (uF !== KF) {
          var iF = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw iF.name = "Invariant Violation", iF
        }
      }

      function cF() {
        return FF
      }
      FF.isRequired = FF;
      var IF = {
        array: FF,
        bigint: FF,
        bool: FF,
        func: FF,
        number: FF,
        object: FF,
        string: FF,
        symbol: FF,
        any: FF,
        arrayOf: cF,
        element: FF,
        elementType: FF,
        instanceOf: cF,
        node: FF,
        objectOf: cF,
        oneOf: cF,
        oneOfType: cF,
        shape: cF,
        exact: cF,
        checkPropTypes: AF,
        resetWarningCache: sF
      };
      return IF.PropTypes = IF, IF
    }
  },
  6678: (FF, cF, IF) => {
    FF.exports = IF(6683)()
  },
  6690: FF => {
    FF.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  8556: (FF, cF, IF) => {
    function KF(FF, cF) {
      (null == cF || cF > FF.length) && (cF = FF.length);
      for (var IF = 0, KF = Array(cF); IF < cF; IF++) KF[IF] = FF[IF];
      return KF
    }

    function sF(FF, cF) {
      for (var IF = 0; IF < cF.length; IF++) {
        var KF = cF[IF];
        KF.enumerable = KF.enumerable || !1, KF.configurable = !0, "value" in KF && (KF.writable = !0), Object.defineProperty(FF, GF(KF.key), KF)
      }
    }

    function AF(FF, cF) {
      var IF = "undefined" != typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
      if (!IF) {
        if (Array.isArray(FF) || (IF = QF(FF)) || cF && FF && "number" == typeof FF.length) {
          IF && (FF = IF);
          var KF = 0,
            sF = function() {};
          return {
            s: sF,
            n: function() {
              return KF >= FF.length ? {
                done: !0
              } : {
                done: !1,
                value: FF[KF++]
              }
            },
            e: function(FF) {
              throw FF
            },
            f: sF
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var AF, uF = !0,
        iF = !1;
      return {
        s: function() {
          IF = IF.call(FF)
        },
        n: function() {
          var FF = IF.next();
          return uF = FF.done, FF
        },
        e: function(FF) {
          iF = !0, AF = FF
        },
        f: function() {
          try {
            uF || null == IF.return || IF.return()
          } finally {
            if (iF) throw AF
          }
        }
      }
    }

    function uF(FF, cF, IF) {
      return (cF = GF(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function iF(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function bF(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? iF(Object(IF), !0).forEach((function(cF) {
          uF(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : iF(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function oF(FF, cF) {
      return function(FF) {
        if (Array.isArray(FF)) return FF
      }(FF) || function(FF, cF) {
        var IF = null == FF ? null : "undefined" != typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
        if (null != IF) {
          var KF, sF, AF, uF, iF = [],
            bF = !0,
            oF = !1;
          try {
            if (AF = (IF = IF.call(FF)).next, 0 === cF) {
              if (Object(IF) !== IF) return;
              bF = !1
            } else
              for (; !(bF = (KF = AF.call(IF)).done) && (iF.push(KF.value), iF.length !== cF); bF = !0);
          } catch (FF) {
            oF = !0, sF = FF
          } finally {
            try {
              if (!bF && null != IF.return && (uF = IF.return(), Object(uF) !== uF)) return
            } finally {
              if (oF) throw sF
            }
          }
          return iF
        }
      }(FF, cF) || QF(FF, cF) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function rF(FF) {
      return function(FF) {
        if (Array.isArray(FF)) return KF(FF)
      }(FF) || function(FF) {
        if ("undefined" != typeof Symbol && null != FF[Symbol.iterator] || null != FF["@@iterator"]) return Array.from(FF)
      }(FF) || QF(FF) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function GF(FF) {
      var cF = function(FF, cF) {
        if ("object" != typeof FF || !FF) return FF;
        var IF = FF[Symbol.toPrimitive];
        if (void 0 !== IF) {
          var KF = IF.call(FF, cF || "default");
          if ("object" != typeof KF) return KF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === cF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == typeof cF ? cF : cF + ""
    }

    function kF(FF) {
      return kF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, kF(FF)
    }

    function QF(FF, cF) {
      if (FF) {
        if ("string" == typeof FF) return KF(FF, cF);
        var IF = {}.toString.call(FF).slice(8, -1);
        return "Object" === IF && FF.constructor && (IF = FF.constructor.name), "Map" === IF || "Set" === IF ? Array.from(FF) : "Arguments" === IF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(IF) ? KF(FF, cF) : void 0
      }
    }
    IF.r(cF), IF.d(cF, {
      api: () => EI,
      config: () => Is,
      counter: () => Gs,
      dom: () => ss,
      findIconDefinition: () => us,
      icon: () => bs,
      layer: () => os,
      library: () => Ks,
      noAuto: () => cs,
      parse: () => As,
      text: () => rs,
      toHtml: () => is
    });
    var YF = function() {},
      zF = {},
      BF = {},
      JF = null,
      SF = {
        mark: YF,
        measure: YF
      };
    try {
      "undefined" !== typeof window && (zF = window), "undefined" !== typeof document && (BF = document), "undefined" !== typeof MutationObserver && (JF = MutationObserver), "undefined" !== typeof performance && (SF = performance)
    } catch (mF) {}
    var VF, tF, RF = (zF.navigator || {}).userAgent,
      pF = void 0 === RF ? "" : RF,
      fF = zF,
      MF = BF,
      eF = JF,
      DF = SF,
      LF = (fF.document, !!MF.documentElement && !!MF.head && "function" === typeof MF.addEventListener && "function" === typeof MF.createElement),
      CF = ~pF.indexOf("MSIE") || ~pF.indexOf("Trident/"),
      xF = {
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
      aF = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      qF = "classic",
      PF = "duotone",
      TF = "sharp",
      dF = "sharp-duotone",
      XF = "chisel",
      yF = "etch",
      lF = "graphite",
      HF = "jelly",
      OF = "jelly-duo",
      UF = "jelly-fill",
      hF = "notdog",
      mF = "notdog-duo",
      nF = "slab",
      ZF = "slab-press",
      jF = "thumbprint",
      NF = "utility",
      wF = "utility-duo",
      EF = "utility-fill",
      gF = "whiteboard",
      WF = [qF, PF, TF, dF, XF, yF, lF, HF, OF, UF, hF, mF, nF, ZF, jF, NF, wF, EF, gF],
      vF = (uF(uF(uF(uF(uF(uF(uF(uF(uF(uF(VF = {}, qF, "Classic"), PF, "Duotone"), TF, "Sharp"), dF, "Sharp Duotone"), XF, "Chisel"), yF, "Etch"), lF, "Graphite"), HF, "Jelly"), OF, "Jelly Duo"), UF, "Jelly Fill"), uF(uF(uF(uF(uF(uF(uF(uF(uF(VF, hF, "Notdog"), mF, "Notdog Duo"), nF, "Slab"), ZF, "Slab Press"), jF, "Thumbprint"), NF, "Utility"), wF, "Utility Duo"), EF, "Utility Fill"), gF, "Whiteboard"), new Map([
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
      Fc = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      cc = {
        fak: "kit",
        "fa-kit": "kit"
      },
      Ic = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      Kc = (uF(uF({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      sc = {
        "kit-duotone": "fakd"
      },
      Ac = "duotone-group",
      uc = "swap-opacity",
      ic = "primary",
      bc = "secondary",
      oc = (uF(uF(uF(uF(uF(uF(uF(uF(uF(uF(tF = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), uF(uF(uF(uF(uF(uF(uF(uF(uF(tF, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), uF(uF({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      rc = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      Gc = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      kc = Gc.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      Qc = [].concat(rF(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", Ac, uc, ic, bc]).concat(Gc.map((function(FF) {
        return "".concat(FF, "x")
      }))).concat(kc.map((function(FF) {
        return "w-".concat(FF)
      }))),
      Yc = "___FONT_AWESOME___",
      zc = "svg-inline--fa",
      Bc = "data-fa-i2svg",
      Jc = "data-fa-pseudo-element",
      Sc = "data-prefix",
      Vc = "data-icon",
      tc = "fontawesome-i2svg",
      Rc = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      pc = ["::before", "::after", ":before", ":after"],
      fc = function() {
        try {
          return !0
        } catch (FF) {
          return !1
        }
      }();

    function Mc(FF) {
      return new Proxy(FF, {
        get: function(FF, cF) {
          return cF in FF ? FF[cF] : FF[qF]
        }
      })
    }
    var ec = bF({}, xF);
    ec[qF] = bF(bF(bF(bF({}, {
      "fa-duotone": "duotone"
    }), xF[qF]), cc), Ic);
    var Dc = Mc(ec),
      Lc = bF({}, {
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
    Lc[qF] = bF(bF(bF(bF({}, {
      duotone: "fad"
    }), Lc[qF]), Kc), sc);
    var Cc = Mc(Lc),
      xc = bF({}, oc);
    xc[qF] = bF(bF({}, xc[qF]), {
      fak: "fa-kit"
    });
    var ac = Mc(xc),
      qc = bF({}, {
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
    qc[qF] = bF(bF({}, qc[qF]), {
      "fa-kit": "fak"
    });
    Mc(qc);
    var Pc = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      Tc = "fa-layers-text",
      dc = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      Xc = (Mc(bF({}, {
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
      yc = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      lc = [].concat(rF(["kit"]), rF(Qc)),
      Hc = fF.FontAwesomeConfig || {};
    if (MF && "function" === typeof MF.querySelector) {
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
      ].forEach((function(FF) {
        var cF = oF(FF, 2),
          IF = cF[0],
          KF = cF[1],
          sF = function(FF) {
            return "" === FF || "false" !== FF && ("true" === FF || FF)
          }(function(FF) {
            var cF = MF.querySelector("script[" + FF + "]");
            if (cF) return cF.getAttribute(FF)
          }(IF));
        void 0 !== sF && null !== sF && (Hc[KF] = sF)
      }))
    }
    var Oc = {
      styleDefault: "solid",
      familyDefault: qF,
      cssPrefix: "fa",
      replacementClass: zc,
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
    Hc.familyPrefix && (Hc.cssPrefix = Hc.familyPrefix);
    var Uc = bF(bF({}, Oc), Hc);
    Uc.autoReplaceSvg || (Uc.observeMutations = !1);
    var hc = {};
    Object.keys(Oc).forEach((function(FF) {
      Object.defineProperty(hc, FF, {
        enumerable: !0,
        set: function(cF) {
          Uc[FF] = cF, mc.forEach((function(FF) {
            return FF(hc)
          }))
        },
        get: function() {
          return Uc[FF]
        }
      })
    })), Object.defineProperty(hc, "familyPrefix", {
      enumerable: !0,
      set: function(FF) {
        Uc.cssPrefix = FF, mc.forEach((function(FF) {
          return FF(hc)
        }))
      },
      get: function() {
        return Uc.cssPrefix
      }
    }), fF.FontAwesomeConfig = hc;
    var mc = [];
    var nc = 16,
      Zc = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function jc() {
      for (var FF = 12, cF = ""; FF-- > 0;) cF += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return cF
    }

    function Nc(FF) {
      for (var cF = [], IF = (FF || []).length >>> 0; IF--;) cF[IF] = FF[IF];
      return cF
    }

    function wc(FF) {
      return FF.classList ? Nc(FF.classList) : (FF.getAttribute("class") || "").split(" ").filter((function(FF) {
        return FF
      }))
    }

    function Ec(FF) {
      return "".concat(FF).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function gc(FF) {
      return Object.keys(FF || {}).reduce((function(cF, IF) {
        return cF + "".concat(IF, ": ").concat(FF[IF].trim(), ";")
      }), "")
    }

    function Wc(FF) {
      return FF.size !== Zc.size || FF.x !== Zc.x || FF.y !== Zc.y || FF.rotate !== Zc.rotate || FF.flipX || FF.flipY
    }

    function vc() {
      var FF = "fa",
        cF = zc,
        IF = hc.cssPrefix,
        KF = hc.replacementClass,
        sF = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (IF !== FF || KF !== cF) {
        var AF = new RegExp("\\.".concat(FF, "\\-"), "g"),
          uF = new RegExp("\\--".concat(FF, "\\-"), "g"),
          iF = new RegExp("\\.".concat(cF), "g");
        sF = sF.replace(AF, ".".concat(IF, "-")).replace(uF, "--".concat(IF, "-")).replace(iF, ".".concat(KF))
      }
      return sF
    }
    var FI = !1;

    function cI() {
      hc.autoAddCss && !FI && (! function(FF) {
        if (FF && LF) {
          var cF = MF.createElement("style");
          cF.setAttribute("type", "text/css"), cF.innerHTML = FF;
          for (var IF = MF.head.childNodes, KF = null, sF = IF.length - 1; sF > -1; sF--) {
            var AF = IF[sF],
              uF = (AF.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(uF) > -1 && (KF = AF)
          }
          MF.head.insertBefore(cF, KF)
        }
      }(vc()), FI = !0)
    }
    var II = {
        mixout: function() {
          return {
            dom: {
              css: vc,
              insertCss: cI
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              cI()
            },
            beforeI2svg: function() {
              cI()
            }
          }
        }
      },
      KI = fF || {};
    KI[Yc] || (KI[Yc] = {}), KI[Yc].styles || (KI[Yc].styles = {}), KI[Yc].hooks || (KI[Yc].hooks = {}), KI[Yc].shims || (KI[Yc].shims = []);
    var sI = KI[Yc],
      AI = [],
      uI = function() {
        MF.removeEventListener("DOMContentLoaded", uI), iI = 1, AI.map((function(FF) {
          return FF()
        }))
      },
      iI = !1;

    function bI(FF) {
      var cF = FF.tag,
        IF = FF.attributes,
        KF = void 0 === IF ? {} : IF,
        sF = FF.children,
        AF = void 0 === sF ? [] : sF;
      return "string" === typeof FF ? Ec(FF) : "<".concat(cF, " ").concat(function(FF) {
        return Object.keys(FF || {}).reduce((function(cF, IF) {
          return cF + "".concat(IF, '="').concat(Ec(FF[IF]), '" ')
        }), "").trim()
      }(KF), ">").concat(AF.map(bI).join(""), "</").concat(cF, ">")
    }

    function oI(FF, cF, IF) {
      if (FF && FF[cF] && FF[cF][IF]) return {
        prefix: cF,
        iconName: IF,
        icon: FF[cF][IF]
      }
    }
    LF && ((iI = (MF.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(MF.readyState)) || MF.addEventListener("DOMContentLoaded", uI));
    var rI = function(FF, cF, IF, KF) {
      var sF, AF, uF, iF = Object.keys(FF),
        bF = iF.length,
        oF = void 0 !== KF ? function(FF, cF) {
          return function(IF, KF, sF, AF) {
            return FF.call(cF, IF, KF, sF, AF)
          }
        }(cF, KF) : cF;
      for (void 0 === IF ? (sF = 1, uF = FF[iF[0]]) : (sF = 0, uF = IF); sF < bF; sF++) uF = oF(uF, FF[AF = iF[sF]], AF, FF);
      return uF
    };

    function GI(FF) {
      return 1 !== rF(FF).length ? null : FF.codePointAt(0).toString(16)
    }

    function kI(FF) {
      return Object.keys(FF).reduce((function(cF, IF) {
        var KF = FF[IF];
        return !!KF.icon ? cF[KF.iconName] = KF.icon : cF[IF] = KF, cF
      }), {})
    }

    function QI(FF, cF) {
      var IF = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        KF = void 0 !== IF && IF,
        sF = kI(cF);
      "function" !== typeof sI.hooks.addPack || KF ? sI.styles[FF] = bF(bF({}, sI.styles[FF] || {}), sF) : sI.hooks.addPack(FF, kI(cF)), "fas" === FF && QI("fa", cF)
    }
    var YI = sI.styles,
      zI = sI.shims,
      BI = Object.keys(ac),
      JI = BI.reduce((function(FF, cF) {
        return FF[cF] = Object.keys(ac[cF]), FF
      }), {}),
      SI = null,
      VI = {},
      tI = {},
      RI = {},
      pI = {},
      fI = {};

    function MI(FF, cF) {
      var IF, KF = cF.split("-"),
        sF = KF[0],
        AF = KF.slice(1).join("-");
      return sF !== FF || "" === AF || (IF = AF, ~lc.indexOf(IF)) ? null : AF
    }
    var eI, DI = function() {
      var FF = function(FF) {
        return rI(YI, (function(cF, IF, KF) {
          return cF[KF] = rI(IF, FF, {}), cF
        }), {})
      };
      VI = FF((function(FF, cF, IF) {
        (cF[3] && (FF[cF[3]] = IF), cF[2]) && cF[2].filter((function(FF) {
          return "number" === typeof FF
        })).forEach((function(cF) {
          FF[cF.toString(16)] = IF
        }));
        return FF
      })), tI = FF((function(FF, cF, IF) {
        (FF[IF] = IF, cF[2]) && cF[2].filter((function(FF) {
          return "string" === typeof FF
        })).forEach((function(cF) {
          FF[cF] = IF
        }));
        return FF
      })), fI = FF((function(FF, cF, IF) {
        var KF = cF[2];
        return FF[IF] = IF, KF.forEach((function(cF) {
          FF[cF] = IF
        })), FF
      }));
      var cF = "far" in YI || hc.autoFetchSvg,
        IF = rI(zI, (function(FF, IF) {
          var KF = IF[0],
            sF = IF[1],
            AF = IF[2];
          return "far" !== sF || cF || (sF = "fas"), "string" === typeof KF && (FF.names[KF] = {
            prefix: sF,
            iconName: AF
          }), "number" === typeof KF && (FF.unicodes[KF.toString(16)] = {
            prefix: sF,
            iconName: AF
          }), FF
        }), {
          names: {},
          unicodes: {}
        });
      RI = IF.names, pI = IF.unicodes, SI = qI(hc.styleDefault, {
        family: hc.familyDefault
      })
    };

    function LI(FF, cF) {
      return (VI[FF] || {})[cF]
    }

    function CI(FF, cF) {
      return (fI[FF] || {})[cF]
    }

    function xI(FF) {
      return RI[FF] || {
        prefix: null,
        iconName: null
      }
    }

    function aI() {
      return SI
    }
    eI = function(FF) {
      SI = qI(FF.styleDefault, {
        family: hc.familyDefault
      })
    }, mc.push(eI), DI();

    function qI(FF) {
      var cF = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        IF = void 0 === cF ? qF : cF,
        KF = Dc[IF][FF];
      if (IF === PF && !FF) return "fad";
      var sF = Cc[IF][FF] || Cc[IF][KF],
        AF = FF in sI.styles ? FF : null;
      return sF || AF || null
    }

    function PI(FF) {
      return FF.sort().filter((function(FF, cF, IF) {
        return IF.indexOf(FF) === cF
      }))
    }
    var TI = rc.concat(Fc);

    function dI(FF) {
      var cF = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        IF = void 0 !== cF && cF,
        KF = null,
        sF = PI(FF.filter((function(FF) {
          return TI.includes(FF)
        }))),
        AF = PI(FF.filter((function(FF) {
          return !TI.includes(FF)
        }))),
        uF = oF(sF.filter((function(FF) {
          return KF = FF, !aF.includes(FF)
        })), 1)[0],
        iF = void 0 === uF ? null : uF,
        rF = function(FF) {
          var cF = qF,
            IF = BI.reduce((function(FF, cF) {
              return FF[cF] = "".concat(hc.cssPrefix, "-").concat(cF), FF
            }), {});
          return WF.forEach((function(KF) {
            (FF.includes(IF[KF]) || FF.some((function(FF) {
              return JI[KF].includes(FF)
            }))) && (cF = KF)
          })), cF
        }(sF),
        GF = bF(bF({}, function(FF) {
          var cF = [],
            IF = null;
          return FF.forEach((function(FF) {
            var KF = MI(hc.cssPrefix, FF);
            KF ? IF = KF : FF && cF.push(FF)
          })), {
            iconName: IF,
            rest: cF
          }
        }(AF)), {}, {
          prefix: qI(iF, {
            family: rF
          })
        });
      return bF(bF(bF({}, GF), function(FF) {
        var cF = FF.values,
          IF = FF.family,
          KF = FF.canonical,
          sF = FF.givenPrefix,
          AF = void 0 === sF ? "" : sF,
          uF = FF.styles,
          iF = void 0 === uF ? {} : uF,
          bF = FF.config,
          oF = void 0 === bF ? {} : bF,
          rF = IF === PF,
          GF = cF.includes("fa-duotone") || cF.includes("fad"),
          kF = "duotone" === oF.familyDefault,
          QF = "fad" === KF.prefix || "fa-duotone" === KF.prefix;
        !rF && (GF || kF || QF) && (KF.prefix = "fad");
        (cF.includes("fa-brands") || cF.includes("fab")) && (KF.prefix = "fab");
        if (!KF.prefix && XI.includes(IF)) {
          if (Object.keys(iF).find((function(FF) {
              return yI.includes(FF)
            })) || oF.autoFetchSvg) {
            var YF = vF.get(IF).defaultShortPrefixId;
            KF.prefix = YF, KF.iconName = CI(KF.prefix, KF.iconName) || KF.iconName
          }
        }
        "fa" !== KF.prefix && "fa" !== AF || (KF.prefix = aI() || "fas");
        return KF
      }({
        values: FF,
        family: rF,
        styles: YI,
        config: hc,
        canonical: GF,
        givenPrefix: KF
      })), function(FF, cF, IF) {
        var KF = IF.prefix,
          sF = IF.iconName;
        if (FF || !KF || !sF) return {
          prefix: KF,
          iconName: sF
        };
        var AF = "fa" === cF ? xI(sF) : {},
          uF = CI(KF, sF);
        sF = AF.iconName || uF || sF, "far" !== (KF = AF.prefix || KF) || YI.far || !YI.fas || hc.autoFetchSvg || (KF = "fas");
        return {
          prefix: KF,
          iconName: sF
        }
      }(IF, KF, GF))
    }
    var XI = WF.filter((function(FF) {
        return FF !== qF || FF !== PF
      })),
      yI = Object.keys(oc).filter((function(FF) {
        return FF !== qF
      })).map((function(FF) {
        return Object.keys(oc[FF])
      })).flat();
    var lI = function() {
        return function(FF, cF, IF) {
          return cF && sF(FF.prototype, cF), IF && sF(FF, IF), Object.defineProperty(FF, "prototype", {
            writable: !1
          }), FF
        }((function FF() {
          ! function(FF, cF) {
            if (!(FF instanceof cF)) throw new TypeError("Cannot call a class as a function")
          }(this, FF), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var FF = this, cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
            var sF = IF.reduce(this._pullDefinitions, {});
            Object.keys(sF).forEach((function(cF) {
              FF.definitions[cF] = bF(bF({}, FF.definitions[cF] || {}), sF[cF]), QI(cF, sF[cF]);
              var IF = ac[qF][cF];
              IF && QI(IF, sF[cF]), DI()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(FF, cF) {
            var IF = cF.prefix && cF.iconName && cF.icon ? {
              0: cF
            } : cF;
            return Object.keys(IF).map((function(cF) {
              var KF = IF[cF],
                sF = KF.prefix,
                AF = KF.iconName,
                uF = KF.icon,
                iF = uF[2];
              FF[sF] || (FF[sF] = {}), iF.length > 0 && iF.forEach((function(cF) {
                "string" === typeof cF && (FF[sF][cF] = uF)
              })), FF[sF][AF] = uF
            })), FF
          }
        }])
      }(),
      HI = [],
      OI = {},
      UI = {},
      hI = Object.keys(UI);

    function mI(FF, cF) {
      for (var IF = arguments.length, KF = new Array(IF > 2 ? IF - 2 : 0), sF = 2; sF < IF; sF++) KF[sF - 2] = arguments[sF];
      return (OI[FF] || []).forEach((function(FF) {
        cF = FF.apply(null, [cF].concat(KF))
      })), cF
    }

    function nI(FF) {
      for (var cF = arguments.length, IF = new Array(cF > 1 ? cF - 1 : 0), KF = 1; KF < cF; KF++) IF[KF - 1] = arguments[KF];
      (OI[FF] || []).forEach((function(FF) {
        FF.apply(null, IF)
      }))
    }

    function ZI() {
      var FF = arguments[0],
        cF = Array.prototype.slice.call(arguments, 1);
      return UI[FF] ? UI[FF].apply(null, cF) : void 0
    }

    function jI(FF) {
      "fa" === FF.prefix && (FF.prefix = "fas");
      var cF = FF.iconName,
        IF = FF.prefix || aI();
      if (cF) return cF = CI(IF, cF) || cF, oI(NI.definitions, IF, cF) || oI(sI.styles, IF, cF)
    }
    var NI = new lI,
      wI = {
        i2svg: function() {
          var FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return LF ? (nI("beforeI2svg", FF), ZI("pseudoElements2svg", FF), ZI("i2svg", FF)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var FF, cF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            IF = cF.autoReplaceSvgRoot;
          !1 === hc.autoReplaceSvg && (hc.autoReplaceSvg = !0), hc.observeMutations = !0, FF = function() {
            gI({
              autoReplaceSvgRoot: IF
            }), nI("watch", cF)
          }, LF && (iI ? setTimeout(FF, 0) : AI.push(FF))
        }
      },
      EI = {
        noAuto: function() {
          hc.autoReplaceSvg = !1, hc.observeMutations = !1, nI("noAuto")
        },
        config: hc,
        dom: wI,
        parse: {
          icon: function(FF) {
            if (null === FF) return null;
            if ("object" === kF(FF) && FF.prefix && FF.iconName) return {
              prefix: FF.prefix,
              iconName: CI(FF.prefix, FF.iconName) || FF.iconName
            };
            if (Array.isArray(FF) && 2 === FF.length) {
              var cF = 0 === FF[1].indexOf("fa-") ? FF[1].slice(3) : FF[1],
                IF = qI(FF[0]);
              return {
                prefix: IF,
                iconName: CI(IF, cF) || cF
              }
            }
            if ("string" === typeof FF && (FF.indexOf("".concat(hc.cssPrefix, "-")) > -1 || FF.match(Pc))) {
              var KF = dI(FF.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: KF.prefix || aI(),
                iconName: CI(KF.prefix, KF.iconName) || KF.iconName
              }
            }
            if ("string" === typeof FF) {
              var sF = aI();
              return {
                prefix: sF,
                iconName: CI(sF, FF) || FF
              }
            }
          }
        },
        library: NI,
        findIconDefinition: jI,
        toHtml: bI
      },
      gI = function() {
        var FF = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          cF = void 0 === FF ? MF : FF;
        (Object.keys(sI.styles).length > 0 || hc.autoFetchSvg) && LF && hc.autoReplaceSvg && EI.dom.i2svg({
          node: cF
        })
      };

    function WI(FF, cF) {
      return Object.defineProperty(FF, "abstract", {
        get: cF
      }), Object.defineProperty(FF, "html", {
        get: function() {
          return FF.abstract.map((function(FF) {
            return bI(FF)
          }))
        }
      }), Object.defineProperty(FF, "node", {
        get: function() {
          if (LF) {
            var cF = MF.createElement("div");
            return cF.innerHTML = FF.html, cF.children
          }
        }
      }), FF
    }

    function vI(FF) {
      var cF = FF.icons,
        IF = cF.main,
        KF = cF.mask,
        sF = FF.prefix,
        AF = FF.iconName,
        uF = FF.transform,
        iF = FF.symbol,
        oF = FF.maskId,
        rF = FF.extra,
        GF = FF.watchable,
        kF = void 0 !== GF && GF,
        QF = KF.found ? KF : IF,
        YF = QF.width,
        zF = QF.height,
        BF = [hc.replacementClass, AF ? "".concat(hc.cssPrefix, "-").concat(AF) : ""].filter((function(FF) {
          return -1 === rF.classes.indexOf(FF)
        })).filter((function(FF) {
          return "" !== FF || !!FF
        })).concat(rF.classes).join(" "),
        JF = {
          children: [],
          attributes: bF(bF({}, rF.attributes), {}, {
            "data-prefix": sF,
            "data-icon": AF,
            class: BF,
            role: rF.attributes.role || "img",
            viewBox: "0 0 ".concat(YF, " ").concat(zF)
          })
        };
      (function(FF) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(cF) {
          return cF in FF
        }))
      })(rF.attributes) || rF.attributes["aria-hidden"] || (JF.attributes["aria-hidden"] = "true"), kF && (JF.attributes[Bc] = "");
      var SF = bF(bF({}, JF), {}, {
          prefix: sF,
          iconName: AF,
          main: IF,
          mask: KF,
          maskId: oF,
          transform: uF,
          symbol: iF,
          styles: bF({}, rF.styles)
        }),
        VF = KF.found && IF.found ? ZI("generateAbstractMask", SF) || {
          children: [],
          attributes: {}
        } : ZI("generateAbstractIcon", SF) || {
          children: [],
          attributes: {}
        },
        tF = VF.children,
        RF = VF.attributes;
      return SF.children = tF, SF.attributes = RF, iF ? function(FF) {
        var cF = FF.prefix,
          IF = FF.iconName,
          KF = FF.children,
          sF = FF.attributes,
          AF = FF.symbol,
          uF = !0 === AF ? "".concat(cF, "-").concat(hc.cssPrefix, "-").concat(IF) : AF;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: bF(bF({}, sF), {}, {
              id: uF
            }),
            children: KF
          }]
        }]
      }(SF) : function(FF) {
        var cF = FF.children,
          IF = FF.main,
          KF = FF.mask,
          sF = FF.attributes,
          AF = FF.styles,
          uF = FF.transform;
        if (Wc(uF) && IF.found && !KF.found) {
          var iF = {
            x: IF.width / IF.height / 2,
            y: .5
          };
          sF.style = gc(bF(bF({}, AF), {}, {
            "transform-origin": "".concat(iF.x + uF.x / 16, "em ").concat(iF.y + uF.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: sF,
          children: cF
        }]
      }(SF)
    }

    function FK(FF) {
      var cF = FF.content,
        IF = FF.width,
        KF = FF.height,
        sF = FF.transform,
        AF = FF.extra,
        uF = FF.watchable,
        iF = void 0 !== uF && uF,
        oF = bF(bF({}, AF.attributes), {}, {
          class: AF.classes.join(" ")
        });
      iF && (oF[Bc] = "");
      var rF = bF({}, AF.styles);
      Wc(sF) && (rF.transform = function(FF) {
        var cF = FF.transform,
          IF = FF.width,
          KF = void 0 === IF ? 16 : IF,
          sF = FF.height,
          AF = void 0 === sF ? 16 : sF,
          uF = FF.startCentered,
          iF = void 0 !== uF && uF,
          bF = "";
        return bF += iF && CF ? "translate(".concat(cF.x / nc - KF / 2, "em, ").concat(cF.y / nc - AF / 2, "em) ") : iF ? "translate(calc(-50% + ".concat(cF.x / nc, "em), calc(-50% + ").concat(cF.y / nc, "em)) ") : "translate(".concat(cF.x / nc, "em, ").concat(cF.y / nc, "em) "), bF += "scale(".concat(cF.size / nc * (cF.flipX ? -1 : 1), ", ").concat(cF.size / nc * (cF.flipY ? -1 : 1), ") "), bF + "rotate(".concat(cF.rotate, "deg) ")
      }({
        transform: sF,
        startCentered: !0,
        width: IF,
        height: KF
      }), rF["-webkit-transform"] = rF.transform);
      var GF = gc(rF);
      GF.length > 0 && (oF.style = GF);
      var kF = [];
      return kF.push({
        tag: "span",
        attributes: oF,
        children: [cF]
      }), kF
    }
    var cK = sI.styles;

    function IK(FF) {
      var cF = FF[0],
        IF = FF[1],
        KF = oF(FF.slice(4), 1)[0];
      return {
        found: !0,
        width: cF,
        height: IF,
        icon: Array.isArray(KF) ? {
          tag: "g",
          attributes: {
            class: "".concat(hc.cssPrefix, "-").concat(yc.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(hc.cssPrefix, "-").concat(yc.SECONDARY),
              fill: "currentColor",
              d: KF[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(hc.cssPrefix, "-").concat(yc.PRIMARY),
              fill: "currentColor",
              d: KF[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: KF
          }
        }
      }
    }
    var KK = {
      found: !1,
      width: 512,
      height: 512
    };

    function sK(FF, cF) {
      var IF = cF;
      return "fa" === cF && null !== hc.styleDefault && (cF = aI()), new Promise((function(KF, sF) {
        if ("fa" === IF) {
          var AF = xI(FF) || {};
          FF = AF.iconName || FF, cF = AF.prefix || cF
        }
        if (FF && cF && cK[cF] && cK[cF][FF]) return KF(IK(cK[cF][FF]));
        ! function(FF, cF) {
          fc || hc.showMissingIcons || !FF || console.error('Icon with name "'.concat(FF, '" and prefix "').concat(cF, '" is missing.'))
        }(FF, cF), KF(bF(bF({}, KK), {}, {
          icon: hc.showMissingIcons && FF && ZI("missingIconAbstract") || {}
        }))
      }))
    }
    var AK = function() {},
      uK = hc.measurePerformance && DF && DF.mark && DF.measure ? DF : {
        mark: AK,
        measure: AK
      },
      iK = 'FA "7.2.0"',
      bK = function(FF) {
        uK.mark("".concat(iK, " ").concat(FF, " ends")), uK.measure("".concat(iK, " ").concat(FF), "".concat(iK, " ").concat(FF, " begins"), "".concat(iK, " ").concat(FF, " ends"))
      },
      oK = function(FF) {
        return uK.mark("".concat(iK, " ").concat(FF, " begins")),
          function() {
            return bK(FF)
          }
      },
      rK = function() {};

    function GK(FF) {
      return "string" === typeof(FF.getAttribute ? FF.getAttribute(Bc) : null)
    }

    function kK(FF) {
      return MF.createElementNS("http://www.w3.org/2000/svg", FF)
    }

    function QK(FF) {
      return MF.createElement(FF)
    }

    function YK(FF) {
      var cF = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        IF = void 0 === cF ? "svg" === FF.tag ? kK : QK : cF;
      if ("string" === typeof FF) return MF.createTextNode(FF);
      var KF = IF(FF.tag);
      return Object.keys(FF.attributes || []).forEach((function(cF) {
        KF.setAttribute(cF, FF.attributes[cF])
      })), (FF.children || []).forEach((function(FF) {
        KF.appendChild(YK(FF, {
          ceFn: IF
        }))
      })), KF
    }
    var zK = {
      replace: function(FF) {
        var cF = FF[0];
        if (cF.parentNode)
          if (FF[1].forEach((function(FF) {
              cF.parentNode.insertBefore(YK(FF), cF)
            })), null === cF.getAttribute(Bc) && hc.keepOriginalSource) {
            var IF = MF.createComment(function(FF) {
              var cF = " ".concat(FF.outerHTML, " ");
              return "".concat(cF, "Font Awesome fontawesome.com ")
            }(cF));
            cF.parentNode.replaceChild(IF, cF)
          } else cF.remove()
      },
      nest: function(FF) {
        var cF = FF[0],
          IF = FF[1];
        if (~wc(cF).indexOf(hc.replacementClass)) return zK.replace(FF);
        var KF = new RegExp("".concat(hc.cssPrefix, "-.*"));
        if (delete IF[0].attributes.id, IF[0].attributes.class) {
          var sF = IF[0].attributes.class.split(" ").reduce((function(FF, cF) {
            return cF === hc.replacementClass || cF.match(KF) ? FF.toSvg.push(cF) : FF.toNode.push(cF), FF
          }), {
            toNode: [],
            toSvg: []
          });
          IF[0].attributes.class = sF.toSvg.join(" "), 0 === sF.toNode.length ? cF.removeAttribute("class") : cF.setAttribute("class", sF.toNode.join(" "))
        }
        var AF = IF.map((function(FF) {
          return bI(FF)
        })).join("\n");
        cF.setAttribute(Bc, ""), cF.innerHTML = AF
      }
    };

    function BK(FF) {
      FF()
    }

    function JK(FF, cF) {
      var IF = "function" === typeof cF ? cF : rK;
      if (0 === FF.length) IF();
      else {
        var KF = BK;
        "async" === hc.mutateApproach && (KF = fF.requestAnimationFrame || BK), KF((function() {
          var cF = !0 === hc.autoReplaceSvg ? zK.replace : zK[hc.autoReplaceSvg] || zK.replace,
            KF = oK("mutate");
          FF.map(cF), KF(), IF()
        }))
      }
    }
    var SK = !1;

    function VK() {
      SK = !0
    }

    function tK() {
      SK = !1
    }
    var RK = null;

    function pK(FF) {
      if (eF && hc.observeMutations) {
        var cF = FF.treeCallback,
          IF = void 0 === cF ? rK : cF,
          KF = FF.nodeCallback,
          sF = void 0 === KF ? rK : KF,
          AF = FF.pseudoElementsCallback,
          uF = void 0 === AF ? rK : AF,
          iF = FF.observeMutationsRoot,
          bF = void 0 === iF ? MF : iF;
        RK = new eF((function(FF) {
          if (!SK) {
            var cF = aI();
            Nc(FF).forEach((function(FF) {
              if ("childList" === FF.type && FF.addedNodes.length > 0 && !GK(FF.addedNodes[0]) && (hc.searchPseudoElements && uF(FF.target), IF(FF.target)), "attributes" === FF.type && FF.target.parentNode && hc.searchPseudoElements && uF([FF.target], !0), "attributes" === FF.type && GK(FF.target) && ~Xc.indexOf(FF.attributeName))
                if ("class" === FF.attributeName && function(FF) {
                    var cF = FF.getAttribute ? FF.getAttribute(Sc) : null,
                      IF = FF.getAttribute ? FF.getAttribute(Vc) : null;
                    return cF && IF
                  }(FF.target)) {
                  var KF = dI(wc(FF.target)),
                    AF = KF.prefix,
                    iF = KF.iconName;
                  FF.target.setAttribute(Sc, AF || cF), iF && FF.target.setAttribute(Vc, iF)
                } else(bF = FF.target) && bF.classList && bF.classList.contains && bF.classList.contains(hc.replacementClass) && sF(FF.target);
              var bF
            }))
          }
        })), LF && RK.observe(bF, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function fK(FF) {
      var cF, IF, KF = FF.getAttribute("data-prefix"),
        sF = FF.getAttribute("data-icon"),
        AF = void 0 !== FF.innerText ? FF.innerText.trim() : "",
        uF = dI(wc(FF));
      return uF.prefix || (uF.prefix = aI()), KF && sF && (uF.prefix = KF, uF.iconName = sF), uF.iconName && uF.prefix || (uF.prefix && AF.length > 0 && (uF.iconName = (cF = uF.prefix, IF = FF.innerText, (tI[cF] || {})[IF] || LI(uF.prefix, GI(FF.innerText)))), !uF.iconName && hc.autoFetchSvg && FF.firstChild && FF.firstChild.nodeType === Node.TEXT_NODE && (uF.iconName = FF.firstChild.data)), uF
    }

    function MK(FF) {
      var cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        IF = fK(FF),
        KF = IF.iconName,
        sF = IF.prefix,
        AF = IF.rest,
        uF = function(FF) {
          return Nc(FF.attributes).reduce((function(FF, cF) {
            return "class" !== FF.name && "style" !== FF.name && (FF[cF.name] = cF.value), FF
          }), {})
        }(FF),
        iF = mI("parseNodeAttributes", {}, FF),
        oF = cF.styleParser ? function(FF) {
          var cF = FF.getAttribute("style"),
            IF = [];
          return cF && (IF = cF.split(";").reduce((function(FF, cF) {
            var IF = cF.split(":"),
              KF = IF[0],
              sF = IF.slice(1);
            return KF && sF.length > 0 && (FF[KF] = sF.join(":").trim()), FF
          }), {})), IF
        }(FF) : [];
      return bF({
        iconName: KF,
        prefix: sF,
        transform: Zc,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: AF,
          styles: oF,
          attributes: uF
        }
      }, iF)
    }
    var eK = sI.styles;

    function DK(FF) {
      var cF = "nest" === hc.autoReplaceSvg ? MK(FF, {
        styleParser: !1
      }) : MK(FF);
      return ~cF.extra.classes.indexOf(Tc) ? ZI("generateLayersText", FF, cF) : ZI("generateSvgReplacementMutation", FF, cF)
    }

    function LK(FF) {
      var cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!LF) return Promise.resolve();
      var IF = MF.documentElement.classList,
        KF = function(FF) {
          return IF.add("".concat(tc, "-").concat(FF))
        },
        sF = function(FF) {
          return IF.remove("".concat(tc, "-").concat(FF))
        },
        AF = hc.autoFetchSvg ? [].concat(rF(Fc), rF(rc)) : aF.concat(Object.keys(eK));
      AF.includes("fa") || AF.push("fa");
      var uF = [".".concat(Tc, ":not([").concat(Bc, "])")].concat(AF.map((function(FF) {
        return ".".concat(FF, ":not([").concat(Bc, "])")
      }))).join(", ");
      if (0 === uF.length) return Promise.resolve();
      var iF = [];
      try {
        iF = Nc(FF.querySelectorAll(uF))
      } catch (GF) {}
      if (!(iF.length > 0)) return Promise.resolve();
      KF("pending"), sF("complete");
      var bF = oK("onTree"),
        oF = iF.reduce((function(FF, cF) {
          try {
            var IF = DK(cF);
            IF && FF.push(IF)
          } catch (GF) {
            fc || "MissingIcon" === GF.name && console.error(GF)
          }
          return FF
        }), []);
      return new Promise((function(FF, IF) {
        Promise.all(oF).then((function(IF) {
          JK(IF, (function() {
            KF("active"), KF("complete"), sF("pending"), "function" === typeof cF && cF(), bF(), FF()
          }))
        })).catch((function(FF) {
          bF(), IF(FF)
        }))
      }))
    }

    function CK(FF) {
      var cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      DK(FF).then((function(FF) {
        FF && JK([FF], cF)
      }))
    }
    var xK = function(FF) {
        var cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          IF = cF.transform,
          KF = void 0 === IF ? Zc : IF,
          sF = cF.symbol,
          AF = void 0 !== sF && sF,
          uF = cF.mask,
          iF = void 0 === uF ? null : uF,
          oF = cF.maskId,
          rF = void 0 === oF ? null : oF,
          GF = cF.classes,
          kF = void 0 === GF ? [] : GF,
          QF = cF.attributes,
          YF = void 0 === QF ? {} : QF,
          zF = cF.styles,
          BF = void 0 === zF ? {} : zF;
        if (FF) {
          var JF = FF.prefix,
            SF = FF.iconName,
            VF = FF.icon;
          return WI(bF({
            type: "icon"
          }, FF), (function() {
            return nI("beforeDOMElementCreation", {
              iconDefinition: FF,
              params: cF
            }), vI({
              icons: {
                main: IK(VF),
                mask: iF ? IK(iF.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: JF,
              iconName: SF,
              transform: bF(bF({}, Zc), KF),
              symbol: AF,
              maskId: rF,
              extra: {
                attributes: YF,
                styles: BF,
                classes: kF
              }
            })
          }))
        }
      },
      aK = {
        mixout: function() {
          return {
            icon: (FF = xK, function(cF) {
              var IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                KF = (cF || {}).icon ? cF : jI(cF || {}),
                sF = IF.mask;
              return sF && (sF = (sF || {}).icon ? sF : jI(sF || {})), FF(KF, bF(bF({}, IF), {}, {
                mask: sF
              }))
            })
          };
          var FF
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(FF) {
              return FF.treeCallback = LK, FF.nodeCallback = CK, FF
            }
          }
        },
        provides: function(FF) {
          FF.i2svg = function(FF) {
            var cF = FF.node,
              IF = void 0 === cF ? MF : cF,
              KF = FF.callback;
            return LK(IF, void 0 === KF ? function() {} : KF)
          }, FF.generateSvgReplacementMutation = function(FF, cF) {
            var IF = cF.iconName,
              KF = cF.prefix,
              sF = cF.transform,
              AF = cF.symbol,
              uF = cF.mask,
              iF = cF.maskId,
              bF = cF.extra;
            return new Promise((function(cF, rF) {
              Promise.all([sK(IF, KF), uF.iconName ? sK(uF.iconName, uF.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(uF) {
                var rF = oF(uF, 2),
                  GF = rF[0],
                  kF = rF[1];
                cF([FF, vI({
                  icons: {
                    main: GF,
                    mask: kF
                  },
                  prefix: KF,
                  iconName: IF,
                  transform: sF,
                  symbol: AF,
                  maskId: iF,
                  extra: bF,
                  watchable: !0
                })])
              })).catch(rF)
            }))
          }, FF.generateAbstractIcon = function(FF) {
            var cF, IF = FF.children,
              KF = FF.attributes,
              sF = FF.main,
              AF = FF.transform,
              uF = gc(FF.styles);
            return uF.length > 0 && (KF.style = uF), Wc(AF) && (cF = ZI("generateAbstractTransformGrouping", {
              main: sF,
              transform: AF,
              containerWidth: sF.width,
              iconWidth: sF.width
            })), IF.push(cF || sF.icon), {
              children: IF,
              attributes: KF
            }
          }
        }
      },
      qK = {
        mixout: function() {
          return {
            layer: function(FF) {
              var cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                IF = cF.classes,
                KF = void 0 === IF ? [] : IF;
              return WI({
                type: "layer"
              }, (function() {
                nI("beforeDOMElementCreation", {
                  assembler: FF,
                  params: cF
                });
                var IF = [];
                return FF((function(FF) {
                  Array.isArray(FF) ? FF.map((function(FF) {
                    IF = IF.concat(FF.abstract)
                  })) : IF = IF.concat(FF.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(hc.cssPrefix, "-layers")].concat(rF(KF)).join(" ")
                  },
                  children: IF
                }]
              }))
            }
          }
        }
      },
      PK = {
        mixout: function() {
          return {
            counter: function(FF) {
              var cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                IF = cF.title,
                KF = void 0 === IF ? null : IF,
                sF = cF.classes,
                AF = void 0 === sF ? [] : sF,
                uF = cF.attributes,
                iF = void 0 === uF ? {} : uF,
                oF = cF.styles,
                GF = void 0 === oF ? {} : oF;
              return WI({
                type: "counter",
                content: FF
              }, (function() {
                return nI("beforeDOMElementCreation", {
                    content: FF,
                    params: cF
                  }),
                  function(FF) {
                    var cF = FF.content,
                      IF = FF.extra,
                      KF = bF(bF({}, IF.attributes), {}, {
                        class: IF.classes.join(" ")
                      }),
                      sF = gc(IF.styles);
                    sF.length > 0 && (KF.style = sF);
                    var AF = [];
                    return AF.push({
                      tag: "span",
                      attributes: KF,
                      children: [cF]
                    }), AF
                  }({
                    content: FF.toString(),
                    title: KF,
                    extra: {
                      attributes: iF,
                      styles: GF,
                      classes: ["".concat(hc.cssPrefix, "-layers-counter")].concat(rF(AF))
                    }
                  })
              }))
            }
          }
        }
      },
      TK = {
        mixout: function() {
          return {
            text: function(FF) {
              var cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                IF = cF.transform,
                KF = void 0 === IF ? Zc : IF,
                sF = cF.classes,
                AF = void 0 === sF ? [] : sF,
                uF = cF.attributes,
                iF = void 0 === uF ? {} : uF,
                oF = cF.styles,
                GF = void 0 === oF ? {} : oF;
              return WI({
                type: "text",
                content: FF
              }, (function() {
                return nI("beforeDOMElementCreation", {
                  content: FF,
                  params: cF
                }), FK({
                  content: FF,
                  transform: bF(bF({}, Zc), KF),
                  extra: {
                    attributes: iF,
                    styles: GF,
                    classes: ["".concat(hc.cssPrefix, "-layers-text")].concat(rF(AF))
                  }
                })
              }))
            }
          }
        },
        provides: function(FF) {
          FF.generateLayersText = function(FF, cF) {
            var IF = cF.transform,
              KF = cF.extra,
              sF = null,
              AF = null;
            if (CF) {
              var uF = parseInt(getComputedStyle(FF).fontSize, 10),
                iF = FF.getBoundingClientRect();
              sF = iF.width / uF, AF = iF.height / uF
            }
            return Promise.resolve([FF, FK({
              content: FF.innerHTML,
              width: sF,
              height: AF,
              transform: IF,
              extra: KF,
              watchable: !0
            })])
          }
        }
      },
      dK = new RegExp('"', "ug"),
      XK = [1105920, 1112319],
      yK = bF(bF(bF(bF({}, {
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
      lK = Object.keys(yK).reduce((function(FF, cF) {
        return FF[cF.toLowerCase()] = yK[cF], FF
      }), {}),
      HK = Object.keys(lK).reduce((function(FF, cF) {
        var IF = lK[cF];
        return FF[cF] = IF[900] || rF(Object.entries(IF))[0][1], FF
      }), {});

    function OK(FF, cF) {
      var IF = "".concat("data-fa-pseudo-element-pending").concat(cF.replace(":", "-"));
      return new Promise((function(KF, sF) {
        if (null !== FF.getAttribute(IF)) return KF();
        var AF = Nc(FF.children).filter((function(FF) {
            return FF.getAttribute(Jc) === cF
          }))[0],
          uF = fF.getComputedStyle(FF, cF),
          iF = uF.getPropertyValue("font-family"),
          oF = iF.match(dc),
          GF = uF.getPropertyValue("font-weight"),
          kF = uF.getPropertyValue("content");
        if (AF && !oF) return FF.removeChild(AF), KF();
        if (oF && "none" !== kF && "" !== kF) {
          var QF = uF.getPropertyValue("content"),
            YF = function(FF, cF) {
              var IF = FF.replace(/^['"]|['"]$/g, "").toLowerCase(),
                KF = parseInt(cF),
                sF = isNaN(KF) ? "normal" : KF;
              return (lK[IF] || {})[sF] || HK[IF]
            }(iF, GF),
            zF = function(FF) {
              return GI(rF(FF.replace(dK, ""))[0] || "")
            }(QF),
            BF = oF[0].startsWith("FontAwesome"),
            JF = function(FF) {
              var cF = FF.getPropertyValue("font-feature-settings").includes("ss01"),
                IF = FF.getPropertyValue("content").replace(dK, ""),
                KF = IF.codePointAt(0),
                sF = KF >= XK[0] && KF <= XK[1],
                AF = 2 === IF.length && IF[0] === IF[1];
              return sF || AF || cF
            }(uF),
            SF = LI(YF, zF),
            VF = SF;
          if (BF) {
            var tF = function(FF) {
              var cF = pI[FF],
                IF = LI("fas", FF);
              return cF || (IF ? {
                prefix: "fas",
                iconName: IF
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(zF);
            tF.iconName && tF.prefix && (SF = tF.iconName, YF = tF.prefix)
          }
          if (!SF || JF || AF && AF.getAttribute(Sc) === YF && AF.getAttribute(Vc) === VF) KF();
          else {
            FF.setAttribute(IF, VF), AF && FF.removeChild(AF);
            var RF = {
                iconName: null,
                prefix: null,
                transform: Zc,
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
              pF = RF.extra;
            pF.attributes[Jc] = cF, sK(SF, YF).then((function(sF) {
              var AF = vI(bF(bF({}, RF), {}, {
                  icons: {
                    main: sF,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: YF,
                  iconName: VF,
                  extra: pF,
                  watchable: !0
                })),
                uF = MF.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === cF ? FF.insertBefore(uF, FF.firstChild) : FF.appendChild(uF), uF.outerHTML = AF.map((function(FF) {
                return bI(FF)
              })).join("\n"), FF.removeAttribute(IF), KF()
            })).catch(sF)
          }
        } else KF()
      }))
    }

    function UK(FF) {
      return Promise.all([OK(FF, "::before"), OK(FF, "::after")])
    }

    function hK(FF) {
      return FF.parentNode !== document.head && !~Rc.indexOf(FF.tagName.toUpperCase()) && !FF.getAttribute(Jc) && (!FF.parentNode || "svg" !== FF.parentNode.tagName)
    }
    var mK = function(FF) {
        return !!FF && pc.some((function(cF) {
          return FF.includes(cF)
        }))
      },
      nK = function(FF) {
        if (!FF) return [];
        var cF = new Set,
          IF = FF.split(/,(?![^()]*\))/).map((function(FF) {
            return FF.trim()
          }));
        IF = IF.flatMap((function(FF) {
          return FF.includes("(") ? FF : FF.split(",").map((function(FF) {
            return FF.trim()
          }))
        }));
        var KF, sF = AF(IF);
        try {
          for (sF.s(); !(KF = sF.n()).done;) {
            var uF = KF.value;
            if (mK(uF)) {
              var iF = pc.reduce((function(FF, cF) {
                return FF.replace(cF, "")
              }), uF);
              "" !== iF && "*" !== iF && cF.add(iF)
            }
          }
        } catch (bF) {
          sF.e(bF)
        } finally {
          sF.f()
        }
        return cF
      };

    function ZK(FF) {
      if (LF) {
        var cF;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) cF = FF;
        else if (hc.searchPseudoElementsFullScan) cF = FF.querySelectorAll("*");
        else {
          var IF, KF = new Set,
            sF = AF(document.styleSheets);
          try {
            for (sF.s(); !(IF = sF.n()).done;) {
              var uF = IF.value;
              try {
                var iF, bF = AF(uF.cssRules);
                try {
                  for (bF.s(); !(iF = bF.n()).done;) {
                    var oF, rF = iF.value,
                      GF = AF(nK(rF.selectorText));
                    try {
                      for (GF.s(); !(oF = GF.n()).done;) {
                        var kF = oF.value;
                        KF.add(kF)
                      }
                    } catch (YF) {
                      GF.e(YF)
                    } finally {
                      GF.f()
                    }
                  }
                } catch (YF) {
                  bF.e(YF)
                } finally {
                  bF.f()
                }
              } catch (zF) {
                hc.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(uF.href, " (").concat(zF.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (YF) {
            sF.e(YF)
          } finally {
            sF.f()
          }
          if (!KF.size) return;
          var QF = Array.from(KF).join(", ");
          try {
            cF = FF.querySelectorAll(QF)
          } catch (BF) {}
        }
        return new Promise((function(FF, IF) {
          var KF = Nc(cF).filter(hK).map(UK),
            sF = oK("searchPseudoElements");
          VK(), Promise.all(KF).then((function() {
            sF(), tK(), FF()
          })).catch((function() {
            sF(), tK(), IF()
          }))
        }))
      }
    }
    var jK = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(FF) {
              return FF.pseudoElementsCallback = ZK, FF
            }
          }
        },
        provides: function(FF) {
          FF.pseudoElements2svg = function(FF) {
            var cF = FF.node,
              IF = void 0 === cF ? MF : cF;
            hc.searchPseudoElements && ZK(IF)
          }
        }
      },
      NK = !1,
      wK = function(FF) {
        return FF.toLowerCase().split(" ").reduce((function(FF, cF) {
          var IF = cF.toLowerCase().split("-"),
            KF = IF[0],
            sF = IF.slice(1).join("-");
          if (KF && "h" === sF) return FF.flipX = !0, FF;
          if (KF && "v" === sF) return FF.flipY = !0, FF;
          if (sF = parseFloat(sF), isNaN(sF)) return FF;
          switch (KF) {
            case "grow":
              FF.size = FF.size + sF;
              break;
            case "shrink":
              FF.size = FF.size - sF;
              break;
            case "left":
              FF.x = FF.x - sF;
              break;
            case "right":
              FF.x = FF.x + sF;
              break;
            case "up":
              FF.y = FF.y - sF;
              break;
            case "down":
              FF.y = FF.y + sF;
              break;
            case "rotate":
              FF.rotate = FF.rotate + sF
          }
          return FF
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      EK = {
        mixout: function() {
          return {
            parse: {
              transform: function(FF) {
                return wK(FF)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(FF, cF) {
              var IF = cF.getAttribute("data-fa-transform");
              return IF && (FF.transform = wK(IF)), FF
            }
          }
        },
        provides: function(FF) {
          FF.generateAbstractTransformGrouping = function(FF) {
            var cF = FF.main,
              IF = FF.transform,
              KF = FF.containerWidth,
              sF = FF.iconWidth,
              AF = {
                transform: "translate(".concat(KF / 2, " 256)")
              },
              uF = "translate(".concat(32 * IF.x, ", ").concat(32 * IF.y, ") "),
              iF = "scale(".concat(IF.size / 16 * (IF.flipX ? -1 : 1), ", ").concat(IF.size / 16 * (IF.flipY ? -1 : 1), ") "),
              oF = "rotate(".concat(IF.rotate, " 0 0)"),
              rF = {
                outer: AF,
                inner: {
                  transform: "".concat(uF, " ").concat(iF, " ").concat(oF)
                },
                path: {
                  transform: "translate(".concat(sF / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: bF({}, rF.outer),
              children: [{
                tag: "g",
                attributes: bF({}, rF.inner),
                children: [{
                  tag: cF.icon.tag,
                  children: cF.icon.children,
                  attributes: bF(bF({}, cF.icon.attributes), rF.path)
                }]
              }]
            }
          }
        }
      },
      gK = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function WK(FF) {
      var cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return FF.attributes && (FF.attributes.fill || cF) && (FF.attributes.fill = "black"), FF
    }
    var vK = {
        hooks: function() {
          return {
            parseNodeAttributes: function(FF, cF) {
              var IF = cF.getAttribute("data-fa-mask"),
                KF = IF ? dI(IF.split(" ").map((function(FF) {
                  return FF.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return KF.prefix || (KF.prefix = aI()), FF.mask = KF, FF.maskId = cF.getAttribute("data-fa-mask-id"), FF
            }
          }
        },
        provides: function(FF) {
          FF.generateAbstractMask = function(FF) {
            var cF, IF = FF.children,
              KF = FF.attributes,
              sF = FF.main,
              AF = FF.mask,
              uF = FF.maskId,
              iF = FF.transform,
              oF = sF.width,
              rF = sF.icon,
              GF = AF.width,
              kF = AF.icon,
              QF = function(FF) {
                var cF = FF.transform,
                  IF = FF.containerWidth,
                  KF = FF.iconWidth,
                  sF = {
                    transform: "translate(".concat(IF / 2, " 256)")
                  },
                  AF = "translate(".concat(32 * cF.x, ", ").concat(32 * cF.y, ") "),
                  uF = "scale(".concat(cF.size / 16 * (cF.flipX ? -1 : 1), ", ").concat(cF.size / 16 * (cF.flipY ? -1 : 1), ") "),
                  iF = "rotate(".concat(cF.rotate, " 0 0)");
                return {
                  outer: sF,
                  inner: {
                    transform: "".concat(AF, " ").concat(uF, " ").concat(iF)
                  },
                  path: {
                    transform: "translate(".concat(KF / 2 * -1, " -256)")
                  }
                }
              }({
                transform: iF,
                containerWidth: GF,
                iconWidth: oF
              }),
              YF = {
                tag: "rect",
                attributes: bF(bF({}, gK), {}, {
                  fill: "white"
                })
              },
              zF = rF.children ? {
                children: rF.children.map(WK)
              } : {},
              BF = {
                tag: "g",
                attributes: bF({}, QF.inner),
                children: [WK(bF({
                  tag: rF.tag,
                  attributes: bF(bF({}, rF.attributes), QF.path)
                }, zF))]
              },
              JF = {
                tag: "g",
                attributes: bF({}, QF.outer),
                children: [BF]
              },
              SF = "mask-".concat(uF || jc()),
              VF = "clip-".concat(uF || jc()),
              tF = {
                tag: "mask",
                attributes: bF(bF({}, gK), {}, {
                  id: SF,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [YF, JF]
              },
              RF = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: VF
                  },
                  children: (cF = kF, "g" === cF.tag ? cF.children : [cF])
                }, tF]
              };
            return IF.push(RF, {
              tag: "rect",
              attributes: bF({
                fill: "currentColor",
                "clip-path": "url(#".concat(VF, ")"),
                mask: "url(#".concat(SF, ")")
              }, gK)
            }), {
              children: IF,
              attributes: KF
            }
          }
        }
      },
      Fs = {
        provides: function(FF) {
          var cF = !1;
          fF.matchMedia && (cF = fF.matchMedia("(prefers-reduced-motion: reduce)").matches), FF.missingIconAbstract = function() {
            var FF = [],
              IF = {
                fill: "currentColor"
              },
              KF = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            FF.push({
              tag: "path",
              attributes: bF(bF({}, IF), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var sF = bF(bF({}, KF), {}, {
                attributeName: "opacity"
              }),
              AF = {
                tag: "circle",
                attributes: bF(bF({}, IF), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return cF || AF.children.push({
              tag: "animate",
              attributes: bF(bF({}, KF), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: bF(bF({}, sF), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), FF.push(AF), FF.push({
              tag: "path",
              attributes: bF(bF({}, IF), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: cF ? [] : [{
                tag: "animate",
                attributes: bF(bF({}, sF), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), cF || FF.push({
              tag: "path",
              attributes: bF(bF({}, IF), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: bF(bF({}, sF), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: FF
            }
          }
        }
      };
    ! function(FF, cF) {
      var IF = cF.mixoutsTo;
      HI = FF, OI = {}, Object.keys(UI).forEach((function(FF) {
        -1 === hI.indexOf(FF) && delete UI[FF]
      })), HI.forEach((function(FF) {
        var cF = FF.mixout ? FF.mixout() : {};
        if (Object.keys(cF).forEach((function(FF) {
            "function" === typeof cF[FF] && (IF[FF] = cF[FF]), "object" === kF(cF[FF]) && Object.keys(cF[FF]).forEach((function(KF) {
              IF[FF] || (IF[FF] = {}), IF[FF][KF] = cF[FF][KF]
            }))
          })), FF.hooks) {
          var KF = FF.hooks();
          Object.keys(KF).forEach((function(FF) {
            OI[FF] || (OI[FF] = []), OI[FF].push(KF[FF])
          }))
        }
        FF.provides && FF.provides(UI)
      }))
    }([II, aK, qK, PK, TK, jK, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              VK(), NK = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            pK(mI("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            RK && RK.disconnect()
          },
          watch: function(FF) {
            var cF = FF.observeMutationsRoot;
            NK ? tK() : pK(mI("mutationObserverCallbacks", {
              observeMutationsRoot: cF
            }))
          }
        }
      }
    }, EK, vK, Fs, {
      hooks: function() {
        return {
          parseNodeAttributes: function(FF, cF) {
            var IF = cF.getAttribute("data-fa-symbol"),
              KF = null !== IF && ("" === IF || IF);
            return FF.symbol = KF, FF
          }
        }
      }
    }], {
      mixoutsTo: EI
    });
    var cs = EI.noAuto,
      Is = EI.config,
      Ks = EI.library,
      ss = EI.dom,
      As = EI.parse,
      us = EI.findIconDefinition,
      is = EI.toHtml,
      bs = EI.icon,
      os = EI.layer,
      rs = EI.text,
      Gs = EI.counter
  },
  8565: FF => {
    FF.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);