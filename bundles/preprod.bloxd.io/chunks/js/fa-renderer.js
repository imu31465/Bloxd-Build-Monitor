/*! For license information please see pvr3rl.fa-renderer.08b33562.chunk.js.LICENSE.txt */
export const id = 41;
export const ids = [41];
export const modules = {
  8107: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      FontAwesomeIcon: () => YF
    });
    var HF = pF(8103),
      oF = pF(6242),
      vF = pF.n(oF),
      WF = pF(51);

    function tF(FF, jF) {
      (null == jF || jF > FF.length) && (jF = FF.length);
      for (var pF = 0, HF = Array(jF); pF < jF; pF++) HF[pF] = FF[pF];
      return HF
    }

    function KF(FF, jF, pF) {
      return (jF = function(FF) {
        var jF = function(FF, jF) {
          if ("object" != typeof FF || !FF) return FF;
          var pF = FF[Symbol.toPrimitive];
          if (void 0 !== pF) {
            var HF = pF.call(FF, jF || "default");
            if ("object" != typeof HF) return HF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == typeof jF ? jF : jF + ""
      }(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function zF(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function CF(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? zF(Object(pF), !0).forEach((function(jF) {
          KF(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : zF(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function qF(FF, jF) {
      return function(FF) {
        if (Array.isArray(FF)) return FF
      }(FF) || function(FF, jF) {
        var pF = null == FF ? null : "undefined" != typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
        if (null != pF) {
          var HF, oF, vF, WF, tF = [],
            KF = !0,
            zF = !1;
          try {
            if (vF = (pF = pF.call(FF)).next, 0 === jF) {
              if (Object(pF) !== pF) return;
              KF = !1
            } else
              for (; !(KF = (HF = vF.call(pF)).done) && (tF.push(HF.value), tF.length !== jF); KF = !0);
          } catch (FF) {
            zF = !0, oF = FF
          } finally {
            try {
              if (!KF && null != pF.return && (WF = pF.return(), Object(WF) !== WF)) return
            } finally {
              if (zF) throw oF
            }
          }
          return tF
        }
      }(FF, jF) || lF(FF, jF) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function gF(FF) {
      return function(FF) {
        if (Array.isArray(FF)) return tF(FF)
      }(FF) || function(FF) {
        if ("undefined" != typeof Symbol && null != FF[Symbol.iterator] || null != FF["@@iterator"]) return Array.from(FF)
      }(FF) || lF(FF) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function iF(FF) {
      return iF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, iF(FF)
    }

    function lF(FF, jF) {
      if (FF) {
        if ("string" == typeof FF) return tF(FF, jF);
        var pF = {}.toString.call(FF).slice(8, -1);
        return "Object" === pF && FF.constructor && (pF = FF.constructor.name), "Map" === pF || "Set" === pF ? Array.from(FF) : "Arguments" === pF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(pF) ? tF(FF, jF) : void 0
      }
    }
    var sF;
    try {
      var ZF = pF(8109);
      sF = ZF.version
    } catch (QF) {
      sF = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function yF(FF) {
      var jF = FF.beat,
        pF = FF.fade,
        HF = FF.beatFade,
        oF = FF.bounce,
        vF = FF.shake,
        WF = FF.flash,
        tF = FF.spin,
        zF = FF.spinPulse,
        CF = FF.spinReverse,
        gF = FF.pulse,
        iF = FF.fixedWidth,
        lF = FF.inverse,
        ZF = FF.border,
        yF = FF.listItem,
        JF = FF.flip,
        RF = FF.size,
        DF = FF.rotation,
        hF = FF.pull,
        bF = FF.swapOpacity,
        OF = FF.rotateBy,
        YF = FF.widthAuto,
        XF = function(FF, jF) {
          for (var pF = qF(FF.split("-"), 2), HF = pF[0], oF = pF[1], vF = qF(jF.split("-"), 2), WF = vF[0], tF = vF[1], KF = HF.split("."), zF = WF.split("."), CF = 0; CF < Math.max(KF.length, zF.length); CF++) {
            var gF = KF[CF] || "0",
              iF = zF[CF] || "0",
              lF = parseInt(gF, 10),
              sF = parseInt(iF, 10);
            if (lF !== sF) return lF > sF
          }
          for (var ZF = 0; ZF < Math.max(KF.length, zF.length); ZF++) {
            var yF = KF[ZF] || "0",
              JF = zF[ZF] || "0";
            if (yF !== JF && yF.length !== JF.length) return yF.length < JF.length
          }
          return !(oF && !tF)
        }(sF, "7.0.0"),
        QF = KF(KF(KF(KF(KF(KF({
          "fa-beat": jF,
          "fa-fade": pF,
          "fa-beat-fade": HF,
          "fa-bounce": oF,
          "fa-shake": vF,
          "fa-flash": WF,
          "fa-spin": tF,
          "fa-spin-reverse": CF,
          "fa-spin-pulse": zF,
          "fa-pulse": gF,
          "fa-fw": iF,
          "fa-inverse": lF,
          "fa-border": ZF,
          "fa-li": yF,
          "fa-flip": !0 === JF,
          "fa-flip-horizontal": "horizontal" === JF || "both" === JF,
          "fa-flip-vertical": "vertical" === JF || "both" === JF
        }, "fa-".concat(RF), "undefined" !== typeof RF && null !== RF), "fa-rotate-".concat(DF), "undefined" !== typeof DF && null !== DF && 0 !== DF), "fa-pull-".concat(hF), "undefined" !== typeof hF && null !== hF), "fa-swap-opacity", bF), "fa-rotate-by", XF && OF), "fa-width-auto", XF && YF);
      return Object.keys(QF).map((function(FF) {
        return QF[FF] ? FF : null
      })).filter((function(FF) {
        return FF
      }))
    }

    function JF(FF) {
      return jF = FF, (jF -= 0) === jF ? FF : (FF = FF.replace(/[\-_\s]+(.)?/g, (function(FF, jF) {
        return jF ? jF.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + FF.substr(1);
      var jF
    }
    var RF = ["style"];
    var DF = !1;
    try {
      DF = !0
    } catch (QF) {}

    function hF(FF) {
      return FF && "object" === iF(FF) && FF.prefix && FF.iconName && FF.icon ? FF : HF.parse.icon ? HF.parse.icon(FF) : null === FF ? null : FF && "object" === iF(FF) && FF.prefix && FF.iconName ? FF : Array.isArray(FF) && 2 === FF.length ? {
        prefix: FF[0],
        iconName: FF[1]
      } : "string" === typeof FF ? {
        prefix: "fas",
        iconName: FF
      } : void 0
    }

    function bF(FF, jF) {
      return Array.isArray(jF) && jF.length > 0 || !Array.isArray(jF) && jF ? KF({}, FF, jF) : {}
    }
    var OF = {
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
      YF = WF.forwardRef((function(FF, jF) {
        var pF = CF(CF({}, OF), FF),
          oF = pF.icon,
          vF = pF.mask,
          WF = pF.symbol,
          tF = pF.className,
          KF = pF.title,
          zF = pF.titleId,
          qF = pF.maskId,
          iF = hF(oF),
          lF = bF("classes", [].concat(gF(yF(pF)), gF((tF || "").split(" ")))),
          sF = bF("transform", "string" === typeof pF.transform ? HF.parse.transform(pF.transform) : pF.transform),
          ZF = bF("mask", hF(vF)),
          JF = (0, HF.icon)(iF, CF(CF(CF(CF({}, lF), sF), ZF), {}, {
            symbol: WF,
            title: KF,
            titleId: zF,
            maskId: qF
          }));
        if (!JF) return function() {
          var FF;
          !DF && console && "function" === typeof console.error && (FF = console).error.apply(FF, arguments)
        }("Could not find icon", iF), null;
        var RF = JF.abstract,
          YF = {
            ref: jF
          };
        return Object.keys(pF).forEach((function(FF) {
          OF.hasOwnProperty(FF) || (YF[FF] = pF[FF])
        })), XF(RF[0], YF)
      }));
    YF.displayName = "FontAwesomeIcon", YF.propTypes = {
      beat: vF().bool,
      border: vF().bool,
      beatFade: vF().bool,
      bounce: vF().bool,
      className: vF().string,
      fade: vF().bool,
      flash: vF().bool,
      mask: vF().oneOfType([vF().object, vF().array, vF().string]),
      maskId: vF().string,
      fixedWidth: vF().bool,
      inverse: vF().bool,
      flip: vF().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: vF().oneOfType([vF().object, vF().array, vF().string]),
      listItem: vF().bool,
      pull: vF().oneOf(["right", "left"]),
      pulse: vF().bool,
      rotation: vF().oneOf([0, 90, 180, 270]),
      rotateBy: vF().bool,
      shake: vF().bool,
      size: vF().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: vF().bool,
      spinPulse: vF().bool,
      spinReverse: vF().bool,
      symbol: vF().oneOfType([vF().bool, vF().string]),
      title: vF().string,
      titleId: vF().string,
      transform: vF().oneOfType([vF().string, vF().object]),
      swapOpacity: vF().bool,
      widthAuto: vF().bool
    };
    var XF = function FF(jF, pF) {
      var HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof pF) return pF;
      var oF = (pF.children || []).map((function(pF) {
          return FF(jF, pF)
        })),
        vF = Object.keys(pF.attributes || {}).reduce((function(FF, jF) {
          var HF = pF.attributes[jF];
          switch (jF) {
            case "class":
              FF.attrs.className = HF, delete pF.attributes.class;
              break;
            case "style":
              FF.attrs.style = HF.split(";").map((function(FF) {
                return FF.trim()
              })).filter((function(FF) {
                return FF
              })).reduce((function(FF, jF) {
                var pF, HF = jF.indexOf(":"),
                  oF = JF(jF.slice(0, HF)),
                  vF = jF.slice(HF + 1).trim();
                return oF.startsWith("webkit") ? FF[(pF = oF, pF.charAt(0).toUpperCase() + pF.slice(1))] = vF : FF[oF] = vF, FF
              }), {});
              break;
            default:
              0 === jF.indexOf("aria-") || 0 === jF.indexOf("data-") ? FF.attrs[jF.toLowerCase()] = HF : FF.attrs[JF(jF)] = HF
          }
          return FF
        }), {
          attrs: {}
        }),
        WF = HF.style,
        tF = void 0 === WF ? {} : WF,
        KF = function(FF, jF) {
          if (null == FF) return {};
          var pF, HF, oF = function(FF, jF) {
            if (null == FF) return {};
            var pF = {};
            for (var HF in FF)
              if ({}.hasOwnProperty.call(FF, HF)) {
                if (-1 !== jF.indexOf(HF)) continue;
                pF[HF] = FF[HF]
              } return pF
          }(FF, jF);
          if (Object.getOwnPropertySymbols) {
            var vF = Object.getOwnPropertySymbols(FF);
            for (HF = 0; HF < vF.length; HF++) pF = vF[HF], -1 === jF.indexOf(pF) && {}.propertyIsEnumerable.call(FF, pF) && (oF[pF] = FF[pF])
          }
          return oF
        }(HF, RF);
      return vF.attrs.style = CF(CF({}, vF.attrs.style), tF), jF.apply(void 0, [pF.tag, CF(CF({}, vF.attrs), KF)].concat(gF(oF)))
    }.bind(null, WF.createElement)
  },
  6249: (FF, jF, pF) => {
    var HF = pF(6254);

    function oF() {}

    function vF() {}
    vF.resetWarningCache = oF, FF.exports = function() {
      function FF(FF, jF, pF, oF, vF, WF) {
        if (WF !== HF) {
          var tF = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw tF.name = "Invariant Violation", tF
        }
      }

      function jF() {
        return FF
      }
      FF.isRequired = FF;
      var pF = {
        array: FF,
        bigint: FF,
        bool: FF,
        func: FF,
        number: FF,
        object: FF,
        string: FF,
        symbol: FF,
        any: FF,
        arrayOf: jF,
        element: FF,
        elementType: FF,
        instanceOf: jF,
        node: FF,
        objectOf: jF,
        oneOf: jF,
        oneOfType: jF,
        shape: jF,
        exact: jF,
        checkPropTypes: vF,
        resetWarningCache: oF
      };
      return pF.PropTypes = pF, pF
    }
  },
  6242: (FF, jF, pF) => {
    FF.exports = pF(6249)()
  },
  6254: FF => {
    FF.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  8103: (FF, jF, pF) => {
    function HF(FF, jF) {
      (null == jF || jF > FF.length) && (jF = FF.length);
      for (var pF = 0, HF = Array(jF); pF < jF; pF++) HF[pF] = FF[pF];
      return HF
    }

    function oF(FF, jF) {
      for (var pF = 0; pF < jF.length; pF++) {
        var HF = jF[pF];
        HF.enumerable = HF.enumerable || !1, HF.configurable = !0, "value" in HF && (HF.writable = !0), Object.defineProperty(FF, qF(HF.key), HF)
      }
    }

    function vF(FF, jF) {
      var pF = "undefined" != typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
      if (!pF) {
        if (Array.isArray(FF) || (pF = iF(FF)) || jF && FF && "number" == typeof FF.length) {
          pF && (FF = pF);
          var HF = 0,
            oF = function() {};
          return {
            s: oF,
            n: function() {
              return HF >= FF.length ? {
                done: !0
              } : {
                done: !1,
                value: FF[HF++]
              }
            },
            e: function(FF) {
              throw FF
            },
            f: oF
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var vF, WF = !0,
        tF = !1;
      return {
        s: function() {
          pF = pF.call(FF)
        },
        n: function() {
          var FF = pF.next();
          return WF = FF.done, FF
        },
        e: function(FF) {
          tF = !0, vF = FF
        },
        f: function() {
          try {
            WF || null == pF.return || pF.return()
          } finally {
            if (tF) throw vF
          }
        }
      }
    }

    function WF(FF, jF, pF) {
      return (jF = qF(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function tF(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function KF(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? tF(Object(pF), !0).forEach((function(jF) {
          WF(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : tF(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function zF(FF, jF) {
      return function(FF) {
        if (Array.isArray(FF)) return FF
      }(FF) || function(FF, jF) {
        var pF = null == FF ? null : "undefined" != typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
        if (null != pF) {
          var HF, oF, vF, WF, tF = [],
            KF = !0,
            zF = !1;
          try {
            if (vF = (pF = pF.call(FF)).next, 0 === jF) {
              if (Object(pF) !== pF) return;
              KF = !1
            } else
              for (; !(KF = (HF = vF.call(pF)).done) && (tF.push(HF.value), tF.length !== jF); KF = !0);
          } catch (FF) {
            zF = !0, oF = FF
          } finally {
            try {
              if (!KF && null != pF.return && (WF = pF.return(), Object(WF) !== WF)) return
            } finally {
              if (zF) throw oF
            }
          }
          return tF
        }
      }(FF, jF) || iF(FF, jF) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function CF(FF) {
      return function(FF) {
        if (Array.isArray(FF)) return HF(FF)
      }(FF) || function(FF) {
        if ("undefined" != typeof Symbol && null != FF[Symbol.iterator] || null != FF["@@iterator"]) return Array.from(FF)
      }(FF) || iF(FF) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function qF(FF) {
      var jF = function(FF, jF) {
        if ("object" != typeof FF || !FF) return FF;
        var pF = FF[Symbol.toPrimitive];
        if (void 0 !== pF) {
          var HF = pF.call(FF, jF || "default");
          if ("object" != typeof HF) return HF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == typeof jF ? jF : jF + ""
    }

    function gF(FF) {
      return gF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, gF(FF)
    }

    function iF(FF, jF) {
      if (FF) {
        if ("string" == typeof FF) return HF(FF, jF);
        var pF = {}.toString.call(FF).slice(8, -1);
        return "Object" === pF && FF.constructor && (pF = FF.constructor.name), "Map" === pF || "Set" === pF ? Array.from(FF) : "Arguments" === pF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(pF) ? HF(FF, jF) : void 0
      }
    }
    pF.r(jF), pF.d(jF, {
      api: () => kp,
      config: () => Ho,
      counter: () => go,
      dom: () => vo,
      findIconDefinition: () => to,
      icon: () => zo,
      layer: () => Co,
      library: () => oo,
      noAuto: () => po,
      parse: () => Wo,
      text: () => qo,
      toHtml: () => Ko
    });
    var lF = function() {},
      sF = {},
      ZF = {},
      yF = null,
      JF = {
        mark: lF,
        measure: lF
      };
    try {
      "undefined" !== typeof window && (sF = window), "undefined" !== typeof document && (ZF = document), "undefined" !== typeof MutationObserver && (yF = MutationObserver), "undefined" !== typeof performance && (JF = performance)
    } catch (eF) {}
    var RF, DF, hF = (sF.navigator || {}).userAgent,
      bF = void 0 === hF ? "" : hF,
      OF = sF,
      YF = ZF,
      XF = yF,
      QF = JF,
      mF = (OF.document, !!YF.documentElement && !!YF.head && "function" === typeof YF.addEventListener && "function" === typeof YF.createElement),
      IF = ~bF.indexOf("MSIE") || ~bF.indexOf("Trident/"),
      MF = {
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
      TF = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      LF = "classic",
      xF = "duotone",
      fF = "sharp",
      aF = "sharp-duotone",
      VF = "chisel",
      EF = "etch",
      dF = "graphite",
      nF = "jelly",
      BF = "jelly-duo",
      AF = "jelly-fill",
      UF = "notdog",
      eF = "notdog-duo",
      GF = "slab",
      SF = "slab-press",
      wF = "thumbprint",
      cF = "utility",
      uF = "utility-duo",
      rF = "utility-fill",
      kF = "whiteboard",
      PF = [LF, xF, fF, aF, VF, EF, dF, nF, BF, AF, UF, eF, GF, SF, wF, cF, uF, rF, kF],
      NF = (WF(WF(WF(WF(WF(WF(WF(WF(WF(WF(RF = {}, LF, "Classic"), xF, "Duotone"), fF, "Sharp"), aF, "Sharp Duotone"), VF, "Chisel"), EF, "Etch"), dF, "Graphite"), nF, "Jelly"), BF, "Jelly Duo"), AF, "Jelly Fill"), WF(WF(WF(WF(WF(WF(WF(WF(WF(RF, UF, "Notdog"), eF, "Notdog Duo"), GF, "Slab"), SF, "Slab Press"), wF, "Thumbprint"), cF, "Utility"), uF, "Utility Duo"), rF, "Utility Fill"), kF, "Whiteboard"), new Map([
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
      Fj = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      jj = {
        fak: "kit",
        "fa-kit": "kit"
      },
      pj = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      Hj = (WF(WF({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      oj = {
        "kit-duotone": "fakd"
      },
      vj = "duotone-group",
      Wj = "swap-opacity",
      tj = "primary",
      Kj = "secondary",
      zj = (WF(WF(WF(WF(WF(WF(WF(WF(WF(WF(DF = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), WF(WF(WF(WF(WF(WF(WF(WF(WF(DF, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), WF(WF({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      Cj = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      qj = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      gj = qj.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      ij = [].concat(CF(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", vj, Wj, tj, Kj]).concat(qj.map((function(FF) {
        return "".concat(FF, "x")
      }))).concat(gj.map((function(FF) {
        return "w-".concat(FF)
      }))),
      lj = "___FONT_AWESOME___",
      sj = "svg-inline--fa",
      Zj = "data-fa-i2svg",
      yj = "data-fa-pseudo-element",
      Jj = "data-prefix",
      Rj = "data-icon",
      Dj = "fontawesome-i2svg",
      hj = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      bj = ["::before", "::after", ":before", ":after"],
      Oj = function() {
        try {
          return !0
        } catch (FF) {
          return !1
        }
      }();

    function Yj(FF) {
      return new Proxy(FF, {
        get: function(FF, jF) {
          return jF in FF ? FF[jF] : FF[LF]
        }
      })
    }
    var Xj = KF({}, MF);
    Xj[LF] = KF(KF(KF(KF({}, {
      "fa-duotone": "duotone"
    }), MF[LF]), jj), pj);
    var Qj = Yj(Xj),
      mj = KF({}, {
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
    mj[LF] = KF(KF(KF(KF({}, {
      duotone: "fad"
    }), mj[LF]), Hj), oj);
    var Ij = Yj(mj),
      Mj = KF({}, zj);
    Mj[LF] = KF(KF({}, Mj[LF]), {
      fak: "fa-kit"
    });
    var Tj = Yj(Mj),
      Lj = KF({}, {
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
    Lj[LF] = KF(KF({}, Lj[LF]), {
      "fa-kit": "fak"
    });
    Yj(Lj);
    var xj = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      fj = "fa-layers-text",
      aj = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      Vj = (Yj(KF({}, {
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
      Ej = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      dj = [].concat(CF(["kit"]), CF(ij)),
      nj = OF.FontAwesomeConfig || {};
    if (YF && "function" === typeof YF.querySelector) {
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
        var jF = zF(FF, 2),
          pF = jF[0],
          HF = jF[1],
          oF = function(FF) {
            return "" === FF || "false" !== FF && ("true" === FF || FF)
          }(function(FF) {
            var jF = YF.querySelector("script[" + FF + "]");
            if (jF) return jF.getAttribute(FF)
          }(pF));
        void 0 !== oF && null !== oF && (nj[HF] = oF)
      }))
    }
    var Bj = {
      styleDefault: "solid",
      familyDefault: LF,
      cssPrefix: "fa",
      replacementClass: sj,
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
    nj.familyPrefix && (nj.cssPrefix = nj.familyPrefix);
    var Aj = KF(KF({}, Bj), nj);
    Aj.autoReplaceSvg || (Aj.observeMutations = !1);
    var Uj = {};
    Object.keys(Bj).forEach((function(FF) {
      Object.defineProperty(Uj, FF, {
        enumerable: !0,
        set: function(jF) {
          Aj[FF] = jF, ej.forEach((function(FF) {
            return FF(Uj)
          }))
        },
        get: function() {
          return Aj[FF]
        }
      })
    })), Object.defineProperty(Uj, "familyPrefix", {
      enumerable: !0,
      set: function(FF) {
        Aj.cssPrefix = FF, ej.forEach((function(FF) {
          return FF(Uj)
        }))
      },
      get: function() {
        return Aj.cssPrefix
      }
    }), OF.FontAwesomeConfig = Uj;
    var ej = [];
    var Gj = 16,
      Sj = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function wj() {
      for (var FF = 12, jF = ""; FF-- > 0;) jF += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return jF
    }

    function cj(FF) {
      for (var jF = [], pF = (FF || []).length >>> 0; pF--;) jF[pF] = FF[pF];
      return jF
    }

    function uj(FF) {
      return FF.classList ? cj(FF.classList) : (FF.getAttribute("class") || "").split(" ").filter((function(FF) {
        return FF
      }))
    }

    function rj(FF) {
      return "".concat(FF).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function kj(FF) {
      return Object.keys(FF || {}).reduce((function(jF, pF) {
        return jF + "".concat(pF, ": ").concat(FF[pF].trim(), ";")
      }), "")
    }

    function Pj(FF) {
      return FF.size !== Sj.size || FF.x !== Sj.x || FF.y !== Sj.y || FF.rotate !== Sj.rotate || FF.flipX || FF.flipY
    }

    function Nj() {
      var FF = "fa",
        jF = sj,
        pF = Uj.cssPrefix,
        HF = Uj.replacementClass,
        oF = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (pF !== FF || HF !== jF) {
        var vF = new RegExp("\\.".concat(FF, "\\-"), "g"),
          WF = new RegExp("\\--".concat(FF, "\\-"), "g"),
          tF = new RegExp("\\.".concat(jF), "g");
        oF = oF.replace(vF, ".".concat(pF, "-")).replace(WF, "--".concat(pF, "-")).replace(tF, ".".concat(HF))
      }
      return oF
    }
    var Fp = !1;

    function jp() {
      Uj.autoAddCss && !Fp && (! function(FF) {
        if (FF && mF) {
          var jF = YF.createElement("style");
          jF.setAttribute("type", "text/css"), jF.innerHTML = FF;
          for (var pF = YF.head.childNodes, HF = null, oF = pF.length - 1; oF > -1; oF--) {
            var vF = pF[oF],
              WF = (vF.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(WF) > -1 && (HF = vF)
          }
          YF.head.insertBefore(jF, HF)
        }
      }(Nj()), Fp = !0)
    }
    var pp = {
        mixout: function() {
          return {
            dom: {
              css: Nj,
              insertCss: jp
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              jp()
            },
            beforeI2svg: function() {
              jp()
            }
          }
        }
      },
      Hp = OF || {};
    Hp[lj] || (Hp[lj] = {}), Hp[lj].styles || (Hp[lj].styles = {}), Hp[lj].hooks || (Hp[lj].hooks = {}), Hp[lj].shims || (Hp[lj].shims = []);
    var op = Hp[lj],
      vp = [],
      Wp = function() {
        YF.removeEventListener("DOMContentLoaded", Wp), tp = 1, vp.map((function(FF) {
          return FF()
        }))
      },
      tp = !1;

    function Kp(FF) {
      var jF = FF.tag,
        pF = FF.attributes,
        HF = void 0 === pF ? {} : pF,
        oF = FF.children,
        vF = void 0 === oF ? [] : oF;
      return "string" === typeof FF ? rj(FF) : "<".concat(jF, " ").concat(function(FF) {
        return Object.keys(FF || {}).reduce((function(jF, pF) {
          return jF + "".concat(pF, '="').concat(rj(FF[pF]), '" ')
        }), "").trim()
      }(HF), ">").concat(vF.map(Kp).join(""), "</").concat(jF, ">")
    }

    function zp(FF, jF, pF) {
      if (FF && FF[jF] && FF[jF][pF]) return {
        prefix: jF,
        iconName: pF,
        icon: FF[jF][pF]
      }
    }
    mF && ((tp = (YF.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(YF.readyState)) || YF.addEventListener("DOMContentLoaded", Wp));
    var Cp = function(FF, jF, pF, HF) {
      var oF, vF, WF, tF = Object.keys(FF),
        KF = tF.length,
        zF = void 0 !== HF ? function(FF, jF) {
          return function(pF, HF, oF, vF) {
            return FF.call(jF, pF, HF, oF, vF)
          }
        }(jF, HF) : jF;
      for (void 0 === pF ? (oF = 1, WF = FF[tF[0]]) : (oF = 0, WF = pF); oF < KF; oF++) WF = zF(WF, FF[vF = tF[oF]], vF, FF);
      return WF
    };

    function qp(FF) {
      return 1 !== CF(FF).length ? null : FF.codePointAt(0).toString(16)
    }

    function gp(FF) {
      return Object.keys(FF).reduce((function(jF, pF) {
        var HF = FF[pF];
        return !!HF.icon ? jF[HF.iconName] = HF.icon : jF[pF] = HF, jF
      }), {})
    }

    function ip(FF, jF) {
      var pF = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        HF = void 0 !== pF && pF,
        oF = gp(jF);
      "function" !== typeof op.hooks.addPack || HF ? op.styles[FF] = KF(KF({}, op.styles[FF] || {}), oF) : op.hooks.addPack(FF, gp(jF)), "fas" === FF && ip("fa", jF)
    }
    var lp = op.styles,
      sp = op.shims,
      Zp = Object.keys(Tj),
      yp = Zp.reduce((function(FF, jF) {
        return FF[jF] = Object.keys(Tj[jF]), FF
      }), {}),
      Jp = null,
      Rp = {},
      Dp = {},
      hp = {},
      bp = {},
      Op = {};

    function Yp(FF, jF) {
      var pF, HF = jF.split("-"),
        oF = HF[0],
        vF = HF.slice(1).join("-");
      return oF !== FF || "" === vF || (pF = vF, ~dj.indexOf(pF)) ? null : vF
    }
    var Xp, Qp = function() {
      var FF = function(FF) {
        return Cp(lp, (function(jF, pF, HF) {
          return jF[HF] = Cp(pF, FF, {}), jF
        }), {})
      };
      Rp = FF((function(FF, jF, pF) {
        (jF[3] && (FF[jF[3]] = pF), jF[2]) && jF[2].filter((function(FF) {
          return "number" === typeof FF
        })).forEach((function(jF) {
          FF[jF.toString(16)] = pF
        }));
        return FF
      })), Dp = FF((function(FF, jF, pF) {
        (FF[pF] = pF, jF[2]) && jF[2].filter((function(FF) {
          return "string" === typeof FF
        })).forEach((function(jF) {
          FF[jF] = pF
        }));
        return FF
      })), Op = FF((function(FF, jF, pF) {
        var HF = jF[2];
        return FF[pF] = pF, HF.forEach((function(jF) {
          FF[jF] = pF
        })), FF
      }));
      var jF = "far" in lp || Uj.autoFetchSvg,
        pF = Cp(sp, (function(FF, pF) {
          var HF = pF[0],
            oF = pF[1],
            vF = pF[2];
          return "far" !== oF || jF || (oF = "fas"), "string" === typeof HF && (FF.names[HF] = {
            prefix: oF,
            iconName: vF
          }), "number" === typeof HF && (FF.unicodes[HF.toString(16)] = {
            prefix: oF,
            iconName: vF
          }), FF
        }), {
          names: {},
          unicodes: {}
        });
      hp = pF.names, bp = pF.unicodes, Jp = Lp(Uj.styleDefault, {
        family: Uj.familyDefault
      })
    };

    function mp(FF, jF) {
      return (Rp[FF] || {})[jF]
    }

    function Ip(FF, jF) {
      return (Op[FF] || {})[jF]
    }

    function Mp(FF) {
      return hp[FF] || {
        prefix: null,
        iconName: null
      }
    }

    function Tp() {
      return Jp
    }
    Xp = function(FF) {
      Jp = Lp(FF.styleDefault, {
        family: Uj.familyDefault
      })
    }, ej.push(Xp), Qp();

    function Lp(FF) {
      var jF = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        pF = void 0 === jF ? LF : jF,
        HF = Qj[pF][FF];
      if (pF === xF && !FF) return "fad";
      var oF = Ij[pF][FF] || Ij[pF][HF],
        vF = FF in op.styles ? FF : null;
      return oF || vF || null
    }

    function xp(FF) {
      return FF.sort().filter((function(FF, jF, pF) {
        return pF.indexOf(FF) === jF
      }))
    }
    var fp = Cj.concat(Fj);

    function ap(FF) {
      var jF = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        pF = void 0 !== jF && jF,
        HF = null,
        oF = xp(FF.filter((function(FF) {
          return fp.includes(FF)
        }))),
        vF = xp(FF.filter((function(FF) {
          return !fp.includes(FF)
        }))),
        WF = zF(oF.filter((function(FF) {
          return HF = FF, !TF.includes(FF)
        })), 1)[0],
        tF = void 0 === WF ? null : WF,
        CF = function(FF) {
          var jF = LF,
            pF = Zp.reduce((function(FF, jF) {
              return FF[jF] = "".concat(Uj.cssPrefix, "-").concat(jF), FF
            }), {});
          return PF.forEach((function(HF) {
            (FF.includes(pF[HF]) || FF.some((function(FF) {
              return yp[HF].includes(FF)
            }))) && (jF = HF)
          })), jF
        }(oF),
        qF = KF(KF({}, function(FF) {
          var jF = [],
            pF = null;
          return FF.forEach((function(FF) {
            var HF = Yp(Uj.cssPrefix, FF);
            HF ? pF = HF : FF && jF.push(FF)
          })), {
            iconName: pF,
            rest: jF
          }
        }(vF)), {}, {
          prefix: Lp(tF, {
            family: CF
          })
        });
      return KF(KF(KF({}, qF), function(FF) {
        var jF = FF.values,
          pF = FF.family,
          HF = FF.canonical,
          oF = FF.givenPrefix,
          vF = void 0 === oF ? "" : oF,
          WF = FF.styles,
          tF = void 0 === WF ? {} : WF,
          KF = FF.config,
          zF = void 0 === KF ? {} : KF,
          CF = pF === xF,
          qF = jF.includes("fa-duotone") || jF.includes("fad"),
          gF = "duotone" === zF.familyDefault,
          iF = "fad" === HF.prefix || "fa-duotone" === HF.prefix;
        !CF && (qF || gF || iF) && (HF.prefix = "fad");
        (jF.includes("fa-brands") || jF.includes("fab")) && (HF.prefix = "fab");
        if (!HF.prefix && Vp.includes(pF)) {
          if (Object.keys(tF).find((function(FF) {
              return Ep.includes(FF)
            })) || zF.autoFetchSvg) {
            var lF = NF.get(pF).defaultShortPrefixId;
            HF.prefix = lF, HF.iconName = Ip(HF.prefix, HF.iconName) || HF.iconName
          }
        }
        "fa" !== HF.prefix && "fa" !== vF || (HF.prefix = Tp() || "fas");
        return HF
      }({
        values: FF,
        family: CF,
        styles: lp,
        config: Uj,
        canonical: qF,
        givenPrefix: HF
      })), function(FF, jF, pF) {
        var HF = pF.prefix,
          oF = pF.iconName;
        if (FF || !HF || !oF) return {
          prefix: HF,
          iconName: oF
        };
        var vF = "fa" === jF ? Mp(oF) : {},
          WF = Ip(HF, oF);
        oF = vF.iconName || WF || oF, "far" !== (HF = vF.prefix || HF) || lp.far || !lp.fas || Uj.autoFetchSvg || (HF = "fas");
        return {
          prefix: HF,
          iconName: oF
        }
      }(pF, HF, qF))
    }
    var Vp = PF.filter((function(FF) {
        return FF !== LF || FF !== xF
      })),
      Ep = Object.keys(zj).filter((function(FF) {
        return FF !== LF
      })).map((function(FF) {
        return Object.keys(zj[FF])
      })).flat();
    var dp = function() {
        return function(FF, jF, pF) {
          return jF && oF(FF.prototype, jF), pF && oF(FF, pF), Object.defineProperty(FF, "prototype", {
            writable: !1
          }), FF
        }((function FF() {
          ! function(FF, jF) {
            if (!(FF instanceof jF)) throw new TypeError("Cannot call a class as a function")
          }(this, FF), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var FF = this, jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
            var oF = pF.reduce(this._pullDefinitions, {});
            Object.keys(oF).forEach((function(jF) {
              FF.definitions[jF] = KF(KF({}, FF.definitions[jF] || {}), oF[jF]), ip(jF, oF[jF]);
              var pF = Tj[LF][jF];
              pF && ip(pF, oF[jF]), Qp()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(FF, jF) {
            var pF = jF.prefix && jF.iconName && jF.icon ? {
              0: jF
            } : jF;
            return Object.keys(pF).map((function(jF) {
              var HF = pF[jF],
                oF = HF.prefix,
                vF = HF.iconName,
                WF = HF.icon,
                tF = WF[2];
              FF[oF] || (FF[oF] = {}), tF.length > 0 && tF.forEach((function(jF) {
                "string" === typeof jF && (FF[oF][jF] = WF)
              })), FF[oF][vF] = WF
            })), FF
          }
        }])
      }(),
      np = [],
      Bp = {},
      Ap = {},
      Up = Object.keys(Ap);

    function ep(FF, jF) {
      for (var pF = arguments.length, HF = new Array(pF > 2 ? pF - 2 : 0), oF = 2; oF < pF; oF++) HF[oF - 2] = arguments[oF];
      return (Bp[FF] || []).forEach((function(FF) {
        jF = FF.apply(null, [jF].concat(HF))
      })), jF
    }

    function Gp(FF) {
      for (var jF = arguments.length, pF = new Array(jF > 1 ? jF - 1 : 0), HF = 1; HF < jF; HF++) pF[HF - 1] = arguments[HF];
      (Bp[FF] || []).forEach((function(FF) {
        FF.apply(null, pF)
      }))
    }

    function Sp() {
      var FF = arguments[0],
        jF = Array.prototype.slice.call(arguments, 1);
      return Ap[FF] ? Ap[FF].apply(null, jF) : void 0
    }

    function wp(FF) {
      "fa" === FF.prefix && (FF.prefix = "fas");
      var jF = FF.iconName,
        pF = FF.prefix || Tp();
      if (jF) return jF = Ip(pF, jF) || jF, zp(cp.definitions, pF, jF) || zp(op.styles, pF, jF)
    }
    var cp = new dp,
      rp = {
        i2svg: function() {
          var FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return mF ? (Gp("beforeI2svg", FF), Sp("pseudoElements2svg", FF), Sp("i2svg", FF)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var FF, jF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            pF = jF.autoReplaceSvgRoot;
          !1 === Uj.autoReplaceSvg && (Uj.autoReplaceSvg = !0), Uj.observeMutations = !0, FF = function() {
            Pp({
              autoReplaceSvgRoot: pF
            }), Gp("watch", jF)
          }, mF && (tp ? setTimeout(FF, 0) : vp.push(FF))
        }
      },
      kp = {
        noAuto: function() {
          Uj.autoReplaceSvg = !1, Uj.observeMutations = !1, Gp("noAuto")
        },
        config: Uj,
        dom: rp,
        parse: {
          icon: function(FF) {
            if (null === FF) return null;
            if ("object" === gF(FF) && FF.prefix && FF.iconName) return {
              prefix: FF.prefix,
              iconName: Ip(FF.prefix, FF.iconName) || FF.iconName
            };
            if (Array.isArray(FF) && 2 === FF.length) {
              var jF = 0 === FF[1].indexOf("fa-") ? FF[1].slice(3) : FF[1],
                pF = Lp(FF[0]);
              return {
                prefix: pF,
                iconName: Ip(pF, jF) || jF
              }
            }
            if ("string" === typeof FF && (FF.indexOf("".concat(Uj.cssPrefix, "-")) > -1 || FF.match(xj))) {
              var HF = ap(FF.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: HF.prefix || Tp(),
                iconName: Ip(HF.prefix, HF.iconName) || HF.iconName
              }
            }
            if ("string" === typeof FF) {
              var oF = Tp();
              return {
                prefix: oF,
                iconName: Ip(oF, FF) || FF
              }
            }
          }
        },
        library: cp,
        findIconDefinition: wp,
        toHtml: Kp
      },
      Pp = function() {
        var FF = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          jF = void 0 === FF ? YF : FF;
        (Object.keys(op.styles).length > 0 || Uj.autoFetchSvg) && mF && Uj.autoReplaceSvg && kp.dom.i2svg({
          node: jF
        })
      };

    function Np(FF, jF) {
      return Object.defineProperty(FF, "abstract", {
        get: jF
      }), Object.defineProperty(FF, "html", {
        get: function() {
          return FF.abstract.map((function(FF) {
            return Kp(FF)
          }))
        }
      }), Object.defineProperty(FF, "node", {
        get: function() {
          if (mF) {
            var jF = YF.createElement("div");
            return jF.innerHTML = FF.html, jF.children
          }
        }
      }), FF
    }

    function FH(FF) {
      var jF = FF.icons,
        pF = jF.main,
        HF = jF.mask,
        oF = FF.prefix,
        vF = FF.iconName,
        WF = FF.transform,
        tF = FF.symbol,
        zF = FF.maskId,
        CF = FF.extra,
        qF = FF.watchable,
        gF = void 0 !== qF && qF,
        iF = HF.found ? HF : pF,
        lF = iF.width,
        sF = iF.height,
        ZF = [Uj.replacementClass, vF ? "".concat(Uj.cssPrefix, "-").concat(vF) : ""].filter((function(FF) {
          return -1 === CF.classes.indexOf(FF)
        })).filter((function(FF) {
          return "" !== FF || !!FF
        })).concat(CF.classes).join(" "),
        yF = {
          children: [],
          attributes: KF(KF({}, CF.attributes), {}, {
            "data-prefix": oF,
            "data-icon": vF,
            class: ZF,
            role: CF.attributes.role || "img",
            viewBox: "0 0 ".concat(lF, " ").concat(sF)
          })
        };
      (function(FF) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(jF) {
          return jF in FF
        }))
      })(CF.attributes) || CF.attributes["aria-hidden"] || (yF.attributes["aria-hidden"] = "true"), gF && (yF.attributes[Zj] = "");
      var JF = KF(KF({}, yF), {}, {
          prefix: oF,
          iconName: vF,
          main: pF,
          mask: HF,
          maskId: zF,
          transform: WF,
          symbol: tF,
          styles: KF({}, CF.styles)
        }),
        RF = HF.found && pF.found ? Sp("generateAbstractMask", JF) || {
          children: [],
          attributes: {}
        } : Sp("generateAbstractIcon", JF) || {
          children: [],
          attributes: {}
        },
        DF = RF.children,
        hF = RF.attributes;
      return JF.children = DF, JF.attributes = hF, tF ? function(FF) {
        var jF = FF.prefix,
          pF = FF.iconName,
          HF = FF.children,
          oF = FF.attributes,
          vF = FF.symbol,
          WF = !0 === vF ? "".concat(jF, "-").concat(Uj.cssPrefix, "-").concat(pF) : vF;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: KF(KF({}, oF), {}, {
              id: WF
            }),
            children: HF
          }]
        }]
      }(JF) : function(FF) {
        var jF = FF.children,
          pF = FF.main,
          HF = FF.mask,
          oF = FF.attributes,
          vF = FF.styles,
          WF = FF.transform;
        if (Pj(WF) && pF.found && !HF.found) {
          var tF = {
            x: pF.width / pF.height / 2,
            y: .5
          };
          oF.style = kj(KF(KF({}, vF), {}, {
            "transform-origin": "".concat(tF.x + WF.x / 16, "em ").concat(tF.y + WF.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: oF,
          children: jF
        }]
      }(JF)
    }

    function jH(FF) {
      var jF = FF.content,
        pF = FF.width,
        HF = FF.height,
        oF = FF.transform,
        vF = FF.extra,
        WF = FF.watchable,
        tF = void 0 !== WF && WF,
        zF = KF(KF({}, vF.attributes), {}, {
          class: vF.classes.join(" ")
        });
      tF && (zF[Zj] = "");
      var CF = KF({}, vF.styles);
      Pj(oF) && (CF.transform = function(FF) {
        var jF = FF.transform,
          pF = FF.width,
          HF = void 0 === pF ? 16 : pF,
          oF = FF.height,
          vF = void 0 === oF ? 16 : oF,
          WF = FF.startCentered,
          tF = void 0 !== WF && WF,
          KF = "";
        return KF += tF && IF ? "translate(".concat(jF.x / Gj - HF / 2, "em, ").concat(jF.y / Gj - vF / 2, "em) ") : tF ? "translate(calc(-50% + ".concat(jF.x / Gj, "em), calc(-50% + ").concat(jF.y / Gj, "em)) ") : "translate(".concat(jF.x / Gj, "em, ").concat(jF.y / Gj, "em) "), KF += "scale(".concat(jF.size / Gj * (jF.flipX ? -1 : 1), ", ").concat(jF.size / Gj * (jF.flipY ? -1 : 1), ") "), KF + "rotate(".concat(jF.rotate, "deg) ")
      }({
        transform: oF,
        startCentered: !0,
        width: pF,
        height: HF
      }), CF["-webkit-transform"] = CF.transform);
      var qF = kj(CF);
      qF.length > 0 && (zF.style = qF);
      var gF = [];
      return gF.push({
        tag: "span",
        attributes: zF,
        children: [jF]
      }), gF
    }
    var pH = op.styles;

    function HH(FF) {
      var jF = FF[0],
        pF = FF[1],
        HF = zF(FF.slice(4), 1)[0];
      return {
        found: !0,
        width: jF,
        height: pF,
        icon: Array.isArray(HF) ? {
          tag: "g",
          attributes: {
            class: "".concat(Uj.cssPrefix, "-").concat(Ej.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(Uj.cssPrefix, "-").concat(Ej.SECONDARY),
              fill: "currentColor",
              d: HF[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(Uj.cssPrefix, "-").concat(Ej.PRIMARY),
              fill: "currentColor",
              d: HF[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: HF
          }
        }
      }
    }
    var oH = {
      found: !1,
      width: 512,
      height: 512
    };

    function vH(FF, jF) {
      var pF = jF;
      return "fa" === jF && null !== Uj.styleDefault && (jF = Tp()), new Promise((function(HF, oF) {
        if ("fa" === pF) {
          var vF = Mp(FF) || {};
          FF = vF.iconName || FF, jF = vF.prefix || jF
        }
        if (FF && jF && pH[jF] && pH[jF][FF]) return HF(HH(pH[jF][FF]));
        ! function(FF, jF) {
          Oj || Uj.showMissingIcons || !FF || console.error('Icon with name "'.concat(FF, '" and prefix "').concat(jF, '" is missing.'))
        }(FF, jF), HF(KF(KF({}, oH), {}, {
          icon: Uj.showMissingIcons && FF && Sp("missingIconAbstract") || {}
        }))
      }))
    }
    var WH = function() {},
      tH = Uj.measurePerformance && QF && QF.mark && QF.measure ? QF : {
        mark: WH,
        measure: WH
      },
      KH = 'FA "7.2.0"',
      zH = function(FF) {
        tH.mark("".concat(KH, " ").concat(FF, " ends")), tH.measure("".concat(KH, " ").concat(FF), "".concat(KH, " ").concat(FF, " begins"), "".concat(KH, " ").concat(FF, " ends"))
      },
      CH = function(FF) {
        return tH.mark("".concat(KH, " ").concat(FF, " begins")),
          function() {
            return zH(FF)
          }
      },
      qH = function() {};

    function gH(FF) {
      return "string" === typeof(FF.getAttribute ? FF.getAttribute(Zj) : null)
    }

    function iH(FF) {
      return YF.createElementNS("http://www.w3.org/2000/svg", FF)
    }

    function lH(FF) {
      return YF.createElement(FF)
    }

    function sH(FF) {
      var jF = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        pF = void 0 === jF ? "svg" === FF.tag ? iH : lH : jF;
      if ("string" === typeof FF) return YF.createTextNode(FF);
      var HF = pF(FF.tag);
      return Object.keys(FF.attributes || []).forEach((function(jF) {
        HF.setAttribute(jF, FF.attributes[jF])
      })), (FF.children || []).forEach((function(FF) {
        HF.appendChild(sH(FF, {
          ceFn: pF
        }))
      })), HF
    }
    var ZH = {
      replace: function(FF) {
        var jF = FF[0];
        if (jF.parentNode)
          if (FF[1].forEach((function(FF) {
              jF.parentNode.insertBefore(sH(FF), jF)
            })), null === jF.getAttribute(Zj) && Uj.keepOriginalSource) {
            var pF = YF.createComment(function(FF) {
              var jF = " ".concat(FF.outerHTML, " ");
              return "".concat(jF, "Font Awesome fontawesome.com ")
            }(jF));
            jF.parentNode.replaceChild(pF, jF)
          } else jF.remove()
      },
      nest: function(FF) {
        var jF = FF[0],
          pF = FF[1];
        if (~uj(jF).indexOf(Uj.replacementClass)) return ZH.replace(FF);
        var HF = new RegExp("".concat(Uj.cssPrefix, "-.*"));
        if (delete pF[0].attributes.id, pF[0].attributes.class) {
          var oF = pF[0].attributes.class.split(" ").reduce((function(FF, jF) {
            return jF === Uj.replacementClass || jF.match(HF) ? FF.toSvg.push(jF) : FF.toNode.push(jF), FF
          }), {
            toNode: [],
            toSvg: []
          });
          pF[0].attributes.class = oF.toSvg.join(" "), 0 === oF.toNode.length ? jF.removeAttribute("class") : jF.setAttribute("class", oF.toNode.join(" "))
        }
        var vF = pF.map((function(FF) {
          return Kp(FF)
        })).join("\n");
        jF.setAttribute(Zj, ""), jF.innerHTML = vF
      }
    };

    function yH(FF) {
      FF()
    }

    function JH(FF, jF) {
      var pF = "function" === typeof jF ? jF : qH;
      if (0 === FF.length) pF();
      else {
        var HF = yH;
        "async" === Uj.mutateApproach && (HF = OF.requestAnimationFrame || yH), HF((function() {
          var jF = !0 === Uj.autoReplaceSvg ? ZH.replace : ZH[Uj.autoReplaceSvg] || ZH.replace,
            HF = CH("mutate");
          FF.map(jF), HF(), pF()
        }))
      }
    }
    var RH = !1;

    function DH() {
      RH = !0
    }

    function hH() {
      RH = !1
    }
    var bH = null;

    function OH(FF) {
      if (XF && Uj.observeMutations) {
        var jF = FF.treeCallback,
          pF = void 0 === jF ? qH : jF,
          HF = FF.nodeCallback,
          oF = void 0 === HF ? qH : HF,
          vF = FF.pseudoElementsCallback,
          WF = void 0 === vF ? qH : vF,
          tF = FF.observeMutationsRoot,
          KF = void 0 === tF ? YF : tF;
        bH = new XF((function(FF) {
          if (!RH) {
            var jF = Tp();
            cj(FF).forEach((function(FF) {
              if ("childList" === FF.type && FF.addedNodes.length > 0 && !gH(FF.addedNodes[0]) && (Uj.searchPseudoElements && WF(FF.target), pF(FF.target)), "attributes" === FF.type && FF.target.parentNode && Uj.searchPseudoElements && WF([FF.target], !0), "attributes" === FF.type && gH(FF.target) && ~Vj.indexOf(FF.attributeName))
                if ("class" === FF.attributeName && function(FF) {
                    var jF = FF.getAttribute ? FF.getAttribute(Jj) : null,
                      pF = FF.getAttribute ? FF.getAttribute(Rj) : null;
                    return jF && pF
                  }(FF.target)) {
                  var HF = ap(uj(FF.target)),
                    vF = HF.prefix,
                    tF = HF.iconName;
                  FF.target.setAttribute(Jj, vF || jF), tF && FF.target.setAttribute(Rj, tF)
                } else(KF = FF.target) && KF.classList && KF.classList.contains && KF.classList.contains(Uj.replacementClass) && oF(FF.target);
              var KF
            }))
          }
        })), mF && bH.observe(KF, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function YH(FF) {
      var jF, pF, HF = FF.getAttribute("data-prefix"),
        oF = FF.getAttribute("data-icon"),
        vF = void 0 !== FF.innerText ? FF.innerText.trim() : "",
        WF = ap(uj(FF));
      return WF.prefix || (WF.prefix = Tp()), HF && oF && (WF.prefix = HF, WF.iconName = oF), WF.iconName && WF.prefix || (WF.prefix && vF.length > 0 && (WF.iconName = (jF = WF.prefix, pF = FF.innerText, (Dp[jF] || {})[pF] || mp(WF.prefix, qp(FF.innerText)))), !WF.iconName && Uj.autoFetchSvg && FF.firstChild && FF.firstChild.nodeType === Node.TEXT_NODE && (WF.iconName = FF.firstChild.data)), WF
    }

    function XH(FF) {
      var jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        pF = YH(FF),
        HF = pF.iconName,
        oF = pF.prefix,
        vF = pF.rest,
        WF = function(FF) {
          return cj(FF.attributes).reduce((function(FF, jF) {
            return "class" !== FF.name && "style" !== FF.name && (FF[jF.name] = jF.value), FF
          }), {})
        }(FF),
        tF = ep("parseNodeAttributes", {}, FF),
        zF = jF.styleParser ? function(FF) {
          var jF = FF.getAttribute("style"),
            pF = [];
          return jF && (pF = jF.split(";").reduce((function(FF, jF) {
            var pF = jF.split(":"),
              HF = pF[0],
              oF = pF.slice(1);
            return HF && oF.length > 0 && (FF[HF] = oF.join(":").trim()), FF
          }), {})), pF
        }(FF) : [];
      return KF({
        iconName: HF,
        prefix: oF,
        transform: Sj,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: vF,
          styles: zF,
          attributes: WF
        }
      }, tF)
    }
    var QH = op.styles;

    function mH(FF) {
      var jF = "nest" === Uj.autoReplaceSvg ? XH(FF, {
        styleParser: !1
      }) : XH(FF);
      return ~jF.extra.classes.indexOf(fj) ? Sp("generateLayersText", FF, jF) : Sp("generateSvgReplacementMutation", FF, jF)
    }

    function IH(FF) {
      var jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!mF) return Promise.resolve();
      var pF = YF.documentElement.classList,
        HF = function(FF) {
          return pF.add("".concat(Dj, "-").concat(FF))
        },
        oF = function(FF) {
          return pF.remove("".concat(Dj, "-").concat(FF))
        },
        vF = Uj.autoFetchSvg ? [].concat(CF(Fj), CF(Cj)) : TF.concat(Object.keys(QH));
      vF.includes("fa") || vF.push("fa");
      var WF = [".".concat(fj, ":not([").concat(Zj, "])")].concat(vF.map((function(FF) {
        return ".".concat(FF, ":not([").concat(Zj, "])")
      }))).join(", ");
      if (0 === WF.length) return Promise.resolve();
      var tF = [];
      try {
        tF = cj(FF.querySelectorAll(WF))
      } catch (qF) {}
      if (!(tF.length > 0)) return Promise.resolve();
      HF("pending"), oF("complete");
      var KF = CH("onTree"),
        zF = tF.reduce((function(FF, jF) {
          try {
            var pF = mH(jF);
            pF && FF.push(pF)
          } catch (qF) {
            Oj || "MissingIcon" === qF.name && console.error(qF)
          }
          return FF
        }), []);
      return new Promise((function(FF, pF) {
        Promise.all(zF).then((function(pF) {
          JH(pF, (function() {
            HF("active"), HF("complete"), oF("pending"), "function" === typeof jF && jF(), KF(), FF()
          }))
        })).catch((function(FF) {
          KF(), pF(FF)
        }))
      }))
    }

    function MH(FF) {
      var jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      mH(FF).then((function(FF) {
        FF && JH([FF], jF)
      }))
    }
    var TH = function(FF) {
        var jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          pF = jF.transform,
          HF = void 0 === pF ? Sj : pF,
          oF = jF.symbol,
          vF = void 0 !== oF && oF,
          WF = jF.mask,
          tF = void 0 === WF ? null : WF,
          zF = jF.maskId,
          CF = void 0 === zF ? null : zF,
          qF = jF.classes,
          gF = void 0 === qF ? [] : qF,
          iF = jF.attributes,
          lF = void 0 === iF ? {} : iF,
          sF = jF.styles,
          ZF = void 0 === sF ? {} : sF;
        if (FF) {
          var yF = FF.prefix,
            JF = FF.iconName,
            RF = FF.icon;
          return Np(KF({
            type: "icon"
          }, FF), (function() {
            return Gp("beforeDOMElementCreation", {
              iconDefinition: FF,
              params: jF
            }), FH({
              icons: {
                main: HH(RF),
                mask: tF ? HH(tF.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: yF,
              iconName: JF,
              transform: KF(KF({}, Sj), HF),
              symbol: vF,
              maskId: CF,
              extra: {
                attributes: lF,
                styles: ZF,
                classes: gF
              }
            })
          }))
        }
      },
      LH = {
        mixout: function() {
          return {
            icon: (FF = TH, function(jF) {
              var pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                HF = (jF || {}).icon ? jF : wp(jF || {}),
                oF = pF.mask;
              return oF && (oF = (oF || {}).icon ? oF : wp(oF || {})), FF(HF, KF(KF({}, pF), {}, {
                mask: oF
              }))
            })
          };
          var FF
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(FF) {
              return FF.treeCallback = IH, FF.nodeCallback = MH, FF
            }
          }
        },
        provides: function(FF) {
          FF.i2svg = function(FF) {
            var jF = FF.node,
              pF = void 0 === jF ? YF : jF,
              HF = FF.callback;
            return IH(pF, void 0 === HF ? function() {} : HF)
          }, FF.generateSvgReplacementMutation = function(FF, jF) {
            var pF = jF.iconName,
              HF = jF.prefix,
              oF = jF.transform,
              vF = jF.symbol,
              WF = jF.mask,
              tF = jF.maskId,
              KF = jF.extra;
            return new Promise((function(jF, CF) {
              Promise.all([vH(pF, HF), WF.iconName ? vH(WF.iconName, WF.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(WF) {
                var CF = zF(WF, 2),
                  qF = CF[0],
                  gF = CF[1];
                jF([FF, FH({
                  icons: {
                    main: qF,
                    mask: gF
                  },
                  prefix: HF,
                  iconName: pF,
                  transform: oF,
                  symbol: vF,
                  maskId: tF,
                  extra: KF,
                  watchable: !0
                })])
              })).catch(CF)
            }))
          }, FF.generateAbstractIcon = function(FF) {
            var jF, pF = FF.children,
              HF = FF.attributes,
              oF = FF.main,
              vF = FF.transform,
              WF = kj(FF.styles);
            return WF.length > 0 && (HF.style = WF), Pj(vF) && (jF = Sp("generateAbstractTransformGrouping", {
              main: oF,
              transform: vF,
              containerWidth: oF.width,
              iconWidth: oF.width
            })), pF.push(jF || oF.icon), {
              children: pF,
              attributes: HF
            }
          }
        }
      },
      xH = {
        mixout: function() {
          return {
            layer: function(FF) {
              var jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                pF = jF.classes,
                HF = void 0 === pF ? [] : pF;
              return Np({
                type: "layer"
              }, (function() {
                Gp("beforeDOMElementCreation", {
                  assembler: FF,
                  params: jF
                });
                var pF = [];
                return FF((function(FF) {
                  Array.isArray(FF) ? FF.map((function(FF) {
                    pF = pF.concat(FF.abstract)
                  })) : pF = pF.concat(FF.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(Uj.cssPrefix, "-layers")].concat(CF(HF)).join(" ")
                  },
                  children: pF
                }]
              }))
            }
          }
        }
      },
      fH = {
        mixout: function() {
          return {
            counter: function(FF) {
              var jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                pF = jF.title,
                HF = void 0 === pF ? null : pF,
                oF = jF.classes,
                vF = void 0 === oF ? [] : oF,
                WF = jF.attributes,
                tF = void 0 === WF ? {} : WF,
                zF = jF.styles,
                qF = void 0 === zF ? {} : zF;
              return Np({
                type: "counter",
                content: FF
              }, (function() {
                return Gp("beforeDOMElementCreation", {
                    content: FF,
                    params: jF
                  }),
                  function(FF) {
                    var jF = FF.content,
                      pF = FF.extra,
                      HF = KF(KF({}, pF.attributes), {}, {
                        class: pF.classes.join(" ")
                      }),
                      oF = kj(pF.styles);
                    oF.length > 0 && (HF.style = oF);
                    var vF = [];
                    return vF.push({
                      tag: "span",
                      attributes: HF,
                      children: [jF]
                    }), vF
                  }({
                    content: FF.toString(),
                    title: HF,
                    extra: {
                      attributes: tF,
                      styles: qF,
                      classes: ["".concat(Uj.cssPrefix, "-layers-counter")].concat(CF(vF))
                    }
                  })
              }))
            }
          }
        }
      },
      aH = {
        mixout: function() {
          return {
            text: function(FF) {
              var jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                pF = jF.transform,
                HF = void 0 === pF ? Sj : pF,
                oF = jF.classes,
                vF = void 0 === oF ? [] : oF,
                WF = jF.attributes,
                tF = void 0 === WF ? {} : WF,
                zF = jF.styles,
                qF = void 0 === zF ? {} : zF;
              return Np({
                type: "text",
                content: FF
              }, (function() {
                return Gp("beforeDOMElementCreation", {
                  content: FF,
                  params: jF
                }), jH({
                  content: FF,
                  transform: KF(KF({}, Sj), HF),
                  extra: {
                    attributes: tF,
                    styles: qF,
                    classes: ["".concat(Uj.cssPrefix, "-layers-text")].concat(CF(vF))
                  }
                })
              }))
            }
          }
        },
        provides: function(FF) {
          FF.generateLayersText = function(FF, jF) {
            var pF = jF.transform,
              HF = jF.extra,
              oF = null,
              vF = null;
            if (IF) {
              var WF = parseInt(getComputedStyle(FF).fontSize, 10),
                tF = FF.getBoundingClientRect();
              oF = tF.width / WF, vF = tF.height / WF
            }
            return Promise.resolve([FF, jH({
              content: FF.innerHTML,
              width: oF,
              height: vF,
              transform: pF,
              extra: HF,
              watchable: !0
            })])
          }
        }
      },
      VH = new RegExp('"', "ug"),
      EH = [1105920, 1112319],
      dH = KF(KF(KF(KF({}, {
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
      nH = Object.keys(dH).reduce((function(FF, jF) {
        return FF[jF.toLowerCase()] = dH[jF], FF
      }), {}),
      BH = Object.keys(nH).reduce((function(FF, jF) {
        var pF = nH[jF];
        return FF[jF] = pF[900] || CF(Object.entries(pF))[0][1], FF
      }), {});

    function AH(FF, jF) {
      var pF = "".concat("data-fa-pseudo-element-pending").concat(jF.replace(":", "-"));
      return new Promise((function(HF, oF) {
        if (null !== FF.getAttribute(pF)) return HF();
        var vF = cj(FF.children).filter((function(FF) {
            return FF.getAttribute(yj) === jF
          }))[0],
          WF = OF.getComputedStyle(FF, jF),
          tF = WF.getPropertyValue("font-family"),
          zF = tF.match(aj),
          qF = WF.getPropertyValue("font-weight"),
          gF = WF.getPropertyValue("content");
        if (vF && !zF) return FF.removeChild(vF), HF();
        if (zF && "none" !== gF && "" !== gF) {
          var iF = WF.getPropertyValue("content"),
            lF = function(FF, jF) {
              var pF = FF.replace(/^['"]|['"]$/g, "").toLowerCase(),
                HF = parseInt(jF),
                oF = isNaN(HF) ? "normal" : HF;
              return (nH[pF] || {})[oF] || BH[pF]
            }(tF, qF),
            sF = function(FF) {
              return qp(CF(FF.replace(VH, ""))[0] || "")
            }(iF),
            ZF = zF[0].startsWith("FontAwesome"),
            yF = function(FF) {
              var jF = FF.getPropertyValue("font-feature-settings").includes("ss01"),
                pF = FF.getPropertyValue("content").replace(VH, ""),
                HF = pF.codePointAt(0),
                oF = HF >= EH[0] && HF <= EH[1],
                vF = 2 === pF.length && pF[0] === pF[1];
              return oF || vF || jF
            }(WF),
            JF = mp(lF, sF),
            RF = JF;
          if (ZF) {
            var DF = function(FF) {
              var jF = bp[FF],
                pF = mp("fas", FF);
              return jF || (pF ? {
                prefix: "fas",
                iconName: pF
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(sF);
            DF.iconName && DF.prefix && (JF = DF.iconName, lF = DF.prefix)
          }
          if (!JF || yF || vF && vF.getAttribute(Jj) === lF && vF.getAttribute(Rj) === RF) HF();
          else {
            FF.setAttribute(pF, RF), vF && FF.removeChild(vF);
            var hF = {
                iconName: null,
                prefix: null,
                transform: Sj,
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
              bF = hF.extra;
            bF.attributes[yj] = jF, vH(JF, lF).then((function(oF) {
              var vF = FH(KF(KF({}, hF), {}, {
                  icons: {
                    main: oF,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: lF,
                  iconName: RF,
                  extra: bF,
                  watchable: !0
                })),
                WF = YF.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === jF ? FF.insertBefore(WF, FF.firstChild) : FF.appendChild(WF), WF.outerHTML = vF.map((function(FF) {
                return Kp(FF)
              })).join("\n"), FF.removeAttribute(pF), HF()
            })).catch(oF)
          }
        } else HF()
      }))
    }

    function UH(FF) {
      return Promise.all([AH(FF, "::before"), AH(FF, "::after")])
    }

    function eH(FF) {
      return FF.parentNode !== document.head && !~hj.indexOf(FF.tagName.toUpperCase()) && !FF.getAttribute(yj) && (!FF.parentNode || "svg" !== FF.parentNode.tagName)
    }
    var GH = function(FF) {
        return !!FF && bj.some((function(jF) {
          return FF.includes(jF)
        }))
      },
      SH = function(FF) {
        if (!FF) return [];
        var jF = new Set,
          pF = FF.split(/,(?![^()]*\))/).map((function(FF) {
            return FF.trim()
          }));
        pF = pF.flatMap((function(FF) {
          return FF.includes("(") ? FF : FF.split(",").map((function(FF) {
            return FF.trim()
          }))
        }));
        var HF, oF = vF(pF);
        try {
          for (oF.s(); !(HF = oF.n()).done;) {
            var WF = HF.value;
            if (GH(WF)) {
              var tF = bj.reduce((function(FF, jF) {
                return FF.replace(jF, "")
              }), WF);
              "" !== tF && "*" !== tF && jF.add(tF)
            }
          }
        } catch (KF) {
          oF.e(KF)
        } finally {
          oF.f()
        }
        return jF
      };

    function wH(FF) {
      if (mF) {
        var jF;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) jF = FF;
        else if (Uj.searchPseudoElementsFullScan) jF = FF.querySelectorAll("*");
        else {
          var pF, HF = new Set,
            oF = vF(document.styleSheets);
          try {
            for (oF.s(); !(pF = oF.n()).done;) {
              var WF = pF.value;
              try {
                var tF, KF = vF(WF.cssRules);
                try {
                  for (KF.s(); !(tF = KF.n()).done;) {
                    var zF, CF = tF.value,
                      qF = vF(SH(CF.selectorText));
                    try {
                      for (qF.s(); !(zF = qF.n()).done;) {
                        var gF = zF.value;
                        HF.add(gF)
                      }
                    } catch (lF) {
                      qF.e(lF)
                    } finally {
                      qF.f()
                    }
                  }
                } catch (lF) {
                  KF.e(lF)
                } finally {
                  KF.f()
                }
              } catch (sF) {
                Uj.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(WF.href, " (").concat(sF.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (lF) {
            oF.e(lF)
          } finally {
            oF.f()
          }
          if (!HF.size) return;
          var iF = Array.from(HF).join(", ");
          try {
            jF = FF.querySelectorAll(iF)
          } catch (ZF) {}
        }
        return new Promise((function(FF, pF) {
          var HF = cj(jF).filter(eH).map(UH),
            oF = CH("searchPseudoElements");
          DH(), Promise.all(HF).then((function() {
            oF(), hH(), FF()
          })).catch((function() {
            oF(), hH(), pF()
          }))
        }))
      }
    }
    var cH = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(FF) {
              return FF.pseudoElementsCallback = wH, FF
            }
          }
        },
        provides: function(FF) {
          FF.pseudoElements2svg = function(FF) {
            var jF = FF.node,
              pF = void 0 === jF ? YF : jF;
            Uj.searchPseudoElements && wH(pF)
          }
        }
      },
      uH = !1,
      rH = function(FF) {
        return FF.toLowerCase().split(" ").reduce((function(FF, jF) {
          var pF = jF.toLowerCase().split("-"),
            HF = pF[0],
            oF = pF.slice(1).join("-");
          if (HF && "h" === oF) return FF.flipX = !0, FF;
          if (HF && "v" === oF) return FF.flipY = !0, FF;
          if (oF = parseFloat(oF), isNaN(oF)) return FF;
          switch (HF) {
            case "grow":
              FF.size = FF.size + oF;
              break;
            case "shrink":
              FF.size = FF.size - oF;
              break;
            case "left":
              FF.x = FF.x - oF;
              break;
            case "right":
              FF.x = FF.x + oF;
              break;
            case "up":
              FF.y = FF.y - oF;
              break;
            case "down":
              FF.y = FF.y + oF;
              break;
            case "rotate":
              FF.rotate = FF.rotate + oF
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
      kH = {
        mixout: function() {
          return {
            parse: {
              transform: function(FF) {
                return rH(FF)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(FF, jF) {
              var pF = jF.getAttribute("data-fa-transform");
              return pF && (FF.transform = rH(pF)), FF
            }
          }
        },
        provides: function(FF) {
          FF.generateAbstractTransformGrouping = function(FF) {
            var jF = FF.main,
              pF = FF.transform,
              HF = FF.containerWidth,
              oF = FF.iconWidth,
              vF = {
                transform: "translate(".concat(HF / 2, " 256)")
              },
              WF = "translate(".concat(32 * pF.x, ", ").concat(32 * pF.y, ") "),
              tF = "scale(".concat(pF.size / 16 * (pF.flipX ? -1 : 1), ", ").concat(pF.size / 16 * (pF.flipY ? -1 : 1), ") "),
              zF = "rotate(".concat(pF.rotate, " 0 0)"),
              CF = {
                outer: vF,
                inner: {
                  transform: "".concat(WF, " ").concat(tF, " ").concat(zF)
                },
                path: {
                  transform: "translate(".concat(oF / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: KF({}, CF.outer),
              children: [{
                tag: "g",
                attributes: KF({}, CF.inner),
                children: [{
                  tag: jF.icon.tag,
                  children: jF.icon.children,
                  attributes: KF(KF({}, jF.icon.attributes), CF.path)
                }]
              }]
            }
          }
        }
      },
      PH = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function NH(FF) {
      var jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return FF.attributes && (FF.attributes.fill || jF) && (FF.attributes.fill = "black"), FF
    }
    var Fo = {
        hooks: function() {
          return {
            parseNodeAttributes: function(FF, jF) {
              var pF = jF.getAttribute("data-fa-mask"),
                HF = pF ? ap(pF.split(" ").map((function(FF) {
                  return FF.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return HF.prefix || (HF.prefix = Tp()), FF.mask = HF, FF.maskId = jF.getAttribute("data-fa-mask-id"), FF
            }
          }
        },
        provides: function(FF) {
          FF.generateAbstractMask = function(FF) {
            var jF, pF = FF.children,
              HF = FF.attributes,
              oF = FF.main,
              vF = FF.mask,
              WF = FF.maskId,
              tF = FF.transform,
              zF = oF.width,
              CF = oF.icon,
              qF = vF.width,
              gF = vF.icon,
              iF = function(FF) {
                var jF = FF.transform,
                  pF = FF.containerWidth,
                  HF = FF.iconWidth,
                  oF = {
                    transform: "translate(".concat(pF / 2, " 256)")
                  },
                  vF = "translate(".concat(32 * jF.x, ", ").concat(32 * jF.y, ") "),
                  WF = "scale(".concat(jF.size / 16 * (jF.flipX ? -1 : 1), ", ").concat(jF.size / 16 * (jF.flipY ? -1 : 1), ") "),
                  tF = "rotate(".concat(jF.rotate, " 0 0)");
                return {
                  outer: oF,
                  inner: {
                    transform: "".concat(vF, " ").concat(WF, " ").concat(tF)
                  },
                  path: {
                    transform: "translate(".concat(HF / 2 * -1, " -256)")
                  }
                }
              }({
                transform: tF,
                containerWidth: qF,
                iconWidth: zF
              }),
              lF = {
                tag: "rect",
                attributes: KF(KF({}, PH), {}, {
                  fill: "white"
                })
              },
              sF = CF.children ? {
                children: CF.children.map(NH)
              } : {},
              ZF = {
                tag: "g",
                attributes: KF({}, iF.inner),
                children: [NH(KF({
                  tag: CF.tag,
                  attributes: KF(KF({}, CF.attributes), iF.path)
                }, sF))]
              },
              yF = {
                tag: "g",
                attributes: KF({}, iF.outer),
                children: [ZF]
              },
              JF = "mask-".concat(WF || wj()),
              RF = "clip-".concat(WF || wj()),
              DF = {
                tag: "mask",
                attributes: KF(KF({}, PH), {}, {
                  id: JF,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [lF, yF]
              },
              hF = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: RF
                  },
                  children: (jF = gF, "g" === jF.tag ? jF.children : [jF])
                }, DF]
              };
            return pF.push(hF, {
              tag: "rect",
              attributes: KF({
                fill: "currentColor",
                "clip-path": "url(#".concat(RF, ")"),
                mask: "url(#".concat(JF, ")")
              }, PH)
            }), {
              children: pF,
              attributes: HF
            }
          }
        }
      },
      jo = {
        provides: function(FF) {
          var jF = !1;
          OF.matchMedia && (jF = OF.matchMedia("(prefers-reduced-motion: reduce)").matches), FF.missingIconAbstract = function() {
            var FF = [],
              pF = {
                fill: "currentColor"
              },
              HF = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            FF.push({
              tag: "path",
              attributes: KF(KF({}, pF), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var oF = KF(KF({}, HF), {}, {
                attributeName: "opacity"
              }),
              vF = {
                tag: "circle",
                attributes: KF(KF({}, pF), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return jF || vF.children.push({
              tag: "animate",
              attributes: KF(KF({}, HF), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: KF(KF({}, oF), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), FF.push(vF), FF.push({
              tag: "path",
              attributes: KF(KF({}, pF), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: jF ? [] : [{
                tag: "animate",
                attributes: KF(KF({}, oF), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), jF || FF.push({
              tag: "path",
              attributes: KF(KF({}, pF), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: KF(KF({}, oF), {}, {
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
    ! function(FF, jF) {
      var pF = jF.mixoutsTo;
      np = FF, Bp = {}, Object.keys(Ap).forEach((function(FF) {
        -1 === Up.indexOf(FF) && delete Ap[FF]
      })), np.forEach((function(FF) {
        var jF = FF.mixout ? FF.mixout() : {};
        if (Object.keys(jF).forEach((function(FF) {
            "function" === typeof jF[FF] && (pF[FF] = jF[FF]), "object" === gF(jF[FF]) && Object.keys(jF[FF]).forEach((function(HF) {
              pF[FF] || (pF[FF] = {}), pF[FF][HF] = jF[FF][HF]
            }))
          })), FF.hooks) {
          var HF = FF.hooks();
          Object.keys(HF).forEach((function(FF) {
            Bp[FF] || (Bp[FF] = []), Bp[FF].push(HF[FF])
          }))
        }
        FF.provides && FF.provides(Ap)
      }))
    }([pp, LH, xH, fH, aH, cH, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              DH(), uH = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            OH(ep("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            bH && bH.disconnect()
          },
          watch: function(FF) {
            var jF = FF.observeMutationsRoot;
            uH ? hH() : OH(ep("mutationObserverCallbacks", {
              observeMutationsRoot: jF
            }))
          }
        }
      }
    }, kH, Fo, jo, {
      hooks: function() {
        return {
          parseNodeAttributes: function(FF, jF) {
            var pF = jF.getAttribute("data-fa-symbol"),
              HF = null !== pF && ("" === pF || pF);
            return FF.symbol = HF, FF
          }
        }
      }
    }], {
      mixoutsTo: kp
    });
    var po = kp.noAuto,
      Ho = kp.config,
      oo = kp.library,
      vo = kp.dom,
      Wo = kp.parse,
      to = kp.findIconDefinition,
      Ko = kp.toHtml,
      zo = kp.icon,
      Co = kp.layer,
      qo = kp.text,
      go = kp.counter
  },
  8109: FF => {
    FF.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);